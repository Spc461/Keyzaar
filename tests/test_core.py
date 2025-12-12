import unittest
import numpy as np
from synthid_remover.core import SynthidRemover, RemovalMethod


class TestSynthidRemover(unittest.TestCase):
    
    def setUp(self):
        self.test_image = np.random.randint(0, 255, (100, 100, 3), dtype=np.uint8)
    
    def test_initialization(self):
        remover = SynthidRemover()
        self.assertEqual(remover.method, RemovalMethod.COMBINED)
        
        remover = SynthidRemover(method=RemovalMethod.DCT)
        self.assertEqual(remover.method, RemovalMethod.DCT)
    
    def test_remove_watermark_invalid_input(self):
        remover = SynthidRemover()
        
        with self.assertRaises(ValueError):
            remover.remove_watermark("not an array")
        
        with self.assertRaises(ValueError):
            remover.remove_watermark(np.zeros((100, 100)))
    
    def test_remove_watermark_shape(self):
        remover = SynthidRemover()
        result = remover.remove_watermark(self.test_image)
        
        self.assertEqual(result.shape, self.test_image.shape)
        self.assertEqual(result.dtype, np.uint8)
    
    def test_dct_method(self):
        remover = SynthidRemover(method=RemovalMethod.DCT)
        result = remover.remove_watermark(self.test_image, strength=0.5)
        
        self.assertEqual(result.shape, self.test_image.shape)
        self.assertTrue(np.all(result >= 0) and np.all(result <= 255))
    
    def test_wavelet_method(self):
        remover = SynthidRemover(method=RemovalMethod.WAVELET)
        result = remover.remove_watermark(self.test_image, strength=0.5)
        
        self.assertEqual(result.shape, self.test_image.shape)
        self.assertTrue(np.all(result >= 0) and np.all(result <= 255))
    
    def test_bilateral_method(self):
        remover = SynthidRemover(method=RemovalMethod.BILATERAL)
        result = remover.remove_watermark(self.test_image, strength=0.5)
        
        self.assertEqual(result.shape, self.test_image.shape)
        self.assertTrue(np.all(result >= 0) and np.all(result <= 255))
    
    def test_combined_method(self):
        remover = SynthidRemover(method=RemovalMethod.COMBINED)
        result = remover.remove_watermark(self.test_image, strength=0.5)
        
        self.assertEqual(result.shape, self.test_image.shape)
        self.assertTrue(np.all(result >= 0) and np.all(result <= 255))
    
    def test_aggressive_method(self):
        remover = SynthidRemover(method=RemovalMethod.AGGRESSIVE)
        result = remover.remove_watermark(self.test_image, strength=0.7)
        
        self.assertEqual(result.shape, self.test_image.shape)
        self.assertTrue(np.all(result >= 0) and np.all(result <= 255))
    
    def test_strength_values(self):
        remover = SynthidRemover()
        
        result_low = remover.remove_watermark(self.test_image, strength=0.1)
        result_high = remover.remove_watermark(self.test_image, strength=0.9)
        
        self.assertEqual(result_low.shape, self.test_image.shape)
        self.assertEqual(result_high.shape, self.test_image.shape)
    
    def test_estimate_watermark_strength(self):
        remover = SynthidRemover()
        strength = remover.estimate_watermark_strength(self.test_image)
        
        self.assertIsInstance(strength, float)
        self.assertGreaterEqual(strength, 0.0)
        self.assertLessEqual(strength, 1.0)


if __name__ == '__main__':
    unittest.main()
