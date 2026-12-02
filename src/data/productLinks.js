// Shared product URL helpers. Every product lives directly under
// /products: /products/<product-slug>. The category is not part of the
// URL, which keeps links short; it still shows in the page breadcrumb.
// Slugs come from the product name only, so links stay stable as long
// as names do not change, and no product slug matches a category slug
// (checked against src/data/categories.js), so /products/<slug> always
// resolves to either one category or one product.

export function slugify(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Returns a Map of product id -> { slug, categorySlug, path }.
// If two products ever slugify to the same value, the later one gets
// its product id appended so paths stay unique.
export function buildProductLinks(products, categories) {
  const categoryById = {};
  for (const category of categories) {
    for (const id of category.productIds) {
      if (!(id in categoryById)) categoryById[id] = category;
    }
  }
  const used = new Set();
  const links = new Map();
  for (const product of products) {
    const category = categoryById[product.id];
    if (!category) continue;
    let slug = slugify(product.name);
    if (used.has(slug)) slug = `${slug}-${product.id}`;
    used.add(slug);
    links.set(product.id, {
      slug,
      categorySlug: category.slug,
      path: `/products/${slug}`,
    });
  }
  return links;
}
