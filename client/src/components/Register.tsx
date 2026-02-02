



import React, { useState, ChangeEvent, FormEvent } from "react";
import { toast } from "react-toastify";
import Button from "./Button";
import { useCreateSchoolRegistrationMutation } from "../services/teamRegistration";
import RegistrationResponse from "../pages/RegistrationResponse";
import { useNavigate } from "react-router-dom";



interface SchoolRegistrationForm {
  schoolName: string;
  clubName: string;
  schoolAddress: string;
  cityDistrict: string;
  contactFullName: string;
  contactDesignation: string;
  contactPrimaryNumber: string;
  contactAlternateNumber: string;
  contactEmail: string;
  agreeToRules: boolean;
}

interface FileField {
  file: File | null;
  preview: string | null;
  name: string | null;
}

const Register = () => {
  const [formData, setFormData] = useState<SchoolRegistrationForm>({
    schoolName: "",
    clubName: "",
    schoolAddress: "",
    cityDistrict: "",
    contactFullName: "",
    contactDesignation: "",
    contactPrimaryNumber: "",
    contactAlternateNumber: "",
    contactEmail: "",
    agreeToRules: false,
  });
  const [submittedData, setSubmittedData] = useState<any>(null);
  const navigate = useNavigate();



  const [logo, setLogo] = useState<FileField>({ file: null, preview: null, name: null });
  const [proof, setProof] = useState<FileField>({ file: null, preview: null, name: null });

  const [createRegistration, { isLoading }] = useCreateSchoolRegistrationMutation();

  const handleTextChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = type === "checkbox" ? (e.target as HTMLInputElement).checked : undefined;

    setFormData((prev) => ({
      ...prev,
      [name]: checked !== undefined ? checked : value,
    }));
  };

  const handleFile = (
    e: ChangeEvent<HTMLInputElement>,
    setter: React.Dispatch<React.SetStateAction<FileField>>,
    fieldName: string
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validation
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size must be less than 5 MB");
      e.target.value = ""; // clear input
      return;
    }

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      toast.error("Only JPG or PNG files are allowed");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setter({
        file,
        preview: reader.result as string,
        name: file.name,
      });
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

   

    if (!formData.agreeToRules) {
      toast.error("You must agree to the NSFL rules and regulations");
      return;
    }

    if (!logo.file) {
      toast.error("School logo is required");
      return;
    }

    if (!proof.file) {
      toast.error("Proof of school ID is required");
      return;
    }

    try {
      const submissionData = new FormData();

      // Append text fields
      Object.entries(formData).forEach(([key, value]) => {
        submissionData.append(key, value.toString());
      });

      // Append files
      submissionData.append("schoolLogo", logo.file);
      submissionData.append("proofOfSchoolId", proof.file);
      

      await createRegistration(submissionData).unwrap();
      navigate("/response", {
        state: {
          schoolName: formData.schoolName,
          clubName: formData.clubName,
          contactFullName: formData.contactFullName,
          contactEmail: formData.contactEmail,
          schoolAddress: formData.schoolAddress,
          contactPrimaryNumber:formData.contactPrimaryNumber,

        },
      });

      toast.success("School registration submitted successfully!");

      // Reset
      setFormData({
        schoolName: "",
        clubName: "",
        schoolAddress: "",
        cityDistrict: "",
        contactFullName: "",
        contactDesignation: "",
        contactPrimaryNumber: "",
        contactAlternateNumber: "",
        contactEmail: "",
        agreeToRules: false,
      });
                    
      setLogo({ file: null, preview: null, name: null });
      setProof({ file: null, preview: null, name: null });

      // Reset file inputs (important!)
      const fileInputs = document.querySelectorAll<HTMLInputElement>('input[type="file"]');
      fileInputs.forEach((input) => (input.value = ""));
    } catch (err: any) {
      console.error(err);
      const msg = err?.data?.message || "Failed to submit registration. Please try again.";
      toast.error(msg);
    }
  };

  const FilePreview = ({ field }: { field: FileField }) => {
    if (!field.preview) return null;
    return (
      <div className="mt-3">
        <p className="text-sm text-gray-600 mb-1">
          Selected: <span className="font-medium">{field.name}</span>
        </p>
        <img
          src={field.preview}
          alt="preview"
          className="h-32 w-32 object-cover rounded border border-gray-300 shadow-sm"
        />
      </div>
    );
  };



  return (

    <>
    
 
    <section className="bg-gray-50 ">
      <div className="max-w-6xl mx-auto px-4 space-y-14">
        <div className="bg-white shadow-md">
        <h1 className="text-xl md:text-xl  text-gray-800 mb-4 px-6 py-2 bg-gradient-to-r from-pink-600 to-black text-white text-start">
        NSFL School Registration Form
          </h1>

          <form onSubmit={handleSubmit} className="p-6 md:p-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* ────────────────────────────────────── */}
              {/*          School Information           */}
              {/* ────────────────────────────────────── */}
              <div className="md:col-span-2">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2 uppercase">
                  School Information
                </h3>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  School Name <span className="text-red-600">*</span>
                </label>
                <input
                  name="schoolName"
                  value={formData.schoolName}
                  onChange={handleTextChange}
                  required
                  className="w-full px-4 py-2.5 border border-gray-300 rounded focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Club Name (optional)
                </label>
                <input
                  name="clubName"
                  value={formData.clubName}
                  onChange={handleTextChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition"
                />
              </div>
              

                       <div>
            <label htmlFor="schoolAddress" className="block text-sm font-medium text-gray-700 mb-1">
                  School Address <span className="text-red-600">*</span>
               </label>
                 <input
                  type="text"
                  id="schoolAddress"
                  name="schoolAddress"
                  value={formData.schoolAddress}
                  onChange={handleTextChange}
                  required
                  className="w-full px-4 py-2.5 border border-gray-300 focus:ring-1 focus:ring-blue-100 focus:border-blue-500 outline-none transition"
                />
              </div>

              <div>
                <label htmlFor="cityDistrict" className="block text-sm font-medium text-gray-700 mb-1">
                  City / District <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  id="cityDistrict"
                  name="cityDistrict"
                  value={formData.cityDistrict}
                  onChange={handleTextChange}
                  required
                  className="w-full px-4 py-2.5 border border-gray-300 focus:ring-1 focus:ring-blue-100 focus:border-blue-500 outline-none transition"
                />
              </div>


              {/* ... other school fields (same pattern) ... */}

              {/* Logo */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  School Logo <span className="text-red-600">*</span> (PNG / JPG, max 5MB)
                </label>
                <input
                  type="file"
                  accept="image/jpeg,image/png"
                  onChange={(e) => handleFile(e, setLogo, "schoolLogo")}
                  required
                  className="w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-5 file:rounded file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 file:cursor-pointer cursor-pointer"
                />
                <FilePreview field={logo} />
              </div>

              {/* ────────────────────────────────────── */}
              {/*       Authorized Contact Person       */}
              {/* ────────────────────────────────────── */}
              <div className="md:col-span-2 mt-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2 uppercase">
                  Authorized Contact Person
                </h3>
              </div>

                          <div>
                 <label htmlFor="contactFullName" className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  id="contactFullName"
                  name="contactFullName"
                  value={formData.contactFullName}
                  onChange={handleTextChange}
                  required
                  className="w-full px-4 py-2.5 border border-gray-300 focus:ring-1 focus:ring-blue-100 focus:border-blue-500 outline-none transition"
                />
              </div>

              <div>
                <label htmlFor="contactDesignation" className="block text-sm font-medium text-gray-700 mb-1">
                  Designation <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  id="contactDesignation"
                  name="contactDesignation"
                  placeholder="Sports Teacher / Coordinator / Administrator"
                  value={formData.contactDesignation}
                  onChange={handleTextChange}
                  required
                  className="w-full px-4 py-2.5 border border-gray-300 focus:ring-1 focus:ring-blue-100 focus:border-blue-500 outline-none transition"
                />
              </div>

              <div>
                <label htmlFor="contactPrimaryNumber" className="block text-sm font-medium text-gray-700 mb-1">
                  Contact Number (Primary) <span className="text-red-600">*</span>
                </label>
                <input
                  type="tel"
                  id="contactPrimaryNumber"
                  name="contactPrimaryNumber"
                  value={formData.contactPrimaryNumber}
                  onChange={handleTextChange}
                  required
                  className="w-full px-4 py-2.5 border border-gray-300 focus:ring-1 focus:ring-blue-100 focus:border-blue-500 outline-none transition"
                />
              </div>

              <div>
                <label htmlFor="contactAlternateNumber" className="block text-sm font-medium text-gray-700 mb-1">
                  Alternate Contact Number
                </label>
                <input
                  type="tel"
                  id="contactAlternateNumber"
                  name="contactAlternateNumber"
                  value={formData.contactAlternateNumber}
                  onChange={handleTextChange}
                  className="w-full px-4 py-2.5 border border-gray-300 focus:ring-1 focus:ring-blue-100 focus:border-blue-500 outline-none transition"
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="contactEmail" className="block text-sm font-medium text-gray-700 mb-1">
                  Official School Email Address <span className="text-red-600">*</span>
                </label>
                <input
                  type="email"
                  id="contactEmail"
                  name="contactEmail"
                  value={formData.contactEmail}
                  onChange={handleTextChange}
                  required
                  className="w-full px-4 py-2.5 border border-gray-300 focus:ring-1 focus:ring-blue-100 focus:border-blue-500 outline-none transition"
                />
              </div>
              {/* ... contact fields ... */}

              {/* Proof */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Proof of Official School ID / Letter <span className="text-red-600">*</span> (PNG / JPG, max 5MB)
                </label>
                <input
                  type="file"
                  accept="image/jpeg,image/png"
                  onChange={(e) => handleFile(e, setProof, "proofOfSchoolId")}
                  required
                  className="w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-5 file:rounded file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 file:cursor-pointer cursor-pointer"
                />
                <FilePreview field={proof} />
              </div>

              {/* Agreement */}
              <div className="md:col-span-2 mt-6">
                <div className="flex items-start">
                  <input
                    type="checkbox"
                    id="agreeToRules"
                    name="agreeToRules"
                    checked={formData.agreeToRules}
                    onChange={handleTextChange}
                    required
                    className="mt-1 h-5 w-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="agreeToRules" className="ml-3 text-sm text-gray-700">
                    I confirm that all information provided is accurate and the school agrees to abide by the rules and regulations of the Nepal School Football League (NSFL).
                    <span className="text-red-600 ml-1">*</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="mt-12 text-center">
              <Button
                title={isLoading ? "Submitting..." : "Submit Registration"}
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

export default Register;