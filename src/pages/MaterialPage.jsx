import { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router';
import { useSelector } from 'react-redux';
import sections from '@server/database/section.json';
import NotFoundPage from './NotFoundPage';
import AddButton from '../components/AddButton';
import MaterialList from '../components/MaterialList';
import PageFrame from '../components/PageFrame';
import { materialsApi } from '../api/materials';
import { saveFile } from '../utils/saveFile';

function MaterialPage() {
    const { sectionId } = useParams();
    const section = sections.find((item) => item.id === sectionId);
    const user = useSelector((state) => state.auth.user);

    const [result, setResult] = useState({ sectionId: null, materials: [], error: '' });
    const fileInputRef = useRef(null);
    const [isUploading, setIsUploading] = useState(false);
    const isLoading = result.sectionId !== sectionId;
    const [actionError, setActionError] = useState('');

    useEffect(() => {
        if (!section) return;

        let isActive = true;

        materialsApi.getBySection(section.id)
            .then((data) => {
                if (isActive) setResult({ sectionId: section.id, materials: data.materials, error: '' });
            })
            .catch((error) => {
                if (isActive) setResult({ sectionId: section.id, materials: [], error: error.message });
            });

        return () => {
            isActive = false;
        };
    }, [section]);

    if (!section) return <NotFoundPage />;

    function handleUploaded(material) {
        setResult((prev) => ({
            ...prev,
            materials: [material, ...prev.materials],
        }));
        setActionError('');
    }

    async function handleDownload(material) {
        setActionError('');

        try {
            const blob = await materialsApi.download(material.id);
            saveFile(blob, material.fileName);
        } catch (error) {
            setActionError(error.message || 'Не вдалося завантажити файл');
        }
    }

    async function handleFileSelected(event) {
        const file = event.target.files?.[0];
        event.target.value = '';

        if (!file) return;

        setActionError('');

        if (file.size > 100 * 1024 * 1024) {
            setActionError('Розмір файлу не може перевищувати 100 МБ');
            return;
        }

        setIsUploading(true);

        try {
            const { material } = await materialsApi.upload({
                sectionId: section.id,
                file,
            });
            handleUploaded(material);
        } catch (error) {
            setActionError(error.message || 'Не вдалося завантажити файл');
        } finally {
            setIsUploading(false);
        }
    }

    async function handleDelete(material) {
        await materialsApi.remove(material.id);

        setResult((prev) => ({
            ...prev,
            materials: prev.materials.filter((item) => item.id !== material.id),
        }));
    }

    return (
        <PageFrame
            title={section.title}
            action={user && (
                <AddButton
                    label={isUploading ? 'Завантаження...' : 'Додати матеріал'}
                    onClick={() => {
                        if (!isUploading) fileInputRef.current?.click();
                    }}
                />
            )}
        >
            {user && (
                <input
                    ref={fileInputRef}
                    type="file"
                    hidden
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.zip,.rar"
                    disabled={isUploading}
                    onChange={handleFileSelected}
                />
            )}

            {actionError && (
                <p role="alert" className="material-page__error">
                    {actionError}
                </p>
            )}

            <MaterialList
                materials={result.materials}
                isLoading={isLoading}
                error={result.error}
                onDownload={handleDownload}
                onDelete={handleDelete}
            />
        </PageFrame>
    );
}

export default MaterialPage;