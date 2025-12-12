import unittest
import tempfile
import shutil
from pathlib import Path
import numpy as np
from PIL import Image

from synthid_remover.utils import (
    validate_image_path,
    validate_image_format,
    get_image_files,
    load_image,
    save_image,
    create_output_filename
)


class TestUtils(unittest.TestCase):
    
    def setUp(self):
        self.temp_dir = tempfile.mkdtemp()
        self.temp_path = Path(self.temp_dir)
        
        test_image = Image.new('RGB', (100, 100), color='red')
        self.test_jpg = self.temp_path / "test.jpg"
        self.test_png = self.temp_path / "test.png"
        test_image.save(self.test_jpg)
        test_image.save(self.test_png)
    
    def tearDown(self):
        shutil.rmtree(self.temp_dir)
    
    def test_validate_image_path(self):
        result = validate_image_path(self.test_jpg)
        self.assertEqual(result, self.test_jpg)
        
        with self.assertRaises(FileNotFoundError):
            validate_image_path(self.temp_path / "nonexistent.jpg")
    
    def test_validate_image_format(self):
        self.assertTrue(validate_image_format(self.test_jpg))
        self.assertTrue(validate_image_format(self.test_png))
        self.assertTrue(validate_image_format("test.JPEG"))
        self.assertTrue(validate_image_format("test.PNG"))
        
        self.assertFalse(validate_image_format("test.txt"))
        self.assertFalse(validate_image_format("test.pdf"))
    
    def test_get_image_files(self):
        image_files = get_image_files(self.temp_path)
        self.assertEqual(len(image_files), 2)
        
        with self.assertRaises(FileNotFoundError):
            get_image_files(self.temp_path / "nonexistent")
    
    def test_load_image(self):
        image = load_image(self.test_jpg)
        
        self.assertIsInstance(image, np.ndarray)
        self.assertEqual(image.ndim, 3)
        self.assertEqual(image.shape[2], 3)
        
        with self.assertRaises(FileNotFoundError):
            load_image(self.temp_path / "nonexistent.jpg")
    
    def test_save_image(self):
        test_array = np.random.randint(0, 255, (100, 100, 3), dtype=np.uint8)
        output_path = self.temp_path / "output.jpg"
        
        save_image(test_array, output_path)
        self.assertTrue(output_path.exists())
        
        loaded = load_image(output_path)
        self.assertEqual(loaded.shape, test_array.shape)
    
    def test_create_output_filename(self):
        result = create_output_filename("test.jpg")
        self.assertEqual(result, Path("test_cleaned.jpg"))
        
        result = create_output_filename("image.png", suffix="_processed")
        self.assertEqual(result, Path("image_processed.png"))


if __name__ == '__main__':
    unittest.main()
