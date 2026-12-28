import { useParams } from 'react-router';
import sections from '@server/database/section.json';
import NotFoundPage from './NotFoundPage';
import AddButton from '../components/AddButton';
import MaterialList from '../components/MaterialList';
import PageFrame from '../components/PageFrame';

function MaterialPage() {
    const { sectionId } = useParams();
    const section = sections.find((item) => item.id === sectionId);

    if (!section) return <NotFoundPage />;

    return (
        <PageFrame
            title={section.title}
            action={<AddButton label="Додати матеріал" />}
        >
            <MaterialList />
        </PageFrame>
    );
}

export default MaterialPage;