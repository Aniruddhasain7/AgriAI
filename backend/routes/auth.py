from flask import Blueprint, request, jsonify
from models_db import db, User

auth_bp = Blueprint("auth", __name__)


def get_user_id_from_header():
    auth_header = request.headers.get("Authorization", "")
    if auth_header.startswith("Bearer agriai_token_"):
        try:
            return int(auth_header.replace("Bearer agriai_token_", "").strip())
        except (ValueError, TypeError):
            return None
    return None


@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json(silent=True) or {}
    name = str(data.get("name") or "").strip()
    email = str(data.get("email") or "").strip().lower()
    password = str(data.get("password") or "").strip()
    farm_type = str(data.get("farmType") or "Grain & Crops").strip() or "Grain & Crops"

    if not name or not email or not password:
        return jsonify({"error": "Fields 'name', 'email', and 'password' are required."}), 400

    try:
        if User.query.filter_by(email=email).first():
            return jsonify({"error": "An account with this email address already exists."}), 400

        user = User(name=name, email=email, farm_type=farm_type)
        user.set_password(password)
        db.session.add(user)
        db.session.commit()

        token = f"agriai_token_{user.id}"
        return jsonify({
            "message": "User registered successfully.",
            "user": user.to_dict(),
            "token": token,
        }), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": f"Database error during registration: {str(e)}"}), 500


@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json(silent=True) or {}
    email = str(data.get("email") or "").strip().lower()
    password = str(data.get("password") or "").strip()

    if not email or not password:
        return jsonify({"error": "Both 'email' and 'password' are required."}), 400

    try:
        user = User.query.filter_by(email=email).first()
        if not user or not user.check_password(password):
            return jsonify({"error": "Invalid email address or password."}), 401

        token = f"agriai_token_{user.id}"
        return jsonify({
            "message": "Login successful.",
            "user": user.to_dict(),
            "token": token,
        })
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": f"Database error during login: {str(e)}"}), 500


@auth_bp.route("/me", methods=["GET"])
def get_current_user():
    user_id = get_user_id_from_header()
    if user_id is None:
        return jsonify({"error": "Unauthorized or missing or invalid token."}), 401

    try:
        user = db.session.get(User, user_id)
        if not user:
            return jsonify({"error": "User not found."}), 404
        return jsonify({"user": user.to_dict()})
    except Exception as e:
        return jsonify({"error": f"Database error: {str(e)}"}), 500

