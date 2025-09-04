import { use } from "react";
import { useSelector, useDispatch } from "react-redux";

const Home = () => {
  const thedata = useSelector((state) => state.number);
  // const user = useSelector((state) => state.user)
  const randomNumber = Math.random() * 100;
  const dispatch = useDispatch(randomNumber);
  return (
    <>
      <p>{thedata}</p>
      <h1>I manage state here</h1>
    </>
  );
};

export default Home;
