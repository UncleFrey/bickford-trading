import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, CheckCircle2, AlertTriangle } from "lucide-react";
import { supabase } from "../../lib/supabaseClient";

interface EmergencyModalProps {
  open: boolean;
  onClose: () => void;
}

type Stage = "form" | "locating" | "submitting" | "success" | "error";

export default function EmergencyModal({ open, onClose }: EmergencyModalProps) {
  const [stage, setStage] = useState<Stage>("form");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [details, setDetails] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  function reset() {
    setStage("form");
    setName("");
    setPhone("");
    setDetails("");
    setErrorMsg(null);
  }

  function handleClose() {
    onClose();
    // slight delay so the close animation doesn't show the form resetting
    setTimeout(reset, 300);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !details.trim()) return;

    setStage("locating");
    setErrorMsg(null);

    const submitAlert = async (
      latitude: number | null,
      longitude: number | null,
      accuracy: number | null
    ) => {
      setStage("submitting");
      const { error } = await supabase.from("emergency_alerts").insert({
        caller_name: name.trim(),
        caller_phone: phone.trim(),
        breakdown_details: details.trim(),
        latitude,
        longitude,
        location_accuracy: accuracy,
        status: "new",
      });
      if (error) {
        setErrorMsg(error.message);
        setStage("error");
      } else {
        setStage("success");
      }
    };

    if (!navigator.geolocation) {
      // Still submit without location rather than blocking the alert.
      submitAlert(null, null, null);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => submitAlert(pos.coords.latitude, pos.coords.longitude, pos.coords.accuracy),
      () => submitAlert(null, null, null), // permission denied / unavailable — submit anyway
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-void/90 p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="clip-bolt relative w-full max-w-md border border-hydraulic/40 bg-steel p-8"
          >
            <button
              onClick={handleClose}
              aria-label="Close"
              className="absolute right-6 top-6 text-silver hover:text-hydraulic"
            >
              <X size={22} />
            </button>

            {stage === "form" && (
              <form onSubmit={handleSubmit}>
                <div className="mb-6 flex items-center gap-3">
                  <AlertTriangle className="text-hydraulic" size={26} />
                  <h2 className="text-xl text-offwhite">Report A Breakdown</h2>
                </div>
                <p className="mb-6 text-sm text-silver">
                  Tell us what happened. We'll request your location so the team can find
                  you quickly.
                </p>

                <div className="space-y-4">
                  <div>
                    <label className="spec-label mb-2 block">Your Name</label>
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border border-line bg-void px-4 py-3 text-sm text-offwhite outline-none focus:border-hydraulic"
                      placeholder="Full name"
                    />
                  </div>
                  <div>
                    <label className="spec-label mb-2 block">Phone Number</label>
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full border border-line bg-void px-4 py-3 text-sm text-offwhite outline-none focus:border-hydraulic"
                      placeholder="e.g. 077 123 4567"
                    />
                  </div>
                  <div>
                    <label className="spec-label mb-2 block">What Happened?</label>
                    <textarea
                      required
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      rows={3}
                      className="w-full resize-none border border-line bg-void px-4 py-3 text-sm text-offwhite outline-none focus:border-hydraulic"
                      placeholder="e.g. Burst main hose on tractor, stuck at the field edge"
                    />
                  </div>
                </div>

                <button type="submit" className="btn-primary mt-6 w-full justify-center">
                  <MapPin size={16} />
                  Send Alert With My Location
                </button>
                <p className="mt-3 text-center text-xs text-silver/60">
                  We'll ask your browser to share your location — allow it for the fastest
                  response.
                </p>
              </form>
            )}

            {(stage === "locating" || stage === "submitting") && (
              <div className="flex flex-col items-center py-8 text-center">
                <div className="h-10 w-10 animate-spin rounded-full border-2 border-line border-t-hydraulic" />
                <p className="mt-4 font-mono text-sm text-silver">
                  {stage === "locating" ? "Getting your location…" : "Sending alert…"}
                </p>
              </div>
            )}

            {stage === "success" && (
              <div className="flex flex-col items-center py-8 text-center">
                <CheckCircle2 className="text-hydraulic" size={40} />
                <h2 className="mt-4 text-xl text-offwhite">Alert Sent</h2>
                <p className="mt-2 text-sm text-silver">
                  Bickford Trading has your details. We'll call you at {phone} shortly.
                </p>
                <button onClick={handleClose} className="btn-outline mt-6">
                  Close
                </button>
              </div>
            )}

            {stage === "error" && (
              <div className="flex flex-col items-center py-8 text-center">
                <AlertTriangle className="text-hydraulic" size={40} />
                <h2 className="mt-4 text-xl text-offwhite">Couldn't Send Alert</h2>
                <p className="mt-2 text-sm text-silver">
                  {errorMsg ?? "Something went wrong."} Please call us directly at{" "}
                  <a href="tel:+263000000000" className="text-hydraulic">
                    +263 00 000 0000
                  </a>
                  .
                </p>
                <button onClick={() => setStage("form")} className="btn-outline mt-6">
                  Try Again
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
