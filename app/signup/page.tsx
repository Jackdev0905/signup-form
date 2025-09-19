"use client";

import { useEffect, useState } from "react";
import Step1 from "../../libs/components/Step1";
import Step2 from "../../libs/components/Step2";
import Step3 from "../../libs/components/Step3";
import { sweetLoginConfirmAlert } from "../../libs/sweetalert";
import { FaArrowAltCircleLeft } from "react-icons/fa";
import { Person } from "../../libs/types/common";

export default function SignupPage() {
  const [step, setStep] = useState(1);

  useEffect(() => {
    const savedStep = localStorage.getItem("signupStep");
    if (savedStep) {
      setStep(Number(savedStep));
    }
  }, []);

  const [formData, setFormData] = useState<Person>({
    username: "",
    password: "",
    email: "",
    phone: "",
    birth: "",
    gender: "",
    address: "",
    sns: "",
  });

  const nextStep = () => {
    if (step == 2) localStorage.setItem("user", JSON.stringify(formData));
    setStep((prev) => prev + 1);
    localStorage.setItem("signupStep", String(step + 1));
  };
  const prevStep = () => {
    setStep((prev) => prev - 1);
    localStorage.setItem("signupStep", String(step - 1));
  };

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = () => {
    localStorage.removeItem("signupStep");
    sweetLoginConfirmAlert("회원가입 완료! 이제 로그인 해주세요.", "로그인");
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100 relative">
      <a href="/">
        <FaArrowAltCircleLeft className="absolute top-5 left-5 text-3xl cursor-pointer" />
      </a>

      <div className="w-full max-w-md p-6 bg-white shadow-lg rounded-2xl">
        <h1 className="text-xl font-bold mb-4 text-center">회원가입</h1>

        {step === 1 && (
          <Step1 data={formData} onChange={handleChange} onNext={nextStep} />
        )}
        {step === 2 && (
          <Step2
            data={formData}
            onChange={handleChange}
            onNext={nextStep}
            onBack={prevStep}
          />
        )}
        {step === 3 && <Step3 onBack={prevStep} onSubmit={handleSubmit} />}
      </div>
    </div>
  );
}
