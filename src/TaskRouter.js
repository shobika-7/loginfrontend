import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Test } from "./Test";
import { Task } from "./Task";

export const  TaskRouter= () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Test />} />
                <Route path="/task" element={<Task />} />
            </Routes>
        </BrowserRouter>
    );
};