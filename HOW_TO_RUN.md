# 🚀 How to Run Synthid Remover

Complete guide to get started in 3 minutes!

## 📋 Prerequisites

- Python 3.8 or higher installed
- Terminal/Command Prompt access
- Internet connection (for initial setup)

## ⚡ Quick Start (3 Steps)

### Step 1: Install Dependencies

```bash
cd /home/engine/project
pip install -r requirements.txt
```

### Step 2: Install the Package

```bash
pip install -e .
```

### Step 3: Choose Your Interface

#### Option A: 🎨 Web UI (Recommended for Beginners)

```bash
python app.py
```

Then open your browser to: **http://localhost:7860**

#### Option B: 💻 Command Line

```bash
# Process a single image
synthid-remover single image.jpg -o clean.jpg --auto

# Batch process a folder
synthid-remover batch ./images -o ./cleaned --auto
```

## 🎨 Using the Web UI

### Interface Overview

```
┌─────────────────────────────────────────────────────────────┐
│                   🎨 SYNTHID REMOVER                        │
├───────────────────────────┬─────────────────────────────────┤
│  📤 Upload Section        │  📥 Output Section              │
│                           │                                 │
│  ┌─────────────────────┐  │  ┌─────────────────────┐      │
│  │                     │  │  │                     │      │
│  │   DROP IMAGE HERE   │  │  │   CLEANED IMAGE     │      │
│  │   or click to       │  │  │   (appears after    │      │
│  │   browse            │  │  │    processing)      │      │
│  │                     │  │  │                     │      │
│  └─────────────────────┘  │  └─────────────────────┘      │
│                           │                                 │
│  ⚙️ Settings:             │  📊 Status:                     │
│  ┌─────────────────────┐  │  ✅ Success!                    │
│  │ Method: Combined    │  │  Image size: 1920x1080        │
│  │ Auto-detect: ✓ Yes  │  │  Strength: 0.623              │
│  │ Strength: 0.5       │  │  Method: Combined             │
│  │ Quality: 95         │  │                                 │
│  └─────────────────────┘  │  💾 Download (click ⬇️ above)  │
│                           │                                 │
│  [📊 Analyze Image]       │                                 │
│  [🚀 Process Image]       │                                 │
│                           │                                 │
└───────────────────────────┴─────────────────────────────────┘
```

### Step-by-Step Web UI Usage

1. **Upload Your Image**
   - Drag & drop your image onto the left panel
   - Or click the upload area to browse files
   - Supported: JPG, JPEG, PNG

2. **Analyze (Recommended)**
   - Click **"📊 Analyze Image"** button
   - Review the analysis results:
     - Watermark strength estimate
     - Method recommendation
     - Strength recommendation

3. **Adjust Settings (Optional)**
   - **Method**: Choose removal algorithm
     - `Combined (Recommended)` - Best for most cases
     - `Aggressive` - For strong watermarks
     - `Bilateral` - Fast & light removal
   - **Auto-detect**: Keep enabled for best results
   - **Manual Strength**: Adjust if auto-detect is off
   - **Quality**: Keep at 95 for JPEG

4. **Process**
   - Click **"🚀 Process Image"** button
   - Wait a few seconds
   - View result on the right panel

5. **Download**
   - Click the download icon (⬇️) in the image toolbar
   - Your cleaned image is saved!

## 💻 Using the Command Line

### Basic Commands

```bash
# Check version
synthid-remover --version

# Get help
synthid-remover --help

# Analyze an image
synthid-remover analyze photo.jpg

# Process single image (auto mode)
synthid-remover single photo.jpg -o clean.jpg --auto

# Process with specific settings
synthid-remover single photo.jpg -o clean.jpg --method aggressive --strength 0.8

# Batch process folder
synthid-remover batch ./images -o ./cleaned --auto

# Batch with specific method
synthid-remover batch ./images -o ./cleaned --method combined --strength 0.6
```

### Examples

#### Example 1: Quick Single Image
```bash
synthid-remover single input.jpg -o output.jpg --auto
```

#### Example 2: Analyze First, Then Process
```bash
# Step 1: Analyze
synthid-remover analyze input.jpg

# Step 2: Use recommended settings
synthid-remover single input.jpg -o output.jpg --method aggressive --strength 0.8
```

#### Example 3: Batch Processing
```bash
# Create output directory
mkdir cleaned_photos

# Process all images
synthid-remover batch ./photos -o ./cleaned_photos --auto
```

## 🐍 Using Python API

Create a script `process.py`:

```python
from synthid_remover import SynthidRemover, RemovalMethod
from synthid_remover.utils import load_image, save_image

# Initialize remover
remover = SynthidRemover(method=RemovalMethod.COMBINED)

# Load image
image = load_image("input.jpg")

# Auto-detect and remove watermark
strength = remover.estimate_watermark_strength(image)
print(f"Detected strength: {strength:.3f}")

cleaned = remover.remove_watermark(image, strength=strength)

# Save result
save_image(cleaned, "output.jpg", quality=95)
print("Done!")
```

Run it:
```bash
python process.py
```

## 🎯 Which Method to Use?

### Decision Tree

```
Do you prefer graphical interface?
├─ YES → Use Web UI (python app.py)
│         • Easiest to use
│         • Drag & drop
│         • Visual feedback
│         • No commands to remember
│
└─ NO → Need to process many images?
    ├─ YES → Use CLI batch mode
    │         • Fast for many files
    │         • Can be scripted
    │         • Terminal-based
    │
    └─ NO → Use CLI single mode or Python API
              • One image at a time
              • Full control
              • Can integrate into scripts
```

## 📊 Comparison Table

| Method | Best For | Pros | Cons |
|--------|----------|------|------|
| **Web UI** | Beginners, Single images | Easy to use, Visual, No commands | Slower for batch |
| **CLI Single** | Quick tasks | Fast, Simple | One at a time |
| **CLI Batch** | Many images | Automated, Fast | Requires commands |
| **Python API** | Integration | Flexible, Programmable | Need coding |

## 🎓 Complete Workflows

### Workflow 1: First Time User (Web UI)

```bash
# 1. Install
pip install -r requirements.txt
pip install -e .

# 2. Launch UI
python app.py

# 3. Use browser at http://localhost:7860
# 4. Upload → Analyze → Process → Download
```

### Workflow 2: Power User (CLI Batch)

```bash
# 1. Analyze sample image
synthid-remover analyze photos/sample.jpg

# 2. Process all with recommended settings
synthid-remover batch ./photos -o ./cleaned --method aggressive --auto

# 3. Check results
ls cleaned/
```

### Workflow 3: Developer (Python API)

```python
# batch_process.py
from pathlib import Path
from synthid_remover import SynthidRemover, RemovalMethod
from synthid_remover.utils import load_image, save_image, get_image_files

input_dir = Path("./images")
output_dir = Path("./cleaned")
output_dir.mkdir(exist_ok=True)

remover = SynthidRemover(method=RemovalMethod.COMBINED)

for img_path in get_image_files(input_dir):
    image = load_image(img_path)
    strength = remover.estimate_watermark_strength(image)
    cleaned = remover.remove_watermark(image, strength=strength)
    save_image(cleaned, output_dir / img_path.name)
    print(f"✓ {img_path.name}")
```

## 🔧 Troubleshooting

### Web UI Won't Start

**Problem:** `ModuleNotFoundError: No module named 'gradio'`
```bash
# Solution:
pip install gradio
```

**Problem:** Port 7860 already in use
```bash
# Solution: Kill the process or use different port
# Edit app.py and change:
demo.launch(server_port=8080)  # Use different port
```

### CLI Not Found

**Problem:** `command not found: synthid-remover`
```bash
# Solution: Reinstall package
pip install -e .
```

### Import Errors

**Problem:** `ModuleNotFoundError: No module named 'cv2'`
```bash
# Solution: Install dependencies
pip install -r requirements.txt
sudo apt-get install -y libgl1  # Linux only
```

### Slow Processing

**Problem:** Images take too long to process
```bash
# Solutions:
# 1. Use faster method
synthid-remover single image.jpg --method bilateral

# 2. Resize large images first
# 3. Use CLI instead of UI for batch
```

## 📱 Access from Phone/Tablet

1. Find your computer's IP address:
   ```bash
   # Linux/Mac
   hostname -I
   
   # Windows
   ipconfig
   ```

2. On your phone's browser, go to:
   ```
   http://YOUR_COMPUTER_IP:7860
   ```

3. Upload/take photo and process!

## 🎉 You're Ready!

Choose your preferred method and start removing watermarks:

- 🎨 **Easy**: `python app.py` → Open browser
- ⚡ **Fast**: `synthid-remover single image.jpg --auto`
- 🚀 **Batch**: `synthid-remover batch ./images -o ./cleaned --auto`

## 📚 Learn More

- [UI_GUIDE.md](UI_GUIDE.md) - Detailed web UI guide
- [QUICKSTART.md](QUICKSTART.md) - CLI quick start
- [README.md](README.md) - Full documentation
- [DEMO.md](DEMO.md) - Examples and demos

---

**Need help?** Check the logs in your terminal window where you started the app!
