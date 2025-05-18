import React, { useState } from "react";

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-700 py-4 animate-fade-in">
      <button
        className="w-full flex justify-between rounded-3xl p-2 items-center text-left text-lg font-medium text-white hover:shadow-[0_0_12px_3px_rgba(255,255,255,0.7)] transition duration-200"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span>{question}</span>
        <i className={`fas fa-chevron-down text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`}></i>
      </button>
      {isOpen && (
        <p className="mt-2 text-gray-300">{answer}</p>
      )}
    </div>
  );
}

export default function Docs() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const sections = [
    { id: "introduction", title: "Introduction" },
    { id: "features", title: "Features" },
    { id: "how-to-use", title: "How to Use" },
    { id: "benefits", title: "Benefits" },
    { id: "future-plans", title: "Future Plans" },
    { id: "faqs", title: "FAQs" },
    { id: "support", title: "Support" },
  ];

  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen  bg-black text-white font-sans">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-black shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">ContentBot Docs</h1>
          <button
            className="md:hidden text-white focus:outline-none"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <i className={`fas ${sidebarOpen ? "fa-times" : "fa-bars"} text-xl`}></i>
          </button>
        </div>
      </header>

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 top-20 w-64 bg-black shadow-md transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 transition-transform duration-300 z-40 mt-16 md:mt-0`}>
        <nav className="py-6 bg-black px-4">
          <ul className="space-y-2">
            {sections.map(({ id, title }) => (
              <li key={id}>
                <button
                  onClick={() => scrollToSection(id)}
                  className="w-full text-left text-white hover:shadow-[0_0_12px_3px_rgba(255,255,255,0.7)] hover:bg-black hover:scale-105 px-4 py-2 rounded-md transition duration-200"
                >
                  {title}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mt-3 mx-auto px-4 sm:px-6 lg:px-8 py-24 md:ml-64">
        <section id="introduction" className="mb-12 animate-fade-in">
          <h2 className="text-3xl font-bold mb-4">Introduction</h2>
          <p className="text-gray-300 mb-4">
            ContentBot revolutionizes social media content creation by automating the time-consuming tasks of writing captions, designing images, and researching hashtags. By entering a simple text prompt, users can generate a complete post tailored to their brand and audience. The platform supports downloading content, direct posting to platforms like Instagram, Twitter/X, and LinkedIn, and scheduling posts for consistent engagement.
          </p>
          <p className="text-gray-300">
            Built for marketers and influencers, ContentBot addresses the pain points of content creation—saving time, reducing costs, and ensuring consistency. Its intuitive interface, combined with powerful AI, makes it accessible to solo creators and large teams alike. Whether you’re promoting a product, sharing inspirational content, or building a global brand, ContentBot empowers you to create smarter, faster, and better.
          </p>
        </section>
        <hr className="border-[var(--glow-color)] mb-12 shadow-[0_0_8px_2px_rgba(255,255,255,0.3)]" />

        <section id="features" className="mb-12 animate-fade-in">
          <h2 className="text-3xl font-bold mb-4">Features</h2>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            <li><strong>Prompt-Based Post Generation</strong>: Input a text prompt (e.g., "Launch a new coffee brand with a cozy vibe") to generate a complete post, including text, image, caption, and hashtags.</li>
            <li><strong>AI-Generated Images</strong>: Automatically create stunning visuals tailored to your prompt, with options for styles like minimalistic, vibrant, or professional.</li>
            <li><strong>Smart Captions</strong>: Generate engaging, brand-aligned captions that drive interaction, with customizable tones (e.g., witty, inspirational, formal).</li>
            <li><strong>Hashtag Suggestions</strong>: Receive trending, niche-specific hashtags to maximize post reach and discoverability.</li>
            <li><strong>Customizable Templates</strong>: Choose from pre-designed post templates (e.g., product promotion, quote card, event announcement) to maintain brand consistency.</li>
            <li><strong>Post-Performance Analytics</strong>: Track engagement metrics (likes, comments, shares, reach) for posted content to optimize future posts.</li>
            <li><strong>Multilingual Support</strong>: Generate content in multiple languages (e.g., English, Spanish, Hindi) to reach global audiences.</li>
            <li><strong>Content Personalization</strong>: Fine-tune posts with audience-specific keywords, brand colors, or logos for a personalized touch.</li>
            <li><strong>Content Preview</strong>: Preview posts as they’ll appear on each platform (e.g., Instagram grid, Twitter/X feed) before publishing.</li>
            <li><strong>Download Content</strong>: Save images, captions, and hashtags as files for offline use or manual posting.</li>
            <li><strong>Direct Posting</strong>: Publish posts instantly to connected social media accounts (Instagram, Twitter/X, LinkedIn, Facebook).</li>
            <li><strong>Post Scheduling</strong>: Plan and schedule posts in a content calendar for consistent posting.</li>
            <li><strong>Multi-Platform Optimization</strong>: Create content formatted for specific platforms, ensuring optimal display and engagement.</li>
            <li><strong>User-Friendly Interface</strong>: Intuitive design with drag-and-drop editing and real-time previews, accessible to all skill levels.</li>
          </ul>
        </section>
        <hr className="border-[var(--glow-color)] mb-12 shadow-[0_0_8px_2px_rgba(255,255,255,0.3)]" />

        <section id="how-to-use" className="mb-12 animate-fade-in">
          <h2 className="text-3xl font-bold mb-4">How to Use ContentBot</h2>
          <p className="text-gray-300 mb-4">Follow these steps to create, customize, and share social media content with ContentBot:</p>
          <ol className="list-decimal list-inside text-gray-300 space-y-2">
            <li><strong>Sign Up or Log In</strong>: Visit <a href="https://contentBot.ai" className="text-blue-400 ">contentBot.ai</a> to create an account or log in. Connect social media accounts (optional) for direct posting or scheduling.</li>
            <li><strong>Create a New Post</strong>: Go to the "Create Post" section. Enter a text prompt describing your content (e.g., "Motivational post for fitness coaches in Spanish"). Select a platform, tone, and language. Optionally, choose a template (e.g., "Quote Card" or "Product Showcase").</li>
            <li><strong>Generate and Customize</strong>: Click "Generate" to create a post with an image, caption, and hashtags. Use the preview feature to see how the post will look on the selected platform. Edit the caption, hashtags, or image as needed. Personalize with brand-specific keywords or audience targeting.</li>
            <li><strong>Take Action</strong>: Download the image and text file, post instantly to a connected account, or schedule the post for later.</li>
            <li><strong>Manage Content</strong>: View scheduled posts in the "Content Calendar" section, where you can edit or delete them. Check the "Analytics" tab to monitor engagement metrics.</li>
            <li><strong>Explore Analytics</strong>: Review post-performance data to identify top-performing content and optimize future posts.</li>
          </ol>
          <p className="text-gray-300 mt-4">
            <strong>Tips</strong>: Be specific with prompts, use templates for brand consistency, test multilingual posts, and check analytics regularly.
          </p>
        </section>
        <hr className="border-[var(--glow-color)] mb-12 shadow-[0_0_8px_2px_rgba(255,255,255,0.3)]" />

        <section id="benefits" className="mb-12 animate-fade-in">
          <h2 className="text-3xl font-bold mb-4">Benefits for Marketers and Influencers</h2>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            <li><strong>Time Savings</strong>: Create professional posts in seconds, eliminating hours spent on design, writing, and research.</li>
            <li><strong>Consistency</strong>: Schedule posts to maintain a steady presence, improving algorithm performance and engagement.</li>
            <li><strong>Global Reach</strong>: Use multilingual support to connect with diverse audiences worldwide.</li>
            <li><strong>Scalability</strong>: Manage multiple accounts, campaigns, or clients with templates and batch scheduling.</li>
            <li><strong>Data-Driven Strategy</strong>: Leverage analytics to understand what works and refine your content approach.</li>
            <li><strong>Brand Alignment</strong>: Personalize posts with brand colors, logos, and tones for a cohesive identity.</li>
            <li><strong>Cost Efficiency</strong>: Replace multiple tools with one platform.</li>
            <li><strong>Accessibility</strong>: No design or coding skills needed, ideal for solopreneurs, small teams, and agencies.</li>
          </ul>
        </section>
        <hr className="border-[var(--glow-color)] mb-12 shadow-[0_0_8px_2px_rgba(255,255,255,0.3)]" />

        <section id="future-plans" className="mb-12 animate-fade-in">
          <h2 className="text-3xl font-bold mb-4">Future Plans</h2>
          <p className="text-gray-300 mb-4">We’re committed to making ContentBot the ultimate content creation tool. Here’s what’s on our roadmap:</p>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            <li><strong>Advanced AI Models</strong>: Integrate next-generation AI for video posts and animated graphics.</li>
            <li><strong>Expanded Platform Integrations</strong>: Add support for TikTok, Pinterest, and niche networks.</li>
            <li><strong>Team Collaboration Tools</strong>: Introduce shared calendars, approval workflows, and role-based access.</li>
            <li><strong>Content Repurposing</strong>: Adapt a single post for multiple platforms (e.g., Instagram post to LinkedIn article).</li>
            <li><strong>AI-Powered Content Suggestions</strong>: Receive proactive content ideas based on trends and performance.</li>
            <li><strong>Custom Template Builder</strong>: Create and save your own post templates.</li>
            <li><strong>Third-Party Integrations</strong>: Connect with Google Analytics, Zapier, or CRM platforms.</li>
            <li><strong>Mobile App</strong>: Launch a mobile app for on-the-go content creation.</li>
          </ul>
          <p className="text-gray-300">
            Subscribe to our newsletter at <a href="https://contentBot.ai/newsletter" className="text-blue-400 ">contentBot.ai/newsletter</a> for updates.
          </p>
        </section>
        <hr className="border-[var(--glow-color)] mb-12 shadow-[0_0_8px_2px_rgba(255,255,255,0.3)]" />

        <section id="faqs" className="mb-12 animate-fade-in">
          <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions (FAQs)</h2>
          <div className="space-y-4">
            <FAQItem
              question="What makes a good prompt?"
              answer="Specific prompts work best. For example, 'Create a promotional post for a tech startup with a futuristic image in English and Spanish' is more effective than 'Make a post.' Include details like audience, platform, style, or language."
            />
            <FAQItem
              question="Which platforms are currently supported?"
              answer="ContentBot supports Instagram, Twitter/X, LinkedIn, and Facebook. We plan to add more platforms, like TikTok and Pinterest, in the future."
            />
            <FAQItem
              question="Can I customize the generated content?"
              answer="Yes, you can edit captions, hashtags, images, and apply templates or personalization options before posting or downloading."
            />
            <FAQItem
              question="How does the analytics feature work?"
              answer="After posting, ContentBot tracks metrics like likes, comments, shares, and reach. Use these insights to optimize future content."
            />
            <FAQItem
              question="Is multilingual support available for all features?"
              answer="Yes, you can generate posts, captions, and hashtags in multiple languages, with templates and previews available in supported languages."
            />
            <FAQItem
              question="What are the future plans for ContentBot?"
              answer="We’re working on advanced AI, new platform integrations, team collaboration tools, and content repurposing. See the 'Future Plans' section for details."
            />
            <FAQItem
              question="Is my data secure?"
              answer="We use industry-standard encryption to protect your prompts, content, and connected accounts. See our Privacy Policy at yourwebsite.com/privacy."
            />
            <FAQItem
              question="Can I try ContentBot for free?"
              answer="Yes, sign up for a free trial at yourwebsite.com to explore all features with no commitment."
            />
          </div>
        </section>
        <hr className="border-[var(--glow-color)] mb-12 shadow-[0_0_8px_2px_rgba(255,255,255,0.3)]" />

        <section id="support" className="mb-12 animate-fade-in">
          <h2 className="text-3xl font-bold mb-4">Support</h2>
          <p className="text-gray-300">We’re here to help you succeed with ContentBot:</p>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            <li><strong>Email</strong>: <a href="mailto:support@contentBot.ai" className="text-blue-400 ">support@contentBot.ai</a></li>
            <li><strong>Live Chat</strong>: Available on <a href="https://contentBot.ai" className="text-blue-400 ">contentBot.ai</a> from 9 AM to 5 PM EST, Monday to Friday.</li>
            <li><strong>Help Center</strong>: Visit <a href="https://contentBot.ai/help" className="text-blue-400 ">contentBot.ai/help</a> for tutorials, guides, and troubleshooting.</li>
          </ul>
        </section>

        <footer className="text-gray-400 text-sm animate-fade-in">
          <p>Last updated: May 07, 2025</p>
        </footer>
      </main>
    </div>
  );
}

// import React, { useState } from "react";

// function FAQItem({ question, answer }) {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <div className="border-b border-gray-700 py-4 animate-fade-in">
//       <button
//         className="w-full flex justify-between items-center text-left text-lg font-medium text-white hover:shadow-[0_0_12px_3px_rgba(255,255,255,0.7)] hover:scale-105 transition duration-200"
//         onClick={() => setIsOpen(!isOpen)}
//         aria-expanded={isOpen}
//       >
//         <span>{question}</span>
//         <i className={`fas fa-chevron-down text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`}></i>
//       </button>
//       {isOpen && (
//         <p className="mt-2 text-gray-300">{answer}</p>
//       )}
//     </div>
//   );
// }

// export default function Docs() {
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   const sections = [
//     { id: "introduction", title: "Introduction" },
//     { id: "features", title: "Features" },
//     { id: "how-to-use", title: "How to Use" },
//     { id: "benefits", title: "Benefits" },
//     { id: "future-plans", title: "Future Plans" },
//     { id: "faqs", title: "FAQs" },
//     { id: "support", title: "Support" },
//   ];

//   const scrollToSection = (id) => {
//     document.getElementById(id).scrollIntoView({ behavior: "smooth" });
//     setSidebarOpen(false);
//   };

//   return (
//     <div className="min-h-screen bg-black text-white font-sans">
//       {/* Sidebar */}
//       <div className={`fixed inset-y-0 left-0 w-64 bg-gray-900 shadow-md transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 transition-transform duration-300 z-40 mt-24 md:mt-24`}>
//         <nav className="py-6 px-4">
//           <ul className="space-y-2">
//             {sections.map(({ id, title }) => (
//               <li key={id}>
//                 <button
//                   onClick={() => scrollToSection(id)}
//                   className="w-full text-left text-white hover:shadow-[0_0_12px_3px_rgba(255,255,255,0.7)] hover:bg-gray-800 hover:scale-105 px-4 py-2 rounded-md transition duration-200"
//                 >
//                   {title}
//                 </button>
//               </li>
//             ))}
//           </ul>
//         </nav>
//       </div>

//       {/* Mobile Menu Toggle */}
//       <button
//         className="fixed top-20 right-4 md:hidden text-white focus:outline-none z-50"
//         onClick={() => setSidebarOpen(!sidebarOpen)}
//       >
//         <i className={`fas ${sidebarOpen ? "fa-times" : "fa-bars"} text-xl`}></i>
//       </button>

//       {/* Main Content */}
//       <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12 md:ml-64">
//         <section id="introduction" className="mb-12 animate-fade-in">
//           <h2 className="text-3xl font-bold mb-4">Introduction</h2>
//           <p className="text-gray-300 mb-4">
//             ContentBot revolutionizes social media content creation by automating the time-consuming tasks of writing captions, designing images, and researching hashtags. By entering a simple text prompt, users can generate a complete post tailored to their brand and audience. The platform supports downloading content, direct posting to platforms like Instagram, Twitter/X, and LinkedIn, and scheduling posts for consistent engagement.
//           </p>
//           <p className="text-gray-300">
//             Built for marketers and influencers, ContentBot addresses the pain points of content creation—saving time, reducing costs, and ensuring consistency. Its intuitive interface, combined with powerful AI, makes it accessible to solo creators and large teams alike. Whether you’re promoting a product, sharing inspirational content, or building a global brand, ContentBot empowers you to create smarter, faster, and better.
//           </p>
//         </section>
//         <hr className="border-[var(--glow-color)] mb-12 shadow-[0_0_8px_2px_rgba(255,255,255,0.3)]" />

//         <section id="features" className="mb-12 animate-fade-in">
//           <h2 className="text-3xl font-bold mb-4">Features</h2>
//           <ul className="list-disc list-inside text-gray-300 space-y-2">
//             <li><strong>Prompt-Based Post Generation</strong>: Input a text prompt (e.g., "Launch a new coffee brand with a cozy vibe") to generate a complete post, including text, image, caption, and hashtags.</li>
//             <li><strong>AI-Generated Images</strong>: Automatically create stunning visuals tailored to your prompt, with options for styles like minimalistic, vibrant, or professional.</li>
//             <li><strong>Smart Captions</strong>: Generate engaging, brand-aligned captions that drive interaction, with customizable tones (e.g., witty, inspirational, formal).</li>
//             <li><strong>Hashtag Suggestions</strong>: Receive trending, niche-specific hashtags to maximize post reach and discoverability.</li>
//             <li><strong>Customizable Templates</strong>: Choose from pre-designed post templates (e.g., product promotion, quote card, event announcement) to maintain brand consistency.</li>
//             <li><strong>Post-Performance Analytics</strong>: Track engagement metrics (likes, comments, shares, reach) for posted content to optimize future posts.</li>
//             <li><strong>Multilingual Support</strong>: Generate content in multiple languages (e.g., English, Spanish, Hindi) to reach global audiences.</li>
//             <li><strong>Content Personalization</strong>: Fine-tune posts with audience-specific keywords, brand colors, or logos for a personalized touch.</li>
//             <li><strong>Content Preview</strong>: Preview posts as they’ll appear on each platform (e.g., Instagram grid, Twitter/X feed) before publishing.</li>
//             <li><strong>Download Content</strong>: Save images, captions, and hashtags as files for offline use or manual posting.</li>
//             <li><strong>Direct Posting</strong>: Publish posts instantly to connected social media accounts (Instagram, Twitter/X, LinkedIn, Facebook).</li>
//             <li><strong>Post Scheduling</strong>: Plan and schedule posts in a content calendar for consistent posting.</li>
//             <li><strong>Multi-Platform Optimization</strong>: Create content formatted for specific platforms, ensuring optimal display and engagement.</li>
//             <li><strong>User-Friendly Interface</strong>: Intuitive design with drag-and-drop editing and real-time previews, accessible to all skill levels.</li>
//           </ul>
//         </section>
//         <hr className="border-[var(--glow-color)] mb-12 shadow-[0_0_8px_2px_rgba(255,255,255,0.3)]" />

//         <section id="how-to-use" className="mb-12 animate-fade-in">
//           <h2 className="text-3xl font-bold mb-4">How to Use ContentBot</h2>
//           <p className="text-gray-300 mb-4">Follow these steps to create, customize, and share social media content with ContentBot:</p>
//           <ol className="list-decimal list-inside text-gray-300 space-y-2">
//             <li><strong>Sign Up or Log In</strong>: Visit <a href="https://yourwebsite.com" className="text-blue-400 hover:shadow-[0_0_12px_3px_rgba(255,255,255,0.7)] hover:scale-105 transition duration-200">yourwebsite.com</a> to create an account or log in. Connect social media accounts (optional) for direct posting or scheduling.</li>
//             <li><strong>Create a New Post</strong>: Go to the "Create Post" section. Enter a text prompt describing your content (e.g., "Motivational post for fitness coaches in Spanish"). Select a platform, tone, and language. Optionally, choose a template (e.g., "Quote Card" or "Product Showcase").</li>
//             <li><strong>Generate and Customize</strong>: Click "Generate" to create a post with an image, caption, and hashtags. Use the preview feature to see how the post will look on the selected platform. Edit the caption, hashtags, or image as needed. Personalize with brand-specific keywords or audience targeting.</li>
//             <li><strong>Take Action</strong>: Download the image and text file, post instantly to a connected account, or schedule the post for later.</li>
//             <li><strong>Manage Content</strong>: View scheduled posts in the "Content Calendar" section, where you can edit or delete them. Check the "Analytics" tab to monitor engagement metrics.</li>
//             <li><strong>Explore Analytics</strong>: Review post-performance data to identify top-performing content and optimize future posts.</li>
//           </ol>
//           <p className="text-gray-300 mt-4">
//             <strong>Tips</strong>: Be specific with prompts, use templates for brand consistency, test multilingual posts, and check analytics regularly.
//           </p>
//         </section>
//         <hr className="border-[var(--glow-color)] mb-12 shadow-[0_0_8px_2px_rgba(255,255,255,0.3)]" />

//         <section id="benefits" className="mb-12 animate-fade-in">
//           <h2 className="text-3xl font-bold mb-4">Benefits for Marketers and Influencers</h2>
//           <ul className="list-disc list-inside text-gray-300 space-y-2">
//             <li><strong>Time Savings</strong>: Create professional posts in seconds, eliminating hours spent on design, writing, and research.</li>
//             <li><strong>Consistency</strong>: Schedule posts to maintain a steady presence, improving algorithm performance and engagement.</li>
//             <li><strong>Global Reach</strong>: Use multilingual support to connect with diverse audiences worldwide.</li>
//             <li><strong>Scalability</strong>: Manage multiple accounts, campaigns, or clients with templates and batch scheduling.</li>
//             <li><strong>Data-Driven Strategy</strong>: Leverage analytics to understand what works and refine your content approach.</li>
//             <li><strong>Brand Alignment</strong>: Personalize posts with brand colors, logos, and tones for a cohesive identity.</li>
//             <li><strong>Cost Efficiency</strong>: Replace multiple tools with one platform.</li>
//             <li><strong>Accessibility</strong>: No design or coding skills needed, ideal for solopreneurs, small teams, and agencies.</li>
//           </ul>
//         </section>
//         <hr className="border-[var(--glow-color)] mb-12 shadow-[0_0_8px_2px_rgba(255,255,255,0.3)]" />

//         <section id="future-plans" className="mb-12 animate-fade-in">
//           <h2 className="text-3xl font-bold mb-4">Future Plans</h2>
//           <p className="text-gray-300 mb-4">We’re committed to making ContentBot the ultimate content creation tool. Here’s what’s on our roadmap:</p>
//           <ul className="list-disc list-inside text-gray-300 space-y-2">
//             <li><strong>Advanced AI Models</strong>: Integrate next-generation AI for video posts and animated graphics.</li>
//             <li><strong>Expanded Platform Integrations</strong>: Add support for TikTok, Pinterest, and niche networks.</li>
//             <li><strong>Team Collaboration Tools</strong>: Introduce shared calendars, approval workflows, and role-based access.</li>
//             <li><strong>Content Repurposing</strong>: Adapt a single post for multiple platforms (e.g., Instagram post to LinkedIn article).</li>
//             <li><strong>AI-Powered Content Suggestions</strong>: Receive proactive content ideas based on trends and performance.</li>
//             <li><strong>Custom Template Builder</strong>: Create and save your own post templates.</li>
//             <li><strong>Third-Party Integrations</strong>: Connect with Google Analytics, Zapier, or CRM platforms.</li>
//             <li><strong>Mobile App</strong>: Launch a mobile app for on-the-go content creation.</li>
//           </ul>
//           <p className="text-gray-300">
//             Subscribe to our newsletter at <a href="https://yourwebsite.com/newsletter" className="text-blue-400 hover:shadow-[0_0_12px_3px_rgba(255,255,255,0.7)] hover:scale-105 transition duration-200">yourwebsite.com/newsletter</a> for updates.
//           </p>
//         </section>
//         <hr className="border-[var(--glow-color)] mb-12 shadow-[0_0_8px_2px_rgba(255,255,255,0.3)]" />

//         <section id="faqs" className="mb-12 animate-fade-in">
//           <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions (FAQs)</h2>
//           <div className="space-y-4">
//             <FAQItem
//               question="What makes a good prompt?"
//               answer="Specific prompts work best. For example, 'Create a promotional post for a tech startup with a futuristic image in English and Spanish' is more effective than 'Make a post.' Include details like audience, platform, style, or language."
//             />
//             <FAQItem
//               question="Which platforms are currently supported?"
//               answer="ContentBot supports Instagram, Twitter/X, LinkedIn, and Facebook. We plan to add more platforms, like TikTok and Pinterest, in the future."
//             />
//             <FAQItem
//               question="Can I customize the generated content?"
//               answer="Yes, you can edit captions, hashtags, images, and apply templates or personalization options before posting or downloading."
//             />
//             <FAQItem
//               question="How does the analytics feature work?"
//               answer="After posting, ContentBot tracks metrics like likes, comments, shares, and reach. Use these insights to optimize future content."
//             />
//             <FAQItem
//               question="Is multilingual support available for all features?"
//               answer="Yes, you can generate posts, captions, and hashtags in multiple languages, with templates and previews available in supported languages."
//             />
//             <FAQItem
//               question="What are the future plans for ContentBot?"
//               answer="We’re working on advanced AI, new platform integrations, team collaboration tools, and content repurposing. See the 'Future Plans' section for details."
//             />
//             <FAQItem
//               question="Is my data secure?"
//               answer="We use industry-standard encryption to protect your prompts, content, and connected accounts. See our Privacy Policy at yourwebsite.com/privacy."
//             />
//             <FAQItem
//               question="Can I try ContentBot for free?"
//               answer="Yes, sign up for a free trial at yourwebsite.com to explore all features with no commitment."
//             />
//           </div>
//         </section>
//         <hr className="border-[var(--glow-color)] mb-12 shadow-[0_0_8px_2px_rgba(255,255,255,0.3)]" />

//         <section id="support" className="mb-12 animate-fade-in">
//           <h2 className="text-3xl font-bold mb-4">Support</h2>
//           <p className="text-gray-300">We’re here to help you succeed with ContentBot:</p>
//           <ul className="list-disc list-inside text-gray-300 space-y-2">
//             <li><strong>Email</strong>: <a href="mailto:support@yourwebsite.com" className="text-blue-400 hover:shadow-[0_0_12px_3px_rgba(255,255,255,0.7)] hover:scale-105 transition duration-200">support@yourwebsite.com</a></li>
//             <li><strong>Live Chat</strong>: Available on <a href="https://yourwebsite.com" className="text-blue-400 hover:shadow-[0_0_12px_3px_rgba(255,255,255,0.7)] hover:scale-105 transition duration-200">yourwebsite.com</a> from 9 AM to 5 PM EST, Monday to Friday.</li>
//             <li><strong>Help Center</strong>: Visit <a href="https://yourwebsite.com/help" className="text-blue-400 hover:shadow-[0_0_12px_3px_rgba(255,255,255,0.7)] hover:scale-105 transition duration-200">yourwebsite.com/help</a> for tutorials, guides, and troubleshooting.</li>
//           </ul>
//         </section>

//         <footer className="text-gray-400 text-sm animate-fade-in">
//           <p>Last updated: May 12, 2025</p>
//         </footer>
//       </main>
//     </div>
//   );
// }