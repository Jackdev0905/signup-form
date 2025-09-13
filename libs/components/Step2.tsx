type Props = {
  data: any;
  onChange: (field: string, value: string) => void;
  onNext: () => void;
  onBack: () => void;
};

export default function Step2({ data, onChange, onNext, onBack }: Props) {
  return (
    <div>
       <label htmlFor="date" className="text-sm">
          생년월일
        </label>
      <input
        id="date"
        type="date"
        value={data.birth}
        onChange={(e) => onChange("birth", e.target.value)}
        className="w-full p-2 border mb-2.5"
      />
      <label htmlFor="gender" className="text-sm">
          성별
        </label>
      <select
        id="gender"
        value={data.gender}
        onChange={(e) => onChange("gender", e.target.value)}
        className="w-full p-2 border mb-2.5"
      >
        <option value="">성별 선택</option>
        <option value="male">남성</option>
        <option value="female">여성</option>
      </select>
       <label htmlFor="address" className="text-sm">
          성별
        </label>
      <input
        id="address"
        type="text"
        placeholder="주소를 입력하세요"
        value={data.address}
        onChange={(e) => onChange("address", e.target.value)}
        className="w-full p-2 border mb-2.5"
      />
      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="bg-gray-400 text-white px-4 py-2 rounded mt-2 cursor-pointer hover:bg-gray-300 duration-200 ease-in "
        >
          이전
        </button>
        <button
          onClick={onNext}
          className="bg-blue-500 text-white px-4 py-2 rounded mt-2  cursor-pointer hover:bg-blue-400 duration-200 ease-in"
        >
          다음
        </button>
      </div>
    </div>
  );
}
