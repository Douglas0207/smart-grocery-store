import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Package, 
  AlertTriangle, 
  DollarSign, 
  Calendar,
  Plus,
  ShoppingCart,
  FileUp,
  CheckCircle
} from 'lucide-react';
import { Link } from 'wouter';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function Dashboard() {
  const { data: stats } = useQuery<{
    totalProducts: number;
    lowStockItems: number;
    todaySales: number;
    expiringSoon: number;
  }>({
    queryKey: ['/api/dashboard/stats'],
  });

  const { data: lowStockProducts = [] } = useQuery<any[]>({
    queryKey: ['/api/products/low-stock'],
  });

  const { data: expiringProducts = [] } = useQuery<any[]>({
    queryKey: ['/api/products/expiring'],
  });

  const salesChartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Sales (₹)',
        data: [12000, 19000, 15000, 25000, 22000, 30000, 28000],
        borderColor: 'hsl(210, 79%, 46%)',
        backgroundColor: 'hsla(210, 79%, 46%, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Products</p>
                <p className="text-2xl font-bold text-gray-800" data-testid="stat-total-products">
                  {stats?.totalProducts || 0}
                </p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <Package className="h-6 w-6 text-primary" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-green-600">+12%</span>
              <span className="text-gray-600 ml-2">from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Low Stock Items</p>
                <p className="text-2xl font-bold text-yellow-600" data-testid="stat-low-stock">
                  {stats?.lowStockItems || 0}
                </p>
              </div>
              <div className="bg-yellow-100 p-3 rounded-full">
                <AlertTriangle className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-yellow-600">Needs attention</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Today's Sales</p>
                <p className="text-2xl font-bold text-gray-800" data-testid="stat-today-sales">
                  ₹{stats?.todaySales?.toFixed(2) || '0.00'}
                </p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-green-600">+8%</span>
              <span className="text-gray-600 ml-2">from yesterday</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Expiring Soon</p>
                <p className="text-2xl font-bold text-red-600" data-testid="stat-expiring-soon">
                  {stats?.expiringSoon || 0}
                </p>
              </div>
              <div className="bg-red-100 p-3 rounded-full">
                <Calendar className="h-6 w-6 text-red-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-red-600">Next 7 days</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/inventory">
              <Button 
                variant="outline" 
                className="w-full justify-between"
                data-testid="quick-action-add-product"
              >
                <div className="flex items-center space-x-3">
                  <Plus className="h-4 w-4 text-primary" />
                  <span>Add New Product</span>
                </div>
                <span>→</span>
              </Button>
            </Link>
            <Link href="/billing">
              <Button 
                variant="outline" 
                className="w-full justify-between"
                data-testid="quick-action-new-sale"
              >
                <div className="flex items-center space-x-3">
                  <ShoppingCart className="h-4 w-4 text-primary" />
                  <span>New Sale</span>
                </div>
                <span>→</span>
              </Button>
            </Link>
            <Button 
              variant="outline" 
              className="w-full justify-between"
              data-testid="quick-action-import-csv"
            >
              <div className="flex items-center space-x-3">
                <FileUp className="h-4 w-4 text-primary" />
                <span>Import Products (CSV)</span>
              </div>
              <span>→</span>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Alerts</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {expiringProducts && expiringProducts.length > 0 && (
              <div className="flex items-start space-x-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
                <div>
                  <p className="font-medium text-red-600">
                    {expiringProducts.length} items expiring soon
                  </p>
                  <p className="text-sm text-gray-600">
                    Check inventory for items expiring in next 7 days
                  </p>
                </div>
              </div>
            )}
            
            {lowStockProducts && lowStockProducts.length > 0 && (
              <div className="flex items-start space-x-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div>
                  <p className="font-medium text-yellow-600">
                    {lowStockProducts.length} items low in stock
                  </p>
                  <p className="text-sm text-gray-600">
                    Reorder required for multiple products
                  </p>
                </div>
              </div>
            )}
            
            <div className="flex items-start space-x-3 p-3 bg-green-50 border border-green-200 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <p className="font-medium text-green-600">System backup completed</p>
                <p className="text-sm text-gray-600">Daily backup successful at 2:00 AM</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Sales Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Sales Overview (Last 7 Days)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <Line data={salesChartData} options={chartOptions} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
