type ProductPayload = {
  name?: unknown;
  category?: unknown;
  category_slug?: unknown;
  price?: unknown;
  original_price?: unknown;
  image?: unknown;
  description?: unknown;
  sizes?: unknown;
  colors?: unknown;
  is_new?: unknown;
};

function slugify(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, '-');
}

export function validateProductPayload(body: ProductPayload) {
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const category = typeof body.category === 'string' ? body.category.trim() : '';
  const categorySlug = typeof body.category_slug === 'string' && body.category_slug.trim()
    ? slugify(body.category_slug)
    : slugify(category);
  const image = typeof body.image === 'string' ? body.image.trim() : '';
  const description = typeof body.description === 'string' ? body.description.trim() : '';
  const price = typeof body.price === 'number' ? body.price : Number(body.price);
  const originalPrice = body.original_price === null || body.original_price === undefined || body.original_price === ''
    ? null
    : typeof body.original_price === 'number'
      ? body.original_price
      : Number(body.original_price);
  const sizes = Array.isArray(body.sizes) ? body.sizes.filter((size): size is string => typeof size === 'string' && Boolean(size.trim())).map((size) => size.trim()) : [];
  const colors = Array.isArray(body.colors) ? body.colors.filter((color): color is string => typeof color === 'string' && Boolean(color.trim())).map((color) => color.trim()) : [];

  if (!name || !category || !image || !description || sizes.length === 0 || colors.length === 0) {
    return { error: 'Missing required product fields' };
  }

  if (!Number.isFinite(price) || price < 0) {
    return { error: 'Invalid product price' };
  }

  if (originalPrice !== null && (!Number.isFinite(originalPrice) || originalPrice < 0)) {
    return { error: 'Invalid original price' };
  }

  return {
    data: {
      name,
      category,
      category_slug: categorySlug,
      price,
      original_price: originalPrice,
      image,
      description,
      sizes,
      colors,
      is_new: body.is_new === true,
    },
  };
}
