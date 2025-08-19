import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';

export default function Edit({ mustVerifyEmail, status }) {
    return (
        <AuthenticatedLayout
            header={<span>Profile page</span>}
            breadCrumb={
                <>
                    <li> / Setting</li>
                    <li> / Edit your login details</li>
                </>
            }
        >
            <Head title="Profile" />

            <div className="card w-full p-4 bg-base-100 shadow-xl mt-4 mb-7">
                <div className="inline-block font-semibold">Profile Information</div>
                <div className="divider mt-1"></div>
                
                <div className='h-full w-full pb-4 bg-base-100'>
                    <UpdateProfileInformationForm
                        mustVerifyEmail={mustVerifyEmail}
                        status={status}
                    />
                </div>
            </div>

            <div className="card w-full p-4 bg-base-100 shadow-xl mt-4 mb-7">
                <div className="inline-block font-semibold">Update Password</div>
                <div className="divider mt-1"></div>
                <p className="text-sm text-gray-600">
                    Ensure your account is using a long, random password to stay secure.
                </p>

                <div className='h-full w-full pb-4 bg-base-100'>
                    <UpdatePasswordForm />
                </div>
            </div>


            <div className="card w-full p-4 bg-base-100 shadow-xl mt-4 mb-7">
                <div className="inline-block font-semibold">Delete Account</div>
                {/* <div className="inline-block float-right">Filter</div> */}
                <div className="divider mt-1"></div>

                <div className='h-full w-full pb-4 bg-base-100'>
                    <DeleteUserForm />
                </div>
            </div>

        </AuthenticatedLayout>
    );
}
