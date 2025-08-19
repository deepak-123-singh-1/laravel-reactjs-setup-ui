

import { useEffect, useRef, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { ArrowRightEndOnRectangleIcon, Bars3Icon, BellIcon, BoltIcon, CalendarDaysIcon, ChartBarIcon, CurrencyDollarIcon, DocumentDuplicateIcon, InboxArrowDownIcon, Squares2X2Icon, XMarkIcon, UserIcon, KeyIcon, DocumentIcon, ExclamationTriangleIcon, Cog6ToothIcon, WalletIcon, DocumentTextIcon, TableCellsIcon, CodeBracketSquareIcon, ChevronDownIcon, HomeIcon, EllipsisVerticalIcon, ArrowsPointingInIcon, UserGroupIcon, UsersIcon } from '@heroicons/react/24/outline';
import NavLink from '@/Components/NavLink';
// import NavLink from '@/Components/NavLink';
// import { NavLink,  Routes , useLocation} from 'react-router-dom';

export default function AuthenticatedLayout({ header, breadCrumb, children }) {
    const { url } = usePage();
    const auth = usePage().props.auth.user;
    // console.warn(auth);


    const iconClasses = `h-6 w-6`;
    const submenuIconClasses = `h-5 w-5`;
    const leftTopBarBackground = "white";

    const mainContentRef = useRef(null);
    // console.warn(mainContentRef);

    // const [pageTitle, setPageTitle] = useState("Dashboard");
    const [isOpen, setIsOpen] = useState(false);
    const [notification, setNotification] = useState(false);
    const notificationData = ["Apple", "Banana", "Cherry"];
    // const [size, setSize] = useState("sm");
    const [isExpanded, setIsExpanded] = useState(false);
    const [noOfNotifications, setNoOfNotifications] = useState(2);

    const [activeMenu, setActiveMenu] = useState(null);

    const toggleMenu = (menuKey) => {
        setActiveMenu((prev) => (prev === menuKey ? null : menuKey));
    };

    // useEffect(() => {
    //     if(submenu.filter(m => {return m.path === location.pathname})[0])setIsExpanded(true)
    // }, []);
    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    };

    const close = (e) => {
        document.getElementById('left-sidebar-drawer').click();
    }

    const closeRight = (e) => {
        // document.getElementById('left-sidebar-drawer').click();
    }
    const activeSection = "<span class='absolute inset-y-0 left-0 w-1 rounded-tr-md rounded-br-md bg-primary '></span>";




    // const { url } = usePage() // current path
    // const [activeMenu, setActiveMenu] = useState(null)

    // const toggleMenu = (menu) => {
    //     setActiveMenu(activeMenu === menu ? null : menu)
    // }

    // Auto-open the submenu if the current URL belongs to it
    useEffect(() => {
        if (url.startsWith("/sample")) {
            setActiveMenu("pages");
        }
        if (url.startsWith("/settings")) {
            setActiveMenu("settings");
        }
    }, [url]);



    return (
        <>
            <div className="drawer lg:drawer-open">

                <input id="left-sidebar-drawer" type="checkbox" className="drawer-toggle" />
                <div className="drawer-content flex flex-col">

                    <div className="navbar sticky top-0 bg-base-100 z-10 shadow-md" style={{ "background-color": leftTopBarBackground }}>
                        <div className="flex">

                            <label htmlFor="left-sidebar-drawer" className="btn btn-circle lg:hidden">
                                <EllipsisVerticalIcon className="h-6 w-6" />
                            </label>

                            <div className="normal-case ml-3 mr-4 lg:hidden">
                                <Link to={route('dashboard')}>
                                    <img className="mask mask-squircle w-10" src={baseUrl + "/web/logo192.png"} alt="Brand logo" />
                                    {/* <span className="ml-1 font-bold text-xl">Admin</span> */}
                                </Link>
                            </div>

                            <nav className="hidden md:block sm:block normal-case" aria-label="breadcrumb">
                                <ol className='font-semibold' style={{ listStyle: "none", display: "flex", gap: "4px" }}>{header}</ol>
                                {breadCrumb && (
                                    <ol style={{ listStyle: "none", display: "flex", gap: "4px", "font-size": '14px' }}>
                                        <li><Link href={route('dashboard')}><HomeIcon className="h-5 w-5" /></Link></li>
                                        {breadCrumb}
                                    </ol>
                                )}
                            </nav>
                        </div>
                        <div className="flex-1"></div>

                        <div className="flex-none">
                            <button className="btn btn-sm btn-circle ml-2" onClick={toggleFullscreen}>
                                <ArrowsPointingInIcon className="h-6 w-6" />
                            </button>
                            <button className="btn btn-sm btn-circle ml-2" onClick={() => setNotification(true)}>
                                <div className="indicator">
                                    <BellIcon className="h-6 w-6" />
                                    {noOfNotifications > 0 ? <span className="indicator-item badge badge-secondary badge-sm">{noOfNotifications}</span> : null}
                                </div>
                            </button>

                            <div className="dropdown dropdown-end ml-4">
                                <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                                    <div className="w-10 rounded-full">
                                        <img src={baseUrl + '/web/user.png'} alt="profile" />
                                    </div>
                                </label>
                                <ul tabIndex={0} className="menu menu-compact dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52">
                                    <li>{auth.name}</li>
                                    <li>{auth.email}</li>
                                    <div className="divider mt-0 mb-0"></div>
                                    <li><Link href={route('logout')} method="post">Logout</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <main className="flex-1 overflow-y-auto pt-2 px-5 bg-base-200" ref={mainContentRef}>
                        {children}
                    </main>
                    {/* use for footer */}
                    <div className="divider text-sm mt-2">All Right reserve</div>
                </div>

                {/* Left Sidebar */}
                <div className="drawer-side z-20">
                    <div className='fixed'></div>
                    <label htmlFor="left-sidebar-drawer" className="drawer-overlay"></label>
                    <div className="relative flex flex-col h-full w-60" style={{ backgroundColor: leftTopBarBackground }}>
                        <div className="navbar flex pl-4 pr-4 shadow">
                            <Link href={route('dashboard')}>
                                <img className="mask mask-squircle w-10" src={baseUrl + "/web/logo192.png"} alt="Brand logo" />
                                {/* <span className="ml-2 font-bold text-xl">Admin Panel</span> */}
                            </Link>
                            <button className="btn btn-ghost bg-base-300 btn-circle z-50 top-0 right-0 mt-4 mr-2 absolute lg:hidden" onClick={() => close()}>
                                <XMarkIcon className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="overflow-y-scroll">
                            <ul className="menu flex flex-col w-full">
                                <li>
                                    <Link href={route('dashboard')} className={url == "/dashboard" ? "font-semibold bg-base-300 text-[#5d17eb] border-l-4 [border-left-color:#5d17eb]" : ''} >
                                        <Squares2X2Icon className="h-5 w-5" />Dashboard
                                    </Link>
                                </li>
                                <li>
                                    <Link href={"#"} className={url == "/calender" ? "font-semibold bg-base-300 text-[#5d17eb] border-l-4 [border-left-color:#5d17eb]" : ''}>
                                        <UsersIcon className="h-5 w-5" />All Users
                                    </Link>
                                </li>
                                <li>
                                    <Link href={"#"} className={url == "/calender" ? "font-semibold bg-base-300 text-[#5d17eb] border-l-4 [border-left-color:#5d17eb]" : ''}>
                                        <UserGroupIcon className="h-5 w-5" />All Staffs
                                    </Link>
                                </li>
                                <li>
                                    <Link href={"#"} className={url == "/calender" ? "font-semibold bg-base-300 text-[#5d17eb] border-l-4 [border-left-color:#5d17eb]" : ''}>
                                        <CalendarDaysIcon className="h-5 w-5" /> Calendar
                                    </Link>
                                </li>
                                <li>
                                    <Link href={"#"} className={url == "/calender" ? "font-semibold bg-base-300 text-[#5d17eb] border-l-4 [border-left-color:#5d17eb]" : ''}>
                                        <CalendarDaysIcon className="h-5 w-5" /> Calendar
                                    </Link>
                                </li>
                                <li>
                                    <Link href={"#"} className={url == "/calender" ? "font-semibold bg-base-300 text-[#5d17eb] border-l-4 [border-left-color:#5d17eb]" : ''}>
                                        <CalendarDaysIcon className="h-5 w-5" /> Calendar
                                    </Link>
                                </li>
                                <li>
                                    <Link href={"#"} className={url == "/calender" ? "font-semibold bg-base-300 text-[#5d17eb] border-l-4 [border-left-color:#5d17eb]" : ''}>
                                        <CalendarDaysIcon className="h-5 w-5" /> Calendar
                                    </Link>
                                </li>
                                <li>
                                    <Link href={"#"} className={url == "/calender" ? "font-semibold bg-base-300 text-[#5d17eb] border-l-4 [border-left-color:#5d17eb]" : ''}>
                                        <CalendarDaysIcon className="h-5 w-5" /> Calendar
                                    </Link>
                                </li>
                                <li>
                                    <Link href={"#"} className={url == "/calender" ? "font-semibold bg-base-300 text-[#5d17eb] border-l-4 [border-left-color:#5d17eb]" : ''}>
                                        <CalendarDaysIcon className="h-5 w-5" /> Calendar
                                    </Link>
                                </li>
                                <li>
                                    <Link href={"#"} className={url == "/calender" ? "font-semibold bg-base-300 text-[#5d17eb] border-l-4 [border-left-color:#5d17eb]" : ''}>
                                        <CalendarDaysIcon className="h-5 w-5" /> Calendar
                                    </Link>
                                </li>
                                <li>
                                    <Link href={"#"} className={url == "/calender" ? "font-semibold bg-base-300 text-[#5d17eb] border-l-4 [border-left-color:#5d17eb]" : ''}>
                                        <CalendarDaysIcon className="h-5 w-5" /> Calendar
                                    </Link>
                                </li>
                                <li>
                                    <Link href={"#"} className={url == "/calender" ? "font-semibold bg-base-300 text-[#5d17eb] border-l-4 [border-left-color:#5d17eb]" : ''}>
                                        <CalendarDaysIcon className="h-5 w-5" /> Calendar
                                    </Link>
                                </li>
                                <li>
                                    <Link href={"#"} className={url == "/calender" ? "font-semibold bg-base-300 text-[#5d17eb] border-l-4 [border-left-color:#5d17eb]" : ''}>
                                        <CalendarDaysIcon className="h-5 w-5" /> Calendar
                                    </Link>
                                </li>
                                <li>
                                    <Link href={"#"} className={url == "/calender" ? "font-semibold bg-base-300 text-[#5d17eb] border-l-4 [border-left-color:#5d17eb]" : ''}>
                                        <CalendarDaysIcon className="h-5 w-5" /> Calendar
                                    </Link>
                                </li>
                                <li>
                                    <Link href={"#"} className={url == "/calender" ? "font-semibold bg-base-300 text-[#5d17eb] border-l-4 [border-left-color:#5d17eb]" : ''}>
                                        <CalendarDaysIcon className="h-5 w-5" /> Calendar
                                    </Link>
                                </li>
                                <li>
                                    <Link href={"#"} className={url == "/calender" ? "font-semibold bg-base-300 text-[#5d17eb] border-l-4 [border-left-color:#5d17eb]" : ''}>
                                        <CalendarDaysIcon className="h-5 w-5" /> Calendar
                                    </Link>
                                </li>
                                <li>
                                    <Link href={"#"} className={url == "/calender" ? "font-semibold bg-base-300 text-[#5d17eb] border-l-4 [border-left-color:#5d17eb]" : ''}>
                                        <CalendarDaysIcon className="h-5 w-5" /> Calendar
                                    </Link>
                                </li>
                                <li>
                                    <Link href={"#"} className={url == "/calender" ? "font-semibold bg-base-300 text-[#5d17eb] border-l-4 [border-left-color:#5d17eb]" : ''}>
                                        <CalendarDaysIcon className="h-5 w-5" /> Calendar
                                    </Link>
                                </li>

                                {/* Pages */}
                                <li>
                                    <div className="flex flex-col cursor-pointer" onClick={() => toggleMenu("pages")}>
                                        <div className="flex items-center w-full">
                                            <DocumentDuplicateIcon className="h-5 w-5" />
                                            <span className="ml-2">Pages</span>
                                            <ChevronDownIcon className={`ml-auto w-5 h-5 transition-transform duration-300 ${activeMenu === "pages" ? "rotate-180" : ""}`} />
                                        </div>

                                        {activeMenu === "pages" && (
                                            <div className='w-full'>
                                                <ul className="menu menu-compact">
                                                <li>
                                                    <Link href={route("sample")} className={`relative flex items-center gap-2 p-2 rounded-md ${url === "/sample" ? "font-semibold bg-base-300 text-[#5d17eb] border-l-4 [border-left-color:#5d17eb]" : "font-normal"}`} >
                                                        <DocumentIcon className="h-5 w-5" />Sample Page
                                                    </Link>
                                                </li>
                                            </ul>
                                        </div>
                                        )}
                                    </div>
                                </li>

                                {/* Settings */}
                                <li>
                                    <div className="flex flex-col cursor-pointer" onClick={() => toggleMenu("settings")}>
                                        <div className="flex items-center w-full">
                                            <Cog6ToothIcon className="h-5 w-5" />
                                            <span className="ml-2">Settings</span>
                                            <ChevronDownIcon className={`ml-auto w-5 h-5 transition-transform duration-300 ${activeMenu === "settings" ? "rotate-180" : ""}`} />
                                        </div>

                                        {activeMenu === "settings" && (
                                            <div className='w-full'>
                                                <ul className="menu menu-compact">
                                                <li>
                                                    <Link href={route("settings.profile")} className={`relative flex items-center gap-2 p-2 rounded-md ${url === "/settings/profile" ? "font-semibold bg-base-300 text-[#5d17eb] border-l-4 [border-left-color:#5d17eb]" : "font-normal"}`} >
                                                        <DocumentIcon className="h-5 w-5" />Profile Setting
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href={route("logout")} method="post" as="button" className="flex items-center gap-2 p-2">
                                                        <DocumentIcon className="h-5 w-5" />
                                                        Logout
                                                    </Link>
                                                </li>
                                            </ul>
                                        </div>
                                        )}
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

            </div>

            {/* Right Drawer */}
            <div className={
                "fixed overflow-hidden z-20 bg-gray-900 bg-opacity-25 inset-0 transform ease-in-out " +
                (notification ? "transition-opacity opacity-100 duration-500 translate-x-0" : "transition-all delay-500 opacity-0 translate-x-full")
            }>
                <section className={
                    "w-80 md:w-80 right-0 absolute bg-base-100 h-full shadow-xl transition-all transform " +
                    (notification ? "translate-x-0" : "translate-x-full")
                }>
                    <div className="relative pb-5 flex flex-col h-full">
                        {/* Drawer Header */}
                        <div className="navbar flex pl-4 pr-4 shadow-md">
                            <button className="btn btn-circle btn-outline btn-sm" onClick={() => setNotification(false)}>
                                <XMarkIcon className="h-5 w-5" />
                            </button>
                            <span className="ml-2 font-bold text-xl">Notification</span>
                        </div>
                        {/* Drawer Body */}
                        <div className="overflow-y-scroll pl-4 pr-4">
                            <div className="flex flex-col w-full">
                                <ul>
                                    {notificationData.map((data, index) => (
                                        <>
                                            <li key={index}><a href='#'>{data}</a></li>
                                            <li key={index}><a href='#'>{data}</a></li>
                                            <li key={index}><a href='#'>{data}</a></li>
                                            <li key={index}><a href='#'>{data}</a></li>
                                            <li key={index}><a href='#'>{data}</a></li>
                                            <li key={index}><a href='#'>{data}</a></li>
                                            <li key={index}><a href='#'>{data}</a></li>
                                            <li key={index}><a href='#'>{data}</a></li>
                                            <li key={index}><a href='#'>{data}</a></li>
                                        </>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="w-screen h-full cursor-pointer" onClick={closeRight}></section>
            </div>

        </>
    );
}
