import '../styles/home.css'
import { getYugiohCards } from '../services/GetYugiohCards';
import { useEffect, useRef, useState } from 'react';
import CardResults from './CardResults';
import type { CardProps } from './CardResults';

export default function Home() {
    const [searchQuery, setSearchQuery] = useState<string>("");
    const [wasSearchPressed, toggleSearch] = useState<boolean>(false);
    const [results, setResults] = useState<CardProps[]>([]);
    const [error, setError] = useState<string>("");
    const isMounted = useRef(false);

    useEffect(() => {
        if(!isMounted.current)
        {
            isMounted.current = true;
            return;
        }

        getYugiohCards(searchQuery)
        .then((result) => {
            setResults(result)
        })
        .catch((err) => {
            setError(err.message);
        });

    }, [wasSearchPressed])

    return (
        <div className='search-bar'>
            <input onChange={(x) => setSearchQuery(x.target.value)} type='search' placeholder='Search ...'></input>
            <button type="submit" onClick={() => toggleSearch(true)}>Enter</button>
            <div>
                {results ? 
                results.map((result: CardProps) => 
                <CardResults 
                        id={result.id}
                        name={result.name}
                        genesys_point_value={result.misc_info[0].genesys_points} misc_info={[]} />
                )
                :
                ""
            }
            </div>
        </div>
    );
}