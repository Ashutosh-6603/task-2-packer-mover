import { useState } from "react";
import quoteHumanImage from "../../assets/quote-form-human-image.png";

export default function QuoteForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    fromLocation: "",
    toLocation: "",
    serviceType: "",
    movingDate: "",
    message: "",
    typeOfMove: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Quote request submitted successfully!");
  };

  return (
    <section
      id="quote"
      className="relative flex items-center justify-center gap-2"
    >
      <div className="w-full py-14 flex items-center justify-between bg-[#282B3E]">
        <div className="container-size mx-auto px-2 md:px-10 relative z-10 w-[50%] ">
          <div className="text-start">
            <h2 className="text-3xl md:text-3xl font-semibold text-white mb-4">
              Get a Quote
            </h2>
            <p className="text-[#CCCCCC] text-sm font-medium mx-auto line-clamp-2 italic">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas
              venenatis augue nec pretium ornare, ante mauris congue dui.
            </p>
          </div>

          <div className="py-6">
            <form
              onSubmit={handleSubmit}
              className="space-y-6 flex flex-col items-start"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full pl-4 text-sm text-white pr-4 bg-[#3d4151] focus:border-primary focus:outline-none transition-colors"
                    placeholder="Your Name"
                  />

                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full pl-4 text-sm text-white pr-4 py-3  bg-[#3d4151] focus:border-primary focus:outline-none transition-colors"
                    placeholder="Email Address"
                  />

                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full pl-4 text-sm text-white pr-4 py-3  bg-[#3d4151] focus:border-primary focus:outline-none transition-colors"
                    placeholder="Your Number"
                  />

                  <input
                    type="text"
                    id="typeOfMove"
                    name="typeOfMove"
                    value={formData.typeOfMove}
                    onChange={handleChange}
                    required
                    className="w-full pl-4 text-sm text-white pr-4 py-3  bg-[#3d4151] focus:border-primary focus:outline-none transition-colors"
                    placeholder="Type of Move"
                  />

                  <input
                    type="text"
                    id="fromLocation"
                    name="fromLocation"
                    value={formData.fromLocation}
                    onChange={handleChange}
                    required
                    className="w-full pl-4 text-sm text-white pr-4 py-3  bg-[#3d4151] rounded-none focus:border-primary focus:outline-none transition-colors"
                    placeholder="From Zip"
                  />

                  <input
                    type="text"
                    id="toLocation"
                    name="toLocation"
                    value={formData.toLocation}
                    onChange={handleChange}
                    required
                    className="w-full pl-4 text-sm text-white pr-4 py-3  bg-[#3d4151] rounded-none focus:border-primary focus:outline-none transition-colors"
                    placeholder="To Zip"
                  />
                </div>

                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3  bg-[#3d4151] rounded-none focus:border-primary focus:outline-none transition-colors"
                  placeholder="Your Message"
                ></textarea>
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  className="bg-transparent border text-white px-3 py-2 border-white rounded-none hover:bg-[#ffb118] hover:text-white hover:border-[#ffb118] transition-colors"
                >
                  Submit Now
                </button>
              </div>
            </form>
          </div>
        </div>
        <div className="w-[30%] mb-[-80px] hidden md:flex">
          <img src={quoteHumanImage} alt="human" />
        </div>
      </div>
    </section>
  );
}
