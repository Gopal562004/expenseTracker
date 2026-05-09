import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getExpenseById, updateExpense } from "../api/expenseServices";

const EditExpense = ()=>{

    const navigate = useNavigate();
    const { id } = useParams();

    const [formData,setFormData] = useState({
        expenseName:"",
        amount:"",
        date:"",
        description:""
    });

    useEffect(() => {
        fetchExpense();
    }, []);

    const fetchExpense = async () => {
        try {
            const res = await getExpenseById(id);
            const expense = res.data.expense;
            // Format date to YYYY-MM-DD for input type="date"
            const formattedDate = expense.date ? new Date(expense.date).toISOString().split('T')[0] : "";
            
            setFormData({
                expenseName: expense.expenseName,
                amount: expense.amount,
                date: formattedDate,
                description: expense.description || ""
            });
        } catch (error) {
            console.log(error);
            alert("Failed to fetch expense details");
        }
    };

    const handleChange = (e)=>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        });
    };

    const handleSubmit = async(e)=>{

        e.preventDefault();

        try {

            await updateExpense(id, formData);

            alert("Expense Updated");

            navigate("/expenses");

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message || "An error occurred"
            );
        }
    };

    return(
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-xl shadow-lg w-full max-w-xl"
            >

                <h1 className="text-3xl font-bold text-center mb-6">
                    Edit Expense
                </h1>

                <input
                    type="text"
                    name="expenseName"
                    placeholder="Expense Name"
                    value={formData.expenseName}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg mb-4"
                />

                <input
                    type="number"
                    name="amount"
                    placeholder="Amount"
                    value={formData.amount}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg mb-4"
                />

                <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg mb-4"
                />

                <textarea
                    name="description"
                    placeholder="Description"
                    rows="4"
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg mb-5"
                />

                <button
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg"
                >
                    Update Expense
                </button>

            </form>
        </div>
    );
};

export default EditExpense;