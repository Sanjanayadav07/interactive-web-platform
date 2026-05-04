import { useState } from "react";

export default function PresentationSection() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (form.firstName && form.lastName && form.email) {
      setSubmitted(true);
    }
  };

  return (
    <section className="py-16 px-6 bg-dark-secondary">
      <div className="max-w-md mx-auto text-center">

        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
          Download Presentation
        </h2>

        <p className="text-gray-400 text-sm mb-6">
          Enter your details to receive our presentation.
        </p>

        {/* Form */}
        <div className="bg-dark-card border p-6 rounded">

          {submitted ? (
            <p className="text-green-400 text-sm">
              Presentation will be sent to {form.email}
            </p>
          ) : (
            <>
              <input
                type="text"
                placeholder="First Name"
                value={form.firstName}
                onChange={(e) =>
                  setForm({ ...form, firstName: e.target.value })
                }
                className="w-full mb-3 p-2 rounded bg-dark-secondary border text-white"
              />

              <input
                type="text"
                placeholder="Last Name"
                value={form.lastName}
                onChange={(e) =>
                  setForm({ ...form, lastName: e.target.value })
                }
                className="w-full mb-3 p-2 rounded bg-dark-secondary border text-white"
              />

              <input
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                className="w-full mb-4 p-2 rounded bg-dark-secondary border text-white"
              />

              <button
                onClick={handleSubmit}
                className="w-full py-2 bg-blue text-black rounded font-semibold"
              >
                Submit
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}