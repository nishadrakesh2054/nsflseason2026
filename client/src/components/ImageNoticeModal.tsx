import React, { useEffect } from "react";

interface ImageNoticeModalProps {
  open: boolean;
  onClose: () => void;
  imageUrl: string;
  alt?: string;
}

const ImageNoticeModal: React.FC<ImageNoticeModalProps> = ({
  open,
  onClose,
  imageUrl,
  alt,
}) => {
  // Prevent background scrolling
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6 h-screen mt-10 "
      onClick={onClose}
      //   style={{ minHeight: "100vh" }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

      {/* Modal */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative  border-white border-4 rounded-md  p-0 rounded-0 shadow-2xl w-full max-w-3xl max-h-screen overflow-hidden animate-fade-in"
      >
        {/* Close Button INSIDE the modal box, top-right */}
        <button
          className="absolute top-0 right-0 bg-pink-700 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-pink-900 transition text-2xl"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>

        {/* Image */}
        <div className="w-full h-full flex items-center justify-center ">
          <img
            src={imageUrl}
            alt={alt || "Notice"}
            className="max-w-full max-h-[70vh] object-contain rounded-md"
            onError={(e) => (e.currentTarget.src = "/fallback.jpg")}
          />
        </div>
      </div>
    </div>
  );
};

export default ImageNoticeModal;
