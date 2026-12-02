
import os
from pathlib import Path

from flask import Flask, jsonify, request
from flask_cors import CORS
from werkzeug.utils import secure_filename

BASE_DIR = Path(__file__).resolve().parent.parent

UPLOAD_DIR = BASE_DIR / "outputs" / "uploads"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

app = Flask(__name__)

allowed_origins = [
    "http://localhost:5173",
    "https://aqua-guard-ai-theta.vercel.app",
]

extra_origin = os.environ.get("FRONTEND_ORIGIN")

if extra_origin:
    allowed_origins.append(extra_origin.rstrip("/"))

CORS(
    app,
    resources={
        r"/api/*": {
            "origins": allowed_origins,
            "methods": ["GET", "POST", "OPTIONS"],
            "allow_headers": ["Content-Type"]
        }
    }
)

app.config["MAX_CONTENT_LENGTH"] = 100 * 1024 * 1024

ALLOWED = {".tif", ".tiff"}


@app.get("/api/health")
def health():
    return jsonify({
        "status": "online",
        "application": "AquaGuard AI",
        "model_ready": (
            BASE_DIR / "models" / "best_model.pth"
        ).exists()
    })


@app.post("/api/analyze")
def analyze():
    uploaded = request.files.get("image")

    if uploaded is None or not uploaded.filename:
        return jsonify({
            "error": "Choose a satellite GeoTIFF file first."
        }), 400

    filename = secure_filename(uploaded.filename)

    if Path(filename).suffix.lower() not in ALLOWED:
        return jsonify({
            "error": "Only .tif and .tiff files are accepted."
        }), 400

    model_path = BASE_DIR / "models" / "best_model.pth"

    if not model_path.exists():
        return jsonify({
            "error": "The trained U-Net model has not been added yet."
        }), 503

    return jsonify({
        "error": "The model inference adapter is not configured yet."
    }), 501


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=int(os.environ.get("PORT", 5000)),
        debug=False
    )
