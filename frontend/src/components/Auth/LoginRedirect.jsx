import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const LoginRedirect = ({ onLoginTrigger }) => {
  const navigate = useNavigate();

  useEffect(() => {
    if (onLoginTrigger) {
      onLoginTrigger(); // opens modal
    }

    // Optional: replace URL so it doesn't stay stuck on /login
    navigate("/", { replace: true });
  }, [onLoginTrigger, navigate]);

  return null;
};

export default LoginRedirect;
