import './material-list.scss';
import MaterialItem from '../MaterialItem';

function MaterialList({ materials, isLoading, error, actionError, onDownload, onDelete }) {
    
    if (isLoading) {
        return <p className="material-list__status">
            Завантаження матеріалів...
        </p>;
    }

    if (error) {
        return (
            <p
                role='alert'
                className='material-list__status material-list__status--error'
            >
                {error}
            </p>
        );
    }
    
    return (
        <div className="material-list">
            {actionError && (
                <p
                    role='alert'
                    className='material-list__status material-list__status--error'
                >
                    {actionError}
                </p>
            )}

            {materials.length ? (
                materials.map((material) => (
                    <MaterialItem
                        key={material.id}
                        material={material}
                        onDownload={onDownload}
                        onDelete={onDelete}
                    />
                ))
            ) : (
                <p className="material-list__status">У цьому розділі ще немає матеріалів</p>
            )}
        </div>
    );
}

export default MaterialList;
