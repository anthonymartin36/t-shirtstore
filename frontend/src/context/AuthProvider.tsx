import React, { createContext, useContext, useState } from 'react'

const CUSTOMER_ID_KEY = 'customer_id'

type AuthContextType = {
    customerId: number | null
    saveCustomerId: (id: number) => void
    clearCustomerId: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [customerId, setCustomerId] = useState<number | null>(() => {
        const stored = localStorage.getItem(CUSTOMER_ID_KEY)
        return stored ? parseInt(stored, 10) : null
    })

    const saveCustomerId = (id: number) => {
        localStorage.setItem(CUSTOMER_ID_KEY, String(id))
        setCustomerId(id)
    }

    const clearCustomerId = () => {
        localStorage.removeItem(CUSTOMER_ID_KEY)
        setCustomerId(null)
    }

    return (
        <AuthContext.Provider value={{ customerId, saveCustomerId, clearCustomerId }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}
