import '../styles/home.css'
import { getYugiohCardsByName } from '../services/GetYugiohCards';
import { useState } from 'react';
import CardResults from './CardResults';
import type { CardProps } from './CardResults';
import { dropdownOptions } from '../models/dropdownValues'

export default function Home() {
    const [searchQuery, setSearchQuery] = useState<string>("");
    const [results, setResults] = useState<CardProps[]>([]);
    const [searchCategory, setSearchCategory] = useState<string>("card");
    const [error, setError] = useState<string>("");

    function search(){
        console.log(searchCategory);

            getYugiohCardsByName(searchQuery, searchCategory)
        .then((result) => {
            setResults(result)
        })
        .catch((err) => {
            setError(err.message);
        });
    }

    return (
        <>
            <div className='search-bar'>
            <input onChange={(x) => setSearchQuery(x.target.value)} type='search' placeholder='Search ...'></input>
            <select
            id='search-category'
            onChange={(e) => setSearchCategory(e.target.value)}
            defaultValue="card"
            >
                <option value={searchCategory}></option>
                {dropdownOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            <button type="submit" onClick={() => search()}>Enter</button>
        </div>
        <div>
                {results ? 
                results.map((result: CardProps) => {
                    if(result.misc_info[0].genesys_points != null && result.misc_info[0].genesys_points > 0) {
                        return <CardResults 
                        id={result.id}
                        name={result.name}
                        genesys_point_value={result.misc_info[0].genesys_points} misc_info={[]} />
                    }
                }
                )
                :
                ""
            }
            </div>
        </>
    );
}