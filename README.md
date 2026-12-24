# Yassir Dardar — Security Field Notes

A personal portfolio for TryHackMe rooms, CTFs, and cybersecurity learning notes. It uses Jekyll and GitHub Pages, with a responsive dark terminal inspired design and Markdown writeups that support screenshots.

## GitHub Pages

This repository is configured as the project site `https://shinigamisk01.github.io/security-field-notes/`.

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**, then save.
4. Wait for the Pages build under **Actions** to finish. The site address is `https://shinigamisk01.github.io/security-field-notes/`.

## Add a writeup

1. Copy `_writeups/_TEMPLATE.md.example` to a new Markdown file, such as `_writeups/intro-to-linux.md`.
2. Fill in its front matter: title, date (`YYYY-MM-DD`), platform, difficulty, category, and a spoiler free description.
3. Add your walkthrough below the front matter. Use fenced code blocks for commands.
4. Put images in `assets/images/` and include them in Markdown: `![What the screenshot shows](/security-field-notes/assets/images/intro-enum.png)`.
5. Commit the file and images to `main`. The homepage lists published writeups automatically.

You can create a file directly in GitHub using **Add file → Create new file**, or edit locally and push your changes. For a new post, use a filename ending in `.md`; leave `_TEMPLATE.md.example` as the reusable template. Add real screenshots with alt text, and redact personal details, live credentials, and tokens before publishing.

## Customize

- Edit the intro text and sections in `index.html`.
- Change site details in `_config.yml`.
- Edit styling in `assets/style.css`.
- Writeup page structure lives in `_layouts/writeup.html`.

## Preview locally

Install Ruby and Jekyll, then run `bundle exec jekyll serve`. Open `http://127.0.0.1:4000/security-field-notes/`.
