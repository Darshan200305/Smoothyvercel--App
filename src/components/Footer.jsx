import "./Footer.css";
import { Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Smoothy — made with ❤️</p>
      <a
        href="https://github.com/your-username"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Github size={24} />
      </a>
    </footer>
  );
}



