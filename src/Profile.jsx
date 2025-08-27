import ProfileCard from "./ProfileCard.jsx";
import "./profile.css";
import Text from "./Text";
function Profile() {
  return (
    <div className="profile-container">
      <div className="profile-page">
        <ProfileCard
          name="Sumit Kumar"
          title="Blending Code, Creativity and Intelligence"
          handle="sumitkkr"
          status="Online"
          contactText="Contact Me"
          avatarUrl="https://res.cloudinary.com/drxoionjq/image/upload/v1756032521/pic-removebg-preview_j2hfq7.png"
          showUserInfo={true}
          enableTilt={true}
          enableMobileTilt={false}
          onContactClick={() => console.log("Contact clicked")}
        />
        <div className="profile-text">
          <Text />
          <div className="explore-button">
            <a href="#projects">
              <button>Explore</button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Profile;
