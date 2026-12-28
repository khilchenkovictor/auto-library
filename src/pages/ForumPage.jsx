import TopicList from '../components/TopicList';
import AddButton from '../components/AddButton';
import PageFrame from '../components/PageFrame';

function ForumPage() {

    return (
        <PageFrame
            title="Форум"
            action={<AddButton label="Створити тему" />}
        >
            <TopicList />
        </PageFrame>
    );
};

export default ForumPage;