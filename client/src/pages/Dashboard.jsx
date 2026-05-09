// import { Link,useNavigate } from "react-router-dom";

// const Dashboard = ()=>{

//     const navigate = useNavigate();



//     const handleLogout = ()=>{

//         localStorage.removeItem("token");

//         navigate("/");
//     };



//     return(
//         <div className="min-h-screen bg-gray-100 p-10">

//             <div className="bg-white p-10 rounded-xl shadow-lg">

//                 <div className="flex justify-between items-center mb-8">

//                     <h1 className="text-4xl font-bold">
//                         Expense Tracker
//                     </h1>

//                     <button
//                         onClick={handleLogout}
//                         className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
//                     >
//                         Logout
//                     </button>

//                 </div>

//                 <div className="flex gap-5">

//                     <Link
//                         to="/add-expense"
//                         className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg"
//                     >
//                         Add Expense
//                     </Link>

//                     <Link
//                         to="/expenses"
//                         className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg"
//                     >
//                         View Expenses
//                     </Link>

//                 </div>

//             </div>
//         </div>
//     );
// };

// export default Dashboard;

import { Link, useNavigate } from "react-router-dom";

const Dashboard = () => {

    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-start justify-center p-5">
            <div className="bg-white border border-gray-200 rounded p-4 w-full max-w-2xl">

                <h1 className="text-2xl font-bold text-center text-gray-800 mb-3">
                    Welcome to Expense Tracker
                </h1>

                <div className="text-center mb-3">
                    <Link
                        to="/add-expense"
                        className="text-green-500 text-[13px] mx-3 hover:underline"
                    >
                        Add Expense
                    </Link>
                    <Link
                        to="/expenses"
                        className="text-green-500 text-[13px] mx-3 hover:underline"
                    >
                        Expense List
                    </Link>
                </div>

                <p className="text-xs text-gray-700 mb-4">
                    Track and manage your expenses effectively. Use the navigation links to add new expenses or view your expense history.
                </p>

                <div className="text-center">
                    <button
                        onClick={handleLogout}
                        className="bg-red-500 hover:bg-red-600 text-white text-[13px] px-5 py-1.5 rounded transition-colors"
                    >
                        Logout
                    </button>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;