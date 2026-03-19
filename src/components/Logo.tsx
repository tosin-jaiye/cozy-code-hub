import logo from "@/assets/logo.png";
import { Link } from "react-router-dom";

const Logo = ({ size = "md" }: { size?: "sm" | "md" | "lg" }) => {
  const sizes = {
    sm: "h-8",
    md: "h-10",
    lg: "h-14",
  };

  return (
    <Link to="/" className="flex items-center gap-2 group">
      <img src={logo} alt="Happy2Live" className={`${sizes[size]} w-auto`} />
      <span className="font-display font-bold text-foreground group-hover:text-primary transition-colors">
        Happy<span className="text-primary">2</span>Live
      </span>
    </Link>
  );
};

export default Logo;
