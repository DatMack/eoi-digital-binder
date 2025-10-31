export interface Product {
  id: string;
  name: string;
}

/**
 * Map of products by {lineId}:{customerId}
 * Example key: "line1:catalina"
 */
export const productsByLineCustomer: Record<string, Product[]> = {
  // Line One
  'line1:catalina': [
    { id: 'unflavored-base', name: 'Unflavored Base' },
    { id: 'cinnamon',        name: 'Cinnamon' },
    { id: 'caramel',         name: 'Caramel' },
    { id: 'red',             name: 'Red' },
  ],
  'line1:glanbia': [
    { id: 'tpi-bites', name: 'TPI Bites' },
    { id: '122-loops', name: '122 Loops' },
  ],
  'line1:yumi': [
    { id: 'strawberry-basil', name: 'Strawberry Basil' },
  ],

  // Line Two
  'line2:glanbia': [
    { id: '122-loops', name: '122 Loops' },
    { id: 'whey-crisp', name: 'Whey Crisp' },
  ],

  // NOTE: Line Two → Grande should go straight to EOI, so no products listed
  'line2:grande': [],
};