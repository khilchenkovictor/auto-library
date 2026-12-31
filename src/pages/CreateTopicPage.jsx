import { useSelector } from 'react-redux';
import { Navigate } from 'react-router';
import PageFrame from '../components/PageFrame';
import TopicForm from '../components/TopicForm';

function CreateTopicPage() {
    const { user, isLoading } = useSelector((state) => state.auth);

    if (isLoading) return <p>Завантаження...</p>;
    if (!user) return <Navigate to="/auth" replace />;

    return (
        <PageFrame title="Нова тема">
            <TopicForm />
        </PageFrame>
    );
}

export default CreateTopicPage;
