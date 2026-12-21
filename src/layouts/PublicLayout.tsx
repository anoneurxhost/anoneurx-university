import { Outlet, useLocation } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import RouteSEO from "@/components/RouteSEO";
import images from "@/constants/images";

const PublicLayout = () => {
  const { pathname } = useLocation();
  const isIntern = /^\/intern(\/|$)/.test(pathname);
  // Faculty and intern profiles are shown without the header and footer.
  const bare = /^\/(faculty\/[^/]+\/[^/]+|intern\/.+)/.test(pathname);

  return (
    <div className="relative min-h-screen">
      <picture>
        {!isIntern && <source media="(max-width: 768px)" srcSet={images.universalMobile} />}
        <img src={isIntern ? images.intern : images.universal} alt="" className="fixed inset-0 z-0 h-full w-full object-cover" />
      </picture>
      <div className="relative z-10 flex min-h-screen flex-col">
        <RouteSEO />
        {!bare && <Navigation />}
        <main className="flex-1">
          <Outlet />
        </main>
        {!bare && <Footer />}
      </div>
    </div>
  );
};

export default PublicLayout;
