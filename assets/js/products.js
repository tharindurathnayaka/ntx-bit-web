const ProductData = (() => {
  const escapeHtml = (value = '') => String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

  const parseFrontMatter = (source) => {
    const normalized = source.replace(/^\uFEFF/, '').replaceAll('\r\n', '\n');
    const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
    if (!match) throw new Error('Product Markdown is missing valid front matter.');

    const metadata = {};
    match[1].split('\n').forEach((line) => {
      const separator = line.indexOf(':');
      if (separator < 1) return;
      const key = line.slice(0, separator).trim();
      let value = line.slice(separator + 1).trim();
      value = value.replace(/^("|')|("|')$/g, '');
      metadata[key] = value;
    });

    const parseList = (value) => value
      ? value.split('|').map((item) => item.trim()).filter(Boolean)
      : [];
    metadata.gallery = parseList(metadata.gallery);
    metadata.gallery_alts = parseList(metadata.gallery_alts);
    metadata.order = Number(metadata.order || 999);
    return { metadata, body: match[2].trim() };
  };

  const safeUrl = (value) => {
    const url = String(value || '').trim();
    if (/^(?:https?:|mailto:|tel:|\/|\.?\.\/|#)/i.test(url)) return url;
    if (/^[a-z0-9_./-]+(?:[?#][^\s]*)?$/i.test(url)) return url;
    return '#';
  };

  const inlineMarkdown = (value) => {
    let html = escapeHtml(value);
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    html = html.replace(/\[([^\]]+)]\(([^)]+)\)/g, (_, label, href) => {
      return `<a class="text-link" href="${escapeHtml(safeUrl(href))}">${label}</a>`;
    });
    return html;
  };

  const isTableDivider = (line) => /^\s*\|?\s*:?-{3,}/.test(line) && line.includes('|');
  const tableCells = (line) => line.trim().replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim());

  const markdownToHtml = (markdown) => {
    const lines = markdown.replaceAll('\r\n', '\n').split('\n');
    const output = [];
    let index = 0;

    while (index < lines.length) {
      const line = lines[index].trim();
      if (!line) { index += 1; continue; }

      const image = line.match(/^!\[([^\]]+)]\((\S+?)(?:\s+["']([^"']+)["'])?\)$/);
      if (image) {
        const caption = image[3]
          ? `<figcaption>${inlineMarkdown(image[3])}</figcaption>`
          : '';
        output.push(`<figure class="markdown-image"><img src="${escapeHtml(safeUrl(image[2]))}" alt="${escapeHtml(image[1])}" loading="lazy">${caption}</figure>`);
        index += 1;
        continue;
      }

      const heading = line.match(/^(#{2,4})\s+(.+)$/);
      if (heading) {
        const level = Math.min(4, heading[1].length);
        output.push(`<h${level}>${inlineMarkdown(heading[2])}</h${level}>`);
        index += 1;
        continue;
      }

      if (index + 1 < lines.length && line.includes('|') && isTableDivider(lines[index + 1])) {
        const headers = tableCells(line);
        index += 2;
        const rows = [];
        while (index < lines.length && lines[index].includes('|') && lines[index].trim()) {
          rows.push(tableCells(lines[index]));
          index += 1;
        }
        output.push(`<table><thead><tr>${headers.map((cell) => `<th>${inlineMarkdown(cell)}</th>`).join('')}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${inlineMarkdown(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
        continue;
      }

      const unordered = line.match(/^[-*]\s+(.+)$/);
      const ordered = line.match(/^\d+\.\s+(.+)$/);
      if (unordered || ordered) {
        const tag = unordered ? 'ul' : 'ol';
        const items = [];
        while (index < lines.length) {
          const item = lines[index].trim().match(tag === 'ul' ? /^[-*]\s+(.+)$/ : /^\d+\.\s+(.+)$/);
          if (!item) break;
          items.push(`<li>${inlineMarkdown(item[1])}</li>`);
          index += 1;
        }
        output.push(`<${tag}>${items.join('')}</${tag}>`);
        continue;
      }

      if (line.startsWith('> ')) {
        output.push(`<blockquote><p>${inlineMarkdown(line.slice(2))}</p></blockquote>`);
        index += 1;
        continue;
      }

      const paragraph = [line];
      index += 1;
      while (index < lines.length && lines[index].trim() && !/^(#{2,4})\s|^[-*]\s|^\d+\.\s|^>\s|^!\[[^\]]+]\(/.test(lines[index].trim())) {
        if (index + 1 < lines.length && isTableDivider(lines[index + 1])) break;
        paragraph.push(lines[index].trim());
        index += 1;
      }
      output.push(`<p>${inlineMarkdown(paragraph.join(' '))}</p>`);
    }
    return output.join('\n');
  };

  const fetchCatalog = async () => {
    const response = await fetch('products/catalog.json');
    if (!response.ok) throw new Error('The product catalog could not be loaded.');
    return response.json();
  };

  const fetchProduct = async (entry) => {
    const response = await fetch(entry.source);
    if (!response.ok) throw new Error(`Product file not found: ${entry.source}`);
    return { ...parseFrontMatter(await response.text()), entry };
  };

  return { escapeHtml, fetchCatalog, fetchProduct, markdownToHtml, parseFrontMatter };
})();

const renderCatalog = async () => {
  const grid = document.querySelector('#productGrid');
  if (!grid) return;
  const type = document.body.dataset.productType;
  const status = document.querySelector('#catalogStatus');

  try {
    const catalog = await ProductData.fetchCatalog();
    const entries = catalog.products.filter((item) => item.type === type);
    const products = await Promise.all(entries.map(ProductData.fetchProduct));
    products.sort((a, b) => a.metadata.order - b.metadata.order || a.metadata.title.localeCompare(b.metadata.title));

    if (!products.length) {
      grid.innerHTML = '<div class="empty-state">No products have been published in this category yet.</div>';
      if (status) status.textContent = '0 products';
      return;
    }

    grid.innerHTML = products.map(({ metadata }) => `
      <article class="product-card" data-reveal>
        <a class="product-card-image" href="product.html?type=${encodeURIComponent(type)}&slug=${encodeURIComponent(metadata.slug)}" aria-label="View ${ProductData.escapeHtml(metadata.title)}">
          <img src="${ProductData.escapeHtml(metadata.card_image)}" alt="${ProductData.escapeHtml(metadata.card_image_alt || metadata.title)}" loading="lazy" width="640" height="400">
        </a>
        <div class="product-card-body">
          <span class="product-type">${ProductData.escapeHtml(metadata.category || type)}</span>
          <h3>${ProductData.escapeHtml(metadata.title)}</h3>
          <p>${ProductData.escapeHtml(metadata.summary)}</p>
          <a class="product-card-footer" href="product.html?type=${encodeURIComponent(type)}&slug=${encodeURIComponent(metadata.slug)}">
            <span>View details</span><i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
      </article>`).join('');
    if (status) status.textContent = `${products.length} product${products.length === 1 ? '' : 's'}`;
  } catch (error) {
    console.error(error);
    grid.innerHTML = '<div class="loading-state error-state">We could not load the product catalog. Please refresh the page or try again later.</div>';
    if (status) status.textContent = 'Catalog unavailable';
  }
};

const renderProductDetail = async () => {
  const detail = document.querySelector('#productDetail');
  if (!detail) return;
  const params = new URLSearchParams(window.location.search);
  const type = params.get('type');
  const slug = params.get('slug');

  try {
    if (!['hardware', 'software'].includes(type) || !/^[a-z0-9-]+$/.test(slug || '')) {
      throw new Error('Invalid product request.');
    }

    const catalog = await ProductData.fetchCatalog();
    const entry = catalog.products.find((item) => item.type === type && item.slug === slug);
    if (!entry) throw new Error('Product not found.');
    const { metadata, body } = await ProductData.fetchProduct(entry);
    const listPage = `${type}-products.html`;
    const typeLabel = type === 'hardware' ? 'Hardware products' : 'Software products';
    const gallery = metadata.gallery.length
      ? `<section class="product-gallery" aria-labelledby="productGalleryTitle"><h2 id="productGalleryTitle">Product gallery</h2><div class="gallery">${metadata.gallery.map((image, index) => `<img src="${ProductData.escapeHtml(image)}" alt="${ProductData.escapeHtml(metadata.gallery_alts[index] || `${metadata.title} product view ${index + 1}`)}" loading="lazy">`).join('')}</div></section>`
      : '';
    const resourceLinks = [];
    if (entry.documentation?.available && entry.documentation.path) {
      resourceLinks.push(`<a class="btn btn-secondary" href="${ProductData.escapeHtml(entry.documentation.path)}" target="_blank" rel="noopener"><i class="fa-solid fa-book-open" aria-hidden="true"></i> Documentation</a>`);
    }
    if (entry.open_source && entry.github_url) {
      resourceLinks.push(`<a class="btn btn-secondary" href="${ProductData.escapeHtml(entry.github_url)}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-github" aria-hidden="true"></i> View on GitHub</a>`);
    }
    const resources = resourceLinks.length
      ? `<section class="product-resources" aria-labelledby="productResourcesTitle"><span class="product-type">Additional information</span><h2 id="productResourcesTitle">Product resources</h2><p>Explore the technical documentation and available project resources.</p><div class="product-resource-actions">${resourceLinks.join('')}</div></section>`
      : '';

    document.title = `${metadata.title} | NxtBits Innovations`;
    detail.innerHTML = `
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="index.html">Home</a><span>/</span><a href="${listPage}">${typeLabel}</a><span>/</span><span aria-current="page">${ProductData.escapeHtml(metadata.title)}</span>
        </nav>
        <div class="product-hero-grid">
          <div class="product-detail-image">
            <img src="${ProductData.escapeHtml(metadata.hero_image || metadata.card_image)}" alt="${ProductData.escapeHtml(metadata.hero_image_alt || metadata.title)}" width="900" height="675">
          </div>
          <div class="product-meta">
            <span class="status-pill">${ProductData.escapeHtml(metadata.status || 'Available')}</span>
            <span class="product-type">${ProductData.escapeHtml(metadata.category || typeLabel)}</span>
            <h1>${ProductData.escapeHtml(metadata.title)}</h1>
            <p class="product-tagline">${ProductData.escapeHtml(metadata.tagline)}</p>
            <p class="product-summary">${ProductData.escapeHtml(metadata.summary)}</p>
            <a class="btn btn-primary" href="contact.html?product=${encodeURIComponent(metadata.title)}"><i class="fa-regular fa-message" aria-hidden="true"></i> Enquire about this product</a>
          </div>
        </div>
      </div>
      <div class="product-content-wrap">
        <div class="container product-content-grid">
          <article class="markdown-body">${ProductData.markdownToHtml(body)}${gallery}${resources}</article>
          <aside class="detail-sidebar">
            <h3>Build with NxtBits</h3>
            <p>Need a tailored configuration, integration support, or deployment guidance? Tell us about your requirements.</p>
            <a class="btn btn-primary" href="contact.html?product=${encodeURIComponent(metadata.title)}">Start a conversation</a>
          </aside>
        </div>
      </div>`;
  } catch (error) {
    console.error(error);
    detail.innerHTML = `<div class="container"><div class="loading-state error-state"><h1>Product not found</h1><p>The requested product is unavailable or the link is invalid.</p><a class="btn btn-secondary" href="hardware-products.html">Browse products</a></div></div>`;
  }
};

document.addEventListener('DOMContentLoaded', () => {
  renderCatalog();
  renderProductDetail();
});
