# Ultima — Next.js + Sanity + Stripe

## Stack
- **Next.js 14** — React framework, App Router
- **Sanity** — headless CMS for products and gigs
- **Stripe** — payments and checkout
- **Vercel** — deployment (2 clicks)

---

## 1. Install dependencies
```bash
npm install
```

---

## 2. Set up Sanity

### Create a Sanity project
```bash
npm create sanity@latest -- --project ultima-djent --dataset production
```
This generates a separate Sanity Studio project. Copy the `projectId` it gives you.

### Add your schemas
Copy the files from `/sanity/schemas/` into your Sanity Studio's `schemas/` folder
and register them in your studio's `sanity.config.js`:
```js
import { schemaTypes } from './schemas'
```

### Add content
Run `npm run dev` in your Sanity Studio and add your products and gigs via the UI.

---

## 3. Set up Stripe

1. Go to dashboard.stripe.com → Developers → API Keys
2. Copy your publishable key and secret key
3. For webhooks: Stripe Dashboard → Webhooks → Add endpoint
   - URL: `https://yourdomain.com/api/webhook`
   - Events: `checkout.session.completed`

---

## 4. Configure environment variables

Copy `.env.local.example` to `.env.local` and fill in all values:
```bash
cp .env.local.example .env.local
```

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_read_token

NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxx
STRIPE_SECRET_KEY=sk_test_xxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxx

NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

---

## 5. Add your images
Copy your band photos to `/public/images/`:
- `ULTIMA2025.jpg`
- `ULTIMA2025-2.jpg`

---

## 6. Run locally
```bash
npm run dev
# → http://localhost:3000
```

---

## 7. Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add env vars in Vercel dashboard → Settings → Environment Variables
# (same keys as your .env.local)
```

Or connect your GitHub repo on vercel.com for auto-deploy on every push.

---

## Blazor → Next.js concept map

| Blazor                        | Next.js                        |
|-------------------------------|--------------------------------|
| `.razor` component            | `.jsx` component               |
| `@page "/shop"`               | `app/shop/page.jsx`            |
| `@inject ProductService`      | props passed from server page  |
| `OnInitializedAsync`          | `async` Server Component       |
| `EventCallback<Product>`      | `onClick` prop function        |
| `ProductService.cs`           | `lib/sanity.queries.js`        |
| `Program.cs` DI               | React Context / props          |
| `[Parameter]`                 | component props                |
| `@code { ... }`               | `export default function()`    |
| `razor.css` scoped styles     | `Component.module.css`         |

---

## File structure

```
app/
  layout.jsx              ← RootLayout (like MainLayout.razor)
  page.jsx                ← Home page, fetches data server-side
  api/
    checkout/route.js     ← Stripe checkout API route
    webhook/route.js      ← Stripe webhook handler
components/
  layout/
    Navbar.jsx + .module.css
    Footer.jsx + .module.css
  sections/
    Hero.jsx + .module.css
    About.jsx + .module.css
    SpotifyPlayer.jsx + .module.css
    Shop.jsx + .module.css       ← includes cart state + Stripe redirect
    Gigs.jsx + .module.css
  ui/
    RevealInit.jsx               ← scroll reveal observer
lib/
  sanity.client.js        ← Sanity client (like HttpClient in Blazor)
  sanity.queries.js       ← GROQ queries (like ProductService/GigService)
  stripe.js               ← Stripe server instance
sanity/
  schemas/
    product.js            ← Sanity product schema
    gig.js                ← Sanity gig schema
    index.js
styles/
  globals.css             ← design tokens + global styles
public/
  images/                 ← put your band photos here
```
