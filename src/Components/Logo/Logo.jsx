import logo from "../../assets/logo2.png";
import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <Link
      to="/"
      aria-label="myDelivery home"
      className="group inline-flex items-center"
    >
      <div className="flex items-center justify-center rounded-2xl px-1 py-1 transition-all duration-300 group-hover:scale-[1.02]">
        <img
          src={logo}
          alt="myDelivery Logo"
          className="
            h-10 w-auto object-contain
            xs:h-11
            sm:h-12
            md:h-14
            lg:h-16
            xl:h-[72px]
          "
          loading="eager"
          decoding="async"
          draggable="false"
        />
      </div>
    </Link>
  );
};

export default Logo;