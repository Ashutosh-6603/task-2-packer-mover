import "./Testimonials.css";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import carouselImage from "../../assets/carousel-image.jpg";

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 1,
    slidesToSlide: 1,
  },
  tablet: {
    breakpoint: { max: 1024, min: 640 },
    items: 1,
    slidesToSlide: 1,
  },
  mobile: {
    breakpoint: { max: 639, min: 0 },
    items: 1,
    slidesToSlide: 1,
  },
};

const testimonialsData = [
  {
    id: 1,
    imageUrl: carouselImage,
    name: "Mabel Parker",
    position: "Designer",
    text: "Etiam quis tortor tortor. Suspendisse pellentesque, erat vitae auctor scelerisque, felis quam feugiat tels, sit aaet pharetra ex purus et elit. Morbi lectus sapien lentesque nam saaq pecrat posuere purus. Proin scelerisque pharetra",
  },
  {
    id: 2,
    imageUrl: carouselImage,
    name: "John Smith",
    position: "Developer",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam euismod, nisl eget ultricies ultricies, nunc nisl aliquam nisl, eget ultricies nisl nisl eget nisl.",
  },
  {
    id: 3,
    imageUrl: carouselImage,
    name: "Sarah Johnson",
    position: "Marketing Manager",
    text: "Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Nullam euismod, nisl eget ultricies ultricies, nunc nisl aliquam nisl.",
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials-section bg-image">
      <div className="bg-[rgba(46,50,67,0.92)] py-12 md:py-16 lg:py-20">
        <h2 className="text-2xl md:text-3xl lg:text-4xl w-full font-semibold text-white text-center mb-12 md:mb-16">
          Our Testimonials
        </h2>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Carousel
            responsive={responsive}
            autoPlay={true}
            autoPlaySpeed={5000}
            swipeable={true}
            draggable={true}
            showDots={true}
            infinite={true}
            partialVisible={false}
            dotListClass="custom-dot-list-style"
            containerClass="carousel-container"
            itemClass="carousel-item-padding-40-px"
          >
            {testimonialsData.map((testimonial) => {
              return (
                <div
                  className="testimonial-slide flex flex-col items-center text-center"
                  key={testimonial.id}
                >
                  <div className="mb-8 md:mb-10">
                    <div className="rounded-full overflow-hidden h-32 w-32 md:h-40 md:w-40 border-4 border-white/20 shadow-xl">
                      <img
                        src={testimonial.imageUrl}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="max-w-4xl mx-auto mb-8 md:mb-10">
                    <p className="text-white leading-relaxed md:leading-loose font-light italic">
                      "{testimonial.text}"
                    </p>
                  </div>

                  <div className="text-white">
                    <h4 className="font-semibold text-xl md:text-2xl mb-2">
                      {testimonial.name}
                    </h4>
                    <p className="text-gray-300 text-base md:text-lg">
                      {testimonial.position}
                    </p>
                  </div>
                </div>
              );
            })}
          </Carousel>
        </div>
      </div>
    </section>
  );
}
