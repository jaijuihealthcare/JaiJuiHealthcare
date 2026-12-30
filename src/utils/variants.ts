import { cva, type VariantProps } from 'class-variance-authority';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-[30px] font-medium text-[16px] leading-none transition-all duration-300 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#045a2f]/40',
  {
    variants: {
      variant: {
        primary:
          'bg-[#045a2f] text-white border border-[#045a2f] hover:bg-white hover:text-[#045a2f]',
        inverseWhite:
          'bg-white text-[#1d1d1f] border border-white hover:bg-[#045a2f] hover:text-white hover:border-[#045a2f]',
        outline:
          'bg-transparent text-[#045a2f] border border-[#045a2f] hover:bg-[#045a2f] hover:text-white',
        outlineDark:
          'bg-transparent text-[#1d1d1f] border border-[#1d1d1f]/25 hover:bg-[#1d1d1f] hover:text-white hover:border-[#1d1d1f]',
        spruce:
          'bg-[#1f473e] text-white border border-[#1f473e] hover:bg-white hover:text-[#1f473e]',
      },
      size: {
        default: 'px-[30px] py-[16px] min-h-[50px]',
        hero: 'px-[34px] py-[17px] min-h-[52px] min-w-[200px]',
        sm: 'px-[22px] py-[12px] min-h-[42px] text-[15px]',
        icon: 'w-[44px] h-[44px] p-0 rounded-full',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
