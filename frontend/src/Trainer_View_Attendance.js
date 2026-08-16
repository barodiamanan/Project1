import { Link,useNavigate } from "react-router-dom";
import { useState,useEffect } from "react";
function Trainer_View_Attendance() {

    const navigate = useNavigate();
    const [attend,setAttend] = useState([]);
    const [client,setClient] = useState([]);
    
    
    useEffect(() => {
            getclientdetail();
        }, [])
    
        async function getclientdetail() {
            const result = await fetch(`http://localhost:5000/fetchclientdetail`)
            const res = await result.json();
            setClient(res);
            // console.log(res);
        }
    useEffect(() => {
        getAttenddetail();
    }, [])

    async function getAttenddetail() {
        const result = await fetch("http://localhost:5000/getattenddetail")
        const res = await result.json();
        setAttend(res);
        // console.log(res);
    }


    const deleteattend = async (aid)=>{
        const result = await fetch(`http://localhost:5000/deleteattend/${aid}`,{
          method: 'Delete'
        })
  
        let res = await result.json();
        if(res){
            getAttenddetail();
        }
      }
    return (
        <>
            <section className="section" id="our-classNamees">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 offset-lg-3">
                            <div className="section-heading">
                                <h2>VIEW<em> ATTENDANCE DETAIL</em></h2>
                                <img src="assets/images/line-dec.png" alt="" />
                                <p>If you appreciate quality, then we are for you.</p>
                            </div>
                        </div>
                    </div>
                    <div className="row" id="tabs">
                        
                        <div className="col-lg-12 mb-5" >
                            <div className="">
                               
                                {
                                    attend.length > 0
                                        ?
                                        <table className="table table-bordered">
                                            <thead>
                                                <tr>
                                                    <th>ATTENDANCE ID</th>
                                                    <th>ATTENDANCE DATE</th>
                                                    <th>CLIENT NAME</th>
                                                    
                                                    <th>DELETE</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {
                                                    attend.map((item, index) =>
                                                        <tr>
                                                            <td>{item.attend_id}</td>
                                                            <td>{new Date(item.attend_date).toLocaleDateString()}</td>
                                                            <td>{
                                                                client.map((item2, index2) =>
                                                                    item2.client_id == item.client_id
                                                                        ?
                                                                        item2.client_name
                                                                        :
                                                                        null
                                                                )
                                                            }</td>
                                                            <td><button className="btn btn-primary" onClick={() => deleteattend(item.attend_id)} >DELETE</button></td>
                                                        </tr>
                                                    )
                                                }
                                            </tbody>
                                        </table>
                                        :
                                        <h2>No Attendance Found</h2>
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

export default Trainer_View_Attendance;