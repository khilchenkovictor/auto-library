import Topic from '../Topic';
import './topic-list.scss';

function TopicList({ topics, isLoading, error }) {
    if (isLoading) {
        return <p className="topic-list__status">Завантаження тем...</p>;
    }

    if (error) {
        return (
            <p role="alert" className="topic-list__status topic-list__status--error">
                {error}
            </p>
        );
    }

    if (!topics.length) {
        return <p className="topic-list__status">Тем ще немає</p>;
    }

    return (
        <div className="topic-list">
            {topics.map((topic) => (
                <Topic key={topic.id} topic={topic} />
            ))}
        </div>
    );
}

export default TopicList;