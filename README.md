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
|   `-- templates/                   # Reusable product Markdown templates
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
2. Copy the appropriate template to the new folder as `product.md`.
3. Keep the public product `slug` lowercase and hyphenated. The folder must use the equivalent underscore name. For example, `nxtcore-srt` uses `nxtcore_srt/`.
4. Put every product image inside the product's `images/` directory and update the Markdown front matter paths.
5. Add the product to `products/catalog.json`.
6. Set `documentation.available` and `documentation.path`. Use `null` as the path when documentation is unavailable.
7. For an open-source product, set `open_source` to `true` and provide its HTTPS GitHub repository URL. Otherwise use `false` and `null`.
8. If Doxygen documentation is available, copy the complete generated website into the product's `documentation/` directory. Its entry point must be `documentation/index.html`.
9. Run the validator, then test the catalog card, detail page and resource buttons locally.

The manifest is required because a static GitHub Pages site cannot discover directory contents at runtime. Listing and detail content come from each product's Markdown file, while resource availability and links come from `products/catalog.json`.

## Product Markdown format

Front matter supplies listing and hero content. The Markdown body supplies the full product description. Supported body elements include headings, paragraphs, ordered and unordered lists, blockquotes, links, inline emphasis/code and tables.

The `gallery` field accepts multiple image paths separated by `|`.

## Deployment

Push changes to the branch configured in the repository's GitHub Pages settings. No build command or generated output is required.
