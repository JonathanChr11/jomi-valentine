import { CSSProperties, ReactNode } from 'react';

type TypographyVariants = 'title';

export interface TypographyProps {
  className?: string;
  children: ReactNode;
  variant?: TypographyVariants;
  style?: CSSProperties | undefined;
}
