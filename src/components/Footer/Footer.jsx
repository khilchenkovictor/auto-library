import { FaTelegramPlane } from "react-icons/fa";
import { BsChat } from "react-icons/bs";
import './footer.scss';

function Footer() {

    const actualYear = new Date().getFullYear();

    return(
        <footer className='container footer'>
            <div className='content footer__content'>
                <div className='footer__links'>
                    <ul className='footer__info'>
                        <li className='footer__item'>
                            <button type='button' className='footer__link' disabled>
                                <FaTelegramPlane />
                                <span className='footer__text'>Чат спільноти</span>
                            </button>
                        </li>
                        <li className='footer__item'>
                            <button type='button' className='footer__link' disabled>
                                <BsChat />
                                <span className='footer__text'>Адміністратор</span>
                            </button>
                        </li>
                    </ul>
                </div>
                <p className='footer__rights'>
                    &copy; {actualYear} Усі права захищено.
                </p>
            </div>
        </footer>
    );
};

export default Footer;