import { useActionState, useEffect, useRef } from "react"
import { submitAction } from "../functions/submitAction"
import { NumberField } from "./FormFields/NumberField"
import { RadioField } from "./FormFields/RadioField"
import { Results } from "./Results/Results"
import { ResultEmpty } from "./Results/ResultEmpty"

export function MortgageCalculatorForm({onClearAll} : {onClearAll: () => void}) {
    const [state, formAction] = useActionState(submitAction, null)
    const MortgageTypeOptions = ["Repayment", "Interest Only"]
    const submitted = state?.success;

    const formRef = useRef<HTMLFormElement | null>(null)
    const headingRef = useRef<HTMLHeadingElement | null>(null);

    useEffect(
        () => {
            if(!submitted && state?.errors) {
                const firstInvalid = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')

                if(!firstInvalid) return;

                if(firstInvalid?.matches('input, select, textarea')) {
                    firstInvalid?.focus()
                } else {
                    firstInvalid?.querySelector<HTMLElement>('input, select, textarea')?.focus()
                }
                
            } else {
                headingRef.current?.focus()
            }
        },[state, submitted]
    )

    return(
        <>
        <form
            ref={formRef}
            action={formAction}
            className='
                flex flex-col gap-6 px-6 py-8
                md:w-[50%] md:px-8 md:rounded-l-3xl
            '
        >
            <div 
            className='
                flex flex-col gap-2 
                md:flex-row md:justify-between md:items-center
            '
            >
            <h1 className='text-Heading font-Bold text-Neutral-Slate-900'>Mortgage Calculator</h1>
            <button
                className='w-fit text-p underline underline-offset-2 focus:outline-none focus:text-Neutral-Slate-900 focus:decoration-2'
                type='button'
                onClick={onClearAll}
            >
                Clear All
            </button>
            </div>

            <div className='flex flex-col gap-4'>
            <div className='flex flex-col gap-1'>
                <NumberField label='Mortgage Amount' span='£' spanPosition='left' maxCharacterLength={17} placeHolder="e.g. 100000 or  100,000" inputValue={state?.inputValues.MortgageAmount} error={state?.errors?.MortgageAmount} />
                
                <div className='flex flex-col gap-1 md:flex-row md:gap-4'>
                <NumberField label='Mortgage Term' span='years' spanPosition='right' maxCharacterLength={3} placeHolder='e.g. 25' inputValue={state?.inputValues.MortgageTerm} error={state?.errors?.MortgageTerm}/>
            
                <NumberField label='Interest Rate' span='%' spanPosition='right' maxCharacterLength={4} placeHolder='e.g. 5.25' inputValue={state?.inputValues.InterestRate} error={state?.errors?.InterestRate}/>
                </div>
                
                <RadioField legend='Mortgage Type' radioOptions={MortgageTypeOptions} inputValue={state?.inputValues.MortgageType} errorText={state?.errors?.MortgageType} />
            </div>
            <button
                className='
                py-4 flex flex-row justify-center text-center gap-2 rounded-4xl bg-Primary-Lime focus:outline-Neutral-Slate-700
                md:w-[80%]
                '
                type='submit'
            >
                <svg aria-hidden='true' focusable='false' xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path fill="#133041" d="M18.75 2.25H5.25a1.5 1.5 0 0 0-1.5 1.5v16.5a1.5 1.5 0 0 0 1.5 1.5h13.5a1.5 1.5 0 0 0 1.5-1.5V3.75a1.5 1.5 0 0 0-1.5-1.5Zm-10.5 16.5a1.125 1.125 0 1 1 0-2.25 1.125 1.125 0 0 1 0 2.25Zm0-3.75a1.125 1.125 0 1 1 0-2.25 1.125 1.125 0 0 1 0 2.25ZM12 18.75a1.125 1.125 0 1 1 0-2.25 1.125 1.125 0 0 1 0 2.25ZM12 15a1.125 1.125 0 1 1 0-2.25A1.125 1.125 0 0 1 12 15Zm3.75 3.75a1.125 1.125 0 1 1 0-2.25 1.125 1.125 0 0 1 0 2.25Zm0-3.75a1.125 1.125 0 1 1 0-2.25 1.125 1.125 0 0 1 0 2.25Zm1.5-5.25a.75.75 0 0 1-.75.75h-9a.75.75 0 0 1-.75-.75V6a.75.75 0 0 1 .75-.75h9a.75.75 0 0 1 .75.75v3.75Z"/></svg>
                <span className='font-Bold text-Neutral-Slate-900'>Calculate Repayments</span>
            </button>
            </div>
        </form>
        {
            submitted ? <Results value={state.values} headingRef={headingRef}/> : <ResultEmpty />
        }
       
      </>
    )
}