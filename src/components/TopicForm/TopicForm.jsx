import { useState } from 'react';
import { useNavigate } from 'react-router';
import { forumApi } from '@api/forum';
import './topic-form.scss';

const MAX_FILES = 5;
const MAX_FILE_SIZE = 20 * 1024 * 1024;

function TopicForm() {
    const navigate = useNavigate();

    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');
    const [files, setFiles] = useState([]);
    const [error, setError] = useState('');
    const [isPublishing, setIsPublishing] = useState(false);

    function handleFilesChange(event) {
        const selected = Array.from(event.target.files);

        if (selected.length > MAX_FILES) {
            setError(`Можна прикріпити не більше ${MAX_FILES} файлів`);
            setFiles([]);
            event.target.value = '';
            return;
        }

        if (selected.some((file) => file.size > MAX_FILE_SIZE)) {
            setError('Кожен файл має бути не більше 20 МБ');
            setFiles([]);
            event.target.value = '';
            return;
        }

        setError('');
        setFiles(selected);
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');
        setIsPublishing(true);

        try {
            const { topic } = await forumApi.createTopic({
                title: title.trim(),
                body: body.trim(),
                files,
            });
            navigate(`/forum/${topic.id}`);
        } catch (error) {
            setError(error.message || 'Не вдалося створити тему');
            setIsPublishing(false);
        }
    }

    return (
        <form className="topic-form" onSubmit={handleSubmit}>
            <input
                className="topic-form__input"
                placeholder="Назва теми"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                required
                minLength={3}
                maxLength={120}
                disabled={isPublishing}
            />

            <textarea
                className="topic-form__input topic-form__textarea"
                placeholder="Опишіть ваше питання"
                value={body}
                onChange={(event) => setBody(event.target.value)}
                required
                maxLength={2000}
                disabled={isPublishing}
            />

            <input
                className="topic-form__file-input"
                type="file"
                multiple
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.zip,.rar"
                onChange={handleFilesChange}
                disabled={isPublishing}
            />

            {files.length > 0 && (
                <ul className="topic-form__files">
                    {files.map((file) => (
                        <li key={file.name} className="topic-form__file">{file.name}</li>
                    ))}
                </ul>
            )}

            {error && <p role="alert" className="topic-form__error">{error}</p>}

            <div className="topic-form__actions">
                <button
                    type="button"
                    className="topic-form__button topic-form__button--secondary"
                    onClick={() => navigate('/forum')}
                    disabled={isPublishing}
                >
                    Скасувати
                </button>
                <button type="submit" className="topic-form__button" disabled={isPublishing}>
                    {isPublishing ? 'Публікація...' : 'Опублікувати'}
                </button>
            </div>
        </form>
    );
}

export default TopicForm;
