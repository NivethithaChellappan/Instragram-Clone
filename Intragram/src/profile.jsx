import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'

function Profile() {

  const { username } = useParams();   // 👈 from /profile/:username

  const [profile, setProfile] = useState(null);
  const [followers, setFollowers] = useState([]);
  const [unfollowed, setUnFollowed] = useState(false);

  useEffect(() => {

    // ✅ get profile by username
    axios.get(`http://localhost:3001/profile?username=${username}`)
      .then(res => setProfile(res.data[0]))
      .catch(err => console.log(err))

    axios.get('http://localhost:3001/followers')
      .then(res => setFollowers(res.data))
      .catch(err => console.log(err))

  }, [username, unfollowed])

  function HandleOnChange(e) {
    setProfile(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleUpdate = () => {
    axios.put(`http://localhost:3001/profile/${profile.id}`, profile)
      .then(() => alert("Profile Updated"))
      .catch(err => console.log(err))
  }

  const handleUnFollow = (id) => {
    axios.delete(`http://localhost:3001/followers/${id}`)
      .then(() => {
        alert("UnFollowed");
        setUnFollowed(!unfollowed);
      })
      .catch(err => console.log(err))
  }

  return (
    <div className='m-5'>

      {profile ? (
        <div>
          <img
            src={profile.profile_pic}
            className='profile rounded-circle'
            alt=""
          />

          <h5>{profile.username}</h5>

          <input
            type="text"
            value={profile.username}
            name='username'
            className='form-control my-4'
            onChange={HandleOnChange}
          />

          <input
            type="text"
            name='profile_pic'
            value={profile.profile_pic}
            className='form-control'
            onChange={HandleOnChange}
          />

          <button
            className='btn btn-primary my-4'
            onClick={handleUpdate}
          >
            Update
          </button>
        </div>
      ) : (
        <div>Loading profile...</div>
      )}

      <hr />

      <h6>Followers</h6>

      {followers.length > 0 ? (
        followers.map(follower => (
          <div key={follower.id} className='d-flex my-2'>
            {follower.username}
            <button
              className='btn btn-secondary ms-auto'
              onClick={() => handleUnFollow(follower.id)}
            >
              UnFollow
            </button>
          </div>
        ))
      ) : (
        <div>No followers</div>
      )}

    </div>
  )
}

export default Profile
