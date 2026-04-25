export default function Form ({children, title, onSub, label}) {
	return  (<form
      onSubmit={onSub}
      className="flex flex-col space-y-4 items-stretch flex-1"
    >
      <h2 className="text-3xl font-extrabold text-purple-900 text-center">
        {title}
      </h2>

      <div className="space-y-4 items-stretch grid grid-cols-2 gap-4">
      	{children}
      </div>
      
      <button
        type="submit"
        className="cursor-pointer w-full bg-purple-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-purple-700 transition duration-300 transform hover:scale-105"
      >
        {label}
      </button>
    </form> )
}