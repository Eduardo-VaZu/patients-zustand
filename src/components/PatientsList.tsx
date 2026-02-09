import { usePatientStore } from '../store';
import PatientDetail from './PatientDetail';

export default function PatientsList() {
    const patients = usePatientStore((state) => state.showPatients());

    return (
        <div className="md:w-1/2 lg:w-3/5 md:h-screen overflow-y-scroll pb-10">
            {patients.length === 0 ? (
                <>
                    <h2 className="font-black text-3xl text-center">No hay pacientes</h2>
                    <p className="text-xl mt-5 mb-10 text-center">
                        Comienza agregando pacientes {''}
                        <span className="text-indigo-600 font-bold">y aparecerán en este lugar</span>
                    </p>

                    <div className="flex justify-center mt-20 opacity-30">
                        <div className="w-32 h-32 bg-gray-200 rounded-full flex items-center justify-center">
                            <span className="text-4xl">🐾</span>
                        </div>
                    </div>
                </>
            ) : (
                <>
                    <h2 className="font-black text-3xl text-center">Listado Pacientes</h2>
                    <p className="text-xl mt-5 mb-10 text-center">
                        Administra tus {''}
                        <span className="text-indigo-600 font-bold">Pacientes y Citas</span>
                    </p>

                    <div className="space-y-4 mx-5">
                        {patients.map((patient) => (
                            <PatientDetail key={patient.id} patient={patient} />
                        ))}
                    </div>
                </>
            )}
        </div>
    )
}
