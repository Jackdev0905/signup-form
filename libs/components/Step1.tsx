import { useState } from "react";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
type Props = {
  data: any;
  onChange: (field: string, value: string) => void;
  onNext: () => void;
};

export default function Step1({ data, onChange, onNext }: Props) {
  const [passwordType, setPasswordType] = useState<"password" | "text">(
    "password"
  );

  const [validId, setValidId] = useState(false);
  const [validPassword, setValidPassword] = useState(false);
  const [validEmail, setValidEmail] = useState(false);
  const checkValidate = () => {
    if (
      data.username === "" ||
      data.password === "" ||
      data.email === "" ||
      data.phone === ""
    )
      return true;
    else return false;
  };
  const changePasswordType = () => {
    if (passwordType === "password") setPasswordType("text");
    else setPasswordType("password");
  };
  const handleValidation = () => {
    if (data.username.length < 3) {
      setValidId(true);
      return;
    } else {
      setValidId(false);
    }
    if (data.password.length < 6) {
      setValidPassword(true);
      return;
    } else {
      setValidPassword(false);
    }
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (regex.test(data.email)) {
      setValidEmail(false);
    } else {
      setValidEmail(true);
      return;
    }
    onNext();
  };
  return (
    <div>
      <div className="mb-2.5">
        <label htmlFor="id" className="text-sm">
          아이디
        </label>
        <input
          id="id"
          type="text"
          placeholder="아이디를 입력하세요"
          value={data.username}
          onChange={(e) => onChange("username", e.target.value)}
          className="w-full p-2 border"
        />
        <p
          className={`${
            validId ? "block" : "hidden"
          } text-red-500 w-full text-xs`}
        >
          최소 3자 이상 입력해주세요
        </p>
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
            value={data.password}
            onChange={(e) => onChange("password", e.target.value)}
            className="w-full p-2 border"
          />
          <div
            onClick={changePasswordType}
            className=" absolute top-3.5 right-4 cursor-pointer"
          >
            {passwordType !== "password" ? <FaRegEyeSlash /> : <FaRegEye />}
          </div>
        </div>
        <p
          className={`${
            validPassword ? "block" : "hidden"
          } text-red-500 w-full mb-3 text-xs`}
        >
          최소 6자 이상 입력해주세요
        </p>
      </div>

      <div className="mb-2.5">
        <label htmlFor="email" className="text-sm">
          이메일
        </label>
        <input
          id="email"
          type="text"
          required
          placeholder="이메일를 입력하세요"
          value={data.email}
          onChange={(e) => onChange("email", e.target.value)}
          className="w-full p-2 border"
        />
        <p
          className={`${
            validEmail ? "block" : "hidden"
          } text-red-500 w-full mb-3 text-xs`}
        >
          잘못된 이메일 주소입니다
        </p>
      </div>

      <div className="mb-2.5">
        <label htmlFor="phone" className="text-sm">
          전화번호
        </label>
        <input
          id="phone"
          type="text"
          placeholder="전화번호를 입력하세요"
          value={data.phone}
          onChange={(e) => {
            const onlyNums = e.target.value.replace(/\D/g, "");
            onChange("phone", onlyNums);
          }}
          className="w-full p-2 border"
        />
      </div>

      <button
        onClick={handleValidation}
        className={`${
          checkValidate() ? "bg-gray-500 hover:bg-gray-500" : "bg-blue-500 cursor-pointer"
        } w-full  text-white py-2 mt-2 rounded hover:bg-blue-400 duration-200 ease-in `}
        disabled={checkValidate()}
      >
        다음
      </button>
        <p className="text-center mt-1.5">이미 계정이 있으신가요?<a className="text-blue-500 hover:underline" href="/login"> 로그인</a></p>

    </div>
  );
}
