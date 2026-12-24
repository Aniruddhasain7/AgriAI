import os
import io
import json
import hashlib
import numpy as np
from PIL import Image
from flask import Blueprint, request, jsonify
from werkzeug.utils import secure_filename
from models_db import db, DiseaseHistory
from routes.auth import get_user_id_from_header

disease_bp = Blueprint("disease", __name__)

ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "webp"}
MODEL_DIR = os.path.join(os.path.dirname(__file__), "..", "models")
TFLITE_MODEL_PATH = os.path.join(MODEL_DIR, "disease_model.tflite")
CLASS_INDEX_PATH = os.path.join(MODEL_DIR, "class_indices.json")

_tflite_interpreter = None
_tflite_input_details = None
_tflite_output_details = None
_idx_to_label = {}

DISEASE_ADVICE_MAP = {
    "Pepper__bell___Bacterial_spot": "Apply copper-maneb bactericide spray; avoid overhead irrigation; rotate crops on a 2–3 year cycle.",
    "Pepper__bell___healthy": "Bell pepper plant is healthy! Maintain consistent soil moisture and inspect regularly for aphids.",
    "Potato___Early_blight": "Apply chlorothalonil, mancozeb, or copper fungicide; remove infected lower foliage and practice crop rotation.",
    "Potato___Late_blight": "Apply systemic fungicide (mancozeb/cymoxanil/copper); destroy infected tubers and vines to prevent rapid field spread.",
    "Potato___healthy": "Potato crop is healthy! Maintain good soil hilling and avoid waterlogging.",
    "Tomato_Bacterial_spot": "Apply copper bactericide mixed with mancozeb; avoid working in fields when plants are wet.",
    "Tomato_Early_blight": "Apply copper or chlorothalonil fungicide; prune lower leaf suckers; apply mulch around base.",
    "Tomato_Late_blight": "Apply systemic copper or mancozeb fungicide immediately; destroy heavily infected foliage to stop outbreak.",
    "Tomato_Leaf_Mold": "Enhance greenhouse ventilation and lower humidity; avoid foliage wetting; apply copper fungicide.",
    "Tomato_Septoria_leaf_spot": "Remove infected lower leaves; apply preventative chlorothalonil or copper spray; keep garden weed-free.",
    "Tomato_Spider_mites_Two_spotted_spider_mite": "Spray with neem oil, insecticidal soap, or miticide; increase humidity; release predatory mites.",
    "Tomato__Target_Spot": "Apply chlorothalonil or azoxystrobin fungicide; prune lower branches for canopy airflow.",
    "Tomato__Tomato_YellowLeaf__Curl_Virus": "Control whitefly vector with sticky traps or insecticidal soap; remove and isolate infected plants.",
    "Tomato__Tomato_mosaic_virus": "Remove and burn infected plants; disinfect tools and hands; control aphid and leafhopper vectors.",
    "Tomato_healthy": "Tomato plant is healthy! Continue regular staking, pruning, and consistent drip irrigation.",
    "healthy": "Plant appears healthy! No treatment required. Continue regular monitoring and optimal crop care."
}


def get_advice_for_label(label: str) -> str:
    if not label:
        return "Consult a local agronomist or agricultural extension service for detailed treatment recommendations."

    if label in DISEASE_ADVICE_MAP:
        return DISEASE_ADVICE_MAP[label]

    clean_label = label.lower().replace(" ", "_")
    for key, advice in DISEASE_ADVICE_MAP.items():
        if key.lower().replace(" ", "_") == clean_label:
            return advice

    for key, advice in DISEASE_ADVICE_MAP.items():
        key_clean = key.lower().replace(" ", "_")
        if key_clean in clean_label or clean_label in key_clean:
            return advice

    if "healthy" in label.lower():
        return "Plant appears healthy! No treatment required. Continue regular monitoring and optimal crop care."

    return "Consult a local agronomist or agricultural extension service for detailed treatment recommendations."


def load_tflite_interpreter(model_path: str):
    if not os.path.exists(model_path):
        return None, None, None

    try:
        from ai_edge_litert.interpreter import Interpreter
        interp = Interpreter(model_path=model_path)
        interp.allocate_tensors()
        in_details = interp.get_input_details()
        out_details = interp.get_output_details()
        print(f"Disease Detection: Successfully loaded TFLite model from {model_path}")
        return interp, in_details, out_details
    except Exception as err:
        print(f"Warning: Could not initialize TFLite interpreter for {model_path}: {err}")
        return None, None, None


if os.path.exists(CLASS_INDEX_PATH):
    try:
        with open(CLASS_INDEX_PATH, "r") as f:
            class_indices = json.load(f)
        for k, v in class_indices.items():
            if isinstance(v, int) or (isinstance(v, str) and v.isdigit()):
                _idx_to_label[int(v)] = str(k)
            elif isinstance(k, int) or (isinstance(k, str) and k.isdigit()):
                _idx_to_label[int(k)] = str(v)
    except Exception as e:
        print("Warning: Could not parse class_indices.json:", e)

_tflite_interpreter, _tflite_input_details, _tflite_output_details = load_tflite_interpreter(TFLITE_MODEL_PATH)

MOCK_LABELS = [k for k in DISEASE_ADVICE_MAP if k != "healthy"]


def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


def mock_predict(image_bytes: bytes):
    digest = hashlib.sha256(image_bytes).hexdigest()
    label = MOCK_LABELS[int(digest, 16) % len(MOCK_LABELS)]
    confidence = 70 + (int(digest[:4], 16) % 30)
    return {"label": label, "confidence": float(confidence), "advice": DISEASE_ADVICE_MAP[label]}


def predict_tflite(image_bytes: bytes):
    img = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    img = img.resize((224, 224), Image.BILINEAR)
    arr = np.array(img, dtype=np.float32)
    if arr.max() > 1.0:
        arr = arr / 255.0
    input_tensor = arr[np.newaxis, ...]

    _tflite_interpreter.set_tensor(_tflite_input_details[0]["index"], input_tensor)
    _tflite_interpreter.invoke()
    probabilities = _tflite_interpreter.get_tensor(_tflite_output_details[0]["index"])[0]

    top_indices = np.argsort(probabilities)[::-1][:3]
    top_idx = int(top_indices[0])
    confidence = float(probabilities[top_idx]) * 100.0
    label = _idx_to_label.get(top_idx, f"Class_{top_idx}")
    advice = get_advice_for_label(label)

    top_3 = []
    for idx in top_indices:
        i = int(idx)
        top_3.append({
            "label": _idx_to_label.get(i, f"Class_{i}"),
            "confidence_percent": round(float(probabilities[i]) * 100.0, 2)
        })

    return {
        "label": label,
        "confidence": round(confidence, 2),
        "advice": advice,
        "top_3": top_3,
    }


@disease_bp.route("/predict", methods=["POST"])
def predict_disease():
    if "image" not in request.files:
        return jsonify({"error": "No image file provided. Use form field name 'image'."}), 400

    file = request.files["image"]
    if file.filename == "":
        return jsonify({"error": "Empty filename."}), 400
    if not allowed_file(file.filename):
        return jsonify({"error": f"Unsupported file type. Allowed: {ALLOWED_EXTENSIONS}"}), 400

    filename = secure_filename(file.filename) or "leaf_image.jpg"
    image_bytes = file.read()

    if not image_bytes:
        return jsonify({"error": "Uploaded file is empty."}), 400

    try:
        with Image.open(io.BytesIO(image_bytes)) as test_img:
            test_img.verify()
    except Exception:
        return jsonify({"error": "Invalid or corrupted image file. Please upload a valid PNG, JPG, JPEG, or WEBP image."}), 400

    if _tflite_interpreter is not None:
        try:
            prediction = predict_tflite(image_bytes)
            source = "tflite_model"
        except Exception as err:
            print("Error during TFLite inference, falling back:", err)
            prediction = mock_predict(image_bytes)
            source = "mock_fallback"
    else:
        prediction = mock_predict(image_bytes)
        source = "mock"

    rec_action = prediction.get("advice") or "Consult local agronomist for detailed treatment."

    user_id = get_user_id_from_header()
    if user_id is not None:
        try:
            log_entry = DiseaseHistory(
                user_id=user_id,
                filename=filename,
                prediction=prediction["label"],
                confidence_percent=prediction["confidence"],
                recommended_action=rec_action
            )
            db.session.add(log_entry)
            db.session.commit()
        except Exception as err:
            db.session.rollback()
            print("Failed to save disease detection log to database:", err)

    return jsonify({
        "filename": filename,
        "prediction": prediction["label"],
        "confidence_percent": prediction["confidence"],
        "recommended_action": rec_action,
        "top_3": prediction.get("top_3", []),
        "source": source,
    })


@disease_bp.route("/history", methods=["GET"])
def get_disease_history():
    user_id = get_user_id_from_header()
    if user_id is None:
        return jsonify({"history": [], "error": "Unauthorized"}), 401
    try:
        query = DiseaseHistory.query.filter_by(user_id=user_id)
        logs = query.order_by(DiseaseHistory.created_at.desc()).limit(20).all()
        history_list = []
        for log in logs:
            item = log.to_dict()
            rec = item.get("recommended_action") or ""
            if not rec or rec.startswith("Consult a local agronomist"):
                item["recommended_action"] = get_advice_for_label(log.prediction)
            history_list.append(item)
        return jsonify({"history": history_list})
    except Exception as err:
        return jsonify({"history": [], "error": str(err)}), 500

