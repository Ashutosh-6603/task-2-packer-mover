import { useState, useEffect, useRef } from "react";
import { FaTwitter } from "react-icons/fa";

export default function Twitter() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [startX, setStartX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const carouselRef = useRef(null);

  const tweets = [
    {
      id: 1,
      username: "@movers",
      content:
        "We're there for you anytime you need us. Contact us for a consultation, estimate or any question you might have about your project or our work. https://t.co/yiuBQDwWOPk",
      time: "~ 2 days ago",
    },
    {
      id: 2,
      username: "@movers",
      content:
        "We're there for you anytime you need us. Contact us for a consultation, estimate or any question you might have about your project or our work. https://t.co/yiuBQDwWOPk",
      time: "~ 1 day ago",
    },
    {
      id: 3,
      username: "@movers",
      content:
        "We're there for you anytime you need us. Contact us for a consultation, estimate or any question you might have about your project or our work. https://t.co/yiuBQDwWOPk",
      time: "~ 3 days ago",
    },
  ];

  useEffect(() => {
    if (isDragging) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % tweets.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [tweets.length, isDragging]);

  const handleDragStart = (e) => {
    setIsDragging(true);
    setStartX(e.type.includes("mouse") ? e.clientX : e.touches[0].clientX);
  };

  const handleDragMove = (e) => {
    if (!isDragging) return;

    const currentX = e.type.includes("mouse")
      ? e.clientX
      : e.touches[0].clientX;
    const diff = startX - currentX;
    setDragOffset(diff);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;

    setIsDragging(false);
    const threshold = carouselRef.current.offsetWidth * 0.2;

    if (dragOffset > threshold && currentSlide < tweets.length - 1) {
      setCurrentSlide((prev) => prev + 1);
    } else if (dragOffset < -threshold && currentSlide > 0) {
      setCurrentSlide((prev) => prev - 1);
    }

    setDragOffset(0);
  };

  const getTransform = () => {
    const baseTransform = -currentSlide * 100;
    const dragPercentage =
      (dragOffset / carouselRef.current?.offsetWidth) * 100;
    return `translateX(calc(${baseTransform}% + ${-dragPercentage}%))`;
  };

  return (
    <section className="bg-[#FFB728] py-12">
      <div className="container-size flex items-center gap-10">
        <FaTwitter className="text-8xl text-white" />
        <span className="border border-white h-20"></span>
        <div
          ref={carouselRef}
          className="flex-1 relative overflow-hidden cursor-grab active:cursor-grabbing"
          onMouseDown={handleDragStart}
          onMouseMove={handleDragMove}
          onMouseUp={handleDragEnd}
          onMouseLeave={handleDragEnd}
          onTouchStart={handleDragStart}
          onTouchMove={handleDragMove}
          onTouchEnd={handleDragEnd}
        >
          <div
            className="flex transition-transform duration-300 ease-in-out"
            style={{
              transform: getTransform(),
              transition: isDragging ? "none" : "transform 0.3s ease-in-out",
            }}
          >
            {tweets.map((tweet) => (
              <div
                key={tweet.id}
                className="w-full flex-shrink-0 px-4 select-none"
              >
                <div className="text-black">
                  <p className="font-bold text-xl">{tweet.username}</p>
                  <p className="text-lg mb-4">{tweet.content}</p>
                  <div className="flex items-center gap-4">
                    <span>{tweet.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
