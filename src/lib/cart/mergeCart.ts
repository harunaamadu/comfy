export function mergeGuestCart(userCart: any[], guestCart: any[]) {
  const merged = [...userCart];

  guestCart.forEach((item) => {
    const existing = merged.find(
      (i) =>
        i.id === item.id &&
        i.size === item.size &&
        i.color === item.color
    );

    if (existing) existing.quantity += item.quantity;
    else merged.push(item);
  });

  return merged;
}