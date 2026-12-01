import type { BrandLogoVariant } from "@/types/brand";

const logos = {
  full: {
    src: "/brand/nutripick-logo-full.svg",
    width: 616,
    height: 164,
    alt: "NutriPick 전체 로고",
  },
  icon: {
    src: "/brand/nutripick-logo-icon.svg",
    width: 200,
    height: 164,
    alt: "NutriPick 잎 심볼",
  },
  text: {
    src: "/brand/nutripick-logo-text.svg",
    width: 400,
    height: 108,
    alt: "NutriPick 워드마크",
  },
} satisfies Record<BrandLogoVariant, { src: string; width: number; height: number; alt: string }>;

type BrandLogoProps = {
  variant?: BrandLogoVariant;
  className?: string;
};

export function BrandLogo({ variant = "text", className }: BrandLogoProps) {
  const logo = logos[variant];

  return (
    <img
      src={logo.src}
      alt={logo.alt}
      width={logo.width}
      height={logo.height}
      className={className}
    />
  );
}
