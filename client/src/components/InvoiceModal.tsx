import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { Printer } from 'lucide-react';

interface InvoiceModalProps {
  open: boolean;
  onClose: () => void;
  invoiceNumber: string;
  paymentMethod: string;
}

export default function InvoiceModal({ open, onClose, invoiceNumber, paymentMethod }: InvoiceModalProps) {
  const { items, subtotal, tax, discount, total } = useCart();
  const { user } = useAuth();

  const handlePrint = () => {
    const printContent = document.getElementById('invoice-content');
    if (!printContent) return;

    const printWindow = window.open('', '', 'height=600,width=800');
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>Invoice</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            .invoice-header { text-align: center; margin-bottom: 30px; }
            .invoice-details { display: flex; justify-content: space-between; margin-bottom: 30px; }
            table { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
            th, td { padding: 10px; text-align: left; border-bottom: 1px solid #ddd; }
            .totals { text-align: right; }
            .qr-placeholder { width: 100px; height: 100px; background: #000; margin: 20px auto; }
          </style>
        </head>
        <body>
          ${printContent.innerHTML}
        </body>
      </html>
    `);
    
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>Invoice</DialogTitle>
            <Button onClick={handlePrint} data-testid="button-print-invoice">
              <Printer className="h-4 w-4 mr-2" />
              Print
            </Button>
          </div>
        </DialogHeader>
        
        <div id="invoice-content" className="p-6">
          {/* Invoice Header */}
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-gray-800">Smart Grocery Store</h1>
            <p className="text-gray-600">123 Main Street, City, State 12345</p>
            <p className="text-gray-600">Phone: (555) 123-4567 | Email: info@smartgrocery.com</p>
          </div>
          
          {/* Invoice Details */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Bill To:</h3>
              <p className="text-gray-600">Walk-in Customer</p>
              <p className="text-gray-600">Cash Sale</p>
            </div>
            <div className="text-right">
              <h3 className="font-semibold text-gray-800 mb-2">Invoice Details:</h3>
              <p className="text-gray-600">Invoice #: {invoiceNumber}</p>
              <p className="text-gray-600">Date: {new Date().toLocaleDateString()}</p>
              <p className="text-gray-600">Time: {new Date().toLocaleTimeString()}</p>
              <p className="text-gray-600">Cashier: {user?.username}</p>
            </div>
          </div>
          
          {/* Items Table */}
          <table className="w-full mb-6">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left">Item</th>
                <th className="px-4 py-2 text-right">Qty</th>
                <th className="px-4 py-2 text-right">Price</th>
                <th className="px-4 py-2 text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.productId} className="border-b">
                  <td className="px-4 py-2">{item.name}</td>
                  <td className="px-4 py-2 text-right">{item.quantity}</td>
                  <td className="px-4 py-2 text-right">₹{item.price.toFixed(2)}</td>
                  <td className="px-4 py-2 text-right">₹{(item.price * item.quantity).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {/* Totals */}
          <div className="border-t pt-4">
            <div className="flex justify-end">
              <div className="w-64 space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (12%):</span>
                  <span>₹{tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Discount:</span>
                  <span>-₹{discount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t pt-2">
                  <span>Total:</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Payment Method:</span>
                  <span className="capitalize">{paymentMethod}</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* QR Code and Footer */}
          <div className="mt-6 text-center">
            <div className="inline-block p-4 border border-gray-300">
              <div className="w-24 h-24 bg-black mx-auto mb-2 flex items-center justify-center text-white text-xs">
                QR Code
              </div>
              <p className="text-xs text-gray-600">Scan for digital receipt</p>
            </div>
          </div>
          
          <div className="mt-6 text-center text-sm text-gray-600">
            <p>Thank you for shopping with us!</p>
            <p>Goods once sold cannot be returned or exchanged</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
