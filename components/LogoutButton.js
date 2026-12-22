'use client';import {useRouter} from 'next/navigation';
export default function LogoutButton(){const router=useRouter();
  return <button onClick={async()=>{await fetch('/api/login',{method:'DELETE'});router.refresh()}}>Logout</button>;}
