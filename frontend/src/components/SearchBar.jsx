
import React, { useState } from 'react';

function SearchBar({ onSearch }) {
    const [destination, setDestination] = useState('');
    const [date, setDate] = useState('');

    function handleSubmit(e) {
        e.preventDefault();

        if (onSearch) {
            onSearch({ destination, date });
        }
    }

    return (
        <form className="search-bar" onSubmit={handleSubmit}>

            <input
                type="text"
                placeholder="Where do you want to go?"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
            />

            <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
            />

            <button type="submit">
                Search
            </button>

        </form>
    );
}

export default SearchBar;
