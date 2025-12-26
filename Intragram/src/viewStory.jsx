import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'

function ViewStory() {

  const {id, tot} = useParams();

  const [story, setStory] = useState(null);

  const Navigate = useNavigate();

  useEffect(()=>{
    fetch(`http://localhost:3001/story/${id}`)
    .then(data => data.json())
    .then(data => setStory(data))
    .catch(err => console.log(err))
  },[id]);

  if (id > tot || id<=0 ){
    Navigate('/');
  }

  return (
    <div>
      {story ? <div className='d-flex justify-content-center align-items-center'>
        <Link to={`http://localhost:5173/story/${Number(id)-1}/${tot}`}><i className="bi bi-arrow-left-circle-fill text-dark display-6 m-5" ></i></Link>
        <img className='vh-100' src={story.image} alt="story" />
        <Link to={`http://localhost:5173/story/${Number(id)+1}/${tot}`}><i className="bi bi-arrow-right-circle-fill text-dark display-6 m-5"></i></Link>
      </div> : 
      
      <div>Loading</div>}
    </div>
    
  )
}

export default ViewStory