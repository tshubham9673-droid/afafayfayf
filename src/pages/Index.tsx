import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import FloatingButtons from "@/components/FloatingButtons";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Droplets, Sparkles, Waves, Award, Users, Settings, Wrench, Heart } from "lucide-react";

// Aquashark Services
const services = [
  {
    icon: <Droplets className="h-12 w-12" />,
    title: "Luxury Swimming Pools",
    description: "Infinity, Skimmer, and Semi-Olympic pools designed to perfection"
  },
  {
    icon: <Sparkles className="h-12 w-12" />,
    title: "Water Fountains",
    description: "Indoor, Outdoor, and Musical fountains that mesmerize"
  },
  {
    icon: <Waves className="h-12 w-12" />,
    title: "Water Bodies",
    description: "Reflecting pools and decorative water features"
  },
  {
    icon: <Heart className="h-12 w-12" />,
    title: "Hydrotherapy & Wellness",
    description: "Jacuzzis, Hot Tubs, and therapeutic water solutions"
  },
  {
    icon: <Sparkles className="h-12 w-12" />,
    title: "Steam Rooms & Saunas",
    description: "Custom and infrared saunas for ultimate relaxation"
  },
  {
    icon: <Wrench className="h-12 w-12" />,
    title: "Maintenance",
    description: "AMC, cleaning, and water chemistry management"
  }
];

// Featured projects
const projects = [
  {
    title: "Infinity Pool Villa",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=600&h=400&fit=crop"
  },
  {
    title: "Resort Water Feature",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop"
  },
  {
    title: "Musical Fountain",
    category: "Landmark",
    image: "https://images.unsplash.com/photo-1582610285985-a42d9193f2fd?w=600&h=400&fit=crop"
  }
];

export default function Index() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <FloatingButtons />
      
      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection />
        
        {/* About Aquashark - Mini Summary */}
        <section id="about" className="section bg-gradient-to-b from-background to-secondary/20">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in">
                <span className="text-sm text-primary font-semibold uppercase tracking-wider">
                  About Aquashark
                </span>
                <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-6">
                  35+ Years of Combined Expertise
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Led by industry veterans Mr. Sachin Naik and Mr. Vishwanath Kurup, Aquashark Pools & Patio 
                  has been transforming spaces with aquatic masterpieces that blend innovation, quality, and artistry.
                </p>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  From luxury swimming pools to mesmerizing water fountains, from therapeutic wellness spaces to 
                  complete maintenance solutions – we craft experiences that last a lifetime.
                </p>
                <Button asChild className="btn-primary">
                  <Link to="/about">Discover Our Story</Link>
                </Button>
              </div>
              
              <div className="relative animate-fade-in-right">
                <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=600&fit=crop"
                    alt="Luxury Pool" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-8 -left-8 bg-white dark:bg-card p-6 rounded-2xl shadow-xl water-card max-w-xs">
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                      <Award className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <p className="font-bold text-2xl">500+</p>
                      <p className="text-sm text-muted-foreground">Projects Completed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Our Specialties Grid */}
        <section className="section">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
              <span className="text-sm text-primary font-semibold uppercase tracking-wider">
                Our Expertise
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
                Transforming Visions into Reality
              </h2>
              <p className="text-muted-foreground">
                From concept to completion, we deliver excellence in every aquatic project
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, index) => (
                <div 
                  key={index} 
                  className="water-card group ripple-effect"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-primary mb-4 transition-transform group-hover:scale-110 duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <Link 
                    to="/services" 
                    className="text-primary font-medium inline-flex items-center hover:gap-2 transition-all"
                  >
                    Learn More →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Featured Project Showcase */}
        <section className="section bg-secondary/30">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-sm text-primary font-semibold uppercase tracking-wider">
                Portfolio
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
                Featured Projects
              </h2>
              <p className="text-muted-foreground">
                Explore our portfolio of breathtaking aquatic installations
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <div 
                  key={index} 
                  className="group cursor-pointer animate-fade-in"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-4">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <div className="text-white">
                        <p className="text-sm font-semibold mb-1">{project.category}</p>
                        <h3 className="text-xl font-bold">{project.title}</h3>
                      </div>
                    </div>
                  </div>
                  <div className="px-2">
                    <span className="text-xs text-primary font-medium uppercase tracking-wide">
                      {project.category}
                    </span>
                    <h3 className="text-lg font-bold mt-1">{project.title}</h3>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <Button asChild className="btn-primary">
                <Link to="/projects">View All Projects</Link>
              </Button>
            </div>
          </div>
        </section>
        
        {/* Clientele & Awards Strip */}
        <section className="py-16 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-2">Trusted by Leading Organizations</h2>
              <p className="text-muted-foreground">Award-winning excellence in aquatic design and installation</p>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-12 opacity-60">
              <Award className="h-16 w-16 text-primary" />
              <Users className="h-16 w-16 text-primary" />
              <Settings className="h-16 w-16 text-primary" />
              <Sparkles className="h-16 w-16 text-primary" />
            </div>
          </div>
        </section>
        
        {/* CTA Banner */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-glow to-primary opacity-95" />
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse-slow" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse-slow [animation-delay:2s]" />
          </div>
          
          <div className="container relative z-10">
            <div className="max-w-3xl mx-auto text-center text-white">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Ready to Design Your Luxury Pool?
              </h2>
              <p className="text-lg md:text-xl mb-10 text-white/90">
                Let's bring your aquatic dreams to life with our expert craftsmanship and innovative solutions
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 rounded-full text-base font-semibold shadow-2xl min-w-[200px]">
                  <Link to="/contact">Book Consultation</Link>
                </Button>
                <Button asChild size="lg" className="bg-white/10 text-white border-2 border-white/30 hover:bg-white/20 rounded-full backdrop-blur-sm text-base font-semibold min-w-[200px]">
                  <Link to="/projects">View Portfolio</Link>
                </Button>
              </div>
            </div>
          </div>
          
          {/* Wave decoration */}
          <div className="absolute bottom-0 left-0 right-0 h-24">
            <svg 
              className="absolute bottom-0 w-[200%] h-24 fill-background"
              preserveAspectRatio="none"
              viewBox="0 0 2880 120"
            >
              <path 
                d="M0,60 C480,100 960,20 1440,60 C1920,100 2400,20 2880,60 L2880,120 L0,120 Z"
                className="wave-animation opacity-50"
              />
            </svg>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
