import { useNavigate } from "react-router";

const Back = () => {

  let navigate = useNavigate();
  return (
    <button className="back-btn" onClick={() => navigate(-1)}>
      Go Back
    </button>
  );
}

export default Back