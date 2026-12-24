/**
 * How many items the cart holds, for the header's badge. The cart capability does not exist yet,
 * so there is no count: it replaces this hook's body with the cart's own query.
 */
export function useCartCount(): number | undefined {
  return undefined;
}
