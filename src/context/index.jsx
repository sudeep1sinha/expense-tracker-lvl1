import { createContext, useState } from "react";


export const GlobalContext = createContext(null)


export default function GlobalState({children}) {
    const [formData , setFormData] = useState({
        type : 'expense',
        amount : 0,
        descriiption : ''
    })

    const [value , setValue] = useState('expense')
    const [totalExpense , setTotalExpense] = useState(0)
    const [totalIncome , setTotalIncome] = useState(0)




    return (
        <GlobalContext.Provider 
        value={{

        }}
        >
            {children}
        </GlobalContext.Provider>
    )
}

