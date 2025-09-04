import { Outlet } from "react-router";
import { Navbar } from "~/components/Navbar";

export default function AuthLayout() {
  return (
    <>
      <div className='sticky top-0 z-50 mx-auto flex max-w-screen-2xl flex-col shadow-md'>
        <Navbar />
      </div>
      <div className='bg-gray-50'>
        <Outlet />
      </div>
    </>
  );
}
