import { Outlet, useLocation } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import RouteSEO from "@/components/RouteSEO";
import images from "@/constants/images";

const PublicLayout = () => {
  const { pathname } = useLocation();
  const isBlood = /^\/courses\/blood-language(\/|$)/.test(pathname);

  return (
    <div className="relative min-h-screen">
      {isBlood ? (
        <img src={images.blood} alt="" className="fixed inset-0 z-0 h-full w-full object-cover" />
      ) : (
        <div aria-hidden className="ink fixed inset-0 z-0" />
      )}
      <div className="relative z-10 flex min-h-screen flex-col">
        <RouteSEO />
        <Navigation />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default PublicLayout;
