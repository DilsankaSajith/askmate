'use client';

import Link from 'next/link';
import { Button, buttonVariants } from './ui/button';
import Image from 'next/image';
import { DropdownMenu } from './ui/dropdown-menu';
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@radix-ui/react-dropdown-menu';
import { ArrowRight } from 'lucide-react';
import { FaGoogle } from 'react-icons/fa';
import { useState, useEffect } from 'react';
import { signIn, signOut, useSession, getProviders } from 'next-auth/react';

const Navbar = () => {
  const { data: session } = useSession();
  const [providers, setProviders] = useState(null);

  useEffect(() => {
    const setupProviders = async () => {
      const response = await getProviders();
      setProviders(response);
    };
    setupProviders();
  }, []);

  return (
    <nav className="flex items-center justify-between w-full max-w-full mx-auto mb-6 p-3 border-b">
      <Link href="/" className="font-semibold" prefetch>
        ask<span className="text-indigo-600">mate</span>
      </Link>

      {/* Desktop navigation */}
      <div className="hidden sm:flex items-center gap-4">
        {session?.user ? (
          <>
            <Link
              href="/profile"
              className={buttonVariants({
                size: 'sm',
                variant: 'ghost',
                className: 'flex items-center',
              })}
              prefetch
            >
              My profile
            </Link>
            <Button
              variant="ghost"
              size="sm"
              className="cursor-pointer"
              onClick={signOut}
            >
              Sign out
            </Button>
            <Link
              href="/ask-question"
              className={buttonVariants({
                size: 'sm',
                className: 'flex items-center',
              })}
            >
              Ask Question <ArrowRight className="ml-1.5 h-5 w-5" />
            </Link>

            <Image
              src={session?.user.image}
              width={37}
              height={37}
              className="rounded-full"
              alt="user image"
            />
          </>
        ) : (
          <>
            {providers &&
              Object.values(providers).map((provider) => (
                <Button
                  key={provider.name}
                  size="sm"
                  className="cursor-pointer"
                  onClick={() => {
                    signIn(provider.id);
                  }}
                >
                  <FaGoogle className="text-white mr-2" />
                  Sign In
                </Button>
              ))}
          </>
        )}
      </div>

      {/* Mobile navigation */}
      <div className="flex sm:hidden">
        {session?.user ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Image
                src={session?.user.image}
                width={37}
                height={37}
                className="rounded-full"
                alt="user image"
              />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-48 p-3 shadow-sm rounded-sm flex flex-col gap-2">
              <DropdownMenuItem className="outline-0">
                <Link
                  href="/profile"
                  className={buttonVariants({
                    size: 'sm',
                    variant: 'ghost',
                    className: 'flex items-center',
                  })}
                >
                  My profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem className="outline-0">
                <Button
                  variant="ghost"
                  size="sm"
                  className="cursor-pointer"
                  onClick={signOut}
                >
                  Sign out
                </Button>
              </DropdownMenuItem>
              <DropdownMenuItem className="outline-0">
                <Link
                  href="/ask-question"
                  className={buttonVariants({
                    size: 'sm',
                    className: 'flex items-center gap-1',
                  })}
                >
                  Ask Question
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <>
            {providers &&
              Object.values(providers).map((provider) => (
                <Button
                  key={provider.name}
                  size="sm"
                  className="cursor-pointer"
                  onClick={() => {
                    signIn(provider.id);
                  }}
                >
                  <FaGoogle className="text-white mr-2" />
                  Sign In
                </Button>
              ))}
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
