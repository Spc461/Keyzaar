# Synthid Remover

A powerful Python tool for removing Google Gemini Synthid watermarks from images. Supports multiple removal methods, batch processing, and automatic watermark detection.

## Features

- **🎨 Web UI**: Beautiful drag-and-drop interface for easy use
- **Multiple Removal Methods**: DCT, Wavelet, Bilateral, Combined, and Aggressive approaches
- **Automatic Detection**: Estimates watermark strength automatically
- **Batch Processing**: Process multiple images at once
- **Format Support**: JPEG and PNG images
- **CLI & Library**: Use as command-line tool or Python library
- **High Quality**: Preserves image quality while removing watermarks

## Installation

### From Source

```bash
# Clone the repository
git clone https://github.com/keyzaar/synthid-remover.git
cd synthid-remover

# Install dependencies
pip install -r requirements.txt

# Install the package
pip install -e .
```

### Requirements

- Python 3.8+
- NumPy
- OpenCV
- Pillow
- SciPy
- Click
- tqdm
- Gradio (for Web UI)

## Usage

### 🎨 Web UI (Easiest!)

Launch the beautiful web interface with drag-and-drop support:

```bash
python app.py
```

Then open your browser to **http://localhost:7860**

**Features:**
- 📤 Drag & drop image upload
- 📊 One-click watermark analysis
- ⚙️ Easy settings adjustment
- 📥 Instant preview and download
- 💡 Built-in tips and recommendations

**See [UI_GUIDE.md](UI_GUIDE.md) for detailed web UI documentation.**

---

### Command Line Interface

#### Single Image Processing

```bash
# Basic usage
synthid-remover single input.jpg -o output.jpg

# With specific method and strength
synthid-remover single input.jpg --method aggressive --strength 0.8

# Auto-detect watermark strength
synthid-remover single input.jpg --auto

# Specify output quality
synthid-remover single input.jpg -o output.jpg --quality 100
```

#### Batch Processing

```bash
# Process all images in a directory
synthid-remover batch ./images -o ./cleaned

# With auto-detection
synthid-remover batch ./images --auto --method combined

# With specific settings
synthid-remover batch ./images -o ./output --method aggressive --strength 0.7
```

#### Image Analysis

```bash
# Analyze watermark strength
synthid-remover analyze input.jpg
```

### Python Library

```python
from synthid_remover import SynthidRemover, RemovalMethod
from synthid_remover.utils import load_image, save_image

# Initialize remover
remover = SynthidRemover(method=RemovalMethod.COMBINED)

# Load image
image = load_image("input.jpg")

# Remove watermark
cleaned_image = remover.remove_watermark(image, strength=0.5)

# Save result
save_image(cleaned_image, "output.jpg")

# Auto-detect strength
strength = remover.estimate_watermark_strength(image)
cleaned = remover.remove_watermark(image, strength=strength)
```

## Removal Methods

### DCT (Discrete Cosine Transform)
Frequency domain filtering to remove watermark patterns embedded in DCT coefficients.

**Best for**: Images with frequency-domain watermarks  
**Strength**: 0.3-0.7

```bash
synthid-remover single input.jpg --method dct --strength 0.5
```

### Wavelet
Wavelet transformation-based denoising to remove multi-scale watermark components.

**Best for**: Complex watermark patterns  
**Strength**: 0.4-0.8

```bash
synthid-remover single input.jpg --method wavelet --strength 0.6
```

### Bilateral
Edge-preserving bilateral filtering to smooth watermark while maintaining image details.

**Best for**: Spatial domain watermarks  
**Strength**: 0.3-0.6

```bash
synthid-remover single input.jpg --method bilateral --strength 0.5
```

### Combined (Recommended)
Combines DCT, bilateral filtering, and optionally wavelet methods for robust removal.

**Best for**: General purpose, unknown watermark types  
**Strength**: 0.4-0.7

```bash
synthid-remover single input.jpg --method combined --strength 0.5
```

### Aggressive
Most thorough removal using multiple techniques and denoising. May slightly affect image quality.

**Best for**: Strong watermarks, when quality loss is acceptable  
**Strength**: 0.6-1.0

```bash
synthid-remover single input.jpg --method aggressive --strength 0.8
```

## Examples

### Example 1: Basic Usage

```bash
# Process a single image
synthid-remover single photo.jpg -o photo_clean.jpg
```

### Example 2: Batch Processing with Auto-Detection

```bash
# Process all images in a directory
synthid-remover batch ./watermarked_images -o ./clean_images --auto
```

### Example 3: Python Script

```python
from synthid_remover import SynthidRemover, RemovalMethod
from synthid_remover.utils import load_image, save_image
from pathlib import Path

# Initialize remover
remover = SynthidRemover(method=RemovalMethod.COMBINED)

# Process multiple images
input_dir = Path("./images")
output_dir = Path("./cleaned")
output_dir.mkdir(exist_ok=True)

for image_path in input_dir.glob("*.jpg"):
    # Load and process
    image = load_image(image_path)
    
    # Auto-detect strength
    strength = remover.estimate_watermark_strength(image)
    
    # Remove watermark
    cleaned = remover.remove_watermark(image, strength=strength)
    
    # Save result
    output_path = output_dir / image_path.name
    save_image(cleaned, output_path)
    print(f"Processed: {image_path.name}")
```

### Example 4: Compare Methods

See `examples/basic_usage.py` for comprehensive examples including:
- Single image processing
- Different removal methods comparison
- Automatic strength detection
- Batch processing
- Strength value comparison

Run the examples:
```bash
python examples/basic_usage.py
```

## How It Works

The tool uses multiple image processing techniques to detect and remove Synthid watermarks:

1. **Frequency Domain Analysis**: DCT-based filtering removes patterns embedded in frequency coefficients
2. **Wavelet Transformation**: Multi-scale decomposition to isolate and remove watermark components
3. **Spatial Filtering**: Bilateral filtering preserves edges while smoothing watermark artifacts
4. **Adaptive Processing**: Auto-detection analyzes high-frequency content to estimate watermark strength
5. **Combined Approach**: Multiple methods work together for robust removal

## Parameters

### Strength (0.0 - 1.0)

Controls the aggressiveness of watermark removal:

- **0.1-0.3**: Minimal removal, preserves maximum quality
- **0.4-0.6**: Moderate removal, balanced approach (recommended)
- **0.7-0.9**: Strong removal, may slightly affect quality
- **1.0**: Maximum removal, noticeable quality impact

### Quality (1-100, JPEG only)

Output JPEG quality level:

- **85-95**: Good balance (default: 95)
- **96-100**: Maximum quality, larger file size

## Testing

Run the test suite:

```bash
# Run all tests
python -m pytest tests/

# Run with coverage
python -m pytest tests/ --cov=synthid_remover

# Run specific test file
python -m pytest tests/test_core.py
```

Or using unittest:

```bash
python -m unittest discover tests/
```

## Project Structure

```
synthid-remover/
├── synthid_remover/          # Main package
│   ├── __init__.py          # Package initialization
│   ├── core.py              # Core removal algorithms
│   ├── cli.py               # Command-line interface
│   └── utils.py             # Utility functions
├── tests/                   # Test files
│   ├── __init__.py
│   ├── test_core.py
│   └── test_utils.py
├── examples/                # Usage examples
│   ├── basic_usage.py       # Python examples
│   └── cli_examples.sh      # CLI examples
├── output/                  # Output directory (created at runtime)
├── requirements.txt         # Python dependencies
├── setup.py                # Package setup
└── README.md               # Documentation
```

## Technical Details

### Watermark Detection

The tool estimates watermark strength by analyzing:
- High-frequency DCT coefficients
- Energy distribution in frequency domain
- Statistical properties of image noise

### Removal Techniques

1. **DCT Filtering**: Attenuates high-frequency components where watermarks are typically embedded
2. **Wavelet Thresholding**: Soft thresholding of wavelet coefficients to remove watermark noise
3. **Bilateral Filtering**: Preserves edges while smoothing watermark artifacts
4. **Non-Local Means Denoising**: Advanced denoising for aggressive removal

## Limitations

- **Quality Trade-off**: Stronger removal may slightly reduce image quality
- **Visible Watermarks**: Designed for invisible/embedded watermarks; visible watermarks may require inpainting
- **Format Support**: Currently supports JPEG and PNG; other formats may need conversion
- **Processing Time**: Aggressive method is slower due to multiple processing stages

## Contributing

Contributions are welcome! Please feel free to submit issues, feature requests, or pull requests.

## License

MIT License - see LICENSE file for details

## Disclaimer

This tool is provided for educational and research purposes. Users are responsible for ensuring they have the right to modify images and comply with applicable laws and terms of service.

## Acknowledgments

- Built with OpenCV, NumPy, SciPy, and Pillow
- Inspired by research in digital watermarking and image forensics

## Support

For issues, questions, or feature requests, please open an issue on GitHub.

---

**Note**: Synthid is a trademark of Google DeepMind. This tool is an independent implementation and is not affiliated with or endorsed by Google.
