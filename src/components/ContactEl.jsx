export default function ContactEl({ id, name, number, deleteContact }) {
  return (
    <li className="flex justify-between items-center bg-white p-3 rounded-xl border border-purple-50 hover:shadow-sm transition-all">
      <div className="flex-1 mr-4 overflow-hidden">
        <p className="font-black text-purple-900 text-base italic truncate leading-tight">{name}</p>
        <p className="text-gray-400 font-bold text-[11px]">{number}</p>
      </div>
      <button
        type="button"
        className="bg-[#FF3B30] text-white px-4 py-1.5 rounded-full font-black text-[10px] uppercase transition hover:scale-105 active:scale-95 shadow-sm"
        onClick={() => deleteContact(id)}
      >
        Delete
      </button>
    </li>
  );
}