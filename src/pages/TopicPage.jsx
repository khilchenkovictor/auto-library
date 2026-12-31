import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import PageFrame from '../components/PageFrame';
import TopicDetails from '../components/TopicDetails';
import ReplyForm from '../components/ReplyForm';
import NotFoundPage from './NotFoundPage';
import { forumApi } from '@api/forum';

function TopicPage() {
    const { topicId } = useParams();

    const [topic, setTopic] = useState(null);
    const [loadError, setLoadError] = useState('');
    const [isNotFound, setIsNotFound] = useState(false);

    useEffect(() => {
        forumApi.getTopic(topicId)
            .then((data) => setTopic(data.topic))
            .catch((error) => {
                if (error.status === 404) setIsNotFound(true);
                else setLoadError(error.message || 'Не вдалося завантажити тему');
            });
    }, [topicId]);

    function handleReply(reply) {
        setTopic((prev) => ({ ...prev, replies: [...prev.replies, reply] }));
    }

    if (isNotFound) return <NotFoundPage />;

    return (
        <PageFrame title={topic?.title ?? 'Форум'}>
            <TopicDetails topic={topic} isLoading={!topic && !loadError} error={loadError} />
            {topic && <ReplyForm topicId={topicId} onReply={handleReply} />}
        </PageFrame>
    );
}

export default TopicPage;
