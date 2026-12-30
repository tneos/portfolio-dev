import type {Route} from "./+types";
import {Form} from "react-router";

// Form action
export async function action({request}: Route.ActionArgs) {
  const formData = await request.formData();
  const name = formData.get("name");
  const email = formData.get("email");
  const subject = formData.get("subject");
  const message = formData.get("message");

  // Create data object
  const data = {
    name,
    email,
    subject,
    message,
  };

  return {message: "Form submitted successfully", data};
}

const ContactPage = ({actionData}: Route.ComponentProps) => {
  return (
    <div className="max-w-3xl mx-auto mt-12 px-6 py-8">
      <h2 className="text-3xl font-bold  mb-8 text-center">📪 Contact Me</h2>
      {actionData?.message ? (
        <p className="mb-6 bg-green-700 text-green-100 text-center p-3 rounded-lg border border-green-500 shadow-md">
          {actionData.message}
        </p>
      ) : null}
      <Form method="post" className="space-y-6">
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
      </Form>
    </div>
  );
};

export default ContactPage;
