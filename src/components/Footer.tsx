import { Phone, Mail, MapPin, Clock, Facebook, Instagram, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

const Footer = () => {
  return (
    <footer className="bg-primary border-t border-gold/20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Let's Talk Section */}
          <div className="space-y-4">
            <h3 className="text-gold text-xl font-bold mb-6">Let's Talk</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Phone className="text-gold mt-1 flex-shrink-0" size={18} />
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <a href="tel:+97167486057" className="text-foreground hover:text-gold transition-colors">
                    +971-6-7486057
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="text-gold mt-1 flex-shrink-0" size={18} />
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="text-foreground">Ajman Industrial 2, UAE</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="text-gold mt-1 flex-shrink-0" size={18} />
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <a href="mailto:shiningstar.ajman@gmail.com" className="text-foreground hover:text-gold transition-colors break-all">
                    shiningstar.ajman@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="text-gold mt-1 flex-shrink-0" size={18} />
                <div>
                  <p className="text-sm text-muted-foreground">Work Hours</p>
                  <p className="text-foreground">24/7 Customer Service</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-gold text-xl font-bold mb-6">Quick Links</h3>
            <div className="flex flex-col space-y-2">
              <Link to="/" className="text-foreground hover:text-gold transition-colors">Home</Link>
              <Link to="/about" className="text-foreground hover:text-gold transition-colors">About</Link>
              <Link to="/services" className="text-foreground hover:text-gold transition-colors">Services</Link>
              <Link to="/products" className="text-foreground hover:text-gold transition-colors">Products</Link>
              <Link to="/contact" className="text-foreground hover:text-gold transition-colors">Contact</Link>
            </div>
          </div>

          {/* Useful Links */}
          <div className="space-y-4">
            <h3 className="text-gold text-xl font-bold mb-6">Useful Links</h3>
            <div className="flex flex-col space-y-2">
              <a href="#" className="text-foreground hover:text-gold transition-colors">Privacy Policy</a>
              <a href="#" className="text-foreground hover:text-gold transition-colors">Terms & Conditions</a>
              <a href="#" className="text-foreground hover:text-gold transition-colors">Support</a>
              <a href="#" className="text-foreground hover:text-gold transition-colors">FAQ</a>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="text-gold text-xl font-bold mb-6">Newsletter</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Subscribe for updates and queries.
            </p>
            <div className="flex flex-col space-y-3">
              <Input 
                type="email" 
                placeholder="Your email" 
                className="bg-secondary border-gold/30 focus:border-gold text-foreground"
              />
              <Button className="bg-gradient-to-r from-gold-dark to-gold-light hover:opacity-90 text-black font-semibold">
                Subscribe
              </Button>
            </div>
            
            {/* Social Icons */}
            <div className="flex space-x-4 pt-4">
              <a href="#" className="text-foreground hover:text-gold transition-all duration-300 hover:scale-110">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-foreground hover:text-gold transition-all duration-300 hover:scale-110">
                <Instagram size={24} />
              </a>
              <a href="https://wa.me/97167486057" className="text-foreground hover:text-gold transition-all duration-300 hover:scale-110">
                <MessageCircle size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-gold/20">
          <p className="text-center text-muted-foreground text-sm">
            Shining Star services and supplies all petroleum products including bunker fuels, lubricants, and related products all across the UAE.
          </p>
          <p className="text-center text-muted-foreground text-xs mt-4">
            © {new Date().getFullYear()} Shining Star Diesel Trading. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
