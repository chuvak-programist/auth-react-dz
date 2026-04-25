import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Routes, Route, NavLink, Navigate } from "react-router-dom";
import { refreshUser, logOut, fetchContacts } from "../redux/operations";
import { setFilter } from "../redux/slice";
import Def from "../routes/Def";
import Auth from "../routes/Auth";
import Login from "../routes/Login";
import Inp from "./Inp.jsx";

export default function App() {
  const dispatch = useDispatch();
  const { isRefreshing, isLoggedIn, user, filter } = useSelector((state) => state.contacts);

  useEffect(() => {
    dispatch(refreshUser());
  }, [dispatch]);

  useEffect(() => {
    if (isLoggedIn) dispatch(fetchContacts());
  }, [dispatch, isLoggedIn]);

  if (isRefreshing) return <p className="text-center mt-10 font-bold italic text-purple-900">Loading...</p>;

  return (
    <section className="h-screen bg-[#F0E6FF] p-4 flex flex-col items-center justify-center overflow-hidden">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-5xl border border-gray-100 flex flex-col max-h-[95vh] overflow-hidden">
        <header className="flex justify-between items-center mb-2">
          <h1 className="text-3xl font-black text-purple-900 italic tracking-tighter">Phonebook</h1>
          <nav className="flex gap-4 items-center">
            {isLoggedIn && (
              <>
                <span className="text-purple-600 text-xs italic">Hi, {user.name}</span>
                <NavLink to="/" className={({ isActive }) => `font-bold text-sm ${isActive ? 'text-purple-800' : 'text-purple-400'}`}>Contacts</NavLink>
                <button onClick={() => dispatch(logOut())} className="bg-[#FF3B30] text-white px-4 py-1.5 rounded-md font-bold text-xs hover:bg-red-600 transition">Logout</button>
              </>
            )}
          </nav>
        </header>

        <div className="w-full h-[1.5px] bg-black mb-6"></div>

        <main className="flex-1 overflow-hidden mb-6">
          <Routes>
            <Route path="/" element={isLoggedIn ? <Def /> : <Navigate to="/login" />} />
            <Route path="/auth" element={!isLoggedIn ? <Auth /> : <Navigate to="/" />} />
            <Route path="/login" element={!isLoggedIn ? <Login /> : <Navigate to="/" />} />
          </Routes>
        </main>

        {isLoggedIn && (
          <div className="border-t border-gray-100 pt-4 flex flex-col items-center">
            <h2 className="text-2xl font-black text-purple-900 italic mb-2 uppercase">Filter by name</h2>
            <div className="w-full max-w-md">
              <Inp 
                name="filter" 
                value={filter} 
                onC={(e) => dispatch(setFilter(e.target.value))} 
                w="2"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}