const AboutPage = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 bg-gray-900">
      {/* Intro */}
      <div className="flex flex-col md:flex-row md:items-start items-center gap-10 mb-12">
        <img
          src="/images/profile.jpg"
          alt="profile image"
          className="w-40 h-40 rounded-full object-cover border-4 border-blue-500 shadow-md"
        />
        <div>
          <h1 className="text-3xl font-bold text-center text-white mb-2">Hey I'm Thomas 👋</h1>
          <p className="text-gray-300 text-lg">
            I am a Full-Stack Developer with over 5 years of self-taught engineering experience
            focusing on the JavaScript/TypeScript ecosystem.My background as a Duty Manager in
            high-pressure hospitality environments gives me a unique edge in software development.
            I excel at translating complex real-world operational challenges into clean,
            maintainable backend logic and intuitive, user-first frontend interfaces. I treat code
            the same way I treat operations: optimizing systems for speed, reliability, and
            excellent user experience.
          </p>
        </div>
      </div>
      {/* Bio section */}
      <div className="mb-12">
        <h2 className="text-2xl text-white font-semibold mb-4">My Mission</h2>
        <p className="text-gray-300 leading-relaxed">
          Hi there! My name is Thomas and I’m a self-taught web developer working with front-end
          technologies as well as server side programming and database interactions for more than 5
          years now. My first experience with programming goes way back in time at some point in
          the 90’s when I studied electronics in Greece and I got into low-level programming
          (Assembly) along with all the rest of the analog and digital stuff back then.
          Unfortunately that experience didn’t lead to a degree for various reasons, and I ended up
          working in a different industry but that never stopped my genuine interest in computer
          programming as I started learning C, reached a point that I would find hard to follow and
          eventually ended up taking online courses of basic web development. Since then it’s been
          a long journey following tutorials, working on a few personal projects, and more recently
          taking a software development Bootcamp as I feel there is always more to learn out there.
          At this stage I'm working on a new full-stack application using Next.js, and I feel that
          being part of a team would help me grow my skills a lot more and I’m definitely ready to
          contribute.
        </p>
      </div>
      {/* Tech stack */}
      <h2 className="text-2xl font-semibold text-white mb-4">🚀 Tech I use</h2>
      <ul className="flex flex-wrap gap-4 text-sm text-gray-300">
        {[
          "Javascript",
          "Typescript",
          "React",
          "Next.js",
          "Tailwind CSS",
          "Prisma",
          "MongoDB",
          "Node.js",
          "MySQL",
          "PHP",
        ].map(tech => (
          <li key={tech} className="bg-gray-700 px-3 py-1 rounded-md">
            {tech}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AboutPage;
