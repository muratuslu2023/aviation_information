

interface BackButtonProps {
    setForm: Function,
    setData: Function
};

export default function BackButton({setForm, setData} : BackButtonProps) {
    return (
        <button
            onClick={() => {
                setForm(true);
                setData(null);
            }}
            className="mb-6 flex items-center gap-2 text-white/70 hover:text-white transition-colors cursor-pointer" >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
        </svg>Back to Search</button>
    );
};