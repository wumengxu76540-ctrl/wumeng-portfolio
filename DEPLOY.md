# How this website is published

- **wumengxu.page is served by GitHub Pages from the `main` branch of this repository** (root folder). The `CNAME` file must stay at the root and contain `wumengxu.page`.
- To update the website: commit the changes and push them to `main`. GitHub Pages republishes automatically within a few minutes.
- Do **not** publish the site through any other hosting service (for example a ChatGPT/OpenAI site, Netlify, Vercel or Cloudflare Pages). The domain no longer points to those, so changes published there will not appear on wumengxu.page and the copies will drift apart.
- Before making changes, pull the latest `main` first: more than one tool (ChatGPT, Claude) edits this repository.

## Domain (name.com) — for reference

The domain is registered at name.com. Its DNS has four A records for `wumengxu.page` pointing to GitHub Pages:
`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.

Until 25 December 2026 the domain pointed to an OpenAI-hosted site (A records `162.159.143.30` and `172.66.3.26`; the two TXT records `_cf-custom-hostname` and `_openai-site-verification` are left over from that setup).
