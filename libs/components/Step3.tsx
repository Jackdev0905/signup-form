import { FaGoogle, FaFacebook, FaComment } from "react-icons/fa";
import { sweetTopSmallSuccessAlert } from "../sweetalert";

type Props = {
  data: any;
  onChange: (field: string, value: string) => void;
  onBack: () => void;
  onSubmit: () => void;
};

export default function Step3({ data, onChange, onBack, onSubmit }: Props) {
  const handleSNS = (provider: string) => {
    onChange("sns", provider);

    sweetTopSmallSuccessAlert(`${provider} 계정이 연결되었습니다!`);
  };

  return (
    <div>
      <p className="text-center mb-4">SNS 계정 연결하기</p>

      <div className="flex flex-col gap-3 mb-4">
        <button
          onClick={() => handleSNS("Google")}
          className="flex items-center justify-center gap-2 bg-red-500 text-white py-2 rounded cursor-pointer hover:bg-red-400 duration-200 ease-in "
        >
          <FaGoogle /> Google로 연결
        </button>

        <button
          onClick={() => handleSNS("Facebook")}
          className="flex items-center justify-center gap-2 bg-blue-600 text-white py-2 rounded cursor-pointer hover:bg-blue-500 duration-200 ease-in "
        >
          <FaFacebook /> Facebook으로 연결
        </button>

        <button
          onClick={() => handleSNS("Kakao")}
          className="flex items-center justify-center gap-2 bg-yellow-400 text-black py-2 rounded cursor-pointer hover:bg-yellow-300 duration-200 ease-in "
        >
          <FaComment /> 카카오로 연결
        </button>
      </div>

      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="bg-gray-400 text-white px-4 py-2 rounded cursor-pointer hover:bg-gray-300 duration-200 ease-in "
        >
          이전
        </button>
        <button
          onClick={onSubmit}
          className="bg-green-500 text-white px-4 py-2 rounded cursor-pointer hover:bg-green-400 duration-200 ease-in "
        >
          회원가입 완료
        </button>
      </div>
    </div>
  );
}
