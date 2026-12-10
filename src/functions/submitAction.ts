import { isValidAmount, isValidInterest, isValidMortgageType, isValidYear } from "./inputValidation";

export interface ValueType {
    MortgageAmount: number | string;
    MortgageTerm: number | string;
    InterestRate: number | string;
    MortgageType: string | number;
}

type RemoveTypes<T, U> = {
    [K in keyof T]: Exclude<T[K], U>
} 

type InputValueType = RemoveTypes<ValueType, number>
type ErrorType = Partial<RemoveTypes<ValueType, number>>

export interface SubmitState {
    success: boolean;
    errors?: ErrorType;
    inputValues: InputValueType;
    values?: ValueType;
}

export function submitAction(_previousState: SubmitState | null, formData: FormData): SubmitState {
    const getData = ["MortgageAmount", "MortgageTerm", "InterestRate", "MortgageType"]

    const recivedValues: Record<string, FormDataEntryValue | null>  = {}
    
    for(let item of getData) {
        recivedValues[item] = formData.get(item)
    }

    const inputValues = {} as InputValueType 

    for(let [key, value] of Object.entries(recivedValues)) {
        if(value !== null && typeof value === 'string') {
            inputValues[key as keyof InputValueType] = value
        }
    }

    const validateInputs = {
        MortgageAmount: isValidAmount(inputValues.MortgageAmount),
        MortgageTerm: isValidYear(inputValues.MortgageTerm) ,
        InterestRate: isValidInterest(inputValues.InterestRate),
        MortgageType: isValidMortgageType(inputValues.MortgageType)
    }

    const errors = {} as ErrorType 
    const values = {} as ValueType

    for(let [key, vaLue] of Object.entries(validateInputs)) {
        if(!vaLue.isValid && typeof vaLue.error === 'string') {
            errors[key as keyof ErrorType] = vaLue.error
        } else if(vaLue.isValid && vaLue.value !== null) {
           values[key as keyof ValueType] = vaLue.value
        }
    }

    const errorsLength = Object.keys(errors).length

    if(errorsLength > 0) {
        return {
            success: false,
            errors,
            inputValues
        }
    }

    return {
        success: true,
        inputValues,
        values
    }
}