import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const logoUrl = import.meta.env.BASE_URL + 'logo.png';

  const navLinks = [
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Download', href: '#download' },
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-custom-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <img 
              src={logoUrl}
              alt="No Poo Left Behind Logo" 
              className="w-10 h-12 object-contain transition-transform group-hover:scale-110"
            />
            <span className="text-xl font-bold text-foreground">No Poo Left Behind</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              link.href.startsWith('#') ? (
                <Link
                  key={link.label}
                  to={link.href}
                  className="text-foreground hover:text-primary transition-colors font-medium"
                  onClick={(e) => {
                    if (window.location.pathname.endsWith(import.meta.env.BASE_URL)) {
                      e.preventDefault();
                      const element = document.querySelector(link.href);
                      element?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  {link.label}
                </Link>
              ) : (
                <Link
                  key={link.label}
                  to={link.href}
                  className="text-foreground hover:text-primary transition-colors font-medium"
                >
                  {link.label}
                </Link>
              )
            ))}
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-custom-md">
              Get the App
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4 animate-fade-in">
            {navLinks.map((link) => (
              link.href.startsWith('#') ? (
                <Link
                  key={link.label}
                  to={link.href}
                  className="text-foreground hover:text-primary transition-colors font-medium"
                  onClick={(e) => {
                    if (window.location.pathname.endsWith(import.meta.env.BASE_URL)) {
                      e.preventDefault();
                      setIsMenuOpen(false);
                      const element = document.querySelector(link.href);
                      element?.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      setIsMenuOpen(false);
                    }
                  }}
                >
                  {link.label}
                </Link>
              ) : (
                <Link
                  key={link.label}
                  to={link.href}
                  className="text-foreground hover:text-primary transition-colors font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              )
            ))}
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 w-full">
              Get the App
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
