import { CamelCase } from "../../functions/CamelCase";

interface NumberFieldType {
    label: string;
    span: string;
    spanPosition: "left" | "right";
    maxCharacterLength: number;
    placeHolder: string;
    inputValue: string | undefined;
    error: string | undefined;
}

export function NumberField({label, span, spanPosition, maxCharacterLength, placeHolder, inputValue, error}: NumberFieldType) {

    return(
        <div className="h-23 flex flex-col gap-1">
            <label className="flex flex-col gap-1">
                <span className="text-p">{label}</span>
                <span 
                    className={`
                        flex flex-row border rounded-md outline-Neutral-Slate-700 cursor-pointer focus-within:outline transition-[border-color] duration-300
                        ${error ? "border-Primary-Red outline-Primary-Red" : "border-Neutral-Slate-500"}
                    `}
                >
                    <span 
                        className={`
                            py-2 px-4 font-Bold transition-[background-color] duration-300
                            ${spanPosition === "left" ? "rounded-l-md order-1" : "rounded-r-md order-3"}
                            ${error ? "bg-Primary-Red text-Neutral-White" : "bg-Neutral-Slate-100 text-Neutral-Slate-700"} 
                        `}
                    >{span}</span>
                    <input 
                        type="text"
                        inputMode="numeric"
                        maxLength={maxCharacterLength}
                        placeholder={placeHolder}
                        name={CamelCase(label)}
                        defaultValue={inputValue}
                        aria-invalid={Boolean(error)}
                        aria-describedby={CamelCase(label)}
                        className="w-full peer py-2 px-4 text-standerd font-Bold text-Neutral-Slate-900 placeholder:font-Regular order-2 focus:outline-none"
                    />
                </span>
            </label>
            <p 
                id={CamelCase(label)}
                className={`
                    transition-[color] duration-300
                    ${error ? "text-Error text-Primary-Red" : "sr-only text-Neutral-White" }
                `}
            >{error}</p> 
        </div>
    )
}