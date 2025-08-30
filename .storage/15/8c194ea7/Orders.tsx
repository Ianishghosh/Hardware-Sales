import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { 
  Package, 
  Wrench, 
  Clock, 
  CheckCircle, 
  Phone, 
  Mail,
  Search,
  Calendar,
  User,
  Building
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import { orderStore, Order, ProjectOrder, ComponentOrder } from '@/lib/orderStore';

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [searchPhone, setSearchPhone] = useState('');
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);

  useEffect(() => {
    const allOrders = orderStore.getOrders();
    setOrders(allOrders);
    setFilteredOrders(allOrders);
  }, []);

  const handleSearch = () => {
    if (!searchPhone.trim()) {
      setFilteredOrders(orders);
      return;
    }
    
    const filtered = orderStore.getOrdersByPhone(searchPhone.trim());
    setFilteredOrders(filtered);
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'contacted': return 'bg-blue-100 text-blue-800';
      case 'quoted': return 'bg-purple-100 text-purple-800';
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'delivered': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'contacted': return <Phone className="h-4 w-4" />;
      case 'quoted': return <Mail className="h-4 w-4" />;
      case 'confirmed': return <CheckCircle className="h-4 w-4" />;
      case 'delivered': return <CheckCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const isProjectOrder = (order: Order): order is ProjectOrder => {
    return order.type === 'project';
  };

  const isComponentOrder = (order: Order): order is ComponentOrder => {
    return order.type === 'components';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      <Navbar />
      
      <div className="py-8 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              Order Tracking
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Track your orders and view their current status. Enter your phone number to see your specific orders.
            </p>
          </div>

          {/* Search Section */}
          <Card className="shadow-lg border-0 mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5 text-blue-600" />
                Find Your Orders
              </CardTitle>
              <CardDescription>
                Enter your phone number to view your order history
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <div className="flex-1">
                  <Label htmlFor="phone-search" className="text-sm font-medium">
                    Phone Number
                  </Label>
                  <Input
                    id="phone-search"
                    type="tel"
                    placeholder="Enter your phone number"
                    value={searchPhone}
                    onChange={(e) => setSearchPhone(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  />
                </div>
                <div className="flex items-end">
                  <Button onClick={handleSearch} className="bg-blue-600 hover:bg-blue-700">
                    <Search className="mr-2 h-4 w-4" />
                    Search Orders
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Orders List */}
          <div className="space-y-6">
            {filteredOrders.length === 0 ? (
              <Card className="shadow-lg border-0">
                <CardContent className="text-center py-12">
                  <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">
                    {searchPhone ? 'No Orders Found' : 'No Orders Yet'}
                  </h3>
                  <p className="text-gray-500 mb-6">
                    {searchPhone 
                      ? 'No orders found for this phone number. Please check the number and try again.'
                      : 'Start by placing your first order for components or complete projects.'
                    }
                  </p>
                  <div className="flex gap-4 justify-center">
                    <Button asChild className="bg-blue-600 hover:bg-blue-700">
                      <a href="/project-order">
                        <Wrench className="mr-2 h-4 w-4" />
                        Order Project
                      </a>
                    </Button>
                    <Button asChild variant="outline">
                      <a href="/components-order">
                        <Package className="mr-2 h-4 w-4" />
                        Order Components
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-800">
                    {searchPhone ? `Orders for ${searchPhone}` : 'All Orders'} 
                    <span className="text-lg font-normal text-gray-500 ml-2">
                      ({filteredOrders.length} {filteredOrders.length === 1 ? 'order' : 'orders'})
                    </span>
                  </h2>
                  {searchPhone && (
                    <Button 
                      variant="outline" 
                      onClick={() => {
                        setSearchPhone('');
                        setFilteredOrders(orders);
                      }}
                    >
                      Show All Orders
                    </Button>
                  )}
                </div>

                {filteredOrders.map((order) => (
                  <Card key={order.id} className="shadow-lg border-0 hover:shadow-xl transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          {order.type === 'project' ? (
                            <div className="bg-blue-100 p-2 rounded-lg">
                              <Wrench className="h-6 w-6 text-blue-600" />
                            </div>
                          ) : (
                            <div className="bg-green-100 p-2 rounded-lg">
                              <Package className="h-6 w-6 text-green-600" />
                            </div>
                          )}
                          <div>
                            <CardTitle className="text-lg">
                              {isProjectOrder(order) 
                                ? order.projectTitle || 'Project Order'
                                : 'Components Order'
                              }
                            </CardTitle>
                            <CardDescription className="flex items-center gap-4 mt-1">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                {formatDate(order.createdAt)}
                              </span>
                              <span className="flex items-center gap-1">
                                <User className="h-4 w-4" />
                                {order.studentName}
                              </span>
                            </CardDescription>
                          </div>
                        </div>
                        
                        <Badge className={`${getStatusColor(order.status)} flex items-center gap-1`}>
                          {getStatusIcon(order.status)}
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </Badge>
                      </div>
                    </CardHeader>
                    
                    <CardContent>
                      <div className="grid md:grid-cols-2 gap-6">
                        {/* Order Details */}
                        <div>
                          <h4 className="font-semibold mb-3">Order Details</h4>
                          {isProjectOrder(order) ? (
                            <div className="space-y-2 text-sm">
                              <p><span className="font-medium">Project:</span> {order.projectTitle}</p>
                              <p><span className="font-medium">Timeline:</span> {order.timeline || 'Not specified'}</p>
                              <p><span className="font-medium">Budget:</span> {order.budget || 'To be discussed'}</p>
                              <p className="text-gray-600 mt-2">
                                {order.projectDescription?.substring(0, 150)}
                                {order.projectDescription && order.projectDescription.length > 150 ? '...' : ''}
                              </p>
                            </div>
                          ) : isComponentOrder(order) ? (
                            <div className="space-y-2 text-sm">
                              <p><span className="font-medium">Components:</span></p>
                              <ul className="list-disc list-inside space-y-1 text-gray-600">
                                {order.components?.slice(0, 3).map((comp, idx) => (
                                  <li key={idx}>
                                    {comp.name} (Qty: {comp.quantity})
                                  </li>
                                ))}
                                {order.components && order.components.length > 3 && (
                                  <li className="text-blue-600">
                                    +{order.components.length - 3} more components
                                  </li>
                                )}
                              </ul>
                              <p><span className="font-medium">Urgency:</span> {order.urgency}</p>
                            </div>
                          ) : null}
                        </div>

                        {/* Contact Info */}
                        <div>
                          <h4 className="font-semibold mb-3">Contact Information</h4>
                          <div className="space-y-2 text-sm">
                            <p className="flex items-center gap-2">
                              <Phone className="h-4 w-4 text-green-600" />
                              {order.phone}
                            </p>
                            {order.email && (
                              <p className="flex items-center gap-2">
                                <Mail className="h-4 w-4 text-blue-600" />
                                {order.email}
                              </p>
                            )}
                            {order.college && (
                              <p className="flex items-center gap-2">
                                <Building className="h-4 w-4 text-purple-600" />
                                {order.college}
                              </p>
                            )}
                          </div>
                          
                          {order.notes && (
                            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                              <h5 className="font-medium text-blue-800 mb-1">Notes:</h5>
                              <p className="text-sm text-blue-700">{order.notes}</p>
                            </div>
                          )}
                        </div>
                      </div>

                      <Separator className="my-4" />
                      
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-500">
                          Order ID: {order.id}
                        </div>
                        <Button size="sm" className="bg-green-600 hover:bg-green-700">
                          <Phone className="mr-2 h-4 w-4" />
                          Call 8240490544
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </>
            )}
          </div>

          {/* Contact Section */}
          <Card className="shadow-lg border-0 mt-8 bg-gradient-to-r from-blue-50 to-green-50">
            <CardContent className="text-center py-8">
              <h3 className="text-xl font-bold mb-4">Need Help with Your Order?</h3>
              <p className="text-gray-600 mb-6">
                Have questions about your order status or need to make changes? We're here to help!
              </p>
              <Button className="bg-green-600 hover:bg-green-700" size="lg">
                <Phone className="mr-2 h-5 w-5" />
                Contact Us: 8240490544
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}