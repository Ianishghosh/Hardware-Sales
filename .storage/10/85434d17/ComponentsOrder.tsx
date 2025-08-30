import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { Package, Plus, Trash2, User, Phone, Clock } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { orderStore, ComponentOrder } from '@/lib/orderStore';

interface Component {
  name: string;
  quantity: number;
  specifications: string;
}

export default function ComponentsOrderPage() {
  const navigate = useNavigate();
  const [components, setComponents] = useState<Component[]>([
    { name: '', quantity: 1, specifications: '' }
  ]);
  
  const [studentInfo, setStudentInfo] = useState({
    studentName: '',
    email: '',
    phone: '',
    college: '',
    urgency: 'normal' as 'normal' | 'urgent'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const addComponent = () => {
    setComponents([...components, { name: '', quantity: 1, specifications: '' }]);
  };

  const removeComponent = (index: number) => {
    if (components.length > 1) {
      setComponents(components.filter((_, i) => i !== index));
    }
  };

  const updateComponent = (index: number, field: keyof Component, value: string | number) => {
    const updated = components.map((comp, i) => 
      i === index ? { ...comp, [field]: value } : comp
    );
    setComponents(updated);
  };

  const updateStudentInfo = (field: string, value: string) => {
    setStudentInfo(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    const validComponents = components.filter(comp => comp.name.trim());
    if (validComponents.length === 0) {
      toast.error('Please add at least one component');
      return;
    }

    if (!studentInfo.studentName || !studentInfo.phone) {
      toast.error('Please fill in your name and phone number');
      return;
    }

    setIsSubmitting(true);

    try {
      const orderId = orderStore.addOrder({
        type: 'components',
        components: validComponents,
        ...studentInfo
      } as Omit<ComponentOrder, 'id' | 'createdAt' | 'status'>);

      toast.success('Components order submitted successfully!');
      toast.info('We will contact you within 24 hours with availability and pricing');
      
      // Reset form
      setComponents([{ name: '', quantity: 1, specifications: '' }]);
      setStudentInfo({
        studentName: '',
        email: '',
        phone: '',
        college: '',
        urgency: 'normal'
      });

      // Navigate to orders page
      setTimeout(() => {
        navigate('/orders');
      }, 2000);

    } catch (error) {
      toast.error('Failed to submit order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const popularComponents = [
    'Arduino Uno R3',
    'Raspberry Pi 4',
    'ESP32 Development Board',
    'Ultrasonic Sensor HC-SR04',
    'Servo Motor SG90',
    'LED Strip WS2812B',
    'Breadboard 830 points',
    'Jumper Wires',
    'Resistor Kit',
    'Capacitor Kit',
    'LCD Display 16x2',
    'PIR Motion Sensor'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <Navbar />
      
      <div className="py-8 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <Badge className="mb-4 bg-green-100 text-green-800">
              <Package className="mr-1 h-4 w-4" />
              Individual Components
            </Badge>
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              Order Specific Components
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Need specific electronic components? Tell us exactly what you need and we'll source them for you.
            </p>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Popular Components Sidebar */}
            <div className="lg:col-span-1">
              <Card className="shadow-lg border-0 sticky top-24">
                <CardHeader>
                  <CardTitle className="text-lg">Popular Components</CardTitle>
                  <CardDescription>Click to add to your order</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {popularComponents.map((component, index) => (
                      <Button
                        key={index}
                        variant="ghost"
                        size="sm"
                        className="w-full justify-start text-left h-auto p-2"
                        onClick={() => {
                          const emptyIndex = components.findIndex(comp => !comp.name);
                          if (emptyIndex !== -1) {
                            updateComponent(emptyIndex, 'name', component);
                          } else {
                            setComponents([...components, { name: component, quantity: 1, specifications: '' }]);
                          }
                        }}
                      >
                        <Plus className="mr-2 h-3 w-3" />
                        <span className="text-xs">{component}</span>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Main Form */}
            <div className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Components List */}
                <Card className="shadow-lg border-0">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Package className="h-5 w-5 text-green-600" />
                      Components List
                    </CardTitle>
                    <CardDescription>
                      Add all the components you need for your project
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {components.map((component, index) => (
                      <div key={index} className="border rounded-lg p-4 bg-gray-50">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-medium">Component {index + 1}</h4>
                          {components.length > 1 && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => removeComponent(index)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                        
                        <div className="grid md:grid-cols-3 gap-4">
                          <div className="md:col-span-2">
                            <Label className="text-sm font-medium">Component Name *</Label>
                            <Input
                              placeholder="e.g., Arduino Uno R3"
                              value={component.name}
                              onChange={(e) => updateComponent(index, 'name', e.target.value)}
                              required
                            />
                          </div>
                          
                          <div>
                            <Label className="text-sm font-medium">Quantity</Label>
                            <Input
                              type="number"
                              min="1"
                              value={component.quantity}
                              onChange={(e) => updateComponent(index, 'quantity', parseInt(e.target.value) || 1)}
                            />
                          </div>
                        </div>
                        
                        <div className="mt-3">
                          <Label className="text-sm font-medium">Specifications (Optional)</Label>
                          <Textarea
                            placeholder="Any specific requirements, model numbers, or additional details..."
                            rows={2}
                            value={component.specifications}
                            onChange={(e) => updateComponent(index, 'specifications', e.target.value)}
                          />
                        </div>
                      </div>
                    ))}
                    
                    <Button
                      type="button"
                      variant="outline"
                      onClick={addComponent}
                      className="w-full border-dashed border-2 border-green-300 text-green-600 hover:bg-green-50"
                    >
                      <Plus className="mr-2 h-4 w-4" />
                      Add Another Component
                    </Button>
                  </CardContent>
                </Card>

                {/* Student Information */}
                <Card className="shadow-lg border-0">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="h-5 w-5 text-blue-600" />
                      Your Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="studentName" className="text-sm font-medium">
                          Full Name *
                        </Label>
                        <Input
                          id="studentName"
                          placeholder="Your full name"
                          value={studentInfo.studentName}
                          onChange={(e) => updateStudentInfo('studentName', e.target.value)}
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="phone" className="text-sm font-medium">
                          Phone Number *
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="Your phone number"
                          value={studentInfo.phone}
                          onChange={(e) => updateStudentInfo('phone', e.target.value)}
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="email" className="text-sm font-medium">
                          Email Address
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your.email@example.com"
                          value={studentInfo.email}
                          onChange={(e) => updateStudentInfo('email', e.target.value)}
                        />
                      </div>

                      <div>
                        <Label htmlFor="college" className="text-sm font-medium">
                          College/Department
                        </Label>
                        <Input
                          id="college"
                          placeholder="Your college or department"
                          value={studentInfo.college}
                          onChange={(e) => updateStudentInfo('college', e.target.value)}
                        />
                      </div>

                      <div className="md:col-span-2">
                        <Label className="text-sm font-medium">Urgency</Label>
                        <Select 
                          value={studentInfo.urgency} 
                          onValueChange={(value: 'normal' | 'urgent') => updateStudentInfo('urgency', value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="normal">
                              <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4" />
                                Normal (3-5 days)
                              </div>
                            </SelectItem>
                            <SelectItem value="urgent">
                              <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-red-500" />
                                Urgent (1-2 days) - May have additional charges
                              </div>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Submit */}
                <Card className="shadow-lg border-0 bg-gradient-to-r from-green-50 to-blue-50">
                  <CardContent className="pt-6">
                    <div className="text-center mb-4">
                      <h3 className="font-semibold text-lg mb-2">Ready to Submit Your Order?</h3>
                      <p className="text-sm text-gray-600">
                        We'll contact you within 24 hours with availability and pricing for all components
                      </p>
                    </div>
                    
                    <Button 
                      type="submit" 
                      className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                      disabled={isSubmitting}
                      size="lg"
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit Components Order'}
                    </Button>
                    
                    <div className="mt-4 text-center">
                      <p className="text-xs text-gray-500">
                        Need help? Call us at <span className="font-semibold">8240490544</span>
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}