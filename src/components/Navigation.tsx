import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X, LogOut, User, Bell } from "lucide-react";
import { useNavigation } from "@/contexts/NavigationContext";
import { useAuth } from "@/contexts/AuthContext";
import { useNotifications } from "@/contexts/NotificationContext";
import { toast } from "@/components/ui/sonner";
import { Badge } from "@/components/ui/badge";
import NotificationPanel from "@/components/NotificationPanel";
import { DASHBOARDS_URL } from "@/lib/site";
import logoImg from "@/assets/logo.jpeg";

const Navigation = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const { user, logout } = useAuth();
  const { setDirection } = useNavigation();
  const { unreadCount } = useNotifications();

  const isActive = (path: string) => location.pathname === path;

  const navLinkClasses = (path: string) =>
    `relative px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${isActive(path)
      ? "text-white bg-white/10 shadow-lg shadow-black/20"
      : "text-white/80 hover:text-white hover:bg-white/5"
    }`;

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const navItems = [
    { name: "Home", path: "/university" },
    { name: "Courses", path: "/courses" },
    { name: "Professors", path: "/faculty" },
    { name: "Research", path: "/research" },
    { name: "Open Source", path: "/opensource" },
  ];

  const pageOrder = navItems.map(item => item.path);

  const handleNavClick = (targetPath: string) => {
    const currentIndex = pageOrder.indexOf(location.pathname);
    const targetIndex = pageOrder.indexOf(targetPath);

    if (targetIndex > currentIndex) {
      setDirection(1);
    } else {
      setDirection(-1);
    }
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    toast("Logged out successfully");
    setIsMobileMenuOpen(false);
  };

  const getDashboardPath = () => {
    if (!user) return DASHBOARDS_URL;
    const primaryRole = Array.isArray(user.roles) ? user.roles[0] : 'client';
    switch (primaryRole) {
      case "ceo":
        return DASHBOARDS_URL;
      case "hr":
        return `${DASHBOARDS_URL}/hr`;
      case "hod":
        return `${DASHBOARDS_URL}/hod`;
      case "employee":
        return `${DASHBOARDS_URL}/employee`;
      case "student":
        return `${DASHBOARDS_URL}/student`;
      default:
        return DASHBOARDS_URL;
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/30 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1560px] items-center gap-8 px-5 py-4 sm:px-8">
        {/* Logo */}
        <Link
          to="/university"
          className="flex items-center space-x-3"
          onClick={() => handleNavClick("/university")}
        >
          <img src={logoImg} alt="" className="h-9 w-9 object-contain" />
          <span className="text-[17px] font-semibold text-white">Anoneurx University</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="ml-auto hidden lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              aria-current={isActive(item.path) ? "page" : undefined}
              className={`px-4 py-2.5 text-[15px] font-medium underline-offset-8 transition-colors hover:text-white ${isActive(item.path)
                  ? "text-white underline decoration-2"
                  : "text-white/80"
                }`}
              onClick={() => handleNavClick(item.path)}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Auth Buttons & Notifications */}
        <div className="hidden lg:flex items-center space-x-4">
          {user ? (
            <div className="flex items-center space-x-2">
              {/* Notification Bell */}
              <Button
                variant="ghost"
                size="icon"
                className="relative text-white hover:bg-white/20"
                onClick={() => setIsNotificationOpen(true)}
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 text-xs bg-red-600 border-0">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </Badge>
                )}
              </Button>

              <Link
                to={getDashboardPath()}
                className="relative group text-white px-4 py-2 rounded-lg transition-all duration-300 flex items-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <User className="w-6 h-6 mr-2" />
                <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-fuchsia-600 to-blue-700 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </div>
          ) : (
            <>
              <Link
                  to="/auth?mode=login"
                  className="rounded-lg border border-white/30 px-5 py-2 text-[15px] font-medium text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  Login
                </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMobileMenu}
          className="ml-auto lg:hidden p-2 rounded-lg text-gray-300 hover:bg-white/20"
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[72px] bg-[#0d0b1a] border-t border-white/10 z-50">
          <nav className="flex flex-col p-4 space-y-3">

            <div className="space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`${navLinkClasses(item.path)} block relative pl-6 group`}
                  onClick={() => handleNavClick(item.path)}
                >
                  {item.name}
                  {isActive(item.path) && (
                    <span className="absolute left-1 top-1/2 -translate-y-1/2 w-1 h-5 bg-white rounded-full transition-all duration-300"></span>
                  )}
                </Link>
              ))}
            </div>

            {user ? (
              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="flex items-center space-x-3 text-white/70 px-4 py-2 text-sm font-medium">
                  <User size={18} className="text-blue-400" />
                  <span>{user.name}</span>
                </div>
                <Link
                  to={getDashboardPath()}
                  className="block w-full"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Button className="w-full h-11 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold flex items-center justify-center border border-white/5 transition-all">
                    <User className="w-4 h-4 mr-2" /> Dashboard
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  onClick={handleLogout}
                  className="w-full h-11 rounded-lg border-white/10 text-white/90 hover:bg-red-500/10 hover:text-red-400 bg-white/5 backdrop-blur font-semibold transition-all"
                >
                  <LogOut className="mr-2 w-4 h-4" />
                  Logout
                </Button>
              </div>
            ) : (
              <div className="pt-4 border-t border-white/10 space-y-3">
                <Link to="/auth" className="block" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button className="w-full h-12 rounded-xl bg-white/10 text-white font-bold border border-white/10 active:scale-[0.98] transition-all relative group overflow-hidden">
                      <span className="relative z-10 text-white">Login</span>
                      
                    </Button>
                  </Link>
              </div>
            )}
          </nav>
        </div>
      )}

      {/* Notification Panel */}
      {user && (
        <NotificationPanel
          isOpen={isNotificationOpen}
          onClose={() => setIsNotificationOpen(false)}
        />
      )}
    </header>
  );
};

export default Navigation;
