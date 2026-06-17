import { Link } from "react-router-dom";
import { IoIosHome, IoMdGitCompare } from "react-icons/io";
import { SiHearth } from "react-icons/si";
const Header = () => {
  return (
    <header
      style={{
        backgroundColor: 'var(--felt-surface)',
        padding: '16px 32px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid var(--felt-secondary)',
      }}
    >
      {/* Logo */}
      <div
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '1.5rem',
          fontWeight: 700,
          color: 'var(--felt-primary)',
          letterSpacing: '-0.02em',
        }}
      >
        Nexus  <span style={{ color: 'var(--felt-tertiary)' }}>Gaming </span>
      </div>

      {/* Navigation */}
      <nav>
        <ul
          style={{
            display: 'flex',
            listStyle: 'none',
            gap: '24px',
            margin: 0,
            padding: 0,
            fontFamily: "'Lora', serif",
            fontSize: '0.9rem',
            color: 'var(--felt-primary)',
          }}
        >
          <li style={{ cursor: 'pointer' }}><Link to="/" style={{
            textDecoration: "none",
            color: "inherit"
          }}><IoIosHome style={{ fontSize: "30px" }} />
            <br />
            Home</Link></li>

          {/* <li style={{ cursor: 'pointer' }}>  <Link to="/collections">Collections</Link></li> */}
          <li style={{ cursor: 'pointer' }}>  <Link style={{
            textDecoration: "none",
            color: "inherit",
            fontSize: "22px",
          }} to="/wishlist">📌

            <br />       <p style={{ fontSize: "16px" }}> pin </p>
          </Link></li>

          <li style={{ cursor: 'pointer' }}> <Link style={{
            textDecoration: "none",
            color: "inherit",

          }} to="/favorites"><
              SiHearth style={{ fontSize: "30px" }} />
            <br />
            <p style={{ fontSize: "16px" }}> Favorite</p>
          </Link></li>

          <li style={{ cursor: 'pointer' }}> <Link style={{
            textDecoration: "none",
            color: "inherit"
          }} to="/compare"><IoMdGitCompare style={{ fontSize: "30px" }} />
            <br />Compare
          </Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
