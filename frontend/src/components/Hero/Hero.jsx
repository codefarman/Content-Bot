import React, { useState } from 'react'
import axios from 'axios';
import AiResult from '../AiResult/AiResult'
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    const token = localStorage.getItem('authToken');

    //if user not logged iin, redirect to login
    if (!token) {
      navigate('/login')
      return;
    }

    try {
      setLoading(true);

      const [captionResponse, imageResponse] = await Promise.all([
        axios.post("http://localhost:8000/api/ai/generate", {
          content: prompt
        }, {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.post("http://localhost:8000/api/image/generate", {
          prompt
        }, {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);

      // console.log("Caption API response:", captionResponse.data);
      // console.log("Image API response:", imageResponse.data);

      const newResult = {
        captions: captionResponse.data.result?.captions || [],
        hashtags: captionResponse.data.result?.hashtags || [],
        imageUrl: imageResponse.data.image || ""
      }


      //store in backend

      await axios.post("http://localhost:8000/api/posts", {
        imageUrl: newResult.imageUrl,
        captions: newResult.captions[0] || "", // use the first caption
        hashtags: newResult.hashtags
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });


      setResult(newResult);

    } catch (error) {
      console.error('Error generating content:', error);
      setResult({ error: 'Failed to generate content. try again.' })
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <main className='relative max-w-[90rem] mx-auto px-8 flex flex-col justify-center items-center min-h-[calc(100vh-72px)]'>
        <form
          onSubmit={handleSubmit}
          role='search'
          aria-label='Enter Prompt to Generate Content with Caption & Hashtags'
          className='w-full h-[77px] max-w-3xl mt-35 mb-5 flex items-center border border-gray-500 rounded-full overflow-hidden'
        >
          <input
            type="search"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder='Enter Prompt to Generate Content with Caption & Hashtags'
            aria-label='Enter Prompt to Generate Content with Caption & Hashtags'
            className='bg-black text-gray-400 placeholder-gray-500 flex-grow py-3 px-6 text-[16px] focus:outline-none'
          />
          <button
            type='submit'
            aria-label='Submit your prompt to CONTENT BOT'
            className='bg-gray-700 hover:bg-gray-600 transition text-white w-12 h-12 flex justify-center items-center rounded-full mr-4'
          >
            <i className='fas fa-arrow-right'></i>
          </button>
        </form>

        {/* show loading / result */}
        <div className=''>
          {loading && <p className='text-gray-400 mt-4'>Generating...</p>}

          {/* show AiResult with result */}
          {result && !result.error && (
            <>
              <AiResult
                imageUrl={result.imageUrl}
                captionList={result.captions || []}
                hashtags={result.hashtags || []}
              />
              {console.log("Result state:", result)}
            </>
          )}

          {result?.error && <p className='text-red-500 mt-6'>{result.error}</p>}
        </div>

      </main>
    </div>
  )
}

export default Hero
