import { BrowserRouter,Routes,Route } from "react-router-dom";

import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import Dashboard from "./pages/Dashboard/Dashboard";
import FoodsByCountry from "./pages/FoodsByCountry/FoodsByCountry";
import CreateUser from "./pages/CreateUser/CreateUser";
import ListUsers from "./pages/ListUsers/ListUsers";

const App = () => {

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<Login/>}/>
<Route path="/register" element={<Register/>}/>

<Route path="/dashboard" element={<Dashboard/>}/>
<Route path="/foods" element={<FoodsByCountry/>}/>
<Route path="/create-user" element={<CreateUser/>}/>
<Route path="/users" element={<ListUsers/>}/>

</Routes>

</BrowserRouter>

)

};

export default App;