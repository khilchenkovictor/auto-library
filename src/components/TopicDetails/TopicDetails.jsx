import ForumPost from '../ForumPost';
import './topic-details.scss';

function TopicDetails({ topic, isLoading, error }) {
    if (isLoading) {
        return <p className="topic-details__status">Завантаження теми...</p>;
    }

    if (error) {
        return (
            <p role="alert" className="topic-details__status topic-details__status--error">
                {error}
            </p>
        );
    }

    return (
        <div className="topic-details">
            <ForumPost post={topic} />
            <h2 className="topic-details__subtitle">Відповіді ({topic.replies.length})</h2>
            {topic.replies.map((reply) => (
                <ForumPost key={reply.id} post={reply} />
            ))}
        </div>
    );
}

export default TopicDetails;
