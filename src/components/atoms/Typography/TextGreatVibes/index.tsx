/* eslint-disable react/display-name */

import { fontGreatVibes } from '@/lib/fonts';
import { cx } from '@emotion/css';
import { TypographyProps } from '../TypographyProps';
import { forwardRef, Ref, HTMLProps } from 'react';

type TextGreatVibesProps = TypographyProps & HTMLProps<HTMLParagraphElement>;

const TextGreatVibes = forwardRef(
  (
    { className, children, variant, style, ...rest }: TextGreatVibesProps,
    ref: Ref<HTMLParagraphElement>,
  ) => {
    return (
            <p
                ref={ref}
                className={cx(
                  `${className}`,
                  fontGreatVibes.className,
                  variant === 'title' && 'hidden text-4xl sm:flex',
                )}
                style={style}
                {...rest}
            >
                {children}
            </p>
    );
  },
);

export default TextGreatVibes;
