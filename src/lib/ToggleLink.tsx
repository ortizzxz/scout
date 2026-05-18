function ToggleLink({ isSignup, setIsSignup }) {
  return (
    <p className="text-sm text-center mt-4 text-gray-600">
      {isSignup ? "Already have an account?" : "Not registered?"}{" "}
      <button
        type="button"
        onClick={() => setIsSignup(!isSignup)}
        className="text-blue-600 hover:underline font-medium"
      >
        {isSignup ? "Login" : "Sign up"}
      </button>
    </p>
  );
}

export default ToggleLink;