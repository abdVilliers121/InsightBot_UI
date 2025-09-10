import {useNavigate} from "react-router-dom";
export const Error=()=>{
    const navigate = useNavigate();
    return <>
    <img src="" />
    <button onClick={()=>navigate(-1)}>Go Back</button>
    </>
}