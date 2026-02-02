import React from "react";
import { useLocation, Navigate } from "react-router-dom";

const RegistrationResponse = () => {
  const { state } = useLocation();

  // If someone opens /response directly without data
  if (!state) {
    return <Navigate to="/" />;
  }

  const {
    schoolName,
    clubName,
    contactFullName,
    contactEmail,
    schoolAddress,
    contactPrimaryNumber,
  } = state;

  return (
    <section className="bg-gray-50 py-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 space-y-14">
  
        <div className="bg-white shadow-md">
  
          {/* Header (same style as form) */}
          <h1 className="text-md md:text-lg font-bold text-gray-800  px-6 py-3 bg-gradient-to-r from-pink-600 to-black text-white text-start">
          ✅ Registration Submitted Successfully
          </h1>
  
          <div className="p-4 md:p-6">
  
            {/* Success Title */}
            <div className="text-start mb-2">
           
            
              <p className="text-gray-600 mt-3 text-sm md:text-base">
                Thank you for registering your school for the Nepal School Football League 2026 Season.
              </p>
            </div>
  
            {/* Email Notice */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center mb-10">
              <p className="text-gray-700">
                A confirmation email with <strong>payment instructions</strong> has been sent to:
              </p>
              <p className="text-lg font-semibold text-blue-700 mt-2">
                {contactEmail}
              </p>
            </div>
  
            {/* Submitted Details */}
            <div className="grid md:grid-cols-2 gap-8 text-sm md:text-base">
              <div>
                <h3 className="font-semibold text-gray-800 mb-3 border-b pb-2 uppercase">
                  School Information
                </h3>
                <p><strong>School Name:</strong> {schoolName}</p>
                <p><strong>Club Name:</strong> {clubName || "N/A"}</p>
                <p><strong>Address:</strong> {schoolAddress}</p>
              </div>
  
              <div>
                <h3 className="font-semibold text-gray-800 mb-3 border-b pb-2 uppercase">
                  Authorized Contact Person
                </h3>
                <p><strong>Name:</strong> {contactFullName}</p>
                <p><strong>Phone:</strong> {contactPrimaryNumber}</p>
                <p><strong>Email:</strong> {contactEmail}</p>
              </div>
            </div>
  
            {/* Instructions */}
            <div className="mt-12 bg-yellow-50 border border-yellow-300 rounded-lg p-6">
              <h4 className="font-semibold text-yellow-800 mb-2">
                📌 Next Steps
              </h4>
              <ul className="list-disc ml-6 text-gray-700 space-y-1">
                <li>Check your email inbox (and spam folder).</li>
                <li>Complete the payment using the QR code provided.</li>
                <li>Reply to the email with the payment screenshot.</li>
                <li>Your registration will be verified after payment confirmation.</li>
              </ul>
            </div>
  
          </div>
        </div>
      </div>
    </section>
  );
  
};

export default RegistrationResponse;
