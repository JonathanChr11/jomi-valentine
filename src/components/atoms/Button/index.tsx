import { ButtonProps } from "./types";

export default function Button({
    type,
    className,
    color,
    style,
    onClick,
    children,
}: ButtonProps) {
    if (type === "confirmation") {
        return (
            <button
                className={`px-12 py-2 font-bold transition-all rounded-xl text-cream cursor-pointer ${className} ${
                    color === "green"
                        ? "bg-green-500 hover:bg-green-600"
                        : color === "red"
                          ? "bg-red-500 hover:bg-red-600"
                          : "bg-gray-500 hover:bg-gray-600"
                }`}
                style={style}
                onClick={onClick}
            >
                {children}
            </button>
        );
    }

    return (
        <button
            className={`cursor-pointer ${className}`}
            style={style}
            onClick={onClick}
        >
            {children}
        </button>
    );
}
