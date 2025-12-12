import cv2
import numpy as np
from scipy import fftpack
from scipy.ndimage import median_filter
from enum import Enum
from typing import Tuple, Optional
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class RemovalMethod(Enum):
    DCT = "dct"
    WAVELET = "wavelet"
    BILATERAL = "bilateral"
    COMBINED = "combined"
    AGGRESSIVE = "aggressive"


class SynthidRemover:
    def __init__(self, method: RemovalMethod = RemovalMethod.COMBINED):
        self.method = method
        logger.info(f"Initialized SynthidRemover with method: {method.value}")
    
    def remove_watermark(self, image: np.ndarray, strength: float = 0.5) -> np.ndarray:
        if not isinstance(image, np.ndarray):
            raise ValueError("Input must be a numpy array")
        
        if image.ndim != 3 or image.shape[2] != 3:
            raise ValueError("Input must be a 3-channel RGB image")
        
        strength = np.clip(strength, 0.0, 1.0)
        
        logger.info(f"Removing watermark using {self.method.value} method (strength: {strength})")
        
        # First remove bottom-right logo (Google Gemini)
        image = self._remove_corner_logo(image)
        
        if self.method == RemovalMethod.DCT:
            return self._remove_dct(image, strength)
        elif self.method == RemovalMethod.WAVELET:
            return self._remove_wavelet(image, strength)
        elif self.method == RemovalMethod.BILATERAL:
            return self._remove_bilateral(image, strength)
        elif self.method == RemovalMethod.AGGRESSIVE:
            return self._remove_aggressive(image, strength)
        else:
            return self._remove_combined(image, strength)
    
    def _remove_dct(self, image: np.ndarray, strength: float) -> np.ndarray:
        result = np.zeros_like(image, dtype=np.float32)
        
        for channel in range(3):
            channel_data = image[:, :, channel].astype(np.float32)
            
            dct = fftpack.dct(fftpack.dct(channel_data.T, norm='ortho').T, norm='ortho')
            
            threshold = np.std(dct) * strength * 0.3
            mask = np.abs(dct) > threshold
            dct_filtered = dct * mask
            
            high_freq_mask = np.ones_like(dct)
            h, w = dct.shape
            center_ratio = 1.0 - (strength * 0.5)
            high_freq_mask[:int(h*center_ratio), :int(w*center_ratio)] = 1.0
            high_freq_mask[int(h*center_ratio):, int(w*center_ratio):] *= (1.0 - strength * 0.3)
            
            dct_filtered *= high_freq_mask
            
            reconstructed = fftpack.idct(fftpack.idct(dct_filtered.T, norm='ortho').T, norm='ortho')
            result[:, :, channel] = reconstructed
        
        return np.clip(result, 0, 255).astype(np.uint8)
    
    def _remove_wavelet(self, image: np.ndarray, strength: float) -> np.ndarray:
        result = np.zeros_like(image, dtype=np.float32)
        
        for channel in range(3):
            channel_data = image[:, :, channel].astype(np.float32)
            
            coeffs = self._dwt2d(channel_data)
            
            threshold = np.std(coeffs[1][0]) * strength
            ll, (lh, hl, hh) = coeffs
            
            lh = self._soft_threshold(lh, threshold)
            hl = self._soft_threshold(hl, threshold)
            hh = self._soft_threshold(hh, threshold)
            
            coeffs = (ll, (lh, hl, hh))
            
            reconstructed = self._idwt2d(coeffs)
            
            if reconstructed.shape != channel_data.shape:
                reconstructed = cv2.resize(reconstructed, 
                                          (channel_data.shape[1], channel_data.shape[0]))
            
            result[:, :, channel] = reconstructed
        
        return np.clip(result, 0, 255).astype(np.uint8)
    
    def _remove_bilateral(self, image: np.ndarray, strength: float) -> np.ndarray:
        d = int(9 + strength * 6)
        sigma_color = 75 + strength * 50
        sigma_space = 75 + strength * 50
        
        filtered = cv2.bilateralFilter(image, d, sigma_color, sigma_space)
        
        alpha = 1.0 - (strength * 0.3)
        result = cv2.addWeighted(image, alpha, filtered, 1.0 - alpha, 0)
        
        return result.astype(np.uint8)
    
    def _remove_combined(self, image: np.ndarray, strength: float) -> np.ndarray:
        dct_result = self._remove_dct(image, strength * 0.7)
        
        bilateral_result = self._remove_bilateral(dct_result, strength * 0.5)
        
        if strength > 0.5:
            wavelet_result = self._remove_wavelet(bilateral_result, strength * 0.4)
            return wavelet_result
        
        return bilateral_result
    
    def _remove_aggressive(self, image: np.ndarray, strength: float) -> np.ndarray:
        # Apply multiple passes of different methods
        result = self._remove_dct(image, min(strength * 1.5, 1.0))
        
        result = self._remove_bilateral(result, min(strength * 1.3, 1.0))
        
        result = self._remove_wavelet(result, min(strength, 1.0))
        
        # Apply morphological operations to remove remaining artifacts
        kernel = np.ones((5, 5), np.float32) / 25
        result = cv2.filter2D(result, -1, kernel)
        
        # Strong denoising
        denoised = cv2.fastNlMeansDenoisingColored(
            result, None, 
            h=int(15 * strength), 
            hColor=int(15 * strength), 
            templateWindowSize=7, 
            searchWindowSize=21
        )
        
        # Additional median blur to remove persistent patterns
        result = cv2.medianBlur(denoised, 5)
        
        # Apply another pass of bilateral filtering
        result = cv2.bilateralFilter(result, 9, 100, 100)
        
        alpha = 0.6
        result = cv2.addWeighted(denoised, alpha, result, 1.0 - alpha, 0)
        
        return result.astype(np.uint8)
    
    def _dwt2d(self, data: np.ndarray) -> Tuple:
        rows, cols = data.shape
        
        row_avg = (data[:, ::2] + data[:, 1::2]) / 2
        row_diff = (data[:, ::2] - data[:, 1::2]) / 2
        
        ll = (row_avg[::2, :] + row_avg[1::2, :]) / 2
        lh = (row_avg[::2, :] - row_avg[1::2, :]) / 2
        hl = (row_diff[::2, :] + row_diff[1::2, :]) / 2
        hh = (row_diff[::2, :] - row_diff[1::2, :]) / 2
        
        return (ll, (lh, hl, hh))
    
    def _idwt2d(self, coeffs: Tuple) -> np.ndarray:
        ll, (lh, hl, hh) = coeffs
        
        row_avg = np.zeros((ll.shape[0] * 2, ll.shape[1]))
        row_avg[::2, :] = ll + lh
        row_avg[1::2, :] = ll - lh
        
        row_diff = np.zeros((hl.shape[0] * 2, hl.shape[1]))
        row_diff[::2, :] = hl + hh
        row_diff[1::2, :] = hl - hh
        
        data = np.zeros((row_avg.shape[0], row_avg.shape[1] * 2))
        data[:, ::2] = row_avg + row_diff
        data[:, 1::2] = row_avg - row_diff
        
        return data
    
    def _soft_threshold(self, data: np.ndarray, threshold: float) -> np.ndarray:
        magnitude = np.abs(data)
        sign = np.sign(data)
        return sign * np.maximum(magnitude - threshold, 0)
    
    def _remove_corner_logo(self, image: np.ndarray) -> np.ndarray:
        """Remove visible logo from bottom-right corner (Google Gemini watermark)"""
        result = image.copy()
        h, w = image.shape[:2]
        
        # Define corner region (bottom-right 15% of image)
        corner_h = int(h * 0.15)
        corner_w = int(w * 0.15)
        
        if corner_h < 20 or corner_w < 20:
            return result
        
        # Extract corner region
        corner = result[h-corner_h:h, w-corner_w:w].copy()
        
        # Apply aggressive inpainting to corner
        mask = np.ones((corner_h, corner_w), dtype=np.uint8) * 255
        
        # Use cv2 inpainting with larger radius
        corner_inpainted = cv2.inpaint(corner, mask, 15, cv2.INPAINT_NS)
        
        # Also apply strong blur to blend
        corner_blurred = cv2.GaussianBlur(corner_inpainted, (25, 25), 0)
        
        # Blend with original using alpha
        alpha = 0.7
        corner_final = cv2.addWeighted(corner_inpainted, alpha, corner_blurred, 1-alpha, 0)
        
        # Replace corner in result
        result[h-corner_h:h, w-corner_w:w] = corner_final
        
        return result
    
    def estimate_watermark_strength(self, image: np.ndarray) -> float:
        gray = cv2.cvtColor(image, cv2.COLOR_RGB2GRAY)
        
        dct = fftpack.dct(fftpack.dct(gray.T, norm='ortho').T, norm='ortho')
        
        h, w = dct.shape
        high_freq = dct[h//2:, w//2:]
        high_freq_energy = np.sum(np.abs(high_freq))
        total_energy = np.sum(np.abs(dct))
        
        ratio = high_freq_energy / total_energy if total_energy > 0 else 0
        
        strength = np.clip(ratio * 10, 0.0, 1.0)
        
        logger.info(f"Estimated watermark strength: {strength:.3f}")
        return strength
