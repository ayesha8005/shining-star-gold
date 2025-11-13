import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Users, HeadphonesIcon, Clock, Shield, ChevronRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useScrollAnimation, useParallax } from "@/hooks/useScrollAnimation";
import heroBackground from "@/assets/hero-background.jpg";
import teamWorkplace from "@/assets/team-workplace.jpg";
import dieselProduct from "@/assets/diesel-product.jpg";
import workplaceTrucks from "@/assets/workplace-trucks.jpg";

const Home = () => {
  const parallaxOffset = useParallax(0.5);
  const aboutSection = useScrollAnimation(0.2);
  const highlightsSection = useScrollAnimation(0.2);
  const productsSection = useScrollAnimation(0.2);
  const facilitiesSection = useScrollAnimation(0.2);

  const highlights = [
    {
      icon: Users,
      title: "Experienced Team",
      description: "Professional experts with years of industry knowledge"
    },
    {
      icon: HeadphonesIcon,
      title: "Customer Care",
      description: "24/7 support for all your petroleum needs"
    },
    {
      icon: Clock,
      title: "On-Time Delivery",
      description: "Fast and reliable service across UAE"
    },
    {
      icon: Shield,
      title: "Reliability & Integrity",
      description: "Trusted partner for quality diesel products"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section 
        className="relative h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="absolute inset-0 bg-black/70" />
        <div 
          className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/50"
          style={{ transform: `translateY(${parallaxOffset * 0.3}px)` }}
        />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up">
            <span className="text-gradient-gold">Diesel Trading Company</span>
          </h1>
          <p className="text-xl md:text-3xl text-gold font-semibold mb-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            QUALITY DIESEL DELIVERY SERVICE
          </p>
          <p className="text-lg md:text-xl text-foreground/90 max-w-3xl mx-auto mb-8 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            Make the right choice by partnering with an experienced team fully committed to providing you with personal, efficient, and timely service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <Link to="/contact">
              <Button size="lg" className="bg-gradient-to-r from-gold-dark to-gold-light hover:opacity-90 text-black font-bold text-lg px-8 py-6">
                Get In Touch
              </Button>
            </Link>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-gold text-gold hover:bg-gold hover:text-black font-bold text-lg px-8 py-6"
              onClick={() => document.getElementById('about-preview')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section id="about-preview" className="py-20 bg-secondary overflow-hidden">
        <div className="container mx-auto px-4">
          <div 
            ref={aboutSection.ref}
            className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 ${
              aboutSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gradient-gold">Who We Are</h2>
              <p className="text-lg text-foreground/90 leading-relaxed">
                Shining Star Diesel Trading provides the fastest services and quality petroleum products, including bunker fuels, diesel, and related products all across the UAE.
              </p>
              <p className="text-foreground/80">
                Our dedicated team always seeks the optimum solution for every client, taking all aspects into consideration to ensure complete satisfaction.
              </p>
              <br></br>
              <Link to="/about">
                <Button className="bg-gradient-to-r from-gold-dark to-gold-light hover:opacity-90 text-black font-semibold">
                  Discover More <ChevronRight className="ml-2" size={18} />
                </Button>
              </Link>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl group">
              <img 
                src={teamWorkplace} 
                alt="Professional team at work" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </div>
        </div>
      </section>

      {/* Experience Highlights */}
      <section className="py-20 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <h2 
            ref={highlightsSection.ref}
            className={`text-4xl font-bold text-center text-gradient-gold mb-16 transition-all duration-1000 ${
              highlightsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((highlight, index) => (
              <Card 
                key={index}
                className={`bg-card border-gold/20 p-8 hover:border-gold transition-all duration-500 hover:shadow-lg hover:shadow-gold/20 hover:-translate-y-2 group ${
                  highlightsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ 
                  transitionDelay: highlightsSection.isVisible ? `${index * 150}ms` : '0ms'
                }}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="p-4 bg-gold/10 rounded-full group-hover:bg-gold/20 transition-colors">
                    <highlight.icon className="text-gold" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{highlight.title}</h3>
                  <p className="text-muted-foreground">{highlight.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-20 bg-secondary overflow-hidden">
        <div className="container mx-auto px-4">
          <h2 
            ref={productsSection.ref}
            className={`text-4xl font-bold text-center text-gradient-gold mb-16 transition-all duration-1000 ${
              productsSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            Our Products
          </h2>
          <div className={`grid md:grid-cols-2 gap-8 max-w-5xl mx-auto transition-all duration-1000 ${
            productsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <Card className="bg-card border-gold/20 overflow-hidden hover:border-gold transition-all duration-500 group cursor-pointer">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={dieselProduct} 
                  alt="EN590 Diesel" 
                  className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700 group-hover:rotate-2"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-gold mb-2">EN590 Diesel</h3>
                  <p className="text-foreground/90 mb-4">Premium quality diesel fuel meeting international standards</p>
                  <Link to="/products">
                    <Button variant="outline" size="sm" className="border-gold text-gold hover:bg-gold hover:text-black">
                      View Details
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
            
            <Card className="bg-card border-gold/20 overflow-hidden hover:border-gold transition-all duration-500 group cursor-pointer">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={dieselProduct} 
                  alt="D2 Diesel" 
                  className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700 group-hover:rotate-2"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-gold mb-2">D2 Diesel</h3>
                  <p className="text-foreground/90 mb-4">High-grade diesel for industrial and commercial use</p>
                  <Link to="/products">
                    <Button variant="outline" size="sm" className="border-gold text-gold hover:bg-gold hover:text-black">
                      View Details
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Workplace Gallery */}
      <section className="py-20 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <h2 
            ref={facilitiesSection.ref}
            className={`text-4xl font-bold text-center text-gradient-gold mb-16 transition-all duration-1000 ${
              facilitiesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Our Facilities
          </h2>
          <div className={`grid md:grid-cols-3 gap-6 transition-all duration-1000 ${
            facilitiesSection.isVisible ? 'opacity-100' : 'opacity-0'
          }`}>
            <div className="relative h-72 rounded-lg overflow-hidden group cursor-pointer">
              <img 
                src={workplaceTrucks} 
                alt="Fleet" 
                className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="bg-gold/90 px-6 py-3 rounded-lg transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-black font-bold">Fleet</p>
                </div>
              </div>
            </div>
            <div className="relative h-72 rounded-lg overflow-hidden group cursor-pointer">
              <img 
                src={heroBackground} 
                alt="Terminal" 
                className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="bg-gold/90 px-6 py-3 rounded-lg transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-black font-bold">Terminal</p>
                </div>
              </div>
            </div>
            <div className="relative h-72 rounded-lg overflow-hidden group cursor-pointer">
              <img 
                src={teamWorkplace} 
                alt="Team" 
                className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="bg-gold/90 px-6 py-3 rounded-lg transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-black font-bold">Team</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-gold-dark via-gold to-gold-light">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-black mb-6">We aim to be the best diesel company in the UAE</h2>
          <p className="text-black/80 text-lg mb-8 max-w-2xl mx-auto">
            Partner with us for reliable, efficient, and timely petroleum solutions
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-black text-gold hover:bg-black/90 font-bold text-lg px-8 py-6">
              Contact Us Today
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
