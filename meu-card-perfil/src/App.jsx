import ProfileCard from "./profilecard";

function App() {
  return (
    <div>
      <h1>Cards de Perfil Interativos</h1>
      <div>
        <ProfileCard name="Maria" age={21} isStudent={true} />
        <ProfileCard name="João" age={30} isStudent={false} />
      </div>
    </div>
  );
}

export default App;