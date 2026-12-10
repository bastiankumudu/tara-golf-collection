import { useEffect, useRef, useState } from "react";
import { Mic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CALL_CONFIG_URL, CALL_FIELDS, DEFAULT_MODES, parseModes, validateField, type CallField, type FieldModes } from "@/lib/call-form";

const META: Record<CallField, { label: string; type: string; auto: string; attr: string; placeholder?: string }> = {
  name: { label: "Name", type: "text", auto: "name", attr: "data-call-name" },
  email: { label: "Email", type: "email", auto: "email", attr: "data-call-email" },
  phone: { label: "Phone", type: "tel", auto: "tel", attr: "data-call-phone", placeholder: "+971 50 123 4567" },
};

const SERVER_REFUSED = "Our adviser couldn't accept this — please check it and try again";

/** Visitor details for the RinGo call widget. The call button stays clickable; calls are blocked here until details are valid. */
export function AdviserCallForm() {
  const [modes, setModes] = useState<FieldModes>(DEFAULT_MODES);
  const [values, setValues] = useState<Record<CallField, string>>({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState<Partial<Record<CallField, string>>>({});
  const buttonRef = useRef<HTMLButtonElement>(null);
  const inputs = useRef<Partial<Record<CallField, HTMLInputElement | null>>>({});
  const state = useRef({ modes, values });
  state.current = { modes, values };

  // Follow the field settings defined at the call service.
  useEffect(() => {
    let cancelled = false;
    fetch(CALL_CONFIG_URL, { credentials: "omit" })
      .then((r) => (r.ok ? r.json() : null))
      .then((cfg) => { const m = parseModes(cfg); if (m && !cancelled) setModes(m); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  // Keep the button active, and stop the call before it reaches the service when details are invalid.
  useEffect(() => {
    const btn = buttonRef.current;
    if (!btn) return;
    const keepEnabled = () => {
      if (btn.disabled) btn.disabled = false;
      if (btn.getAttribute("aria-disabled") !== "false") btn.setAttribute("aria-disabled", "false");
    };
    keepEnabled();
    const observer = new MutationObserver(keepEnabled);
    observer.observe(btn, { attributes: true, attributeFilter: ["disabled", "aria-disabled"] });
    const onClick = (event: MouseEvent) => {
      const { modes: m, values: v } = state.current;
      const next: Partial<Record<CallField, string>> = {};
      for (const f of CALL_FIELDS) { const e = validateField(f, v[f], m[f]); if (e) next[f] = e; }
      setErrors(next);
      const first = CALL_FIELDS.find((f) => next[f]);
      if (first) {
        event.preventDefault();
        event.stopImmediatePropagation();
        inputs.current[first]?.focus();
      }
    };
    btn.addEventListener("click", onClick, true);
    return () => { observer.disconnect(); btn.removeEventListener("click", onClick, true); };
  }, []);

  // Show a message when the call service refuses a field.
  useEffect(() => {
    const observers = CALL_FIELDS.map((f) => {
      const el = inputs.current[f];
      if (!el) return null;
      const o = new MutationObserver(() => {
        if (el.getAttribute("aria-invalid") === "true") setErrors((prev) => (prev[f] ? prev : { ...prev, [f]: SERVER_REFUSED }));
      });
      o.observe(el, { attributes: true, attributeFilter: ["aria-invalid"] });
      return o;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, [modes]);

  return (
    <form className="space-y-3" noValidate onSubmit={(e) => e.preventDefault()}>
      {CALL_FIELDS.filter((f) => modes[f] !== "off").map((f) => {
        const meta = META[f];
        const error = errors[f];
        const errorId = `call-${f}-error`;
        return (
          <div key={f}>
            <label className="block text-xs uppercase tracking-wider text-primary-foreground/70">
              {meta.label}
              {modes[f] === "required" ? <span aria-hidden className="text-gold"> *</span> : <span className="normal-case tracking-normal text-primary-foreground/50"> (optional)</span>}
              <input
                ref={(el) => { inputs.current[f] = el; }}
                type={meta.type}
                name={f}
                autoComplete={meta.auto}
                placeholder={meta.placeholder}
                required={modes[f] === "required"}
                aria-required={modes[f] === "required"}
                aria-invalid={error ? "true" : "false"}
                aria-describedby={error ? errorId : undefined}
                value={values[f]}
                {...{ [meta.attr]: "" }}
                onChange={(e) => { const value = e.target.value; setValues((p) => ({ ...p, [f]: value })); if (error) setErrors((p) => ({ ...p, [f]: undefined })); }}
                onBlur={() => { if (values[f].trim()) setErrors((p) => ({ ...p, [f]: validateField(f, values[f], modes[f]) ?? undefined })); }}
                className="mt-1 w-full rounded-sm border border-gold/40 bg-forest/60 px-3 py-2.5 text-sm normal-case tracking-normal text-primary-foreground placeholder:text-primary-foreground/40 focus:border-gold focus:outline-hidden aria-[invalid=true]:border-red-400"
              />
            </label>
            {error && <p id={errorId} role="alert" className="mt-1 text-xs text-red-300">{error}</p>}
          </div>
        );
      })}
      <Button ref={buttonRef} type="button" data-call-button className="site-control flex h-auto w-full items-center justify-center gap-2 rounded-xl bg-gold px-5 py-3.5 font-medium text-forest transition hover:bg-gold hover:brightness-110">
        <Mic className="h-5 w-5" /> Call the adviser now
      </Button>
      <p className="text-center text-xs text-primary-foreground/60">Talk in your browser — allow microphone access when asked.</p>
    </form>
  );
}
