import { useDispatch } from "react-redux";
import { logIn } from "../redux/operations";
import Form from "../components/Form.jsx"
import Inp from "../components/Inp.jsx"

export default function Login () {
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    dispatch(logIn({
      email: form.elements.email.value,
      password: form.elements.password.value,
    }));
  };

  return (
    <Form title="Login" label="Submit" onSub={handleSubmit}>
      <Inp lab="E-mail" type="email" name="email" r={true}/>
      <Inp lab="Password" type="password" name="password" r={true}/>
    </Form>
  )
}