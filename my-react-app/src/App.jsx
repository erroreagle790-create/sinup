import {createBrowserRouter, Navigate, RouterProvider, useNavigate} from "react-router-dom"
import { Signup } from "./startingpath/Signup"
import { Login } from "./startingpath/Login"
import { GetStarted } from "./startingpath/GetStated"
import { Home } from "./Home/Home"
function App() {
const router = createBrowserRouter([
   {
    path:"/",
    element:<GetStarted/>
  }, 
  {
    path:"/signup",
    element: <Signup/>
  },
  {
    path:"/login",
    element:<Login/>
  },
   {
    path:"/home",
    element:<Home/>
  },

])

return(
    <RouterProvider router={router}/>
)

}

export default App
