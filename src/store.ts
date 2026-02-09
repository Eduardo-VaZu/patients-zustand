import { create } from 'zustand';
import { devtools, persist } from "zustand/middleware";
import type { DraftPatient, FormPatient } from './types';
import { v4 as uuidv4 } from 'uuid';

type PatientStore = {
    patients: FormPatient[],
    activeId: FormPatient['id'],
    addPatient: (data: DraftPatient) => void
    showPatients: () => FormPatient[]
    deletePatient: (id: FormPatient['id']) => void
    getPatient: (id: FormPatient['id']) => void
    updatePatient: (data: DraftPatient) => void
}

const createPatient = (data: DraftPatient): FormPatient => {
    return {
        ...data,
        id: uuidv4()
    }
}

export const usePatientStore = create<PatientStore>()(
    devtools(
        persist(
            (set, get) => ({
                patients: [],
                activeId: '',
                addPatient: (data) => {
                    set((state) => ({
                        patients: [...state.patients, createPatient(data)]
                    }))
                    set({ activeId: '' })
                },
                showPatients: () => get().patients,
                deletePatient: (id: FormPatient['id']) => {
                    set((state) => ({
                        patients: state.patients.filter((patient) => patient.id !== id)
                    }))
                    set({ activeId: '' })
                },
                getPatient: (id: FormPatient['id']) => {
                    set({ activeId: id })
                },
                updatePatient: (data: DraftPatient) => {
                    set((state) => ({
                        patients: state.patients.map((patient) => patient.id === state.activeId ? { ...patient, ...data } : patient)
                    }))
                    set({ activeId: '' })
                },
            }), {
            name: 'patient-store'
        }
        )
    )
)