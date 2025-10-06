// understanding useState

import {useState} from 'react';

function UpdateOnclick(){

    const[count, setCount] = useState(0);

    return(

        <div className='text-white'>
            <p>You have clicked {count} times </p>
            <button onClick={() => setCount(count + 1) }>Click Me</button>
        </div>


    );
}

export default UpdateOnclick

// if you leave the export at the bottom, it implies that on the app.jsx page,
// when you import the function name which is UpdateOnclick, it wouldnt be in a bracket{}