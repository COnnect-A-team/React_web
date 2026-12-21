import Button from "../components/ui/Button";
import TextField from "../components/ui/TextField";
import SearchField from "../components/ui/SearchField";
import Header from "@/components/ui/Header";

export default function ComponentPreviewPage() {
  const headerStates = [
    { label: "홈 선택", path: "/" },
    { label: "식품 검색 선택", path: "/search" },
    { label: "보관함 선택", path: "/archive" },
    { label: "즐겨찾기 선택", path: "/favorites" },
    { label: "마이페이지 선택", path: "/mypage" },
  ];
  return (
    <main className="min-h-screen p-10">
      <h1 className="mb-8 text-2xl font-bold">Component Preview</h1>

      <section>
        <h2 className="mb-4 text-xl font-semibold">Button</h2>

        {([42, 48, 52, 54] as const).map((size) => (
          <div key={size} className="mb-8">
            <h3 className="mb-4 font-semibold">Size {size}</h3>

            <div className="grid grid-cols-[repeat(5,220px)] gap-8 overflow-x-auto">
              <Button size={size}>비교 결과 보기</Button>
              <Button size={size} disabled>
                비교 결과 보기
              </Button>
              <Button size={size} loading />
              <Button size={size} variant="dark">
                로그인
              </Button>
              <Button size={size} variant="secondary">
                취소
              </Button>
            </div>
          </div>
        ))}
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-xl font-semibold">TextField</h2>
        <div className="max-w-[504px]">
          <TextField aria-label="그룹 이름" placeholder="그룹 이름을 입력해 주세요" />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-xl font-semibold">SearchField</h2>
        <div className="flex flex-wrap gap-4">
          <SearchField className="max-w-[320px]" aria-label="기본 검색" />
          <SearchField className="max-w-[320px]" variant="Focused" aria-label="포커스 검색" />
          <SearchField className="max-w-[320px]" defaultValue="서울우유" aria-label="입력된 검색" />
          <SearchField className="max-w-[320px]" variant="Loading" aria-label="검색 중" />
          <SearchField className="max-w-[320px]" variant="Disabled" aria-label="검색 불가" />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-xl font-semibold">Header</h2>

        {headerStates.map(({ label, path }) => (
          <div key={path} className="mb-8">
            <h3 className="mb-4 font-semibold">{label}</h3>
            <Header activeMenu={path} />
          </div>
        ))}
      </section>
    </main>
  );
}
