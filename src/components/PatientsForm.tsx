import { useForm } from 'react-hook-form'
import { useEffect } from 'react'
import { toast } from 'react-toastify'
import Errors from './Errors'
import type { DraftPatient } from '../types'
import { usePatientStore } from '../store'

export default function PatientsForm() {
    const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<DraftPatient>()
    const addPatient = usePatientStore((state) => state.addPatient)
    const activeId = usePatientStore((state) => state.activeId)
    const updatePatient = usePatientStore((state) => state.updatePatient)
    const showPatients = usePatientStore((state) => state.showPatients)

    useEffect(() => {
        if (activeId) {
            const patient = showPatients().find((p) => p.id === activeId)
            if (patient) {
                setValue('name', patient.name)
                setValue('caretaker', patient.caretaker)
                setValue('email', patient.email)
                setValue('date', patient.date)
                setValue('symptoms', patient.symptoms)
            }
        }
    }, [activeId, showPatients, setValue])

    const registerOrUpdatePatient = (data: DraftPatient) => {
        if (activeId) {
            updatePatient(data)
            toast.success('Paciente Actualizado con Éxito')
        } else {
            addPatient(data)
            toast.success('Paciente Añadido con Éxito')
        }
        reset()
    }

    return (
        <div className="md:w-1/2 lg:w-2/5 mx-5">
            <h2 className="font-black text-3xl text-center">Seguimiento Pacientes</h2>

            <p className="text-lg mt-5 mb-10 text-center">
                {activeId ? 'Actualizar Paciente' : 'Añadir Paciente'} y {''}
                <span className="text-indigo-600 font-bold">Administralos</span>
            </p>

            <form
                className="bg-white shadow-lg rounded-xl py-10 px-5 mb-10"
                noValidate
                onSubmit={handleSubmit(registerOrUpdatePatient)}
            >
                <div className="mb-5">
                    <label htmlFor="name" className="text-sm uppercase font-bold text-gray-700">
                        Paciente
                    </label>
                    <input
                        id="name"
                        className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 mt-2"
                        type="text"
                        placeholder="Nombre del Paciente"
                        {...register('name', {
                            required: 'El nombre del paciente es requerido',
                            minLength: {
                                value: 3,
                                message: 'El nombre del paciente debe tener al menos 3 caracteres'
                            }
                        })}
                    />
                    {errors.name?.message && <Errors>{errors.name.message}</Errors>}
                </div>

                <div className="mb-5">
                    <label htmlFor="caretaker" className="text-sm uppercase font-bold text-gray-700">
                        Propietario
                    </label>
                    <input
                        id="caretaker"
                        className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 mt-2"
                        type="text"
                        placeholder="Nombre del Propietario"
                        {...register('caretaker', { required: 'El nombre del propietario es requerido' })}
                    />
                    {errors.caretaker?.message && <Errors>{errors.caretaker.message}</Errors>}
                </div>

                <div className="mb-5">
                    <label htmlFor="email" className="text-sm uppercase font-bold text-gray-700">
                        Email
                    </label>
                    <input
                        id="email"
                        className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 mt-2"
                        type="email"
                        placeholder="Email de Registro"
                        {...register('email', {
                            required: 'El email es requerido',
                            pattern: {
                                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                message: 'El email no es válido'
                            }
                        })}
                    />
                    {errors.email?.message && <Errors>{errors.email.message}</Errors>}
                </div>

                <div className="mb-5">
                    <label htmlFor="date" className="text-sm uppercase font-bold text-gray-700">
                        Fecha Alta
                    </label>
                    <input
                        id="date"
                        className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 mt-2"
                        type="date"
                        {...register('date', { required: 'La fecha de alta es requerida' })}
                    />
                    {errors.date?.message && <Errors>{errors.date.message}</Errors>}
                </div>

                <div className="mb-5">
                    <label htmlFor="symptoms" className="text-sm uppercase font-bold text-gray-700">
                        Síntomas
                    </label>
                    <textarea
                        id="symptoms"
                        className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 mt-2 h-32"
                        placeholder="Síntomas del paciente"
                        {...register('symptoms', { required: 'Los síntomas del paciente son requeridos' })}
                    ></textarea>
                    {errors.symptoms?.message && <Errors>{errors.symptoms.message}</Errors>}
                </div>

                <input
                    type="submit"
                    className="bg-indigo-600 w-full p-3 text-white uppercase font-bold hover:bg-indigo-700 cursor-pointer transition-all rounded-lg shadow-md hover:shadow-lg"
                    value={activeId ? 'Guardar Cambios' : 'Agregar Paciente'}
                />
            </form>
        </div>
    )
}
