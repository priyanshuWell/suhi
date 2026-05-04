import ProgressBar from "../ProgressBar";
export default function ScreenShell({
    currentStep = 1,
    bgImage,
    children,
}) {
    return (
        <div className="w-full h-full relative z-0">
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={bgImage
                    ? { backgroundImage: `url(${bgImage})` }
                    : undefined}
            />
            <div className="absolute inset-0 bg-black/20" />
            <div className="relative z-10">
                <ProgressBar current={currentStep} />
                <div className="w-full h-full">
                    {children}
                </div>
            </div>
        </div>
    )
}