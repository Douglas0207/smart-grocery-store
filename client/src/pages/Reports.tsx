import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { 
  BarChart3, 
  Search, 
  Download, 
  FileText, 
  Calendar 
} from 'lucide-react';
import { categories } from '@/lib/mockData';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import Header from '@/components/Header';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function Reports() {
  const [reportType, setReportType] = useState('sales');
  const [dateRange, setDateRange] = useState('week');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const { data: salesReport } = useQuery({
    queryKey: ['/api/reports', dateRange],
  });

  const topSellingData = {
    labels: ['Rice', 'Milk', 'Bread', 'Eggs', 'Oil'],
    datasets: [
      {
        label: 'Units Sold',
        data: [120, 95, 80, 75, 60],
        backgroundColor: 'hsl(210, 79%, 46%)',
      },
    ],
  };

  const profitCategoryData = {
    labels: ['Groceries', 'Dairy', 'Beverages', 'Snacks'],
    datasets: [
      {
        data: [35, 25, 20, 20],
        backgroundColor: [
          'hsl(210, 79%, 46%)',
          'hsl(142, 76%, 36%)',
          'hsl(37, 91%, 55%)',
          'hsl(356, 75%, 53%)',
        ],
      },
    ],
  };

  const salesTrendData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Sales (₹)',
        data: [65000, 59000, 80000, 81000, 76000, 85000, 90000, 87000, 93000, 89000, 95000, 98000],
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
  };

  const lineChartOptions = {
    ...chartOptions,
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  const handleExportPDF = () => {
    // Mock PDF export
    alert('PDF export feature would be implemented here');
  };

  const handleExportExcel = () => {
    // Mock Excel export
    alert('Excel export feature would be implemented here');
  };

  return (
    <>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
        <p className="text-gray-600">Comprehensive insights into your business performance</p>
      </div>
      
      <div className="space-y-6">
        {/* Report Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Report Type</label>
                <Select value={reportType} onValueChange={setReportType}>
                  <SelectTrigger data-testid="select-report-type">
                    <SelectValue placeholder="Select report type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sales">Sales Report</SelectItem>
                    <SelectItem value="inventory">Inventory Report</SelectItem>
                    <SelectItem value="profit">Profit Analysis</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
                <Select value={dateRange} onValueChange={setDateRange}>
                  <SelectTrigger data-testid="select-date-range">
                    <SelectValue placeholder="Select date range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="week">This Week</SelectItem>
                    <SelectItem value="month">This Month</SelectItem>
                    <SelectItem value="custom">Custom Range</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger data-testid="select-category-reports">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Actions</label>
                <div className="flex space-x-2">
                  <Button className="flex-1" data-testid="button-generate-report">
                    <Search className="h-4 w-4 mr-2" />
                    Generate
                  </Button>
                  <Button variant="outline" data-testid="button-download-report">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Top Selling Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <Bar data={topSellingData} options={chartOptions} />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Profit by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <Doughnut data={profitCategoryData} options={chartOptions} />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Sales Trend (Monthly)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <Line data={salesTrendData} options={lineChartOptions} />
            </div>
          </CardContent>
        </Card>

        {/* Report Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Detailed Sales Report</CardTitle>
              <div className="flex space-x-2">
                <Button 
                  variant="outline" 
                  className="bg-green-600 text-white hover:bg-green-700"
                  onClick={handleExportExcel}
                  data-testid="button-export-excel"
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Export Excel
                </Button>
                <Button 
                  variant="outline" 
                  className="bg-red-600 text-white hover:bg-red-700"
                  onClick={handleExportPDF}
                  data-testid="button-export-pdf"
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Export PDF
                </Button>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Product</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Profit</TableHead>
                    <TableHead>Payment</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow data-testid="sales-row-1">
                    <TableCell>Nov 20, 2024</TableCell>
                    <TableCell>Basmati Rice 1kg</TableCell>
                    <TableCell>2</TableCell>
                    <TableCell>₹170.00</TableCell>
                    <TableCell className="text-green-600">₹34.00</TableCell>
                    <TableCell>
                      <Badge className="payment-cash">Cash</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow data-testid="sales-row-2">
                    <TableCell>Nov 20, 2024</TableCell>
                    <TableCell>Milk 500ml</TableCell>
                    <TableCell>1</TableCell>
                    <TableCell>₹25.00</TableCell>
                    <TableCell className="text-green-600">₹5.00</TableCell>
                    <TableCell>
                      <Badge className="payment-card">Card</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow data-testid="sales-row-3">
                    <TableCell>Nov 19, 2024</TableCell>
                    <TableCell>Bread Loaf</TableCell>
                    <TableCell>3</TableCell>
                    <TableCell>₹90.00</TableCell>
                    <TableCell className="text-green-600">₹24.00</TableCell>
                    <TableCell>
                      <Badge className="payment-upi">UPI</Badge>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
