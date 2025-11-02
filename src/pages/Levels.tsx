import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MessageCircle } from "lucide-react";

const Levels = () => {
  // ---------------- STREAK TRACKER ----------------
  const TOTAL_DAYS = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();
  const [streakData, setStreakData] = useState<any[]>([]);
  const [currentStreak, setCurrentStreak] = useState(0);

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("streakData") || "null");
    const savedStreak = JSON.parse(localStorage.getItem("currentStreak") || "null");

    if (savedData && savedData.length === TOTAL_DAYS) {
      setStreakData(savedData);
      setCurrentStreak(savedStreak);
    } else {
      const defaultData = Array(TOTAL_DAYS).fill({ learned: false });
      setStreakData(defaultData);
      localStorage.setItem("streakData", JSON.stringify(defaultData));
      localStorage.setItem("currentStreak", JSON.stringify(0));
    }
  }, []);

  const markTodayAsLearned = () => {
    const todayIndex = new Date().getDate() - 1;
    let updatedData = [...streakData];
    updatedData[todayIndex] = { learned: true };
    const newStreak = calculateStreak(updatedData);
    setStreakData(updatedData);
    setCurrentStreak(newStreak);
    localStorage.setItem("streakData", JSON.stringify(updatedData));
    localStorage.setItem("currentStreak", JSON.stringify(newStreak));
  };

  const calculateStreak = (data: any[]) => {
    let count = 0;
    for (let i = data.length - 1; i >= 0; i--) {
      if (data[i].learned) count++;
      else break;
    }
    return count;
  };

  const resetStreak = () => {
    const resetData = Array(TOTAL_DAYS).fill({ learned: false });
    setStreakData(resetData);
    setCurrentStreak(0);
    localStorage.setItem("streakData", JSON.stringify(resetData));
    localStorage.setItem("currentStreak", JSON.stringify(0));
  };

  const getEmojiForDay = (day: any) => (day.learned ? "😊" : "😢");

  // ---------------- CHATBOT ----------------
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<any[]>(() => {
    const saved = localStorage.getItem("chatMessages");
    return saved ? JSON.parse(saved) : [
      { sender: "bot", text: "👋 Hi! I’m AlgoBot. Click a button below to get started!" },
    ];
  });
  const chatEndRef = useRef<HTMLDivElement>(null);

  const QUICK_RESPONSES = [
    { label: "Roadmap", value: "roadmap" },
    { label: "Learning Path", value: "learning path" },
    { label: "Beginner Tips", value: "beginner" },
    { label: "Sorting Algorithms", value: "sorting" },
    { label: "Searching Algorithms", value: "searching" },
    { label: "Data Structures", value: "data structures" },
  ];

  const handleQuickResponse = (value: string) => {
    let reply = "I am not sure about that. Try another option.";

    switch (value) {
      case "roadmap":
      case "learning path":
        reply = `📌 Roadmap to learn DSA effectively:
1️⃣ Basics: Learn a programming language (Python/C++/Java)
2️⃣ Arrays & Strings: Basics & simple problems
3️⃣ Recursion: Understand recursion
4️⃣ Sorting & Searching: Bubble, Selection, Merge, Quick, Binary Search
5️⃣ Data Structures: Stack, Queue, Linked List
6️⃣ Advanced DS: Trees, Graphs, Heaps, Hashing
7️⃣ Algorithms: BFS, DFS, DP, Greedy
8️⃣ Practice: Solve problems on LeetCode, Codeforces
9️⃣ Projects: Apply DSA in small projects to reinforce learning`;
        break;
      case "beginner":
        reply = `👶 Beginner Tips:
- Start with Python or C++
- Understand variables, loops, conditionals
- Solve simple problems daily
- Visualize each step`;
        break;
      case "sorting":
        reply = `📊 Sorting Algorithms:
- Bubble Sort
- Selection Sort
- Insertion Sort
- Merge Sort
- Quick Sort
Visualize these to understand comparisons and swaps.`;
        break;
      case "searching":
        reply = `🔍 Searching Algorithms:
- Linear Search
- Binary Search
- BFS/DFS for graphs
Practice problems help understanding.`;
        break;
      case "data structures":
        reply = `🗄️ Data Structures:
- Arrays & Strings
- Stack & Queue
- Linked List
- Trees & Graphs
Master these step by step.`;
        break;
    }

    const botMessage = { sender: "bot", text: reply };
    const userMessage = { sender: "user", text: value };

    setMessages((prev) => {
      const newMessages = [...prev, userMessage, botMessage];
      localStorage.setItem("chatMessages", JSON.stringify(newMessages));
      return newMessages;
    });
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ---------------- PAGE UI ----------------
  return (
    <div className="min-h-screen bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>

        <h1 className="text-4xl sm:text-5xl font-bold text-center mb-4">
          Choose Your Learning Path
        </h1>
        <p className="text-xl text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Select your skill level to start visualizing algorithms tailored to your experience
        </p>

        {/* 🟢 MONTHLY STREAK TRACKER */}
        <div className="bg-gray-50 p-6 rounded-2xl mb-12 shadow-md max-w-3xl mx-auto">
          <h2 className="text-xl font-semibold mb-4 text-center">Monthly Learning Streak</h2>
          <div className="grid grid-cols-7 gap-2">
            {streakData.map((day, index) => (
              <div
                key={index}
                className={`flex flex-col items-center justify-center w-10 h-12 border rounded-lg ${
                  day.learned ? "bg-green-200/80" : "bg-gray-200/30"
                }`}
              >
                <span className="text-xs font-medium">{index + 1}</span>
                <span className="text-lg">{getEmojiForDay(day)}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-md mt-3">
            Streak: <span className="font-bold">{currentStreak}</span> days
          </p>
          <div className="flex justify-center gap-3 mt-3">
            <Button className="bg-blue-500 text-white px-4 py-2 text-md rounded" onClick={markTodayAsLearned}>
              Mark Today
            </Button>
            <Button className="bg-red-500 text-white px-4 py-2 text-md rounded" onClick={resetStreak}>
              Reset
            </Button>
          </div>
        </div>

        {/* 🧩 LEVELS GRID */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* BEGINNER */}
          <Link to="/levels/beginner" className="group">
            <div className="relative bg-beginner-card border-2 border-beginner-primary/30 rounded-3xl p-8 h-full hover:border-beginner-primary transition-all duration-500 hover:-translate-y-3">
              <div className="absolute top-0 right-0 w-32 h-32 bg-beginner-primary/10 rounded-full blur-3xl" />
              <div className="relative">
                <h2 className="text-3xl font-bold text-beginner-primary mb-2">Beginner</h2>
                <p className="text-sm text-beginner-primary/70 font-medium">FOUNDATIONAL CONCEPTS</p>
                <p className="text-beginner-text/80 mb-6 leading-relaxed">
                  Start your coding journey with playful animations that bring basic programming concepts to life.
                </p>
                <Button className="w-full bg-beginner-primary hover:bg-beginner-primary/90 text-white rounded-xl">
                  Start Learning
                </Button>
              </div>
            </div>
          </Link>

          {/* INTERMEDIATE */}
          <Link to="/levels/intermediate" className="group">
            <div className="relative bg-intermediate-card border-2 border-intermediate-primary/30 rounded-3xl p-8 h-full hover:border-intermediate-primary transition-all duration-500 hover:-translate-y-3">
              <div className="absolute top-0 right-0 w-32 h-32 bg-intermediate-primary/10 rounded-full blur-3xl" />
              <div className="relative">
                <h2 className="text-3xl font-bold text-intermediate-primary mb-2">Intermediate</h2>
                <p className="text-sm text-intermediate-primary/70 font-medium">CORE DSA TOPICS</p>
                <p className="text-intermediate-text/80 mb-6 leading-relaxed">
                  Master essential data structures and algorithms with structured, step-by-step visualizations.
                </p>
                <Button className="w-full bg-intermediate-primary hover:bg-intermediate-primary/90 text-white rounded-xl">
                  Explore Algorithms
                </Button>
              </div>
            </div>
          </Link>

          {/* ADVANCED */}
          <Link to="/levels/advanced" className="group">
            <div className="relative bg-advanced-card border-2 border-advanced-neon-cyan/30 rounded-3xl p-8 h-full hover:border-advanced-neon-cyan transition-all duration-500 hover:-translate-y-3">
              <div className="absolute top-0 right-0 w-32 h-32 bg-advanced-neon-cyan/10 rounded-full blur-3xl" />
              <div className="relative">
                <h2 className="text-3xl font-bold text-indigo-400 mb-2">Advanced</h2>
                <p className="text-sm text-advanced-neon-cyan/70 font-medium">COMPLEX ALGORITHMS</p>
                <p className="text-advanced-text/80 mb-6 leading-relaxed">
                  Conquer complex algorithms with graph animations, dynamic programming, and real-time complexity analysis.
                </p>
                <Button className="w-full bg-advanced-neon-cyan hover:bg-advanced-neon-cyan/90 text-white rounded-xl">
                  Master Algorithms
                </Button>
              </div>
            </div>
          </Link>
        </div>
      </div>

      {/* 💬 Floating Chatbot */}
      <div className="fixed bottom-6 right-6">
        {isChatOpen ? (
          <div className="bg-white shadow-xl rounded-2xl w-80 h-96 flex flex-col border border-gray-200">
            <div className="bg-blue-600 text-white px-4 py-2 rounded-t-2xl flex justify-between items-center">
              <span className="font-semibold">AlgoBot 🤖</span>
              <button onClick={() => setIsChatOpen(false)} className="text-sm text-gray-200 hover:text-white">✕</button>
            </div>

            {/* Chat messages */}
            <div className="flex-1 p-3 overflow-y-auto space-y-2">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`px-3 py-2 rounded-lg text-sm ${
                    msg.sender === "bot"
                      ? "bg-gray-100 text-gray-800 self-start"
                      : "bg-blue-500 text-white self-end ml-auto"
                  } max-w-[80%]`}
                >
                  {msg.text}
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Quick reply buttons */}
            <div className="p-2 border-t flex flex-wrap gap-2">
              {QUICK_RESPONSES.map((item) => (
                <Button
                  key={item.value}
                  onClick={() => handleQuickResponse(item.value)}
                  className="text-xs px-2 py-1 bg-gray-200 hover:bg-gray-300 rounded-full"
                >
                  {item.label}
                </Button>
              ))}
            </div>
          </div>
        ) : (
          <Button
            onClick={() => setIsChatOpen(true)}
            className="rounded-full w-14 h-14 bg-blue-600 hover:bg-blue-700 shadow-lg"
          >
            <MessageCircle size={22} />
          </Button>
        )}
      </div>
    </div>
  );
};

export default Levels;
