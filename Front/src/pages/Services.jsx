import { useEffect, useState } from "react";
import {
  FaFilm, FaAd, FaCamera, FaMusic, FaCalendar, FaMicrophone,
  FaPaintBrush, FaLightbulb, FaVideo
} from "react-icons/fa";

// Map backend icon strings to actual React Icon components
const iconMap = {
  FaFilm: FaFilm,
  FaAd: FaAd,
  FaCamera: FaCamera,
  FaMusic: FaMusic,
  FaCalendar: FaCalendar,
  FaMicrophone: FaMicrophone,
  FaPaintBrush: FaPaintBrush,
  FaLightbulb: FaLightbulb,
  FaVideo: FaVideo,
};

export default function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/services")
      .then(res => res.json())
      .then(data => setServices(data))
      .catch(err => console.error("Error fetching services:", err));
  }, []);

  return (
    <section className="bg-black text-white py-16">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-yellow-400">WHAT WE DO</h2>
        <p className="text-xl mt-2">Our Services</p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map(service => {
          const Icon = iconMap[service.icon];
          return (
            <div
              key={service._id}
              className="p-6 border border-gray-700 rounded-lg text-center hover:scale-105 transition-transform"
            >
              {Icon && <Icon className="mx-auto h-16 w-16 text-yellow-400 mb-4" />}
              <h3 className="text-xl font-bold text-yellow-400">{service.title}</h3>
              <p className="mt-2 text-gray-300">{service.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}