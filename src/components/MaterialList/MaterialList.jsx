import './material-list.scss';
import MaterialItem from '../MaterialItem';

function MaterialList() {
    return (
        <div className="material-list">
            <MaterialItem
                material={{
                    title: 'Інструкція з ремонту',
                    fileName: 'instruction.pdf',
                }}
            />
        </div>
    );
}

export default MaterialList;