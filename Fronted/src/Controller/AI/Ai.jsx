import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  Sparkles,
  Send,
  Bot,
  X,
  Trash2,
  Wrench,
  MapPin,
  Star,
  ArrowRight,
  Loader2,
  AlertTriangle,
  Lightbulb,
  Search,
  ShieldCheck,
  Refrigerator,
  MessageCircle,
} from "lucide-react";

import { analyzeProblemThunk } from "../../Store/Ai/AiApi";

export const Ai = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { aiLoading } = useSelector((state) => state.AiReducer);

  const [problem, setProblem] = useState("");
  const [showAI, setShowAI] = useState(false);
  const [chatHistory, setChatHistory] = useState([]);
  const [isLocating, setIsLocating] = useState(false);

  const chatEndRef = useRef(null);
  const inputRef = useRef(null);

  const isBusy = aiLoading || isLocating;

  const quickQuestions = [
    "My fridge is not cooling",
    "Washing machine is making noise",
    "My AC is not working",
    "Find a mechanic near me",
  ];

  // Auto scroll to latest message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [chatHistory, isBusy]);

  // Focus input when AI opens
  useEffect(() => {
    if (showAI) {
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [showAI]);

  const safeArray = (value) => (Array.isArray(value) ? value : []);

  // Add AI message
  const addAIMessage = (text, data = null) => {
    setChatHistory((prev) => [
      ...prev,
      {
        role: "ai",
        text,
        data,
        mechanics: [],
        mechanicCount: 0,
      },
    ]);
  };

  // Check greeting
  const isGreeting = (message) =>
    /^(hi+|hello+|hey+|good morning|good afternoon|good evening|how are you|thanks|thank you)[!.?\s]*$/i.test(
      message.trim(),
    );

  // Clear conversation
  const clearChat = () => {
    if (isBusy) return;

    setChatHistory([]);
    setProblem("");
  };

  // Suggestion click = Direct message send
  const useSuggestion = (question) => {
    if (!question || isBusy) return;

    setProblem("");
    processMessage(question);
  };

  // Input form submit
  const handleAnalyze = (e) => {
    e?.preventDefault();

    const message = problem.trim();

    if (!message || isBusy) return;

    processMessage(message);
  };

  // Main message processing
  const processMessage = async (message) => {
    if (!message.trim() || isBusy) return;

    // Previous conversation history
    const history = chatHistory.slice(-10).map((chat) => ({
      role: chat.role,
      text: chat.text,
      category: chat.data?.category || null,
      data: chat.data || null,
    }));

    // Add user message
    setChatHistory((prev) => [
      ...prev,
      {
        role: "user",
        text: message,
      },
    ]);

    setProblem("");

    // Greeting response
    if (isGreeting(message)) {
      addAIMessage(
        "Hi! Welcome to FixNear. How can I help you with your appliance today?",
      );
      return;
    }

    // Check browser geolocation
    if (!navigator.geolocation) {
      addAIMessage(
        "Your browser does not support location access. Please use a browser that supports location services.",
      );
      return;
    }

    setIsLocating(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const result = await dispatch(
            analyzeProblemThunk({
              problem: message,
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
              history,
            }),
          );

          if (analyzeProblemThunk.fulfilled.match(result)) {
            const response = result.payload?.ai;

            if (!response) {
              addAIMessage(
                "I couldn't understand the response. Please try again.",
              );
              return;
            }

            setChatHistory((prev) => [
              ...prev,
              {
                role: "ai",
                text: response.summary || "Your request has been processed.",
                data: response,
                mechanics: safeArray(result.payload?.mechanics),
                mechanicCount: result.payload?.mechanicCount || 0,
                message: result.payload?.message || "",
              },
            ]);
          } else {
            addAIMessage(
              result.payload ||
                "Unable to analyse your problem. Please try again.",
            );
          }
        } catch (error) {
          console.error("AI Frontend Error:", error);

          addAIMessage("Something went wrong. Please try again.");
        } finally {
          setIsLocating(false);
        }
      },
      (error) => {
        setIsLocating(false);

        const errorMessage =
          error.code === 1
            ? "Please allow location access so I can find suitable mechanics near you."
            : "Unable to get your location. Please check your location settings and try again.";

        addAIMessage(errorMessage);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      },
    );
  };

  // Render mechanic cards
  const renderMechanics = (chat) => {
    const mechanics = safeArray(chat.mechanics);

    return (
      <div className="mt-4 overflow-hidden rounded-2xl border border-violet-100 bg-white">
        <div className="flex items-center justify-between border-b border-violet-100 bg-violet-50/70 px-3 py-3">
          <div className="flex items-center gap-2">
            <Wrench size={15} className="text-violet-600" />

            <p className="text-xs font-bold text-gray-800">Nearby Mechanics</p>
          </div>

          <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-violet-700">
            {mechanics.length} Found
          </span>
        </div>

        {mechanics.length > 0 ? (
          <div className="max-h-64 space-y-2 overflow-y-auto p-3">
            {mechanics.map((data) => {
              const mechanic = data.mechanic;

              if (!mechanic?._id) return null;

              return (
                <div
                  key={mechanic._id}
                  className="rounded-xl border border-gray-100 p-3 transition hover:border-violet-200 hover:bg-violet-50/30"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h5 className="truncate text-sm font-bold text-gray-800">
                        {mechanic.shopName || "Repair Shop"}
                      </h5>

                      <p className="mt-1 text-xs text-gray-500">
                        {mechanic.user?.name || "Mechanic"}
                      </p>
                    </div>

                    <ShieldCheck
                      size={17}
                      className="shrink-0 text-green-500"
                    />
                  </div>

                  <div className="mt-2 flex flex-wrap gap-3 text-xs text-gray-500">
                    <span>
                      <Star
                        size={13}
                        className="mr-1 inline text-amber-500"
                        fill="currentColor"
                      />

                      {mechanic.rating || 0}
                    </span>

                    {data.distanceKm != null && (
                      <span>
                        <MapPin size={13} className="mr-1 inline" />
                        {Number(data.distanceKm).toFixed(2)} km
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate(`/mechanic-detail/${mechanic._id}`)}
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-2.5 text-xs font-semibold text-white transition hover:bg-violet-700"
                  >
                    View Mechanic Details
                    <ArrowRight size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-4 text-center">
            <MapPin size={24} className="mx-auto text-orange-500" />

            <p className="mt-2 text-xs font-bold text-gray-700">
              No nearby mechanics found
            </p>

            <p className="mt-1 text-[11px] leading-5 text-gray-500">
              We couldn't find an approved and available {chat.data.category}{" "}
              mechanic within 3 km.
            </p>

            <button
              type="button"
              onClick={() =>
                useSuggestion(`Find another ${chat.data.category} mechanic`)
              }
              disabled={isBusy}
              className="mt-3 text-xs font-semibold text-violet-600 hover:text-violet-800 disabled:opacity-50"
            >
              <span className="inline-flex items-center gap-1">
                <Sparkles size={12} />
                Try again
              </span>
            </button>
          </div>
        )}
      </div>
    );
  };

  // Render AI response
  const renderAIResult = (chat) => {
    const ai = chat.data;

    if (!ai) return null;

    const causes = safeArray(ai.possibleCauses);
    const advice = safeArray(ai.advice);
    const suggestions = safeArray(ai.suggestedQuestions);
    const followUps = safeArray(ai.followUpQuestions);

    return (
      <div className="mt-3">
        {ai.category && (
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-violet-100 px-3 py-1 text-[11px] font-bold text-violet-700">
              {ai.category}
            </span>

            {ai.problem?.severity && ai.problem.severity !== "unknown" && (
              <span className="rounded-full bg-orange-50 px-3 py-1 text-[10px] font-semibold text-orange-600">
                {ai.problem.severity} Severity
              </span>
            )}
          </div>
        )}

        {ai.appliance?.name && (
          <div className="mb-3 flex items-center gap-3 rounded-xl border border-violet-100 bg-violet-50/70 p-3">
            <div className="rounded-lg bg-white p-2 text-violet-600">
              <Refrigerator size={18} />
            </div>

            <div>
              <p className="text-[10px] text-gray-500">Appliance</p>

              <p className="text-xs font-bold text-gray-800">
                {ai.appliance.name}
              </p>

              {(ai.appliance.brand || ai.appliance.model) && (
                <p className="mt-0.5 text-[10px] text-gray-500">
                  {[ai.appliance.brand, ai.appliance.model]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              )}
            </div>
          </div>
        )}

        {ai.problemTitle && (
          <h4 className="mb-2 text-sm font-bold text-gray-800">
            {ai.problemTitle}
          </h4>
        )}

        {causes.length > 0 && (
          <div className="mt-3 rounded-xl border border-gray-100 bg-white p-3">
            <p className="mb-2 flex items-center gap-2 text-xs font-bold text-gray-700">
              <Search size={14} className="text-violet-600" />
              Possible Causes
            </p>

            <div className="space-y-2">
              {causes.map((item, index) => (
                <p key={index} className="text-xs leading-5 text-gray-600">
                  • {item}
                </p>
              ))}
            </div>
          </div>
        )}

        {advice.length > 0 && (
          <div className="mt-3 rounded-xl border border-violet-100 bg-violet-50/50 p-3">
            <p className="mb-2 flex items-center gap-2 text-xs font-bold text-gray-700">
              <Lightbulb size={14} className="text-violet-600" />
              AI Suggestions
            </p>

            <div className="space-y-2">
              {advice.map((item, index) => (
                <p key={index} className="text-xs leading-5 text-gray-600">
                  • {item}
                </p>
              ))}
            </div>
          </div>
        )}

        {ai.warning && (
          <div className="mt-3 rounded-xl border border-amber-100 bg-amber-50 p-3">
            <p className="text-xs leading-5 text-amber-700">
              <AlertTriangle size={14} className="mr-1 inline" />
              {ai.warning}
            </p>
          </div>
        )}

        {ai.clarification && (
          <div className="mt-3 rounded-xl border border-blue-100 bg-blue-50 p-3">
            <p className="text-xs font-bold text-blue-800">
              More Information Needed
            </p>

            <p className="mt-1 text-xs leading-5 text-blue-700">
              {ai.clarification}
            </p>
          </div>
        )}

        {ai.needMechanic && ai.category && renderMechanics(chat)}

        {followUps.length > 0 && (
          <div className="mt-3">
            <p className="mb-2 text-[11px] font-bold text-gray-500">
              Help me understand better
            </p>

            <div className="space-y-2">
              {followUps.map((question, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => useSuggestion(question)}
                  disabled={isBusy}
                  className="flex w-full items-center justify-between gap-2 rounded-xl border border-blue-100 bg-blue-50/60 px-3 py-2.5 text-left text-xs text-blue-700 hover:bg-blue-100 disabled:opacity-50"
                >
                  {question}
                  <ArrowRight size={13} />
                </button>
              ))}
            </div>
          </div>
        )}

        {suggestions.length > 0 && (
          <div className="mt-3">
            <p className="mb-2 text-[11px] font-bold text-gray-500">
              You can also ask
            </p>

            <div className="flex flex-wrap gap-2">
              {suggestions.map((question, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => useSuggestion(question)}
                  disabled={isBusy}
                  className="rounded-full border border-violet-200 bg-violet-50 px-3 py-2 text-[11px] text-violet-700 transition hover:bg-violet-100 disabled:opacity-50"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* FLOATING AI BUTTON */}
      <button
        type="button"
        onClick={() => setShowAI((prev) => !prev)}
        title="Open AI Assistant"
        className="fixed bottom-6 right-6 z-[100] flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-xl shadow-violet-300/50 transition hover:-translate-y-1"
      >
        {showAI ? <X size={24} /> : <Sparkles size={25} />}

        {!showAI && (
          <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full border-2 border-white bg-green-500" />
        )}
      </button>

      {/* CHAT WINDOW */}
      {showAI && (
        <div className="fixed right-3 top-[100px] bottom-24 z-[99] flex h-auto max-h-[calc(100dvh-128px)] min-h-0 w-[min(410px,calc(100vw-24px))] flex-col overflow-hidden rounded-[24px] border border-violet-100/80 bg-white shadow-[0_20px_70px_-15px_rgba(109,40,217,0.28)] sm:right-6">
          {/* HEADER */}
          <div className="relative flex shrink-0 items-center justify-between overflow-hidden bg-gradient-to-r from-violet-700 via-violet-600 to-indigo-600 px-4 py-4 text-white">
            <div className="absolute -right-8 -top-12 h-32 w-32 rounded-full bg-white/10" />

            <div className="relative flex items-center gap-3">
              <div className="rounded-xl border border-white/20 bg-white/15 p-2.5">
                <Bot size={22} />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-bold">FixNear AI</h2>

                  <span className="rounded-full bg-green-400/20 px-2 py-0.5 text-[9px] font-semibold text-green-100">
                    ONLINE
                  </span>
                </div>

                <p className="mt-0.5 text-[11px] text-violet-100">
                  Your Smart Repair Assistant
                </p>
              </div>
            </div>

            <div className="relative flex items-center gap-1">
              <button
                type="button"
                onClick={clearChat}
                disabled={isBusy}
                title="Clear conversation"
                className="rounded-lg p-2 hover:bg-white/15 disabled:opacity-50"
              >
                <Trash2 size={17} />
              </button>

              <button
                type="button"
                onClick={() => setShowAI(false)}
                title="Close assistant"
                className="rounded-lg p-2 hover:bg-white/15"
              >
                <X size={19} />
              </button>
            </div>
          </div>

          {/* CHAT BODY */}
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-gradient-to-b from-violet-50/70 via-white to-white p-4">
            {chatHistory.length === 0 && (
              <div className="space-y-4">
                <div className="flex items-start gap-2">
                  <div className="shrink-0 rounded-xl bg-violet-100 p-2.5 text-violet-600">
                    <Sparkles size={19} />
                  </div>

                  <div className="max-w-[90%] rounded-2xl rounded-tl-none border border-violet-100 bg-white p-3.5 shadow-sm">
                    <p className="text-sm font-bold text-gray-800">
                      Hello! Welcome to FixNear.
                    </p>

                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      Tell me what's wrong with your appliance. I'll help you
                      understand the problem and find a suitable mechanic
                      nearby.
                    </p>
                  </div>
                </div>

                <div className="pl-10">
                  <p className="mb-2 text-[11px] font-semibold text-gray-500">
                    Start with a question
                  </p>

                  <div className="grid grid-cols-1 gap-2">
                    {quickQuestions.map((question, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => useSuggestion(question)}
                        disabled={isBusy}
                        className="flex items-center justify-between gap-2 rounded-xl border border-violet-100 bg-white px-3 py-3 text-left text-xs font-medium text-gray-700 shadow-sm transition hover:border-violet-300 hover:bg-violet-50 disabled:opacity-50"
                      >
                        <span className="flex items-center gap-2">
                          <MessageCircle
                            size={14}
                            className="text-violet-500"
                          />
                          {question}
                        </span>

                        <ArrowRight
                          size={14}
                          className="shrink-0 text-violet-500"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="ml-10 flex items-center gap-2 rounded-xl bg-green-50 px-3 py-2.5">
                  <ShieldCheck size={15} className="text-green-600" />

                  <p className="text-[10px] leading-4 text-green-700">
                    Get helpful suggestions and discover available mechanics.
                  </p>
                </div>
              </div>
            )}

            <div className="space-y-4">
              {chatHistory.map((chat, index) => (
                <div
                  key={index}
                  className={`flex ${
                    chat.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {chat.role === "ai" && (
                    <div className="mr-2 mt-1 h-fit shrink-0 rounded-xl bg-violet-100 p-2 text-violet-600">
                      <Bot size={16} />
                    </div>
                  )}

                  <div
                    className={`min-w-0 max-w-[90%] rounded-2xl p-3 shadow-sm ${
                      chat.role === "user"
                        ? "rounded-br-none bg-gradient-to-br from-violet-600 to-indigo-600 text-white"
                        : "w-full rounded-bl-none border border-gray-100 bg-white text-gray-700"
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words text-xs leading-5">
                      {chat.text}
                    </p>

                    {chat.role === "ai" && chat.data && renderAIResult(chat)}
                  </div>
                </div>
              ))}

              {/* LOADER */}
              {isBusy && (
                <div className="flex items-start gap-2">
                  <div className="rounded-xl bg-violet-100 p-2.5 text-violet-600">
                    <Bot size={17} />
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl rounded-tl-none border border-violet-100 bg-white px-4 py-3 shadow-sm">
                    <div className="flex items-center gap-1">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-violet-500" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-violet-500 [animation-delay:150ms]" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-violet-500 [animation-delay:300ms]" />
                    </div>

                    <span className="text-xs font-medium text-violet-600">
                      FixNear AI is thinking
                    </span>
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>
          </div>

          {/* INPUT */}
          <div className="shrink-0 border-t border-violet-100 bg-white p-3">
            <form onSubmit={handleAnalyze}>
              <div className="flex items-end gap-2 rounded-xl border border-gray-200 bg-gray-50 p-2 transition focus-within:border-violet-400 focus-within:bg-white focus-within:shadow-sm">
                <textarea
                  ref={inputRef}
                  value={problem}
                  onChange={(e) => setProblem(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleAnalyze(e);
                    }
                  }}
                  placeholder="Describe your appliance problem..."
                  rows={2}
                  maxLength={1000}
                  disabled={isBusy}
                  className="max-h-24 min-h-10 flex-1 resize-none bg-transparent p-2 text-sm text-gray-700 outline-none placeholder:text-gray-400 disabled:opacity-60"
                />

                <button
                  type="submit"
                  disabled={isBusy || !problem.trim()}
                  className="shrink-0 rounded-xl bg-violet-600 p-3 text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isBusy ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <Send size={18} />
                  )}
                </button>
              </div>

              <div className="mt-2 flex items-center justify-between px-1">
                <p className="text-[10px] text-gray-400">
                  Enter to send · Shift + Enter for new line
                </p>

                <p className="text-[10px] text-gray-400">
                  {problem.length}/1000
                </p>
              </div>
            </form>
          </div>

          {/* FOOTER */}
          <div className="shrink-0 border-t border-gray-100 bg-white px-4 py-2 text-center">
            <p className="flex items-center justify-center gap-1 text-[10px] text-gray-400">
              <Sparkles size={11} className="text-violet-500" />
              Powered by FixNear AI
            </p>
          </div>
        </div>
      )}
    </>
  );
};
