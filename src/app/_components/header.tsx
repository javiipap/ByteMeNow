'use client';

import { SessionJWT } from '@/types';
import { GlobalContext } from '@/utils/context';
import Image from 'next/image';
import Link from 'next/link';
import { useContext } from 'react';

export default function Header() {
  // const { session } = useContext(GlobalContext) as { session: SessionJWT };

  return (
    <div className="dark:bg-gray-900 dark:text-white transition-colors duration-300">
      <header className="bg-white dark:bg-gray-800 shadow-md p-4 flex justify-between items-center flex-wrap">
        <div className="flex items-center space-x-6">
          <Link
            href="/"
            className="text-gray-800 dark:text-white flex gap-1 items-center hover:text-gray-600 dark:hover:text-gray-100 transition"
          >
            <div className="h-[30px]">
              <Image
                className="h-full w-auto"
                src="/ByteMeNow.png"
                width={928}
                height={804}
                alt="ByteMeNow"
              />
            </div>
            <span className="text-xl font-bold tracking-tight">ByteMeNow</span>
          </Link>

          <nav className="hidden md:flex space-x-6 text-gray-600 dark:text-gray-300 font-medium">
            <Link
              href="/"
              className="flex items-center space-x-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
              <span>Inicio</span>
            </Link>
            <Link
              href="/pick"
              className="flex items-center space-x-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M11 3.5v5.5a1 1 0 01-1 1H5a1 1 0 01-1-1v-5.5a1 1 0 011-1h5a1 1 0 011 1zm8 0v5.5a1 1 0 01-1 1h-5a1 1 0 01-1-1v-5.5a1 1 0 011-1h5a1 1 0 011 1zM11 13.5v5.5a1 1 0 01-1 1H5a1 1 0 01-1-1v-5.5a1 1 0 011-1h5a1 1 0 011 1zm8 0v5.5a1 1 0 01-1 1h-5a1 1 0 01-1-1v-5.5a1 1 0 011-1h5a1 1 0 011 1z"
                />
              </svg>
              <span>Seleccionar</span>
            </Link>
            <Link
              href="/downloads"
              className="flex items-center space-x-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 12h14M12 5l7 7-7 7"
                />
              </svg>
              <span>Descargas</span>
            </Link>
            <Link
              href="/gallery"
              className="flex items-center space-x-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 12h14M12 5l7 7-7 7"
                />
              </svg>
              <span>Galería</span>
            </Link>
          </nav>
        </div>

        <div className="relative group flex items-center space-x-4">
          <div className="flex items-center space-x-2 cursor-pointer">
            <img
              src="https://via.placeholder.com/40"
              alt="Avatar del Usuario"
              className="w-10 h-10 rounded-full border-2 border-gray-200 dark:border-gray-700 object-cover"
            />
            <span className="font-semibold text-gray-800 dark:text-white hidden md:block">
              {/* {session.name.split(' ').slice(0, 2).join(' ')}{' '} */}
            </span>
          </div>

          <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-gray-700 rounded-md shadow-lg py-1 z-10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform scale-95 group-hover:scale-100 origin-top-right">
            <a
              href="#"
              className="block px-4 py-2 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600"
            >
              Mi Perfil
            </a>
            <a
              href="#"
              className="block px-4 py-2 mx-2 my-1 rounded-md bg-red-600 hover:bg-red-700 text-white font-bold text-center"
            >
              Cerrar Sesión
            </a>
          </div>
        </div>
      </header>
    </div>
  );
}
