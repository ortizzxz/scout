import { useState } from "react";
import ToggleLink from "../lib/ToggleLink";
import Login from "./Login";
import Signup from "./Signup";
import AuthLayout from "../lib/AuthLayout";

function AuthPage() {
  const [isSignup, setIsSignup] = useState(false);

  return (
    <AuthLayout>

      {isSignup ? <Signup /> : <Login />}

      <ToggleLink
        isSignup={isSignup}
        setIsSignup={setIsSignup}
      />

    </AuthLayout>
  );
}

export default AuthPage;