import { useState, useEffect } from "react";

export default function Message() {
    const [message, setMessage] = useState("");

    useEffect(() => {
        if (message) console.log("Message changed to: ", message);
    }, [message]);

    return (
        <div>
            <h1>{message || "No message set!"}</h1>
            <button onClick={() => setMessage("Hello World")}>Change Message</button>
        </div>
    );
}