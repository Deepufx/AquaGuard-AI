# AquaGuard AI

A polished React + Flask starter for satellite-based flood segmentation.

## What's included
- React + Vite dashboard with responsive dark geospatial UI
- Satellite GeoTIFF upload and local image preview
- Flask health and analysis endpoints
- Clear placeholder response until a trained U-Net checkpoint and dataset preprocessing pipeline are installed
- Project structure ready for model, dataset, outputs, and reports

## Requirements
- Python 3.11+
- Node.js 20+
- A compatible PyTorch installation when adding the trained model

## 1. Backend setup (Windows PowerShell)
From this folder:

```powershell
py -3.11 -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python -m backend.app
```

Backend: http://127.0.0.1:5000

## 2. Frontend setup
Open a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173

## Important
This is the website and API scaffold, not a trained flood detector. The analysis endpoint deliberately reports that the model is not configured instead of inventing flood predictions. Add the verified Sen1Floods11 label conversion, training pipeline, and trained checkpoint before enabling real inference.

Expected model integration location: `models/best_model.pth`.
