import { useState } from "react";



// function Signup() {
//   return (
//     <>
//       <div className="container text-center ">
//         <h1 style={{ paddingTop: "160px" }}>
//           Open a free demat & trading account online
//         </h1>
//         <p className="fs-4 text-muted">
//           Start investing brokerage free and join a community of 1.5+ crore
//           investors and traders
//         </p>
//         <div className="row align-items-center">
//           <div className="col-6">
//             <img
//               src="signup.svg"
//               alt=""
//               style={{ height: "500px", width: "500px", marginLeft: "200px" }}
//             />
//           </div>
//           <div className="col-6">
//             <h3 className="mr-2">Signup now</h3>
//             <p>Or track your existing application</p>
//             <label htmlFor="phone">
//               <input
//                 type="tel"
//                 placeholder="enter your number"
//                 id="phone"
//                 name="phone"
//                 className="form-control mt-4"
//               />
//               <button className="btn btn-primary px-4 py-2 mx-auto mt-3 ">
//                 get OTP
//               </button>
//             </label>



//             <p className="mt-4">
//               By proceeding, you agree to the Zerodha{" "}
//               <a
//                 href="https://zerodha.com/terms-and-conditions"
//                 style={{ textDecoration: "none" }}
//               >
//                 terms
//               </a>{" "}
//               &{" "}
//               <a
//                 href="https://zerodha.com/privacy-policy"
//                 style={{ textDecoration: "none" }}
//               >
//                 privacy policy
//               </a>
//             </p>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Signup;




function Signup() {
  const[phone, setphone]=useState("");
  const[OtpSent,setOtpSent]=useState(false)
  const[otp,setotp]=useState("")
  const[generateOtp,setgenerateOtp]=useState("")


  const handleGetOtp=()=>{
    if (!/^[6-9]\d{9}$/.test(phone)){
      alert("plzz enter your valid mob no")
      return;
    }


    const otpCode=math.floor(100000+math.random()*900000).tostring();
    setgenerateOtp(otpCode)
    setOtpSent(true)


    console.log("otp send",otpCode);
    alert(`otp sent:${otpCode}`);
  }


  const handlVarifyOtp=()=>{
    if(otp===generateOtp){
      alert("otp was varifyed")
    }
    else{
      alert("otp was not matched")
    }
  }
  return (
    <>
      <div className="container text-center">
        <h1 style={{ paddingTop: "160px" }}>
          Open a free demat & trading account online
        </h1>
        <p className="fs-4 text-muted">
          Start investing brokerage free and join a community of 1.5+ crore
          investors and traders
        </p>

        <div className=" d-flex">
          {/* Left Image */}
          <div className="col-6 mr-4" >
            <img
              src="signup.svg"
              alt="Signup Illustration"
              style={{ height: "500px", width: "500px", marginLeft: "200px",}}
            />
          </div>

          {/* Right Form */}
          <div className="col-6 text-start" style={{marginLeft:"100px", marginTop:"130px"}}>
            <h3 className="fw-semibold">Signup now</h3>
            <p className="text-muted">Or track your existing application</p>

            {/* Phone Input with Flag */}
            <div
              className="d-flex align-items-center border rounded mt-4 mb-3 h-40"
              style={{ maxWidth: "300px" }}
            >
              <span
                className="d-flex align-items-center px-2 border-end bg-light"
                style={{ fontSize: "14px" }}
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/en/4/41/Flag_of_India.svg"
                  alt="India Flag"
                  style={{ width: "20px", height: "14px", marginRight: "6px" }}
                />
                +91
              </span>
              <input
                type="tel"
                placeholder="Enter your mobile number"
                id="phone"
                name="phone"
                value={phone}
                onChange={(e)=>{
                  setphone(e.target.value)
                }}
                className="form-control border-0"
                style={{ fontSize: "14px" }}
              />
            </div>

            {/* Get OTP Button */}
            <button
              className="btn  mt-3"
              style={{
                backgroundColor: "#3379d7",
                color: "#fff",
                padding: "10px",
                fontSize: "16px",
                width:"130px"
              }}
              onClick={handleGetOtp}
            >
              Get OTP
            </button>



             {OtpSent && (
            <>
              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="form-control mt-3"
                style={{ maxWidth: "300px" }}
              />
              <button
                className="btn w-100 mt-3"
                style={{
                  backgroundColor: "#28a745",
                  color: "#fff",
                  padding: "10px",
                  fontSize: "16px",
                }}
                onClick={handleVerifyOtp}
              >
                Verify OTP
              </button>
            </>
          )}

            {/* Terms and Privacy */}
            <p className="mt-4 text-muted" style={{ fontSize: "13px" }}>
              By proceeding, you agree to the Zerodha{" "}
              <a
                href="https://zerodha.com/terms-and-conditions"
                style={{ textDecoration: "none" }}
              >
                terms
              </a>{" "}
              &{" "}
              <a
                href="https://zerodha.com/privacy-policy"
                style={{ textDecoration: "none" }}
              >
                privacy policy
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Signup;

