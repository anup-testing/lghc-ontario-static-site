# LG Home Comfort Ontario — static site

These are plain HTML, CSS and JS files with no WordPress or plugins. The four URLs are the same as on the WordPress site, so existing links, including the unsubscribe links in your emails, will keep working:

| URL | File |
|---|---|
| `/` | `index.html` |
| `/privacy-policy/` | `privacy-policy/index.html` |
| `/terms-and-conditions/` | `terms-and-conditions/index.html` |
| `/unsubscribe/` | `unsubscribe/index.html` |

## Before launch
1. **Download the images while WordPress is still online.** Run `bash download-images.sh` (on Mac or Linux) or `download-images.ps1` (on Windows) from inside this folder. Each one fills `assets/img/`.
2. **Add the Privacy Officer email.** Search `privacy-policy/index.html` for `PRIVACY-OFFICER-EMAIL`. The live page currently shows a blank email there.
3. **Check the phone numbers.** The header uses 1-866-826-3386, but the SMS terms use 1-866-438-5442.
4. Upload the whole folder to your web root, for example Netlify, Cloudflare Pages, or cPanel `public_html`.

## Unsubscribe form
The form posts `reason` and `email` to the same Zapier webhook the WordPress form used, so no server is needed. It also pre-fills the email address when the link includes `?email=...`. Send one test unsubscribe after launch and make sure it shows up in Zapier.

## Google Sheet
Each unsubscribe is now also saved to a Google Sheet, alongside Zapier. Setup steps are in `google-sheet/Code.gs`. Once you've deployed the script, paste its Web app URL into `SHEET_URL` at the top of `assets/js/main.js`. Until you do that, the form only sends to Zapier.
