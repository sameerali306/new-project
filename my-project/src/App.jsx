
import Navbar from './component/Navbar'
// import Sidebar from './compnent/sidebar'
import Login from './component/Login'
import Subscription from './component/Subscription'
import Notification from "./component/Notification"
import { Route, Routes } from 'react-router-dom'
import Dashboard from './component/Dashboard'
import Manage from './component/Manage'
import Setting from './component/Setting'
import Profile from './component/Profile'

function App() {
    return (
        <>
        <Routes>
            <Route path='/' element={<Login/>}/>

             <Route
          path="/navbar"
          element={
            <>
              <Navbar />
            </>
          }
        />

         <Route path="/dashboard" element={<Dashboard />} />
         <Route path="/manage-liscence" element={<Manage />} />
         <Route path="/subscription" element={<Subscription />} />
         <Route path="/notification" element={<Notification />} />
         <Route path="/setting" element={<Setting />} />
         <Route path="/profile" element={<Profile />} />

        </Routes>
        
        </>
    )
}

export default App
