import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Users from "./pages/Users";
import AddUser from "./pages/AddUser";

function App() {
  return (
    <Router>
      <nav style={{ padding: 20 }}>
        <Link to="/">Home</Link>{" | "}
        <Link to="/users">Users</Link>{" | "}
        <Link to="/add-user">Add User</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="/add-user" element={<AddUser />} />
      </Routes>
    </Router>
  );
}

export default App;
