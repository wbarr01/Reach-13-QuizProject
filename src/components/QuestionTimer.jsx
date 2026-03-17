import { useState, useEffect } from "react";

export default function QuestionTimer({ timeout, onTimeout, mode }) {
    const [remainingTime, setRemainingTime] = useState(timeout);

    useEffect(() => {
        const timer = setTimeout(onTimeout, timeout);
        return () => { clearTimeout(timer) };
    }, [timeout, onTimeout]);


    useEffect(() => {
        const interval = setInterval(() => {
            setRemainingTime(prevRemTime => prevRemTime - 100);
        }, 100);
        return () => { clearInterval(interval) };//cleanup function
    }, []);



    return (
        <progress id="question-time" max={timeout} value={remainingTime} className={mode} />
    );
}