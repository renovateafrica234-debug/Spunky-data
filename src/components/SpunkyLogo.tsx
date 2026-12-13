interface SpunkyLogoProps {
  variant?: 'nav' | 'footer' | 'accent';
}

const BLACK_LOGO_SRC =
  '/assets/aistudio/SPUNKY_LOGO_BLACK_TRANSPARENT_v2_8d736480.png';
const WHITE_LOGO_SRC =
  '/assets/aistudio/SPUNKY_LOGO_WHITE_TRANSPARENT_v2_dd9168a2.png';

export function SpunkyLogo({variant = 'nav'}: SpunkyLogoProps) {
  const src = variant === 'nav' ? BLACK_LOGO_SRC : WHITE_LOGO_SRC;

  const sizeClass =
    variant === 'footer'
      ? 'h-[32px]'
      : variant === 'accent'
        ? 'h-[28px] max-h-[28px]'
        : 'h-[24px] md:h-[28px]';

  return (
    <img
      src={src}
      alt="Spunky"
      referrerPolicy="no-referrer"
      draggable={false}
      className={`block ${sizeClass} w-auto shrink-0 bg-transparent object-contain select-none`}
    />
  );
}
