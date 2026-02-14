interface LoaderProps {
    isLoading: boolean;
}

export default function Loader({ isLoading }: LoaderProps) {
    return (
        <div
            className={`loader-container absolute top-1/2 left-1/2 -translate-1/2 transition-all ease-in-out duration-300 ${
                !isLoading &&
                "opacity-0 transition-all ease-in-out duration-1000"
            }`}
        >
            <div className="loader-subcontainer">
                <span></span>
                <span></span>
                <span></span>
            </div>
            <div className="loader-shadow"></div>
        </div>
    );
}
