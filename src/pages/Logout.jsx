import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { logout } from "../features/authSlice";
import { useNavigate } from "react-router-dom";

function Logout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    // clear user from redux + localStorage
    dispatch(logout());

    // redirect to login page
    navigate("/login");
  }, [dispatch, navigate]);

  return <h2>Logging out...</h2>;
}

export default Logout;