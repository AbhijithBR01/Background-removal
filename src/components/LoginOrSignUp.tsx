import { useState } from "react";
import { LoginForm } from "./LoginForm";
import { SignUpForm } from "./SignUpForm";

const LoginOrSignUp = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return isLoggedIn ? (
    <LoginForm switchToSignUp={() => setIsLoggedIn(false)} />
  ) : (
    <SignUpForm switchToLogin={() => setIsLoggedIn(true)} />
  );
};

export default LoginOrSignUp;
