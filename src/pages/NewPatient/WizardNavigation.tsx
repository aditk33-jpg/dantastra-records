type WizardNavigationProps = {
  step: number;
  setStep: (step: number) => void;
};

export default function WizardNavigation({
  step,
  setStep,
}: WizardNavigationProps) {

  const steps = [
    "Basic Details",
    "Medical History",
    "Dental History",
    "Clinical Examination",
    "Images",
    "Consent",
    "Review",
  ];

  return (
    <div className="wizard-sidebar">

      <h2>NEW PATIENT</h2>

      {steps.map((title, index) => {

        const current = index + 1;

        return (

          <div
            key={current}
            className={`wizard-item ${
              step === current
                ? "active"
                : step > current
                ? "completed"
                : ""
            }`}
            onClick={() => setStep(current)}
          >

            <div className="number">
              {current}
            </div>

            <span>{title}</span>

          </div>

        );

      })}

    </div>
  );
}