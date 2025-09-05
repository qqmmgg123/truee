
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-gray-900">
      <header className="w-full py-8 flex flex-col items-center">
        <h1 className="text-4xl font-bold mb-6 text-gray-900 dark:text-white">生命观</h1>
        <nav>
          <ul className="flex gap-8 text-lg font-medium">
            <li>
              <a className="hover:underline text-gray-700 dark:text-gray-200" href="#">理论</a>
            </li>
            <li>
              <a className="hover:underline text-gray-700 dark:text-gray-200" href="#">作品</a>
            </li>
            <li>
              <a className="hover:underline text-gray-700 dark:text-gray-200" href="#">分享</a>
            </li>
          </ul>
        </nav>
      </header>
      <main className="flex-1 w-full flex flex-col items-center justify-center">
        <section className="mt-12 text-2xl text-gray-800 dark:text-gray-100 font-semibold">理论</section>
        <section className="mt-12 text-2xl text-gray-800 dark:text-gray-100 font-semibold">作品</section>
        <section className="mt-12 text-2xl text-gray-800 dark:text-gray-100 font-semibold">分享</section>
      </main>
    </div>
  );
}
