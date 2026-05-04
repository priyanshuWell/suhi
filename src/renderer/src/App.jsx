import ScreenShell from "./components/pages/ScreenShell"
import bgImage from './assets/main_bg.png'

function App() {

  return (
    <ScreenShell currentStep={4} bgImage={bgImage}>
      <div className="flex flex-col items-center justify-center h-full text-black text-center p-10">
        <h1 className="text-6xl mb-5 text-shadow-[0_4px_10px_rgba(0,0,0,0.5)]">Welcome to Suhi</h1>
        <p className="text-2xl opacity-80">The future of kiosk experiences.</p>
        <button className="mt-10 bg-blue-500 text-white px-6 py-3 rounded-lg">Start</button>
      </div>
    </ScreenShell>
  )
}

export default App
