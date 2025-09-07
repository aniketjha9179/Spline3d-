import Spline from "@splinetool/react-spline";
import { ExternalLink, Star } from "lucide-react";

const Features = () => {
  return (
    <section className="flex flex-col lg:flex-row items-center justify-between min-h-screen px-4 lg:px-8 max-w-7xl mx-auto overflow-hidden relative lg:mt-32">
      
      {/* 3D Model - Left side on desktop */}
      <div className="w-full lg:w-1/2 h-[400px] sm:h-[500px] lg:h-[700px] relative order-1 lg:order-1 lg:flex-1">
        <Spline
          data-aos="fade-right"
          data-aos-delay="200"
          data-aos-duration="2000"
          className="w-full h-full  rounded-2xl"
           scene="https://prod.spline.design/PvVIp0TSrsJY60T5/scene.splinecode"
          style={{
            width: "100%",
            height: "100%",
            transform: "scale(1.2)",
            transformOrigin: "center",
          }}
        />
      </div>

      {/* Content */}
      <div
        data-aos="fade-left"
        data-aos-delay="400"
        data-aos-duration="1500"
        className="w-full lg:w-1/2 z-10 order-2 lg:order-2 lg:flex-1 mt-8 lg:mt-0 lg:pl-20"
      >
        {/* Tag with gradient */}
        <div className="relative w-full max-w-[220px] sm:w-56 h-10 bg-gradient-to-r from-[#63e9d9] to-[#9b63e9] shadow-[0_0_20px_rgba(255,255,255,0.3)] rounded-full mx-auto lg:mx-0">
          <div className="absolute inset-[3px] bg-black rounded-full flex items-center justify-center gap-1 text-white">
            <Star className="w-4 h-4" />
            <span className="text-xs sm:text-sm font-medium">HIGHLIGHT FEATURE</span>
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-wide my-6 lg:my-8 text-white text-center lg:text-left">
          POWERED BY <br />
          3D EXPERIENCE
        </h2>

        {/* Description */}
        <p className="text-sm sm:text-base lg:text-lg tracking-wide text-gray-400 max-w-[32rem] text-center lg:text-left mx-auto lg:mx-0 px-2 lg:px-0">
          Immerse users with interactive 3D elements directly on your site.
          Make your product stand out using stunning visuals and dynamic
          animations created in Spline.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8 lg:mt-12 items-center lg:items-start justify-center lg:justify-start">
          <a
            className="inline-flex items-center gap-2 border border-[#2a2a2a] py-2.5 sm:py-3 px-5 rounded-full text-sm sm:text-base lg:text-lg font-semibold tracking-wide transition-all duration-300 hover:bg-[#1a1a1a] text-white w-full sm:w-auto text-center justify-center"
            href="#"
          >
            Learn More
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            className="inline-flex items-center gap-2 border border-[#2a2a2a] py-2.5 sm:py-3 px-7 lg:px-10 rounded-full font-semibold tracking-wide transition-all duration-300 hover:bg-gray-400 bg-gray-300 text-black w-full sm:w-auto text-center justify-center"
            href="#"
          >
            Try Demo
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Features;
