import TextCormorantGaramond from "@/components/atoms/Typography/TextCormorantGaramond";
import Image from "next/image";

export default function Congrats() {
    return (
        <div className="flex flex-col items-center justify-center gap-10">
            <Image
                className="w-52 sm:w-80"
                src="/assets/images/2.gif"
                alt="gif"
                width={500}
                height={500}
            />
            <TextCormorantGaramond className="text-center text-2xl font-bold sm:text-4xl xl:text-6xl">
                Awww.. I knew you would accept it 🥰
            </TextCormorantGaramond>
        </div>
    );
}
