
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  // Calculate parallax effect
  const backgroundY = scrollY * 0.5;
  const contentY = scrollY * 0.2;
  
  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background image with parallax - luxury pool */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?q=80&w=1920&auto=format&fit=crop')",
          transform: `translateY(${backgroundY}px)`,
          backgroundPosition: `center ${50 + scrollY * 0.05}%`
        }}
      />
      
      {/* Gradient overlay with water theme */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-primary/20 to-primary/60" />
      
      {/* Animated light reflection */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-glow/30 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse-slow [animation-delay:2s]" />
      </div>
      
      {/* Content */}
      <div
        className="relative h-full flex flex-col justify-center items-center text-center px-4"
        style={{ transform: `translateY(${contentY}px)` }}
      >
        <div className="max-w-4xl animate-fade-in">
          <span className="inline-block text-white text-sm md:text-base mb-4 tracking-widest uppercase font-light">
            Where Water Meets Art
          </span>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Luxury Pools, Fountains & Wellness Spaces
          </h1>
          <p className="text-lg md:text-xl text-white/95 mb-10 max-w-2xl mx-auto font-light">
            Crafted for Modern Living. 35+ years of combined expertise in creating aquatic masterpieces.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="min-w-[220px] bg-white text-primary hover:bg-white/90 rounded-full text-base font-semibold shadow-2xl hover:scale-105 transition-all">
              <Link to="/contact">Get Consultation</Link>
            </Button>
            <Button asChild size="lg" className="min-w-[220px] bg-white/10 text-white border-2 border-white/30 hover:bg-white/20 rounded-full backdrop-blur-sm text-base font-semibold hover:scale-105 transition-all">
              <a href="https://wa.me/917756999108" target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
      
      {/* Scroll down indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <a 
          href="#about" 
          className="flex flex-col items-center opacity-80 hover:opacity-100 transition-opacity"
        >
          <span className="text-sm mb-2 font-light">Discover More</span>
          <ChevronDown className="h-6 w-6" />
        </a>
      </div>
      
      {/* Animated wave transition */}
      <div className="absolute bottom-0 left-0 right-0 h-32 overflow-hidden">
        <svg 
          className="absolute bottom-0 w-[200%] h-32 fill-background"
          preserveAspectRatio="none"
          viewBox="0 0 2880 120"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            d="M0,60 C480,100 960,20 1440,60 C1920,100 2400,20 2880,60 L2880,120 L0,120 Z"
            className="wave-animation opacity-50"
          />
          <path 
            d="M0,80 C480,40 960,100 1440,80 C1920,60 2400,100 2880,80 L2880,120 L0,120 Z"
            className="wave-animation opacity-30 [animation-delay:-5s]"
          />
        </svg>
      </div>
    </section>
  );
}
