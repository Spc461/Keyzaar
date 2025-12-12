#!/bin/bash
# CLI Usage Examples for Synthid Remover

echo "========================================="
echo "Synthid Remover - CLI Examples"
echo "========================================="
echo ""

echo "1. Process a single image with default settings:"
echo "   synthid-remover single input.jpg -o output.jpg"
echo ""

echo "2. Process with specific method and strength:"
echo "   synthid-remover single input.jpg --method aggressive --strength 0.8"
echo ""

echo "3. Use auto-detection for watermark strength:"
echo "   synthid-remover single input.jpg --auto"
echo ""

echo "4. Analyze an image to estimate watermark strength:"
echo "   synthid-remover analyze input.jpg"
echo ""

echo "5. Batch process all images in a directory:"
echo "   synthid-remover batch ./images -o ./cleaned"
echo ""

echo "6. Batch process with auto-detection:"
echo "   synthid-remover batch ./images --auto --method combined"
echo ""

echo "7. Process with different methods:"
echo "   synthid-remover single input.jpg --method dct"
echo "   synthid-remover single input.jpg --method wavelet"
echo "   synthid-remover single input.jpg --method bilateral"
echo "   synthid-remover single input.jpg --method combined"
echo "   synthid-remover single input.jpg --method aggressive"
echo ""

echo "8. Specify output quality for JPEG:"
echo "   synthid-remover single input.jpg -o output.jpg --quality 100"
echo ""

echo "9. Get help:"
echo "   synthid-remover --help"
echo "   synthid-remover single --help"
echo "   synthid-remover batch --help"
echo ""

echo "========================================="
echo "Method descriptions:"
echo "  - dct:        DCT-based frequency domain filtering"
echo "  - wavelet:    Wavelet transformation denoising"
echo "  - bilateral:  Edge-preserving bilateral filtering"
echo "  - combined:   Combination of multiple methods (recommended)"
echo "  - aggressive: Most thorough removal (may affect quality)"
echo "========================================="
