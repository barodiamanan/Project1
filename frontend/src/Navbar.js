import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import $ from 'jquery';
import Mycompnent from "./Mycompnent";
function Navbar() {
    const navigate = useNavigate();
    let auth = localStorage.getItem("admin_email");
    let trainerid = localStorage.getItem("trainerid");
    let clientid = localStorage.getItem("clientid");
    function logout2(){
        
            localStorage.clear();
            navigate("/");
        
    }

    useEffect(() => {
        //const script = document.createElement('script');
        //script.src = "../assets/js/jquery-2.1.0.min.js";
        //script.async=true;
        //document.body.appendChild(script);

        /*const script2 = document.createElement('script');
        script2.src = "js/accordians.min.js";
        //script2.async=true;
      
        const script3 = document.createElement('script');
        script3.src = "js/bootstrap.min.js";
        //script3.async=true;
        
 
        const script4 = document.createElement('script');
        script4.src = "js/imgfix.min.js";
       // script4.async=true;
 
        const script5 = document.createElement('script');
        script5.src = "js/jquery.couterup.min.js";
       // script5.async=true;
      
        document.body.appendChild(script2);
        document.body.appendChild(script3);
        document.body.appendChild(script4);
        document.body.appendChild(script5);
        return()=>{
            document.body.removeChild(script);
            document.body.removeChild(script2);
            document.body.removeChild(script3);
            document.body.removeChild(script4);
            document.body.removeChild(script5);
        }*/

    })
    return (
        <>
            {
                auth
                    ?
                    <header className="header-area background-header">
                        <div className="container">
                            <div className="row">
                                <div className="col-12">
                                    <nav className="main-nav">

                                        <a href="#" className="logo">Fitness<em> Club</em></a>

                                        <ul className="nav">
                                            <li ><Link to="/admin_view_trainer" className="active">View Trainer</Link></li>
                                            <li ><Link to="/admin_view_package">View Package</Link></li>
                                            <li><Link href="#" className="dropdown-toggle hvr-bounce-to-bottom" data-toggle="dropdown" role="button" aria-haspopup="true" aria-expanded="false">Reports<span class="caret"></span></Link>
                                                <ul className="dropdown-menu">
                                                <li><Link className="hvr-bounce-to-bottom" href="admin_view_user_detail_report.php">User Detail Report</Link></li>
                                                <li><Link className="hvr-bounce-to-bottom" href="admin_view_all_package_report.php">Package Detail Report</Link></li>
                                                
                                                <li><Link className="hvr-bounce-to-bottom" href="admin_view_datewise_package_booking_report.php">Date Wise Booking Report</Link></li>           
                                                <li><Link className="hvr-bounce-to-bottom" href="admin_view_trainer_detail_report.php">Trainer Detail Report</Link></li>           
                                                <li><Link className="hvr-bounce-to-bottom" href="admin_view_all_receipt_report.php">Receipt Detail Report</Link></li>           
                                                
								            </ul>
                                            </li>
                                            <li><Link onClick={logout2} to="/">Logout</Link></li>
                                          

                                        </ul>
                                        <a className='menu-trigger'>
                                            <span>Menu</span>
                                        </a>

                                    </nav>
                                </div>
                            </div>
                        </div>
                    </header>
                    :
                    trainerid
                    ?
                    <header className="header-area background-header">
                        <div className="container">
                            <div className="row">
                                <div className="col-12">
                                    <nav className="main-nav">

                                        <a href="#" className="logo">Fitness<em> Club</em></a>

                                        <ul className="nav">
                                            
                                            
                                            
                                            
                                            
                                            <li><Link href="#" className="dropdown-toggle hvr-bounce-to-bottom" data-toggle="dropdown" role="button" aria-haspopup="true" aria-expanded="false">Manage<span class="caret"></span></Link>
                                                <ul className="dropdown-menu">
                                                <li><Link className="hvr-bounce-to-bottom" to="/trainer_manage_profile">Manage Profile</Link></li>
                                                <li><Link className="hvr-bounce-to-bottom" to="/trainer_add_diet_chart">Manage Diet Chart</Link></li>
                                                
                                                <li><Link className="hvr-bounce-to-bottom" to="/trainer_take_attendance">Take Attendance</Link></li>           
                                                <li><Link className="hvr-bounce-to-bottom" to="/trainer_add_sets">Give Sets</Link></li>           
                                                
                                                
								            </ul>
                                            </li>
                                            <li><Link href="#" className="dropdown-toggle hvr-bounce-to-bottom" data-toggle="dropdown" role="button" aria-haspopup="true" aria-expanded="false">View<span class="caret"></span></Link>
                                                <ul className="dropdown-menu">
                                                <li><Link className="hvr-bounce-to-bottom" to="/trainer_view_profile">View Profile</Link></li>
                                                <li><Link className="hvr-bounce-to-bottom" to="/trainer_view_diet_chart">View Diet Chart</Link></li>
                                                
                                                <li><Link className="hvr-bounce-to-bottom" to="/trainer_view_attendance">View Attendance</Link></li>           
                                                <li><Link className="hvr-bounce-to-bottom" to="/trainer_view_sets">View Sets</Link></li>           
                                                
                                                
								            </ul>
                                            </li>
                                            <li><Link onClick={logout2} to="/">Logout</Link></li>

                                        </ul>
                                        <a className='menu-trigger'>
                                            <span>Menu</span>
                                        </a>

                                    </nav>
                                </div>
                            </div>
                        </div>
                    </header>
                    :
                    clientid
                    ?
                    <header className="header-area background-header">
                        <div className="container">
                            <div className="row">
                                <div className="col-12">
                                    <nav className="main-nav">

                                        <a href="#" className="logo">Fitness<em> Club</em></a>

                                        <ul className="nav">
                                            <li ><Link to="/client_view_package" className="active">View Package</Link></li>
                                            <li ><Link to="/client_view_diet_chart">View Diet Chart</Link></li>
                                            <li><Link to="/client_view_sets">View Sets</Link></li>
                                            <li><Link onClick={logout2} to="/">Logout</Link></li>
                                            

                                        </ul>
                                        <a className='menu-trigger'>
                                            <span>Menu</span>
                                        </a>

                                    </nav>
                                </div>
                            </div>
                        </div>
                    </header>


                    :
                    <header className="header-area background-header">
                        <div className="container">
                            <div className="row">
                                <div className="col-12">
                                    <nav className="main-nav">

                                        <a href="#" className="logo">Fitness<em> Club</em></a>

                                        <ul className="nav">
                                            <li ><Link to="/" className="active">Home</Link></li>
                                            <li ><Link to="/about">About</Link></li>
                                            <li><Link to="/registration">Registration</Link></li>
                                            <li><Link to="/login">Login</Link></li>
                                            <li><Link to="/contact">Contact</Link></li>

                                        </ul>
                                        <a className='menu-trigger'>
                                            <span>Menu</span>
                                        </a>

                                    </nav>
                                </div>
                            </div>
                        </div>
                    </header>


            }

        </>
    )
}

export default Navbar;