import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { registerschema } from "../components/FormSchema/registerschema";
import { zodResolver } from "@hookform/resolvers/zod";
import API from "../components/api";

function Register() {

    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(registerschema)
    });

    const onSubmit1 = async (data) => {
        console.log(data);

        try {
            const response = await API.post("/api/auth/register", data);

            console.log("Backend response:", response.data);

            if (response.data.success === true) {
                alert("Register Success");
                navigate("/");
            } else {
                console.log(response.data);
            }
        }
        catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Registration Failed");
        }
    };

    return (
        <>
            <div className="min-h-screen bg-green-100 flex justify-center items-center">

                <form onSubmit={handleSubmit(onSubmit1)} className="bg-white p-8 rounded-lg shadow-lg w-96">

                    <h1 className="text-2xl font-bold text-center mb-6">
                        Register
                    </h1>

                    <label className="block mb-2 font-medium">
                        Name
                    </label>

                    <input
                        className="w-full border p-2 rounded mb-1"
                        placeholder="Enter your name"
                        type="text"
                        {...register("name")}
                    />

                    <p className="text-red-500 text-sm mb-3">
                        {errors.name?.message}
                    </p>


                    <label className="block mb-2 font-medium">
                        Email
                    </label>

                    <input
                        className="w-full border p-2 rounded mb-1"
                        placeholder="Enter your email"
                        type="email"
                        {...register("email")}
                    />

                    <p className="text-red-500 text-sm mb-3">
                        {errors.email?.message}
                    </p>


                    <label className="block mb-2 font-medium">
                        Password
                    </label>

                    <input
                        className="w-full border p-2 rounded mb-1"
                        placeholder="Enter password"
                        type="password"
                        {...register("password")}
                    />

                    <p className="text-red-500 text-sm mb-3">
                        {errors.password?.message}
                    </p>


                    <label className="block mb-2 font-medium">
                        Age
                    </label>

                    <input
                        className="w-full border p-2 rounded mb-1"
                        placeholder="Enter your age"
                        type="number"
                        {...register("age", { valueAsNumber: true })}
                    />

                    <p className="text-red-500 text-sm mb-3">
                        {errors.age?.message}
                    </p>


                    <button
                        type="submit"
                        className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
                    >
                        Submit
                    </button>

                </form>
            </div>
        </>
    );
}

export default Register;
