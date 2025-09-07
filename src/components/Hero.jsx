import Spline from "@splinetool/react-spline";
import { ExternalLink, Gem } from "lucide-react";

const Hero = () => {
  return (
    <main className="flex flex-col lg:flex-row lg:mt-20 items-center justify-between min-h-screen px-4 lg:px-8 max-w-7xl mx-auto overflow-hidden relative">
      {/* 3D Model - First on mobile, right side on desktop */}
      <div className="w-full lg:w-1/2 h-[400px] sm:h-[500px] lg:h-[700px] relative order-1 lg:order-2 lg:flex-1">
        <Spline
data-aos="fade-zoom-in"
     data-aos-easing="ease-in-back"
     data-aos-delay="300"
     data-aos-offset='0'
     data-aos-duration="3000"

          className="w-full h-full"
          scene="https://prod.spline.design/BVBG8CBC5tQFTGNe/scene.splinecode"
          style={{
            width: '100%',
            height: '100%',
            transform: 'scale(1.2)',
            transformOrigin: 'center'
          }}
        />
      </div>

      {/* Content - Second on mobile, left side on desktop */}
      <div 
        data-aos="fade-left"
                data-aos-anchor="#example-anchor"
                data-aos-offset="700"
                data-aos-duration="700"
      className="w-full lg:w-1/2 z-10 order-2 lg:order-1 lg:flex-1 mt-8 lg:mt-0 lg:pr-8">
        {/* tag box with gradient border */}
        <div className="relative w-full max-w-[200px] sm:w-48 h-10 bg-gradient-to-r from-[#656565] to-[#e99b63] shadow-[0_0_15px_rgba(255,255,255,0.4)] rounded-full mx-auto lg:mx-0">
          <div className="absolute inset-[3px] bg-black rounded-full flex items-center justify-center gap-1 text-white">
            <Gem className="w-4 h-4" />
            <span className="text-xs sm:text-sm font-medium">INTRODUCING</span>
          </div>
        </div>

        {/* main heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold tracking-wider my-6 lg:my-8 text-white text-center lg:text-left">
          EMAIL FOR <br />
          DEVELOPERS
        </h1>

        {/* description */}
        <p className="text-sm sm:text-base lg:text-lg tracking-wider text-gray-400 max-w-[30rem] text-center lg:text-left mx-auto lg:mx-0 px-2 lg:px-0">
          The best way to reach humans instead of spam folders, deliver
          transactional and marketing emails at scale
        </p>

        {/* buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8 lg:mt-12 items-center lg:items-start justify-center lg:justify-start">
          <a
            className="inline-flex items-center gap-2 border border-[#2a2a2a] py-2.5 sm:py-3 px-4 sm:px-5 rounded-full text-sm sm:text-base lg:text-lg font-semibold tracking-wider transition-all duration-300 hover:bg-[#1a1a1a] text-white w-full sm:w-auto text-center justify-center"
            href="#"
          >
            Documentation
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            className="inline-flex items-center gap-2 border border-[#2a2a2a] py-2.5 sm:py-3 px-6 sm:px-8 lg:px-10 rounded-full font-semibold tracking-wider transition-all duration-300 hover:bg-gray-400 bg-gray-300 text-black w-full sm:w-auto text-center justify-center"
            href="#"
          >
            Get Started
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </main>
  );
};

export default Hero;