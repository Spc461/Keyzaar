#!/usr/bin/env python3
import gradio as gr
import numpy as np
from PIL import Image
import logging

from synthid_remover import SynthidRemover, RemovalMethod

logging.basicConfig(level=logging.WARNING)
logger = logging.getLogger(__name__)


def process_image(image, method, strength, auto_detect):
    try:
        if image is None:
            return None, "Upload an image first"
        
        if isinstance(image, Image.Image):
            image_array = np.array(image)
        else:
            image_array = image
        
        if image_array.ndim == 2:
            image_array = np.stack([image_array] * 3, axis=-1)
        elif image_array.shape[2] == 4:
            image_array = image_array[:, :, :3]
        
        method_map = {
            "Fast": RemovalMethod.BILATERAL,
            "Balanced": RemovalMethod.COMBINED,
            "Maximum": RemovalMethod.AGGRESSIVE
        }
        
        selected_method = method_map[method]
        remover = SynthidRemover(method=selected_method)
        
        if auto_detect:
            strength = remover.estimate_watermark_strength(image_array)
        
        cleaned_image = remover.remove_watermark(image_array, strength=strength)
        
        return cleaned_image, "✓ Done"
        
    except Exception as e:
        logger.error(f"Error: {e}")
        return None, f"Error: {str(e)}"


with gr.Blocks(title="Watermark Remover", theme=gr.themes.Soft()) as demo:
    gr.Markdown("# Watermark Remover")
    
    with gr.Row():
        with gr.Column():
            input_image = gr.Image(
                label="Upload Image",
                type="numpy",
                sources=["upload", "clipboard"]
            )
            
            method = gr.Radio(
                choices=["Fast", "Balanced", "Maximum"],
                value="Maximum",
                label="Mode"
            )
            
            auto_detect = gr.Checkbox(
                label="Auto strength",
                value=True
            )
            
            strength = gr.Slider(
                minimum=0.0,
                maximum=1.0,
                value=0.8,
                step=0.1,
                label="Strength",
                visible=False
            )
            
            process_btn = gr.Button("Remove Watermark", variant="primary", size="lg")
            status = gr.Textbox(label="Status", lines=1, interactive=False)
        
        with gr.Column():
            output_image = gr.Image(
                label="Result",
                type="numpy"
            )
    
    def toggle_strength(auto):
        return gr.update(visible=not auto)
    
    auto_detect.change(
        fn=toggle_strength,
        inputs=[auto_detect],
        outputs=[strength]
    )
    
    process_btn.click(
        fn=process_image,
        inputs=[input_image, method, strength, auto_detect],
        outputs=[output_image, status]
    )


if __name__ == "__main__":
    demo.launch(
        server_name="0.0.0.0",
        server_port=7860,
        share=False,
        show_error=True,
        show_api=False
    )
