import { Link } from 'react-router';
import { formatDate } from '@utils/formatDate';
import './topic.scss';

function Topic({ topic }) {
    return (
        <Link className="topic" to={`/forum/${topic.id}`}>
            <h2 className="topic__title">{topic.title}</h2>
            <p className="topic__meta">
                {topic.author.username} · {formatDate(topic.createdAt)} · Відповідей: {topic._count.replies}
            </p>
        </Link>
    );
}

export default Topic;