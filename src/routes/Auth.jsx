import { useDispatch } from "react-redux";
import { register } from "../redux/operations";
import Form from "../components/Form.jsx"
import Inp from "../components/Inp.jsx"

export default function Auth () {
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    dispatch(register({
      name: form.elements.name.value,
      email: form.elements.email.value,
      password: form.elements.password.value,
    }));
  };

  return (
    <Form title="Registration" label="Register" onSub={handleSubmit}>
      <Inp lab="Name" type="text" name="name" r={true} />
      <Inp lab="E-mail" type="email" name="email" r={true} />
      <Inp lab="Password" type="password" name="password" r={true} />
    </Form>
  )
}