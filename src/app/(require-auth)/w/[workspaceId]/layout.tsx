import { FlickeringGrid } from '@/components/ui/flickering-grid'

export default function layout() {
    
    return (
        <div className='h-svh w-svw relative'>
            <div className='absolute h-svh w-svw'>
                <div className='h-svh w-svw z-20 absolute flex flex-col'>
                    <div className='w-full p-5 bg-linear-to-b from-sidebar via-transparent'>
                        <div className='flex items-center justify-start gap-2 text-xl font-medium'>
                            <img src="/logo.svg" className='h-10' />
                            Dream Server
                        </div>
                    </div>
                    <div className='w-full flex-1 rounded-2xl p-5 overflow-auto'>

                    </div>
                </div>
                <div className='h-full w-full overflow-hidden relative opacity-60'>
                    <div className='absolute h-full w-full bg-linear-to-b from-background via-background to-background/70' />
                    <FlickeringGrid
                        squareSize={5}
                        gridGap={6}
                        color="#ffffff"
                        maxOpacity={0.4}
                        flickerChance={0.2}
                    />
                </div>
            </div>
            <div className='fixed bottom-0 blur w-full scale-105 z-10'>
                <div className='fixed blur-2xl bottom-8 h-7 w-full mx-auto bg-orange-500 left-0 right-0' />
                <div className='fixed blur-lg bottom-3 h-5 w-full mx-auto bg-orange-300 left-0 right-0' />
                <div className='fixed blur w-full bottom-0 h-2 mx-auto bg-white left-0 right-0' />
            </div>
        </div>
    )
}
