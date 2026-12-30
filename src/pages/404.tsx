import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';

export default function PageNotFound404() {
  return (
    <main className="flex items-center justify-center w-full min-h-screen bg-gray-100">
      <Head>
        <title>Page not found | Jorge García</title>
      </Head>
      <div className="flex flex-col items-center text-gray-700 lg:flex-row lg:space-x-16 lg:space-x-reverse">
        <div className="order-1 max-w-md px-2 text-sm md:text-base lg:px-0">
          <header className="mb-6">
            <p className="text-4xl font-bold leading-none text-gray-500 select-none lg:text-6xl">
              404
            </p>
            <h1 className="text-xl font-light leading-normal text-gray-700 lg:text-3xl md:text-3xl">
              Oops! Page not found!
            </h1>
          </header>

          <p className="max-w-sm mb-5 leading-5 md:leading-7">
            {
              "We are very sorry for inconvenience. It looks like you're trying to access a page that has been deleted or never even existed."
            }
          </p>
          <Link
            href="/"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full"
          >
            Back to home
          </Link>
        </div>
        <div className="max-w-lg">
          <Image
            width={100}
            height={100}
            alt="sad milk"
            className="rounded-full"
            src="/assets/images/sad-milk.gif"
          />
        </div>
      </div>
    </main>
  );
}
