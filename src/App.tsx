import { useEffect, useRef, useState } from 'react';
import { 
  Briefcase, 
  Home, 
  Scale, 
  DollarSign, 
  Users, 
  FileText, 
  Menu, 
  X,
  ArrowRight,
  Mail,
  MapPin,
  Phone
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

// Navigation Component
function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'bg-[#F6F4EF]/90 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
        <div className="px-8 lg:px-12 flex items-center justify-between">
          <a href="#" className="text-sm font-semibold tracking-tight text-[#1A1A1A]">
            Second Chance Resource Hub
          </a>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#resources" className="text-sm text-[#6E6A63] hover:text-[#1A1A1A] transition-colors">Resources</a>
            <a href="#contact" className="text-sm text-[#6E6A63] hover:text-[#1A1A1A] transition-colors">Contact</a>
          </div>
          
          <button 
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>
      
      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-[#F6F4EF] flex flex-col items-center justify-center gap-8">
          <button 
            className="absolute top-6 right-8 p-2"
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
          >
            <X size={28} />
          </button>
          <a 
            href="#resources" 
            className="text-2xl font-semibold text-[#1A1A1A]"
            onClick={() => setIsOpen(false)}
          >
            Resources
          </a>
          <a 
            href="#contact" 
            className="text-2xl font-semibold text-[#1A1A1A]"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </a>
        </div>
      )}
    </>
  );
}

// Hero Section
function HeroSection() {
  const [loaded, setLoaded] = useState(false);
  
  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section className="section-pinned bg-[#F6F4EF] flex items-center">
      <div className="w-full h-full flex flex-col lg:flex-row items-center justify-center px-6 lg:px-0 py-20 lg:py-0">
        {/* Text Content */}
        <div className="w-full lg:w-1/2 lg:pl-[8vw] lg:pr-12 order-2 lg:order-1 mt-8 lg:mt-0">
          <p className={`label-small mb-6 transition-all duration-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            SECOND CHANCE RESOURCE HUB
          </p>
          <h1 className="headline-display text-[clamp(44px,5vw,72px)] text-[#1A1A1A] mb-8">
            <span className={`block transition-all duration-700 delay-100 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>YOU</span>
            <span className={`block transition-all duration-700 delay-200 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>BELONG</span>
            <span className={`block transition-all duration-700 delay-300 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>HERE</span>
          </h1>
          <p className={`body-text text-lg text-[#6E6A63] max-w-md mb-8 transition-all duration-700 delay-400 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            A calm place to find jobs, housing, money help, and community—step by step.
          </p>
          <a 
            href="#resources" 
            className={`btn-primary transition-all duration-700 delay-500 inline-flex ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            Explore resources
            <ArrowRight className="ml-2 w-4 h-4" />
          </a>
        </div>
        
        {/* Image */}
        <div className={`w-full lg:w-1/2 flex justify-center lg:justify-start order-1 lg:order-2 transition-all duration-1000 ${loaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
          <div className="image-card w-[90vw] lg:w-[42vw] h-[40vh] lg:h-[64vh] -rotate-1">
            <img 
              src="/hero_hands_teamwork.jpg" 
              alt="People working together" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// Statement Section Component (reusable)
interface StatementSectionProps {
  headline: string[];
  body: string;
  cta: string;
  ctaLink: string;
  imageSrc: string;
  imageAlt: string;
  imagePosition: 'left' | 'right';
  id?: string;
}

function StatementSection({ 
  headline, 
  body, 
  cta, 
  ctaLink, 
  imageSrc, 
  imageAlt, 
  imagePosition,
  id
}: StatementSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2, rootMargin: '-50px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const isLeft = imagePosition === 'left';

  return (
    <section ref={sectionRef} id={id} className="section-pinned bg-[#F6F4EF] flex items-center">
      <div className="w-full h-full flex flex-col lg:flex-row items-center justify-center px-6 lg:px-0 py-20 lg:py-0">
        {/* Image */}
        <div className={`w-full lg:w-1/2 flex ${isLeft ? 'lg:justify-start lg:pl-[8vw]' : 'lg:justify-end lg:pr-[8vw]'} justify-center order-1`}>
          <div 
            className={`image-card w-[90vw] lg:w-[44vw] h-[40vh] lg:h-[64vh] ${isLeft ? 'rotate-1' : '-rotate-1'} transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : `opacity-0 ${isLeft ? '-translate-x-16' : 'translate-x-16'}`}`}
          >
            <img 
              src={imageSrc} 
              alt={imageAlt} 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        {/* Text Content */}
        <div className={`w-full lg:w-1/2 ${isLeft ? 'lg:pl-12 lg:pr-[8vw]' : 'lg:pr-12 lg:pl-[8vw]'} order-2 mt-8 lg:mt-0`}>
          <h2 className="headline-display text-[clamp(34px,3.6vw,52px)] text-[#1A1A1A] mb-6">
            {headline.map((line, i) => (
              <span 
                key={i} 
                className={`block transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                style={{ transitionDelay: `${(i + 1) * 100}ms` }}
              >
                {line}
              </span>
            ))}
          </h2>
          <p 
            className={`body-text text-base lg:text-lg text-[#6E6A63] max-w-md mb-8 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            {body}
          </p>
          <a 
            href={ctaLink}
            className={`btn-accent transition-all duration-700 delay-400 inline-flex ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            {cta}
            <ArrowRight className="ml-2 w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

// Resource Card Component
interface ResourceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  cta: string;
  delay: number;
}

function ResourceCard({ icon, title, description, cta, delay }: ResourceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={cardRef}
      className={`card-resource transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="w-12 h-12 rounded-xl bg-[#0E5A55]/10 flex items-center justify-center mb-5">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-[#1A1A1A] mb-3">{title}</h3>
      <p className="body-text text-[#6E6A63] mb-6">{description}</p>
      <a href="#" className="inline-flex items-center text-sm font-medium text-[#0E5A55] hover:text-[#0a4541] transition-colors group">
        {cta}
        <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
      </a>
    </div>
  );
}

// Resource Hub Section
function ResourceHubSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const resources = [
    {
      icon: <Briefcase className="w-6 h-6 text-[#0E5A55]" />,
      title: "Fair-Chance Jobs",
      description: "Employers, apprenticeships, and training programs that hire based on effort and fit.",
      cta: "Find jobs"
    },
    {
      icon: <Home className="w-6 h-6 text-[#0E5A55]" />,
      title: "Housing Help",
      description: "Transitional housing, reentry rentals, and room-finding tools with second-chance-friendly filters.",
      cta: "Find housing"
    },
    {
      icon: <Scale className="w-6 h-6 text-[#0E5A55]" />,
      title: "Legal & Records",
      description: "Record clearing info, rights at work, and legal clinic directories.",
      cta: "Understand your rights"
    },
    {
      icon: <DollarSign className="w-6 h-6 text-[#0E5A55]" />,
      title: "Money & Benefits",
      description: "Budgeting tools, credit building, banking access, and benefits screening.",
      cta: "Get financial tools"
    },
    {
      icon: <Users className="w-6 h-6 text-[#0E5A55]" />,
      title: "Community & Mentorship",
      description: "Peer groups, mentorship, faith-based and community reentry support.",
      cta: "Connect with others"
    },
    {
      icon: <FileText className="w-6 h-6 text-[#0E5A55]" />,
      title: "ID & Essentials",
      description: "ID, birth certificates, transportation, and phone resources to stabilize your footing.",
      cta: "Get essentials"
    }
  ];

  return (
    <section ref={sectionRef} id="resources" className="section-flowing section-teal py-20 lg:py-28">
      <div className="px-6 lg:px-[8vw]">
        <div className={`max-w-2xl mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <h2 className="headline-display text-[clamp(34px,3.6vw,52px)] text-white mb-4">
            Resources that meet you where you are
          </h2>
          <p className="body-text text-lg text-white/70">
            Practical tools, local programs, and trusted guidance.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((resource, index) => (
            <ResourceCard
              key={index}
              icon={resource.icon}
              title={resource.title}
              description={resource.description}
              cta={resource.cta}
              delay={index * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// Contact Section
function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    zip: '',
    message: ''
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for subscribing! We will keep you updated with new resources.');
    setFormData({ name: '', email: '', zip: '', message: '' });
  };

  return (
    <section ref={sectionRef} id="contact" className="section-flowing bg-[#F6F4EF] py-20 lg:py-28">
      <div className="px-6 lg:px-[8vw]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Column - Text */}
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <h2 className="headline-display text-[clamp(34px,3.6vw,52px)] text-[#1A1A1A] mb-6">
              Stay connected
            </h2>
            <p className="body-text text-lg text-[#6E6A63] mb-8 max-w-md">
              Get updates on new resources, events, and opportunities—no spam, ever.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-[#6E6A63]">
                <Mail className="w-5 h-5" />
                <span>hello@secondchanceresourcehub.org</span>
              </div>
              <div className="flex items-center gap-3 text-[#6E6A63]">
                <Phone className="w-5 h-5" />
                <span>1-800-SECOND-CHANCE</span>
              </div>
              <div className="flex items-center gap-3 text-[#6E6A63]">
                <MapPin className="w-5 h-5" />
                <span>Nationwide resources, local connections</span>
              </div>
            </div>
          </div>
          
          {/* Right Column - Form */}
          <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <form onSubmit={handleSubmit} className="card-resource">
              <div className="space-y-5">
                <div>
                  <Label htmlFor="name" className="text-sm font-medium text-[#1A1A1A] mb-2 block">Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-white border-[rgba(26,26,26,0.08)] rounded-xl h-12"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-sm font-medium text-[#1A1A1A] mb-2 block">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-white border-[rgba(26,26,26,0.08)] rounded-xl h-12"
                    placeholder="your@email.com"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="zip" className="text-sm font-medium text-[#1A1A1A] mb-2 block">Zip (optional)</Label>
                  <Input
                    id="zip"
                    value={formData.zip}
                    onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                    className="bg-white border-[rgba(26,26,26,0.08)] rounded-xl h-12"
                    placeholder="12345"
                  />
                </div>
                <div>
                  <Label htmlFor="message" className="text-sm font-medium text-[#1A1A1A] mb-2 block">Message (optional)</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="bg-white border-[rgba(26,26,26,0.08)] rounded-xl min-h-[100px]"
                    placeholder="How can we help?"
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full btn-primary mt-2"
                >
                  Subscribe
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="bg-[#F6F4EF] border-t border-[rgba(26,26,26,0.08)] py-12">
      <div className="px-6 lg:px-[8vw]">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6 text-sm text-[#6E6A63]">
            <a href="#" className="hover:text-[#1A1A1A] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[#1A1A1A] transition-colors">Terms</a>
            <a href="#" className="hover:text-[#1A1A1A] transition-colors">Accessibility</a>
          </div>
          <p className="text-xs text-[#6E6A63]/70 text-center">
            Not legal advice. For emergencies, call 911.
          </p>
          <p className="text-sm text-[#6E6A63]">
            © 2026 Second Chance Resource Hub
          </p>
        </div>
      </div>
    </footer>
  );
}

// Main App
function App() {
  return (
    <div className="relative">
      {/* Grain Overlay */}
      <div className="grain-overlay" />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main className="relative">
        {/* Hero */}
        <HeroSection />
        
        {/* Statement Sections */}
        <StatementSection
          headline={["YOU'RE", "MORE THAN", "YOUR RECORD"]}
          body="Skills, character, and effort matter more than a checkbox. Employers and programs are hiring based on who you are now."
          cta="See job resources"
          ctaLink="#resources"
          imageSrc="/conversation_support.jpg"
          imageAlt="Supportive conversation"
          imagePosition="left"
        />
        
        <StatementSection
          headline={["SUPPORT", "IS AVAILABLE"]}
          body="Reentry navigators, legal clinics, and community organizations can help with paperwork, IDs, and next steps."
          cta="Find local help"
          ctaLink="#resources"
          imageSrc="/community_circle.jpg"
          imageAlt="Community support circle"
          imagePosition="right"
        />
        
        <StatementSection
          headline={["SMALL", "STEPS", "COUNT"]}
          body="One call, one application, one meeting. Momentum builds from small wins—showing up counts."
          cta="Make a plan"
          ctaLink="#resources"
          imageSrc="/walking_together.jpg"
          imageAlt="People walking together"
          imagePosition="left"
        />
        
        <StatementSection
          headline={["YOUR PAST", "ISN'T YOUR", "FUTURE"]}
          body="Change is real. Employers, landlords, and lenders are increasingly recognizing growth—especially when you show consistency."
          cta="Read success stories"
          ctaLink="#resources"
          imageSrc="/mentor_meeting.jpg"
          imageAlt="Mentor meeting"
          imagePosition="right"
        />
        
        <StatementSection
          headline={["YOU DON'T", "HAVE TO DO", "THIS ALONE"]}
          body="Peers, mentors, and local groups can keep you on track. Asking for help is a strength, not a weakness."
          cta="Join a community"
          ctaLink="#resources"
          imageSrc="/workshop_classroom.jpg"
          imageAlt="Workshop classroom"
          imagePosition="left"
        />
        
        <StatementSection
          headline={["PEOPLE", "DO GET", "HIRED"]}
          body="Fair-chance employers, training programs, and apprenticeships are open to you. Prepare, apply, follow up."
          cta="Find employers"
          ctaLink="#resources"
          imageSrc="/worker_tools.jpg"
          imageAlt="Worker with tools"
          imagePosition="right"
        />
        
        <StatementSection
          headline={["HOUSING", "IS POSSIBLE"]}
          body="Reentry housing, transitional programs, and second-chance rentals exist. We'll help you search and apply."
          cta="Explore housing help"
          ctaLink="#resources"
          imageSrc="/apartment_keys.jpg"
          imageAlt="Apartment keys"
          imagePosition="left"
        />
        
        <StatementSection
          headline={["MONEY", "SKILLS", "MATTER"]}
          body="Budgeting, credit, banking, and benefits—small changes create stability. Free coaching is available."
          cta="Get money tools"
          ctaLink="#resources"
          imageSrc="/budgeting_papers.jpg"
          imageAlt="Budgeting papers"
          imagePosition="right"
        />
        
        <StatementSection
          headline={["THERE IS", "A PATH", "FORWARD"]}
          body="It won't always be easy—but it is possible. Start with one resource, one conversation, one step."
          cta="Browse all resources"
          ctaLink="#resources"
          imageSrc="/path_forward_outdoor.jpg"
          imageAlt="Path forward"
          imagePosition="left"
        />
        
        {/* Resource Hub */}
        <ResourceHubSection />
        
        {/* Contact */}
        <ContactSection />
        
        {/* Footer */}
        <Footer />
      </main>
    </div>
  );
}

export default App;
