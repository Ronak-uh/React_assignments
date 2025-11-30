import PropTypes from "prop-types";

function UserCard({ name, age }) {
  return (
    <div style={{border: "1px solid #444", padding: "10px", margin: "10px", borderRadius:"8px"}}>
      <h2>User Card</h2>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
    </div>
  );
}

UserCard.defaultProps = {
  name: "Guest",
  age: 0
};

UserCard.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number.isRequired
};

export default UserCard;