import { Card } from "@/components/ui/card";
import { Users, Award, Shield, Globe } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import refineryBackground from "@/assets/refinery-sunset.jpg";
import workplaceTrucks from "@/assets/workplace-trucks.jpg";

const About = () => {
  const valuesSection = useScrollAnimation(0.2);
  const commitmentSection = useScrollAnimation(0.2);
  const partnerSection = useScrollAnimation(0.2);

  const values = [
    {
      icon: Users,
      title: "Professional Team",
      description: "Experienced professionals dedicated to excellence in every aspect of petroleum trading"
    },
    {
      icon: Award,
      title: "Quality Assurance",
      description: "Committed to delivering the highest quality petroleum products that meet international standards"
    },
    {
      icon: Shield,
      title: "High Integrity",
      description: "Building trust through transparent operations and ethical business practices"
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Comprehensive coverage across UAE with international quality standards"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section 
        className="relative h-[60vh] flex items-center justify-center mt-20 overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.8), rgba(60, 49, 14, 0.64)), url(${refineryBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gradient-gold animate-fade-in-up">
            About Us
          </h1>
          <p className="text-xl text-foreground/90 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            We service and supply all petroleum products including bunker fuels, lubricants, and related products all across the UAE.
          </p>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <h2 
            ref={valuesSection.ref}
            className={`text-4xl font-bold text-center text-gradient-gold mb-16 transition-all duration-1000 ${
              valuesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card 
                key={index}
                className={`bg-card border-gold/20 p-8 hover:border-gold transition-all duration-500 hover:shadow-lg hover:shadow-gold/20 hover:-translate-y-2 group text-center ${
                  valuesSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ 
                  transitionDelay: valuesSection.isVisible ? `${index * 150}ms` : '0ms'
                }}
              >
                <div className="flex flex-col items-center space-y-4">
                  <div className="p-4 bg-gold/10 rounded-full group-hover:bg-gold/20 transition-colors">
                    <value.icon className="text-gold" size={36} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Workplace Banner */}
      <section className="relative h-96 overflow-hidden">
        <img 
          src={workplaceTrucks} 
          alt="Workplace" 
          className="w-full h-full object-cover"
          style={{ 
            backgroundAttachment: 'fixed',
            transform: 'scale(1.1)'
          }}
        />
        <div className="absolute inset-0 bg-black/50" />
      </section>

      {/* Company Description */}
      <section className="py-20 bg-secondary overflow-hidden">
        <div className="container mx-auto px-4">
          <div 
            ref={commitmentSection.ref}
            className="max-w-4xl mx-auto space-y-8"
          >
            <h2 className={`text-4xl font-bold text-gradient-gold text-center mb-12 transition-all duration-1000 ${
              commitmentSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}>
              Our Commitment
            </h2>
            
            <Card className={`bg-card border-gold/20 p-8 transition-all duration-700 hover:scale-105 hover:border-gold hover:shadow-lg hover:shadow-gold/20 ${
              commitmentSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
            style={{ transitionDelay: commitmentSection.isVisible ? '200ms' : '0ms' }}>
              <p className="text-lg text-foreground/90 leading-relaxed">
                Shining Star's dedicated team always seeks the optimum solution for every client, taking all aspects into consideration. We understand that each customer has unique needs and requirements, and we pride ourselves on our ability to deliver customized solutions that exceed expectations.
              </p>
            </Card>

            <Card className={`bg-card border-gold/20 p-8 transition-all duration-700 hover:scale-105 hover:border-gold hover:shadow-lg hover:shadow-gold/20 ${
              commitmentSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
            style={{ transitionDelay: commitmentSection.isVisible ? '400ms' : '0ms' }}>
              <p className="text-lg text-foreground/90 leading-relaxed">
                Our experience in the petroleum industry spans years of dedicated service, building strong relationships with clients across the UAE. We combine industry knowledge with modern logistics to ensure efficient and reliable delivery of petroleum products.
              </p>
            </Card>

            <Card className={`bg-card border-gold/20 p-8 transition-all duration-700 hover:scale-105 hover:border-gold hover:shadow-lg hover:shadow-gold/20 ${
              commitmentSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
            style={{ transitionDelay: commitmentSection.isVisible ? '600ms' : '0ms' }}>
              <p className="text-lg text-foreground/90 leading-relaxed">
                We take pride in our state-of-the-art facilities and modern fleet, which enable us to maintain the highest standards of quality and safety. Our team undergoes regular training to stay updated with industry best practices and safety protocols.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-20 bg-gradient-to-r from-gold-dark via-gold to-gold-light">
        <div className="container mx-auto px-4">
          <blockquote className="max-w-4xl mx-auto text-center">
            <p className="text-3xl md:text-4xl font-bold italic text-black mb-6">
              "We will give you the best — every deal and physical supply is handled with satisfaction in mind."
            </p>
            <footer className="text-black/80 text-lg">
              — Shining Star Diesel Trading Team
            </footer>
          </blockquote>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-20 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <div 
            ref={partnerSection.ref}
            className={`grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto transition-all duration-1000 ${
              partnerSection.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gradient-gold">Why Partner With Us?</h2>
              <ul className="space-y-4 text-foreground/90">
                <li className="flex items-start space-x-3">
                  <span className="text-gold text-2xl">•</span>
                  <span className="text-lg">Comprehensive petroleum solutions tailored to your needs</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-gold text-2xl">•</span>
                  <span className="text-lg">24/7 customer support and emergency response</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-gold text-2xl">•</span>
                  <span className="text-lg">Competitive pricing without compromising quality</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-gold text-2xl">•</span>
                  <span className="text-lg">Proven track record of on-time deliveries</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-gold text-2xl">•</span>
                  <span className="text-lg">Compliance with all UAE safety and quality regulations</span>
                </li>
              </ul>
            </div>
            <Card className="bg-card border-gold/20 p-8">
              <h3 className="text-2xl font-bold text-gold mb-6">Our Promise</h3>
              <p className="text-foreground/90 leading-relaxed mb-6">
                At Shining Star Diesel Trading, we don't just supply petroleum products — we build lasting partnerships based on trust, reliability, and mutual success.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                Every transaction is an opportunity to demonstrate our commitment to excellence and customer satisfaction. We stand behind our products and services with unwavering dedication.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
