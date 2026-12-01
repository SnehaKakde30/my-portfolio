import { X } from "lucide-react";

export type Certificate = {
  title: string;
  issuer: string;
  date?: string;
  duration?: string;
  status: "Active" | "Completed";
  credentialId: string;
  description: string;
  skills: string[];
  verifyLink: string;
  certificateImage?: string;
  recordType?: "Course";
};

type CertificatePreviewProps = {
  certificate: Certificate;
  onClose: () => void;
};

const CertificatePreview = ({ certificate, onClose }: CertificatePreviewProps) => {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${certificate.title} certificate`}
    >
      <div className="relative w-full max-w-5xl rounded-xl bg-slate-950 p-3 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 z-10 rounded-full bg-black/70 p-2 text-white transition-colors hover:bg-black"
          aria-label="Close certificate preview"
        >
          <X className="h-5 w-5" />
        </button>
        {certificate.certificateImage ? (
          <img
            src={certificate.certificateImage}
            alt={`${certificate.title} certificate`}
            className="max-h-[85vh] w-full rounded-lg object-contain"
          />
        ) : (
          <p className="p-8 text-center text-white">Certificate image is not available.</p>
        )}
      </div>
    </div>
  );
};

export default CertificatePreview;
