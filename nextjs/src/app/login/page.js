"use client";

import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";

const AuthPage = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <LoginForm />
    </section>
  );
};

export default AuthPage;
