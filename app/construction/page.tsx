import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ConstructionPage() {
    return (
        <main className="min-h-screen flex flex-col bg-brand-900 font-body text-brand-50">
            {/* Reuse our new Header component */}
            <Header />

            {/* Main Content Area */}
            <div className="grow flex flex-col items-center justify-center text-center px-6 mt-24">
                <span className="uppercase tracking-[0.2em] text-sm font-semibold text-brand-500 mb-4">
                    Coming Soon
                </span>
                <h1 className="font-heading text-5xl md:text-7xl font-bold mb-6 text-white">
                    Still Under Construction
                </h1>
                <p className="text-lg text-brand-100 max-w-lg mb-10">
                    We are currently crafting this space to bring you the best experience. Check back soon for our full collection and journal entries!
                </p>
                <Link
                    href="/"
                    className="px-8 py-4 bg-brand-500 text-white font-medium rounded-full hover:bg-brand-500/80 transition-all"
                >
                    Return Home
                </Link>
            </div>

            {/* Reuse our Footer */}
            <Footer />
        </main>
    );
}