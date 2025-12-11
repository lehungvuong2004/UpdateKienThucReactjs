import "./header.css"
import { Link , NavLink } from "react-router-dom";
const Header = () => {
  return (
    <header>
      <ul>
        <li>
          <NavLink to="/">
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/user">user</NavLink>
        </li>
        <li>
          <NavLink to="/product">product</NavLink>
        </li>
        
      </ul>
    </header>
  );
};
export default Header;
