// import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
// import { Head } from '@inertiajs/react';

// export default function Dashboard() {
//     return (
//         <AuthenticatedLayout
//             header={
//                 <h2 className="text-xl font-semibold leading-tight text-gray-800">
//                     Dashboard
//                 </h2>
//             }
//         >
//             <Head title="Dashboard" />

//             <div className="py-12">
//                 <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
//                     <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
//                         <div className="p-6 text-gray-900">
//                             You're logged in!
//                         </div>
//                     </div>
//                 </div>
//             </div>
//       </AuthenticatedLayout>
//     );
// }



import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { ArrowDownTrayIcon, ArrowPathIcon, CircleStackIcon, CreditCardIcon, EllipsisVerticalIcon, EnvelopeIcon, ShareIcon, UserGroupIcon, UsersIcon } from '@heroicons/react/24/outline';


export default function Dashboard() {
    const statsData = [
        { title: "Active Users", value: "15", icon: <UserGroupIcon className='w-8 h-8' />, description: "↗︎ 2300 (22%)" },
        { title: "Inactive Users", value: "20", icon: <UserGroupIcon className='w-8 h-8' />, description: "↗︎ 2300 (22%)" },
        { title: "Active Staffs", value: "2", icon: <UserGroupIcon className='w-8 h-8' />, description: "↗︎ 2300 (22%)" },
        
        { title: "Total wallet balance", value: "34,545", icon: <CreditCardIcon className='w-8 h-8' />, description: "Current month" },
        { title: "Total Paying", value: "545", icon: <UsersIcon className='w-8 h-8' />, description: "↙ 300 (18%)" },
        { title: "Total Payouts", value: "545", icon: <UsersIcon className='w-8 h-8' />, description: "↙ 300 (18%)" },
        { title: "Today Paying", value: "545", icon: <UsersIcon className='w-8 h-8' />, description: "↙ 300 (18%)" },
        { title: "Today Payouts", value: "450", icon: <CircleStackIcon className='w-8 h-8' />, description: "50 in hot leads" },
    ];


    // const COLORS = ["primary", "primary"]
    const getDescStyle = () => {
        if (description.includes("↗︎")) return "font-bold text-green-700 dark:text-green-300"
        else if (description.includes("↙")) return "font-bold text-rose-500 dark:text-red-400"
        else return ""
    }


    return (
        <AuthenticatedLayout
            header={<span>Welcome, Jhon doe</span>}
            breadCrumb={null}
        >
            <Head title="Dashboard" />
            <div className="card w-full p-6 bg-base-100 shadow-xl mt-4">

            {/* <div>
                    <div className='font-semibold '>
                        <div className="inline-block">Sample</div>
                        <div className="inline-block float-right">Filter</div>
                        <div className="divider mt-1"></div>
                    </div>
                    <div className='h-full w-full pb-6 bg-base-100'>
                        <div className="overflow-x-auto w-full">
                            asadsa
                        </div>
                    </div>
                </div> */}



            {/** ---------------------- Select Period Content ------------------------- */}
            {/* <DashboardTopBar updateDashboardPeriod={updateDashboardPeriod}/> */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="">Hii, Welcome to your dashboard.</div>
                <div className="text-right ">
                    <button className="btn btn-ghost btn-sm normal-case"><ArrowPathIcon className="w-4 mr-2" />Refresh Data</button>
                    <button className="btn btn-ghost btn-sm normal-case  ml-2"><ShareIcon className="w-4 mr-2" />Share</button>

                    <div className="dropdown dropdown-bottom dropdown-end  ml-2">
                        <label tabIndex={0} className="btn btn-ghost btn-sm normal-case btn-square "><EllipsisVerticalIcon className="w-5" /></label>
                        <ul tabIndex={0} className="dropdown-content menu menu-compact  p-2 shadow bg-base-100 rounded-box w-52">
                            <li><a><EnvelopeIcon className="w-4" />Email Digests</a></li>
                            <li><a><ArrowDownTrayIcon className="w-4" />Download</a></li>
                        </ul>
                    </div>
                </div>
            </div>

            {/** ---------------------- Different stats content 1 ------------------------- */}
            <div className="grid lg:grid-cols-4 mt-2 md:grid-cols-2 grid-cols-1 gap-6">
                {/* <DashboardStats key={k} {...d} colorIndex={k}/> */}
                {
                    statsData.map((d, k) => {
                        return (
                            <div className="stats shadow shadow-red-500/40">
                                <div className="stat">
                                    <div className="stat-figure dark:text-slate-500">{d.icon}</div>
                                    <div className="stat-title dark:text-slate-300">{d.title}</div>
                                    <div className="stat-value dark:text-slate-300">{d.value}</div>
                                </div>
                            </div>
                            
                        )
                    })
                }
            </div>



            {/** ---------------------- Different charts ------------------------- */}
            {/* <div className="grid lg:grid-cols-2 mt-4 grid-cols-1 gap-6">
                <LineChart />
                <BarChart />
            </div> */}

            {/** ---------------------- Different stats content 2 ------------------------- */}

            {/* <div className="grid lg:grid-cols-2 mt-10 grid-cols-1 gap-6">
                <AmountStats />
                <PageStats />
            </div> */}

            {/** ---------------------- User source channels table  ------------------------- */}

            {/* <div className="grid lg:grid-cols-2 mt-4 grid-cols-1 gap-6">
                <UserChannels />
                <DoughnutChart />
            </div> */}



            </div>

        </AuthenticatedLayout>
    );
}