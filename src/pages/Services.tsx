import { Card } from "@/components/ui/card";
import { Droplets, Ship, Fuel, Truck } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import bunkeringService from "@/assets/bunkering-service.jpg";
import workplaceTrucks from "@/assets/workplace-trucks.jpg";

const Services = () => {
  const servicesSection = useScrollAnimation(0.2);
  const solutionsSection = useScrollAnimation(0.2);
  const marineSection = useScrollAnimation(0.2);

  const services = [
    {
      icon: Droplets,
      title: "Retail Sales",
      description: "Direct petroleum product sales to businesses and industries across UAE with flexible delivery schedules"
    },
    {
      icon: Ship,
      title: "Bunkering",
      description: "Professional marine fuel supply services for vessels at ports with efficient turnaround times"
    },
    {
      icon: Fuel,
      title: "Gas Oil Services",
      description: "High-quality gas oil supply for industrial applications with consistent quality standards"
    },
    {
      icon: Truck,
      title: "Diesel Oil Services",
      description: "Comprehensive diesel delivery solutions for commercial and industrial sectors"
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Header Section */}
      <section 
        className="relative h-[60vh] flex items-center justify-center mt-20 overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0, 0, 0, 0.7)), url(${workplaceTrucks})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gradient-gold animate-fade-in-up">
            Our Services
          </h1>
          <p className="text-xl text-foreground/90 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Reliable Petroleum Solutions Across UAE
          </p>
        </div>
      </section>

      {/* Service Cards */}
      <section className="py-20 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <div 
            ref={servicesSection.ref}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto"
          >
            {services.map((service, index) => (
              <Card 
                key={index}
                className={`bg-card border-2 border-gold/20 p-8 hover:border-gold transition-all duration-500 hover:shadow-lg hover:shadow-gold/20 hover:-translate-y-2 hover:scale-105 group cursor-pointer ${
                  servicesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ 
                  transitionDelay: servicesSection.isVisible ? `${index * 150}ms` : '0ms'
                }}
              >
                <div className="flex flex-col space-y-4">
                  <div className="p-4 bg-gold/10 rounded-full w-fit group-hover:bg-gold/20 transition-colors">
                    <service.icon className="text-gold" size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">{service.title}</h3>
                  <p className="text-muted-foreground text-lg">{service.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Section 1 */}
      <section className="py-20 bg-secondary overflow-hidden">
        <div className="container mx-auto px-4">
          <div 
            ref={solutionsSection.ref}
            className={`grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto transition-all duration-1000 ${
              solutionsSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gradient-gold">Comprehensive Fuel Solutions</h2>
              <p className="text-lg text-foreground/90 leading-relaxed">
                Our retail and wholesale petroleum services cover the complete spectrum of fuel requirements for businesses of all sizes. From small enterprises to large industrial operations, we provide tailored solutions that ensure consistent supply and competitive pricing.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                With our extensive distribution network across UAE, we guarantee timely deliveries and maintain the highest quality standards at every stage of the supply chain.
              </p>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl group">
              <img 
                src={workplaceTrucks} 
                alt="Fuel delivery trucks" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Section 2 */}
      <section className="py-20 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <div 
            ref={marineSection.ref}
            className={`grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto transition-all duration-1000 ${
              marineSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl order-2 md:order-1 group">
              <img 
                src={bunkeringService} 
                alt="Bunkering operations" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="space-y-6 order-1 md:order-2">
              <h2 className="text-4xl font-bold text-gradient-gold">Marine Fuel Services</h2>
              <p className="text-lg text-foreground/90 leading-relaxed">
                Our bunkering services provide efficient and reliable marine fuel supply to vessels at major UAE ports. We understand the critical nature of marine operations and ensure quick turnaround times without compromising on quality or safety.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                Our experienced team coordinates closely with port authorities and vessel operators to deliver seamless bunkering operations that keep your maritime activities running smoothly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Strip */}
      <section className="py-16 bg-gradient-to-r from-gold-dark via-gold to-gold-light">
        <div className="container mx-auto px-4">
          <p className="text-2xl md:text-3xl font-bold text-center text-black italic">
            "We take pride in ensuring every deal meets the satisfaction of all parties."
          </p>
        </div>
      </section>

      {/* Service Info */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-card border-gold/20 p-10">
              <h2 className="text-3xl font-bold text-gradient-gold mb-6 text-center">Quality & Compliance</h2>
              <p className="text-lg text-foreground/90 leading-relaxed text-center mb-8">
                Our services are based on competitiveness in quality, cost-effectiveness, and timely delivery complying with all safety and quality measures set by authorities.
              </p>
              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div className="text-center p-6 bg-background rounded-lg">
                  <h3 className="text-gold font-bold text-xl mb-2">Quality First</h3>
                  <p className="text-muted-foreground">Premium products meeting international standards</p>
                </div>
                <div className="text-center p-6 bg-background rounded-lg">
                  <h3 className="text-gold font-bold text-xl mb-2">Safety Assured</h3>
                  <p className="text-muted-foreground">Strict compliance with UAE regulations</p>
                </div>
                <div className="text-center p-6 bg-background rounded-lg">
                  <h3 className="text-gold font-bold text-xl mb-2">On-Time Delivery</h3>
                  <p className="text-muted-foreground">Reliable logistics and efficient operations</p>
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

export default Services;
