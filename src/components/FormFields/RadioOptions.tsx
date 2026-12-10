import { CamelCase } from "../../functions/CamelCase";

interface RadioOptionsType {
    group: string;
    label: string;
    isChecked: boolean;
}

export function RadioOptions({group, isChecked, label}: RadioOptionsType) {
    return(
        <label 
            className={`
                px-4 py-2 flex flex-row items-center border gap-4 bg-Neutral-White border-Neutral-Slate-500 outline-Neutral-Slate-700 rounded-md
                transition-[background-color,border-color]
                focus-within:outline hover:cursor-pointer
                has-checked:bg-Primary-Lime-faded has-checked:border-Primary-Lime
            `}
        >
            <input
                className="sr-only peer focus:outline-none"
                type="radio"
                name={group}
                value={CamelCase(label)}
                defaultChecked={isChecked}
            />
            <span   
                aria-hidden='true'
                className={`
                    w-4 h-4 flex flex-col justify-center items-center border-2 rounded-[100%] border-Neutral-Slate-500 transition-[border-color] peer-checked:border-Primary-Lime peer-checked:[&>span]:bg-Primary-Lime
                `}
            >
                <span
                    aria-hidden='true'
                    className="w-2.25 h-2.25 rounded-[100%] transition-[background-color] bg-transparent"
                >
                </span>
            </span>
            <span 
                className="text-standerd font-Bold text-Neutral-Slate-900"
            >{label}</span>
        </label>
    )
}