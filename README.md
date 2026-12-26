# Ritik Ramesh Bhure: Portfolio Website

A static portfolio site with no build step. Open `index.html` in a browser to preview it.

## Folder structure

```
ritik-portfolio/
├── index.html          Page structure and sections
├── css/
│   └── styles.css      Theme, layout, and responsive styles
├── js/
│   ├── content.js      All your details: skills, projects, certificates, links
│   └── main.js         Renders the content and handles animations and navigation
└── assets/             Images, resume, cv, and certificate files (see below)
```

## Editing

- **Text, skills, projects, certificates, links:** edit `js/content.js`.
- **Colors and fonts:** change the variables at the top of `css/styles.css`.
- **Section layout or wording:** edit `index.html`.
- **Behavior:** `js/main.js` only needs changes for new interactive features.

Items in square brackets, such as `[College Name]`, are placeholders. Replace them before publishing.

## Files to add to `assets/`

| File | Used for |
| --- | --- |
| `profile.jpg` | Hero photo and profile card |
| `Ritik_Bhure_Resume.pdf` | Resume download buttons |
| `Ritik_Bhure_CV.pdf` | CV download buttons |
| `ecommerce.jpg`, `social.jpg` | Project screenshots |
| `cert1.jpg`, `cert1.pdf`, `cert2.jpg`, `cert2.pdf` | Certificate previews and files |

If an image is missing, the site falls back to initials or a gradient, so nothing breaks.

## Deploying

- **GitHub Pages:** create a repository, upload the contents of this folder, then go to Settings, Pages, and deploy from the main branch.
- **Netlify:** drag the `ritik-portfolio` folder onto the Netlify dashboard.

The site loads fonts from Google Fonts and skill icons from jsDelivr, so visitors need an internet connection to see them.
