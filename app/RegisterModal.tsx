"use client";

import { useEffect, useRef, useState } from "react";

type ModalStep = "form" | "confirmation";
type SubmitStatus = "idle" | "submitting";

type RegistrationValues = {
  name: string;
  phone: string;
  date: string;
  time: string;
};

type RegistrationErrors = Partial<Record<keyof RegistrationValues, string>>;

const EMPTY_REGISTRATION: RegistrationValues = {
  name: "",
  phone: "",
  date: "",
  time: "",
};

const CALENDAR_ICON = "/figma/registration-calendar.svg";
const REGISTRATION_MONTH = new Date(2027, 2, 1);
const REGISTRATION_YEAR = REGISTRATION_MONTH.getFullYear();
const REGISTRATION_MONTH_INDEX = REGISTRATION_MONTH.getMonth();
const TIME_SLOTS = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
  "7:00 PM",
  "8:00 PM",
];
const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];
const MONTH_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
});
const DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
});

export default function RegisterModal() {
  const [open, setOpen] = useState(true);
  const [step, setStep] = useState<ModalStep>("form");
  const [values, setValues] = useState<RegistrationValues>(EMPTY_REGISTRATION);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errors, setErrors] = useState<RegistrationErrors>({});
  const [slotNumber, setSlotNumber] = useState("");
  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const btn = target?.closest<HTMLElement>('[data-name="Button"]');
      const txt = btn?.textContent?.trim().replace(/\s+/g, " ");

      if (txt === "Register Now") {
        e.preventDefault();
        e.stopPropagation();
        setStep("form");
        setErrors({});
        setStatus("idle");
        setSlotNumber("");
        setOpen(true);
      }
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => {
      if (step === "form") firstInputRef.current?.focus();
    }, 60);

    return () => {
      document.body.style.overflow = "";
      window.clearTimeout(t);
    };
  }, [open, step]);

  const closeModal = () => {
    setOpen(false);
    window.setTimeout(() => {
      setValues(EMPTY_REGISTRATION);
      setErrors({});
      setStatus("idle");
      setSlotNumber("");
      setStep("form");
    }, 200);
  };

  const validate = () => {
    const next: RegistrationErrors = {};
    if (!values.name.trim()) next.name = "Name is required";
    if (!values.phone.trim()) next.phone = "Phone number is required";
    if (!values.date.trim()) {
      next.date = "Date is required";
    } else if (!isMarch2027Date(parseStoredDate(values.date))) {
      next.date = "Choose a March 2027 date";
    }
    if (!values.time.trim()) {
      next.time = "Time is required";
    } else if (!TIME_SLOTS.includes(values.time)) {
      next.time = "Choose a time between 9 AM and 8 PM";
    } else if (isBookedTimeSlot(values.date, values.time)) {
      next.time = "That time slot is unavailable";
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const updateValue = (key: keyof RegistrationValues, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    await new Promise((resolve) => window.setTimeout(resolve, 450));
    setSlotNumber(generateSlotNumber());
    setStatus("idle");
    setStep("confirmation");
  };

  const startNewRegistration = () => {
    setValues(EMPTY_REGISTRATION);
    setErrors({});
    setStatus("idle");
    setSlotNumber("");
    setStep("form");
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#02143f]/90 px-[38px] py-[44px] backdrop-blur-[3.6px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="register-title"
    >
      {step === "form" ? (
        <RegistrationForm
          values={values}
          errors={errors}
          status={status}
          firstInputRef={firstInputRef}
          onChange={updateValue}
          onSubmit={handleSubmit}
          onClose={closeModal}
        />
      ) : (
        <RegistrationConfirmation
          values={values}
          slotNumber={slotNumber}
          onNewRegistration={startNewRegistration}
          onClose={closeModal}
        />
      )}
    </div>
  );
}

function ModalShell(props: {
  title: string;
  heightClass: string;
  nodeId: string;
  nodeName: string;
  children: React.ReactNode;
  onClose: () => void;
  visualScaleClass?: string;
}) {
  const { title, heightClass, nodeId, nodeName, children, onClose, visualScaleClass = "" } = props;

  return (
    <div
      className={`kyg-modal relative flex w-full max-w-[448px] origin-center flex-col overflow-visible rounded-[16px] bg-white shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] ${heightClass} ${visualScaleClass}`}
      data-node-id={nodeId}
      data-name={nodeName}
      onClick={(e) => e.stopPropagation()}
    >
      <div
        className="flex h-[69px] shrink-0 items-center justify-between rounded-t-[16px] border-b border-[rgba(2,40,135,0.1)] bg-white px-[24px] pb-[17px] pt-[16px]"
        data-name="Container"
      >
        <h2
          id="register-title"
          className="font-helvetica text-[24px] font-bold leading-[32px] tracking-[-0.24px] text-[#022887]"
        >
          {title}
        </h2>
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="grid size-[36px] place-items-center rounded-[8px] text-[#022887]"
          data-name="Button"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M5 5L15 15" stroke="currentColor" strokeWidth="1.6667" strokeLinecap="round" />
            <path d="M15 5L5 15" stroke="currentColor" strokeWidth="1.6667" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {children}
    </div>
  );
}

function RegistrationForm(props: {
  values: RegistrationValues;
  errors: RegistrationErrors;
  status: SubmitStatus;
  firstInputRef: React.RefObject<HTMLInputElement | null>;
  onChange: (key: keyof RegistrationValues, value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onClose: () => void;
}) {
  const { values, errors, status, firstInputRef, onChange, onSubmit, onClose } = props;

  return (
    <ModalShell
      title="Register for Screening"
      heightClass="h-[669px]"
      nodeId="212:161"
      nodeName="RegistrationForm"
      onClose={onClose}
      visualScaleClass="scale-[0.9]"
    >
      <div className="h-[600px] shrink-0 px-[24px] pt-[24px]" data-node-id="212:169" data-name="Container">
        <form className="relative h-[552px] w-full" data-node-id="212:170" data-name="Form" onSubmit={onSubmit} noValidate>
          <p
            className="absolute left-0 top-[-0.5px] w-[400px] font-helvetica text-[16px] font-normal leading-[24px] text-[rgba(2,40,135,0.7)]"
            data-node-id="212:172"
          >
            Register for a screening slot at our upcoming event. You'll receive a slot number to reference when you arrive.
          </p>

          <TextField
            id="register-name"
            nodeId="212:173"
            label="Name"
            topClass="top-[96px]"
            value={values.name}
            placeholder="Enter your full name"
            error={errors.name}
            inputRef={firstInputRef}
            onChange={(value) => onChange("name", value)}
            autoComplete="name"
          />

          <TextField
            id="register-phone"
            nodeId="212:178"
            label="Phone Number"
            topClass="top-[196px]"
            value={values.phone}
            placeholder="Enter your phone number"
            error={errors.phone}
            onChange={(value) => onChange("phone", value)}
            autoComplete="tel"
            type="tel"
          />

          <DateField
            value={values.date}
            error={errors.date}
            onChange={(value) => {
              onChange("date", value);
              if (values.time && isBookedTimeSlot(value, values.time)) {
                onChange("time", "");
              }
            }}
          />

          <TimeField
            date={values.date}
            value={values.time}
            error={errors.time}
            onChange={(value) => onChange("time", value)}
          />

          <button
            type="submit"
            disabled={status === "submitting"}
            className="kyg-submit absolute left-0 top-[496px] h-[56px] w-[400px] rounded-[8px] bg-[#fec200] font-helvetica text-[16px] font-bold leading-[24px] text-[#022887] disabled:cursor-not-allowed disabled:opacity-70"
            data-node-id="212:196"
            data-name="Button"
          >
            {status === "submitting" ? "Registering..." : "Register for Screening"}
          </button>
        </form>
      </div>
    </ModalShell>
  );
}

function RequiredLabel({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label
      htmlFor={htmlFor}
      className="block h-[24px] font-helvetica text-[16px] font-normal leading-[24px] text-[#022887]"
      data-name="Label"
    >
      {children} <span className="text-[#fb2c36]">*</span>
    </label>
  );
}

function TextField(props: {
  id: string;
  nodeId: string;
  label: string;
  topClass: string;
  value: string;
  placeholder: string;
  error?: string;
  inputRef?: React.RefObject<HTMLInputElement | null>;
  onChange: (value: string) => void;
  autoComplete?: string;
  type?: string;
}) {
  const {
    id,
    nodeId,
    label,
    topClass,
    value,
    placeholder,
    error,
    inputRef,
    onChange,
    autoComplete,
    type = "text",
  } = props;

  return (
    <div className={`absolute left-0 flex h-[80px] w-[400px] flex-col gap-[8px] ${topClass}`} data-node-id={nodeId} data-name="Container">
      <RequiredLabel htmlFor={id}>{label}</RequiredLabel>
      <input
        ref={inputRef}
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(e) => onChange(e.target.value)}
        className={`kyg-registration-input h-[48px] w-full rounded-[8px] border bg-white px-[16px] py-[12px] font-helvetica text-[16px] font-normal text-[#022887] outline-none placeholder:text-[#888981] ${
          error ? "border-[#fb2c36]" : "border-[#888981]"
        }`}
        data-name={label === "Phone Number" ? "Phone Input" : "Text Input"}
      />
      <FieldError id={`${id}-error`} error={error} />
    </div>
  );
}

function DateField(props: {
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  const { value, error, onChange } = props;
  const [open, setOpen] = useState(false);
  const visibleMonth = REGISTRATION_MONTH;
  const selectedDate = parseStoredDate(value);
  const calendarDays = getCalendarDays(visibleMonth);
  const displayValue = selectedDate ? DATE_FORMATTER.format(selectedDate) : "Select a Date";

  return (
    <div className="absolute left-0 top-[296px] flex h-[80px] w-[400px] flex-col gap-[8px]" data-node-id="212:183" data-name="Container">
      <RequiredLabel htmlFor="register-date">Date</RequiredLabel>
      <button
        id="register-date"
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-invalid={!!error}
        aria-describedby={error ? "register-date-error" : undefined}
        onClick={() => setOpen((current) => !current)}
        className={`kyg-registration-input relative h-[48px] w-full rounded-[8px] border bg-white text-left ${
          error ? "border-[#fb2c36]" : "border-[#888981]"
        }`}
        data-node-id="212:186"
        data-name="Container"
      >
        <img alt="" src={CALENDAR_ICON} className="absolute left-[11px] top-[13px] size-[20px]" data-node-id="212:187" data-name="Icon" />
        <span className={`absolute left-[44px] top-[14px] font-helvetica text-[16px] font-normal leading-[20px] ${selectedDate ? "text-[#022887]" : "text-[#888981]"}`}>
          {displayValue}
        </span>
      </button>
      {open && (
        <div className="absolute left-0 top-[54px] z-[5] w-[400px] rounded-[14px] border border-[rgba(2,40,135,0.12)] bg-white p-[10px] shadow-[0_22px_55px_-24px_rgba(2,40,135,0.55)]">
          <div className="mb-[8px] flex items-center justify-between">
            <button
              type="button"
              aria-label="Previous month"
              disabled
              className="grid size-[30px] place-items-center rounded-[8px] text-[#888981]/45"
            >
              ‹
            </button>
            <p className="font-helvetica text-[15px] font-bold leading-[22px] text-[#022887]">
              {MONTH_FORMATTER.format(visibleMonth)}
            </p>
            <button
              type="button"
              aria-label="Next month"
              disabled
              className="grid size-[30px] place-items-center rounded-[8px] text-[#888981]/45"
            >
              ›
            </button>
          </div>
          <div className="grid grid-cols-7 gap-[4px]">
            {WEEKDAYS.map((day, index) => (
              <div key={`${day}-${index}`} className="text-center font-helvetica text-[11px] font-bold leading-[14px] text-[rgba(2,40,135,0.55)]">
                {day}
              </div>
            ))}
            {calendarDays.map((day) => {
              const isAvailableDate = isMarch2027Date(day);
              const isSelected = selectedDate ? isSameDay(day, selectedDate) : false;
              const storedValue = toStoredDate(day);

              return (
                <button
                  type="button"
                  key={storedValue}
                  disabled={!isAvailableDate}
                  onClick={() => {
                    onChange(storedValue);
                    setOpen(false);
                  }}
                  className={`h-[30px] rounded-[8px] font-helvetica text-[13px] leading-[18px] transition ${
                    isSelected
                      ? "bg-[#022887] font-bold text-white shadow-[0_10px_20px_-12px_rgba(2,40,135,0.75)]"
                      : isAvailableDate
                        ? "text-[#022887] hover:bg-[#fec200]"
                        : "cursor-not-allowed text-[#888981]/30"
                  }`}
                >
                  {day.getDate()}
                </button>
              );
            })}
          </div>
        </div>
      )}
      <FieldError id="register-date-error" error={error} />
    </div>
  );
}

function TimeField(props: {
  date: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  const { date, value, error, onChange } = props;
  const [open, setOpen] = useState(false);

  return (
    <div className="absolute left-0 top-[396px] flex h-[80px] w-[400px] flex-col gap-[8px]" data-node-id="212:192" data-name="Container">
      <RequiredLabel htmlFor="register-time">Time</RequiredLabel>
      <button
        id="register-time"
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-invalid={!!error}
        aria-describedby={error ? "register-time-error" : undefined}
        onClick={() => setOpen((current) => !current)}
        className={`kyg-registration-input relative h-[48px] w-full rounded-[8px] border bg-white px-[15px] text-left font-helvetica text-[16px] font-normal outline-none ${
          error ? "border-[#fb2c36]" : "border-[#888981]"
        } ${value ? "text-[#022887]" : "text-[#888981]"}`}
        data-node-id="212:195"
        data-name="Dropdown"
      >
        <span>{value || "Select a Time Slot"}</span>
        <span className="absolute right-[16px] top-[13px] text-[18px] leading-[20px] text-[#022887]">⌄</span>
      </button>
      {open && (
        <div
          role="listbox"
          aria-label="Time slots"
          className="absolute left-0 top-[82px] z-[4] grid w-[400px] grid-cols-3 gap-[8px] rounded-[14px] border border-[rgba(2,40,135,0.12)] bg-white p-[12px] shadow-[0_22px_55px_-24px_rgba(2,40,135,0.55)]"
        >
          {TIME_SLOTS.map((slot) => {
            const isSelected = value === slot;
            const isBooked = isBookedTimeSlot(date, slot);

            return (
              <button
                type="button"
                role="option"
                aria-selected={isSelected}
                key={slot}
                disabled={isBooked}
                onClick={() => {
                  onChange(slot);
                  setOpen(false);
                }}
                className={`h-[42px] rounded-[10px] border font-helvetica text-[15px] leading-[22px] transition ${
                  isSelected
                    ? "border-[#022887] bg-[#022887] font-bold text-white"
                    : isBooked
                      ? "cursor-not-allowed border-[#e2e3df] bg-[#f5f5f2] text-[#888981]/45 opacity-75"
                      : "border-[#e0edfd] bg-[#e0edfd]/45 text-[#022887] hover:border-[#fec200] hover:bg-[#fec200]"
                }`}
              >
                {slot}
              </button>
            );
          })}
        </div>
      )}
      <FieldError id="register-time-error" error={error} />
    </div>
  );
}

function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;

  return (
    <p id={id} className="mt-[-5px] font-helvetica text-[12px] leading-[16px] text-[#fb2c36]">
      {error}
    </p>
  );
}

function RegistrationConfirmation(props: {
  values: RegistrationValues;
  slotNumber: string;
  onNewRegistration: () => void;
  onClose: () => void;
}) {
  const { values, slotNumber, onNewRegistration, onClose } = props;

  return (
    <ModalShell
      title="Registration Confirmed!"
      heightClass="h-[649px]"
      nodeId="212:198"
      nodeName="RegistrationConfirmation"
      onClose={onClose}
    >
      <div className="h-[580px] shrink-0 px-[24px] pt-[24px]" data-node-id="212:206" data-name="Container">
        <div className="relative h-[532px] w-full" data-node-id="212:207" data-name="Container">
          <div
            className="absolute left-[160px] top-[24px] grid size-[80px] place-items-center rounded-full bg-[#fec200]"
            data-node-id="212:208"
            data-name="Container"
          >
            <span className="font-helvetica-neue text-[36px] font-normal leading-[40px] text-[#022887]">✓</span>
          </div>

          <div className="absolute left-0 top-[128px] h-[232px] w-[400px] rounded-[12px] bg-[#e0edfd]" data-node-id="212:211" data-name="Container">
            <p className="absolute left-[24px] top-[24.5px] w-[352px] text-center font-helvetica text-[14px] font-normal leading-[20px] text-[rgba(2,40,135,0.7)]">
              Your Slot Number
            </p>
            <p className="absolute left-[24px] top-[52px] w-[352px] text-center font-helvetica text-[30px] font-bold leading-[36px] text-[#022887]">
              {slotNumber}
            </p>

            <div className="absolute left-[24px] top-[104px] flex h-[104px] w-[352px] flex-col gap-[8px]" data-node-id="212:216" data-name="Container">
              <ConfirmationRow label="Name" value={values.name || "Garima"} />
              <ConfirmationRow label="Phone" value={values.phone || "837683428"} />
              <ConfirmationRow label="Date" value={formatStoredDate(values.date) || "March 5, 2027"} />
              <ConfirmationRow label="Time" value={values.time || "11:00 AM"} />
            </div>
          </div>

          <p className="absolute left-0 top-[383.5px] w-[400px] text-center font-helvetica text-[16px] font-normal leading-[24px] text-[rgba(2,40,135,0.8)]" data-node-id="212:226">
            Please save this slot number. You'll need it when you arrive at the event site on your registered time slot.
          </p>

          <div className="absolute left-0 top-[456px] flex h-[52px] w-[400px] gap-[12px]" data-node-id="212:227" data-name="Container">
            <button
              type="button"
              onClick={onNewRegistration}
              className="h-[52px] flex-[192] rounded-[8px] bg-[#022887] font-helvetica text-[16px] font-bold leading-[24px] text-white"
              data-node-id="212:228"
              data-name="Button"
            >
              New Registration
            </button>
            <button
              type="button"
              onClick={onClose}
              className="h-[52px] flex-[196] rounded-[8px] border-2 border-[#888981] bg-white font-helvetica text-[16px] font-normal leading-[24px] text-[#888981]"
              data-node-id="212:230"
              data-name="Button"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}

function ConfirmationRow({ label, value }: { label: string; value: string }) {
  return (
    <p className="h-[20px] font-helvetica text-[14px] font-normal leading-[20px] text-[rgba(2,40,135,0.8)]">
      {label}: {value}
    </p>
  );
}

function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function getCalendarDays(month: Date) {
  const firstDay = startOfMonth(month);
  const start = new Date(firstDay);
  start.setDate(firstDay.getDate() - firstDay.getDay());

  return Array.from({ length: 42 }, (_, index) => {
    const day = new Date(start);
    day.setDate(start.getDate() + index);
    return day;
  });
}

function toStoredDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseStoredDate(value: string) {
  if (!value) return null;
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return null;
  return new Date(year, month - 1, day);
}

function formatStoredDate(value: string) {
  const date = parseStoredDate(value);
  return date ? DATE_FORMATTER.format(date) : "";
}

function isMarch2027Date(date: Date | null) {
  return (
    !!date &&
    date.getFullYear() === REGISTRATION_YEAR &&
    date.getMonth() === REGISTRATION_MONTH_INDEX
  );
}

function isBookedTimeSlot(dateValue: string, slot: string) {
  const date = parseStoredDate(dateValue);
  const slotIndex = TIME_SLOTS.indexOf(slot);
  if (!date || !isMarch2027Date(date) || slotIndex < 0) return false;

  const day = date.getDate();
  const seed = day * 17 + slotIndex * 11;
  return seed % 5 === 0 || seed % 11 === 0;
}

function generateSlotNumber() {
  const section = randomTwoDigitNumber(1, 12);
  const sequence = randomTwoDigitNumber(1, 99);
  return `SLOT-${section}-${sequence}`;
}

function randomTwoDigitNumber(min: number, max: number) {
  return String(Math.floor(Math.random() * (max - min + 1)) + min).padStart(2, "0");
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}
