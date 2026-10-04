const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const productScript = fs.readFileSync(path.join(root, 'assets/js/products.js'), 'utf8');
const sandbox = {
  console,
  URLSearchParams,
  document: { addEventListener: () => {}, querySelector: () => null },
  window: { location: { search: '' } }
};

vm.runInNewContext(`${productScript}\nglobalThis.__ProductData = ProductData;`, sandbox);
const parser = sandbox.__ProductData;
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'products/catalog.json'), 'utf8'));
const requiredFields = ['title', 'slug', 'category', 'status', 'tagline', 'summary', 'card_image', 'hero_image', 'image_alt'];
const seen = new Set();

for (const entry of catalog.products) {
  const key = `${entry.type}/${entry.slug}`;
  if (seen.has(key)) throw new Error(`Duplicate product: ${key}`);
  seen.add(key);

  if (!['hardware', 'software'].includes(entry.type)) throw new Error(`Invalid type: ${entry.type}`);
  if (!/^[a-z0-9-]+$/.test(entry.slug)) throw new Error(`Invalid slug: ${entry.slug}`);

  const productFolder = `products/${entry.type}_products/${entry.slug.replaceAll('-', '_')}`;
  const expectedSource = `${productFolder}/product.md`;
  if (entry.source !== expectedSource) {
    throw new Error(`Product source must be ${expectedSource}`);
  }
  if (typeof entry.documentation?.available !== 'boolean') {
    throw new Error(`${key} needs a documentation availability flag`);
  }
  if (entry.documentation.available) {
    if (!entry.documentation.path?.endsWith('/documentation/index.html')) {
      throw new Error(`${key} needs a Doxygen documentation/index.html path`);
    }
    if (!fs.existsSync(path.join(root, entry.documentation.path))) {
      throw new Error(`Missing documentation entry: ${entry.documentation.path}`);
    }
  } else if (entry.documentation.path !== null) {
    throw new Error(`${key} documentation path must be null when unavailable`);
  }
  if (typeof entry.open_source !== 'boolean') throw new Error(`${key} needs an open_source flag`);
  if (entry.open_source && !/^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/?$/.test(entry.github_url || '')) {
    throw new Error(`${key} needs a valid GitHub repository URL`);
  }
  if (!entry.open_source && entry.github_url !== null) {
    throw new Error(`${key} GitHub URL must be null when the product is not open source`);
  }

  const markdownPath = path.join(root, entry.source);
  if (!fs.existsSync(markdownPath)) throw new Error(`Missing Markdown file: ${entry.source}`);
  const markdown = fs.readFileSync(markdownPath, 'utf8').replaceAll('\r\n', '\n');
  const { metadata, body } = parser.parseFrontMatter(markdown);

  for (const field of requiredFields) {
    if (!metadata[field]) throw new Error(`${entry.source} is missing ${field}`);
  }
  if (metadata.slug !== entry.slug) throw new Error(`Slug mismatch in ${entry.source}`);
  if (!body.startsWith('## ')) throw new Error(`${entry.source} needs a level-two opening heading`);

  const images = [metadata.card_image, metadata.hero_image, ...metadata.gallery];
  for (const image of images) {
    if (!image.startsWith(`${productFolder}/images/`)) throw new Error(`Product image must be inside ${productFolder}/images: ${image}`);
    if (!fs.existsSync(path.join(root, image))) throw new Error(`Missing image: ${image}`);
  }

  const html = parser.markdownToHtml(body);
  if (!html.includes('<h2>') || !html.includes('<p>')) throw new Error(`Markdown render failed: ${entry.source}`);
  console.log(`OK ${key}`);
}

console.log(`Validated ${catalog.products.length} products.`);
