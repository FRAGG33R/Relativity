"use client";

import dynamic from "next/dynamic";
import Loader from "../loader/loader";

const Experience = dynamic(() => import("./experience"), { ssr: false });

export default function Scene() {
	
  return (
  <>
	<Experience />
	<Loader onFinished={() => {}} />
  </>
  );
}