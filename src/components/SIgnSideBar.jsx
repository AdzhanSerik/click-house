import { useState } from "react";

export default function SignSideBar({ openSign, onCloseSign }) {
    const [isLogin, setIsLogin] = useState(true);
    const toggleForm = () => {
        setIsLogin(!isLogin);
    };


    const handleSubmit = (e) => {
        e.preventDefault();
        // Here you would handle the form submission logic, e.g., API calls
        console.log(isLogin ? "Logging in..." : "Registering...");
        // navigate to another page or close the sidebar on success
    };

    return (
        <div
            className={`bg-white w-[350px] fixed top-0 right-0 h-screen shadow-md transform transition-transform duration-300 ease-in-out z-5
        ${openSign ? "translate-x-0" : "translate-x-full"}`}
        >
            <header className="flex flex-col">
                <div className="flex justify-end p-5 mr-3">
                    <img
                        onClick={onCloseSign}
                        src="./X.svg"
                        alt="Close"
                        className="cursor-pointer"
                    />

                </div>

                <div className="flex flex-col p-5 gap-2 mx-5">
                    <h2 className="text-2xl font-bold mb-4">
                        {isLogin ? "Войти в аккаунт" : "Создать аккаунт"}
                    </h2>
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <input
                            type="text"
                            placeholder="Email/Телефон"
                            className="bg-white w-full border-none rounded-full p-3 outline-none shadow-md"
                            required
                        />
                        {!isLogin && (
                            <input
                                type="text"
                                placeholder="Имя пользователя"
                                className="bg-white w-full border-none rounded-full p-3 outline-none shadow-md"
                                required
                            />
                        )}
                        <input
                            type="password"
                            placeholder="Пароль"
                            className="bg-white w-full border-none rounded-full p-3 outline-none shadow-md"
                            required
                        />
                        <button
                            type="submit"
                            className="bg-[#FF8A1E] text-white p-2 rounded hover:bg-[#ba6312] transition-colors rounded-full"
                        >
                            {isLogin ? "Войти" : "Зарегистрироваться"}
                        </button>
                    </form>
                    <div className="mt-4 text-center">
                        <button onClick={toggleForm} className="text-blue-600 hover:underline">
                            {isLogin ? "Нет аккаунта? Зарегистрируйтесь" : "Уже есть аккаунт? Войдите"}
                        </button>
                    </div>
                </div>
            </header>
        </div>
    );
}