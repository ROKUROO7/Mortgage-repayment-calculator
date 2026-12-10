export function numberSeparator(no: number): string {
    const numberStr = no.toFixed(2).toString()
    
    if(numberStr.length > 3) {
        const includesDecimal = (numberStr.includes("."))
        const wholeNumbers = (includesDecimal) ? numberStr.split(".")[0].split("") : numberStr.split("");
    
        let reversedNumbers = ""
        let numbersAdded = 0

        for(let i = wholeNumbers.length - 1; i >= 0; i--) {
          if(numbersAdded === 3) {
            reversedNumbers += "," + wholeNumbers[i]
            numbersAdded = 1
          } else {
            reversedNumbers += wholeNumbers[i]
            numbersAdded += 1
          }
        }

        const numbersWithSeparators =  [...reversedNumbers].reverse().join("")

        const newNumberStr = (includesDecimal) ? numbersWithSeparators + '.' + numberStr.split('.')[1] : numbersWithSeparators

        return  newNumberStr
    }
    return numberStr
}
