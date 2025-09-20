import Spot from "./Spot";

const Spots = ({ spots }) => {
  return (
    <div className="hidden lg:flex
  lg:flex-row gap-4 mt-8 px-4 sm:px-16">
      {spots.map((spot, index) => (
        <Spot
          key={index}
          image={spot.image}
          text={spot.text}
          link={spot.link}
        />
      ))}
    </div>
  );
};

export default Spots;