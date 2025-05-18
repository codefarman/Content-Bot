import React, {useRef, useState} from 'react';
import Slider from 'react-slick';
import {Copy} from 'lucide-react';

const AiResult = ({ imageUrl, captionList = [], hashtags = [] }) => {
    const [currentCaption, setCurrentCaption] = useState(captionList[0] || '');
    const slideRef = useRef(null);

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: false,
    afterChange: (index) => {
        setCurrentCaption(captionList[index]);
    }
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    alert('copied to clipboard');
  };

  const handleDownload = () => {
    if (!imageUrl || typeof imageUrl !== "string") {
      alert("Image not available.");
      return;
    }
  
    const isBase64 = imageUrl.startsWith("data:image");
    const completeBase64 = isBase64
      ? imageUrl
      : `data:image/png;base64,${imageUrl}`; // Auto-fix if missing prefix
  
    try {
      const link = document.createElement("a");
      link.href = completeBase64;
      link.download = "generated-image.png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error("Download failed:", err.message);
      alert("Failed to download image.");
    }
  };

  

  const handlePostNow = () => {
    console.log('Posting Now...');
    // Add your post now logic here
  };
  
  const handleSchedulePost = () => {
    console.log('Scheduling Post...');
    // Add your scheduling logic here
  };

  return (
    <div className="flex justify-center items-center min-h-screen p-4">
      <div className="bg-black border border-white rounded-xl p-8 max-w-4xl w-full flex flex-col space-y-8 transition-shadow duration-300 hover:shadow-[0_0_10px_2px_white] ">
        <div className="flex flex-col md:flex-row md:space-x-8 space-y-8 md:space-y-0">
          {/* Image Section */}
          <div className="w-full md:-1/2 overflow-hidden  flex-1 border rounded-lg p-6 bg-black text-white text-sm transition-shadow duration-300 hover:shadow-[0_0_10px_2px_white] cursor-pointer">
            <img
              src={imageUrl}
              alt="Generated"
              className="w-full h-full object-cover rounded-md"
            />
          </div>

          {/* Caption & Hashtag Section flex-1 border rounded-lg p-6 bg-black text-white flex flex-col justify-center text-center md:text-left transition-shadow duration-300 hover:shadow-[0_0_10px_2px_white] cursor-pointer */}
          <div className="w-full md:w-1/2 flex flex-col text-white space-y-4 border rounded-lg p-6 bg-black justify-center text-center md:text-left transition-shadow duration-300 hover:shadow-[0_0_10px_2px_white] cursor-pointer">
            <div>
              <h2 className="text-lg font-semibold mb-2 text-center md:text-left">Generated Captions:</h2>
              {captionList.length > 0 ? (
                <Slider ref={slideRef} {...sliderSettings}>
                  {captionList.map((caption, index) => (
                    <div key={index} className="px-2">
                      <p className="text-gray-300 text-center italic">{caption}</p>
                    </div>
                  ))}
                </Slider>
              ) : (
                <p className="text-gray-400 italic text-center">No captions available.</p>
              )}

              <button
                 onClick={() => handleCopy(currentCaption)}
                 title='Copy Caption'
                 className='text-sm text-gray-300  mt-4 hover:text-white'
              >
                <Copy className= 'w-5 h-5' />
              </button>
            </div>

            <div>
              <h2 className="text-lg font-semibold mt-4 text-center md:text-left">Hashtags:</h2>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start mt-2">
                {hashtags.length > 0 ? (
                  hashtags.map((tag, idx) => (
                    <span key={idx} className="bg-gray-800 px-3 py-1 rounded-full text-sm">
                      {tag}
                    </span>
                  ))
                ) : (
                  <p className="text-gray-400 italic">No hashtags available.</p>
                )}
                 <button 
                 onClick={() => handleCopy(hashtags.join(' '))}
                 title='Copy Hashtags'
                 className='text-sm text-gray-300  mt-4 hover:text-white'
                    >
                        <Copy className='w-5 h-5' />
                    </button>
              </div>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center sm:space-x-6 space-y-4 sm:space-y-0">
  <button
    onClick={handleDownload}
    className="rounded-md border border-white px-6 py-2 text-gray-300 font-semibold bg-transparent hover:text-white transition-shadow duration-300 hover:shadow-[0_0_10px_2px_white]"
  >
    Download Image
  </button>
  <button
    onClick={handlePostNow}
    className="rounded-md border border-white px-6 py-2 text-gray-300 font-semibold bg-transparent hover:text-white transition-shadow duration-300 hover:shadow-[0_0_10px_2px_white]"
  >
    Post Now
  </button>
  <button
    onClick={handleSchedulePost}
    className="rounded-md border border-white px-6 py-2 text-gray-300 font-semibold bg-transparent hover:text-white transition-shadow duration-300 hover:shadow-[0_0_10px_2px_white]"
  >
    Schedule Post
  </button>
</div>

      </div>
    </div>
  );
};

export default AiResult;

