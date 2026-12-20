import './App.css';
import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./components/Layout";
import Home from './pages/Home';
import CreateAccount from './pages/CreateAccount';
import Login from './pages/login';
import { AuthProvider } from "./context/AuthContext";
import Menu from './pages/Menu';
import Profile from './pages/Profile';
import Games from "./pages/ChooseGame";
import MyGames from "./pages/MyGames";
import Game from "./pages/Game";
import TakeAChance from "./pages/gameDescriptions/TakeAChance";


function App() {
  
  return (

    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/createAccount" element={<CreateAccount />} />
            <Route path="/login" element={<Login />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/ChooseGame" element={<Games />} />
            <Route path="/myGames" element={<MyGames />} />
            <Route path="/game/:gameId" element={<Game />} />
            <Route path="/gameDescriptions/takeAChance" element={<TakeAChance />}/>
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;