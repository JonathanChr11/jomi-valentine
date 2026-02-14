import { Dispatch, SetStateAction } from "react";

export interface EnvelopeProps {
    isFlapped: boolean;
    setIsFlapped: Dispatch<SetStateAction<boolean>>;
    setShowButton: Dispatch<SetStateAction<boolean>>;
}
