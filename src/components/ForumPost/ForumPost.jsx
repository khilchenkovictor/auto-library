import { formatDate } from '@utils/formatDate';
import './forum-post.scss';

function ForumPost({ post }) {
    return (
        <article className="forum-post">
            <p className="forum-post__meta">
                {post.author.username} · {formatDate(post.createdAt)}
            </p>
            <p className="forum-post__body">{post.body}</p>

            {post.attachments?.length > 0 && (
                <ul className="forum-post__files">
                    {post.attachments.map((file) => (
                        <li key={file.id}>
                            <a className="forum-post__file" href={`/api/forum/attachments/${file.id}`}>
                                {file.fileName}
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </article>
    );
}

export default ForumPost;
