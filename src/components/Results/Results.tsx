import { calculateInterestOnly, calculateRepayment, type ResultType } from "../../functions/mortgage";
import { numberSeparator } from "../../functions/numberSeparator";
import type { ValueType } from "../../functions/submitAction";

interface ResultsValueType {
    value: ValueType | undefined;
    headingRef: React.RefObject<HTMLHeadingElement | null>;
}

export function Results({value, headingRef}: ResultsValueType) {
    let calculationValues: ResultType = {
        monthlyPayment : 0, 
        repayOverTheTerm: 0
    }

    if (value !== undefined &&
    typeof value.MortgageAmount === 'number' &&
    typeof value.MortgageTerm === 'number' &&
    typeof value.InterestRate === 'number' &&
    typeof value.MortgageType === 'string') {
        if(value.MortgageType === 'Repayment') {
            calculationValues =  calculateRepayment(value.MortgageAmount, value.MortgageTerm, value.InterestRate)
        } else {
            calculationValues = calculateInterestOnly(value.MortgageAmount, value.MortgageTerm, value.InterestRate)
        }
    }

    return(
        <article 
            className="
            py-6 px-6 flex flex-col gap-4 bg-Neutral-Slate-900 
            md:w-[50%] md:px-8 md:justify-start md:rounded-r-3xl md:rounded-bl-[4rem]
            "
        >
            <h2 
                className="text-Heading font-Bold text-Neutral-Slate-100 focus:outline-none"
                ref={headingRef}
                tabIndex={-1}
            >Your results</h2>
            <p className="text-standerd text-Neutral-Slate-300">Your results are shown below based on the information you provided. To adjust the results, edit the form and click "calculate repayment" again.</p>

            <div className="my-4 isolate">
                <ul 
                    className="
                        relative py-2 px-4 rounded-b-lg rounded-t-md divide-y divide-Neutral-Slate-700 bg-black-faded
                        after:absolute after:-z-2 after:w-full after:h-5 after:left-0 after:-top-1 after:rounded-t-lg after:bg-Primary-Lime
                        before:absolute before:-z-1 before:w-full before:h-full before:left-0 before:top-0 before:rounded-b-lg before:rounded-t-md before:bg-Neutral-Slate-900
                    "
                >
                    <li className="py-4">
                        <p>
                            <span className="block text-standerd text-Neutral-Slate-300">Your monthly repayments</span>
                            <span className="block text-amount font-Bold text-Primary-Lime overflow-auto scrollbar-track-transparent scrollbar-thin scrollbar-thumb-Primary-Lime">£{numberSeparator(calculationValues.monthlyPayment)}</span>
                        </p>
                        
                    </li>
                    <li className="py-4">
                        <p>
                            <span className="block text-standerd text-Neutral-Slate-300">Total you'll repay over the term</span>
                            <span className="block text-Heading font-Bold text-Neutral-White overflow-auto">£{numberSeparator(calculationValues.repayOverTheTerm)}</span>
                        </p>
                    </li>
                </ul>
            </div>
        </article>
    )
}