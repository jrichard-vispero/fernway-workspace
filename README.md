# Fernway Workspace

A sample web app for demonstrating [Vispero CORA](https://cora.vispero.com), an accessibility scanner for developers.

Fernway is a fictional company that designs home goods and apparel, sells them wholesale to retailers and direct through its own store. This app is its revenue team's workspace: an overview, CRM, finance, e-commerce and analytics dashboards, plus users, invoices, mail and tasks. Every company, person and figure in it is invented.

## The accessibility issues are deliberate

The app's accessibility issues come from the template it is built on, as the template was, and are kept on purpose: they are the material CORA's demo finds, maps to source lines and fixes. Making the template into Fernway changed copy, data, branding and which pages exist, and fixed no accessibility issue on purpose. Two of those changes still moved the counts: the shorter sidebar has fewer links outside a landmark, and the Soft Pop color preset changes which text fails contrast.

Automated checks find only some accessibility issues, so a clean scan would not make a page accessible.

## Built on Studio Admin

Fernway Workspace is built on [Studio Admin](https://github.com/arhamkhnz/next-shadcn-admin-dashboard) by Arham Khan, a Next.js 16, React 19, Tailwind CSS v4 and shadcn/ui admin template, under the MIT license. [`LICENSE`](LICENSE) keeps the template's copyright notice.

It starts from the template's commit `57dba9d48237ea104a929942b98fbe9a199e6cdc`. The branch `upstream-import` holds the template's history up to that commit, and `main` builds on it.

## Running it

Requires Node.js 24 and npm.

```bash
npm ci
npm run dev        # http://localhost:3000
```

To run the tests (Vitest with React Testing Library and jsdom):

```bash
npm test
```

For a production build:

```bash
npm run build
npm start
```

`/` opens the overview at `/dashboard/default`. The sign-in page is `/auth/login`.

## Pages

| Page | Path |
| --- | --- |
| Overview | `/dashboard/default` |
| CRM | `/dashboard/crm` |
| Finance | `/dashboard/finance` |
| E-commerce | `/dashboard/ecommerce` |
| Analytics | `/dashboard/analytics` |
| Users | `/dashboard/users` |
| Invoices | `/dashboard/invoice` |
| Mail | `/dashboard/mail` (embeds the inbox at `/mail`) |
| Tasks | `/dashboard/tasks` |
| Sign in | `/auth/login` |
