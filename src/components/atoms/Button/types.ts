import { CSSProperties, ReactNode } from "react";

export interface ButtonProps {
    type?: string;
    className?: string;
    color?: string;
    style?: CSSProperties;
    onClick?: () => void;
    children: ReactNode;
}
