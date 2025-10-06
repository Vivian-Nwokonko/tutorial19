import React, {useState, useEffect} from 'react';

export const Fetch = () => {

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() =>{
        // use the fetch API to get data from the server
        fetch('https://jsonplaceholder.typicode.com/posts')
            .then((response) =>{
                // check if the response is successful
                if(!response.ok){
                    throw new Error('Network was not ok');
                }
                // convert the response to json
                return response.json();
            })
            .then((data)=>{
                setPosts(data);
                setLoading(false); // turn off loading after the data is loaded
            })
            .catch((error)=>{
                setError(error.message);
                setLoading(false);
            })

    }, [])

    // render loading, error, data
    if(loading){
        return <p>Loading...</p>
    }

    if(error){
        return <p>Error: {error}</p>
    }




  return (
    <div>
        <h1 className='text-red-500 text-lg'>Posts</h1>
        <ul>
            {posts.map((post) =>(
                <li key={post.id}>
                    <h2 className='text-green-500 '>{post.title}</h2>
                    <p>{post.body}</p>
                </li>
            ))}
        </ul>
    </div>
  )
}

