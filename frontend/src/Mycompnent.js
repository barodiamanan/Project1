import { useEffect } from "react";

function Mycompnent(){
    useEffect(()=>{
        const script = document.createElement('script');
        script.src = "js/jquery-2.1.0.min.js";
        //script.async=true;
     

        const script2 = document.createElement('script');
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
        document.body.appendChild(script);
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
        }
       
    })
    return <>xyz</>;
}

export default Mycompnent;