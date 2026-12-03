
// 953261 Lab 2 — Kad Café data functions
// Rules:
// - Use array methods, no for / while loops.
// - Never mutate the original arrays or objects.
// - Each function must return its result.

// Task 1 — map
export function menuNames(menu) {
  return menu.map((item) => item.name);
}

// Task 2 — filter
export function availableItems(menu) {
  return menu.filter((item) => item.available);
}

// Task 3 — find
export function findItem(menu, id) {
  return menu.find((item) => item.id === id);
}

// Task 4 — filter + map
export function availableIn(menu, category) {
  return menu
    .filter((item) => item.available && item.category === category)
    .map((item) => item.name);
}

// Task 5 — template literal + destructuring
export function menuLine(item) {
  const { name, price, available } = item;

  return available
    ? `${name} — ${price} THB`
    : `${name} — ${price} THB (sold out)`;
}

// Task 6 — spread
export function withDiscount(item, percent) {
  const discountedPrice = Math.round(
    item.price * (1 - percent / 100)
  );

  return { ...item, price: discountedPrice };
}

// Task 7 — reduce + find
export function orderTotal(order, menu) {
  return order.items.reduce((sum, line) => {
    const found = findItem(menu, line.menuId);
    const price = found ? found.price : 0;

    return sum + price * line.qty;
  }, 0);
}

// Task 8 — map + reduce
export function averageOrder(orders, menu) {
  if (orders.length === 0) return 0;

  const totals = orders.map((order) => orderTotal(order, menu));

  const sum = totals.reduce((acc, val) => acc + val, 0);

  return Number((sum / orders.length).toFixed(2));
}

// Stretch 9 — best seller
export function bestSeller(orders, menu) {
  const qtyById = orders.reduce((acc, order) => {
    return order.items.reduce((result, line) => ({
      ...result,
      [line.menuId]: (result[line.menuId] ?? 0) + line.qty
    }), acc);
  }, {});

  const bestId = Object.keys(qtyById).reduce((topId, id) => {
    if (!topId) return id;

    return qtyById[id] > qtyById[topId] ? id : topId;
  }, null);

  const item = menu.find((m) => m.id === bestId);

  return item ? item.name : undefined;
}

// Stretch 10 — names by category
export function namesByCategory(menu) {
  return menu.reduce((acc, item) => ({
    ...acc,
    [item.category]: [
      ...(acc[item.category] ?? []),
      item.name
    ]
  }), {});
}

// Part D — My own function

export function cheapDrinks(menu, maxPrice) {
  return menu
    .filter(
      (item) =>
        item.available &&
        item.category === "drink" &&
        item.price <= maxPrice
    )
    .sort((a, b) => a.price - b.price)
    .map((item) => `${item.name} — ${item.price} THB`);
}
