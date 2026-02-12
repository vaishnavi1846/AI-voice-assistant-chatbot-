
import React, { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';

const ASSISTANT_NAME = "cyberbot";
const GEMINI_API_KEY = ""; 

const cyberbot = () => {
  const [messages, setMessages] = useState([]);
  const [textInput, setTextInput] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [showIntro, setShowIntro] = useState(true);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [HindiVoice, setHindiVoice] = useState(null);
  const [chatHistory, setChatHistory] = useState([
    { role: "system", content: "You are CyberBot a cybersecurity expert who explains threats, solutions, and digital hygiene in clear and simple language, switching between English and Hindi as needed." }
  ]);
  const [isListening, setIsListening] = useState(false);
  const topics = ["phishing", "malware", "ransomware", "social_engineering", "network_attacks"];


  const chatEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const synth = window.speechSynthesis;
  const voicesRef = useRef([]);
  const isProcessingRef = useRef(false);
  const isRecognizingRef = useRef(false);
  const wasManuallyStopped = useRef(false);
  const utterance = new SpeechSynthesisUtterance();




  const isDark = theme === "dark";
  let chatCount = 0;
  

  const addMessage = (sender, text) => {
    setMessages((prev) => [...prev, { sender, text }]);
  };

  const speak = (text) => {
    addMessage(ASSISTANT_NAME, text);

    if (!speechSupported) return;

    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) {
        console.error("No voices loaded yet!");
        return;
      }
      const cleanText = (text) => {
        return text.replace(/[*\/:;,.()"'`^]/g, "");  
      };
      
      const utterance = new SpeechSynthesisUtterance(cleanText(text));
      const commonVoice = voices.find((v) => v.name === "Google हिन्दी");
  
      if (commonVoice) {
        utterance.voice = commonVoice;
      } else {
   
        utterance.voice = voices.find((v) => v.lang.startsWith("en")) || voices[0];
      }
      
    
   const hindiVoice = voices.find((voice) => voice.name === "Google हिन्दी");
   const englishVoice = voices.find((voice) => voice.lang.startsWith("en"));

  
  const isHindi = /[\u0900-\u097F]/.test(text); 

  if (isHindi && hindiVoice) {
    utterance.voice = hindiVoice;
  } else if (englishVoice) {
    utterance.voice = englishVoice;
  } else if (isHindi) {
    utterance.voice = voices.find((v) => v.lang === "hi-IN"); 
  } else {
    utterance.voice = voices.find((v) => v.lang.startsWith("en")); 
  }

  utterance.rate = 0.95;
  utterance.pitch = 1;

  window.speechSynthesis.cancel(); 
  window.speechSynthesis.speak(utterance);

  setIsSpeaking(true);
  isProcessingRef.current = true;

  utterance.onend = () => {
    setIsSpeaking(false);
    isProcessingRef.current = false;
    setTimeout(() => {
      try {
        if (recognitionRef.current && !isProcessingRef.current) {
          recognitionRef.current.start();
        }
      } catch (e) {
        console.error("Restart error:", e);
      }
    }, 500);
  };
};
  const queryGemini = async (prompt) => {
    if (!GEMINI_API_KEY) {
      console.error("Missing Gemini API Key!");
      return "Sorry, the assistant is not configured yet.";
    }
    const fullChat = chatHistory
    .map(msg => `${msg.role === "user" ? "User" : "Assistant"}: ${msg.content}`)
    .join('\n') 
    + `\nUser: ${prompt}`;

    const now = new Date();
    const payload = {
      contents: [
        {
          parts: [
            {
              text: `
                ${fullChat}
                Your main tasks are:
                 - here is chatcount ${chatCount} if chatcount > 0 then don't greet.
                 - Assist  here to help you decode threats, secure your systems, and navigate the world of cybersecurity with confidence.
                 - Your name is cyberbot
                 - keep responses not very short but sweet.
                 - dont read symbols like (,) (.) (/) (:) (;) (,) (") (') (^) (^) *.
                 - prompts with answers in more than 20 words should be in bullet points.
                 - Respond in the same language as the user’s question.
                 - If the question is in Hindi, reply only in Hindi.
                 -If the user asks in Hindi, respond in Hindi.
                 -Answer the user's question in Hindi using the Devanagari script, not Hinglish when asked to answer in hindi"
                 - answer in the format of heading, subheading and points.
                 

                 - If the question is in English, reply only in English.
          
                 - Answer the user's questions clearly and conversationally.
                 -Follow these response rules:
                   - Break long responses into short, easy-to-follow sentences.
                   - Avoid large paragraphs.
                   - Use line breaks when appropriate.
                   - Use bullet points for lists or multiple items.
                 - Add slight variation to sound natural, like a human talking.
                 - Use an engaging tone: don't sound like a textbook.
                 
                 
                 
                Important Time Rule:
                 - Current time: ${now.getHours()}:${now.getMinutes()}, Date: ${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}
                 - If the user asks for anything else related to time, do respond.

                Behaviors:
                 - Be polite and clear.
                 Speak in short, conversational sentences, like you're talking to someone — not like a textbook. 
                 Avoid lists, stars (*), headings, or markdown. 
                 dont use symbols like # or * as bullet points or headings.

                 Instead:
            
                 - Keep replies simple, clear, and spoken.
                 - Avoid repeating the question in your answer.
                 - Use natural transitions, like "Well", "Sure", "Basically", "Alright", etc.
                 -use emojis when relevant. 
                 - dont repeat the line "Hello there! I'm cyberbot, your personal cyber assistant, ready to help you with any cyber related problems" until there are greeting word in the prompt like hi helllo hey etc.
                  - answer long questions(more than 20 words) in points.
                  - use numbers or letters for points instead of symbols like * or #.
                  Now answer this:
                  User prompt: ${prompt}
              `
            },
          ],
        },
      ],
    };

    chatCount++;
   
    
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );
const res = await fetch("http://localhost:5000/api/shodan/1.1.1.1");
const data = await res.json();
console.log(data);

if (response.ok) {
  const data = await response.json();
        console.log("Gemini API Response:", data); 

        return data.candidates?.[0]?.content?.parts[0]?.text || "Sorry, I couldn't understand that.";
      } else {
        console.error("API Error:", response.status);
        return  "Sorry, I couldn't get a response.";
      }
   } catch (error) {
  console.error("FULL FETCH ERROR:", error);
  return `Network error occurred: ${error.message}`;
}


  const handleCommand = async (cmd) => {
    cmd = cmd.toLowerCase();
    if (!cmd) return;

    addMessage("You", cmd);  
    setChatHistory(prev => [...prev, { role: "user", content: cmd }]);   

    isProcessingRef.current = true;

    try {
      if (cmd.includes("open youtube")) {
        speak("Opening YouTube");
        window.open("https://www.youtube.com/");
      } else if (cmd.includes("open google")) {
        speak("Opening Google");
        window.open("https://www.google.com/");
      } else if (cmd.includes("exit") || cmd.includes("stop")) {
        speak("Stopping voice assistant. Goodbye!");
        recognitionRef.current?.stop();
      } else {
        const reply = await queryGemini(cmd);
        speak(reply);
        setChatHistory(prev => [...prev, { role: "assistant", content: reply }]); 
      }
    } finally {
     
    }
  };
  
  
  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
  };
  const handleTextSubmit = async (event) => {
    event.preventDefault();
    stopSpeaking(); 
    if (textInput.trim() === "") return;
    
    await handleCommand(textInput);
    setTextInput("");
  };

 const toggleMic = () => {
  try {
    if (recognitionRef.current) {
      wasManuallyStopped.current = true; // <- mark as manual
       isProcessingRef.current = false;
       isRecognizingRef.current = false;
       recognitionRef.current.abort(); // safer than stop() in some cases
       stopSpeaking(); 
      setTimeout(() => {
        wasManuallyStopped.current = false; // allow auto again
        recognitionRef.current.start();
        addMessage(ASSISTANT_NAME, "Listening again...");
      }, 1000);
    }
  } catch (e) {
    console.error("Mic toggle failed:", e);
  }
};

useEffect(() => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition || !window.speechSynthesis) {
    setSpeechSupported(false);
    addMessage(ASSISTANT_NAME, "Voice features are not supported in this browser.");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "en-US";
   recognition.onerror = (event) => {
    console.error("Speech Recognition Error:", event.error);
    setMessages((prev) => [
      ...prev,
      { role: "system", content: `Error: ${event.error}` },
    ]);
  };
  recognition.interimResults = false;
  recognition.continuous = false;

  const synth = window.speechSynthesis;
  

  const loadVoices = () => {
  let attempts = 0;
  const interval = setInterval(() => {
    voicesRef.current = synth.getVoices();
    if (voicesRef.current.length > 0 || attempts > 10) {
      clearInterval(interval);
    }
    attempts++;
  }, 200);
};

  loadVoices();
  synth.onvoiceschanged = loadVoices;

  recognition.onstart = () => {
    isRecognizingRef.current = true;
  };

  utterance.onend = () => {
  setIsSpeaking(false);
  isProcessingRef.current = false;

  if (recognitionRef.current && !wasManuallyStopped.current) {
    setTimeout(() => {
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.error("Restart error:", e);
      }
    }, 500);
  }
};


  recognition.onresult = (event) => {
    if (isProcessingRef.current) return;
    const lastResult = event.results[event.results.length - 1];
    if (lastResult.isFinal) {
      const cmd = lastResult[0].transcript.trim();
      if (cmd) {
        handleCommand(cmd);
      }
    }
  };

 recognition.onerror = (event) => {
  console.error("Speech recognition error:", event.error);

  if (event.error === "aborted") {
    addMessage("Error", "Voice input aborted."); // No retry here
  } else if (event.error === "no-speech") {
    addMessage("Error", "No speech detected.");
  } else {
    addMessage("Error", `Speech recognition error: ${event.error}`);
  }
};



  // Start recognition
  try {
    synth.cancel();
    recognition.start();
  } catch (e) {
    console.error("Initial start error:", e.message);
  }

  recognitionRef.current = recognition;

  return () => {
    try {
      recognition.stop();
      isRecognizingRef.current = false;
      synth.cancel();
      synth.onvoiceschanged = null;
    } catch (e) {
      console.error("Cleanup error:", e.message);
    }
  };
}, []);



  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (showIntro) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black text-white z-50">
        <h1 className="text-4xl font-bold tracking-wide uppercase">
          Initializing cyberbot...
        </h1>
      </div>
    );
  }

  return (
    <div className={`font-sans max-w-full mx-auto p-6 pb-28 relative min-h-screen transition-colors ${isDark ? "bg-gray-950 text-white" : "bg-white text-gray-900"}`}>
      <div className="flex justify-center gap-4 mt-6">
        <button onClick={() => setShowChat(true)} className={`px-6 py-3 rounded-md border ${isDark ? "border-white text-white" : "border-black text-black"} transition-all duration-200`}>
          Chat
        </button>
        <button onClick={() => setShowChat(false)} className={`px-6 py-3 rounded-md border ${isDark ? "border-white text-white" : "border-black text-black"} transition-all duration-200`}>
          Home
        </button>
        <button onClick={() => setTheme(prev => (prev === "dark" ? "light" : "dark"))} className={`px-6 py-3 rounded-md border ${isDark ? "border-white text-white" : "border-black text-black"} transition-all duration-200`}>
           {theme === "dark" ? "Light" : "Dark"} Mode
        </button>
      </div>

      {showChat ? (
  <div className={`p-6 rounded-lg mt-8 shadow-lg border ${isDark ? "bg-gray-900 text-white border-cyan-500/30" : "bg-gray-100 text-black border-gray-300/50"}`}>
    {messages.map((msg, idx) => (
      <div key={idx} className="mb-3 animate-fade-in">
        <strong className="text-cyan-500">{msg.sender}:</strong>
        <div style={{ whiteSpace: 'pre-wrap' }}>
          {msg.sender === 'assistant' ? (
            <ReactMarkdown className="prose prose-sm max-w-none">
              {msg.text}
            </ReactMarkdown>
          ) : (
            <p>{msg.text}</p>
          )}
        </div>
      </div>
    ))}
    <div ref={chatEndRef} />
  </div>
) : (
  <div className="flex justify-center items-center mt-40 h-[200px]">
    <div className={`w-24 h-24 rounded-full ${isDark ? "bg-white" : "bg-black"} ${isSpeaking ? "animate-ping" : ""}`} />
  </div>
)}


      <form onSubmit={handleTextSubmit}>
        <div className={`fixed bottom-0 left-0 right-0 px-6 py-4 border-t flex items-center gap-4 z-50 ${isDark ? "bg-gray-950 border-cyan-500/10" : "bg-white border-gray-300/50"}`}>
          <input
            type="text"
            placeholder="Type your message..."
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            className={`flex-1 px-4 py-2 rounded-md border focus:outline-none focus:ring-2 transition-all duration-200 ${isDark ? "bg-gray-800 text-white border-gray-300 focus:ring-cyan-400" : "bg-gray-200 text-black border-gray-300 focus:ring-cyan-400"}`}
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-md bg-cyan-500 text-white font-semibold hover:bg-cyan-600 transition-all duration-200"
          >
            Send
          </button>
          <button   onClick={() => window.speechSynthesis.cancel()}className="px-4 py-2 rounded-md bg-cyan-500 text-white font-semibold hover:bg-cyan-600 transition-all duration-200">
            Stop Speaking
           </button>
         <button onClick={toggleMic} className="px-4 py-2 rounded-md bg-cyan-500 text-white font-semibold hover:bg-cyan-600 transition-all duration-200">
          🎙️ Mic
          </button>



        </div>
      </form>
    </div>
  );
};

export default cyberbot;