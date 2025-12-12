#!/usr/bin/env python3
"""
Synthid Remover - Web UI
Simple web interface for removing Synthid watermarks from images
"""

import gradio as gr
import numpy as np
from PIL import Image
import logging

from synthid_remover import SynthidRemover, RemovalMethod
from synthid_remover.utils import save_image

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


def process_image(image, method, strength, auto_detect, quality):
    """Process the uploaded image and remove watermark"""
    try:
        if image is None:
            return None, "Please upload an image first!"
        
        # Convert PIL Image to numpy array if needed
        if isinstance(image, Image.Image):
            image_array = np.array(image)
        else:
            image_array = image
        
        # Ensure RGB format
        if image_array.ndim == 2:
            image_array = np.stack([image_array] * 3, axis=-1)
        elif image_array.shape[2] == 4:
            image_array = image_array[:, :, :3]
        
        # Initialize remover
        method_map = {
            "DCT": RemovalMethod.DCT,
            "Wavelet": RemovalMethod.WAVELET,
            "Bilateral": RemovalMethod.BILATERAL,
            "Combined (Recommended)": RemovalMethod.COMBINED,
            "Aggressive": RemovalMethod.AGGRESSIVE
        }
        
        selected_method = method_map[method]
        remover = SynthidRemover(method=selected_method)
        
        # Auto-detect strength if enabled
        if auto_detect:
            detected_strength = remover.estimate_watermark_strength(image_array)
            strength = detected_strength
            strength_info = f"Auto-detected strength: {detected_strength:.3f}"
        else:
            strength_info = f"Using manual strength: {strength:.3f}"
        
        # Remove watermark
        cleaned_image = remover.remove_watermark(image_array, strength=strength)
        
        # Create status message
        status = f"""
✅ Successfully processed!
Method: {method}
{strength_info}
Image size: {image_array.shape[1]}x{image_array.shape[0]}
        """
        
        return cleaned_image, status
        
    except Exception as e:
        logger.error(f"Error processing image: {e}")
        return None, f"❌ Error: {str(e)}"


def analyze_image(image):
    """Analyze image and estimate watermark strength"""
    try:
        if image is None:
            return "Please upload an image first!"
        
        # Convert to numpy array
        if isinstance(image, Image.Image):
            image_array = np.array(image)
        else:
            image_array = image
        
        # Ensure RGB format
        if image_array.ndim == 2:
            image_array = np.stack([image_array] * 3, axis=-1)
        elif image_array.shape[2] == 4:
            image_array = image_array[:, :, :3]
        
        # Analyze
        remover = SynthidRemover()
        strength = remover.estimate_watermark_strength(image_array)
        
        # Generate recommendation
        if strength < 0.3:
            assessment = "Low/No watermark detected"
            recommendation = "Use strength 0.3-0.5 or 'Bilateral' method"
        elif strength < 0.6:
            assessment = "Moderate watermark detected"
            recommendation = "Use strength 0.5-0.7 or 'Combined' method"
        else:
            assessment = "Strong watermark detected"
            recommendation = "Use strength 0.7-1.0 or 'Aggressive' method"
        
        return f"""
📊 Analysis Results:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Image size: {image_array.shape[1]}x{image_array.shape[0]}
Estimated watermark strength: {strength:.3f}

Assessment: {assessment}
Recommendation: {recommendation}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        """
        
    except Exception as e:
        return f"❌ Error analyzing image: {str(e)}"


# Create Gradio interface
with gr.Blocks(title="Synthid Remover", theme=gr.themes.Soft()) as demo:
    gr.Markdown("""
    # 🎨 Synthid Remover
    ### Remove Google Gemini Synthid watermarks from your images
    
    Upload an image, adjust settings, and click **Process Image** to remove watermarks.
    """)
    
    with gr.Row():
        with gr.Column(scale=1):
            # Input section
            gr.Markdown("### 📤 Upload Image")
            input_image = gr.Image(
                label="Drop your image here or click to upload",
                type="numpy",
                sources=["upload", "clipboard"],
                height=400
            )
            
            # Settings section
            gr.Markdown("### ⚙️ Settings")
            
            method = gr.Radio(
                choices=[
                    "DCT",
                    "Wavelet", 
                    "Bilateral",
                    "Combined (Recommended)",
                    "Aggressive"
                ],
                value="Combined (Recommended)",
                label="Removal Method",
                info="Choose the watermark removal algorithm"
            )
            
            auto_detect = gr.Checkbox(
                label="Auto-detect watermark strength",
                value=True,
                info="Automatically determine optimal strength"
            )
            
            strength = gr.Slider(
                minimum=0.0,
                maximum=1.0,
                value=0.5,
                step=0.1,
                label="Manual Strength",
                info="Only used if auto-detect is disabled",
                interactive=True
            )
            
            quality = gr.Slider(
                minimum=70,
                maximum=100,
                value=95,
                step=5,
                label="Output Quality (JPEG)",
                info="Higher = better quality, larger file"
            )
            
            # Action buttons
            with gr.Row():
                analyze_btn = gr.Button("📊 Analyze Image", variant="secondary")
                process_btn = gr.Button("🚀 Process Image", variant="primary")
            
            # Analysis output
            analysis_output = gr.Textbox(
                label="Analysis Results",
                lines=8,
                max_lines=10,
                interactive=False
            )
        
        with gr.Column(scale=1):
            # Output section
            gr.Markdown("### 📥 Cleaned Image")
            output_image = gr.Image(
                label="Processed image will appear here",
                type="numpy",
                height=400
            )
            
            # Status message
            status_output = gr.Textbox(
                label="Status",
                lines=5,
                interactive=False
            )
            
            # Download button (handled by Gradio automatically)
            gr.Markdown("""
            ### 💾 Download
            Click the download button (⬇️) in the image toolbar above to save your cleaned image.
            """)
    
    # Method descriptions
    with gr.Accordion("ℹ️ Method Descriptions", open=False):
        gr.Markdown("""
        | Method | Speed | Quality | Best For |
        |--------|-------|---------|----------|
        | **DCT** | Fast | Good | Frequency-domain watermarks |
        | **Wavelet** | Medium | Good | Complex watermark patterns |
        | **Bilateral** | Very Fast | Good | Light watermarks |
        | **Combined** | Medium | Excellent | General purpose (recommended) |
        | **Aggressive** | Slow | Maximum | Strong watermarks |
        
        **Strength Guide:**
        - 0.1-0.3: Minimal removal (preserves quality)
        - 0.4-0.6: Moderate removal (balanced)
        - 0.7-0.9: Strong removal (may affect quality)
        - 1.0: Maximum removal
        """)
    
    # Tips section
    with gr.Accordion("💡 Tips & Tricks", open=False):
        gr.Markdown("""
        1. **Start with Analysis**: Use the "Analyze Image" button to understand watermark strength
        2. **Use Auto-detect**: Enable auto-detect for best results
        3. **Try Different Methods**: If one method doesn't work well, try another
        4. **Quality vs Speed**: 
           - Bilateral = Fastest
           - Combined = Best results
           - Aggressive = Strongest removal (slower)
        5. **Preserve Quality**: Use Combined method with strength 0.5-0.7 for best quality/removal balance
        """)
    
    # Examples section
    gr.Markdown("### 📸 Need test images? Try the examples below:")
    gr.Examples(
        examples=[],
        inputs=input_image,
        label="Example Images (Add your own test images to /examples folder)"
    )
    
    # Connect buttons to functions
    analyze_btn.click(
        fn=analyze_image,
        inputs=[input_image],
        outputs=[analysis_output]
    )
    
    process_btn.click(
        fn=process_image,
        inputs=[input_image, method, strength, auto_detect, quality],
        outputs=[output_image, status_output]
    )
    
    # Footer
    gr.Markdown("""
    ---
    ### 📚 Documentation
    - [Quick Start Guide](QUICKSTART.md)
    - [Full Documentation](README.md)
    - [GitHub Repository](https://github.com/keyzaar/synthid-remover)
    
    **Version:** 1.0.0 | **License:** MIT | Built with ❤️ using Gradio
    """)


if __name__ == "__main__":
    print("\n" + "="*60)
    print("🎨 Synthid Remover - Web UI")
    print("="*60)
    print("\n🚀 Starting web server...")
    print("📱 Open your browser to the URL shown below")
    print("💡 Press Ctrl+C to stop the server\n")
    
    demo.launch(
        server_name="0.0.0.0",
        server_port=7860,
        share=False,
        show_error=True
    )
