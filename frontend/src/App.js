import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Home from './Home';
import Mycompnent from './Mycompnent';
import About from './About';
import Contact from './Contact';
import Login from './Login';
import Registration from './Registration';
import Private_Component from './Private_Component';
import Admin_View_Trainer from './Admin_View_Trainer';
import Admin_Add_Trainer from './Admin_Add_Trainer';
import Admin_Update_Trainer from './Admin_Update_Trainer';
import Admin_View_Package from './Admin_View_Package';
import Admin_Add_Package from './Admin_Add_Package';
import Admin_Update_Package from './Admin_Update_Package';
import Trainer_Manage_Profile from './Trainer_Manage_Profile';
import Trainer_View_Profile from './Trainer_View_Profile';
import Trainer_Update_Profile from './Trainer_Update_Profile';
import Client_View_Package from './Client_View_Package';
import Client_View_Package_Detail from './Client_View_Package_Detail';
import Trainer_View_Diet_Chart from './Trainer_View_Diet_Chart';
import Trainer_Add_Diet_Chart from './Trainer_Add_Diet_Chart';
import Client_View_Diet_Chart from './Client_View_Diet_Chart';
import Trainer_Take_Attendance from './Trainer_Take_Attendance';
import Trainer_View_Attendance from './Trainer_View_Attendance';
import Trainer_Add_Set from './Trainer_Add_Set';
import Trainer_View_Sets from './Trainer_View_Sets';
import Trainer_View_Sets_Detail from './Trainer_View_Sets_Detail';
import Trainer_Add_Sets_Detail from './Trainer_Add_Sets_Detail';
import Trainer_Update_Sets_Detail from './Trainer_Update_Sets_Detail';
import Client_View_Sets from './Client_View_Sets';
function App() {
  return (
   <>
  
   <BrowserRouter>
    <Navbar />
    
    <Routes>
      <Route element={<Private_Component />}>
        <Route path='/admin_view_trainer' element={<Admin_View_Trainer />}/>
        <Route path='/admin_add_trainer' element={<Admin_Add_Trainer />}/>
        <Route path='/admin_update_trainer/:tid' element={<Admin_Update_Trainer />}/>
        <Route path='/admin_view_package' element={<Admin_View_Package />}/>
        <Route path='/admin_add_package' element={<Admin_Add_Package />}/>
        <Route path='/admin_update_package/:pid' element={<Admin_Update_Package />}/>
      </Route>
      <Route path='/' element={<Home />} />
      <Route path='/about' element={<About />} />
      <Route path='/contact' element={<Contact />} />
      <Route path='/login' element={<Login />} />
      <Route path='/registration' element={<Registration />} />
      <Route path='/trainer_manage_profile' element={<Trainer_Manage_Profile />} />
      <Route path='/trainer_view_profile' element={<Trainer_View_Profile />} />
      <Route path='/trainer_update_profile/:pid' element={<Trainer_Update_Profile />} />
      <Route path='/trainer_view_diet_chart' element={<Trainer_View_Diet_Chart />} />
      <Route path='/trainer_add_diet_chart' element={<Trainer_Add_Diet_Chart />} />
      <Route path='/trainer_take_attendance' element={<Trainer_Take_Attendance />} />
      <Route path='/trainer_view_attendance' element={<Trainer_View_Attendance />} />
      <Route path='/trainer_add_sets' element={<Trainer_Add_Set />} />
      <Route path='/trainer_view_sets' element={<Trainer_View_Sets />} />
      <Route path='/trainer_view_sets_detail/:sid' element={<Trainer_View_Sets_Detail />} />
      <Route path='/trainer_add_sets_detail/:sid' element={<Trainer_Add_Sets_Detail />} />
      <Route path='/trainer_update_sets_detail/:sid/:dname' element={<Trainer_Update_Sets_Detail />} />
      
      <Route path='/client_view_package' element={<Client_View_Package />} />
      <Route path='/client_view_package_detail/:pid' element={<Client_View_Package_Detail />} />
      <Route path='/client_view_diet_chart' element={<Client_View_Diet_Chart />} />
      <Route path='/client_view_sets' element={<Client_View_Sets />} />
    </Routes>
   </BrowserRouter>
   <Footer />
   </>
  );
}

export default App;
