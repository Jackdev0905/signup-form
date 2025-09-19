"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import { FaArrowAltCircleLeft } from "react-icons/fa";
import {
  sweetErrorAlert,
  sweetLoginConfirmAlert,
  sweetTopSmallSuccessAlert,
} from "../../libs/sweetalert";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [passwordType, setPasswordType] = useState<"password" | "text">(
    "password"
  );

  const changePasswordType = () => {
    if (passwordType === "password") setPasswordType("text");
    else setPasswordType("password");
  };

  const handleLogin = () => {
    const savedUser = localStorage.getItem("user");
    if (!savedUser) {
      sweetLoginConfirmAlert(
        "회원 정보가 없습니다. 회원가입 먼저 해주세요.",
        "회원가입"
      );
      return;
    }
    const user = JSON.parse(savedUser);
    if (user.username === username && user.password === password) {
      window.location.href = "/";
      sweetTopSmallSuccessAlert("로그인 성공!");

    } else {
      sweetErrorAlert("아이디 또는 비밀번호가 틀렸습니다.");
    }
  };

   const handleSNSLogin = async (provider: "google" | "facebook" | "kakao") => {
    await signIn(provider, { callbackUrl: "/" }); 
    // signIn tugagach avtomatik "/" ga redirect bo‘ladi
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100 relative">
      <a href="/">
        <FaArrowAltCircleLeft className="absolute top-5 left-5 text-3xl cursor-pointer" />
      </a>
      <div className="w-full max-w-md p-6 bg-white shadow-lg rounded-2xl">
        <h1 className="text-xl font-bold mb-4 text-center">로그인</h1>

        {/* ID/Password form */}
        <div className="mb-2.5">
          <label htmlFor="id" className="text-sm">
            아이디
          </label>
          <input
            id="id"
            type="text"
            placeholder="아이디를 입력하세요"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-2 border"
          />
        </div>
        <div className="mb-2.5">
          <label htmlFor="password" className="text-sm">
            비밀번호
          </label>
          <div className="relative">
            <input
              id="password"
              type={passwordType}
              placeholder="비밀번호를 입력하세요"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2 border"
            />
            <div
              onClick={changePasswordType}
              className=" absolute top-3.5 right-4 cursor-pointer"
            >
              {passwordType !== "password" ? <FaRegEyeSlash /> : <FaRegEye />}
            </div>
          </div>
        </div>
         <button
          onClick={handleLogin}
          disabled={username === "" || password === ""}
          className={`${
            username === "" || password === ""
              ? "bg-gray-500 hover:bg-gray-500"
              : "bg-blue-500 cursor-pointer"
          } w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-400 duration-200 ease-in `}
        >
          로그인
        </button>
         <p className="text-center mt-1.5">
          계정이 없으신가요?
          <a className="text-blue-500 hover:underline" href="/signup">
           {" "} 등록하다
          </a>
        </p>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-grow h-px bg-gray-300"></div>
          <span className="px-3 text-gray-500 text-sm">OR</span>
          <div className="flex-grow h-px bg-gray-300"></div>
        </div>

        {/* SNS Login */}
        <div className="flex flex-col gap-3">
          <button
            onClick={() => handleSNSLogin("google")}
            className="bg-red-500 text-white py-2 rounded hover:bg-red-600"
          >
            Continue with Google
          </button>
          <button
            onClick={() => handleSNSLogin("kakao")}
            className="bg-yellow-400 text-black py-2 rounded hover:bg-yellow-500"
          >
            Continue with Kakao
          </button>
        </div>

        
      </div>
    </div>
    
  );
}
