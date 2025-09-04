import "./Navbar.css";
import { Github } from "lucide-react";

 function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Smoothy</div>
      <div className="links">
        <a href="#features">Features</a>
        <a
          href="https://github.com/your-username"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github size={24} />
        </a>
      </div>
    </nav>
  );
}
export default Navbar;