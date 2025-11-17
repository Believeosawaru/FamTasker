import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./testimonials.css"

import personTwo from "../../assets/person-pic-2.jpg";

const testimonials = [
  {
    img: personTwo,
    name: "Grace Osun",
    role: "Designer",
    quote: "This app has brought more peace to our home. My kids are more responsible, the app is a game changer."
  },
  {
    img: personTwo,
    name: "Grace Osun",
    role: "Designer",
    quote: "This app has brought more peace to our home. My kids are more responsible, the app is a game changer."
  },
  {
    img: personTwo,
    name: "Grace Osun",
    role: "Designer",
    quote: "This app has brought more peace to our home. My kids are more responsible, the app is a game changer."
  }
];

const Testimonials = () => {

const NextArrow = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="absolute right-3 -top-20 transform -translate-y-1/2 bg-primary text-white px-3 py-[5px] rounded-full z-10"
    >
      &gt;
    </button>
  );
};

const PrevArrow = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="absolute -top-20 right-13 transform -translate-y-1/2 bg-primary text-white px-3 py-[5px] rounded-full z-10"
    >
      &lt;
    </button>
  );
};


  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,
  nextArrow: <NextArrow />,
  prevArrow: <PrevArrow />,
    variableWidth: true,
    slidesToScroll: 1
  };

  return (
    <div className="mt-5">
      <Slider {...settings}>
        {testimonials.map((t, index) => (
          <div
            key={index}
            className="px-2"
            style={{ width: 300 }}
          >
            <div className="bg-white p-5 rounded-sm">
              <div className="flex items-center">

                <img src={t.img} alt="" className="w-13 h-13 rounded-full object-cover" />

                <div className="ml-1">
                  <h6 className="text-primary marriweather font-semibold">{t.name}</h6>

                  <p className="work-sans text-secondary font-medium">{t.role}</p>
                </div>
              </div>

              <p className="work-sans mt-1 text-sm">{t.quote}</p>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Testimonials;
