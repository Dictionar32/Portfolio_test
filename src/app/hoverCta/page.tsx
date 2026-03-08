import HoverSection from '@/components/HOVER/hover-cta';

const Page = () => {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "url('/bg-blur.webp') center/cover no-repeat, #1a1a1a",
        backgroundBlendMode: "color-burn, normal",
      }}
    >
      <HoverSection />
    </main>
  );
};

export default Page;
