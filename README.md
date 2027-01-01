# Muhammad Yasir — Academic Website

A lightweight, responsive academic portfolio using plain HTML, CSS and JavaScript. No framework, package installation, external fonts, back-end, database or API keys are required.

## Files

- `index.html` — all academic profile content, links, grant numbers, and publications.
- `styles.css` — navy/gold visual design, layout, and responsive styling.
- `script.js` — publication search/filtering and mobile/sticky navigation.
- `assets/profile.webp` — portrait extracted from the supplied previous-website screenshot. Replace with an original high-resolution square photo if desired.
- `assets/favicon.png` — monogram favicon.
- `.nojekyll` — serves the static files directly on GitHub Pages.

## 1. Open and preview in PyCharm (Windows)

1. Extract the ZIP to a fresh folder, for example `C:\PythonProjects\Muhammad_Yasir_Academic_Website`.
2. In PyCharm, select **File → Open** and select the extracted folder that contains `index.html`.
3. Open `index.html` and use **Open in Browser**, or simply double-click the HTML file in File Explorer.
4. Alternatively, open the PyCharm terminal from that project folder and run:

   ```powershell
   python -m http.server 8000
   ```

   Open http://localhost:8000/ in your browser. Press Ctrl+C in the terminal to stop the local server.

## 2. Publish on GitHub Pages

Create a new public repository named **yasirupc53-ship-it.github.io** under your GitHub account **yasirupc53-ship-it**. If it already exists, do not overwrite it: review its existing content and update it safely.

For a new empty repository, run these commands from the project folder in the PyCharm terminal (Git must be installed):

```powershell
git init
git add .
git commit -m "Create academic website"
git branch -M main
git remote add origin https://github.com/yasirupc53-ship-it/yasirupc53-ship-it.github.io.git
git push -u origin main
```

If prompted, sign in to GitHub using Git Credential Manager. Do not put passwords or access tokens in the source code. If the repository already has a README or other commits, clone it first, then copy these website files into the cloned folder and commit the changes rather than force-pushing.

On GitHub, go to the repository's **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then **main** and **/(root)**, and click **Save**. Wait until the deployment succeeds, then open:

**https://yasirupc53-ship-it.github.io/**

This is the intended website address, not a claim that the site is already published. The files must be at the repository root; do not upload only the containing ZIP.

Official setup guide: https://docs.github.com/en/pages/quickstart

## 3. Make future updates

Edit the relevant text in `index.html`, and change styles or layout in `styles.css`. To add a publication, duplicate a `publication-row` element and edit its `data-year`, `data-status`, year, title, journal, status label, and Scholar search link. The count, years and filters update automatically when the page loads. Use Published or Accepted as the status.

To replace the picture, save a new square image as `assets/profile.webp`. If using a different filename or extension, update the `src` attribute of the portrait in `index.html`.

From the PyCharm terminal after reviewing the changes:

```powershell
git add .
git commit -m "Update academic profile"
git push
```

## Content and privacy notes

- Content is based on the supplied CV and website screenshots. Publication titles and statuses are based on that CV, not independently refreshed from publishers.
- The CV lists two ORCID IDs; the first is used here. Please confirm it is your active public identifier before publishing.
- All four grant programs are listed with the available grant identifiers and roles, but without funding amounts. The original CV and original screenshots are not included.
- Only the public-facing email is displayed; the CV telephone number is omitted.
- Google Scholar title-search links are provided for the selected publications where a DOI was not supplied, rather than inventing DOI links. Update them to verified article URLs if desired.
- The GitHub profile and S²-ShipNet repository addresses are based on the supplied account and repository details. The website does not include restricted datasets.
