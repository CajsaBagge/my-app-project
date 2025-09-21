import { Link } from "react-router-dom";

const Hero = ({ title, subtitle, image, ctaText, ctaLink }) => {
  return (
    <section
      className="relative w-full h-[500px] sm:h-[600px] md:h-[700px] 
     flex items-center justify-center text-center sm:justify-start
      lg:text-left px-4 sm:px-16 bg-gray-100 sm:mt-10"
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/10"></div>

      {/* Text och knapp */}
      <div className="relative z-10 max-w-3xl text-white">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
          {title}
        </h1>
        <p className="text-lg sm:text-xl mb-6">{subtitle}</p>

        {ctaText && ctaLink && (
          <Link
            to={ctaLink}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-300"
          >
            {ctaText}
          </Link>
        )}
      </div>
    </section>
  );
};

export default Hero;
