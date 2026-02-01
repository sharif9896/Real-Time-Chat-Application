import { Suspense } from "react";
import Verifypagedad from "../components/Verifypagedad";
import Loading from "../components/Loading";

export const VerifyPage = () => {
  
    

    return (
        <>
            <Suspense fallback={<Loading/>}>
            <Verifypagedad />
            </Suspense>
        </>
    );
};