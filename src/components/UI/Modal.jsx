const Modal = ({ title, open, onClose, children }) => {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="glass-panel w-full max-w-2xl animate-fadeInUp rounded-2xl border border-white/70 p-5 shadow-soft">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl text-forest">{title}</h2>
          <button onClick={onClose} className="text-sm font-semibold text-forest/80 hover:text-forest">
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

export default Modal;

