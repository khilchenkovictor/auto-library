import Section from '../Section'
import sections from '@server/database/section.json';
import './section-list.scss';

function SectionList() {

    return (
        <div className='container main'>
            <div className='content main__content'>
                <div className='content main__list'>
                    {sections.map((section) => (
                        <Section key={section.id} section={section} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SectionList;