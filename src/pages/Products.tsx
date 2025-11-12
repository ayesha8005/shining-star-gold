import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import dieselProduct from "@/assets/diesel-product.jpg";
import refineryBackground from "@/assets/refinery-sunset.jpg";
import workplaceTrucks from "@/assets/workplace-trucks.jpg";

const Products = () => {
  const productsSection = useScrollAnimation(0.2);
  const infoSection = useScrollAnimation(0.2);
  const infrastructureSection = useScrollAnimation(0.2);

  const productFeatures = [
    "Meets international quality standards",
    "Consistent specifications",
    "Reliable supply chain",
    "Competitive pricing",
    "Complete documentation",
    "24/7 customer support"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Header Section */}
      <section className="relative h-[50vh] flex items-center justify-center mt-20 bg-secondary">
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gradient-gold animate-fade-in-up">
            Our Products
          </h1>
          <p className="text-xl text-foreground/90 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Quality & Reliability Guaranteed
          </p>
        </div>
      </section>

      {/* Product Cards */}
      <section className="py-20 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <div 
            ref={productsSection.ref}
            className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto"
          >
            {/* EN590 Diesel */}
            <Card className={`bg-card border-2 border-gold/20 overflow-hidden hover:border-gold transition-all duration-700 hover:shadow-2xl hover:shadow-gold/20 hover:scale-105 group ${
              productsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: productsSection.isVisible ? '200ms' : '0ms' }}>
              <div className="relative h-80 overflow-hidden">
                <img 
                  src={dieselProduct} 
                  alt="EN590 Diesel" 
                  className="w-full h-full object-cover group-hover:scale-125 group-hover:rotate-2 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="text-3xl font-bold text-gold mb-3">EN590 Diesel</h3>
                  <p className="text-foreground/90 text-lg mb-4">
                    Premium ultra-low sulfur diesel meeting European EN590 standards, ideal for modern diesel engines
                  </p>
                </div>
              </div>
              <div className="p-8 space-y-4">
                <h4 className="text-xl font-bold text-gold mb-4">Specifications</h4>
                <ul className="space-y-2 text-foreground/80">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="text-gold mt-1 flex-shrink-0" size={18} />
                    <span>Sulfur content: Max 10 ppm</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="text-gold mt-1 flex-shrink-0" size={18} />
                    <span>Cetane number: Min 51</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="text-gold mt-1 flex-shrink-0" size={18} />
                    <span>Density at 15°C: 820-845 kg/m³</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="text-gold mt-1 flex-shrink-0" size={18} />
                    <span>Flash point: Min 55°C</span>
                  </li>
                </ul>
                <Link to="/contact">
                  <Button className="w-full mt-6 bg-gradient-to-r from-gold-dark to-gold-light hover:opacity-90 text-black font-bold">
                    Request a Quote
                  </Button>
                </Link>
              </div>
            </Card>

            {/* D2 Diesel */}
            <Card className={`bg-card border-2 border-gold/20 overflow-hidden hover:border-gold transition-all duration-700 hover:shadow-2xl hover:shadow-gold/20 hover:scale-105 group ${
              productsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: productsSection.isVisible ? '400ms' : '0ms' }}>
              <div className="relative h-80 overflow-hidden">
                <img 
                  src={dieselProduct} 
                  alt="D2 Diesel" 
                  className="w-full h-full object-cover group-hover:scale-125 group-hover:rotate-2 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="text-3xl font-bold text-gold mb-3">D2 Diesel</h3>
                  <p className="text-foreground/90 text-lg mb-4">
                    High-grade diesel fuel suitable for industrial and commercial applications with excellent performance
                  </p>
                </div>
              </div>
              <div className="p-8 space-y-4">
                <h4 className="text-xl font-bold text-gold mb-4">Specifications</h4>
                <ul className="space-y-2 text-foreground/80">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="text-gold mt-1 flex-shrink-0" size={18} />
                    <span>High calorific value</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="text-gold mt-1 flex-shrink-0" size={18} />
                    <span>Excellent cold flow properties</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="text-gold mt-1 flex-shrink-0" size={18} />
                    <span>Optimal combustion efficiency</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="text-gold mt-1 flex-shrink-0" size={18} />
                    <span>Low residue formation</span>
                  </li>
                </ul>
                <Link to="/contact">
                  <Button className="w-full mt-6 bg-gradient-to-r from-gold-dark to-gold-light hover:opacity-90 text-black font-bold">
                    Request a Quote
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Product Info Section */}
      <section className="py-20 bg-secondary overflow-hidden">
        <div className="container mx-auto px-4">
          <Card 
            ref={infoSection.ref}
            className={`max-w-4xl mx-auto bg-card border-gold/20 p-10 transition-all duration-1000 ${
              infoSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            <h2 className="text-3xl font-bold text-gradient-gold mb-8 text-center">Why Choose Our Products?</h2>
            <p className="text-lg text-foreground/90 leading-relaxed text-center mb-10">
              Our services are based on competitiveness in quality, cost-effectiveness, and timely delivery complying with all safety and quality measures set by authorities.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {productFeatures.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3 p-4 bg-background rounded-lg">
                  <CheckCircle2 className="text-gold flex-shrink-0" size={24} />
                  <span className="text-foreground/90">{feature}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* Workplace Section with Carousel Effect */}
      <section className="py-20 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <h2 
            ref={infrastructureSection.ref}
            className={`text-4xl font-bold text-center text-gradient-gold mb-16 transition-all duration-1000 ${
              infrastructureSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Our Infrastructure
          </h2>
          <div className={`grid md:grid-cols-3 gap-6 max-w-6xl mx-auto transition-all duration-1000 ${
            infrastructureSection.isVisible ? 'opacity-100' : 'opacity-0'
          }`}>
            <Card className={`overflow-hidden border-gold/20 hover:border-gold transition-all duration-700 hover:scale-105 group cursor-pointer ${
              infrastructureSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: infrastructureSection.isVisible ? '200ms' : '0ms' }}>
              <div className="relative h-72 overflow-hidden">
                <img 
                  src={workplaceTrucks} 
                  alt="Storage Facilities" 
                  className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-gold">Modern Fleet</h3>
                  <p className="text-foreground/80 text-sm mt-2">State-of-the-art delivery vehicles</p>
                </div>
              </div>
            </Card>

            <Card className={`overflow-hidden border-gold/20 hover:border-gold transition-all duration-700 hover:scale-105 group cursor-pointer ${
              infrastructureSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: infrastructureSection.isVisible ? '400ms' : '0ms' }}>
              <div className="relative h-72 overflow-hidden">
                <img 
                  src={refineryBackground} 
                  alt="Refinery" 
                  className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-gold">Storage Facilities</h3>
                  <p className="text-foreground/80 text-sm mt-2">Advanced storage infrastructure</p>
                </div>
              </div>
            </Card>

            <Card className={`overflow-hidden border-gold/20 hover:border-gold transition-all duration-700 hover:scale-105 group cursor-pointer ${
              infrastructureSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: infrastructureSection.isVisible ? '600ms' : '0ms' }}>
              <div className="relative h-72 overflow-hidden">
                <img 
                  src={dieselProduct} 
                  alt="Quality Control" 
                  className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-gold">Quality Control</h3>
                  <p className="text-foreground/80 text-sm mt-2">Rigorous testing procedures</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Products;
