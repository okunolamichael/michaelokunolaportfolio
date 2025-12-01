const skills = [
  "React Native", "Expo", "NativeWind / Tailwind",
  "Next.js", "React", "TypeScript",
  "Node.js", "MongoDB", "Appwrite",
  "REST APIs", "Git & GitHub", "Responsive Design"
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-400">Skills & Technologies</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <div key={skill} className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm hover:shadow-lg transition">
              <p className="font-medium text-gray-800">{skill}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}