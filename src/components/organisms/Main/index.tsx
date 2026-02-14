"use client";

import { useEffect, useState } from "react";
import { PhaseType } from "@/interface";
import Loader from "@/components/atoms/Loader";
import Button from "@/components/atoms/Button";
import Envelope from "@/components/molecules/Envelope";
import Valentine from "@/components/molecules/Valentine";
import Congrats from "@/components/molecules/Congrats";
import Memory from "@/components/molecules/Memory";

export default function Main() {
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [phase, setPhase] = useState<PhaseType>("loading");

    const [isFlapped, setIsFlapped] = useState(false);
    const [showButton, setShowButton] = useState(false);

    const handleContinue = () => {
        if (phase === "envelope" && isFlapped) {
            // setPhase("memory");
            setPhase("valentine");
        }
        // else if (phase === "memory") {
        //     setPhase("valentine");
        // }
    };

    useEffect(() => {
        setTimeout(() => {
            setIsLoading(false);
        }, 4000);
    }, []);

    useEffect(() => {
        const timeouts = [
            setTimeout(() => setPhase("loaded"), 5000),
            setTimeout(() => setPhase("envelope"), 5500),
        ];

        return () => timeouts.forEach(clearTimeout);
    }, []);

    return (
        <div className="flex w-full justify-center items-center">
            {phase === "loading" && <Loader isLoading={isLoading} />}
            {phase !== "loading" && (
                <>
                    <div
                        className={
                            phase === "envelope"
                                ? "popin"
                                : "scale-0 opacity-0 hidden"
                        }
                    >
                        <Envelope
                            isFlapped={isFlapped}
                            setIsFlapped={setIsFlapped}
                            setShowButton={setShowButton}
                        />
                    </div>

                    {/* <div
                        className={
                            phase === "memory" ? "fadein" : "opacity-0 hidden"
                        }
                    >
                        <Memory />
                    </div> */}

                    <div
                        className={
                            phase === "valentine"
                                ? "fadein"
                                : "opacity-0 hidden"
                        }
                    >
                        <Valentine setPhase={setPhase} />
                    </div>

                    <div
                        className={
                            phase === "congrats" ? "fadein" : "opacity-0 hidden"
                        }
                    >
                        <Congrats />
                    </div>
                </>
            )}
            {isFlapped && ["envelope", "memory"].includes(phase) && (
                <Button
                    className={`absolute bottom-7 transition-all ease-in-out duration-200 font-semibold p-1 ${
                        showButton ? "opacity-100" : "opacity-0"
                    }`}
                    onClick={() => handleContinue()}
                >
                    Click here to Continue..
                </Button>
            )}
        </div>
    );
}
