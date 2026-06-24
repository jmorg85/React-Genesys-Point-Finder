import '../styles/home.css'
import { getYugiohCards } from '../services/GetYugiohCards';
import { useEffect, useRef, useState } from 'react';

export default function Home() {
    const [searchQuery, setSearchQuery] = useState("");
    const [wasSearchPressed, toggleSearch] = useState(false);
    const isMounted = useRef(false);

    useEffect(() => {
        if(!isMounted.current)
        {
            isMounted.current = true;
            return;
        }

        console.log(getYugiohCards(searchQuery));
    }, [wasSearchPressed])

    return (
        <div className='search-bar'>
            <input onChange={(x) => setSearchQuery(x.target.value)} type='search' placeholder='Search ...'></input>
            <button type="submit" onClick={() => toggleSearch(true)}>Enter</button>
        </div>
    );
}