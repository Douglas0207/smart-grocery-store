export const mockCredentials = {
  admin: { email: 'admin@store.com', password: 'admin123' },
  manager: { email: 'manager@store.com', password: 'manager123' },
  cashier: { email: 'cashier@store.com', password: 'cashier123' },
};

export const categories = [
  'Groceries',
  'Dairy',
  'Beverages',
  'Snacks',
  'Bakery',
  'Frozen',
  'Personal Care',
  'Household',
];

export const units = [
  { value: 'kg', label: 'Kilogram' },
  { value: 'g', label: 'Gram' },
  { value: 'ltr', label: 'Liter' },
  { value: 'ml', label: 'Milliliter' },
  { value: 'pcs', label: 'Pieces' },
  { value: 'pack', label: 'Pack' },
  { value: 'bottle', label: 'Bottle' },
  { value: 'can', label: 'Can' },
];

export const paymentMethods = [
  { value: 'cash', label: 'Cash', icon: '💵' },
  { value: 'card', label: 'Card', icon: '💳' },
  { value: 'upi', label: 'UPI', icon: '📱' },
];

export const userRoles = [
  { value: 'admin', label: 'Admin' },
  { value: 'manager', label: 'Manager' },
  { value: 'cashier', label: 'Cashier' },
];
