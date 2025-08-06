const NavbarLinks = ({ links }) => {
  return (
   <ul className="navbar-links">
      {links.map(link => (
        <li key={link.id}>
          <a href={link.url}>{link.title}</a>
        </li>
      ))}
    </ul>
  );
}

export default NavbarLinks;