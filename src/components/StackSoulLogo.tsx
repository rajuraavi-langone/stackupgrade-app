interface StackSoulLogoProps {
  size?: 'header' | 'footer' | 'cta';
}

const SIZE_CLASSES: Record<NonNullable<StackSoulLogoProps['size']>, string> = {
  header: 'h-[42px] sm:h-[50px] w-auto',
  footer: 'h-[54px] w-auto',
  cta: 'h-[52px] w-auto',
};

export function StackSoulLogo({ size = 'header' }: StackSoulLogoProps) {
  return (
    <img
      src="/assets/stackupgrade-logo.png"
      alt="StackUpgrade"
      referrerPolicy="no-referrer"
      className={`${SIZE_CLASSES[size]} object-contain block shrink-0 select-none`}
    />
  );
}
