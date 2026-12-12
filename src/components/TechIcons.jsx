export function TechIcon({ id, size = 24 }) {
  const s = size;
  switch (id) {
    case 'react':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="2.7" fill="#06B6D4" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" stroke="#06B6D4" strokeWidth="1.8" />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.8"
            stroke="#06B6D4"
            strokeWidth="1.8"
            transform="rotate(60 16 16)"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.8"
            stroke="#06B6D4"
            strokeWidth="1.8"
            transform="rotate(120 16 16)"
          />
        </svg>
      );
    case 'python':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M15.8 4C10.9 4 11.2 6.1 11.2 6.1V8.6H16V9.6H9.3C9.3 9.6 6 9.2 6 14.2C6 19.2 8.9 19 8.9 19H10.6V16.6C10.6 16.6 10.5 13.7 13.4 13.7H18.3C18.3 13.7 21 13.7 21 11.1V6.5C21 6.5 21.4 4 15.8 4ZM13.2 5.7C13.8 5.7 14.2 6.1 14.2 6.7C14.2 7.2 13.8 7.6 13.2 7.6C12.7 7.6 12.3 7.2 12.3 6.7C12.3 6.1 12.7 5.7 13.2 5.7Z"
            fill="#3776AB"
          />
          <path
            d="M16.2 28C21.1 28 20.8 25.9 20.8 25.9V23.4H16V22.4H22.7C22.7 22.4 26 22.8 26 17.8C26 12.8 23.1 13 23.1 13H21.4V15.4C21.4 15.4 21.5 18.3 18.6 18.3H13.7C13.7 18.3 11 18.3 11 20.9V25.5C11 25.5 10.6 28 16.2 28ZM18.8 26.3C18.2 26.3 17.8 25.9 17.8 25.3C17.8 24.8 18.2 24.4 18.8 24.4C19.3 24.4 19.7 24.8 19.7 25.3C19.7 25.9 19.3 26.3 18.8 26.3Z"
            fill="#FFD43B"
          />
        </svg>
      );
    case 'django':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="26" height="24" rx="6" fill="#092E20" />
          <text
            x="16"
            y="20.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="12"
            fontWeight="700"
            fontFamily="monospace"
          >
            dj
          </text>
        </svg>
      );
    case 'postgresql':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <ellipse cx="16" cy="9" rx="9" ry="4" fill="#336791" />
          <path d="M7 9V16C7 18.2 11 20 16 20C21 20 25 18.2 25 16V9" stroke="#336791" strokeWidth="2.2" />
          <path d="M7 16V23C7 25.2 11 27 16 27C21 27 25 25.2 25 23V16" stroke="#336791" strokeWidth="2.2" />
        </svg>
      );
    case 'mysql':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="24" height="20" rx="5" fill="#00758F" />
          <text x="16" y="19.5" textAnchor="middle" fill="#F29111" fontSize="9.5" fontWeight="700">
            SQL
          </text>
        </svg>
      );
    case 'cpp':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <polygon points="16,3 27,9.5 27,22.5 16,29 5,22.5 5,9.5" fill="#00599C" />
          <text x="16" y="19.5" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
            C++
          </text>
        </svg>
      );
    case 'c':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <polygon points="16,3 27,9.5 27,22.5 16,29 5,22.5 5,9.5" fill="#283593" />
          <text x="16" y="20" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
            C
          </text>
        </svg>
      );
    case 'sql':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="5" width="24" height="22" rx="4" stroke="#0F766E" strokeWidth="2.2" fill="#CCFBF1" />
          <text x="16" y="19.5" textAnchor="middle" fill="#0F766E" fontSize="9.5" fontWeight="700">
            SQL
          </text>
        </svg>
      );
    case 'javascript':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="4" fill="#F7DF1E" />
          <text x="18" y="23" textAnchor="middle" fill="#111111" fontSize="11.5" fontWeight="800">
            JS
          </text>
        </svg>
      );
    case 'typescript':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="4" fill="#3178C6" />
          <text x="17.5" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800">
            TS
          </text>
        </svg>
      );
    case 'tailwind':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16 9C12 9 9.5 11 8.5 15C10 13 11.75 12.25 13.75 12.75C14.89 13.03 15.7 13.86 16.6 14.77C18.06 16.25 19.75 17.97 23.5 17.97C27.5 17.97 30 15.97 31 11.97C29.5 13.97 27.75 14.72 25.75 14.22C24.61 13.94 23.8 13.11 22.9 12.2C21.44 10.72 19.75 9 16 9ZM8.5 17.97C4.5 17.97 2 19.97 1 23.97C2.5 21.97 4.25 21.22 6.25 21.72C7.39 22 8.2 22.83 9.1 23.74C10.56 25.22 12.25 26.94 16 26.94C20 26.94 22.5 24.94 23.5 20.94C22 22.94 20.25 23.69 18.25 23.19C17.11 22.91 16.3 22.08 15.4 21.17C13.94 19.69 12.25 17.97 8.5 17.97Z"
            fill="#06B6D4"
          />
        </svg>
      );
    case 'jwt':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="11" stroke="#D946EF" strokeWidth="2.2" />
          <path d="M16 7V25M8.2 11.5L23.8 20.5M23.8 11.5L8.2 20.5" stroke="#0EA5E9" strokeWidth="2" />
        </svg>
      );
    case 'pandas-numpy':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="6" y="5" width="4.5" height="22" rx="1.5" fill="#150458" />
          <rect x="13.5" y="9" width="4.5" height="14" rx="1.5" fill="#FFCA00" />
          <rect x="21" y="5" width="4.5" height="22" rx="1.5" fill="#E70488" />
        </svg>
      );
    case 'viz':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="5" y="18" width="4.5" height="9" rx="1.5" fill="#E97627" />
          <rect x="13.5" y="11" width="4.5" height="16" rx="1.5" fill="#1F77B4" />
          <rect x="22" y="6" width="4.5" height="21" rx="1.5" fill="#9E0D0B" />
        </svg>
      );
    case 'excel':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="5" width="24" height="22" rx="4" fill="#1D6F42" />
          <text x="16" y="20" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
            X
          </text>
        </svg>
      );
    case 'gemini':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16 4C16 10.6 21.4 16 28 16C21.4 16 16 21.4 16 28C16 21.4 10.6 16 4 16C10.6 16 16 10.6 16 4Z"
            fill="#4F46E5"
          />
        </svg>
      );
    case 'git':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect
            x="16"
            y="3"
            width="18.4"
            height="18.4"
            rx="3.5"
            transform="rotate(45 16 3)"
            fill="#F05032"
          />
          <circle cx="16" cy="12" r="2" fill="#FFFFFF" />
          <circle cx="16" cy="20" r="2" fill="#FFFFFF" />
          <circle cx="20.5" cy="16" r="2" fill="#FFFFFF" />
          <path d="M16 12V20M16 14L20.5 16" stroke="#FFFFFF" strokeWidth="1.6" />
        </svg>
      );
    case 'postman':
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="11" fill="#FF6C37" />
          <path d="M11 17L16 12L21 17L16 22L11 17Z" fill="#FFFFFF" />
        </svg>
      );
    case 'colab':
    default:
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="12" cy="16" r="6" stroke="#F9AB00" strokeWidth="3" />
          <circle cx="20" cy="16" r="6" stroke="#E37400" strokeWidth="3" />
        </svg>
      );
  }
}
