import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const RoleRoute = ({ roles, children }) => {

    const { role } = useSelector(
        (state) => state.auth
    );

    if (!roles.includes(role)) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
};

export default RoleRoute;