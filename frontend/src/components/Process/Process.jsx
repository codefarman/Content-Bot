
const Process = () => {
    return (
        <div className=' text-white pt-5 mt-10'>
            <main className='max-w-4xl mx-auto px-6 py-16'>
                <div className='text-center'>
                    <span className='inline-block bg-white text-black text-xs font-semibold rounded-full px-4 py-1 mb-4 select-none'>
                        Process
                    </span>
                    <h1 className='text-white text-3xl sm:text-4xl font-extrabold mb-3'>
                        How It Works
                    </h1>
                    <p className='max-w-xl mx-auto text-center text-sm sm:text-base text-gray-300 leading-relaxed'>
                        Our  <span className='text-white'>streamLined</span> workflow makes content creation faster, easier, and more effective than ever before.
                    </p>
                </div>

                <section className='mt-16 relative'>
                    {/* <div className='absolute left-10 top-14 bottom-0 w-[2px] bg-white hidden sm:block'></div> */}
                    <div className="absolute left-7 top-[3.5rem] bottom-[3.5rem] w-[2px] bg-white hidden sm:block"></div>

                    <article className='flex items-start space-x-6 sm:space-x-10 mb-16 relative z-10'>
                        <div className='flex flex-col items-center'>
                            <div className='bg-white border border-white rounded-full w-14 h-14 flex items-center justify-center'>
                                <i className='fas fa-pen text-black text-lg'></i>
                            </div>
                        </div>
                        <div className='max-w-xl'>
                            <h3 className='text-white font-bold text-base mb-1'>
                                Input
                            </h3>
                            <p className='text-gray-300 text-sm leading-relaxed'>
                                Start by entering your topic, target audience, and brand voice. <br />
                                The more context you provide, the better your results.
                            </p>
                        </div>
                    </article>

                    <article class="flex items-start space-x-6 sm:space-x-10 mb-16 relative z-10">
                        <div class="flex flex-col items-center">
                            <div class="bg-white border border-white rounded-full w-14 h-14 flex items-center justify-center">
                                <i class="fas fa-magic text-black text-lg"></i>
                            </div>
                        </div>
                        <div class="max-w-xl">
                            <h3 class="text-white font-bold text-base mb-1">Generate</h3>
                            <p class="text-gray-300 text-sm leading-relaxed">
                                Our AI engine creates multiple variations of captions, hashtags,<br />
                                and visuals based on your input and optimization goals.
                            </p>
                        </div>
                    </article>

                    <article className='flex items-start space-x-6 sm:space-x-10 mb-16 relative z-10'>
                        <div className='flex flex-col items-center'>
                            <div className='bg-white border border-white rounded-full w-14 h-14 flex items-center justify-center'>
                                <i className='fas fa-eye text-black text-lg'></i>
                            </div>
                        </div>
                        <div className='max-w-xl'>
                            <h3 className='text-white font-bold text-base mb-1'>
                                Preview
                            </h3>
                            <p className='text-gray-300 text-sm leading-relaxed'>
                                Review and select the options to finalize your content. <br />
                                Make edits or regenerate as needed.
                            </p>
                        </div>
                    </article>

                    <article className='flex items-start space-x-6 sm:space-x-10 relative z-10'>
                        <div className='flex flex-col items-center'>
                            <div className='bg-white border border-white rounded-full w-14 h-14 flex  items-center justify-center'>
                                <i className='fas fa-share-alt text-black text-lg'></i>
                            </div>
                        </div>
                        <div className='max-w-xl'>
                            <h3 className='text-white font-bold text-base mb-1'>
                                Share
                            </h3>
                            <p className='text-gray-300  text-sm leading-relaxed'>
                                Schedule or Immediately publish your content to multiplle social media platforms with a single click
                            </p>

                        </div>
                    </article>
                </section>
            </main>
        </div>
    )
}

export default Process