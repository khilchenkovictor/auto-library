import { useState, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import { logoutUser, updateProfile, updateAvatar } from '@/store/authSlice';
import { VscKey } from "react-icons/vsc";
import { FiCamera } from "react-icons/fi";
import { LuPencil, LuCheck, LuX } from "react-icons/lu";
import { FaTelegramPlane } from "react-icons/fa";
import './user-profile.scss';

function UserProfile({ user }) {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const [logoutError, setLogoutError] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [name, setName] = useState(user.name);
    const [username, setUsername] = useState(user.username);
    const [editError, setEditError] = useState('');
    const avatarInputRef = useRef(null);
    const [isAvatarUploading, setIsAvatarUploading] = useState(false);
    const [avatarError, setAvatarError] = useState('');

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

    function startEditing() {
        setName(user.name);
        setUsername(user.username);
        setEditError('');
        setIsEditing(true);
    }

    function cancelEditing() {
        setEditError('');
        setIsEditing(false);
    }

    async function handleSave(event) {
        event.preventDefault();
        setEditError('');
        setIsSaving(true);

        try {
            await dispatch(updateProfile({
                name: name.trim(),
                username: username.trim(),
            })).unwrap();

            setIsEditing(false);
        } catch (error) {
            if (error.fields?.username) {
                setEditError('Перевірте ім’я користувача: воно може бути некоректним або зайнятим.');
            } else if (error.fields?.name) {
                setEditError('Ім’я має містити від 1 до 50 символів.');
            } else {
                setEditError('Не вдалося зберегти зміни. Спробуйте ще раз.');
            }
        } finally {
            setIsSaving(false);
        }
    }

    async function handleAvatarChange(event) {
        const file = event.target.files?.[0];
        event.target.value = '';

        if (!file) return;

        if (file.size > 5 * 1024 * 1024) {
            setAvatarError('Розмір фото не може перевищувати 5 МБ');
            return;
        }

        setAvatarError('');
        setIsAvatarUploading(true);

        try {
            await dispatch(updateAvatar(file)).unwrap();
        } catch (error) {
            setAvatarError(error.message || 'Не вдалося завантажити фото');
        } finally {
            setIsAvatarUploading(false);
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
                        <div className='profile__edit-controls'>
                            {isEditing ? (
                                <div className='profile__edit-buttons'>
                                    <button
                                        type='submit'
                                        form='profile-edit-form'
                                        className='profile__edit profile__edit--save'
                                        aria-label='Зберегти зміни'
                                        title='Зберегти зміни'
                                        disabled={isSaving}
                                    >
                                        <LuCheck className='profile__edit-icon' aria-hidden='true' />
                                    </button>

                                    <button
                                        type='button'
                                        className='profile__edit profile__edit--cancel'
                                        aria-label='Скасувати редагування'
                                        title='Скасувати редагування'
                                        onClick={cancelEditing}
                                        disabled={isSaving}
                                    >
                                        <LuX className='profile__edit-icon' aria-hidden='true' />
                                    </button>
                                </div>
                            ) : (
                                <button
                                    type='button'
                                    className='profile__edit'
                                    aria-label='Редагувати профіль'
                                    title='Редагувати профіль'
                                    onClick={startEditing}
                                >
                                    <LuPencil className='profile__edit-icon' aria-hidden='true' />
                                </button>
                            )}
                        </div>

                        <div className='profile__header'>
                            <button
                                type='button'
                                className='profile__photo'
                                onClick={() => avatarInputRef.current?.click()}
                                disabled={isAvatarUploading}
                                aria-label='Змінити фото профілю'
                                title='Змінити фото профілю'
                            >
                                {user.avatar ? (
                                    <img
                                        className='profile__avatar'
                                        src={`/api/avatars/${user.avatar}`}
                                        alt='Фото профілю'
                                    />
                                ) : (
                                    <FiCamera className='profile__img' />
                                )}
                            </button>

                            <input
                                ref={avatarInputRef}
                                type='file'
                                accept='.jpg,.jpeg,.png,image/jpeg,image/png'
                                hidden
                                onChange={handleAvatarChange}
                            />
                            <h2 className='profile__title'>Особистий кабінет</h2>
                        </div>

                        {avatarError && (
                            <p role='alert' className='profile__edit-error'>
                                {avatarError}
                            </p>
                        )}

                        {isEditing ? (
                            <form 
                                className='profile__edit-form'
                                id='profile-edit-form'
                                onSubmit={handleSave}
                            >
                                <div className='profile__text'>
                                    <label className='profile__label' htmlFor='profile-name'>
                                        Ім'я
                                    </label>
                                    <input
                                        id='profile-name'
                                        className='profile__edit-input'
                                        value={name}
                                        onChange={(event) => setName(event.target.value)}
                                        required
                                        maxLength={50}
                                        disabled={isSaving}
                                    />
                                </div>

                                <div className='profile__text'>
                                    <label className='profile__label' htmlFor='profile-username'>
                                        Ім'я користувача
                                    </label>
                                    <input
                                        id='profile-username'
                                        className='profile__edit-input'
                                        value={username}
                                        onChange={(event) => setUsername(event.target.value)}
                                        required
                                        minLength={3}
                                        maxLength={20}
                                        pattern='[A-Za-z0-9_]+'
                                        disabled={isSaving}
                                    />
                                </div>

                                {editError && <p role='alert' className='profile__edit-error'>{editError}</p>}
                            </form>
                        ) : (
                            <>
                                <div className='profile__text'>
                                    <span className='profile__label'>Ім'я</span>
                                    <span className='profile__value'>{user.name}</span>
                                </div>

                                <div className='profile__text'>
                                    <span className='profile__label'>Ім'я користувача</span>
                                    <span className='profile__value'>{user.username}</span>
                                </div>
                            </>
                        )}

                        <div className='profile__text'>
                            <span className='profile__label'>Електронна пошта</span>
                            <span className='profile__value'>{user.email}</span>
                        </div>

                        <div className='profile__text'>
                            <span className='profile__label'>Дата реєстрації</span>
                            <span className='profile__value'>{registrationDate}</span>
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

    );
};

export default UserProfile;