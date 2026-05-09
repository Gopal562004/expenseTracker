import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addExpense } from "../api/expenseServices";

const AddExpense = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        expenseName: "",
        amount: "",
        date: "",
        description: ""
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await addExpense(formData);

            alert("Expense Added");

            setFormData({
                expenseName: "",
                amount: "",
                date: "",
                description: ""
            });

            navigate("/expenses");

        } catch (error) {

            console.log(error);

            alert(error.response.data.message);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">

            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-xl shadow-lg w-full max-w-xl"
            >

                <h1 className="text-3xl font-bold text-center mb-6">
                    Add Expense
                </h1>

                <input
                    type="text"
                    name="expenseName"
                    value={formData.expenseName}
                    placeholder="Expense Name"
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg mb-4"
                />

                <input
                    type="number"
                    name="amount"
                    value={formData.amount}
                    placeholder="Amount"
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
                    value={formData.description}
                    placeholder="Description"
                    rows="4"
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg mb-5"
                />

                <button
                    className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg"
                >
                    Add Expense
                </button>

            </form>
        </div>
    );
};

export default AddExpense;