import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import TopicList from '../components/TopicList';
import AddButton from '../components/AddButton';
import PageFrame from '../components/PageFrame';
import { forumApi } from '@api/forum';

function ForumPage() {
    const navigate = useNavigate();
    const user = useSelector((state) => state.auth.user);

    const [topics, setTopics] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        forumApi.getTopics()
            .then((data) => setTopics(data.topics))
            .catch((error) => setError(error.message || 'Не вдалося завантажити теми'))
            .finally(() => setIsLoading(false));
    }, []);

    return (
        <PageFrame
            title="Форум"
            action={
                <AddButton
                    label="Створити тему"
                    onClick={() => navigate(user ? '/forum/new' : '/auth')}
                />
            }
        >
            <TopicList topics={topics} isLoading={isLoading} error={error} />
        </PageFrame>
    );
};

export default ForumPage;