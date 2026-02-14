import { useEffect, useRef } from "react";
import { EnvelopeProps } from "./types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";
import TextCormorantGaramond from "@/components/atoms/Typography/TextCormorantGaramond";
import TextGreatVibes from "@/components/atoms/Typography/TextGreatVibes";

export default function Envelope({
    isFlapped,
    setIsFlapped,
    setShowButton,
}: EnvelopeProps) {
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const handleClick = () => {
        setIsFlapped(true);
        if (audioRef.current) {
            audioRef.current.play();
        }
    };

    useEffect(() => {
        if (isFlapped) {
            setTimeout(() => {
                setShowButton(true);
            }, 2000);
        }
    }, [isFlapped, setShowButton]);

    return (
        <div className="grid h-full place-items-center">
            <div
                className={`envelope-wrapper transition-all ease-in-out duration-700 cursor-pointer ${
                    isFlapped
                        ? "flap translate-y-28 sm:translate-y-32 sm:scale-150 lg:translate-y-20 lg:scale-100 xl:scale-110"
                        : ""
                }`}
                onClick={handleClick}
            >
                <div className="envelope">
                    <div className="letter">
                        <div className="text">
                            <TextGreatVibes className="text-sm">
                                <strong>Dear Michelle,</strong>
                            </TextGreatVibes>
                            <TextCormorantGaramond>
                                Thank you for this past month — or even longer,
                                if we count from when you first started
                                approaching me. From the beginning, you showed
                                such genuine care and effort, and somewhere
                                along the way, I found myself falling in love
                                with you. I hope our relationship continues to
                                grow — not only closer to each other, but also
                                deeper in God.
                            </TextCormorantGaramond>
                            <br />
                            <TextCormorantGaramond>
                                I can&nbsp;t wait to explore this world with you
                                and build some memories together.
                            </TextCormorantGaramond>
                        </div>
                    </div>
                </div>
                <FontAwesomeIcon
                    icon={faHeart}
                    className="heart absolute top-[45%] left-[43.5%] size-10! text-deep-red"
                />
            </div>
            <audio ref={audioRef} loop>
                <source src="/assets/audio/valentine.mp3" type="audio/mpeg" />
                Your browser does not support the audio element.
            </audio>
        </div>
    );
}
