import { useEffect, useState } from 'react';
import Section from '../Section';
import sections from '@server/database/section.json';
import './section-list.scss';
import { materialsApi } from '../../api/materials';

function SectionList({ query }) {

    const [counts, setCounts] = useState(null);
    const [countsError, setCountsError] = useState('');

    useEffect(() => {
        let isMounted = true;

        const fetchCounts = async () => {
            try {
                const data = await materialsApi.getCounts();
                if (isMounted) {
                    setCounts(data.counts);
                }
            } catch {
                if (isMounted) {
                    setCountsError('Не вдалося завантажити кількість матеріалів');
                }
            }
        };

        fetchCounts();

        return () => {
            isMounted = false;
        };
    }, []);

    const searchText = query.trim().toLocaleLowerCase('uk-UA');

    const visibleSections = sections.filter((section) =>
        section.title.toLocaleLowerCase('uk-UA').includes(searchText) ||
        section.description.toLocaleLowerCase('uk-UA').includes(searchText)
    );

    return (
        <div className='container main'>
            <div className='content main__content'>
                {countsError && (
                    <p role='alert' className='main__message'>{countsError}</p>
                )}

                <div className='content main__list'>
                    {visibleSections.length === 0 ? (
                        <p className='main__message'>Розділів не знайдено</p>
                    ) : (
                        visibleSections.map((section) => (
                            <Section
                                key={section.id}
                                section={section}
                                count={counts === null ? '—' : (counts[section.id] ?? 0)}
                            />
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default SectionList;