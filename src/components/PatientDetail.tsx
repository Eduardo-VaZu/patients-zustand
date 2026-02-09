import { toast } from 'react-toastify'
import { usePatientStore } from '../store'
import type { FormPatient } from '../types'
import { PencilSquareIcon, TrashIcon } from '@heroicons/react/24/outline'

type PatientDetailProps = {
    readonly patient: FormPatient
}

export default function PatientDetail({ patient }: PatientDetailProps) {

    const deletePatient = usePatientStore((state) => state.deletePatient)
    const getPatient = usePatientStore((state) => state.getPatient)

    const handleDelete = () => {
        deletePatient(patient.id)
        toast.success('Paciente eliminado con éxito')
    }
    const handleEdit = () => {
        getPatient(patient.id)
        toast.success('Pasiente por editar')
    }

    return (
        <div
            className="bg-white rounded-xl shadow-md p-6 border-l-4 border-indigo-500 hover:shadow-xl transition-all duration-300"
        >
            <div className="flex flex-col space-y-3">
                <p className="font-bold mb-3 text-gray-700 uppercase">Paciente: {''}
                    <span className="font-normal normal-case text-gray-600">{patient.name}</span>
                </p>

                <p className="font-bold mb-3 text-gray-700 uppercase">Propietario: {''}
                    <span className="font-normal normal-case text-gray-600">{patient.caretaker}</span>
                </p>

                <p className="font-bold mb-3 text-gray-700 uppercase">Email: {''}
                    <span className="font-normal normal-case text-gray-600">{patient.email}</span>
                </p>

                <p className="font-bold mb-3 text-gray-700 uppercase">Fecha Alta: {''}
                    <span className="font-normal normal-case text-gray-600">{new Date(patient.date).toLocaleDateString()}</span>
                </p>

                <p className="font-bold mb-3 text-gray-700 uppercase">Síntomas: {''}
                    <span className="font-normal normal-case text-gray-600">{patient.symptoms}</span>
                </p>

                <div className="flex justify-between gap-3 mt-5">
                    <button
                        className="py-2 px-5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase rounded-lg flex items-center gap-2 transition-colors w-full justify-center"
                        type='button'
                        onClick={() => handleEdit()}
                    >
                        <PencilSquareIcon className="h-5 w-5" />
                        Editar
                    </button>

                    <button
                        className="py-2 px-5 bg-red-600 hover:bg-red-700 text-white font-bold uppercase rounded-lg flex items-center gap-2 transition-colors w-full justify-center"
                        type='button'
                        onClick={() => handleDelete()}
                    >
                        <TrashIcon className="h-5 w-5" />
                        Eliminar
                    </button>
                </div>
            </div>
        </div>
    )
}
