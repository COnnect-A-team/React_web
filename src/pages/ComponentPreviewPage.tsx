import Button from "../components/ui/Button";

export default function ComponentPreviewPage() {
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
    </main>
  );
}
