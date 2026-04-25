export default function Inp ({lab, type = "text", id, name, value, onC, r = false, w = "2"}) {
	return (<div className={"block col-span-" + w}>
		<label
          htmlFor={id}
          className="block text-lg font-semibold text-purple-700 mb-1"
        >
          {lab}
        </label>
        <input
          type={type}
          id={id}
          name={name}
          value={value}
          onChange={onC}
          className="w-[100%] px-4 py-2 border border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-300"
          required={r}
        />
	</div>)
}