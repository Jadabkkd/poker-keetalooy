"use client";

import { useEffect, useState } from "react";

export default function TestPage() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log("EFFECT START");

        const id = window.setInterval(() => {
            console.log("TICK");
            setCount((prev) => prev + 1);
        }, 1000);

        return () => {
            console.log("EFFECT CLEANUP");
            window.clearInterval(id);
        };
    }, []);

    return (
        <div>
            <h1>Counter: {count}</h1>
            <p>{new Date().toLocaleTimeString()}</p>
        </div>
    );
}