export interface ProjectOrder {
  id: string;
  type: 'project';
  projectTitle: string;
  projectDescription: string;
  timeline: string;
  budget: string;
  studentName: string;
  email: string;
  phone: string;
  college: string;
  status: 'pending' | 'contacted' | 'quoted' | 'confirmed' | 'delivered';
  createdAt: string;
  notes?: string;
}

export interface ComponentOrder {
  id: string;
  type: 'components';
  components: Array<{
    name: string;
    quantity: number;
    specifications?: string;
  }>;
  studentName: string;
  email: string;
  phone: string;
  college: string;
  urgency: 'normal' | 'urgent';
  status: 'pending' | 'contacted' | 'quoted' | 'confirmed' | 'delivered';
  createdAt: string;
  totalEstimate?: string;
  notes?: string;
}

export type Order = ProjectOrder | ComponentOrder;

class OrderStore {
  private storageKey = 'techcomponents_orders';

  getOrders(): Order[] {
    const stored = localStorage.getItem(this.storageKey);
    return stored ? JSON.parse(stored) : [];
  }

  addOrder(order: Omit<Order, 'id' | 'createdAt' | 'status'>): string {
    const orders = this.getOrders();
    const newOrder: Order = {
      ...order,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      status: 'pending',
    } as Order;
    
    orders.push(newOrder);
    localStorage.setItem(this.storageKey, JSON.stringify(orders));
    return newOrder.id;
  }

  updateOrderStatus(id: string, status: Order['status'], notes?: string): void {
    const orders = this.getOrders();
    const orderIndex = orders.findIndex(order => order.id === id);
    
    if (orderIndex !== -1) {
      orders[orderIndex].status = status;
      if (notes) {
        orders[orderIndex].notes = notes;
      }
      localStorage.setItem(this.storageKey, JSON.stringify(orders));
    }
  }

  getOrderById(id: string): Order | undefined {
    return this.getOrders().find(order => order.id === id);
  }

  getOrdersByPhone(phone: string): Order[] {
    return this.getOrders().filter(order => order.phone === phone);
  }
}

export const orderStore = new OrderStore();