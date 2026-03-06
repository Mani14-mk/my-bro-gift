
Action: file_editor create /app/frontend/public/MEDIA_GUIDE.md --file-text "# Media Setup Guide

## Quick Start: Adding Your Files

### Step 1: Upload Your Media to `/app/frontend/public/assets/`

Replace these placeholder files with your actual content:

```
assets/
├── memory-video.mp4        ← Your memory video
├── voice-message.mp3       ← Your voice message
├── background-music.mp3    ← Background music (optional)
└── photo-1.jpg to photo-8.jpg  ← Your brotherhood photos
```

### Step 2: Verify File Names Match

The app expects these exact file names. If your files have different names, either:

**Option A: Rename your files to match**
```bash
mv my-video.mp4 memory-video.mp4
mv my-audio.mp3 voice-message.mp3
```

**Option B: Update the HTML**

Edit `brotherhood.html`:

**For video** (line ~86):
```html
<source src=\"assets/YOUR-VIDEO-NAME.mp4\" type=\"video/mp4\">
```

**For voice message** (line ~102):
```html
<source src=\"assets/YOUR-AUDIO-NAME.mp3\" type=\"audio/mpeg\">
```

**For background music** (line ~16):
```html
<source src=\"assets/YOUR-MUSIC-NAME.mp3\" type=\"audio/mpeg\">
```

**For photos** (lines ~108-115):
```html
<div class=\"photo-item\" style=\"background-image: url('assets/your-photo-1.jpg');\"></div>
```

## Recommended Specifications

### Video (memory-video.mp4)
- **Format:** MP4 (H.264)
- **Resolution:** 1920x1080 or 1280x720
- **Size:** Under 100MB for best performance
- **Duration:** 2-5 minutes recommended

### Audio Files
- **Format:** MP3
- **Bitrate:** 128-192 kbps
- **Voice Message:** 30 seconds - 3 minutes
- **Background Music:** Consider looping tracks

### Photos (photo-1.jpg to photo-8.jpg)
- **Format:** JPG or PNG
- **Resolution:** 1200x1200px (square) recommended
- **Size:** Under 2MB each for faster loading
- **Aspect Ratio:** 1:1 (square) works best

## Customization Tips

### Change Brother Names

Edit `brotherhood.html` line ~102:
```html
<div class=\"letter-header\">To My Brother, Rishi Thalapathy</div>
```

And line ~104:
```html
<div class=\"letter-signature\">— Mani</div>
```

### Customize Letter Text

Edit `script.js` lines 2-20:
```javascript
const letterText = `Your personalized letter here...`;
```

### Adjust Photo Count

**Add more photos:**
1. Add more `.photo-item` divs in `brotherhood.html`
2. CSS Grid will automatically arrange them

**Use fewer photos:**
- Simply don't fill all 8 slots
- Or remove unused `.photo-item` divs

### Background Music Recommendations

For an authentic FMA Brotherhood experience, consider:
- \"Brothers\" (Main Theme)
- \"Trisha's Lullaby\"
- \"Bratja\" (Brothers in Russian)
- \"To Be King\"
- \"Lapis Philosophorum\"

**Note:** Ensure you have rights to use any music you add.

## Testing Your Media

1. **Upload your files** to `/app/frontend/public/assets/`
2. **Refresh the page:** `https://alchemy-bond.preview.emergentagent.com/brotherhood.html`
3. **Test each section:**
   - Opening screen loads with music toggle
   - Video plays correctly
   - Voice message plays
   - All 8 photos display
   - Letter types correctly
   - Final scene appears

## Troubleshooting

### Video not playing
- Check file format is MP4
- Try reducing file size
- Ensure file name matches exactly

### Audio not working
- Check browser audio permissions
- Verify MP3 format
- Click the music toggle button (top right)

### Photos not showing
- Verify file names match (case-sensitive)
- Check image file formats (JPG/PNG)
- Ensure images are in `assets/` folder

### Styling looks off
- Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
- Check file paths are correct
- Verify CSS file is loading

## File Structure

```
/app/frontend/public/
├── brotherhood.html          # Main HTML (media references here)
├── style.css                 # All styling and animations
├── script.js                 # Interactive functionality (letter text here)
├── README.md                 # Overview
├── MEDIA_GUIDE.md           # This file
└── assets/
    ├── memory-video.mp4
    ├── voice-message.mp3
    ├── background-music.mp3
    └── photo-1.jpg through photo-8.jpg
```

---

**Need help?** Check the main README.md for additional information.

**Created with ❤️ by Mani for Rishi Thalapathy**
"
Observation: Create successful: /app/frontend/public/MEDIA_GUIDE.md