
import React, {
  useState,
  useEffect,
  useMemo,
  useRef
} from "react";

import {
  Activity,
  ArrowUpRight,
  CloudRain,
  Database,
  FileImage,
  Gauge,
  Layers3,
  Map,
  Menu,
  Satellite,
  ShieldCheck,
  UploadCloud,
  Waves,
  X,
  Zap,
  ChevronRight,
  CircleHelp,
  CheckCircle2
} from "lucide-react";

const API = (
  import.meta.env.VITE_API_BASE_URL ||
  "http://127.0.0.1:5000"
).replace(/\/$/, "");

function App() {
  const [health, setHealth] = useState("checking");
  const [modelReady, setModelReady] = useState(false);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [mobileNav, setMobileNav] = useState(false);

  const inputRef = useRef(null);

  useEffect(() => {
    fetch(`${API}/api/health`)
      .then((r) => r.json())
      .then((data) => {
        setHealth(data.status === "online" ? "online" : "offline");
        setModelReady(Boolean(data.model_ready));
      })
      .catch(() => setHealth("offline"));
  }, []);

  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }

    const url = URL.createObjectURL(file);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  const fileSize = useMemo(() => {
    if (!file) return "";

    return file.size < 1024 * 1024
      ? `${(file.size / 1024).toFixed(1)} KB`
      : `${(file.size / (1024 * 1024)).toFixed(2)} MB`;
  }, [file]);

  function chooseFile(next) {
    setError("");
    setNotice("");

    if (!next) return;

    if (!/\.(tif|tiff)$/i.test(next.name)) {
      setFile(null);
      setError("Please select a Sentinel-1 GeoTIFF (.tif or .tiff).");
      return;
    }

    setFile(next);
  }

  async function analyze() {
    if (!file) {
      setError("Choose a GeoTIFF image to continue.");
      return;
    }

    setBusy(true);
    setError("");
    setNotice("");

    try {
      const body = new FormData();
      body.append("image", file);

      const response = await fetch(`${API}/api/analyze`, {
        method: "POST",
        body
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Analysis could not be completed.");
      }

      setNotice("Analysis request completed.");
    } catch (e) {
      setError(e.message || "Could not connect to the AquaGuard API.");
    } finally {
      setBusy(false);
    }
  }

  const closeNav = () => setMobileNav(false);

  return (
    <div className="shell">

      <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">
            <Waves size={23} />
          </div>

          <div>
            <strong>AquaGuard<span>AI</span></strong>
            <small>FLOOD INTELLIGENCE</small>
          </div>

          <button className="mobile-close icon-btn" onClick={closeNav}>
            <X />
          </button>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav className="nav-list">
          <a className="nav-item active" href="#overview" onClick={closeNav}>
            <Gauge size={18} /> Overview
          </a>

          <a className="nav-item" href="#analysis" onClick={closeNav}>
            <Satellite size={18} /> Satellite analysis
          </a>

          <a className="nav-item" href="#workflow" onClick={closeNav}>
            <Layers3 size={18} /> Workflow
          </a>
        </nav>

        <div className="sidebar-spacer" />

        <div className="sidebar-card">
          <div className="sidebar-card-icon">
            <ShieldCheck size={18} />
          </div>

          <strong>Research workspace</strong>

          <p>
            Built for satellite-based flood segmentation research.
          </p>

          <a href="#about">
            Project notes <ArrowUpRight size={13} />
          </a>
        </div>

        <div className="profile">
          <div className="avatar">AG</div>

          <div>
            <strong>Project workspace</strong>
            <small>Local development</small>
          </div>

          <span className="profile-dot" />
        </div>
      </aside>

      {mobileNav && (
        <button
          className="scrim"
          aria-label="Close navigation"
          onClick={closeNav}
        />
      )}

      <main className="main" id="overview">

        <header className="topbar">
          <button
            className="mobile-menu icon-btn"
            onClick={() => setMobileNav(true)}
          >
            <Menu />
          </button>

          <div className="crumb">
            Workspace <ChevronRight size={14} /> <b>Overview</b>
          </div>

          <div className="top-actions">
            <div className={`api-status ${health}`}>
              <span />
              API {health === "checking" ? "checking" : health}
            </div>

            <div className="top-avatar">AG</div>
          </div>
        </header>

        <section className="welcome">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" />
              SATELLITE INTELLIGENCE PLATFORM
            </div>

            <h1>
              See the water.
              <br />
              <em>Understand the impact.</em>
            </h1>

            <p className="welcome-copy">
              Analyze radar satellite imagery with deep learning and turn
              complex pixels into clearer flood insights.
            </p>

            <div className="welcome-meta">
              <span>
                <span className="pulse" /> Workspace ready
              </span>

              <i />

              <span>Sentinel-1 workflow</span>
            </div>
          </div>

          <div className="hero-art" aria-label="Abstract satellite earth illustration">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />

            <div className="earth">
              <div className="earth-glow" />
              <div className="land land-one" />
              <div className="land land-two" />
              <div className="land land-three" />
            </div>

            <div className="satellite-chip">
              <Satellite size={18} />
              <span>EARTH OBSERVATION</span>
            </div>

            <div className="coordinate-chip">
              <span>VV / VH</span>
              <b>RADAR INPUT</b>
            </div>

            <div className="hero-cross cross-a">+</div>
            <div className="hero-cross cross-b">+</div>
          </div>
        </section>

        <section className="metric-grid" aria-label="Project status">

          <article className="metric-card">
            <div className="metric-top">
              <span className="metric-icon teal"><Activity size={18} /></span>
              <span className="metric-tag">SYSTEM</span>
            </div>

            <div className="metric-value">
              {health === "online"
                ? "Online"
                : health === "checking"
                  ? "Checking"
                  : "Offline"}
            </div>

            <div className="metric-label">Flask API connection</div>
            <div className="metric-foot">
              <span className="tiny-dot" /> Local development service
            </div>
          </article>

          <article className="metric-card">
            <div className="metric-top">
              <span className="metric-icon blue"><Zap size={18} /></span>
              <span className="metric-tag">MODEL</span>
            </div>

            <div className="metric-value">
              {modelReady ? "Detected" : "Not trained"}
            </div>

            <div className="metric-label">U-Net checkpoint</div>

            <div className="metric-foot">
              {modelReady ? "Checkpoint file found" : "Awaiting best_model.pth"}
            </div>
          </article>

          <article className="metric-card">
            <div className="metric-top">
              <span className="metric-icon violet"><Database size={18} /></span>
              <span className="metric-tag">DATA</span>
            </div>

            <div className="metric-value">GeoTIFF</div>
            <div className="metric-label">Accepted input format</div>
            <div className="metric-foot">Sentinel-1 VV + VH bands</div>
          </article>

          <article className="metric-card">
            <div className="metric-top">
              <span className="metric-icon amber"><CloudRain size={18} /></span>
              <span className="metric-tag">ANALYSIS</span>
            </div>

            <div className="metric-value">Ready</div>
            <div className="metric-label">Upload workspace</div>
            <div className="metric-foot">Inference requires trained model</div>
          </article>

        </section>

        <section className="content-grid" id="analysis">

          <article className="panel upload-panel">
            <div className="panel-heading">
              <div>
                <div className="section-kicker">01 / INPUT DATA</div>
                <h2>Satellite image analysis</h2>
                <p>Upload a radar image to prepare an analysis.</p>
              </div>

              <div className="heading-icon">
                <UploadCloud size={20} />
              </div>
            </div>

            <div
              className={`dropzone ${file ? "has-file" : ""}`}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                chooseFile(e.dataTransfer.files?.[0]);
              }}
              onClick={() => inputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  inputRef.current?.click();
                }
              }}
            >
              
<input
  ref={inputRef}
  type="file"
  accept=".tif,.tiff"
  hidden
  onClick={(e) => e.stopPropagation()}
  onChange={(e) => {
    chooseFile(e.target.files?.[0]); 

    e.target.value = "";
  }}
/>


              {preview ? (
                <div className="file-preview">
                  <div className="file-preview-icon">
                    <FileImage size={25} />
                  </div>

                  <div className="file-details">
                    <strong>{file.name}</strong>
                    <span>{fileSize} · GeoTIFF selected</span>
                  </div>

                  <CheckCircle2 className="file-check" size={20} />
                </div>
              ) : (
                <>
                  <div className="upload-symbol">
                    <UploadCloud size={26} />
                  </div>

                  <strong>Drop your satellite image here</strong>

                  <span>
                    or <b>browse files</b> from your computer
                  </span>

                  <small>TIFF / GeoTIFF · Maximum 100 MB</small>
                </>
              )}
            </div>

            {error && <div className="alert error-alert">{error}</div>}
            {notice && <div className="alert success-alert">{notice}</div>}

            <div className="upload-bottom">
              <div className="format-note">
                <ShieldCheck size={15} />
                Your file is sent to your local Flask server.
              </div>

              <div className="upload-buttons">
                {file && (
                  <button
                    className="btn-ghost"
                    onClick={() => {
                      setFile(null);
                      setError("");
                      setNotice("");
                    }}
                  >
                    Remove
                  </button>
                )}

                <button
                  className="btn-primary"
                  onClick={analyze}
                  disabled={!file || busy}
                >
                  {busy ? "Checking model…" : "Start analysis"}
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          </article>

          <article className="panel model-panel">
            <div className="section-kicker">02 / MODEL STATUS</div>

            <h2>U-Net segmentation</h2>

            <p className="panel-description">
              The model identifies flood and non-flood pixels from radar features.
            </p>

            <div className="model-visual">
              <div className="model-node input-node">
                <Satellite size={18} />
                <span>VV / VH</span>
              </div>

              <div className="model-connector">
                <i /><i /><i />
              </div>

              <div className="unet-block">
                <div className="unet-bars">
                  <i /><i /><i /><i /><i />
                </div>

                <strong>U-Net</strong>
                <small>ENCODER · DECODER</small>
              </div>

              <div className="model-connector">
                <i /><i /><i />
              </div>

              <div className="model-node output-node">
                <Waves size={18} />
                <span>MASK</span>
              </div>
            </div>

            <div className="model-status-row">
              <span className="status-ring"><Activity size={15} /></span>

              <div>
                <strong>
                  {modelReady ? "Checkpoint detected" : "Training required"}
                </strong>

                <small>
                  {modelReady
                    ? "Inference adapter still needs configuration"
                    : "Train and evaluate before real predictions"}
                </small>
              </div>

              <span className={`state-pill ${modelReady ? "state-found" : ""}`}>
                {modelReady ? "FOUND" : "PENDING"}
              </span>
            </div>
          </article>

        </section>

        <section className="lower-grid" id="workflow">

          <article className="panel workflow-panel">
            <div className="panel-heading compact">
              <div>
                <div className="section-kicker">03 / PIPELINE</div>
                <h2>Analysis workflow</h2>
              </div>

              <span className="muted-label">4 STEPS</span>
            </div>

            <div className="workflow-steps">

              <div className="workflow-step">
                <div className="step-number done">01</div>
                <div>
                  <strong>Image ingestion</strong>
                  <p>Load Sentinel-1 GeoTIFF imagery</p>
                </div>
                <span className="step-state">READY</span>
              </div>

              <div className="workflow-step">
                <div className="step-number">02</div>
                <div>
                  <strong>Preprocessing</strong>
                  <p>Normalize VV and VH radar bands</p>
                </div>
                <span className="step-state pending">NEXT</span>
              </div>

              <div className="workflow-step">
                <div className="step-number">03</div>
                <div>
                  <strong>U-Net inference</strong>
                  <p>Generate pixel-level flood probabilities</p>
                </div>
                <span className="step-state pending">PENDING</span>
              </div>

              <div className="workflow-step">
                <div className="step-number">04</div>
                <div>
                  <strong>Result visualization</strong>
                  <p>Review mask, overlay and metrics</p>
                </div>
                <span className="step-state pending">PENDING</span>
              </div>

            </div>
          </article>

          <article className="panel about-panel" id="about">
            <div className="about-icon">
              <CircleHelp size={20} />
            </div>

            <div className="section-kicker">PROJECT NOTE</div>

            <h2>Research, not a warning service.</h2>

            <p>
              AquaGuard AI is a development prototype for satellite-image
              segmentation. Outputs should be validated against ground truth
              and are not a substitute for official flood alerts or emergency guidance.
            </p>

            <a
              href="https://github.com/cloudtostreet/Sen1Floods11"
              target="_blank"
              rel="noreferrer"
            >
              Explore Sen1Floods11 dataset <ArrowUpRight size={14} />
            </a>
          </article>

        </section>

        <footer className="footer">
          <span>© 2026 AquaGuard AI</span>
          <span>DEEP LEARNING · REMOTE SENSING · FLOOD MAPPING</span>
        </footer>

      </main>
    </div>
  );
}

export default App;
