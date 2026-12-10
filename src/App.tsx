import { useState } from 'react';
import { MortgageCalculatorForm } from './components/MortgageCalculatorForm';


function App() {
  const [formKey, setFormKey] = useState(0)

  return (
    <main 
      className='
        flex flex-col bg-Neutral-White 
        md:w-200 md:flex-row md:gap-4 md:rounded-3xl lg:w-245
      '
    >
      <MortgageCalculatorForm 
        key={formKey} 
        onClearAll={() => setFormKey((prev) => (prev) ? 0 : 1)} 
      />
    </main>
  )
}

export default App
