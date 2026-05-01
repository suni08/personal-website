# Personal Website

A simple static personal website that can be hosted for free.

## Edit the site

- Update `index.html` with your name, bio, projects, email address, and links.
- Update `styles.css` if you want different colors or layout changes.
- Update `script.js` and replace `you@example.com` with your real email.

## Preview locally

Open `index.html` in your browser, or run a small local server:

```bash
python3 -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

## Publish for free with GitHub Pages

1. Create a new GitHub repository.
2. Push this folder to that repository.
3. In GitHub, open the repository settings.
4. Go to `Pages`.
5. Choose `Deploy from a branch`.
6. Select the `main` branch and `/root`, then save.

Your site will publish at a GitHub Pages URL after the first deploy finishes.

## Other free hosting options

- Netlify: drag this folder into Netlify Drop or connect the GitHub repository.
- Vercel: import the GitHub repository and deploy it as a static site.
- Cloudflare Pages: connect the GitHub repository and deploy without a build command.
