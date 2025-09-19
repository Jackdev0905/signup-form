"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [person, setPerson] = useState<string | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    setPerson(savedUser);
  }, []);

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 text-center">
      <main className="flex flex-col gap-[32px] items-center justify-center h-full text-center mt-[500px]">
        {person && (
          <h1 className="text-4xl">
            Welcome back, {JSON.parse(person).username}
          </h1>
        )}
        <h1 className="text-4xl">Test Login and Signup Process</h1>

        <div className="flex gap-4 items-center justify-center flex-col sm:flex-row">
          <a
            className="rounded-full border border-solid border-black/[.08] transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] hover:text-[#ccc] font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:w-auto"
            href="/login"
          >
            Login
          </a>
          <a
            className="rounded-full border border-solid border-black/[.08] transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] hover:text-[#ccc] font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:w-auto"
            href="/signup"
          >
            Signup
          </a>
        </div>
      </main>

    </div>
  );
}
