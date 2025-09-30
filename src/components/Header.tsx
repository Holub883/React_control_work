import React, { useState } from 'react';
import UserInfo from './UserInfo';
import '../styles/Header.css';

interface IProps {
    onSearch?: (value: string) => void;
}

const Header: React.FC<IProps> = ({ onSearch }) => {
    const [searchValue, setSearchValue] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchValue(e.target.value);
        onSearch?.(e.target.value);
    };

    return (
        <header className="app-header">
            <h1 className="app-title">Movies App</h1>
            <input
                type="text"
                className="search-input"
                placeholder="Search movies..."
                value={searchValue}
                onChange={handleChange}
            />
            <UserInfo />
        </header>
    );
};

export default Header;
