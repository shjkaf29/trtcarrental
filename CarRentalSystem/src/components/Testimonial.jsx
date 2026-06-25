import React from "react";
import Title from "./Title";
import { assets } from "../assets/assets";
import { motion } from "motion/react";

const Testimonial = () => {
  const testimonials = [
    {
      name: "Abdul Karim",
      location: "Pabna",
      rating: 5,
      testimonial:
        "I rented a Toyota Axio for a family trip to Rajshahi. The booking process was simple and the car was very clean.",
    },
    {
      name: "Nusrat Jahan",
      location: "Rajshahi",
      rating: 5,
      testimonial:
        "Excellent service and affordable pricing. The owner was very helpful and the vehicle was in great condition.",
    },
    {
      name: "Mahmud Hasan",
      location: "Bogura",
      rating: 4,
      testimonial:
        "I booked a microbus for a group tour. Everything went smoothly and the rental experience exceeded my expectations.",
    },
    {
      name: "Sabbir Ahmed",
      location: "Sirajganj",
      rating: 5,
      testimonial:
        "The online booking system is very easy to use. I found the perfect car within minutes.",
    },
    {
      name: "Farzana Akter",
      location: "Natore",
      rating: 5,
      testimonial:
        "Reliable cars and professional owners. I will definitely use TRT Car Rental again for future trips.",
    },
    {
      name: "Rakib Hossain",
      location: "Rajshahi",
      rating: 4,
      testimonial:
        "The car was exactly as shown on the website. Great value for money and excellent customer support.",
    },
  ];

  return (
    <div className="py-24 px-6 md:px-16 lg:px-24 xl:px-32 bg-light">
      <Title
        title="What Our Customers Say"
        subTitle="Trusted by travelers, families, students, and business professionals across Rajshahi Division."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
        {testimonials.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: index * 0.15,
              ease: "easeOut",
            }}
            viewport={{ once: true, amount: 0.3 }}
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            {/* User */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                <span className="text-white font-bold text-lg">
                  {item.name.charAt(0)}
                </span>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800">{item.name}</h3>
                <p className="text-sm text-gray-500">{item.location}</p>
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1 mt-4">
              {Array(item.rating)
                .fill(0)
                .map((_, i) => (
                  <img
                    key={i}
                    src={assets.star_icon}
                    alt="star"
                    className="w-4 h-4"
                  />
                ))}
            </div>

            {/* Review */}
            <p className="text-gray-600 mt-4 leading-relaxed">
              "{item.testimonial}"
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Testimonial;