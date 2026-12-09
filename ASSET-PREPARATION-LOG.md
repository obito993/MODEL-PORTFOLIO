# MARKANDEYAN — Asset Preparation Log

All original files in `public/images/` and `public/videos/` were kept **100% untouched**.  
All processed, browser-ready copies are stored separately inside `public/images/optimized/`.

---

## 1. HEIC → High-Quality WebP Conversions (`ffmpeg`, `-q:v 92`)

| Original Source | Processed Copy (`public/...`) | Dimensions | Size (KB) |
| :--- | :--- | :---: | :---: |
| `images/creator/565958954_17873171361447546_2876060533763954351_n.heic` | `images/optimized/creator/565958954_17873171361447546_2876060533763954351_n.webp` | `1440×1440` | 92.8 |
| `images/creator/575993274_17873171379447546_4784075371197530706_n.heic` | `images/optimized/creator/575993274_17873171379447546_4784075371197530706_n.webp` | `1440×1440` | 59.6 |
| `images/creator/576525923_17873171388447546_4426809590950317094_n.heic` | `images/optimized/creator/576525923_17873171388447546_4426809590950317094_n.webp` | `1440×1440` | 254.1 |
| `images/lifestyle/567288722_17871134265447546_958076926933133578_n.heic` | `images/optimized/lifestyle/567288722_17871134265447546_958076926933133578_n.webp` | `1440×1919` | 193.3 |
| `images/lifestyle/572815164_17872881762447546_8565152357969653915_n.heic` | `images/optimized/lifestyle/572815164_17872881762447546_8565152357969653915_n.webp` | `1440×1920` | 715.2 |
| `images/lifestyle/573613629_17872881735447546_2041968465803559897_n.heic` | `images/optimized/lifestyle/573613629_17872881735447546_2041968465803559897_n.webp` | `1440×1920` | 615.3 |
| `images/lifestyle/575307682_17872881744447546_7247093657476524533_n.heic` | `images/optimized/lifestyle/575307682_17872881744447546_7247093657476524533_n.webp` | `1440×1920` | 335.2 |
| `images/outdoor/902585547_17925102342447546_4185903339167130746_n.heic` | `images/optimized/outdoor/902585547_17925102342447546_4185903339167130746_n.webp` | `1440×1440` | 205.7 |
| `images/outdoor/902585641_17925102303447546_5983758914301352070_n.heic` | `images/optimized/outdoor/902585641_17925102303447546_5983758914301352070_n.webp` | `1440×1440` | 367.3 |
| `images/outdoor/902585684_17925102312447546_2215418352929530188_n.heic` | `images/optimized/outdoor/902585684_17925102312447546_2215418352929530188_n.webp` | `1440×1440` | 135.9 |

---

## 2. Studio Orientation Corrections (`EXIF_Orient=8` → Upright `4000×6000` WebP, `q=92`)

All 7 files in `public/images/studio/` had `EXIF_Orient=8` (stored sideways as `6000×4000`). Upright pixel orientation was applied using `ImageOps.exif_transpose()` without altering colors, crop, or proportions.

| Original Source | Processed Copy (`public/...`) | Dimensions | Size (KB) |
| :--- | :--- | :---: | :---: |
| `images/studio/36105.jpg.jpeg` | `images/optimized/studio/36105.webp` | `4000×6000` | 768.6 |
| `images/studio/36111.jpg.jpeg` | `images/optimized/studio/36111.webp` | `4000×6000` | 1412.3 |
| `images/studio/36118.jpg.jpeg` | `images/optimized/studio/36118.webp` | `4000×6000` | 836.9 |
| `images/studio/36147.jpg.jpeg` | `images/optimized/studio/36147.webp` | `4000×6000` | 2089.8 |
| `images/studio/36150.jpg.jpeg` | `images/optimized/studio/36150.webp` | `4000×6000` | 2476.9 |
| `images/studio/DSC00120.JPG.jpeg` | `images/optimized/studio/DSC00120.webp` | `4000×6000` | 1547.8 |
| `images/studio/DSC00128.JPG.jpeg` | `images/optimized/studio/DSC00128.webp` | `4000×6000` | 938.2 |

---

## 3. Instagram Screenshot Clean Crop

| Original Source | Processed Copy (`public/...`) | Crop / Action | Dimensions | Size (KB) |
| :--- | :--- | :--- | :---: | :---: |
| `images/social/Screenshot 2026-12-09 110409.png` | `images/optimized/social/instagram-profile-clean.webp` | Cropped `(0, 130, 1902, 1200)` to remove browser tabs, address bar, and right scrollbar; actual profile content preserved untouched. | `1902×1070` | 138.3 |

---

## 4. Extracted Video Thumbnails (`ffmpeg`, `-q:v 90` from actual footage)

| Original Video (`public/...`) | Thumbnail Output (`public/...`) | Extracted Timestamp | Resolution | Size (KB) |
| :--- | :--- | :---: | :---: | :---: |
| `videos/vida/AQMvfyogQyQ61lakzOPeEZUyfgs1U-nucdqWJ3zI9pkFth59id9Ks7eZ2D5S3en4zsXJCSZvDwvbOEe-M_Pw_MupsL8mpxnr2JCvIJ0.mp4` | `images/optimized/video-thumbnails/vida__AQMvfyogQyQ61lak.webp` | `6.10s` (50%) | `720×720` | 26.2 |
| `videos/voice/AQMwZD3FXw1v7tgSOlAqkMQRo4mC6ccxCGM6akB7JFGwsZt7h9S48wHTURVhTI6l0gD99DgCLQ1n3DwyzCpbD43CUM5RJu68xwTU1Ck.mp4` | `images/optimized/video-thumbnails/voice__AQMwZD3FXw1v7tgS.webp` | `15.95s` (50%) | `720×1280` | 96.4 |
| `videos/voice/AQOrYKMe1c3qRtZmL0ruE8DOkeLAMoM2-I9gp5FrZgtRpFNgzPBhxluQRblk4T0jRMObB4B5KrRFE5ttUEWOqgEv2Axmo2aPeEXkKHU.mp4` | `images/optimized/video-thumbnails/voice__AQOrYKMe1c3qRtZm.webp` | `11.05s` (50%) | `720×1280` | 19.8 |
| `videos/visual edits/AQMZ3KWSXAYw6a3GlDbIfQxPp8fhCt00p08SjyoxGAXZWgGNsSUmQWh0_TgNeJxyRBYKaQMGXKRvVLEIMy73gkJA-IcOeo73t3F9nlk.mp4` | `images/optimized/video-thumbnails/visual-edits__AQMZ3KWSXAYw6a3G.webp` | `7.25s` (50%) | `720×1280` | 112.4 |
| `videos/visual edits/AQOAlO56yLUGv5W7EWi90Hv_GCIgksWWsIW3YWZ6BkAePuHdERXf7ZD-7a3VyEFGJdDDW0kM3AtUP69GaJXuNfdK9xOW-Uh8vFjf-hY.mp4` | `images/optimized/video-thumbnails/visual-edits__AQOAlO56yLUGv5W7.webp` | `10.33s` (50%) | `720×1280` | 20.2 |
| `videos/visual edits/AQOUUhwK2IrtDay7r82VYfojI4h2hlVp_6Zb-_UO2f_0CUeqvOTOlAaUG1NNCJnpNXZaXNbEBjFRDqdteapDEtHP1I2JU5V1dnxZ4Ko.mp4` | `images/optimized/video-thumbnails/visual-edits__AQOUUhwK2IrtDay7.webp` | `5.38s` (50%) | `720×1280` | 29.2 |
| `videos/visual edits/AQOXXbDdq_gAGIW9QN3lWEwxE-g030kC7U_UIxXFQJKP0Ld6-tlbGHcfOkAFcm0iWbRPb4RD_CLn-KIlzPRzsfsdSvP6v1UG7meWLsc.mp4` | `images/optimized/video-thumbnails/visual-edits__AQOXXbDdq_gAGIW9.webp` | `6.67s` (50%) | `720×1280` | 159.5 |
