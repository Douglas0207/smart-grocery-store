import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { 
  Search, 
  ShoppingCart, 
  Plus, 
  Minus, 
  Trash2, 
  Receipt,
  Save,
  Scan
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { categories, paymentMethods } from '@/lib/mockData';
import InvoiceModal from '@/components/InvoiceModal';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import Header from '@/components/Header';

export default function Billing() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [showInvoice, setShowInvoice] = useState(false);
  const [invoiceNumber, setInvoiceNumber] = useState('');
  
  const { 
    items, 
    addItem, 
    removeItem, 
    updateQuantity, 
    clearCart, 
    subtotal, 
    tax, 
    discount, 
    total, 
    itemCount 
  } = useCart();
  
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: products = [], isLoading } = useQuery<any[]>({
    queryKey: ['/api/products', searchQuery, selectedCategory],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (searchQuery) params.set('search', searchQuery);
      if (selectedCategory && selectedCategory !== 'all') params.set('category', selectedCategory);
      
      const response = await fetch(`/api/products?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch products');
      return response.json();
    },
  });

  const saleMutation = useMutation({
    mutationFn: async () => {
      const invoiceNum = `INV-${Date.now()}`;
      const saleData = {
        invoiceNumber: invoiceNum,
        cashierId: user?.id,
        subtotal: subtotal.toString(),
        tax: tax.toString(),
        discount: discount.toString(),
        total: total.toString(),
        paymentMethod,
        status: 'completed' as const,
      };

      const saleItems = items.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: item.price.toString(),
        total: (item.price * item.quantity).toString(),
      }));

      return apiRequest('POST', '/api/sales', { sale: saleData, items: saleItems });
    },
    onSuccess: async (response) => {
      const data = await response.json();
      setInvoiceNumber(data.invoiceNumber);
      setShowInvoice(true);
      queryClient.invalidateQueries({ queryKey: ['/api/products'] });
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard/stats'] });
      toast({
        title: 'Sale completed',
        description: 'Invoice generated successfully!',
      });
    },
    onError: (error) => {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to complete sale',
        variant: 'destructive',
      });
    },
  });

  const handleCompleteOrder = () => {
    if (items.length === 0) {
      toast({
        title: 'Empty cart',
        description: 'Please add items to cart before completing the order.',
        variant: 'destructive',
      });
      return;
    }
    saleMutation.mutate();
  };

  const handleInvoiceClose = () => {
    setShowInvoice(false);
    clearCart();
  };

  return (
    <>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Point of Sale - Billing System</h1>
        <p className="text-gray-600">Process sales and manage transactions</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Product Search & Selection */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Product Search</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by product name or scan barcode..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-20"
                  data-testid="input-search-billing"
                />
                <Button 
                  size="sm" 
                  className="absolute right-2 top-2"
                  data-testid="button-scan-barcode"
                >
                  <Scan className="h-4 w-4 mr-1" />
                  Scan
                </Button>
              </div>

              {/* Quick Categories */}
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={selectedCategory === '' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory('')}
                  data-testid="category-all"
                >
                  All
                </Button>
                {categories.slice(0, 5).map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    data-testid={`category-${category.toLowerCase()}`}
                  >
                    {category}
                  </Button>
                ))}
              </div>

              {/* Product List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                {isLoading ? (
                  <div className="col-span-2 text-center py-8">Loading products...</div>
                ) : products.length === 0 ? (
                  <div className="col-span-2 text-center py-8">No products found</div>
                ) : (
                  products.map((product: any) => (
                    <Card 
                      key={product.id} 
                      className="cursor-pointer hover:border-primary transition-colors"
                      onClick={() => addItem(product)}
                      data-testid={`product-card-${product.sku}`}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                            <ShoppingCart className="h-5 w-5 text-gray-500" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-800">{product.name}</h4>
                            <p className="text-sm text-gray-600">SKU: {product.sku}</p>
                            <p className="text-lg font-semibold text-primary">
                              ₹{parseFloat(product.price).toFixed(2)}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Shopping Cart */}
        <div className="lg:col-span-1">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <ShoppingCart className="h-5 w-5" />
                <span>Shopping Cart</span>
                {itemCount > 0 && (
                  <Badge variant="secondary">{itemCount}</Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Cart Items */}
              <div className="space-y-3 max-h-64 overflow-y-auto" data-testid="cart-items">
                {items.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">Cart is empty</p>
                ) : (
                  items.map((item) => (
                    <div 
                      key={item.productId} 
                      className="flex items-center justify-between p-3 border rounded-lg"
                      data-testid={`cart-item-${item.sku}`}
                    >
                      <div className="flex-1">
                        <h5 className="font-medium text-sm">{item.name}</h5>
                        <p className="text-xs text-gray-600">
                          ₹{item.price.toFixed(2)} x {item.quantity}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          data-testid={`button-decrease-${item.sku}`}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="text-sm w-8 text-center">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          data-testid={`button-increase-${item.sku}`}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeItem(item.productId)}
                          data-testid={`button-remove-${item.sku}`}
                        >
                          <Trash2 className="h-3 w-3 text-red-500" />
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Bill Summary */}
              {items.length > 0 && (
                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal:</span>
                    <span data-testid="cart-subtotal">₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Tax (12%):</span>
                    <span data-testid="cart-tax">₹{tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Discount:</span>
                    <span data-testid="cart-discount">-₹{discount.toFixed(2)}</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between font-semibold text-lg">
                    <span>Total:</span>
                    <span data-testid="cart-total">₹{total.toFixed(2)}</span>
                  </div>
                </div>
              )}

              {/* Payment Methods */}
              <div className="space-y-3">
                <Label className="font-medium">Payment Method</Label>
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                  {paymentMethods.map((method) => (
                    <div key={method.value} className="flex items-center space-x-2">
                      <RadioGroupItem 
                        value={method.value} 
                        id={method.value}
                        data-testid={`payment-${method.value}`}
                      />
                      <Label htmlFor={method.value} className="flex items-center space-x-2">
                        <span>{method.icon}</span>
                        <span>{method.label}</span>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2">
                <Button 
                  className="w-full" 
                  onClick={handleCompleteOrder}
                  disabled={items.length === 0 || saleMutation.isPending}
                  data-testid="button-generate-invoice"
                >
                  <Receipt className="h-4 w-4 mr-2" />
                  {saleMutation.isPending ? 'Processing...' : 'Generate Invoice'}
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full"
                  data-testid="button-hold-bill"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Hold Bill
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <InvoiceModal 
        open={showInvoice}
        onClose={handleInvoiceClose}
        invoiceNumber={invoiceNumber}
        paymentMethod={paymentMethod}
      />
    </>
  );
}
