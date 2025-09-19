"use client";

import { signIn } from "next-auth/react";
import { FaGoogle, FaFacebook, FaComment } from "react-icons/fa";

type Props = {
  onBack: () => void;
  onSubmit: () => void;
};

export default function Step3({ onBack, onSubmit }: Props) {
  return (
    <div>
      <p className="text-center mb-4">SNS 계정 연결하기</p>

      <div className="flex flex-col gap-3 mb-4">
        <button
          onClick={() => signIn("google")}
          className="flex items-center justify-center gap-2 bg-red-500 text-white py-2 rounded"
        >
          <FaGoogle /> Google로 연결
        </button>

        <button
          onClick={() => signIn("kakao")}
          className="flex items-center justify-center gap-2 bg-yellow-400 text-black py-2 rounded"
        >
          <FaComment /> 카카오로 연결
        </button>
      </div>

      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="bg-gray-400 text-white px-4 py-2 rounded"
        >
          이전
        </button>
        <button
          onClick={onSubmit}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          회원가입 완료
        </button>
      </div>
    </div>
  );
}
