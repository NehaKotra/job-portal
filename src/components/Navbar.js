import { Link } from "react-router-dom";

function Navbar() {
  return (

    <div className="navbar">

      <h2>Job Portal</h2>

      <div>

        <Link to="/">Home</Link>
        <Link to="/saved">Saved Jobs</Link>
        <Link to="/register">Register</Link>

      </div>

    </div>

  );
}

export default Navbar;