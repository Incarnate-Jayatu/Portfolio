# Jayatu Bhattad — Portfolio

A responsive, single-page portfolio for **Jayatu Avinash Bhattad**, a Computer Science and Engineering student at DES Pune University. It introduces his background, experience, projects, skills, education, and contact links.

**Live projects:** [DSA Patterns & Techniques](https://dsa-the-complete-guide.vercel.app/) · [Time Complexity Analyzer](https://time-complexity-guide.vercel.app/) · [MindMate](https://mind-mate-omega.vercel.app/) · [Python Learning Console](https://python-learning-console.vercel.app/)

## Features

- Responsive layout with mobile navigation
- Sections for about, experience, projects, skills, education, and contact
- Resume link and email contact, including a copy-email button
- Keyboard skip link, visible focus styles, and reduced-motion support
- SEO metadata and structured data
- No framework, package installation, or build step required

## Tech stack

- HTML
- CSS
- Vanilla JavaScript

The page loads Manrope and DM Mono from Google Fonts; those fonts require an internet connection. The site otherwise runs as static files.

## Run locally

From the repository root, start a local web server with Python 3:

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in a browser. Stop the server with `Ctrl+C`.

## Deploy

Deploy the repository root as a static site; there is no build command or generated output directory.

- **GitHub Pages:** In the repository settings, enable Pages and select the branch and `/ (root)` as the publishing source.
- **Vercel:** Import the repository and use the default static-site settings. Leave the build command empty and set the output directory to `.` if prompted.
- **Netlify:** Import the repository, leave the build command empty, and set the publish directory to `.`.

After deployment, check that `resume.pdf` is available at the site root and that navigation, project links, and contact actions work.

## Repository files

| File | Purpose |
| --- | --- |
| `index.html` | Portfolio content, metadata, and page structure |
| `style.css` | Layout, visual styling, and responsive rules |
| `script.js` | Mobile navigation, animated text, scroll effects, and copy-email interaction |
| `resume.pdf` | Resume linked from the page |

## Personalize

Update the relevant details in `index.html` when maintaining the portfolio:

- Profile summary, experience, projects, skills, education, and contact information
- GitHub, LinkedIn, demo, and certificate URLs
- Resume link and the `resume.pdf` file (keep the filename in sync if it changes)
- Page title, description, and structured data in the document head

The rotating role text and mobile-menu behavior are in `script.js`; design and breakpoint rules are in `style.css`.
