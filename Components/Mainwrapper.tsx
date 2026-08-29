import { ReactNode } from "react";

export const MainWrapper = ({ children }: { children: ReactNode }) => {
    return (
        <div className="w-full h-screen overflow-y-auto scrollbar-thin px-8">
            <div className="mx-auto max-w-341.5 w-full min-h-full flex flex-col gap-8 pb-8">
                {children}
            </div>
        </div>
    );
};