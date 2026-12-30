# LapMatch

Tell us what you'll do and your budget; get three laptops sold in your country, with a plain reason for each.

## The problem

Most buyers can't turn what they need ("video editing for college, under ₹60,000") into the right specs, so they buy on brand, ads or a salesman's advice, and overpay or underbuy.

## The idea

1. **Your need:** course, apps, games and budget, with no spec knowledge required.
2. **Your spec ideas (optional):** lock in anything you already want, like 16 GB RAM.
3. **Three picks:** laptops sold in your country, ranked by value, each with full specs and a plain reason.

## Status

The home page (`index.html`) is a working laptop finder: 1,869 laptops from 13 brands, with prices read from makers' own shops in 14 countries, 23 to 30 December 2026. Brands with few local prices are filled in from another country (`places.js`). MSI, Gigabyte, Framework and others are not in: their shops refuse automatic reading. Most Microsoft Surface versions are missing for the same reason. Next:

- [ ] Connect Google sign-in (it is only pretend now, and needs a small server)
- [ ] Add shop prices for more countries (every country can be picked; those without prices borrow a list, changed to their own currency, see `places.js`)
- [ ] Refresh the exchange rates in `rates.js` whenever the prices are refreshed
- [ ] Before launch, remove the preview bar and the `noindex` tag from `index.html`

## Run locally

It's a static site. Open `index.html`, or serve the folder:

```
npx serve .
```

## Our one rule

Money never changes the ranking. Affiliate links are disclosed, and picks stay the same with or without them.
