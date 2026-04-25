import { useSelector, useDispatch } from "react-redux";
import { selectFilteredContacts } from "../redux/slice";
import { deleteContact } from "../redux/operations";
import ContactForm from "../components/ContactForm";
import ContactList from "../components/ContactList";

export default function Def() {
  const dispatch = useDispatch();
  const contacts = useSelector(selectFilteredContacts);

  return (
    <div className="grid grid-cols-2 gap-8 items-stretch h-full overflow-hidden">
      <div className="h-full">
        <ContactForm />
      </div>

      <div className="flex flex-col border-l border-gray-100 pl-8 h-full overflow-hidden">
        <h2 className="text-3xl font-black text-purple-900 text-center italic mb-4 uppercase tracking-tighter">
          Contacts
        </h2>
        <div className="flex-1 overflow-hidden">
          <ContactList
            contacts={contacts}
            deleteContact={(id) => dispatch(deleteContact(id))}
          />
        </div>
      </div>
    </div>
  );
}