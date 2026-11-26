import { useState, type FormEvent } from 'react';
import { Bot, Loader2, Send, Trash2, User } from 'lucide-react';
import type { ChatMessage, UserProfile } from '../types';
import { generateDemoAssistantReply } from '../lib/demoEngine';
import { ErrorBanner, ResponsibleAiBanner } from '../components/StatusFeedback';

interface AssistantPageProps {
  profile: UserProfile;
  chatHistory: ChatMessage[];
  onUpdateChatHistory: (next: ChatMessage[]) => void;
}

function getStarterQuestions(profile: UserProfile): string[] {
  const goal = profile.careerGoal.trim();
  const field = profile.fieldOfStudy;

  if (goal) {
    return [
      `Which skills should I learn first for a ${goal} role?`,
      `How can I improve my resume for an entry-level ${goal} opening?`,
      `What practical portfolio project or case study demonstrates ${goal} readiness?`,
      `What should I focus on during the next 30 days?`,
    ];
  }

  if (field && field !== 'Other') {
    return [
      `What entry-level career paths fit a ${field} student or graduate?`,
      `Which foundational skills should I build first in ${field}?`,
      `How can I present coursework on my resume without prior internships?`,
      `What should I focus on during the next 30 days?`,
    ];
  }

  return [
    'How do I choose a career path if I am still exploring my options?',
    'How can I improve my resume when I only have academic projects?',
    'What skills are most valuable for entry-level roles across industries?',
    'What should I focus on during the next 30 days?',
  ];
}

export function AssistantPage({
  profile,
  chatHistory,
  onUpdateChatHistory,
}: AssistantPageProps) {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [lastFailedQuestion, setLastFailedQuestion] = useState<string | null>(null);
  const [error, setError] = useState<{ message: string; hint?: string } | null>(null);

  const starterQuestions = getStarterQuestions(profile);

  const submitQuestion = async (questionText: string, isRetry = false) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    setError(null);
    setLastFailedQuestion(null);

    let conversationToSend = chatHistory;
    if (!isRetry) {
      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        content: trimmed,
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      conversationToSend = [...chatHistory, userMsg];
      onUpdateChatHistory(conversationToSend);
      setInput('');
    }

    setLoading(true);
    try {
      const reply = await generateDemoAssistantReply({
        message: trimmed,
        profile,
        history: conversationToSend,
      });

      const assistantMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: reply,
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };

      onUpdateChatHistory([...conversationToSend, assistantMsg]);
    } catch {
      setLastFailedQuestion(trimmed);
      setError({
        message: 'Unable to generate a sample assistant response right now.',
        hint: 'Click Retry to re-run your question.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    void submitQuestion(input, false);
  };

  const handleRetry = () => {
    if (lastFailedQuestion) {
      void submitQuestion(lastFailedQuestion, true);
    }
  };

  const handleClear = () => {
    setError(null);
    setLastFailedQuestion(null);
    onUpdateChatHistory([
      {
        id: `welcome-${Date.now()}`,
        role: 'assistant',
        content: `Chat cleared. Ask me anything about preparing for ${
          profile.careerGoal.trim() || profile.fieldOfStudy || 'your next career step'
        }, prioritizing skills, or building portfolio work.`,
        timestamp: 'Ready',
      },
    ]);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            AI Career Assistant
          </h1>
          <p className="text-sm text-slate-400 max-w-2xl">
            Ask practical questions tailored to your{' '}
            <span className="text-slate-200 font-medium">
              {profile.fieldOfStudy || 'chosen field'}
            </span>{' '}
            {profile.careerGoal.trim() ? (
              <>
                and{' '}
                <span className="text-teal-400 font-medium">
                  {profile.careerGoal}
                </span>{' '}
                goal.
              </>
            ) : (
              'background and career exploration.'
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={handleClear}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0B1222] px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-slate-600 hover:text-white transition-colors whitespace-nowrap shrink-0"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>Clear Conversation</span>
        </button>
      </div>

      {error && (
        <ErrorBanner
          message={error.message}
          hint={error.hint}
          onRetry={lastFailedQuestion ? handleRetry : undefined}
          onDismiss={() => setError(null)}
        />
      )}

      {/* Starter Prompt Buttons */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-slate-400">Suggested Questions</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {starterQuestions.map((q) => (
            <button
              key={q}
              type="button"
              disabled={loading}
              onClick={() => void submitQuestion(q, false)}
              className="text-left rounded-xl border border-slate-800 bg-[#0B1222] px-4 py-3 text-xs font-medium text-slate-200 hover:border-teal-500/50 hover:text-teal-200 disabled:opacity-50 transition-colors"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Transcript */}
      <section className="rounded-2xl border border-slate-800 bg-[#0B1222] flex flex-col">
        <div className="p-5 sm:p-6 space-y-5 max-h-[520px] overflow-y-auto">
          {chatHistory.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3.5 ${
                msg.role === 'user' ? 'flex-row-reverse' : ''
              }`}
            >
              <div
                className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 border ${
                  msg.role === 'assistant'
                    ? 'border-teal-500/40 bg-teal-500/15 text-teal-300'
                    : 'border-sky-500/40 bg-sky-500/15 text-sky-300'
                }`}
              >
                {msg.role === 'assistant' ? (
                  <Bot className="h-4 w-4" />
                ) : (
                  <User className="h-4 w-4" />
                )}
              </div>

              <div
                className={`max-w-[85%] rounded-2xl border px-4 py-3.5 text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'assistant'
                    ? 'border-slate-800 bg-[#060B18] text-slate-200'
                    : 'border-teal-500/30 bg-teal-500/10 text-slate-100'
                }`}
              >
                <p>{msg.content}</p>
                <p className="mt-2 text-[10px] font-mono text-slate-500">
                  {msg.timestamp}
                </p>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-3 text-xs text-slate-300">
              <Loader2 className="h-4 w-4 animate-spin text-teal-400" />
              <span>Preparing sample demo response...</span>
            </div>
          )}
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleFormSubmit}
          className="border-t border-slate-800 p-4 flex items-center gap-3"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about skills, projects, resume wording, or your 30-day plan..."
            className="flex-1 min-w-0 rounded-lg border border-slate-800 bg-[#060B18] px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-teal-400 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
            <span>{loading ? 'Sending...' : 'Send'}</span>
          </button>
        </form>
      </section>

      <ResponsibleAiBanner text="Assistant replies shown in this standalone demo are simulated sample responses tailored locally to your profile—not live Gemini API output or hiring guarantees." />
    </div>
  );
}
