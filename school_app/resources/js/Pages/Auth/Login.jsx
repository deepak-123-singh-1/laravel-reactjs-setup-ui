// import Checkbox from '@/Components/Checkbox';
// import InputError from '@/Components/InputError';
// import InputLabel from '@/Components/InputLabel';
// import PrimaryButton from '@/Components/PrimaryButton';
// import TextInput from '@/Components/TextInput';
// import GuestLayout from '@/Layouts/GuestLayout';
// import { Head, Link, useForm } from '@inertiajs/react';

// export default function Login({ status, canResetPassword }) {
//     const { data, setData, post, processing, errors, reset } = useForm({
//         email: '',
//         password: '',
//         remember: false,
//     });

//     const submit = (e) => {
//         e.preventDefault();

//         post(route('login'), {
//             onFinish: () => reset('password'),
//         });
//     };

//     return (
//         <GuestLayout>
//             <Head title="Log in" />

//             {status && (
//                 <div className="mb-4 text-sm font-medium text-green-600">
//                     {status}
//                 </div>
//             )}

//             <form onSubmit={submit}>
//                 <div>
//                     <InputLabel htmlFor="email" value="Email" />

//                     <TextInput
//                         id="email"
//                         type="email"
//                         name="email"
//                         value={data.email}
//                         className="mt-1 block w-full"
//                         autoComplete="username"
//                         isFocused={true}
//                         onChange={(e) => setData('email', e.target.value)}
//                     />

//                     <InputError message={errors.email} className="mt-2" />
//                 </div>

//                 <div className="mt-4">
//                     <InputLabel htmlFor="password" value="Password" />

//                     <TextInput
//                         id="password"
//                         type="password"
//                         name="password"
//                         value={data.password}
//                         className="mt-1 block w-full"
//                         autoComplete="current-password"
//                         onChange={(e) => setData('password', e.target.value)}
//                     />

//                     <InputError message={errors.password} className="mt-2" />
//                 </div>

//                 <div className="mt-4 block">
//                     <label className="flex items-center">
//                         <Checkbox
//                             name="remember"
//                             checked={data.remember}
//                             onChange={(e) =>
//                                 setData('remember', e.target.checked)
//                             }
//                         />
//                         <span className="ms-2 text-sm text-gray-600">
//                             Remember me
//                         </span>
//                     </label>
//                 </div>

//                 <div className="mt-4 flex items-center justify-end">
//                     {canResetPassword && (
//                         <Link
//                             href={route('password.request')}
//                             className="rounded-md text-sm text-gray-600 underline hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
//                         >
//                             Forgot your password?
//                         </Link>
//                     )}

//                     <PrimaryButton className="ms-4" disabled={processing}>
//                         Log in
//                     </PrimaryButton>
//                 </div>
//             </form>
//         </GuestLayout>
//     );
// }

















import { useState } from 'react';
import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import InputText from '@/Components/InputText____not____use';
import TextInput from '@/Components/TextInput';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';

export default function Login({ status, canResetPassword }) {
    const [showPassword, setShowPassword] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const [loading, setLoading] = useState(false);

    const [errorMessage, setErrorMessage] = useState("")
    const submit = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Log in" />

            {/* <div className='py-24 px-10'> */}
            <div className="flex items-center justify-center min-h-screen px-10">
                <div className="w-full max-w-md">
                    <h2 className='text-2xl font-semibold mb-2 text-center'>Login</h2>
                    <form onSubmit={submit}>
                        <div className="mb-4">
                            <InputLabel htmlFor="email" value="Email" requiredStar={true} />
                            <TextInput
                                id="email"
                                type="email"
                                name="email"
                                value={data.email}
                                className="mt-1 block w-full"
                                autoComplete="username"
                                isFocused={true}
                                onChange={(e) => setData('email', e.target.value)}
                            />
                            <InputError message={errors.email} className="mt-2" />
                        </div>
                        <div className="mb-4 relative">
                            <InputLabel htmlFor="password" value="Password" requiredStar={true} />
                            <TextInput
                                id="password"
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={data.password}
                                className="mt-1 block w-full pr-10"
                                autoComplete="current-password"
                                onChange={(e) => setData("password", e.target.value)}
                            />
                            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-9 text-gray-500 hover:text-gray-700" >
                                {showPassword ? (
                                    <EyeSlashIcon className="h-5 w-5" />
                                ) : (
                                    <EyeIcon className="h-5 w-5" />
                                )}
                            </button>
                            <InputError message={errors.password} className="mt-2" />
                        </div>
                        <div className="flex justify-between mt-4">
                            <label className="flex">
                                <Checkbox name="remember" checked={data.remember} onChange={(e) => setData('remember', e.target.checked)} />
                                <span className="ms-2 text-sm text-gray-600">Remember me</span>
                            </label>
                            <div className="flex">
                                <Link href={route('password.request')}><span className="text-sm inline-block text-primary hover:text-success hover:underline hover:cursor-pointer transition duration-200">Forgot password ?</span></Link>
                            </div>
                        </div>
                        <button type="submit" className={"btn w-full btn-primary mt-3" + (loading ? " loading" : "")}>Login</button>
                        <div className='text-center mt-3'>Don't have an account yet ?
                            <Link href={route("register")}><span className="text-sm inline-block text-primary hover:text-success hover:underline hover:cursor-pointer transition duration-200 ml-1">Register</span></Link>
                        </div>
                    </form>
                </div>
            </div>

        </GuestLayout>
    );
}


























// import { useState } from "react";
// import { Head, Link, useForm } from '@inertiajs/react';
// import InputError from '@/Components/InputError';
// // import PrimaryButton from '@/Components/PrimaryButton';
// // import { Eye, EyeOff } from "lucide-react";

// export default function Login({ status, canResetPassword }) {
//   const [showPassword, setShowPassword] = useState(false);

//   const togglePassword = () => {
//     setShowPassword(!showPassword);
//   };

//       const { data, setData, post, processing, errors, reset } = useForm({
//         email: '',
//         password: '',
//         remember: false,
//     });

//         const submit = (e) => {
//         e.preventDefault();

//         post(route('login'), {
//             onFinish: () => reset('password'),
//         });
//     };


//   return (
//     <div className="flex h-screen w-full">
//         <Head title="Log in" />
//             {status && (
//                 <div className="mb-4 text-sm font-medium text-green-600">
//                     {status}
//                 </div>
//             )}
//       {/* Left side with image and text */}
//       <div className="w-1/2 hidden lg:flex relative bg-cover bg-center" style={{ backgroundImage: 'url("assets/web/signin-image1.jpg")' }}>
//         <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
//           <div className="text-center text-white px-8">
//             <h1 className="text-4xl font-bold mb-4">Welcome Back!</h1>
//             <p className="text-lg">Login to continue accessing your dashboard.</p>
//           </div>
//         </div>
//       </div>

//       {/* Right side with login form */}
//       <div className="w-full lg:w-1/2 flex items-center justify-center px-8">
//         <div className="max-w-md w-full">
//           <h2 className="text-3xl font-semibold mb-6 text-center">Login</h2>
//           <form className="space-y-5" onSubmit={submit}>
//             <div>
//               <label className="block text-sm font-medium mb-1">Email</label>
//               <input
//                   id="email"
//                   type="email"
//                   name="email"
//                   value={data.email}
//                   autoComplete="username"
//                   isFocused={true}
//                   onChange={(e) => setData('email', e.target.value)}
//                   className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   placeholder="you@example.com"
//               />
//               <InputError message={errors.email} className="mt-2" />
//             </div>

//             <div className="relative">
//               <label className="block text-sm font-medium mb-1">Password</label>
//               <input
//                   id="password"
//                   name="password"
//                   type={showPassword ? "text" : "password"}
//                   value={data.password}
//                   className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 pr-10"
//                   placeholder="••••••••"
//                   autoComplete="current-password"
//                   onChange={(e) => setData('password', e.target.value)}
//               />
//               <button
//                 type="button"
//                 onClick={togglePassword}
//                 className="absolute right-3 top-9 text-gray-500 hover:text-gray-700"
//               >
//                 {showPassword ? '👁️' : '🙈'}
//               </button>
//                 <InputError message={errors.password} className="mt-2" />
//                 {/* <button type="button" onClick={togglePassword} className="absolute right-3 top-1/2 -translate-y-1/2">
//                     {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//                 </button> */}
//             </div>

//             <div className="flex justify-between items-center text-sm">
//               <label className="flex items-center gap-2">
//                 <input type="checkbox" className="form-checkbox text-blue-600" />Remember me</label>
//               <a href="/forgot-password" className="text-blue-600 hover:underline">Forgot password?</a>
//             </div>

//             <button
//               type="submit"
//               className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
//               disabled={processing}
//             >Sign In</button>

//             <p className="text-center text-sm text-gray-600">
//               Don’t have an account?
//               <a href="/signup" className="text-blue-600 hover:underline ml-1">Sign up</a>
//             </p>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }
