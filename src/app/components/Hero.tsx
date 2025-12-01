export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-linear-to-br from-purple-50 via-pink-50 to-white pt-20">
      <div className="text-center px-6 max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Hi, I’m <span className="bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Michael Okunola</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-8">
          Mobile & Web Developer | React Native • Next.js • React • Tailwind CSS
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#projects" className="px-8 py-4 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition">
            View My Work
          </a>
          <a href="#contact" className="px-8 py-4 border-2 border-purple-600 text-purple-600 rounded-full hover:bg-purple-50 transition">
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
}