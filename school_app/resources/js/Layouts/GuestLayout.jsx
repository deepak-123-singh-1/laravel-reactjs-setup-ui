import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        // <div className="flex min-h-screen flex-col items-center bg-gray-100 pt-6 sm:justify-center sm:pt-0">
        //     <div>
        //         <Link href="/">
        //             <ApplicationLogo className="h-20 w-20 fill-current text-gray-500" />
        //         </Link>
        //     </div>

        //     <div className="mt-6 w-full overflow-hidden bg-white px-6 py-4 shadow-md sm:max-w-md sm:rounded-lg">
        <div className="min-h-screen bg-base-200 flex items-center">
            <div className="card mx-auto w-full max-w-5xl shadow-xl">
                <div className="grid md:grid-cols-2 grid-cols-1 bg-base-100 rounded-xl">
                    <div className="hero min-h-full rounded-l-xl bg-base-200">
                        <div className="hero-content py-12">
                            <div className="max-w-md">
                                <h1 className='text-3xl text-center font-bold '><img src={baseUrl + '/web/logo192.png'} className="w-12 inline-block mr-2 mask mask-circle" alt="dashwind-logo" />DashWind</h1>
                                <div className="text-center mt-5"><img src={baseUrl + '/web/intro.png'} alt="Dashwind Admin Template" className="w-48 inline-block" /></div>
                                <h1 className="text-2xl mt-5 font-bold">Admin Dashboard Starter Kit</h1>
                                <p className="">✓ <span className="font-semibold">Light/dark</span> mode toggle</p>
                                <p className="">✓ <span className="font-semibold">Redux toolkit</span> and other utility libraries configured</p>
                                <p className="">✓ <span className="font-semibold">Calendar, Modal, Sidebar </span> components</p>
                                <p className="">✓ User-friendly <span className="font-semibold">documentation</span></p>
                                <p className="">✓ <span className="font-semibold">Daisy UI</span> components, <span className="font-semibold">Tailwind CSS</span> support</p>
                            </div>
                        </div>
                    </div>


                    {children}


                </div>
            </div>
        </div>
    );
}
