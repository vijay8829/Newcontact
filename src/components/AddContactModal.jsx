import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, User, Phone, Briefcase, Mail, Hash, Check } from "lucide-react";

const DEPARTMENTS = [
  "Engineering", "Design", "Product", "Marketing",
  "Sales", "Finance", "HR", "Legal", "Operations", "Support",
];

const emptyForm = {
  name: "", phone: "", role: "", department: "Engineering",
  email: "", whatsapp: "", slack: "",
};

const Field = ({ label, icon: Icon, value, onChange, placeholder, type = "text", required }) => (
  <div className="ac-field">
    <label className="ac-label">{label}{required && <span className="ac-required">*</span>}</label>
    <div className={`ac-input-wrap${value ? " ac-input-wrap--filled" : ""}`}>
      <Icon size={15} className="ac-input-icon" />
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="ac-input"
        autoComplete="off"
      />
    </div>
  </div>
);

const AddContactModal = ({ open, onClose, onAdd }) => {
  const [form, setForm]     = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [saved, setSaved]   = useState(false);

  useEffect(() => {
    if (!open) { setForm(emptyForm); setErrors({}); setSaved(false); }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const fn = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [open, onClose]);

  const set = (key) => (val) => {
    setForm((f) => ({ ...f, [key]: val }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: null }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim())  e.name  = "Name is required";
    if (!form.phone.trim()) e.phone = "Phone is required";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    const newContact = {
      id: Date.now(),
      name:       form.name.trim(),
      phones:     [{ label: "Mobile", number: form.phone.trim(), isDefault: true }],
      image:      null,
      department: form.department,
      role:       form.role.trim() || form.department,
      email:      form.email.trim() || null,
      whatsapp:   form.whatsapp.trim() || null,
      slack:      form.slack.trim()    || null,
      favorite:   false,
    };

    onAdd(newContact);
    setSaved(true);
    setTimeout(() => { setSaved(false); onClose(); }, 900);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />

          <motion.div
            className="ac-sheet"
            initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 38 }}
          >
            <div className="ac-drag-handle" />

            {/* Header */}
            <div className="ac-header">
              <h2 className="ac-title">New Contact</h2>
              <button className="ac-close-btn" onClick={onClose}><X size={16} /></button>
            </div>

            {/* Avatar preview */}
            <div className="ac-avatar-preview">
              <div className="ac-avatar-circle">
                <User size={32} className="ac-avatar-icon" />
              </div>
              {form.name && (
                <p className="ac-avatar-name">{form.name}</p>
              )}
            </div>

            {/* Form */}
            <form className="ac-form" onSubmit={handleSubmit} noValidate>
              {/* Name */}
              <div className="ac-field">
                <label className="ac-label">Full Name <span className="ac-required">*</span></label>
                <div className={`ac-input-wrap${form.name ? " ac-input-wrap--filled" : ""}${errors.name ? " ac-input-wrap--error" : ""}`}>
                  <User size={15} className="ac-input-icon" />
                  <input className="ac-input" placeholder="e.g. Priya Sharma" value={form.name}
                    onChange={(e) => set("name")(e.target.value)} autoComplete="off" />
                </div>
                {errors.name && <span className="ac-error">{errors.name}</span>}
              </div>

              {/* Phone */}
              <div className="ac-field">
                <label className="ac-label">Phone Number <span className="ac-required">*</span></label>
                <div className={`ac-input-wrap${form.phone ? " ac-input-wrap--filled" : ""}${errors.phone ? " ac-input-wrap--error" : ""}`}>
                  <Phone size={15} className="ac-input-icon" />
                  <input className="ac-input" placeholder="+91 98765 43210" value={form.phone} type="tel"
                    onChange={(e) => set("phone")(e.target.value)} autoComplete="off" />
                </div>
                {errors.phone && <span className="ac-error">{errors.phone}</span>}
              </div>

              {/* Role */}
              <Field label="Job Title" icon={Briefcase} value={form.role}
                onChange={set("role")} placeholder="e.g. Senior Designer" />

              {/* Department */}
              <div className="ac-field">
                <label className="ac-label">Department</label>
                <div className="ac-select-wrap">
                  <Briefcase size={15} className="ac-input-icon" />
                  <select className="ac-select" value={form.department}
                    onChange={(e) => set("department")(e.target.value)}>
                    {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              </div>

              {/* Email */}
              <Field label="Email" icon={Mail} value={form.email}
                onChange={set("email")} placeholder="name@company.com" type="email" />

              {/* WhatsApp */}
              <Field label="WhatsApp Number" icon={Phone} value={form.whatsapp}
                onChange={set("whatsapp")} placeholder="91987654321 (with country code)" />

              {/* Slack */}
              <Field label="Slack Handle" icon={Hash} value={form.slack}
                onChange={set("slack")} placeholder="john.doe" />

              {/* Submit */}
              <motion.button
                type="submit"
                className={`ac-submit-btn${saved ? " ac-submit-btn--saved" : ""}`}
                whileTap={{ scale: 0.97 }}
              >
                {saved ? (
                  <><Check size={17} /> Saved!</>
                ) : (
                  "Add Contact"
                )}
              </motion.button>
            </form>

            <div style={{ height: 24 }} />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default AddContactModal;
