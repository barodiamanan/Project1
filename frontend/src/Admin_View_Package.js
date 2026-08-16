import { Link,useNavigate } from "react-router-dom";
import { useState,useEffect } from "react";
function Admin_View_Package() {

    const navigate = useNavigate();
    const [packaged,setPackaged] = useState([]);

    useEffect(() => {
        getpackagedetail();
    }, [])

    async function getpackagedetail() {
        const result = await fetch("http://localhost:5000/getpackagedetail")
        const res = await result.json();
        setPackaged(res);
        // console.log(res);
    }


    const deletepackage = async (pid)=>{
        const result = await fetch(`http://localhost:5000/deletepackage/${pid}`,{
          method: 'Delete'
        })
  
        let res = await result.json();
        if(res){
            getpackagedetail();
        }
      }
    return (
        <>
            <section className="section" id="our-classNamees">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 offset-lg-3">
                            <div className="section-heading">
                                <h2>VIEW<em> PACKAGE DETAIL</em></h2>
                                <img src="assets/images/line-dec.png" alt="" />
                                <p>If you appreciate quality, then we are for you.</p>
                            </div>
                        </div>
                    </div>
                    <div className="row" id="tabs">
                        
                        <div className="col-lg-12 mb-5" >
                            <div className="">
                                <Link to="/admin_add_package" className="main-button btn btn-primary">ADD PACKAGE</Link>
                                <br/>
                                {
                                    packaged.length > 0
                                        ?
                                        <table className="table table-bordered">
                                            <thead>
                                                <tr>
                                                    <th>PACKAGE ID</th>
                                                    <th>PACKAGE NAME</th>
                                                    <th>DURATION</th>
                                                    <th>DESCRIPTION</th>
                                                    <th>PRICE</th>
                                                    <th>PACKAGE IMAGE</th>
                                                    
                                                    <th>UPDATE</th>
                                                    <th>DELETE</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {
                                                    packaged.map((item, index) =>
                                                        <tr>
                                                            <td>{item.package_id}</td>
                                                            <td>{item.package_name}</td>
                                                            <td>{item.duration}</td>
                                                            <td>{item.description}</td>
                                                            <td>{item.price}</td>
                                                            <td><img src={"http://localhost:5000/package_img/"+item.package_img} style={{width: "150px",height:"150px"}}/></td>
                                                            
                                                            <td><Link to={'/admin_update_package/' + item.package_id} className="btn btn-primary">UPDATE</Link></td>
                                                            <td><button className="btn btn-primary" onClick={() => deletepackage(item.package_id)} >DELETE</button></td>
                                                        </tr>
                                                    )
                                                }
                                            </tbody>
                                        </table>
                                        :
                                        <h2>No Package Found</h2>
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section" id="call-to-action">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-10 offset-lg-1">
                            <div className="cta-content">
                                <h2>Don’t <em>think</em>, begin <em>today</em>!</h2>
                                <p>If you want to be a hit in life, you gotta be fit and fine.</p>

                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Admin_View_Package;