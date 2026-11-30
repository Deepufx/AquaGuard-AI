from pathlib import Path
from flask import Flask, jsonify, request
from flask_cors import CORS
from werkzeug.utils import secure_filename

BASE_DIR = Path(__file__).resolve().parent.parent
UPLOAD_DIR = BASE_DIR / "outputs" / "uploads"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": ["http://localhost:5173"]}})
app.config["MAX_CONTENT_LENGTH"] = 100 * 1024 * 1024
ALLOWED = {".tif", ".tiff"}

@app.get("/api/health")
def health():
    return jsonify({
        "status": "online",
        "application": "AquaGuard AI",
        "model_ready": (BASE_DIR / "models" / "best_model.pth").exists()
    })

@app.post("/api/analyze")
def analyze():
    uploaded = request.files.get("image")
    if uploaded is None or not uploaded.filename:
        return jsonify({"error": "Choose a satellite GeoTIFF file first."}), 400

    filename = secure_filename(uploaded.filename)
    if Path(filename).suffix.lower() not in ALLOWED:
        return jsonify({"error": "Only .tif and .tiff files are accepted."}), 400

    model_path = BASE_DIR / "models" / "best_model.pth"
    if not model_path.exists():
        return jsonify({
            "error": "The website is ready, but the trained U-Net model has not been added yet.",
            "next_step": "Prepare the Sen1Floods11 labels, train the model, and place best_model.pth in the models folder."
        }), 503

    # Connect verified preprocessing and model inference here.
    # Do not return invented flood measurements.
    return jsonify({
        "error": "Model checkpoint found, but the inference adapter is not configured yet."
    }), 501

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
