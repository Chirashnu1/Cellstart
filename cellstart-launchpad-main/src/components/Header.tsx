import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import cellstartLogo from "@/assets/cellstart-new-logo.jpg";

const Header = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className="w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
          <img 
            src={cellstartLogo} 
            alt="CellStart Logo" 
            className="h-10 w-auto object-contain"
          />
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link to="/">
            <Button 
              variant={isActive("/") ? "default" : "ghost"}
              className="transition-all duration-300 hover:scale-105"
            >
              Home
            </Button>
          </Link>
          <Link to="/about">
            <Button 
              variant={isActive("/about") ? "default" : "ghost"}
              className="transition-all duration-300 hover:scale-105"
            >
              About
            </Button>
          </Link>
          <Link to="/shop">
            <Button 
              variant={isActive("/shop") ? "default" : "ghost"}
              className="transition-all duration-300 hover:scale-105"
            >
              Shop
            </Button>
          </Link>
          <Link to="/contact">
            <Button 
              variant={isActive("/contact") ? "default" : "ghost"}
              className="transition-all duration-300 hover:scale-105"
            >
              Contact
            </Button>
          </Link>
        </nav>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <Button variant="ghost" size="sm">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;