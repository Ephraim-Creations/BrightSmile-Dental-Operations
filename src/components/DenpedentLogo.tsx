import React from 'react';

interface DenpedentLogoProps {
  compact?: boolean;
  dark?: boolean;
}

export const DenpedentLogo: React.FC<DenpedentLogoProps> = ({
  compact = false,
  dark = false,
}) => {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      {/* Smiling Blue Tooth Icon inspired by Denpedent's official brand mark */}
      <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-blue-700 to-sky-500 flex items-center justify-center shadow-md shadow-blue-600/25 shrink-0">
        <svg
          viewBox="0 0 40 40"
          className="w-7 h-7"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Tooth silhouette */}
          <path
            d="M12.5 8.5C9 8.5 6.5 11.5 6.8 15.8C7.1 20.4 9.2 26.2 11.4 31.3C12.3 33.4 14.8 33.4 15.6 31.2L17.4 26.3C18.1 24.4 21.9 24.4 22.6 26.3L24.4 31.2C25.2 33.4 27.7 33.4 28.6 31.3C30.8 26.2 32.9 20.4 33.2 15.8C33.5 11.5 31 8.5 27.5 8.5C24.8 8.5 22.7 10 20 10C17.3 10 15.2 8.5 12.5 8.5Z"
            fill="white"
          />
          {/* Friendly smile arc inside tooth */}
          <path
            d="M14.5 17.5C16.2 19.8 23.8 19.8 25.5 17.5"
            stroke="#0B5ED7"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Sparkle accent */}
          <path
            d="M32 6L33.1 8.6L35.7 9.7L33.1 10.8L32 13.4L30.9 10.8L28.3 9.7L30.9 8.6L32 6Z"
            fill="#86EFAC"
          />
        </svg>
      </div>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={`text-lg font-extrabold tracking-tight ${
              dark ? 'text-white' : 'text-blue-900'
            }`}
          >
            DENPEDENT
          </span>
          <span
            className={`text-[10px] font-bold tracking-[0.18em] uppercase mt-0.5 ${
              dark ? 'text-emerald-300' : 'text-emerald-600'
            }`}
          >
            DENTAL CARE
          </span>
        </div>
      )}
    </div>
  );
};
