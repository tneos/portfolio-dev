const ContactPage = () => {
  return (
    <div className="max-w-3xl mx-auto mt-12 px-6 py-8">
      <h2 className="text-3xl font-bold  mb-8 text-center">📪 Contact Me</h2>
      <form className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-800">
            Full Name
          </label>
          <input
            type="name"
            id="name"
            name="name"
            className="w-full mt-1 px-4 py-2 border border-gray-700 rounded-lg bg-gray-200 text-gray-100"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-800">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className="w-full mt-1 px-4 py-2 border border-gray-700 rounded-lg bg-gray-200 text-gray-100"
          />
        </div>
        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-gray-800">
            Subject
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            className="w-full mt-1 px-4 py-2 border border-gray-700 rounded-lg bg-gray-200 text-gray-100"
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-800">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            className="w-full mt-1 px-4 py-2 border border-gray-700 rounded-lg bg-gray-200 text-gray-100"
          />
        </div>
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg cursor-pointer">
          Send Message
        </button>
      </form>
    </div>
  );
};

export default ContactPage;
