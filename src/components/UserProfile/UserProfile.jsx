import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import { logoutUser } from '@/store/authSlice';
import { VscKey } from "react-icons/vsc";
import { FiCamera } from "react-icons/fi";
import { LuPencil } from "react-icons/lu";
import { FaTelegramPlane } from "react-icons/fa";
import './user-profile.scss';

function UserProfile({ user }) {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const [logoutError, setLogoutError] = useState('');

    async function handleLogout() {
        setLogoutError('');
        setIsLoggingOut(true);

        try {
            await dispatch(logoutUser()).unwrap();
            navigate('/auth');
        } catch (error) {
            setLogoutError(error.message || 'Logout failed');
        } finally {
            setIsLoggingOut(false)
        }
    }

    const registrationDate = new Intl.DateTimeFormat('uk-UA', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    }).format(new Date(user.createdAt));

    return(
        <div className='container profile'>
            <div className='content profile__content'>
                <div className='profile__block'>
                    <div className='profile__top'>
                        <button className='profile__edit'>
                            <LuPencil 
                                className='profile__edit-icon'
                            />
                        </button>

                        <div className='profile__header'>
                            <button className='profile__photo'>
                                    <FiCamera 
                                        className='profile__img'
                                    />
                            </button>
                            <h2 className='profile__title'>Особистий кабінет</h2>
                        </div>

                        <div className='profile__text'>
                            <span className='profile__label'>Ім'я</span>
                            <span className='profile__value'>{user.name}</span>
                        </div>

                        <div className='profile__text'>
                            <span className='profile__label'>Username</span>
                            <span className='profile__value'>{user.username}</span>
                        </div>

                        <div className='profile__text'>
                            <span className='profile__label'>Електронна пошта</span>
                            <span className='profile__value'>{user.email}</span>
                        </div>

                        <div className='profile__text'>
                            <span className='profile__label'>Дата реєстрації</span>
                            <span className='profile__value'>{registrationDate}</span>
                        </div>
                        
                        <div className='profile__middle'>

                            <div className='profile__key'>
                                <div className='profile__input-container'>
                                    <VscKey 
                                        className='profile__input-icon'
                                    />
                                    <input 
                                        className='profile__input' 
                                        placeholder='Ключ активації'
                                    />
                                </div>
                                <button 
                                    className='profile__activate'
                                >
                                    Активувати
                                </button>
                            </div>

                            <div className='profile__materials'>
                                <span className='profile__description'>
                                    Для доступу до матеріалів зверніться до адміністратора за допомогою кнопки нижче
                                </span>
                                <button className='profile__access'>
                                    <FaTelegramPlane 
                                        className='profile__access-icon'
                                    />
                                    <span className='profile__access-text'>Запросити доступ</span>
                                </button>
                            </div>

                            <div className='profile__bottom'>
                                <button
                                    type='button'
                                    className='profile__logout'
                                    onClick={handleLogout}
                                    disabled={isLoggingOut}
                                >
                                    {isLoggingOut ? 'Вихід...' : 'Вийти'}
                                </button>

                                {logoutError && (
                                    <p role='alert' className='profile__description'>
                                        {logoutError}
                                    </p>
                                )}
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default UserProfile;