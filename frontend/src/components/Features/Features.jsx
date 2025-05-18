import React from 'react'
import cat from '../../assets/cat/cat.jpeg'

const Features = () => {
    return (
        <div>
            <section className='max-w-7xl mx-auto mt-10 px-6 py-12'>
                <div className='text-center mb-5 mt-10'>
                    <span className='inline-block  bg-white text-black text-xl font-semibold rounded-full px-4 py-1 mb-4'>
                        <span className='inline-block h-[10px] w-full  bg-white text-black text-xs font-semibold rounded-full px-4 py-1 mb-4 select-none'>Features</span>
                    </span>
                    <h2 className='text-3xl sm:text-4xl font-extrabold leading-tight mb-3'>
                        Create Content That Converts
                    </h2>
                    <p className='text-gray-300 max-w-xl mx-auto text-sm sm:text-base leading-relaxed'>
                        Our <span className='font-semibold'>AI</span>-powered tools help you generate high-quality content that resonates with your audience and drives engagement.
                    </p>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
                    {/* card 1 */}
                    <div class="bg-black rounded-lg p-6 border border-gray-700 flex flex-col transition-shadow duration-300 hover:shadow-[0_0_10px_2px_white] cursor-pointer">
                        <div class="w-10 h-10 bg-black rounded-md flex items-center justify-center mb-4 border border-gray-700">
                            <i class="fas fa-book text-white text-lg"></i>
                        </div>
                        <h3 class="text-white font-semibold text-lg mb-2">
                            AI Captions &amp; Hashtags
                        </h3>
                        <p class="text-gray-400 text-sm leading-relaxed">
                            Generate engaging captions and trending hashtags with a single click.
                        </p>
                        <div className="mt-6 bg-black rounded-md p-4 text-white resize-none h-32 w-full border border-gray-700 focus:outline-none focus:ring-0">
                            <p className='text-gray-300 text-sm leading-relaxed mb-4'>
                                <span className='font-semibold'>Caption:</span>
                                <span>A Cat sit on a Chair.</span>
                            </p>
                            <p className='text-gray-300 text-sm flex flex-wrap leading-relaxed mb-4'>
                                <span className='font-semibold'>Hashtags:</span>
                                <span>#cat</span>
                                <span>#funny</span>
                                <span>#catsoftiktok</span>
                            </p>
                        </div>
                    </div>
                    {/* card 2 */}
                    <div className='bg-black rounded-lg p-6 border border-gray-700 flex flex-col transition-shadow duration-300 hover:shadow-[0_0_10px_2px_white] cursor-pointer'>
                        <div className="w-10 h-10 bg-black rounded-md flex items-center justify-center mb-4 border border-gray-700">
                            <i className='far fa-image text-white text-lg'></i>
                        </div>
                        <h3 className='text-white font-semibold text-lg mb-2'>AI Image Generation</h3>
                        <p className='text-gray-400 text-sm leading-relaxed'>
                            Create stunning visuals that perfectly match your brand's identity.
                        </p>
                        <div className="mt-6 bg-black rounded-md h-32 w-full flex items-center justify-center overflow-hidden border border-gray-700">
                            <img alt="Cat sitting on a chair, cozy indoor scene" class="object-contain max-h-32" height="128"
                                src={cat} width="300" />
                        </div>
                    </div>
                    {/* card 3 */}
                    <div className="bg-black rounded-lg p-6 border border-gray-700 flex flex-col transition-shadow duration-300 hover:shadow-[0_0_10px_2px_white] cursor-pointer">
                        <div className="w-10 h-10 bg-black rounded-md flex items-center justify-center mb-4 space-x-1 border border-gray-700">
                            <i className="fas fa-hashtag text-white text-lg">
                            </i>
                            <i className="fab fa-instagram text-[#E4405F]  text-lg">
                            </i>
                        </div>
                        <h3 className="text-white font-semibold text-lg mb-2">
                            Social Media API Integration
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed mb-4">
                            Connect directly to your social accounts for seamless publishing.
                        </p>
                        <div className="bg-black rounded-md p-4 flex flex-col space-y-4 border border-gray-700">
                            <div className="flex flex-col sm:flex-row justify-center gap-4">
                                <button className="flex-1 bg-black hover:bg-[#c32f4a] text-white font-semibold py-2 rounded-full transition-colors duration-300 flex items-center justify-center space-x-1">
                                    <i className="fab fa-instagram pl-2">
                                    </i>
                                    <span className="text-sm p-1">
                                        Instagram
                                    </span>
                                </button>
                                <button className="flex-1 bg-black hover:bg-[#005983] text-white font-semibold py-2 rounded-full transition-colors duration-300 flex items-center justify-center space-x-1">
                                    <i className="fab fa-linkedin-in pl-2">
                                    </i>
                                    <span className="text-sm p-1">
                                        LinkedIn
                                    </span>
                                </button>
                            </div>
                        </div>
                    </div>
                    {/* card 4 */}
                    <div class="bg-black rounded-lg p-6 border border-gray-700 flex flex-col transition-shadow duration-300 hover:shadow-[0_0_10px_2px_white] cursor-pointer">
                        <div class="w-10 h-10 bg-black rounded-md flex items-center justify-center mb-4 border border-gray-700">
                            <i class="fas fa-share-alt text-white text-lg">
                            </i>
                        </div>
                        <h3 class="text-white font-semibold text-lg mb-2">
                            One-click Publishing
                        </h3>
                        <p class="text-gray-400 text-sm leading-relaxed mb-4">
                            Schedule and post your content across multiple platforms instantly.
                        </p>
                        <div class="mt-6 bg-black rounded-md w-full p-6 flex flex-col items-center justify-center text-gray-300 text-center space-y-5 border border-gray-700">
                            <div class="flex flex-col sm:flex-row gap-4 w-full max-w-md">
                                <button class=" h-[50px] flex-1 bg-black hover:bg-white hover:text-black text-white font-semibold py-3 rounded-full transition-colors duration-300">
                                    Post Now
                                </button>
                                <button class=" h-[50px] flex-1 bg-black hover:bg-white hover:text-black text-white text-sm  font-semibold py-3 rounded-full transition-colors duration-300">
                                    <span className='pb-2.5 mt-2'>Schedule Post</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Features


