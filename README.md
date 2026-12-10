# Frontend Mentor - Mortgage repayment calculator solution

This is a solution to the [Mortgage repayment calculator challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/mortgage-repayment-calculator-Galx1LXK73). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)

## Overview

### The challenge

Users should be able to:

- Input mortgage information and see monthly repayment and total repayment amounts after submitting the form
- See form validation messages if any field is incomplete
- Complete the form only using their keyboard
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

- Desktop

![](./screenshot/desktop.png)

- Mobile

![](./screenshot/mobile.png)

### Links

- Solution URL: [Solution](https://www.frontendmentor.io/solutions/mortgage-repayment-calculator-with-useactionstate-8YJwO9SbEB)
- Live Site URL: [Mortgage Repayment Calculator](https://rokuroo7.github.io/Mortgage-repayment-calculator/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library
- [Tailwindcss](https://tailwindcss.com/) - CSS Framework
- Typescript

### What I learned

So there are multiple ways we can do forms.
  - useState
  - useActionState
  - useState + useActionState

For this project I ended up choosing useActionState as it was my first time using it.

  - pros:
    - useActionState works similar to html Form. So we can use formData.get() to grab values using the input names.
    - No need to use onChange as we can write a custom function to handle validation checks when submitted and return (values, errors etc) as objects pass it directly to the input components. But there's a catch it only runs when the user submits.
    - No need to write e.preventDefult() to prevent the page from reloading on submit.

  - cons
    - The biggest downside no real time checks as it was designed for Backend validation and to submit the data.
    - It's a uncontrolled form. so instead of using value, checked etc. we need to use defaultValue, defaultChecked etc. to pass the data to inputs. (important: don't use value and defaultValue etc.. together)
  
  conclusion: It's better to use useState for Frontend real time validation checks and use useActionState to do final validation checks with Backend and finally submit.


```tsx
// we need to create a function to do some validation checkes and create a object to store the erros, value etc then return it based on the validation outcome. this function will trigger when user submits.

export function submitAction(previousState: SubmitState | null, formData: FormData): SubmitState {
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


// the use it with useActionState hook inside a form component
const [state, formAction, isPending] = useActionState(submitAction, null) // null is the intital State

// state contains the return object from the submitAction function. [ state.success, state.errors , state.inputValues etc.. ]
<form
  action={formAction}
></form>

// we pass the formAction as a action value for a form.
// isPending returns a boolean. which is used for checking the forms submit state.

```

To prevent multiple edge case scenarious like the the result reaching javascripts safe integer limit. I had to 
  - limit the Mortgage amount to 10 whole digits with 2 decimal places.
  - setting interset range to 0 - 50
  - year range to  1 - 100


Also have to use number.EPSILON to prevent calculation from losing accuracy and to limit the result to 2 decimal number.

```ts
  Math.round((no * 100) + Number.EPSILON) / 100
```

### Continued development

In a future project i will try to use useActionState + useState  together.

