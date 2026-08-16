import { useState,useEffect } from "react";
import { useNavigate,useParams } from "react-router-dom";

function Client_View_Package_Detail() {
    let clientid = localStorage.getItem("clientid");
    const params = useParams();
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [duration, setDuration] = useState("");
    const [desc, setDesc] = useState("");
    const [price, setPrice] = useState("");
    const [imgpath, setImgpath] = useState("");

    const [booking,setBooking] = useState([]);

    useEffect(() => {
        getsinglepackagedetail();
    }, [])

    async function getsinglepackagedetail() {
        const result = await fetch(`http://localhost:5000/getsinglepackagedetail/${params.pid}`)
        const res = await result.json();
        setName(res.package_name);
        setDuration(res.duration);
        setDesc(res.description);
        setPrice(res.price);
        setImgpath("http://localhost:5000/package_img/" + res.package_img);
        // console.log(res);
    }

    useEffect(() => {
        getbookingdetail();
    }, [])

    async function getbookingdetail() {
        const result = await fetch(`http://localhost:5000/clientfetchbookingdetail/${clientid}`)
        const res = await result.json();
        if(res.result == "No Record Found")
        {
        
        }else{
            setBooking(res);
            console.log(res);
            console.log(booking.length);
        }
         
    }

    const bookpackage = async (e)=>{
        e.preventDefault();
        let pid = params.pid;
        const result = await fetch("http://localhost:5000/clientbookpackage",{
            method: "post",
            body: JSON.stringify({clientid,pid,price,duration}),
            headers: {
                "Content-Type": "application/json"
            }
        })

        let res = await result.json();
        if(result)
        {
            
            alert("Package Booked Successfully");
            navigate("/client_view_package");
        }else{
            navigate("/login");
        }
    }

    return (
        <>
            <section className="section" id="our-classNamees">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 offset-lg-3">
                            <div className="section-heading">
                                <h2>PACKAGE<em> DETAIL</em></h2>
                                <img src="assets/images/line-dec.png" alt="" />
                                <p>If you appreciate quality, then we are for you.</p>
                            </div>
                        </div>
                    </div>
                    <div className="row" id="tabs">
                        <div className="col-lg-6 pb-5">
                            <ul>
                                <li><img src={imgpath} style={{ width: "380px", height: "250px", marginLeft: "100px" }} alt="" /></li>

                            </ul>
                        </div>
                        <div className="col-lg-6">
                            <div className="contact-form">

                                <form id="contact" name="form1" method="post" onSubmit={bookpackage}>
                                    <div className="row">
                                        <div className="col-md-12 col-sm-12 mt-3">
                                            <fieldset>
                                                Package Name: {name}
                                            </fieldset>
                                        </div>
                                        <div className="col-md-12 col-sm-12 mt-3">
                                            <fieldset>
                                                Description: {desc}
                                            </fieldset>
                                        </div>
                                        <div className="col-md-12 col-sm-12 mt-3">
                                            <fieldset>
                                                Duration: {duration} Month
                                            </fieldset>
                                        </div>
                                        <div className="col-md-12 col-sm-12 mt-3">
                                            <fieldset>
                                                Price: &#8377; {price}/-
                                            </fieldset>
                                        </div>
                                       

                                        <div className="col-lg-12 mt-5">
                                            <fieldset>
                                                {
                                                    booking.book_date 
                                                    ?
                                                    <h2>You Already Have A Membership</h2>
                                                    :
                                                    <button type="submit" id="form-submit" className="main-button" name="btnbook" >BOOK PACKAGE</button>
                                                }
                                                
                                            </fieldset>
                                        </div>
                                    </div>
                                </form>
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

export default Client_View_Package_Detail;