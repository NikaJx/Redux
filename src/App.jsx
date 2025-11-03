import { useSelector } from 'react-redux';
import './App.css';
import RegistrationStepOne from './components/RegistrationStepOne';

function App() {
  const { step } = useSelector((state) => state.auth);

  return <div className="container-form"> {step === 1 && <RegistrationStepOne />}</div>;
}

export default App;
