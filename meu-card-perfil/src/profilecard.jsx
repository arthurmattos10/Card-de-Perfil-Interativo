import "./profilecard.css";

function ProfileCard({ name, age, isStudent }) {
  const handleClick = () => {
    alert(`O nome da pessoa é: ${name}`);
  };

  return (
    <div className="card">
      <h2>👤 {name}</h2>
      <p>{age} anos</p>
      <p>{isStudent ? "É estudante" : "Não é estudante"}</p>
      <button onClick={handleClick}>Ver nome</button>
    </div>
  );
}

export default ProfileCard;