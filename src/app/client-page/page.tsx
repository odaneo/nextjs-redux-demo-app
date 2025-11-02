"use client";
import Link from "next/link";
import { useAppSelector, useAppDispatch } from "../hooks";
import { increment } from "../store";

export default function ClientPage() {
  const value = useAppSelector((s) => s.counter.value);
  const dispatch = useAppDispatch();

  return (
    <main>
      <h1>Client Page（使用 Redux）</h1>
      <p>counter: {value}</p>
      <button onClick={() => dispatch(increment())}>increment</button>
      <br></br>
      <Link href={"/server-page"}>server-page</Link>
    </main>
  );
}
