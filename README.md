# NxtBits Innovations website

A dependency-free static website for NxtBits Innovations. It is designed for GitHub Pages and includes Markdown-driven hardware and software product catalogs.

## Project structure

```text
.
|-- assets/
|   |-- css/main.css                 # Shared responsive styles
|   `-- js/
|       |-- main.js                  # Navigation, forms, FAQ and UI behavior
|       `-- products.js              # Catalog loading and Markdown rendering
|-- products/
|   |-- catalog.json                 # Product paths and resource availability
|   |-- hardware_products/
|   |   `-- product_folder/
|   |       |-- product.md           # Product metadata and full details
|   |       `-- images/              # Product-specific images
|   |-- software_products/
|   |   `-- product_folder/
|   |       |-- product.md
|   |       |-- images/
|   |       `-- documentation/       # Optional generated Doxygen website
|   |           `-- index.html       # Documentation entry page
|-- docs/
|   `-- product-templates/           # Hardware and software Markdown examples
|-- scripts/validate-products.cjs    # Catalog and resource validator
|-- index.html                       # Home page
|-- contact.html                     # Contact page
|-- hardware-products.html           # Dynamic hardware catalog
|-- software-products.html           # Dynamic software catalog
|-- product.html                     # Shared dynamic product-detail page
`-- CNAME                            # GitHub Pages custom domain
```

## Run locally

Product pages load JSON and Markdown with `fetch`, so run the project through a local web server:

```powershell
python -m http.server 8080
```

Then visit `http://localhost:8080`.

Validate the catalog, product folders, Markdown, images, documentation paths and GitHub resources with:

```powershell
node scripts/validate-products.cjs
```

## Add a product

1. Create an underscore-named folder under `products/hardware_products/` or `products/software_products/`.
2. Copy the appropriate template from `docs/product-templates/` to the new folder as `product.md`.
3. Keep the public product `slug` lowercase and hyphenated. The folder must use the equivalent underscore name. For example, `nxtcore-srt` uses `nxtcore_srt/`.
4. Put card and hero images inside the product's `images/` directory. Provide separate `card_image_alt` and `hero_image_alt` descriptions.
5. Put gallery images inside `images/gallery/`. List their paths in `gallery`, separated by `|`, and provide matching `gallery_alts` descriptions in the same order.
6. Insert an image inside the Markdown body with `![alt text](path "optional caption")`. Store inline content images inside that product's `images/` directory, preferably under `images/content/`.
7. Add the product to `products/catalog.json`.
8. Set `documentation.available` and `documentation.path`. Use `null` as the path when documentation is unavailable.
9. For an open-source product, set `open_source` to `true` and provide its HTTPS GitHub repository URL. Otherwise use `false` and `null`.
10. If Doxygen documentation is available, copy the complete generated website into the product's `documentation/` directory. Its entry point must be `documentation/index.html`.
11. Run the validator, then test the catalog card, detail page, gallery, inline images and resource buttons locally.

The manifest is required because a static GitHub Pages site cannot discover directory contents at runtime. Listing and detail content come from each product's Markdown file, while resource availability and links come from `products/catalog.json`.

## Product Markdown format

Front matter supplies listing and hero content. The Markdown body supplies the full product description. Supported body elements include headings, paragraphs, ordered and unordered lists, blockquotes, links, inline emphasis/code and tables.

The `gallery` and `gallery_alts` fields accept matching values separated by `|`. Markdown content images must be written on their own line using standard `![alt text](path)` syntax. An optional quoted caption can follow the path.

## Deployment

Push changes to the branch configured in the repository's GitHub Pages settings. No build command or generated output is required.

Keep the root `.nojekyll` file in the deployed branch. It prevents GitHub Pages from processing the product Markdown front matter with Jekyll, allowing `products.js` to fetch the original `.md` files at runtime. After deployment, verify that `/products/catalog.json` and one product `/product.md` URL both return HTTP 200.
