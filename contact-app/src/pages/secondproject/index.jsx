// change of colour on click

import {useState} from 'react';




function TextVisibility(){  
    const [isvisible, setIsvisible] = useState(true);


    const togglevisibility = () =>{
        setIsvisible(!isvisible);
    };
    // going to school
    // getting a taxi ? ifigotataxitrue : ididnothetaxi
    


    return(
        <div className="text-center">
            {isvisible && <p>This text is visible!</p>}

            <button className="bg-red-700" onClick={togglevisibility}>
                {isvisible ? 'Hide Text' : 'Show Text'}
            </button>
        </div>
    )
}

export default TextVisibility