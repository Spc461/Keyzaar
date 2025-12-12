import os
from pathlib import Path
from typing import List, Union
from PIL import Image
import numpy as np


def validate_image_path(path: Union[str, Path]) -> Path:
    path = Path(path)
    if not path.exists():
        raise FileNotFoundError(f"Image file not found: {path}")
    if not path.is_file():
        raise ValueError(f"Path is not a file: {path}")
    return path


def validate_image_format(path: Union[str, Path]) -> bool:
    valid_extensions = {'.jpg', '.jpeg', '.png', '.JPG', '.JPEG', '.PNG'}
    path = Path(path)
    return path.suffix in valid_extensions


def get_image_files(directory: Union[str, Path]) -> List[Path]:
    directory = Path(directory)
    if not directory.exists():
        raise FileNotFoundError(f"Directory not found: {directory}")
    if not directory.is_dir():
        raise ValueError(f"Path is not a directory: {directory}")
    
    image_files = []
    for ext in ['*.jpg', '*.jpeg', '*.png', '*.JPG', '*.JPEG', '*.PNG']:
        image_files.extend(directory.glob(ext))
    
    return sorted(image_files)


def load_image(path: Union[str, Path]) -> np.ndarray:
    path = validate_image_path(path)
    if not validate_image_format(path):
        raise ValueError(f"Unsupported image format: {path.suffix}")
    
    img = Image.open(path)
    if img.mode != 'RGB':
        img = img.convert('RGB')
    return np.array(img)


def save_image(image: np.ndarray, path: Union[str, Path], quality: int = 95) -> None:
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    
    img = Image.fromarray(np.uint8(np.clip(image, 0, 255)))
    
    if path.suffix.lower() in ['.jpg', '.jpeg']:
        img.save(path, 'JPEG', quality=quality, optimize=True)
    else:
        img.save(path, 'PNG', optimize=True)


def create_output_filename(input_path: Union[str, Path], suffix: str = "_cleaned") -> Path:
    input_path = Path(input_path)
    stem = input_path.stem
    extension = input_path.suffix
    return Path(f"{stem}{suffix}{extension}")
