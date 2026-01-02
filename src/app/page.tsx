import Image from "next/image";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#0a0a14] via-[#080810] to-[#000000]">
      <main className="relative z-10 flex w-full max-w-2xl flex-col items-center justify-center px-6 py-8 sm:px-8 sm:py-12">
        {/* Logo */}
        <div className="mb-8 sm:mb-12">
          <Image
            src="/alias-logo.png"
            alt="Alias Logo"
            width={700}
            height={700}
            priority
            className="h-auto w-[400px] sm:w-[350px]"
          />
        </div>

        {/* Buttons Container */}
        <div className="flex w-full max-w-sm flex-col gap-4 sm:max-w-md">
          {/* Play Button - Large, centered */}
          <button className="h-14 w-full rounded-xl bg-[#3b82f6] text-lg font-bold text-white shadow-lg transition-all hover:bg-[#2563eb] active:scale-95 sm:h-16 sm:text-xl">
            Ойноо
          </button>

          {/* About Game and Settings - Side by side */}
          <div className="flex gap-4">
            <button className="h-14 flex-1 rounded-xl bg-[#f97316] text-base font-bold text-white shadow-lg transition-all hover:bg-[#ea580c] active:scale-95 sm:h-16 sm:text-lg">
              Оюн жөнүндө
            </button>
            <button className="h-14 flex-1 rounded-xl bg-[#f97316] text-base font-bold text-white shadow-lg transition-all hover:bg-[#ea580c] active:scale-95 sm:h-16 sm:text-lg">
              Жөндөөлөр
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
