import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Wrench, Clock, DollarSign, User, Phone, Mail, Building } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { orderStore, ProjectOrder } from '@/lib/orderStore';

export default function ProjectOrderPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    projectTitle: '',
    projectDescription: '',
    timeline: '',
    budget: '',
    studentName: '',
    email: '',
    phone: '',
    college: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.projectTitle || !formData.projectDescription || !formData.studentName || !formData.phone) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);

    try {
      const orderId = orderStore.addOrder({
        type: 'project',
        ...formData
      } as Omit<ProjectOrder, 'id' | 'createdAt' | 'status'>);

      toast.success('Project order submitted successfully!');
      toast.info('We will contact you within 24 hours for quotation');
      
      // Reset form
      setFormData({
        projectTitle: '',
        projectDescription: '',
        timeline: '',
        budget: '',
        studentName: '',
        email: '',
        phone: '',
        college: ''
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <Navbar />
      
      <div className="py-8 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <Badge className="mb-4 bg-blue-100 text-blue-800">
              <Wrench className="mr-1 h-4 w-4" />
              Complete Project Solutions
            </Badge>
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              Order Complete Project Components
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Tell us about your project and we'll source all the components you need. 
              From Arduino projects to IoT solutions - we've got you covered!
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Wrench className="h-5 w-5 text-blue-600" />
                    Project Details
                  </CardTitle>
                  <CardDescription>
                    Provide detailed information about your project requirements
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Project Information */}
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="projectTitle" className="text-sm font-medium">
                          Project Title *
                        </Label>
                        <Input
                          id="projectTitle"
                          placeholder="e.g., IoT Home Automation System"
                          value={formData.projectTitle}
                          onChange={(e) => handleInputChange('projectTitle', e.target.value)}
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="projectDescription" className="text-sm font-medium">
                          Project Description *
                        </Label>
                        <Textarea
                          id="projectDescription"
                          placeholder="Describe your project in detail - what it should do, required features, any specific components you have in mind..."
                          rows={6}
                          value={formData.projectDescription}
                          onChange={(e) => handleInputChange('projectDescription', e.target.value)}
                          required
                        />
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="timeline" className="text-sm font-medium">
                            Timeline
                          </Label>
                          <Select onValueChange={(value) => handleInputChange('timeline', value)}>
                            <SelectTrigger>
                              <SelectValue placeholder="When do you need it?" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="asap">ASAP (1-2 days)</SelectItem>
                              <SelectItem value="week">Within a week</SelectItem>
                              <SelectItem value="2weeks">Within 2 weeks</SelectItem>
                              <SelectItem value="month">Within a month</SelectItem>
                              <SelectItem value="flexible">Flexible</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label htmlFor="budget" className="text-sm font-medium">
                            Budget Range
                          </Label>
                          <Select onValueChange={(value) => handleInputChange('budget', value)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Your budget range" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="under-1000">Under ₹1,000</SelectItem>
                              <SelectItem value="1000-3000">₹1,000 - ₹3,000</SelectItem>
                              <SelectItem value="3000-5000">₹3,000 - ₹5,000</SelectItem>
                              <SelectItem value="5000-10000">₹5,000 - ₹10,000</SelectItem>
                              <SelectItem value="above-10000">Above ₹10,000</SelectItem>
                              <SelectItem value="discuss">Let's discuss</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Student Information */}
                    <div className="border-t pt-6">
                      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <User className="h-5 w-5 text-blue-600" />
                        Your Information
                      </h3>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="studentName" className="text-sm font-medium">
                            Full Name *
                          </Label>
                          <Input
                            id="studentName"
                            placeholder="Your full name"
                            value={formData.studentName}
                            onChange={(e) => handleInputChange('studentName', e.target.value)}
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
                            value={formData.phone}
                            onChange={(e) => handleInputChange('phone', e.target.value)}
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
                            value={formData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                          />
                        </div>

                        <div>
                          <Label htmlFor="college" className="text-sm font-medium">
                            College/Department
                          </Label>
                          <Input
                            id="college"
                            placeholder="Your college or department"
                            value={formData.college}
                            onChange={(e) => handleInputChange('college', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit Project Order'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Process */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="text-lg">How It Works</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="bg-blue-100 text-blue-600 rounded-full p-2 text-sm font-bold">1</div>
                    <div>
                      <h4 className="font-semibold">Submit Details</h4>
                      <p className="text-sm text-gray-600">Tell us about your project requirements</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="bg-blue-100 text-blue-600 rounded-full p-2 text-sm font-bold">2</div>
                    <div>
                      <h4 className="font-semibold">Get Quote</h4>
                      <p className="text-sm text-gray-600">We'll contact you with component list and pricing</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="bg-blue-100 text-blue-600 rounded-full p-2 text-sm font-bold">3</div>
                    <div>
                      <h4 className="font-semibold">Fast Delivery</h4>
                      <p className="text-sm text-gray-600">Components delivered to your college</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Contact */}
              <Card className="shadow-lg border-0 bg-gradient-to-br from-green-50 to-blue-50">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Phone className="h-5 w-5 text-green-600" />
                    Need Help?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    Have questions about your project? Call us directly!
                  </p>
                  <Button className="w-full bg-green-600 hover:bg-green-700">
                    <Phone className="mr-2 h-4 w-4" />
                    Call 8240490544
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}