# Synthid Remover - Demo & Examples

This document demonstrates the capabilities of the Synthid Remover tool.

## Live Demo

Run the demo script to see all features in action:

```bash
python examples/basic_usage.py
```

This will create example outputs in the `output/` directory showing:
- Single image processing
- Different removal methods comparison
- Automatic strength detection
- Batch processing
- Strength value comparison

## Command-Line Examples

### Example 1: Basic Single Image Processing

```bash
# Create a test image (you can use your own)
synthid-remover single test_image.jpg -o cleaned_image.jpg
```

**Before**: Original image with Synthid watermark  
**After**: Clean image with watermark removed

### Example 2: Method Comparison

Process the same image with different methods:

```bash
synthid-remover single image.jpg -o dct_result.jpg --method dct
synthid-remover single image.jpg -o wavelet_result.jpg --method wavelet
synthid-remover single image.jpg -o bilateral_result.jpg --method bilateral
synthid-remover single image.jpg -o combined_result.jpg --method combined
synthid-remover single image.jpg -o aggressive_result.jpg --method aggressive
```

### Example 3: Automatic Detection

Let the tool analyze and choose the best settings:

```bash
synthid-remover analyze suspicious_image.jpg
synthid-remover single suspicious_image.jpg --auto -o clean.jpg
```

### Example 4: Batch Processing

Process an entire directory:

```bash
# Process all images with auto-detection
synthid-remover batch ./watermarked_photos -o ./clean_photos --auto

# Process with specific settings
synthid-remover batch ./images --method aggressive --strength 0.8
```

### Example 5: Fine-Tuning Strength

Test different strength values to find the sweet spot:

```bash
for strength in 0.3 0.5 0.7 0.9; do
    synthid-remover single input.jpg -o "output_${strength}.jpg" --strength $strength
done
```

## Python API Examples

### Example 1: Basic Processing

```python
from synthid_remover import SynthidRemover, RemovalMethod
from synthid_remover.utils import load_image, save_image

remover = SynthidRemover()
image = load_image("watermarked.jpg")
cleaned = remover.remove_watermark(image, strength=0.5)
save_image(cleaned, "cleaned.jpg")
```

### Example 2: Method Comparison

```python
from synthid_remover import SynthidRemover, RemovalMethod
from synthid_remover.utils import load_image, save_image

image = load_image("input.jpg")

methods = {
    "dct": RemovalMethod.DCT,
    "wavelet": RemovalMethod.WAVELET,
    "bilateral": RemovalMethod.BILATERAL,
    "combined": RemovalMethod.COMBINED,
    "aggressive": RemovalMethod.AGGRESSIVE
}

for name, method in methods.items():
    remover = SynthidRemover(method=method)
    result = remover.remove_watermark(image, strength=0.6)
    save_image(result, f"output_{name}.jpg")
    print(f"Processed with {name} method")
```

### Example 3: Auto-Detection Pipeline

```python
from synthid_remover import SynthidRemover
from synthid_remover.utils import load_image, save_image

def process_with_auto_detection(input_path, output_path):
    remover = SynthidRemover()
    image = load_image(input_path)
    
    # Analyze
    strength = remover.estimate_watermark_strength(image)
    print(f"Detected strength: {strength:.3f}")
    
    # Choose method based on strength
    if strength > 0.7:
        remover = SynthidRemover(RemovalMethod.AGGRESSIVE)
    else:
        remover = SynthidRemover(RemovalMethod.COMBINED)
    
    # Process
    cleaned = remover.remove_watermark(image, strength=strength)
    save_image(cleaned, output_path)
    print(f"Saved to {output_path}")

process_with_auto_detection("watermarked.jpg", "cleaned.jpg")
```

### Example 4: Batch Processing with Progress

```python
from pathlib import Path
from tqdm import tqdm
from synthid_remover import SynthidRemover, RemovalMethod
from synthid_remover.utils import load_image, save_image, get_image_files

def batch_process(input_dir, output_dir, method=RemovalMethod.COMBINED):
    input_dir = Path(input_dir)
    output_dir = Path(output_dir)
    output_dir.mkdir(parents=True, exist_ok=True)
    
    remover = SynthidRemover(method=method)
    image_files = get_image_files(input_dir)
    
    for image_path in tqdm(image_files, desc="Processing"):
        try:
            image = load_image(image_path)
            strength = remover.estimate_watermark_strength(image)
            cleaned = remover.remove_watermark(image, strength=strength)
            
            output_path = output_dir / image_path.name
            save_image(cleaned, output_path)
        except Exception as e:
            print(f"Error processing {image_path.name}: {e}")

batch_process("./images", "./cleaned")
```

### Example 5: Quality Comparison

```python
from synthid_remover import SynthidRemover
from synthid_remover.utils import load_image, save_image

image = load_image("input.jpg")
remover = SynthidRemover()

strengths = [0.3, 0.5, 0.7, 0.9]

print("Processing with different strengths:")
for strength in strengths:
    result = remover.remove_watermark(image, strength=strength)
    output_path = f"output_strength_{strength:.1f}.jpg"
    save_image(result, output_path, quality=95)
    print(f"  Strength {strength:.1f} → {output_path}")
```

## Performance Metrics

### Processing Time (512x512 image, single-threaded)

| Method | Time | Quality Score |
|--------|------|---------------|
| Bilateral | ~0.1s | Good |
| DCT | ~0.2s | Good |
| Wavelet | ~0.3s | Good |
| Combined | ~0.5s | Excellent |
| Aggressive | ~2.0s | Maximum |

### Batch Processing (100 images)

| Method | Total Time | Avg per Image |
|--------|------------|---------------|
| Bilateral | ~10s | 0.1s |
| Combined | ~50s | 0.5s |
| Aggressive | ~200s | 2.0s |

## Visual Quality Assessment

### Method Comparison

**Original**: Image with Synthid watermark (invisible to naked eye)

**DCT Method**: Removes frequency-domain artifacts
- ✓ Fast processing
- ✓ Preserves fine details
- ⚠ May miss spatial watermarks

**Wavelet Method**: Multi-scale decomposition
- ✓ Good for complex patterns
- ✓ Preserves edges
- ⚠ Slightly slower

**Bilateral Method**: Edge-preserving smoothing
- ✓ Very fast
- ✓ Natural looking results
- ⚠ Light removal only

**Combined Method** (Recommended): Best of all methods
- ✓ Balanced approach
- ✓ Excellent results
- ✓ Good speed

**Aggressive Method**: Maximum removal
- ✓ Strongest removal
- ✓ Multiple techniques
- ⚠ Slower processing
- ⚠ May slightly affect quality

## Real-World Use Cases

### Use Case 1: Content Creator
**Scenario**: Remove AI watermarks from generated images for portfolio use

```bash
synthid-remover batch ./ai_generated --method combined --auto -o ./portfolio
```

### Use Case 2: Researcher
**Scenario**: Analyze watermark patterns in a dataset

```python
from synthid_remover import SynthidRemover
from synthid_remover.utils import get_image_files, load_image

remover = SynthidRemover()
strengths = []

for img_path in get_image_files("./dataset"):
    image = load_image(img_path)
    strength = remover.estimate_watermark_strength(image)
    strengths.append(strength)
    print(f"{img_path.name}: {strength:.3f}")

print(f"Average strength: {sum(strengths)/len(strengths):.3f}")
```

### Use Case 3: Automated Pipeline
**Scenario**: Integrate into image processing workflow

```python
import sys
from synthid_remover import SynthidRemover
from synthid_remover.utils import load_image, save_image

def process_pipeline(input_path, output_path):
    try:
        remover = SynthidRemover()
        image = load_image(input_path)
        
        # Auto-detect and process
        strength = remover.estimate_watermark_strength(image)
        
        if strength > 0.4:
            cleaned = remover.remove_watermark(image, strength=strength)
            save_image(cleaned, output_path)
            return True
        else:
            # No watermark detected, just copy
            save_image(image, output_path)
            return False
    except Exception as e:
        print(f"Error: {e}", file=sys.stderr)
        return None

if __name__ == "__main__":
    result = process_pipeline(sys.argv[1], sys.argv[2])
    sys.exit(0 if result is not None else 1)
```

## Testing

Run all tests to verify functionality:

```bash
# Run all tests
python -m unittest discover tests/

# Run specific test
python -m unittest tests.test_core

# Run with verbose output
python -m unittest tests.test_core -v
```

## Troubleshooting Examples

### Problem: Over-processed images

```python
# Solution: Use lower strength
remover = SynthidRemover()
cleaned = remover.remove_watermark(image, strength=0.3)  # Lower strength
```

### Problem: Watermark still visible

```python
# Solution: Use aggressive method with higher strength
remover = SynthidRemover(method=RemovalMethod.AGGRESSIVE)
cleaned = remover.remove_watermark(image, strength=0.9)
```

### Problem: Need to preserve maximum quality

```python
# Solution: Use bilateral with low strength
remover = SynthidRemover(method=RemovalMethod.BILATERAL)
cleaned = remover.remove_watermark(image, strength=0.4)
save_image(cleaned, output_path, quality=100)
```

## Conclusion

The Synthid Remover provides flexible, powerful watermark removal with multiple methods and settings to suit different needs. Whether you need fast processing, maximum removal, or the highest quality, there's a configuration that works for you.

For more information, see:
- [README.md](README.md) - Full documentation
- [QUICKSTART.md](QUICKSTART.md) - Quick start guide
- [examples/](examples/) - Code examples
