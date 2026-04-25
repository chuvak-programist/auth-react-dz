import { useSelector, useDispatch } from "react-redux";
import { addContact } from "../redux/operations";
import { updateForm, clearForm } from "../redux/slice";
import Inp from "./Inp.jsx";
import Form from "./Form.jsx";

export default function ContactForm() {
  const dispatch = useDispatch();
  const { name, number } = useSelector((state) => state.contacts);

  const onFormSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !number.trim()) return;
    dispatch(addContact({ name, number }));
    dispatch(clearForm());
  };

  const handleChange = (e) => {
    const { name: field, value } = e.target;
    dispatch(updateForm({ field, value }));
  };

  return (
    <div className="border border-purple-100 p-4 rounded-2xl bg-white">
      <Form title="New Contact" label="ADD" onSub={onFormSubmit}>
        <Inp lab="Name" name="name" value={name} onC={handleChange} r={true} w="2" />
        <Inp lab="Number" name="number" type="tel" value={number} onC={handleChange} r={true} w="2" />
      </Form>
    </div>
  );
}