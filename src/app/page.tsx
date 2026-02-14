import Main from "@/components/organisms/Main";

export default function Home() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-pink-100 font-sans">
            <main className="flex max-h-screen w-full flex-col items-center justify-center py-32 px-16 overflow-hidden sm:items-start sm:h-250 lg:h-full">
                <Main />
            </main>
        </div>
    );
}
