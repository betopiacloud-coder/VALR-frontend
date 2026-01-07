import { Navigate, Outlet } from "react-router-dom";
import { useGetLoggedUserQuery } from "../../redux/features/baseApi";

const AdminRouteSecure = ({ allowedRoles = [] }) => {
  const token = localStorage.getItem("access_token");
  const {
    data: loggedInUser,
    isLoading,
    isFetching,
    isError,
  } = useGetLoggedUserQuery(undefined, { skip: !token });

  if (!token) {
    return <Navigate to="/admin_login" replace />;
  }

  if (isLoading || isFetching) {
    return <span className="loading loading-bars loading-md"></span>;
  }

  if (isError || !loggedInUser) {
    return <Navigate to="/admin_login" replace />;
  }

  const resolvedRole = loggedInUser?.role;

  if (allowedRoles.length > 0 && !allowedRoles.includes(resolvedRole)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

export default AdminRouteSecure;
