function roundToTwoDecimalPlaces(no: number) {
    return Math.round((no * 100) + Number.EPSILON) / 100
}

export interface ResultType {
    monthlyPayment: number;
    repayOverTheTerm: number;
}

export function calculateRepayment(principalAmount: number, years: number, interestRate: number): ResultType {
    const r = (interestRate / 100) / 12
    const n = years * 12

    let mPayment: number = 0

    if(r === 0) {
        mPayment = principalAmount / n
    } else {
        const factor = (1 + r) ** n
        mPayment = principalAmount * ((r * factor) / (factor - 1))
    }

    const OverTheTerm = mPayment * n

    const roundMpayment  = roundToTwoDecimalPlaces(mPayment)
    const roundOverTheTerm = roundToTwoDecimalPlaces(OverTheTerm)

    return {
        monthlyPayment: roundMpayment,
        repayOverTheTerm: roundOverTheTerm
    }
}

export function calculateInterestOnly(principalAmount: number, years: number, interestRate: number): ResultType {
    const r = (interestRate * 100) / 12
    const n = years * 12

    const mPayment = principalAmount * r
    const roundMpayment = roundToTwoDecimalPlaces(mPayment)

    const OverTheTerm = (mPayment * n) + principalAmount
    const roundOverTheTerm = roundToTwoDecimalPlaces(OverTheTerm)

    return {
        monthlyPayment: roundMpayment,
        repayOverTheTerm: roundOverTheTerm
    }
}
