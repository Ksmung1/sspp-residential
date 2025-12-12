import { Link } from "react-router-dom";
import { BookOpen, Users, Award, Image as ImageIcon, Target, Eye } from "lucide-react";
import home from "../assets/home.jpg";
import { useEffect, useState } from "react";
import axiosInstance from "../../api";
import HeroCarousel from "../components/HeroCarousel";
import { galleryData } from "../data/data";

const Home = () => {
  const features = [
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Academic Excellence",
      description:
        "Comprehensive curriculum designed to foster critical thinking and academic success.",
      link: "/academic",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Experienced Management",
      description:
        "Dedicated leadership team committed to student growth and school development.",
      link: "/management",
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Performance Records",
      description:
        "Track our students' outstanding achievements and academic milestones.",
      link: "/performance",
    },
    {
      icon: <ImageIcon className="w-6 h-6" />,
      title: "School Gallery",
      description:
        "Explore our campus, events, and student activities through photos.",
      link: "/gallery",
    },
  ];

  const [slideImages, setSlideImages] = useState([home])

  const values = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Our Mission",
      description:
        "The mission of the school is to cater a maximum number of children to be a beneficiary of the programme as inclusive and fair as possible. We pledged to give a quality and holistic education to the students admitted in our institution.",
    },
    {
      icon: <Eye className="w-6 h-6" />,
      title: "Our Vision",
      description:
        "To be a leading educational institution recognized for academic excellence and character development.",
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Our Values",
      description:
        "Integrity, Excellence, Respect, Innovation, and Community Service guide everything we do.",
    },
  ];

  const [galleryItems, setGalleryItems] = useState([])


    const [current, setCurrent] = useState(0);

  const goTo = (index) => {
    if (index < 0) index = galleryItems.length - 1;
    if (index >= galleryItems.length) index = 0;
    setCurrent(index);
  };

  const goPrev = () => goTo(current - 1);
  const goNext = () => goTo(current + 1);


    useEffect(() => {
    (async () => {
      try {
        const res = await galleryData();
        const slides = await axiosInstance.get('/api/residential-banners')
        console.log("RES:", res)
        setGalleryItems(res || []);
        setSlideImages(slides.data.data || slides.data || [])
      } catch (err) {
        console.log(err);
      }
    })();
  }, []);


    const filteredItems = [...galleryItems]
      .sort((a, b) => new Date(b.date) - new Date(a.date)) 
      .slice(0, 3); 


  return (
    <div>
      {/* HERO HEADING */}
      <HeroCarousel slideImages={slideImages}/>

      {/* Features Section */}
      <section className="pt-15 md:pt-30 bg-white">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-20">
          <div className="flex gap-3">
            <span className="h-1 w-10 md:w-32  bg-[#154D88]"></span>
            <h2 className="text-lg md:text-3xl -mt-3 md:text-xl font-light text-start mb-16 text-black">
              Why Choose <br />
              <span className="text-[#154D88] text-2xl md:text-3xl font-semibold">
                Siamsinpawlpi Residential School?
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1  rounded-md md:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-8">
            {features.map((feature, index) => (
              <Link
                key={index}
                to={feature.link}
                className="group shadow-sm border border-gray-200 block p-3 md:p-5 rounded-md  hover:bg-white/10 hover:border-white/20 transition-all duration-500"
              >
                <div
                  className="mb-4 text-gray-700 group-hover:text-pink-300 transition-colors duration-300"
                >
                  {/* {feature.icon} */}
               
                <h3
                  className="text-lg text-[#154D88] font-semibold mb-2  group-hover:text-white transition-colors"
                >
                  {feature.title}
                </h3>
                </div>
                <p
                  className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-300 transition-colors"
                >
                  {feature.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      
      <section className="py-24 bg-gray-50">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-20">
          <div className="grid grid-cols-3 md:grid-cols-3 gap-16 text-center">
            <div>
              <div className="md:text-5xl text-2xl lg:text-6xl font-light text-black mb-3">
                500+
              </div>
              <div className="text-gray-500 text-[10px] md:text-sm uppercase tracking-wide">
                Students
              </div>
            </div>
            <div>
            <div className="md:text-5xl text-2xl lg:text-6xl font-light text-black mb-3">
            50+
              </div>
              <div className="text-gray-500 text-[10px] md:text-sm uppercase tracking-wide">
                Faculty Members
              </div>
            </div>
            <div>
            <div className="md:text-5xl text-2xl lg:text-6xl font-light text-black mb-3">
            25+
              </div>
              <div className="text-gray-500 text-[10px] md:text-sm uppercase tracking-wide">
                Years of Excellence
              </div>
            </div>
          </div>
        </div>
      </section>

        <section className="py-24 bg-white">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-20 text-center">
          <h2 className="text-3xl md:text-4xl font-light mb-4 text-black">
            Our School Gallery
          </h2>
          <div className="md:grid rounded-md overflow-hidden hidden grid-cols-3 gap-5">
         {filteredItems.map((item, i) => (
              <div
                key={i}
                onClick={()=>handleSelect(item)}
                className="group cursor-pointer aspect-video rounded-md overflow-hidden overflow-hidden"
              >
                <div className="aspect-video bg-gray-100 flex items-center justify-center relative overflow-hidden mb-4">
                  <img src={item.imageUrl} className="w-full h-full object-cover text-gray-300" />
                </div>
                   <div className='flex items-center justify-between'>
                  <div className="flex flex-col">
                    <span className="text-[10px] w-full text-left text-gray-500 uppercase tracking-wide">{item.category}</span>
                    <h3 className="text-base text-sm font-medium mt-1 text-black">{item.title}</h3>
                  </div>
                  <div>
                    <span className="text-xs lg:hidden block text-gray-800 uppercase tracking-wide">{item.date}</span>
                  </div>
                </div>
              </div>
            ))}          </div>


          <div className="relative md:hidden mt-8 mb-8 overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {filteredItems.map((item, index) => {
                const isActive = index === current;

                return (
                  <div
                    key={index}
                    className="w-full flex-shrink-0 px-1"
                  >
                    <div
                      onClick={() => handleSelect(item)}
                      className={`group rounded-md overflow-hidden cursor-pointer transition-transform duration-700 ${
                        isActive ? "scale-[1.02]" : "scale-100"
                      }`}
                    >
                      <div className="aspect-video h-full  bg-gray-100 flex items-center justify-center relative overflow-hidden mb-4 rounded-md shadow-sm">
                        <img
                          src={item.img}
                          className={`w-full h-full object-cover transform transition-transform duration-700 ease-out group-hover:scale-105 ${
                            isActive ? "scale-105" : "scale-100"
                          }`}
                          alt={item.title}
                        />
                        <div className="pointer-events-none absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>

                      <div className="flex items-center justify-between text-left">
                        <div>
                          <span className="text-xs text-gray-500 uppercase tracking-wide">
                            {item.category}
                          </span>
                          <h3 className="text-base font-medium mt-1 text-black">
                            {item.title}
                          </h3>
                        </div>
                        <div>
                          <span className="text-xs block text-gray-800 uppercase tracking-wide">
                            {item.date}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Controls */}
            <button
              type="button"
              onClick={goPrev}
              className="absolute left-2 top-1/2 -translate-y-1/2 hidden h-9 w-9 items-center justify-center rounded-full bg-white/90 text-gray-800 shadow hover:bg-gray-100 transition sm:flex"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={goNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 hidden h-9 w-9 items-center justify-center rounded-full bg-white/90 text-gray-800 shadow hover:bg-gray-100 transition sm:flex"
            >
              ›
            </button>

            {/* Dots */}
            <div className="mt-4 flex items-center justify-center gap-2">
              {filteredItems.map((item, index) => {
                const isActive = index === current;
                return (
                  <button
                    key={index}
                    onClick={() => goTo(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-6 bg-gray-900"
                        : "w-2 bg-gray-400 hover:bg-gray-600"
                    }`}
                    aria-label={item.title}
                  />
                );
              })}
            </div>
          </div>

          <Link
            to="/gallery"
            className="bg-black md:mt-6 rounded-md text-white px-8 py-2 text-sm font-medium hover:bg-gray-800 transition-colors inline-block"
          >
            View all
          </Link>
        </div>
      </section>


      {/* VALUES */}
      <section className="py-24 bg-gray-50">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 ">
            {values.map((value, index) => (
              <div key={index}>
                <div className="flex gap-2">
                  <div className="mb-6 text-black">{value.icon}</div>
                  <h3 className="text-xl font-medium mb-3 text-black">
                    {value.title}
                  </h3>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-20 text-center">
          <h2 className="text-3xl md:text-4xl font-light mb-4 text-black">
            Ready to Join Our Community?
          </h2>
          <p className="text-lg mb-8 text-gray-500 font-light">
            Get in touch with us to learn more about admissions and enrollment.
          </p>
          <Link
            to="/contact"
            className="bg-black text-white  py-3 text-sm font-medium hover:bg-gray-800 transition-colors inline-block"
          >
            Contact Us Today
          </Link>
        </div>
      </section> */}


    </div>
  );
};


export default Home;
