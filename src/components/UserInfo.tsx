import React from 'react';
import '../styles/UserInfo.css';

interface IProps {
    name?: string;
    avatarUrl?: string;
}

const UserInfo: React.FC<IProps> = ({
                                        name = 'Mariia Holub',
                                        avatarUrl = 'https://via.placeholder.com/40', // тимчасова аватарка
                                    }) => {
    return (
        <div className="user-info">
            <img className="user-avatar" src={avatarUrl} alt={name} />
            <span className="user-name">{name}</span>
        </div>
    );
};

export default UserInfo;

