
import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';


export default function Sample() {
    const [trans, setTrans] = useState([
        { name: "Alex", avatar: "https://reqres.in/img/faces/1-image.jpg", email: "alex@dashwind.com", location: "Paris", amount: 100, date: "3242342" },
        { name: "Ereena", avatar: "https://reqres.in/img/faces/2-image.jpg", email: "ereena@dashwind.com", location: "London", amount: 190, date: "23/45/2025" },
        { name: "John", avatar: "https://reqres.in/img/faces/3-image.jpg", email: "jhon@dashwind.com", location: "Canada", amount: 112, date: "23/45/2025" },
        { name: "Matrix", avatar: "https://reqres.in/img/faces/4-image.jpg", email: "matrix@dashwind.com", location: "Peru", amount: 111, date: "23/45/2025" },
        { name: "Virat", avatar: "https://reqres.in/img/faces/5-image.jpg", email: "virat@dashwind.com", location: "London", amount: 190, date: "21/32/2024" },
        { name: "Miya", avatar: "https://reqres.in/img/faces/6-image.jpg", email: "miya@dashwind.com", location: "Paris", amount: 230, date: "21/32/2024" },
        { name: "Virat", avatar: "https://reqres.in/img/faces/3-image.jpg", email: "virat@dashwind.com", location: "Canada", amount: 331, date: "21/32/2024" },
        { name: "Matrix", avatar: "https://reqres.in/img/faces/1-image.jpg", email: "matrix@dashwind.com", location: "London", amount: 581, date: "21/32/2024" },
        { name: "Ereena", avatar: "https://reqres.in/img/faces/3-image.jpg", email: "ereena@dashwind.com", location: "Tokyo", amount: 151, date: "21/32/2024" },
        { name: "John", avatar: "https://reqres.in/img/faces/2-image.jpg", email: "jhon@dashwind.com", location: "Paris", amount: 91, date: "21/32/2024" },
        { name: "Virat", avatar: "https://reqres.in/img/faces/3-image.jpg", email: "virat@dashwind.com", location: "Canada", amount: 161, date: "01/12/2023" },
        { name: "Matrix", avatar: "https://reqres.in/img/faces/4-image.jpg", email: "matrix@dashwind.com", location: "US", amount: 121, date: "01/12/2023" },
        { name: "Ereena", avatar: "https://reqres.in/img/faces/6-image.jpg", email: "jhon@dashwind.com", location: "Tokyo", amount: 713, date: "01/12/2023" },
        { name: "John", avatar: "https://reqres.in/img/faces/2-image.jpg", email: "ereena@dashwind.com", location: "London", amount: 217, date: "01/12/2023" },
        { name: "Virat", avatar: "https://reqres.in/img/faces/3-image.jpg", email: "virat@dashwind.com", location: "Paris", amount: 117, date: "01/12/2023" },
        { name: "Miya", avatar: "https://reqres.in/img/faces/7-image.jpg", email: "jhon@dashwind.com", location: "Canada", amount: 612, date: "01/12/2023" },
        { name: "Matrix", avatar: "https://reqres.in/img/faces/3-image.jpg", email: "matrix@dashwind.com", location: "London", amount: 631, date: "01/12/2023" },
        { name: "Virat", avatar: "https://reqres.in/img/faces/2-image.jpg", email: "ereena@dashwind.com", location: "Tokyo", amount: 151, date: "01/12/2023" },
        { name: "Ereena", avatar: "https://reqres.in/img/faces/3-image.jpg", email: "virat@dashwind.com", location: "Paris", amount: 617, date: "01/12/2023" }
    ]);
    return (
        <AuthenticatedLayout
            header={<span>Sample Page</span>}
            breadCrumb={
                <>
                    <li> / Pages</li>
                    <li> / Sample page</li>
                </>
            }
        >
            <Head title="Sample page" />

            <div className="card w-full p-6 bg-base-100 shadow-xl mt-4 mb-7">
                <div className='font-semibold '>
                    <div className="inline-block ">Sample</div>
                    <div className="inline-block float-right">Filter</div>
                    <div className="divider mt-1"></div>
                </div>
                {/** Card Body */}
                <div className='h-full w-full pb-6 bg-base-100'>
                    <div className="overflow-x-auto w-full">
                        <table className="table w-full border">
                            <thead className='font-semibold bg-base-200'>
                                <tr>
                                    <th className="border">Name</th>
                                    <th className="border">Email Id</th>
                                    <th className="border">Location</th>
                                    <th className="border">Amount</th>
                                    <th className="border">Transaction Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    trans?.map((l, k) => (
                                        <tr key={k}>
                                            <td className="border">
                                                <div className="flex items-center space-x-3">
                                                    {/* <div className="avatar">
                                                        <div className="mask mask-circle w-12 h-12">
                                                            <img src={l.avatar} alt="Avatar" />
                                                        </div>
                                                    </div> */}
                                                    <div>
                                                        <div className="font-bold">{l.name}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="border">{l.email}</td>
                                            <td className="border">{l.location}</td>
                                            <td className="border">${l.amount}</td>
                                            <td className="border">{(l.date)}</td>
                                        </tr>
                                    ))
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}