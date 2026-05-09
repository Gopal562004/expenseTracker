import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ activeLink }) => {

    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    const linkClass = (name) =>
        `text-[13px] hover:underline ${
            activeLink === name ? "text-green-700 font-semibold" : "text-green-500"
        }`;

    return (
        <div className="bg-white border-b border-gray-200 px-5 py-2.5 flex justify-between items-center">
            <Link to="/dashboard" className="text-base font-bold text-gray-700">
                Expense Tracker
            </Link>
            <div className="flex items-center gap-4">
                <Link to="/dashboard" className={linkClass("home")}>
                    Home
                </Link>
                <Link to="/add-expense" className={linkClass("add")}>
                    Add Expense
                </Link>
                <Link to="/expenses" className={linkClass("list")}>
                    Expense List
                </Link>
                <button
                    onClick={handleLogout}
                    className="bg-red-500 hover:bg-red-600 text-white text-[13px] px-3.5 py-1.5 rounded transition-colors"
                >
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Navbar;