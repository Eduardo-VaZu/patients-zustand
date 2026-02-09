export type FormPatient = {
    id: string
    name: string
    caretaker: string
    email: string
    date: string
    symptoms: string
}

export type DraftPatient = Omit<FormPatient, 'id'>