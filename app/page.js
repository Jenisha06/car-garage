export default function HeroSection() {
  return (
    <div className="bg-gray-100">
      <div className="flex flex-col gap-10">
        <div className="bg-black text-white h-[100vh] mx-22 rounded-4xl">
          <Navbar />
          <Hero />
          <Service />
          <AboutUs />
          <Gallery />
          <Questions />
        </div>
      </div>
    </div>
  );
}

function Navbar() {
  return (
    <div className="bg-[#232323] h-auto md:h-24 flex flex-col md:flex-row justify-between items-center mx-auto px-4 md:px-12 w-full md:w-[90%] rounded-b-4xl py-4 md:py-0">
      <div className="mb-4 md:mb-0">
        <img
          src="https://themehealer.com/php-template/crank-php/assets/images/resources/logo-1.png"
          className="h-10"
          alt="Crank Logo"
        />
      </div>
      <div className="flex flex-wrap justify-center md:justify-start gap-4 w-full md:w-auto mb-4 md:mb-0">
        <a href="#home" className="text-red-600 underline decoration-red-700 font-bold">Home</a>
        <a href="#aboutus" className="font-bold text-white">About us</a>
        <a href="#services" className="font-bold text-white">Services</a>
        <a href="#shop" className="font-bold text-white">Shop</a>
        <a href="#blog" className="font-bold text-white">Blog</a>
        <a href="#contact" className="font-bold text-white">Contact</a>
      </div>
      <div className="flex gap-2 md:gap-4">
        <div className="bg-white h-10 w-10 rounded-full flex items-center justify-center">
          <img src="/facebook.png" className="h-6" alt="Facebook" />
        </div>
        <div className="bg-white h-10 w-10 rounded-full flex items-center justify-center">
          <img src="/twitter.png" className="h-6 rounded-full" alt="Twitter" />
        </div>
        <div className="bg-gray-500 h-10 w-10 rounded-full"></div>
        <div className="bg-gray-500 h-10 w-10 rounded-full"></div>
      </div>
    </div>
  );
}

function Hero() {
  const stats = [
    { value: "600+", label: "Team Member" },
    { value: "2k+", label: "Service Complete" },
    { value: "53+", label: "Winning Award" },
    { value: "3k+", label: "Client Review" },
  ];

  return (
    <div className="flex flex-col md:flex-row justify-between items-center px-4 md:px-12 h-auto md:h-[80vh] ml-0 md:ml-14 relative">
      <div className="text-center md:text-left mt-10 md:mt-0">
        <h1 className="text-4xl md:text-6xl font-medium">
          Where Quality Is A <br />
          Service Meets The <br />
          <span className="text-red-600">Open Road</span>
        </h1>
        <p className="mt-6 md:mt-8">Car service is essential for maintaining the performance</p>
        <button className="border border-red-600 bg-black px-6 py-3 rounded-2xl my-6 md:my-10 font-bold">
          Get Started
        </button>
      </div>

      <img
        src="https://themehealer.com/php-template/crank-php/assets/images/resources/main-slider-img-2.jpg"
        className="w-full md:w-auto h-64 md:h-130 rounded-3xl mt-6 md:mt-0"
        alt="Hero Image"
      />

      <div className="w-full md:w-[80%] h-auto md:h-40 mx-auto bg-white rounded-3xl shadow-2xl mt-10 md:absolute md:bottom-[-5rem] flex flex-wrap md:flex-nowrap justify-around items-center px-6 py-4">
        {stats.map((item, index) => (
          <div key={index} className="flex flex-col items-center w-1/2 md:w-auto mb-4 md:mb-0">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800">{item.value}</h3>
            <p className="text-black">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Service() {
  return (
    <div className="bg-white min-h-[80vh] w-full mx-auto rounded-3xl mt-40 flex flex-col justify-center items-center shadow-2xl p-6 md:p-10">
      <p className="text-sm font-bold mb-4 text-red-500 p-2 md:p-5">LATEST SERVICE</p>
      <h1 className="text-2xl md:text-4xl font-medium text-black text-center p-2 md:p-4">
        Your Trusted Car Provider Keeping
      </h1>
      <h1 className="text-2xl md:text-4xl font-medium mb-6 md:mb-8 text-black text-center">
        Your Vehicle
      </h1>

      <div className="flex flex-col md:flex-row justify-center md:justify-around items-center w-full gap-6">
        {/* Card 1 */}
        <ServiceCard title="Transformation Advising" />
        {/* Card 2 */}
        <ServiceCard title="Easy Drive Maintenance" />
        {/* Card 3 */}
        <ServiceCard title="Elite Auto Services" />
      </div>
    </div>
  );
}

function ServiceCard({ title }) {
  return (
    <div className="h-auto md:h-60 w-full md:w-[350px] rounded-xl flex flex-col items-center justify-center border-2 border-black bg-white text-black transition-all duration-300 hover:scale-105 hover:bg-gradient-to-r hover:from-[#400010] hover:to-[#05116e] hover:text-white p-4">
      <div className="bg-gradient-to-r from-[#400010] to-[#05116e] h-16 w-16 rounded-full flex items-center justify-center mb-4"></div>
      <h2 className="text-center text-lg md:text-xl font-semibold mb-2">{title}</h2>
      <p className="text-center text-sm px-2 md:px-4">
        Car service is essential for maintaining the performance and longevity of your vehicle. <br /> From oil changes Car service
      </p>
    </div>
  );
}

function AboutUs() {
  return (
    <div className="py-20">
      <div className="pb-15 text-black w-[85%] mx-auto flex md:flex-row flex-col justify-between">
        <div>
          <p className="text-red-500 font-bold text-sm">ABOUT US</p>
          <h1 className="text-5xl font-bold my-4">
            Fast and Reliable Car Care <br />
            Your Car Our Priority
          </h1>
          <p className="my-4">
            Car service is essential for maintaining the performance and <br /> longevity of your vehicle. From oil changes
          </p>
          <div>
            <Lists text="Fast and Reliable Car Care Your Car Our Priority" />
            <Lists text="Free with Our Services Care for Your Car" />
            <Lists text="Top-notch Care for Your Vehicle Your Vehicle" />
            <Lists text="Expert Service for Your Vehicle Drive Stress" />
            <Lists text="Your Trusted Car Service Provider" />
          </div>
        </div>
      </div>

      <div className="bg-black flex md:flex-row flex-col gap-10 py-10 px-10 md:justify-between w-[90%] rounded-lg mx-auto">
        <img src="https://themehealer.com/php-template/crank-php/assets/images/brand/brand-1-5.png" alt="Brand 1" />
        <img src="https://themehealer.com/php-template/crank-php/assets/images/brand/brand-1-2.png" alt="Brand 2" />
        <img src="https://themehealer.com/php-template/crank-php/assets/images/brand/brand-1-3.png" alt="Brand 3" />
        <img src="https://themehealer.com/php-template/crank-php/assets/images/brand/brand-1-4.png" alt="Brand 4" />
        <img src="https://themehealer.com/php-template/crank-php/assets/images/brand/brand-1-1.png" alt="Brand 5" />
      </div>
    </div>
  );
}

function Lists({ text }) {
  return (
    <div className="flex my-2 items-center">
      <img src="/chevron.png" className="w-4 h-4 mr-3" alt="chevron" />
      <p className="font-bold text-md">{text}</p>
    </div>
  );
}

function Gallery() {
  return (
    <div className="md:w-[85%] mx-auto py-20">
      <p className="text-red-500 font-bold text-sm mx-4 md:mx-0">LATEST GALLERY</p>
      <div className="flex md:flex-row flex-col justify-between mx-4 md:mx-0">
        <h1 className="text-5xl font-bold my-4 text-black">
          Quality Service, Every Time <br /> Drive Safe Stay Secure
        </h1>
        <p className="my-4 self-end">
          Car service is essential for maintaining the performance and <br /> longevity of your vehicle. From oil changes
        </p>
      </div>
      <div className="flex flex-col gap-4 md:pt-20">
        <div className="flex md:flex-row flex-col gap-4 items-center justify-between">
          <img className="rounded-lg w-90 h-80" src="https://themehealer.com/php-template/crank-php/assets/images/gallery/gallery-1-1.jpg" alt="Gallery 1" />
          <img className="rounded-lg w-90 h-80" src="https://themehealer.com/php-template/crank-php/assets/images/gallery/gallery-1-2.jpg" alt="Gallery 2" />
          <img className="rounded-lg w-90 h-80" src="https://themehealer.com/php-template/crank-php/assets/images/gallery/gallery-1-6.jpg" alt="Gallery 3" />
        </div>
        <div className="flex md:flex-row flex-col gap-4 items-center justify-between">
          <img className="rounded-lg w-90 h-80" src="https://themehealer.com/php-template/crank-php/assets/images/gallery/gallery-1-3.jpg" alt="Gallery 4" />
          <img className="rounded-lg w-90 h-80" src="https://themehealer.com/php-template/crank-php/assets/images/gallery/gallery-1-5.jpg" alt="Gallery 5" />
          <img className="rounded-lg w-90 h-80" src="https://themehealer.com/php-template/crank-php/assets/images/gallery/gallery-1-4.jpg" alt="Gallery 6" />
        </div>
      </div>
    </div>
  );
}

function Questions() {
  return (
    <div className="md:w-[85%] mx-auto py-10 dark:text-white">
      <p className="text-red-500 font-bold text-sm text-center">ASK QUESTION</p>
      <h1 className="text-5xl font-bold my-4 text-center text-black">
        Got Questions? We&apos;ve <br /> Got Answers
      </h1>
      <div className="py-10 mx-4 md:mx-0">
        <QuestionCard no={"01"} question={"What types of businesses do you support?"} />
        <QuestionCard no={"02"} question={"How do I track my vehicle?"} />
        <QuestionCard no={"03"} question={"What payment methods do you accept?"} />
        <QuestionCard no={"04"} question={"How often should I service my vehicle?"} />
      </div>
    </div>
  );
}

function QuestionCard({ no, question }) {
  return (
    <div className="flex dark:bg-black flex-row justify-between my-4 items-center bg-white py-4 px-8 border-2 rounded-xl">
      <p className="font-bold text-lg">{no}. &nbsp; {question}</p>
      <div className="flex justify-center items-center bg-gray-200 self-end rounded-full p-3">
        <img className="h-2 w-2" src="/right-chevron.png" alt="arrow" />
      </div>
    </div>
  );
}