# Aurella Estates — static real estate website

A responsive React 19 + TypeScript + Vite website. It has no backend, database, paid form API or server-side form handler. Enquiries are composed in the browser and opened in WhatsApp Click-to-Chat.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The static production bundle is generated in `dist/`. Deploy the project root to Vercel or Netlify (build command `npm run build`, output directory `dist`). For GitHub Pages, configure Vite's `base` if deploying under a repository subpath.

## Demo portfolio data — read before publishing

`src/data/aurellaData.ts` contains eight fictional sample developments across Mumbai, Bengaluru and Pune. The names, micro-locations, areas, inventory counts, building formats, access descriptions, milestones and testimonials are made-up presentation data. They are intended to feel like a plausible Indian real-estate portfolio, not to represent real Aurella Estates work.

The website explicitly labels the review score and testimonial entries as demo content. No project-specific RERA number, title opinion, sanctioned plan, conversion order, office address or occupancy certificate has been supplied. Do not add a RERA / approval badge or publish a project as real until the relevant documents have been checked. Replace demo content with approved company records before public launch.

The project and hero images use remote Unsplash image URLs. They are illustrative stock photography, not photographs of the fictional project sites. For a production website, use licensed project photography and serve it locally where possible.

## WhatsApp and phone

The number is configured in `src/data/aurellaData.ts`. The enquiry builder formats the selected intent, city, property / land details and visitor name into a WhatsApp URL. The form itself does not store or submit data to a server. Direct call links use `tel:`.
