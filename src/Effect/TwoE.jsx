import React, {useEffect, useState} from "react";
import './two.css';

function TwoE(){
     const [post,setPost] = useState([]);
     const [loading,setLoading] = useState(true);
     const [count,setCount] = useState(1);

    useEffect(() => {
        const fetchPost = async() =>{
            setLoading(true);
            try{
                const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${count}`);
                const data = await res.json();
                setPost(data);
            }catch(err){
                console.error("error while fetcing ", err);
            }finally{
                setLoading(false);
            }
        };
        fetchPost();
    }, [count]);

     return(
        <div className="container">
            <h2>post fetcher</h2>
            <p>fetching post id  : {count}</p>

            <div className="post-box">
                {loading ? 
                (<p>loading context ...</p>)
                :    
                (<div>
                    <h3>{post.title}</h3>
                    <p>{post.body}</p>
                </div>
                )}                
            </div>

            <button onClick={()=> setCount(prev => prev+1)}>next post</button>
            <button onClick={()=> setCount(1)}>reset</button>
            
        </div>
     );
}

export default TwoE;