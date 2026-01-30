import React from "react";

const languages = ["HTML", "CSS", "JavaScript", "React.js", "Node.js", "Express.js", "MongoDB", "Java", "Python", "C Language",
    "Bootstrap","Mui","MVC architecture","JWT"
];

const Languages = () => {
  return (
    <section className="py-20 bg-gray-100 text-center" id="languages">
      <h2 className="text-3xl font-bold mb-12">My Languages & Skills</h2>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 max-w-5xl mx-auto">
        {languages.map((lang) => (
          <div key={lang} className="bg-white p-4 rounded shadow hover:scale-105 transition-transform">
            <p className="font-semibold">{lang}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Languages;
