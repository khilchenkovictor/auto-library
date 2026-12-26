import { useSelector } from 'react-redux';
import { Navigate } from 'react-router';
import UserProfile from "../components/UserProfile";

function ProfilePage() {

    const { user, isLoading } = useSelector((state) => state.auth);

    if (isLoading) {
        return <p>Завантаження профілю...</p>;
    }

    if (!user) {
        return <Navigate to='/auth' replace />;
    }

    return (
        <UserProfile 
            user={user}
        />
    );
};

export default ProfilePage;