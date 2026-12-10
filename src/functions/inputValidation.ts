interface InputReturnType {
    isValid: boolean;
    value: number | string | null;
    error: string | null;
}

export function isValidAmount(text: string): InputReturnType {
    const textLength = text.length

    if(textLength !== 0) {
        const allowedChar = "0123456789,.";

        let totalDecimal = 0;
        let includesSeprator = false;
        let commaAfterDecimal = false;
        

        for(let char of text) {
            if(!allowedChar.includes(char)) {
                return { isValid: false, value: null, error: "Enter a valid Number"}
            }
            if(char === ",") includesSeprator = true;
            if(char === ".") totalDecimal += 1;
            if(totalDecimal === 1 && char === ",") commaAfterDecimal = true;
        }

        if(totalDecimal > 1) return { isValid: false, value: null, error: "Too many decimals."};

        if(commaAfterDecimal) return { isValid: false, value: null, error: "Separators not allowed After a decimal"};

        let amount: string = text

        if(includesSeprator) {
            const textArray = amount.split(",")
           
            for(let i = 0; i < textArray.length; i++) {
                if(i === 0) {
                    if(textArray[i].length === 0)  return  { isValid: false, value: null, error: "Invalid Separator position"}
                } else {
                    const textLength = (textArray[i].includes(".")) ? textArray[i].split(".")[0].length : textArray[i].length
                    if(textLength !== 3) {
                        return { isValid: false, value: null, error: "Separators should be between every 3 digits"}
                    }
                }
            }

            amount = textArray.join("")
        }


        if(totalDecimal) {
            const splitByDecimal = amount.split(".")

            if(splitByDecimal[1].length > 2) return { isValid: false, value: null, error: "Max 2 digits after the decimal"}
        }

        if(Number(amount) <= 0 || Number(amount) > 10000000000) {
            return { isValid: false, value: null, error: "Amount range 1 - 10,000,000,000"}
        }

        return { isValid: true, value: Number(amount), error: null}
    } 

    return { isValid: false, value: null, error: "This field is required"}
}

export function isValidYear(text: string): InputReturnType {
    if(text.length > 0) {
        const allowedChar = "0123456789";

        for(let char of text) {
            if(!allowedChar.includes(char)) return { isValid: false, value: null, error: "Enter a valid whole Number"}
        }

        const no = Number(text)

        if(no < 0 || no > 100) return {isValid: false, value: null, error: "Year range 1 - 100"}

        return {isValid: true, value: no, error: null}
    }
    
    return { isValid: false, value: null, error: "This field is required"}
}

export function isValidInterest(text: string): InputReturnType {
    if(text.length > 0) {
        const allowedChar = "0123456789.";

        let totalDecimal = 0;

        for(let char of text) {
            if(!allowedChar.includes(char)) return { isValid: false, value: null, error: "Enter a valid Number"}
            if(char === ".") totalDecimal += 1
        }

        if(totalDecimal > 1) return { isValid: false, value: null, error: "Too many decimals"}

        if(totalDecimal) {
            const splitByDecimal = text.split(".")

            if(splitByDecimal[1].length > 2) return { isValid: false, value: null, error: "Max 2 digits after the decimal"}
        }

        const no = Number(text)
        if(no < 0 || no > 50) return { isValid: false, value: null, error: "Interest Range 0 - 50"}

        return { isValid: true, value: no, error: null }
    } 

    return { isValid: false, value: null, error: "This field is required"}
}

export function isValidMortgageType(text: string): InputReturnType {
    switch(text) {
        case "Repayment":
            return {isValid: true, value: "Repayment", error: null}
        
        case "InterestOnly":
            return {isValid: true, value: "InterestOnly", error: null}

        default:
            return { isValid: false, value: null, error: "This field is required"}
    }
}