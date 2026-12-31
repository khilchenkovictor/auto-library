import { useState } from 'react';
import { useSelector } from 'react-redux';
import { forumApi } from '@api/forum';
import './reply-form.scss';

function ReplyForm({ topicId, onReply }) {
    const user = useSelector((state) => state.auth.user);

    const [replyText, setReplyText] = useState('');
    const [replyError, setReplyError] = useState('');
    const [isSending, setIsSending] = useState(false);

    async function handleReply(event) {
        event.preventDefault();
        setReplyError('');
        setIsSending(true);

        try {
            const { reply } = await forumApi.createReply(topicId, replyText.trim());
            onReply(reply);
            setReplyText('');
        } catch (error) {
            setReplyError(error.message || 'Не вдалося надіслати відповідь');
        } finally {
            setIsSending(false);
        }
    }

    if (!user) {
        return <p className="reply-form__status">Увійдіть, щоб залишити відповідь.</p>;
    }

    return (
        <form className="reply-form" onSubmit={handleReply}>
            <textarea
                className="reply-form__textarea"
                placeholder="Ваша відповідь"
                value={replyText}
                onChange={(event) => setReplyText(event.target.value)}
                required
                maxLength={2000}
                disabled={isSending}
            />

            {replyError && <p role="alert" className="reply-form__error">{replyError}</p>}

            <div className="reply-form__actions">
                <button type="submit" className="reply-form__button" disabled={isSending}>
                    {isSending ? 'Надсилання...' : 'Відповісти'}
                </button>
            </div>
        </form>
    );
}

export default ReplyForm;
