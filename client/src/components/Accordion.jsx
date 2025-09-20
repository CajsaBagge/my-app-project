import { useState } from "react";
import { Link } from "react-router-dom";

const Accordion = () => {
  const [openIndex, setOpenIndex] = useState(0);

 const sections = [
  {
    title: "Våra nyheter",
    content: (
      <>
        <p>Upptäck de senaste bilarna i vårt sortiment, inklusive nya modeller och populära klassiker.</p>
        <p>Kolla in 
          <Link to="/news" className="text-blue-600 hover:underline"> nyhetsbilderna</Link> och nyheter för att se de senaste tillskotten.</p>
      </>
    ),
  },
  {
    title: "Kampanjer & erbjudanden",
    content: (
      <>
        <p>Vi erbjuder regelbundet kampanjer och specialerbjudanden på utvalda modeller.</p>
        <p>Besök&nbsp; 
          <Link to ="/offers" className="text-blue-600 hover:underline"> 
          kampanjerna
          </Link> 
          och se de senaste erbjudandesidan
          för aktuella deals.
          </p>
      </>
    ),
  },
  {
    title: "Varför välja oss?",
    content: (
      <>
        <p>Vi erbjuder professionell rådgivning, trygg handel och ett brett sortiment av kvalitetsbilar.</p>
        <ul className="list-disc ps-5">
          <li>Erfaren personal med expertkunskap</li>
          <li>Garantier på våra bilar</li>
          <li>Finansieringsmöjligheter och flexibla lösningar</li>
        </ul>
      </>
    ),
  },
];

  return (
    <div>
      {/* ACCORDION - visas bara på < lg , från Flowbite */}
      <div className="lg:hidden">
        {sections.map((section, index) => (
          <div key={index} className="border border-gray-100 rounded-t-xl mb-2">
            <button
              className="flex justify-between w-full p-5 text-gray-500 font-medium hover:bg-gray-100"
              onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
            >
              <span>{section.title}</span>
              <svg
                className={`w-3 h-3 shrink-0 transition-transform duration-300 ${openIndex === index ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 10 6"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5 5 1 1 5"/>
              </svg>
            </button>
            {openIndex === index && (
              <div className="p-5 border-t border-gray-200">
                {section.content}
              </div>
            )}
          </div>
        ))}
      </div>

      
      <div className="hidden lg:grid lg:grid-cols-3 gap-8">
        {sections.map((section, index) => (
          <div key={index} className="p-5 border border-gray-200 rounded-xl bg-white shadow-sm hover:shadow-md">
            <h3 className="text-xl font-bold mb-3">{section.title}</h3>
            <div className="text-gray-700">
              {section.content}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Accordion;

