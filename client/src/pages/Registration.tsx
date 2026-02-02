import { useState } from "react";
import SEO from "../components/SEO";
import RegDescription from "../components/RegDescription";
import TermsCondition from "../components/TermsCondition";
import Register from "../components/Register";
import BreadcrumbSection from "../components/BreadcrumbSection";

const steps = [
  { id: 1, title: "Overview", description: "Key Information" },
  { id: 2, title: "Terms & Conditions", description: "Rules & Regulations" },
  { id: 3, title: "Registration", description: "Team Application" },
];

const Registration = () => {
  const [currentStep, setCurrentStep] = useState(1);

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleStepClick = (stepId: number) => {
    setCurrentStep(stepId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <SEO
        title="Register"
        description="Register to participate in the Nepal School Football League."
        path="/register"
      />
      <BreadcrumbSection
        title="Registration"
        breadcrumbs={[{ label: "Register" }, { label: steps[currentStep - 1].title }]}
        highlightColor="text-pink-700"
        backgroundImage="/image/about.jpeg"
      />

      {/* Step Indicator */}
      <div className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-center">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                {/* Step Circle */}
                <button
                  onClick={() => handleStepClick(step.id)}
                  className={`flex flex-col items-center cursor-pointer group`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all
                      ${currentStep === step.id
                        ? "bg-pink-600 text-white"
                        : currentStep > step.id
                        ? "bg-green-500 text-white"
                        : "bg-gray-200 text-gray-500 group-hover:bg-gray-300"
                      }`}
                  >
                    {currentStep > step.id ? (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      step.id
                    )}
                  </div>
                  <div className="mt-2 text-center">
                    <p className={`text-sm font-medium ${currentStep === step.id ? "text-pink-600" : "text-gray-600"}`}>
                      {step.title}
                    </p>
                    <p className="text-xs text-gray-400 hidden sm:block">{step.description}</p>
                  </div>
                </button>

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div
                    className={`w-16 sm:w-24 h-1 mx-2 sm:mx-4 rounded ${
                      currentStep > step.id ? "bg-green-500" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Step Content */}
      <div className="min-h-screen">
        {currentStep === 1 && (
          <>
            <RegDescription />
            <div className="bg-gray-50 py-8">
              <div className="max-w-7xl mx-auto px-4 flex justify-end">
                <button
                  onClick={handleNext}
                  className="px-5 py-2 text-sm bg-pink-600 text-white font-medium rounded-lg hover:bg-pink-700 transition-colors flex items-center gap-2"
                >
                  Next: Terms & Conditions
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </>
        )}

        {currentStep === 2 && (
          <>
            <TermsCondition />
            <div className="bg-gray-50 py-8">
              <div className="max-w-7xl mx-auto px-4 flex justify-between">
                <button
                  onClick={handlePrevious}
                  className="px-5 py-2 text-sm bg-gray-600 text-white font-medium rounded-lg hover:bg-gray-700 transition-colors flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                  </svg>
                  Previous
                </button>
                <button
                  onClick={handleNext}
                  className="px-5 py-2 text-sm bg-pink-600 text-white font-medium rounded-lg hover:bg-pink-700 transition-colors flex items-center gap-2"
                >
                  I Agree - Continue to Registration
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </>
        )}

        {currentStep === 3 && (
          <>
            <div className="bg-gray-50 py-8">
              <div className="max-w-7xl mx-auto px-4">
                <button
                  onClick={handlePrevious}
                  className="px-5 py-2 text-sm bg-gray-600 text-white font-medium rounded-lg hover:bg-gray-700 transition-colors flex items-center gap-2 mb-4"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                  </svg>
                  Back to Terms & Conditions
                </button>
              </div>
            </div>
            <Register />
          </>
        )}
      </div>
    </>
  );
};

export default Registration;
