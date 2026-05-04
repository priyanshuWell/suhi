import { Fragment } from "react"

const steps = [
    { id: 1, label: 'Face Scan' },
    { id: 2, label: 'Body Scan' },
    { id: 3, label: 'Voice Scan' },
    { id: 4, label: 'Cog. Games' },
    { id: 5, label: 'Vision Test' },
]

export default function ProgressBar({ current }) {
    return (
        <div className="flex items-center justify-between w-full">
            {steps.map((s, i) => {
                const state =
                    s.id < current ? 'done'
                        : s.id === current ? 'active'
                            : 'inactive'

                const circleClass = {
                    done: "bg-[#534AB7] text-white",
                    active: "bg-[#534AB7] text-white ring-4 ring-[#534AB759]",
                    inactive: "bg-transparent border-2 border-white/30 text-white/40"
                }[state]

                const lineClass =
                    s.id < current
                        ? "bg-[#534AB7]"
                        : "bg-white/20"

                return (
                    <Fragment key={s.id}>
                        <div className="flex flex-col items-center">
                            <div
                                className={`w-10 h-10 flex items-center justify-center rounded-full ${circleClass}`}
                            >
                                {s.id}
                            </div>

                            <span className={`mt-2 text-sm ${state === 'inactive'
                                    ? 'text-white/40'
                                    : 'text-white'
                                }`}>
                                {s.label}
                            </span>
                        </div>

                        {i < steps.length - 1 && (
                            <div className={`flex-1 h-[2px] mx-2 ${lineClass}`} />
                        )}
                    </Fragment>
                )
            })}
        </div>
    )
}