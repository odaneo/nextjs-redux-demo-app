import Link from "next/link";
import ServerShell from "./ServerShell";

export default async function ServerPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos/1", {
    cache: "no-store",
    headers: { accept: "application/json" },
  });

  const data = await res.json();
  return (
    <ServerShell>
      <main>
        <h1>Server Page</h1>
        <p>title: {String(data.title)}</p>
        <p>这部分在服务端渲染并写入首屏 HTML（SEO 可见）。</p>
        <Link href={"/client-page"}>client-page</Link>
      </main>
    </ServerShell>
  );
}
