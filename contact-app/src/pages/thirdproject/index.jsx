import { useState } from 'react';

function Shaped() {
    const [isvisible, setIsvisible] = useState(true);


    const togglevisibility = () => {
        setIsvisible(!isvisible);
    };

    return
    <div className="original">
        <div className="threed">  {isvisible && <p>This text is visible!</p>}
            <button className="" onClick={togglevisibility}>click me</button>
            <div className="threed1"></div>
        </div>
    </div>

}

export default Shaped