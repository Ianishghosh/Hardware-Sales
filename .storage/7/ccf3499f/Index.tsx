import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Cpu, 
  Zap, 
  Shield, 
  Clock, 
  Phone, 
  Mail, 
  MapPin,
  ArrowRight,
  CheckCircle,
  Wrench,
  Package
} from 'lucide-react';
import Navbar from '@/components/Navbar';

export default function HomePage() {
  const features = [
    {
      icon: <Package className="h-8 w-8 text-blue-600" />,
      title: 'Complete Project Solutions',
      description: 'Tell us your project requirements and we\'ll source all components for you'
    },
    {
      icon: <Cpu className="h-8 w-8 text-green-600" />,
      title: 'Individual Components',
      description: 'Need specific components? Browse and order exactly what you need'
    },
    {
      icon: <Clock className="h-8 w-8 text-purple-600" />,
      title: 'Fast Delivery',
      description: 'Quick delivery within college campus - no waiting for weeks'
    },
    {
      icon: <Shield className="h-8 w-8 text-orange-600" />,
      title: 'Quality Assured',
      description: 'All components are genuine and tested before delivery'
    }
  ];

  const services = [
    'Arduino & Raspberry Pi Projects',
    'IoT Development Kits',
    'Sensors & Modules',
    'Electronic Components',
    'PCB & Breadboards',
    'Motors & Actuators',
    'Display Modules',
    'Power Supplies'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-200">
            🚀 Hardware Components for Students
          </Badge>
          
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent mb-6">
            TechComponents
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Your one-stop solution for all hardware components and project needs. 
            From individual components to complete project setups - we deliver it all within college!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/project-order">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3">
                <Wrench className="mr-2 h-5 w-5" />
                Order Full Project
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            
            <Link to="/components-order">
              <Button size="lg" variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3">
                <Package className="mr-2 h-5 w-5" />
                Browse Components
              </Button>
            </Link>
          </div>
          
          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-gray-600">
            <div className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-green-600" />
              <span className="font-semibold">8240490544</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-red-600" />
              <span>Campus Delivery Available</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
            Why Choose TechComponents?
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow border-0 shadow-md">
                <CardHeader>
                  <div className="flex justify-center mb-4">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
            What We Provide
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((service, index) => (
              <div key={index} className="flex items-center gap-2 bg-white p-4 rounded-lg shadow-sm border">
                <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                <span className="text-gray-700">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Get in touch with us today and let's make your hardware project a reality!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
              <Phone className="mr-2 h-5 w-5" />
              Call Now: 8240490544
            </Button>
            
            <Link to="/project-order">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                Start Your Order
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}