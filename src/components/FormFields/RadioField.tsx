import { CamelCase } from "../../functions/CamelCase";
import { RadioOptions } from "./RadioOptions";

interface RadioFieldType {
    legend: string;
    radioOptions: string[];
    inputValue: string | undefined;
    errorText: string | null | undefined;
}   

export function RadioField({legend, radioOptions, inputValue, errorText}: RadioFieldType) {
    return(
        <fieldset
            aria-invalid={Boolean(errorText)}
            aria-describedby={CamelCase(legend)}
            className="h-35.5 flex flex-col gap-1"
        >
            <legend className="text-p mbe-1">{legend}</legend>
            <div className="flex flex-col gap-2">
                {
                    radioOptions.map((option) =>
                        <RadioOptions 
                            key={option}
                            group={CamelCase(legend)}
                            label={option}
                            isChecked={inputValue !== undefined && inputValue === CamelCase(option)}
                        />
                    )
                }
            </div>
            
            <p 
                id={CamelCase(legend)}
                className={`
                    transition-[color] duration-300
                    ${errorText ? "text-Error text-Primary-Red" : "sr-only text-Neutral-White" }
                `}
            >{errorText}</p>
        </fieldset>
    )
}