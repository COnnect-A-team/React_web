import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { BrandLogo } from "../brand/brand-logo";

const menus = [
  { label: "홈", to: "/" },
  { label: "식품 검색", to: "/search" },
  { label: "비교 그룹 보관함", to: "/archive" },
  { label: "즐겨찾기", to: "/favorites" },
  { label: "마이페이지", to: "/mypage" },
];

type HeaderProps = {
  activeMenu?: string;
};

function Header({ activeMenu }: HeaderProps) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const selectedMenu = activeMenu ?? location.pathname;

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const keyword = query.trim();

    if (keyword) {
      navigate(`/search?q=${encodeURIComponent(keyword)}`);
    }
  }

  return (
    <header className="border-b border-[var(--border-default)] bg-[var(--bg-surface)]">
      <div className="px-[64px]">
        <div className="flex h-[80px] items-center gap-[34px]">
          <Link to="/">
            <BrandLogo variant="full" className="h-auto w-[150px]" />
          </Link>

          <form
            onSubmit={handleSearch}
            role="search"
            className="flex h-[48px] w-full max-w-[560px] items-center gap-[10px] rounded-full bg-[#f2f2f2] px-[20px]"
          >
            <button
              type="submit"
              aria-label="검색"
              className="shrink-0 cursor-pointer text-[var(--text-secondary)]"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="10" cy="10" r="6" />
                <path d="m15 15 6 6" />
              </svg>
            </button>

            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="식품명이나 브랜드를 검색해 보세요"
              aria-label="식품 검색"
              className="min-w-0 flex-1 bg-transparent text-[16px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none"
            />
          </form>

          <Link
            to="/mypage"
            className="ml-auto flex shrink-0 items-center gap-3 rounded-[12px] bg-[var(--bg-subtle)] px-[12px] py-[8px] text-[14px] font-medium"
          >
            <span className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-[var(--state-selected-bg)] text-[var(--green-700)]">
              NP
            </span>
            내 계정
          </Link>
        </div>

        <nav
          aria-label="메인 메뉴"
          className="flex h-[64px] items-center gap-[32px]"
        >
          {menus.map(({ label, to }) => (
            <button
              key={to}
              type="button"
              aria-pressed={selectedMenu === to}
              onClick={() => {
                if (activeMenu === undefined) {
                  navigate(to);
                }
              }}
              className={`cursor-pointer whitespace-nowrap text-[18px] font-bold ${
                selectedMenu === to
                  ? "text-[var(--green-700)]"
                  : "text-[var(--text-primary)]"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Header;