import "./Header.css";
import Link from "next/link";

export default function Header() {
  return (
    <header className="header">
      <div className="nav-left">
        <Link href="/" className="logo">
          <span className="mini-escudo">SP</span>
          Filmes do Amaral
        </Link>
      </div>
      <nav className="nav-right">
        <ul>
          <li><Link href="/">Filmes</Link></li>
          <li><Link href="/filmes/criar">Novo Filme</Link></li>
        </ul>
      </nav>
    </header>
  );
}
