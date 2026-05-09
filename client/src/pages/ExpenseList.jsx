// import { useEffect,useState } from "react";
// import { Link } from "react-router-dom";
// import { getExpenses, deleteExpense } from "../api/expenseServices";

// const ExpenseList = ()=>{

//     const [expenses,setExpenses] = useState([]);

//     useEffect(()=>{

//         fetchExpenses();

//     },[]);



//     const fetchExpenses = async()=>{

//         try {

//             const res = await getExpenses();

//             setExpenses(
//                 res.data.expenses
//             );

//         } catch (error) {

//             console.log(error);
//         }
//     };



//     const handleDelete = async(id)=>{

//         try {

//             await deleteExpense(id);

//             fetchExpenses();

//         } catch (error) {

//             console.log(error);
//         }
//     };



//     return(
//         <div className="min-h-screen bg-gray-100 p-10">

//             <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg">

//                 <h1 className="text-3xl font-bold text-center mb-8">
//                     Expense List
//                 </h1>

//                 {
//                     expenses.map((expense)=>(

//                         <div
//                             key={expense._id}
//                             className="border-b py-5"
//                         >

//                             <h2 className="text-xl font-semibold text-green-600">
//                                 {expense.expenseName}
//                             </h2>

//                             <p className="mt-2">
//                                 Amount : ₹{expense.amount}
//                             </p>

//                             <p>
//                                 Date :
//                                 {" "}
//                                 {new Date(
//                                     expense.date
//                                 ).toLocaleDateString()}
//                             </p>

//                             <p className="mb-3">
//                                 {expense.description}
//                             </p>

//                             <div className="flex gap-4">
//                                 <Link
//                                     to={`/edit-expense/${expense._id}`}
//                                     className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
//                                 >
//                                     Edit
//                                 </Link>
//                                 <button
//                                     onClick={()=>
//                                         handleDelete(expense._id)
//                                     }
//                                     className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
//                                 >
//                                     Delete
//                                 </button>
//                             </div>

//                         </div>
//                     ))
//                 }

//             </div>
//         </div>
//     );
// };

// export default ExpenseList;
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getExpenses, deleteExpense } from "../api/expenseServices";
import Navbar from "../components/Navbar";

const ExpenseList = () => {

    const [expenses, setExpenses] = useState([]);

    useEffect(() => {

        fetchExpenses();

    }, []);



    const fetchExpenses = async () => {

        try {

            const res = await getExpenses();

            setExpenses(
                res.data.expenses
            );

        } catch (error) {

            console.log(error);
        }
    };



    const handleDelete = async (id) => {

        try {

            await deleteExpense(id);

            fetchExpenses();

        } catch (error) {

            console.log(error);
        }
    };



    return (
        <div className="min-h-screen bg-gray-100">

            <Navbar activeLink="list" />

            <div className="flex justify-center p-5">
                <div className="bg-gray-100 rounded p-5 w-full max-w-2xl">
                    <div className="bg-white border border-gray-200 rounded p-6">

                        <h2 className="text-lg font-bold text-center text-gray-700 mb-5">
                            Expense List
                        </h2>

                        {
                            expenses.length === 0 ? (

                                <p className="text-center text-gray-400 text-[13px] py-5">
                                    No expenses found.
                                </p>

                            ) : (

                                expenses.map((expense) => (

                                    <div
                                        key={expense._id}
                                        className="pb-3 mb-3 border-b border-gray-100 last:border-b-0 last:mb-0"
                                    >

                                        <p className="text-green-500 font-bold text-sm mb-1">
                                            {expense.expenseName}
                                        </p>

                                        <p className="text-xs text-gray-800 mb-0.5">
                                            <strong>Amount:</strong> ₹{expense.amount}
                                        </p>

                                        <p className="text-xs text-gray-800 mb-2">
                                            <strong>Date:</strong>{" "}
                                            {new Date(
                                                expense.date
                                            ).toLocaleDateString()}
                                        </p>

                                        <p className="text-xs text-gray-500 mb-2 italic">
                                            {expense.description}
                                        </p>

                                        <div className="flex gap-2">

                                            <Link
                                                to={`/edit-expense/${expense._id}`}
                                                className="text-xs px-3 py-1 border border-green-500 text-green-500 bg-white rounded hover:bg-green-50 transition-colors"
                                            >
                                                Edit
                                            </Link>

                                            <button
                                                onClick={() =>
                                                    handleDelete(expense._id)
                                                }
                                                className="text-xs px-3 py-1 border border-red-500 text-red-500 bg-white rounded hover:bg-red-50 transition-colors"
                                            >
                                                Delete
                                            </button>

                                        </div>

                                    </div>
                                ))
                            )
                        }

                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExpenseList;