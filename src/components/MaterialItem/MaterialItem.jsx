import { useSelector } from 'react-redux';
import { FaDownload, FaTrashCan } from 'react-icons/fa6';
import {
    FaFile, FaFilePdf, FaFileWord, FaFileImage, FaFileZipper,
} from 'react-icons/fa6';
import { useState } from 'react';
import { LuCheck, LuX } from 'react-icons/lu';
import './material-item.scss';

const fileIcons = {
    pdf: FaFilePdf,
    doc: FaFileWord,
    docx: FaFileWord,
    jpg: FaFileImage,
    jpeg: FaFileImage,
    png: FaFileImage,
    zip: FaFileZipper,
    rar: FaFileZipper,
};

function MaterialItem({ material, onDownload, onDelete }) {

    const [isConfirming, setIsConfirming] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState('');

    const user = useSelector((state) => state.auth.user);
    const isOwner = user?.id === material.authorId;

    const extension = material.fileName.split('.').pop().toLowerCase();
    const Icon = fileIcons[extension] ?? FaFile;

    async function confirmDelete() {
        setDeleteError('');
        setIsDeleting(true);

        try {
            await onDelete(material);
        } catch (error) {
            setDeleteError(error.message || 'Не вдалося видалити матеріал');
        } finally {
            setIsDeleting(false);
        }
    }

    function cancelDelete() {
        setIsConfirming(false);
        setDeleteError('');
    }

    return (
        <article className="material-item">
            <Icon className="material-item__icon" />
            <div>
                <h2 className="material-item__title">
                    {material.title}
                </h2>
                <p className="material-item__file">
                    {material.fileName}
                </p>
                {deleteError && (
                    <p role="alert" className="material-item__error">
                        {deleteError}
                    </p>
                )}
            </div>

            {user && (
                <div className="material-item__actions">
                    <button
                        type="button"
                        className="material-item__button"
                        aria-label={`Завантажити ${material.fileName}`}
                        title="Завантажити"
                        onClick={() => onDownload?.(material)}
                    >
                        <FaDownload />
                    </button>

                    {isOwner && (
                        isConfirming ? (
                            <>
                                <button
                                    type="button"
                                    className="material-item__button material-item__button--confirm"
                                    aria-label={`Підтвердити видалення ${material.fileName}`}
                                    title="Підтвердити видалення"
                                    onClick={confirmDelete}
                                    disabled={isDeleting}
                                >
                                    <LuCheck aria-hidden="true" />
                                </button>

                                <button
                                    type="button"
                                    className="material-item__button"
                                    aria-label={`Скасувати видалення ${material.fileName}`}
                                    title="Скасувати видалення"
                                    onClick={cancelDelete}
                                    disabled={isDeleting}
                                >
                                    <LuX aria-hidden="true" />
                                </button>
                            </>
                        ) : (
                            <button
                                type="button"
                                className="material-item__button material-item__button--delete"
                                aria-label={`Видалити ${material.fileName}`}
                                title="Видалити"
                                onClick={() => {
                                    setDeleteError('');
                                    setIsConfirming(true);
                                }}
                            >
                                <FaTrashCan aria-hidden="true" />
                            </button>
                        )
                    )}
                </div>
            )}
        </article>
    );
}

export default MaterialItem;