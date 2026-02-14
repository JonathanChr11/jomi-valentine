/* eslint-disable react/display-name */

import { forwardRef, Ref, HTMLProps } from 'react';
import { fontCormorantGaramond } from '@/lib/fonts';
import { cx } from '@emotion/css';
import { TypographyProps } from '../TypographyProps';

type TextCormorantGaramondProps = TypographyProps & HTMLProps<HTMLParagraphElement>;

const TextCormorantGaramond = forwardRef(
  (
    { className, children, variant, style, ...rest }: TextCormorantGaramondProps,
    ref: Ref<HTMLParagraphElement>,
  ) => {
    return (
            <p
                ref={ref}
                className={cx(
                  `${className}`,
                  fontCormorantGaramond.className,
                  variant === 'title' && 'hidden text-6xl sm:flex',
                )}
                style={style}
                {...rest}
            >
                {children}
            </p>
    );
  },
);

export default TextCormorantGaramond;
