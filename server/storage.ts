import { type User, type InsertUser, type Product, type InsertProduct, type Sale, type InsertSale, type SaleItem, type InsertSaleItem } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, user: Partial<InsertUser>): Promise<User | undefined>;
  deleteUser(id: string): Promise<boolean>;
  getAllUsers(): Promise<User[]>;

  // Product methods
  getProduct(id: string): Promise<Product | undefined>;
  getProductBySku(sku: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
  getAllProducts(): Promise<Product[]>;
  searchProducts(query: string): Promise<Product[]>;
  getLowStockProducts(): Promise<Product[]>;
  getExpiringProducts(days: number): Promise<Product[]>;

  // Sale methods
  getSale(id: string): Promise<Sale | undefined>;
  createSale(sale: InsertSale, items: InsertSaleItem[]): Promise<Sale>;
  getAllSales(): Promise<Sale[]>;
  getSalesByDateRange(startDate: Date, endDate: Date): Promise<Sale[]>;
  getSalesReport(period: 'today' | 'week' | 'month'): Promise<any>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private products: Map<string, Product>;
  private sales: Map<string, Sale>;
  private saleItems: Map<string, SaleItem[]>;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.sales = new Map();
    this.saleItems = new Map();
    this.initializeData();
  }

  private initializeData() {
    // Initialize with default admin user
    const adminId = randomUUID();
    const admin: User = {
      id: adminId,
      username: "admin",
      email: "admin@store.com",
      password: "admin123",
      role: "admin",
      isActive: true,
      createdAt: new Date(),
    };
    this.users.set(adminId, admin);

    const managerId = randomUUID();
    const manager: User = {
      id: managerId,
      username: "manager",
      email: "manager@store.com",
      password: "manager123",
      role: "manager",
      isActive: true,
      createdAt: new Date(),
    };
    this.users.set(managerId, manager);

    const cashierId = randomUUID();
    const cashier: User = {
      id: cashierId,
      username: "cashier",
      email: "cashier@store.com",
      password: "cashier123",
      role: "cashier",
      isActive: true,
      createdAt: new Date(),
    };
    this.users.set(cashierId, cashier);

    // Initialize sample products
    const sampleProducts = [
      {
        name: "Basmati Rice 1kg",
        sku: "BR001",
        category: "Groceries",
        unit: "kg",
        price: "85.00",
        costPrice: "68.00",
        stock: 45,
        minStock: 10,
        supplier: "ABC Suppliers",
        expiryDate: new Date("2024-12-31"),
      },
      {
        name: "Milk 500ml",
        sku: "ML001",
        category: "Dairy",
        unit: "ml",
        price: "25.00",
        costPrice: "20.00",
        stock: 8,
        minStock: 15,
        supplier: "Dairy Farm",
        expiryDate: new Date("2024-11-25"),
      },
      {
        name: "Bread Loaf",
        sku: "BR002",
        category: "Bakery",
        unit: "pcs",
        price: "30.00",
        costPrice: "22.00",
        stock: 25,
        minStock: 10,
        supplier: "Local Bakery",
        expiryDate: new Date("2024-11-22"),
      },
    ];

    sampleProducts.forEach(productData => {
      const id = randomUUID();
      const product: Product = {
        id,
        ...productData,
        stock: productData.stock || 0,
        minStock: productData.minStock || 10,
        supplier: productData.supplier || null,
        expiryDate: productData.expiryDate || null,
        createdAt: new Date(),
      };
      this.products.set(id, product);
    });
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser,
      role: insertUser.role || 'cashier',
      isActive: insertUser.isActive ?? true,
      id,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async deleteUser(id: string): Promise<boolean> {
    return this.users.delete(id);
  }

  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  // Product methods
  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductBySku(sku: string): Promise<Product | undefined> {
    return Array.from(this.products.values()).find(product => product.sku === sku);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { 
      ...insertProduct,
      stock: insertProduct.stock || 0,
      minStock: insertProduct.minStock || 10,
      supplier: insertProduct.supplier || null,
      expiryDate: insertProduct.expiryDate || null,
      id,
      createdAt: new Date(),
    };
    this.products.set(id, product);
    return product;
  }

  async updateProduct(id: string, updates: Partial<InsertProduct>): Promise<Product | undefined> {
    const product = this.products.get(id);
    if (!product) return undefined;
    
    const updatedProduct = { ...product, ...updates };
    this.products.set(id, updatedProduct);
    return updatedProduct;
  }

  async deleteProduct(id: string): Promise<boolean> {
    return this.products.delete(id);
  }

  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async searchProducts(query: string): Promise<Product[]> {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.products.values()).filter(product =>
      product.name.toLowerCase().includes(lowerQuery) ||
      product.sku.toLowerCase().includes(lowerQuery) ||
      product.category.toLowerCase().includes(lowerQuery)
    );
  }

  async getLowStockProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(product => 
      product.stock <= product.minStock
    );
  }

  async getExpiringProducts(days: number): Promise<Product[]> {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + days);
    
    return Array.from(this.products.values()).filter(product => 
      product.expiryDate && product.expiryDate <= futureDate
    );
  }

  // Sale methods
  async getSale(id: string): Promise<Sale | undefined> {
    return this.sales.get(id);
  }

  async createSale(insertSale: InsertSale, items: InsertSaleItem[]): Promise<Sale> {
    const id = randomUUID();
    const sale: Sale = { 
      ...insertSale,
      status: insertSale.status || 'completed',
      customerId: insertSale.customerId || null,
      tax: insertSale.tax || '0',
      discount: insertSale.discount || '0',
      id,
      createdAt: new Date(),
    };
    this.sales.set(id, sale);
    
    // Store sale items
    this.saleItems.set(id, items.map(item => ({
      ...item,
      id: randomUUID(),
      saleId: id,
    })));

    // Update product stock
    for (const item of items) {
      const product = this.products.get(item.productId);
      if (product) {
        product.stock -= item.quantity;
        this.products.set(item.productId, product);
      }
    }

    return sale;
  }

  async getAllSales(): Promise<Sale[]> {
    return Array.from(this.sales.values());
  }

  async getSalesByDateRange(startDate: Date, endDate: Date): Promise<Sale[]> {
    return Array.from(this.sales.values()).filter(sale =>
      sale.createdAt && sale.createdAt >= startDate && sale.createdAt <= endDate
    );
  }

  async getSalesReport(period: 'today' | 'week' | 'month'): Promise<any> {
    const now = new Date();
    let startDate: Date;

    switch (period) {
      case 'today':
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        break;
      case 'week':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'month':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
    }

    const sales = await this.getSalesByDateRange(startDate, now);
    const totalSales = sales.reduce((sum, sale) => sum + parseFloat(sale.total), 0);
    const totalTransactions = sales.length;

    return {
      period,
      totalSales,
      totalTransactions,
      sales,
    };
  }
}

export const storage = new MemStorage();
