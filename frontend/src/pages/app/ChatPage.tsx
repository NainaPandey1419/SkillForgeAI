import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Send } from 'lucide-react';
import { useChatMutation } from '@/api/appApi';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Textarea } from '@/components/ui/Textarea';

type Message = { role: 'user' | 'assistant'; content: string };

export const ChatPage = () => {
  const [messages, setMessages] = useState<Message[]>([{ role: 'assistant', content: 'Tell me your target role, resume concern, or interview scenario.' }]);
  const [message, setMessage] = useState('');
  const [chat, { isLoading }] = useChatMutation();
  const send = async () => {
    if (!message.trim()) return;
    const userMessage: Message = { role: 'user', content: message };
    setMessages((current) => [...current, userMessage]);
    setMessage('');
    const response = await chat({ message }).unwrap();
    setMessages((current) => [...current, { role: 'assistant', content: response.content }]);
  };
  return <div className="space-y-4"><h1 className="font-heading text-3xl font-bold">AI Career Chat</h1><Card className="min-h-[520px] space-y-4">{messages.map((item, index) => <div key={index} className={item.role === 'user' ? 'ml-auto max-w-2xl rounded-2xl bg-midnight-primary p-4 text-midnight-bg' : 'max-w-2xl rounded-2xl border border-midnight-border/10 bg-midnight-elevated p-4 text-midnight-secondary'}><ReactMarkdown>{item.content}</ReactMarkdown></div>)}{isLoading && <p className="text-sm text-midnight-muted">SkillForge is typing...</p>}</Card><div className="flex gap-3"><Textarea value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Ask for resume bullets, interview practice, negotiation advice..." /><Button onClick={send} loading={isLoading}><Send className="h-4 w-4" /></Button></div></div>;
};
