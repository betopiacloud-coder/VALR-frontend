import { Navigate } from "react-router-dom";
import { useGetLoggedUserQuery } from "../redux/features/baseApi";
import Loading from "../Loading/Loading";

const RouteSecure = ({ children }) => {
  const { data: userInfo, isLoading, isFetching, isError } =
    useGetLoggedUserQuery();

  if (isLoading || isFetching) {
    return <Loading />;
  }

  if (isError || !userInfo) {
    return <Navigate to="/login" replace />;
  }

  const hasPaid = userInfo?.is_active === true;

  return hasPaid ? children : <Navigate to="/active" replace />;
};

export default RouteSecure;
