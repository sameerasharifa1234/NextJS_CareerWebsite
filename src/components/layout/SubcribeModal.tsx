import { FC, FormEvent } from "react";
import { X } from "lucide-react";

interface SubscribeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SubscribeModal: FC<SubscribeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Add your subscribe logic here
    console.log("Subscribed");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-3xl rounded-xl shadow-xl p-8 relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-black"
          type="button"
        >
          <X size={20} />
        </button>

        <h2 className="text-2xl font-bold mb-6">
          Subscribe to our Newsletter
        </h2>

        <form onSubmit={handleSubmit} className="grid gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">
              Name *
            </label>
            <input
              type="text"
              placeholder="Your full name"
              required
              className="w-full border rounded-md px-4 py-3 focus:ring-2 focus:ring-red-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Email *
            </label>
            <input
              type="email"
              placeholder="your@email.com"
              required
              className="w-full border rounded-md px-4 py-3 focus:ring-2 focus:ring-red-500 outline-none"
            />
          </div>

          <button
            type="submit"
            className="bg-red-600 text-white py-3 rounded-md hover:bg-red-700 transition"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
  );
};

export default SubscribeModal;