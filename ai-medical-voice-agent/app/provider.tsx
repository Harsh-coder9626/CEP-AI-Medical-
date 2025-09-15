'use client'
import React, { JSX, use, useEffect, useState } from 'react'
import axios from 'axios'
import { useUser } from '@clerk/nextjs';
import { UserDetailContext } from '@/context/UserDetailContext';

export type UserDetail ={
    name: string;
    email: string;
    credits: number;
}
function Provider({
  children,
}: Readonly<{ children: React.ReactNode; }>): JSX.Element {

  const user = useUser();
  const [userDetail, setUserDetail] = useState<any>();

   useEffect(() => {
    if (user) {
      CreateNewUsers();
    }
  }, [user]);



    const CreateNewUser =() => {

    }

    const CreateNewUsers = async () => {
        const userData = {
            name: user.user?.fullName || '',
            email: user.user?.primaryEmailAddress?.emailAddress || '',
        };
        const result = await axios.post(`${process.env.NEXT_PUBLIC_BASE_URL}/api/users`, userData);

        console.log(result.data);
        // setUserDetail(result.data);
    }
  return (
    <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
    <div>{children}</div>
    </UserDetailContext.Provider>

  )
}

export default Provider

function CreateNewUsers() {
    throw new Error('Function not implemented.');
}
