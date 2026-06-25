import '../styles/CardResults.css';
import type { Misc_info } from '../models/misc_info';

export interface CardProps{
    id: string;
    name: string;
    misc_info: Misc_info[];
    genesys_point_value?: number;
}

export default function CardResults({id, name, genesys_point_value}: CardProps){
    console.log("This is the point value: " + genesys_point_value)
    return(
        <div key={id} className='Card-Results-Container'>
            <div>
                <p>{name}</p>
                <p>Genesys Point Value: {genesys_point_value}</p>
            </div>
        </div>
    );
}