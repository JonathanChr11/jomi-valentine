import { Dispatch, SetStateAction, useState } from "react";
import { PhaseType } from "@/interface";
import { DITOLAK_CONSTANTS } from "@/constants";
import Button from "@/components/atoms/Button";
import TextCormorantGaramond from "@/components/atoms/Typography/TextCormorantGaramond";
import Image from "next/image";

interface ValentineProps {
    setPhase: Dispatch<SetStateAction<PhaseType>>;
}

export default function Valentine({ setPhase }: ValentineProps) {
    const [width, setWidth] = useState(150);
    const [height, setHeight] = useState(40);
    const [fontSize, setFontSize] = useState(16);
    const [scale, setScale] = useState(1);
    const [noPressed, setNoPressed] = useState(0);

    const maxPushSize = 968;

    const handleYesClick = () => setPhase("congrats");

    const handleNoClick = () => {
        setNoPressed(noPressed + 1);

        if (DITOLAK_CONSTANTS.length - 1 === noPressed) {
            setNoPressed(noPressed);
        }

        if (width < maxPushSize) {
            setWidth((prev) => prev + 75);
            setHeight((prev) => prev + 20);
            setFontSize((prev) => prev + 8);
        } else {
            setScale((prev) => prev + 0.5);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center gap-10">
            <Image
                className="w-52"
                src="/assets/images/1.gif"
                alt="gif"
                width={500}
                height={500}
            />
            <TextCormorantGaramond className="text-2xl text-center font-bold sm:text-6xl">
                So.. will you be my Valentine?
            </TextCormorantGaramond>
            <div className="flex flex-col items-center justify-center gap-5 sm:gap-10 sm:flex-row">
                <Button
                    type="confirmation"
                    color="green"
                    style={{
                        width: width + "px",
                        height: height + "px",
                        fontSize: fontSize + "px",
                        transform: `scale(${scale})`,
                        transition: "0.2s",
                    }}
                    onClick={handleYesClick}
                >
                    Yes
                </Button>
                <Button
                    className="text-base h-10"
                    type="confirmation"
                    color="red"
                    onClick={handleNoClick}
                >
                    {DITOLAK_CONSTANTS[noPressed]}
                </Button>
            </div>
        </div>
    );
}
