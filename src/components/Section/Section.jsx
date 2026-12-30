import './section.scss';
import {
    FaBus, FaCircleInfo, FaTruck, FaVanShuttle,
    FaStore, FaCarSide, FaScrewdriverWrench, FaWrench,
    FaBullhorn, FaMicrochip, FaGraduationCap, FaTruckMonster,
} from 'react-icons/fa6';

const icons = {
    FaBus, FaCircleInfo, FaTruck, FaVanShuttle,
    FaStore, FaCarSide, FaScrewdriverWrench, FaWrench,
    FaBullhorn, FaMicrochip, FaGraduationCap, FaTruckMonster,
};
import { Link } from 'react-router';

function Section({ section, count }) {

    const Icon = icons[section.icon] ?? FaCircleInfo;

    return (
        <Link 
            className="section" 
            to={`/sections/${section.id}`}
        >
            <div className='section__square'>
                <Icon className="section__square-icon" />
            </div>
            <div className='section__text'>
                <h2 className='section__title'>
                    {section.title}
                </h2>
                <span className='section__description'>
                    {section.description}
                </span>
            </div>
            <div className='section__counter'>
                Матеріалів: {count}
            </div>
            <div className='section__arrow'>
                <div className='section__arrow-icon'></div>
            </div>
        </Link>
    );
};

export default Section;