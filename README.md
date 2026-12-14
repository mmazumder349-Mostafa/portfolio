# Mohammed Mostafa Mazumder — portfolio

A single-page, static portfolio website for Mohammed Mostafa Mazumder,
a primary school teacher with more than 22 years of experience.

## What is in the folder

```
index.html            All page content (edit text here)
styles.css            Dark theme, layout, animation
script.js             Mobile menu, scroll reveal, counters
assets/portrait.jpg   His photo (add this file — see below)
assets/favicon.svg    Small browser icon
```

No build step and no backend. Plain HTML, CSS and JavaScript.

## Photo

The hero and About sections use `assets/portrait.jpg`.
The file in this folder now is a neutral dark gradient placeholder, not a person.
Replace it with his portrait, using the same file name.
Use a tall photo (portrait shape). The site crops it gently with CSS;
it does not change the original file. Then update the two alt texts in
`index.html` (they say "Placeholder image").

## Open it locally

Option 1: double-click `index.html`. It opens in the browser.

Option 2 (recommended), a small local server:

```bash
cd this-folder
python3 -m http.server 3000
```

Then open <http://localhost:3000>.

## How to edit the content

Open `index.html` in a text editor. Every text he must change has a comment
above it that starts with `EDIT ME`.

- **Name and role**: in the hero section near the top.
- **About paragraph**: the `#about` section. It already uses his real facts
  (50 years old, M.Com from Jagannath University, 22+ years of teaching).
- **Subjects**: the `#subjects` section. Four sample subject cards.
- **Experience and education**: the `#experience` timeline. Add the school
  name, city and dates where the `TODO` labels are.
- **Testimonials**: the `#testimonials` section. The three cards are sample
  text, not real quotes. Replace them, and ask for permission to publish.
- **Contact**: the `#contact` section. Change the email in both the link text
  and in `mailto:`, the phone in both places and in `tel:`, and the location.
  Add Facebook or LinkedIn links, or delete that block.
- **Colours and fonts**: the variables at the top of `styles.css`.
  `--amber` is the accent colour.

After an edit, save the file and reload the browser. No build is needed.

## Motion

- Sections fade and rise when they scroll into view.
- Hero background glows float slowly.
- Facts count up when they appear.
- A soft glow follows the cursor on desktop.
- All of this is turned off when the user sets "reduce motion" in the
  operating system. The site also works with JavaScript turned off.

## Deploy

The folder is already a finished static site. Upload it as it is.

- **Netlify**: drag the folder onto <https://app.netlify.com/drop>.
- **Cloudflare Pages**: create a project, choose "direct upload", upload the folder.
- **GitHub Pages**: push the folder to a repository, then in Settings → Pages
  choose the branch and the root folder.
- **Any web host**: copy the files with FTP into the public folder.

There is no server code, so no runtime settings are needed.

## Still to do (content)

1. Add `assets/portrait.jpg`.
2. Add the school name, city and dates to the timeline.
3. Add the graduation year for the M.Com.
4. Check the subject list.
5. Replace the three sample testimonials with real quotes.
6. Add the real email, phone, location and social links.

Last updated: December 2026.
