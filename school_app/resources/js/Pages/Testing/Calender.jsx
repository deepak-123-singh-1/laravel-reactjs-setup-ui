
import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';


export default function Calender() {
    const [topMargin, setTopMargin] = useState('');
    return (
        <AuthenticatedLayout
            header={
                <span>Calender</span>
            }
        >
            <Head title="Calender" />



            <div className={"card w-full p-6 bg-base-100 shadow-xl " + (topMargin || "mt-6")}>

                {/* Title for Card inline-block */}
                <div className={`text-xl font-semibold `}>Calender
                    <div className="inline-block float-right">Calender</div>


                    {/** Card Body */}
                    {/* <div className='h-full w-full pb-6 bg-base-100'>
                        <div className="overflow-x-auto w-full">
                            <p>Calender asdada sdadewewe regrterte</p>
                        </div>
                    </div> */}
                </div>
                <div className="divider mt-2">

                </div>
            </div>
        </AuthenticatedLayout>
    );
}