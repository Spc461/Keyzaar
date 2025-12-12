# 🎨 Synthid Remover - Web UI Guide

Beautiful, simple web interface for removing Synthid watermarks from images!

## 🚀 Quick Start

### 1. Install Requirements

```bash
cd /home/engine/project
pip install -r requirements.txt
```

### 2. Launch the Web UI

```bash
python app.py
```

The web interface will open in your browser at: **http://localhost:7860**

## 📖 How to Use

### Step 1: Upload Your Image
- **Drag & Drop** your image into the upload area
- Or **Click** to browse and select an image
- Supports: JPEG, PNG formats

### Step 2: Analyze (Optional but Recommended)
- Click **"📊 Analyze Image"** to check watermark strength
- Review the analysis results and recommendations

### Step 3: Choose Settings

#### **Removal Method**
- **Combined (Recommended)** - Best for most images
- **DCT** - Fast, good for frequency watermarks
- **Wavelet** - Good for complex patterns
- **Bilateral** - Very fast, light watermarks
- **Aggressive** - Strongest removal (slower)

#### **Auto-detect Strength**
- ✅ **Enabled** (Recommended) - Automatically detects best strength
- ❌ **Disabled** - Use manual strength slider

#### **Manual Strength** (0.0 - 1.0)
- 0.3 = Light removal
- 0.5 = Moderate removal
- 0.7 = Strong removal
- 1.0 = Maximum removal

#### **Output Quality** (70-100)
- 95 = Recommended balance
- 100 = Maximum quality

### Step 4: Process
- Click **"🚀 Process Image"**
- Wait a few seconds for processing
- View the cleaned image on the right

### Step 5: Download
- Click the **download button (⬇️)** in the image toolbar
- Your cleaned image is saved!

## 🎯 Usage Examples

### Example 1: Quick & Easy (Recommended)
1. Upload image
2. Keep "Auto-detect" enabled
3. Keep "Combined (Recommended)" method
4. Click "Process Image"
5. Download result ✨

### Example 2: Custom Settings
1. Upload image
2. Click "Analyze Image"
3. Based on analysis, adjust:
   - Method: Choose based on recommendation
   - Strength: Set manually if needed
4. Click "Process Image"
5. Download result

### Example 3: Compare Methods
1. Upload image
2. Process with "Combined" method
3. Note the result
4. Change to "Aggressive" method
5. Process again
6. Compare both results

## 💡 Tips

### When to Use Each Method

| Watermark Type | Best Method | Strength |
|----------------|-------------|----------|
| Unknown | Combined | Auto-detect |
| Light | Bilateral | 0.3-0.5 |
| Moderate | Combined | 0.5-0.7 |
| Strong | Aggressive | 0.7-0.9 |
| Very Strong | Aggressive | 0.8-1.0 |

### Getting Best Results
1. **Always start with analysis** - Click "Analyze Image" first
2. **Use auto-detect** - It's usually more accurate than manual
3. **Start conservative** - Begin with lower strength, increase if needed
4. **Try different methods** - If one doesn't work, try another
5. **Quality matters** - Keep quality at 95+ for JPEG images

### Troubleshooting

**Problem: Watermark still visible**
- Solution: Increase strength or try "Aggressive" method

**Problem: Image looks over-processed**
- Solution: Decrease strength or try "Bilateral" method

**Problem: Slow processing**
- Solution: Use "Bilateral" method (fastest) or reduce image size

**Problem: Can't see cleaned image**
- Solution: Wait a few more seconds, check status message

## 🖥️ Interface Layout

```
┌─────────────────────────────────────────────────────────┐
│                    SYNTHID REMOVER                      │
├──────────────────────┬──────────────────────────────────┤
│                      │                                  │
│   📤 Upload Image    │    📥 Cleaned Image             │
│   ┌──────────────┐   │    ┌──────────────┐            │
│   │              │   │    │              │            │
│   │  Drop here   │   │    │   Result     │            │
│   │              │   │    │              │            │
│   └──────────────┘   │    └──────────────┘            │
│                      │                                  │
│   ⚙️ Settings        │    Status: ✅ Success!          │
│   • Method           │                                  │
│   • Auto-detect      │    💾 Download Button           │
│   • Strength         │                                  │
│   • Quality          │                                  │
│                      │                                  │
│   [📊 Analyze]       │                                  │
│   [🚀 Process]       │                                  │
│                      │                                  │
│   Analysis Results   │                                  │
│                      │                                  │
└──────────────────────┴──────────────────────────────────┘
```

## 🌐 Advanced Options

### Running on a Different Port

```bash
# Edit app.py, change this line:
demo.launch(server_port=7860)  # Change 7860 to your port

# Or run with custom port:
python app.py --port 8080
```

### Share with Others (Public URL)

Edit `app.py` and change:
```python
demo.launch(share=True)  # Creates a public URL
```

### Run on Network

The UI is already accessible on your local network at:
- **http://YOUR_IP:7860**
- Find your IP: `hostname -I` (Linux) or `ipconfig` (Windows)

## 📱 Mobile Support

The web UI works on mobile devices:
1. Open browser on your phone
2. Navigate to `http://YOUR_COMPUTER_IP:7860`
3. Upload/take a photo
4. Process and download!

## 🎨 Customization

Want to customize the UI? Edit `app.py`:

- **Change colors**: Modify `theme=gr.themes.Soft()`
- **Add examples**: Add image paths to `gr.Examples()`
- **Modify layout**: Edit the `gr.Row()` and `gr.Column()` sections
- **Add features**: Add new functions and connect to buttons

## 🔧 Keyboard Shortcuts

- **Ctrl+V** - Paste image from clipboard
- **Ctrl+Enter** - Process image (when focused on settings)
- **Ctrl+C** - Stop server

## 📊 Performance

**Processing Times** (approximate, 512x512 image):
- Bilateral: ~0.1 seconds ⚡
- DCT: ~0.2 seconds
- Wavelet: ~0.3 seconds
- Combined: ~0.5 seconds
- Aggressive: ~2.0 seconds 🐌

**Larger images take longer!**

## 🆘 Support

### Logs & Debugging
Check the terminal window where you ran `python app.py` for:
- Processing logs
- Error messages
- Performance info

### Common Issues

1. **Port already in use**
   ```bash
   # Change port in app.py or kill the process
   lsof -ti:7860 | xargs kill -9
   ```

2. **ModuleNotFoundError**
   ```bash
   pip install -r requirements.txt
   ```

3. **Out of memory**
   - Process smaller images
   - Use "Bilateral" method
   - Close other applications

## 🎉 You're Ready!

Now you can:
- ✅ Upload images with drag & drop
- ✅ Process with one click
- ✅ Download cleaned images
- ✅ Try different methods and settings
- ✅ Share with others on your network

**Enjoy removing watermarks! 🚀**

---

**Quick Command Reference:**
```bash
# Start UI
python app.py

# Install dependencies
pip install -r requirements.txt

# Stop server
Ctrl + C
```

For CLI usage, see [QUICKSTART.md](QUICKSTART.md)
