# Baker's Best: Our team, Products, Reviews

Pages 3, 4 and 8 of the Baker's Best website (1501341 Web Programming). They use only HTML and CSS, with no JavaScript.

## Files

```
our-team.html        Page 3: our story, team members, a day in the kitchen
products.html        Page 4: menu with category filter, cookie box table, dietary tags
reviews.html         Page 8: rating summary, reviews, write-a-review form
css/base.css         Shared header, menu, page title band, buttons, footer
css/team.css         Styles for our-team.html only
css/products.css     Styles for products.html only
css/reviews.css      Styles for reviews.html only
images/logo.png      Cropped logo (background matches the header colour #783A4D)
images/products/     12 product illustrations (SVG)
images/team/         6 team portraits and the shopfront (SVG)
```

## For the rest of the group

The menu links to these file names. Rename the links if your pages use different names:

| Page | File |
|---|---|
| Home | index.html |
| Contact us | contact.html |
| Q&A and dietary info | faq.html |
| Order and checkout | order.html |
| Preorder and custom cakes | preorder.html |
| Rewards and loyalty | rewards.html |
| Workshops and classes | workshops.html |
| Sales and seasonal calendar | calendar.html |
| Sponsors | sponsors.html |

To give your page the same header and footer, link `css/base.css` and copy the `<header>` and `<footer>` blocks from any of these pages. Then, in the menu, move `aria-current="page"` to your own link and the `current-group` class to its group button.

Fonts (Pacifico and Figtree) load from Google Fonts, so they need an internet connection. Without one, the page falls back to standard fonts.

## CSS features used (useful for the discussion)

- Custom properties (variables) for the colour palette, in `base.css`
- Flexbox for the header, filter bar and review headers; Grid for the products, team and footer
- Multi-column layout (`columns`) for the review list, and `float` for the review photos
- `position: sticky` for the header and the timeline heading; `absolute` for the drop-down menus and badges
- Pseudo-classes: `:hover`, `:focus-visible`, `:focus-within`, `:checked`, `:not()`, `:nth-child()`, `:target`, `:user-invalid`
- Pseudo-elements: `::before` and `::after` for the scalloped awning edge, the timeline dots, the quote mark, the tick and the star icons
- Sibling selectors (`~`, `+`) for the CSS-only category filter, star rating and mobile menu
- `@keyframes` animation on the page title, and transitions on buttons and menus
- Media queries for tablet and phone, plus `prefers-reduced-motion`
- A styled `<table>` with `thead`, `tbody`, `tfoot` and `caption`

## How the interactive parts work without JavaScript

- **Product filter:** hidden radio buttons sit before the grid. For example, `#cat-cakes:checked ~ .product-grid .product:not(.cakes)` hides everything that isn't a cake.
- **Star rating:** the radios are written 5 to 1 and displayed with `flex-direction: row-reverse`, so `input:checked ~ label` colours the chosen star and every star to its left.
- **Review form:** the browser enforces `required`, `minlength` and `maxlength` itself. Submitting goes to `reviews.html#review-thanks`, and `#review-thanks:target` shows the thank-you message.
- **Phone menu:** a hidden checkbox, where `.menu-toggle:checked ~ .main-nav` shows the menu.
