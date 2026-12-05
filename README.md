# Hidecraft store

Static leather-goods storefront (HTML, CSS, JavaScript). No build step.

## Run locally
Open `index.html` in a browser.

## Deploy on GitHub Pages
1. Create a new **public** repository on GitHub.
2. Upload all files from this folder (keep `index.html` in the repository root).
3. Go to **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
4. After a minute your site is live at `https://<your-username>.github.io/<repo-name>/`.

## Edit
- Products: `PRODUCTS` array in `js/main.js`
- Colors and layout: `css/style.css`

Cart is stored in the browser (localStorage). Checkout and forms are demos; connect a payment gateway and a backend for real orders.
