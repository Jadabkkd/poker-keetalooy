import { Dispatch, RefObject, SetStateAction, useEffect } from "react";

export interface UseListenClickOutsideProp {
    contentRef: RefObject<any>;
    toggler:
        | Dispatch<SetStateAction<boolean>>
        | ((data?: any) => void)
        | (() => void);
    togglerNoParam?: boolean;
}

export const useListenClickOutside = ({
    contentRef,
    toggler,
    togglerNoParam,
}: UseListenClickOutsideProp) => {
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (
                contentRef.current &&
                !contentRef.current.contains(e.target as Node)
            ) {
                if (togglerNoParam) {
                    (toggler as () => void)();
                } else {
                    (toggler as (data: boolean) => void)(false);
                }
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, [contentRef, toggler, togglerNoParam]);
};
