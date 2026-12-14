# TSE Agency multi-page React website

## Run locally
1. Extract this ZIP.
2. Open the `tse-multipage` folder in VS Code.
3. Open Terminal and run:

```bash
npm install
npm run dev
```

4. Open the localhost address Vite prints (usually http://localhost:5173).

## Pages
- `/` Home
- `/about` About Us
- `/solutions` Solutions
- `/industries` Industries
- `/work` Work
- `/insights` Insights
- `/contact` Contact

## Important notes
- The site uses React Router for separate pages and CSS for styling.
- The mobile menu uses native HTML details/summary, not React state.
- The logo is a typographic placeholder. Replace it with the official supplied TSE logo when available.
- Contact form fields follow the public Contact page labels. The form opens the visitor's email application with a prefilled message to connect@tseagency.in. To submit directly to TSE without opening an email app, connect a backend or form service.
- The public reference did not expose exact dropdown option values for service/budget, so reasonable options are included. Verify those with TSE before publishing.
- Work and Insights are separate destinations as requested. Publicly accessible reference content reviewed did not contain published case studies or articles; these pages do not invent them.
