// import React, { useState } from "react";

// export default function InvestmentSuggestions() {
//   const [amount, setAmount] = useState("");
//   const [years, setYears] = useState("");
//   const [risk, setRisk] = useState("medium");
//   const [suggestion, setSuggestion] = useState("");

//   const handleSuggest = () => {
//     let result = "Based on your inputs, we suggest:\n";

//     if (risk === "low") {
//       result += "- Public Provident Fund (PPF)\n- LIC Endowment Plans\n- Fixed Deposits\n";
//     } else if (risk === "medium") {
//       result += "- SIP in Balanced Mutual Funds\n- NPS (National Pension Scheme)\n- Large Cap Mutual Funds\n";
//     } else {
//       result += "- Nifty 50 Index Funds\n- Direct Equity\n- Sectoral Mutual Funds\n";
//     }

//     if (years >= 5) {
//       result += "- Consider long-term options like ELSS, ULIPs, or Real Estate\n";
//     } else {
//       result += "- Focus on short-term debt funds or recurring deposits\n";
//     }

//     setSuggestion(result);
//     speakSuggestion(result);
//   };

//   const speakSuggestion = (text) => {
//     const utterance = new SpeechSynthesisUtterance(text);
//     utterance.lang = "en-IN";
//     window.speechSynthesis.speak(utterance);
//   };

//   const images = [
//     {
//       src: "https://image.freepik.com/free-vector/investment-infographics-set_1284-7733.jpg",
//       alt: "Investment Infographics Set",
//     },
//     {
//       src: "https://static.vecteezy.com/system/resources/previews/000/469/203/original/investment-infographics-set-vector.jpg",
//       alt: "Investment Infographics Vecteezy",
//     },
//     {
//       src: "https://venngage-wordpress.s3.amazonaws.com/uploads/2021/08/Investment-Infographic-Investment-ROI-Process.png",
//       alt: "Investment ROI Process",
//     },
//   ];

//   const videos = [
//     {
//       title: "How to Invest for Beginners in 2025",
//       url: "https://www.youtube.com/embed/Ay4fmZdZqJE",
//     },
//     {
//       title: "Become Rich in 2025? 10 Smart Investment Tips",
//       url: "https://www.youtube.com/embed/IOPKsuUrUvw",
//     },
//     {
//       title: "Stock Market for Beginners 2025/2026",
//       url: "https://www.youtube.com/embed/bb6_M_srMBk",
//     },
//   ];

//   const blogs = [
//     {
//       title: "18 Best Investing Blogs Of 2025 – The College Investor",
//       url: "https://thecollegeinvestor.com/15601/the-best-investing-blogs/",
//     },
//     {
//       title: "100 Best Investment Blogs and Websites – Feedspot",
//       url: "https://blog.feedspot.com/investment_blogs/",
//     },
//     {
//       title: "Top 60 Finance and Investing Blogs – Snippet Finance",
//       url: "https://snippet.finance/top-60-finance-and-investing-blogs-in-2025/",
//     },
//   ];

//   const links = [
//     {
//       label: "LIC Endowment Plans",
//       url: "https://licindia.in/Endowment-Plans",
//     },
//     {
//       label: "Groww Nifty 50 Index Fund",
//       url: "https://groww.in/mutual-funds/groww-nifty-50-index-fund-direct-growth",
//     },
//     {
//       label: "Live Nifty 50 Index on Groww",
//       url: "https://groww.in/indices/nifty",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200 text-gray-900 p-6">
//       <h1 className="text-4xl font-bold text-blue-700 mb-6">📊 Investment Suggestions</h1>

//       {/* AI Input Form */}
//       <div className="bg-white rounded-xl shadow-md p-6 border border-blue-200 mb-8">
//         <h2 className="text-2xl font-semibold text-blue-700 mb-4">💡 Get Personalized Suggestions</h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           <input
//             type="number"
//             placeholder="Investment Amount (₹)"
//             value={amount}
//             onChange={(e) => setAmount(e.target.value)}
//             className="p-3 border rounded"
//           />
//           <input
//             type="number"
//             placeholder="Time Horizon (Years)"
//             value={years}
//             onChange={(e) => setYears(e.target.value)}
//             className="p-3 border rounded"
//           />
//           <select
//             value={risk}
//             onChange={(e) => setRisk(e.target.value)}
//             className="p-3 border rounded"
//           >
//             <option value="low">Low Risk</option>
//             <option value="medium">Medium Risk</option>
//             <option value="high">High Risk</option>
//           </select>
//         </div>
//         <button
//           onClick={handleSuggest}
//           className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
//         >
//           🔍 Suggest Investments
//         </button>

//         {suggestion && (
//           <div className="mt-6 bg-blue-50 border border-blue-200 p-4 rounded">
//             <h3 className="font-semibold mb-2">📢 AI Suggestion:</h3>
//             <pre className="whitespace-pre-wrap">{suggestion}</pre>
//           </div>
//         )}
//       </div>

//       {/* Direct Links */}
//       <h2 className="text-2xl font-semibold text-blue-700 mb-4">🔗 Explore Platforms</h2>
//       <ul className="list-disc pl-6 space-y-2 mb-10">
//         {links.map((link, index) => (
//           <li key={index}>
//             <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
//               {link.label}
//             </a>
//           </li>
//         ))}
//       </ul>

//       {/* Infographic Images */}
//       <h2 className="text-2xl font-semibold text-blue-700 mb-4">🖼️ Investment Infographics</h2>
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
//         {images.map((img, index) => (
//           <div key={index} className="bg-white rounded-lg shadow-md p-4">
//             <img src={img.src} alt={img.alt} className="w-full rounded" />
//             <p className="mt-2 text-center text-sm font-medium">{img.alt}</p>
//           </div>
//         ))}
//       </div>

//       {/* Voice-Based AI Videos */}
//       <h2 className="text-2xl font-semibold text-blue-700 mb-4">🎧 Expert Voice Guides</h2>
//       <div className="space-y-6 mb-10">
//         {videos.map((video, index) => (
//           <div key={index} className="bg-white rounded-lg shadow-md p-4">
//             <h3 className="text-lg font-semibold mb-2">{video.title}</h3>
//             <iframe
//               width="100%"
//               height="315"
//               src={video.url}
//               title={video.title}
//               frameBorder="0"
//               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//               allowFullScreen
//             ></iframe>
//           </div>
//         ))}
//       </div>

//       {/* Blog Links */}
//       <h2 className="text-2xl font-semibold text-blue-700 mb-4">📝 Top Investment Blogs</h2>
//       <ul className="list-disc pl-6 space-y-2">
//         {blogs.map((blog, index) => (
//           <li key={index}>
//             <a href={blog.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
//               {blog.title}
//             </a>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";

export default function InvestmentSuggestions() {
  const [amount, setAmount] = useState("");
  const [years, setYears] = useState("");
  const [risk, setRisk] = useState("medium");
  const [suggestion, setSuggestion] = useState("");
  const [videos, setVideos] = useState([]);

  // Randomize videos on each load
  useEffect(() => {
    const allVideos = [
      "Ay4fmZdZqJE",
      "IOPKsuUrUvw",
      "bb6_M_srMBk",
      "a0_-xUE12ew",
      "gMyVHBhDvz4",
      "CC6IxGsdrLE",
      "lNdOtlpmH5U",
    ];
    const shuffled = allVideos.sort(() => 0.5 - Math.random()).slice(0, 3);
    setVideos(shuffled);
  }, []);

  // const handleSuggest = async () => {
  //   // Mocked AI logic (replace with API call)
  //   let result = "Based on your inputs, we suggest:\n";

  //   if (risk === "low") {
  //     result += "- LIC Endowment Plans\n- PPF\n- Fixed Deposits\n";
  //   } else if (risk === "medium") {
  //     result += "- SIP in Balanced Mutual Funds\n- NPS\n- Large Cap Funds\n";
  //   } else {
  //     result += "- Nifty 50 Index Funds\n- Direct Equity\n- Sectoral Mutual Funds\n";
  //   }

  //   if (years >= 5) {
  //     result += "- Consider ELSS, ULIPs, or Real Estate\n";
  //   } else {
  //     result += "- Focus on short-term debt funds or recurring deposits\n";
  //   }

  //   setSuggestion(result);
  //   speakSuggestion(result);
  // };

  const handleSuggest = async () => {
  try {
    const response = await fetch("http://localhost:5000/api/suggest", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        symbol: "AAPL", // You can make this dynamic with an input field
        years,
        risk,
      }),
    });

    const data = await response.json();
    let result = `📈 Alpha Vantage Suggestion:\n\n`;
    result += `- Stock Trend: ${
      data.latest > data.previous ? "Upward 📈" : "Downward 📉"
    }\n`;
    result += `- Latest Close: ₹${data.latest}\n`;
    result += `- Previous Close: ₹${data.previous}\n\n`;
    result += `💡 Suggestion: ${data.suggestion}`;

    setSuggestion(result);
    speakSuggestion(result);
  } catch (error) {
    setSuggestion("Error fetching data. Please try again.");
  }
};



  const speakSuggestion = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-IN";
    window.speechSynthesis.speak(utterance);
  };

  const links = [
    {
      label: "LIC Endowment Plans",
      url: "https://licindia.in/Endowment-Plans",
    },
    {
      label: "Groww Nifty 50 Index Fund",
      url: "https://groww.in/mutual-funds/groww-nifty-50-index-fund-direct-growth",
    },
    {
      label: "Live Nifty 50 Index on Groww",
      url: "https://groww.in/indices/nifty",
    },
  ];

  const blogs = [
    {
      title: "18 Best Investing Blogs Of 2025 – The College Investor",
      url: "https://thecollegeinvestor.com/15601/the-best-investing-blogs/",
    },
    {
      title: "100 Best Investment Blogs – Feedspot",
      url: "https://blog.feedspot.com/investment_blogs/",
    },
    {
      title: "Top 60 Finance Blogs – Snippet Finance",
      url: "https://snippet.finance/top-60-finance-and-investing-blogs-in-2025/",
    },
  ];

  const images = [
    {
      src: "https://image.freepik.com/free-vector/investment-infographics-set_1284-7733.jpg",
      alt: "Investment Infographics Set",
    },
    {
      src: "https://static.vecteezy.com/system/resources/previews/000/469/203/original/investment-infographics-set-vector.jpg",
      alt: "Investment Infographics Vecteezy",
    },
    {
      src: "https://venngage-wordpress.s3.amazonaws.com/uploads/2021/08/Investment-Infographic-Investment-ROI-Process.png",
      alt: "Investment ROI Process",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200 text-gray-900 p-6">
      <h1 className="text-4xl font-bold text-blue-700 mb-6">
        📊 Investment Suggestions
      </h1>

      {/* AI Input Form */}
      <div className="bg-white rounded-xl shadow-md p-6 border border-blue-200 mb-8">
        <h2 className="text-2xl font-semibold text-blue-700 mb-4">
          💡 Get Personalized Suggestions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="number"
            placeholder="Investment Amount (₹)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="p-3 border rounded"
          />
          <input
            type="number"
            placeholder="Time Horizon (Years)"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            className="p-3 border rounded"
          />
          <select
            value={risk}
            onChange={(e) => setRisk(e.target.value)}
            className="p-3 border rounded"
          >
            <option value="low">Low Risk</option>
            <option value="medium">Medium Risk</option>
            <option value="high">High Risk</option>
          </select>
        </div>
        <button
          onClick={handleSuggest}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          🔍 Suggest Investments
        </button>

        {suggestion && (
          <div className="mt-6 bg-blue-50 border border-blue-200 p-4 rounded">
            <h3 className="font-semibold mb-2">📢 AI Suggestion:</h3>
            <pre className="whitespace-pre-wrap">{suggestion}</pre>
          </div>
        )}
      </div>

      {/* Direct Links */}
      <h2 className="text-2xl font-semibold text-blue-700 mb-4">
        🔗 Explore Platforms
      </h2>
      <ul className="list-disc pl-6 space-y-2 mb-10">
        {links.map((link, index) => (
          <li key={index}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      {/* Infographic Images */}
      <h2 className="text-2xl font-semibold text-blue-700 mb-4">
        🖼️ Investment Infographics
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {images.map((img, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-4">
            <img src={img.src} alt={img.alt} className="w-full rounded" />
            <p className="mt-2 text-center text-sm font-medium">{img.alt}</p>
          </div>
        ))}
      </div>

      {/* Dynamic YouTube Videos */}
      <h2 className="text-2xl font-semibold text-blue-700 mb-4">
        🎧 Expert Voice Guides
      </h2>
      <div className="space-y-6 mb-10">
        {videos.map((id, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-4">
            <iframe
              width="100%"
              height="315"
              src={`https://www.youtube.com/embed/${id}`}
              title={`Investment Video ${index + 1}`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        ))}
      </div>

      {/* Blog Links */}
      <h2 className="text-2xl font-semibold text-blue-700 mb-4">
        📝 Top Investment Blogs
      </h2>
      <ul className="list-disc pl-6 space-y-2">
        {blogs.map((blog, index) => (
          <li key={index}>
            <a
              href={blog.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              {blog.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
