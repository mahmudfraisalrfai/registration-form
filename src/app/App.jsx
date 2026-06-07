import RegistrationForm from "../registration/RegistrationForm";
import Card from "../shared/Card";
import "./App.css";

const App = () => {
  return (
    <main className="page">
      <Card>
        <RegistrationForm />
      </Card>
    </main>
  );
};

export default App;
