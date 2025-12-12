import click
import sys
from pathlib import Path
from tqdm import tqdm
import logging

from .core import SynthidRemover, RemovalMethod
from .utils import (
    validate_image_path,
    validate_image_format,
    get_image_files,
    load_image,
    save_image,
    create_output_filename
)

logging.basicConfig(level=logging.INFO, format='%(levelname)s: %(message)s')
logger = logging.getLogger(__name__)


@click.group()
@click.version_option(version='1.0.0')
def main():
    """
    Synthid Remover - Remove Google Gemini Synthid watermarks from images
    
    A tool for detecting and removing Synthid watermarks from JPEG and PNG images.
    Supports both single image and batch processing modes.
    """
    pass


@main.command()
@click.argument('input_path', type=click.Path(exists=True))
@click.option('-o', '--output', type=click.Path(), 
              help='Output file path (default: input_cleaned.ext)')
@click.option('-m', '--method', 
              type=click.Choice(['dct', 'wavelet', 'bilateral', 'combined', 'aggressive']),
              default='combined',
              help='Watermark removal method (default: combined)')
@click.option('-s', '--strength', type=float, default=0.5,
              help='Removal strength 0.0-1.0 (default: 0.5)')
@click.option('-a', '--auto', is_flag=True,
              help='Automatically estimate watermark strength')
@click.option('-q', '--quality', type=int, default=95,
              help='Output JPEG quality 1-100 (default: 95)')
def single(input_path, output, method, strength, auto, quality):
    """
    Remove watermark from a single image
    
    Example:
        synthid-remover single input.jpg -o output.jpg
        synthid-remover single input.png --method aggressive --strength 0.8
    """
    try:
        input_path = Path(input_path)
        
        if not validate_image_format(input_path):
            logger.error(f"Unsupported image format: {input_path.suffix}")
            logger.info("Supported formats: JPEG, PNG")
            sys.exit(1)
        
        logger.info(f"Loading image: {input_path}")
        image = load_image(input_path)
        
        method_enum = RemovalMethod(method)
        remover = SynthidRemover(method=method_enum)
        
        if auto:
            strength = remover.estimate_watermark_strength(image)
            logger.info(f"Using auto-detected strength: {strength:.3f}")
        
        logger.info(f"Processing image with {method} method (strength: {strength})")
        cleaned_image = remover.remove_watermark(image, strength=strength)
        
        if output is None:
            output = input_path.parent / create_output_filename(input_path)
        else:
            output = Path(output)
        
        logger.info(f"Saving cleaned image: {output}")
        save_image(cleaned_image, output, quality=quality)
        
        logger.info("✓ Successfully removed watermark")
        
    except Exception as e:
        logger.error(f"Error processing image: {e}")
        sys.exit(1)


@main.command()
@click.argument('input_dir', type=click.Path(exists=True, file_okay=False))
@click.option('-o', '--output-dir', type=click.Path(),
              help='Output directory (default: input_dir/cleaned)')
@click.option('-m', '--method',
              type=click.Choice(['dct', 'wavelet', 'bilateral', 'combined', 'aggressive']),
              default='combined',
              help='Watermark removal method (default: combined)')
@click.option('-s', '--strength', type=float, default=0.5,
              help='Removal strength 0.0-1.0 (default: 0.5)')
@click.option('-a', '--auto', is_flag=True,
              help='Automatically estimate watermark strength for each image')
@click.option('-q', '--quality', type=int, default=95,
              help='Output JPEG quality 1-100 (default: 95)')
def batch(input_dir, output_dir, method, strength, auto, quality):
    """
    Remove watermarks from multiple images in a directory
    
    Example:
        synthid-remover batch ./images -o ./cleaned
        synthid-remover batch ./images --method aggressive --auto
    """
    try:
        input_dir = Path(input_dir)
        
        image_files = get_image_files(input_dir)
        
        if not image_files:
            logger.error(f"No supported images found in: {input_dir}")
            logger.info("Supported formats: JPEG, PNG")
            sys.exit(1)
        
        if output_dir is None:
            output_dir = input_dir / "cleaned"
        else:
            output_dir = Path(output_dir)
        
        output_dir.mkdir(parents=True, exist_ok=True)
        
        logger.info(f"Found {len(image_files)} images to process")
        logger.info(f"Output directory: {output_dir}")
        
        method_enum = RemovalMethod(method)
        remover = SynthidRemover(method=method_enum)
        
        successful = 0
        failed = 0
        
        for image_path in tqdm(image_files, desc="Processing images"):
            try:
                image = load_image(image_path)
                
                current_strength = strength
                if auto:
                    current_strength = remover.estimate_watermark_strength(image)
                
                cleaned_image = remover.remove_watermark(image, strength=current_strength)
                
                output_path = output_dir / image_path.name
                save_image(cleaned_image, output_path, quality=quality)
                
                successful += 1
                
            except Exception as e:
                logger.error(f"Failed to process {image_path.name}: {e}")
                failed += 1
                continue
        
        logger.info(f"\n✓ Batch processing complete")
        logger.info(f"  Successful: {successful}")
        if failed > 0:
            logger.info(f"  Failed: {failed}")
        
    except Exception as e:
        logger.error(f"Error during batch processing: {e}")
        sys.exit(1)


@main.command()
@click.argument('input_path', type=click.Path(exists=True))
def analyze(input_path):
    """
    Analyze an image to estimate watermark presence and strength
    
    Example:
        synthid-remover analyze input.jpg
    """
    try:
        input_path = Path(input_path)
        
        if not validate_image_format(input_path):
            logger.error(f"Unsupported image format: {input_path.suffix}")
            sys.exit(1)
        
        logger.info(f"Analyzing image: {input_path}")
        image = load_image(input_path)
        
        remover = SynthidRemover()
        strength = remover.estimate_watermark_strength(image)
        
        click.echo(f"\n{'='*50}")
        click.echo(f"Image: {input_path.name}")
        click.echo(f"Size: {image.shape[1]}x{image.shape[0]}")
        click.echo(f"Estimated watermark strength: {strength:.3f}")
        
        if strength < 0.3:
            click.echo("Assessment: Low/No watermark detected")
            click.echo("Recommendation: Use strength 0.3-0.5")
        elif strength < 0.6:
            click.echo("Assessment: Moderate watermark detected")
            click.echo("Recommendation: Use strength 0.5-0.7")
        else:
            click.echo("Assessment: Strong watermark detected")
            click.echo("Recommendation: Use strength 0.7-1.0 or 'aggressive' method")
        
        click.echo(f"{'='*50}\n")
        
    except Exception as e:
        logger.error(f"Error analyzing image: {e}")
        sys.exit(1)


if __name__ == '__main__':
    main()
