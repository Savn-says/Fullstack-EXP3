import './Profile.css'

function Profile() {
  return (
    <section className="profile-page">
      <div className="profile-card">
        <div className="profile-image-wrapper">
          <img
            src="/profile.jpg"
            alt="Profile"
            className="profile-image"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop'
              e.target.alt = 'Default profile'
            }}
          />
        </div>
        <div className="profile-content">
          <h1>SAVNMANDEEP KAUR</h1>
          <p className="tagline">B.Tech AIML | DBMS & DSA Enthusiast | Problem-Solving & Project-Oriented</p>
        </div>
      </div>
    </section>
  )
}

export default Profile
