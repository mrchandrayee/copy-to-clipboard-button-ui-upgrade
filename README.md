# Copy to Clipboard Button UI Upgrade

Runnable HTML/CSS/JavaScript recreation of the uploaded 11.63-second video.

## Video-matched UI
- Heading: COPY TO CLIPBOARD BUTTON UI UPGRADE
- Basic white copy button with clipboard icon
- Basic success state: green button and “Copied!”
- Premium purple-to-blue gradient copy button
- Premium SVG copy/check icon transition
- Animated progress ring, label transition and shine
- Code preview panels for HTML and CSS

## Functionality
Both buttons copy a sample string to the clipboard. The basic and premium success states reset after 2.2 seconds. Uses the Clipboard API on secure contexts and a legacy fallback where available.

## Run
Open `index.html` directly, or run:

```bash
python3 -m http.server 8000
```

Visit http://localhost:8000

Clipboard access may require localhost or HTTPS in modern browsers.

## Source extraction note
The premium HTML/SVG and CSS animation declarations visible in the video have been transcribed into the project. The complete original CSS and JavaScript are not displayed legibly in the video; surrounding styling and clipboard logic have been reconstructed for a complete runnable implementation.
