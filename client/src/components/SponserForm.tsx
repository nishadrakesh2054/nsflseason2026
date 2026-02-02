import React, { useState } from "react";
import Button from "./Button";
import { useCreateSponsorApplicationMutation } from "../services/sponsorApplication";
import { SponsorApplication } from "../types/sponsorApplication";
import { toast } from "react-toastify";

const SponserForm = () => {
  const [formData, setFormData] = useState<SponsorApplication>({
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    address: "",
    website: "",
    message: "",
    agreeToTerms: false,
  });
  const [success, setSuccess] = useState(false);

  const [createSponsorApplication, { isLoading, error }] =
    useCreateSponsorApplicationMutation();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : undefined;
    setFormData(
      (prev) =>
        ({
          ...prev,
          [name]: type === "checkbox" ? checked : value,
        } as SponsorApplication)
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuccess(false);
    try {
      await createSponsorApplication(formData).unwrap();
      setSuccess(true);
      setFormData({
        companyName: "",
        contactPerson: "",
        email: "",
        phone: "",
        address: "",
        website: "",
        message: "",
        agreeToTerms: false,
      });
      toast.success("Application submitted successfully!");
    } catch (err) {
      setSuccess(false);
      toast.error("Failed to submit application");
    }
  };

  return (
    <>
      {/* breadcrumb */}
      <div
        className="relative py-16 md:py-24 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.7)), url('/image/about.jpeg')",
        }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 md:mb-4">
            Become a Sponsor 
          </h1>
          <div className="text-white flex flex-wrap justify-center items-center space-x-2 text-sm md:text-base">
            <span>Home</span>
            <span>/</span>
            <span>Sponsorship</span>
            <span>/</span>
            <span className="text-red-500">Application</span>
          </div>
        </div>
      </div>
      <section className="bg-gray-50">
        <div className="container mx-auto px-2 sm:px-4 py-8 md:py-12">
          <div className="max-w-4xl w-full mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="px-4 sm:px-6 md:px-8 py-4 bg-gradient-to-r from-pink-900 to-black text-white text-center">
              <h2 className="text-xl sm:text-2xl font-bold">
                Sponsorship Application Form
              </h2>
              <p className="text-gray-400 text-sm sm:text-base">
                Join us as a valued sponsor of NSFL
              </p>
            </div>
            <form onSubmit={handleSubmit} className="p-4 sm:p-6 md:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {/* Company Information */}
                <div className="md:col-span-2">
                  <h3 className="relative text-lg sm:text-xl font-bold text-gray-800 mb-4 sm:mb-6 mt-6 sm:mt-8">
                    <span className="relative z-10 px-2 bg-white uppercase">
                      Company Information
                    </span>
                    <span className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-pink-500 to-blue-500"></span>
                  </h3>
                </div>
                <div>
                  <label
                    htmlFor="companyName"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Company Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="companyName"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contactPerson"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Contact Person <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="contactPerson"
                    name="contactPerson"
                    value={formData.contactPerson}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Phone Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="address"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Company Address
                  </label>
                  <input
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="website"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Website
                  </label>
                  <input
                    type="text"
                    id="website"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                  />
                </div>
                {/* Additional Information */}
                <div className="md:col-span-2">
                  <h3 className="relative text-lg sm:text-xl font-bold text-gray-800 mb-4 sm:mb-6 mt-6 sm:mt-8">
                    <span className="relative z-10 px-2 bg-white uppercase">
                      Additional Information
                    </span>
                    <span className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-pink-500 to-blue-500"></span>
                  </h3>
                </div>
                <div className="md:col-span-2">
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Your Message (Optional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                  />
                </div>
                <div className="md:col-span-2">
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        type="checkbox"
                        id="agreeToTerms"
                        name="agreeToTerms"
                        checked={formData.agreeToTerms}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                      />
                    </div>
                    <label
                      htmlFor="agreeToTerms"
                      className="ml-3 block text-sm text-gray-700"
                    >
                      I agree to the terms and conditions and privacy policy<span className="text-red-600">*</span>
                    </label>
                  </div>
                </div>
              </div>
        
              <div className="mt-8">
                <Button
                  title={isLoading ? "Submitting..." : "Submit Application"}
                  onClick={() => {}}
                  disabled={isLoading}
                />
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default SponserForm;
