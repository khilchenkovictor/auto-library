import { useSelector } from 'react-redux';
import { FaDownload, FaTrashCan } from 'react-icons/fa6';
import {
    FaFile, FaFilePdf, FaFileWord, FaFileImage, FaFileZipper,
} from 'react-icons/fa6';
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

    const user = useSelector((state) => state.auth.user);
    const isOwner = user?.id === material.authorId;

    const extension = material.fileName.split('.').pop().toLowerCase();
    const Icon = fileIcons[extension] ?? FaFile;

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
            </div>

            {user && (
                <div className="material-item__actions">
                    <button
                        type="button"
                        className="material-item__button"
                        aria-label={`Завантажити ${material.fileName}`}
                        title="Завантажити"
                        onClick={() => onDownload?.(material.id)}
                    >
                        <FaDownload />
                    </button>

                    {isOwner && (
                        <button
                            type="button"
                            className="material-item__button material-item__button--delete"
                            aria-label={`Видалити ${material.fileName}`}
                            title="Видалити"
                            onClick={() => onDelete?.(material.id)}
                        >
                            <FaTrashCan />
                        </button>
                    )}
                </div>
            )}
        </article>
    );
}

export default MaterialItem;