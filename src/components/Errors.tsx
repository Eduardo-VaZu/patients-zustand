import React from 'react'

interface ErrorsProps {
    readonly children: React.ReactNode
}

export default function Errors({ children }: ErrorsProps) {
    return (
        <div className="text-center text-red-600 font-bold p-3 uppercase text-sm mb-3 bg-red-100 border-l-4 border-red-500 rounded-r-md">
            {children}
        </div>
    )
}
