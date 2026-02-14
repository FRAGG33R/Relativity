import Image from "next/image";
import dynamic from 'next/dynamic'
import Experience from './components/scene/experience'


export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center font-sans">
		<Experience />
    </div>
  );
}
