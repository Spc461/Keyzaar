#!/usr/bin/env python3
"""
Basic usage examples for the Synthid Remover library
"""

import sys
from pathlib import Path
import numpy as np
from PIL import Image

sys.path.insert(0, str(Path(__file__).parent.parent))

from synthid_remover import SynthidRemover, RemovalMethod
from synthid_remover.utils import load_image, save_image


def example_single_image():
    print("Example 1: Process a single image with default settings")
    print("-" * 60)
    
    remover = SynthidRemover(method=RemovalMethod.COMBINED)
    
    test_image = np.random.randint(0, 255, (512, 512, 3), dtype=np.uint8)
    Image.fromarray(test_image).save("output/test_input.jpg")
    print("Created test image: output/test_input.jpg")
    
    image = load_image("output/test_input.jpg")
    
    cleaned_image = remover.remove_watermark(image, strength=0.5)
    
    save_image(cleaned_image, "output/test_cleaned.jpg")
    print("Saved cleaned image: output/test_cleaned.jpg")
    print()


def example_different_methods():
    print("Example 2: Compare different removal methods")
    print("-" * 60)
    
    test_image = np.random.randint(0, 255, (512, 512, 3), dtype=np.uint8)
    
    methods = [
        RemovalMethod.DCT,
        RemovalMethod.WAVELET,
        RemovalMethod.BILATERAL,
        RemovalMethod.COMBINED,
        RemovalMethod.AGGRESSIVE
    ]
    
    for method in methods:
        remover = SynthidRemover(method=method)
        cleaned = remover.remove_watermark(test_image, strength=0.6)
        output_path = f"output/cleaned_{method.value}.jpg"
        save_image(cleaned, output_path)
        print(f"Processed with {method.value:12} -> {output_path}")
    
    print()


def example_auto_strength():
    print("Example 3: Automatic strength detection")
    print("-" * 60)
    
    test_image = np.random.randint(0, 255, (512, 512, 3), dtype=np.uint8)
    
    remover = SynthidRemover()
    
    estimated_strength = remover.estimate_watermark_strength(test_image)
    print(f"Estimated watermark strength: {estimated_strength:.3f}")
    
    cleaned = remover.remove_watermark(test_image, strength=estimated_strength)
    save_image(cleaned, "output/auto_strength_cleaned.jpg")
    print(f"Processed with auto-detected strength")
    print()


def example_batch_processing():
    print("Example 4: Batch processing simulation")
    print("-" * 60)
    
    Path("output/batch").mkdir(parents=True, exist_ok=True)
    
    for i in range(3):
        test_image = np.random.randint(0, 255, (512, 512, 3), dtype=np.uint8)
        Image.fromarray(test_image).save(f"output/batch/input_{i+1}.jpg")
    
    print("Created 3 test images in output/batch/")
    
    remover = SynthidRemover(method=RemovalMethod.COMBINED)
    
    input_dir = Path("output/batch")
    output_dir = Path("output/batch_cleaned")
    output_dir.mkdir(parents=True, exist_ok=True)
    
    for image_path in input_dir.glob("*.jpg"):
        image = load_image(image_path)
        cleaned = remover.remove_watermark(image, strength=0.5)
        output_path = output_dir / image_path.name
        save_image(cleaned, output_path)
        print(f"Processed: {image_path.name}")
    
    print(f"All images saved to {output_dir}/")
    print()


def example_strength_comparison():
    print("Example 5: Compare different strength values")
    print("-" * 60)
    
    test_image = np.random.randint(0, 255, (512, 512, 3), dtype=np.uint8)
    
    remover = SynthidRemover(method=RemovalMethod.COMBINED)
    
    strengths = [0.3, 0.5, 0.7, 0.9]
    
    for strength in strengths:
        cleaned = remover.remove_watermark(test_image, strength=strength)
        output_path = f"output/strength_{int(strength*10)}.jpg"
        save_image(cleaned, output_path)
        print(f"Strength {strength:.1f} -> {output_path}")
    
    print()


if __name__ == "__main__":
    print("\n" + "=" * 60)
    print("Synthid Remover - Usage Examples")
    print("=" * 60 + "\n")
    
    Path("output").mkdir(exist_ok=True)
    
    example_single_image()
    example_different_methods()
    example_auto_strength()
    example_batch_processing()
    example_strength_comparison()
    
    print("=" * 60)
    print("All examples completed successfully!")
    print("Check the 'output/' directory for results")
    print("=" * 60)
