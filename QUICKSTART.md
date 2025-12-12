# Quick Start Guide

Get started with Synthid Remover in 5 minutes!

## Installation

```bash
# Install dependencies
pip install -r requirements.txt

# Install the package
pip install -e .
```

## Basic Usage

### 1. Remove watermark from a single image

```bash
synthid-remover single photo.jpg -o clean_photo.jpg
```

### 2. Analyze an image first

```bash
synthid-remover analyze photo.jpg
```

Output:
```
==================================================
Image: photo.jpg
Size: 1920x1080
Estimated watermark strength: 0.654
Assessment: Strong watermark detected
Recommendation: Use strength 0.7-1.0 or 'aggressive' method
==================================================
```

### 3. Process with recommended settings

```bash
synthid-remover single photo.jpg -o clean_photo.jpg --method aggressive --strength 0.8
```

### 4. Batch process a folder

```bash
synthid-remover batch ./my_images -o ./cleaned_images --auto
```

## Python API

```python
from synthid_remover import SynthidRemover, RemovalMethod
from synthid_remover.utils import load_image, save_image

# Load and process
remover = SynthidRemover(method=RemovalMethod.COMBINED)
image = load_image("photo.jpg")

# Auto-detect and remove
strength = remover.estimate_watermark_strength(image)
cleaned = remover.remove_watermark(image, strength=strength)

# Save result
save_image(cleaned, "clean_photo.jpg")
```

## Method Selection Guide

| Method | Speed | Quality | Best For |
|--------|-------|---------|----------|
| `bilateral` | Fast | Good | Light watermarks |
| `dct` | Fast | Good | Frequency watermarks |
| `wavelet` | Medium | Good | Complex patterns |
| `combined` | Medium | Best | General purpose ⭐ |
| `aggressive` | Slow | High removal | Strong watermarks |

## Tips

1. **Start with analysis**: Always run `analyze` first to understand the watermark strength
2. **Use auto mode**: The `--auto` flag automatically detects the best strength
3. **Start conservative**: Begin with `combined` method and strength 0.5
4. **Batch processing**: Use `batch` command for multiple images
5. **Quality settings**: For JPEG, use `--quality 95` or higher for best results

## Examples

See `examples/basic_usage.py` for comprehensive examples:

```bash
python examples/basic_usage.py
```

This will create various output files showing different methods and strengths.

## Troubleshooting

### Issue: Output quality is poor
**Solution**: Increase strength value or try `aggressive` method

### Issue: Watermark still visible
**Solution**: Try `--auto` flag or increase strength to 0.7-0.9

### Issue: Image looks over-processed
**Solution**: Decrease strength value (0.3-0.5) or use `bilateral` method

## Next Steps

- Read the full [README.md](README.md) for detailed documentation
- Check [examples/](examples/) for more usage patterns
- Run tests: `python -m unittest discover tests/`

Happy watermark removing! 🎉
