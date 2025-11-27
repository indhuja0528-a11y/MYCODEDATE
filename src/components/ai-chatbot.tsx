import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bot, Send, User } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
}

const AIChatbot = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'ai', content: 'Hello! I am your Code Craft AI assistant. Ask me anything about code, concepts, or debugging.' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Mock AI Response
    setTimeout(() => {
      const aiMsg: Message = { 
        id: (Date.now() + 1).toString(), 
        role: 'ai', 
        content: `That's an interesting question about "${userMsg.content}". In React, we often handle this by using hooks like useState or useEffect...` 
      };
      setMessages(prev => [...prev, aiMsg]);
    }, 1000);
  };

  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button 
            className="fixed bottom-8 right-8 h-14 w-14 rounded-full shadow-xl bg-primary hover:bg-primary/90 z-50"
            size="icon"
        >
            <Bot className="h-8 w-8 text-white" />
        </Button>
      </DrawerTrigger>
      <DrawerContent className="h-[85vh] max-w-3xl mx-auto">
        <DrawerHeader>
          <DrawerTitle className="flex items-center gap-2">
            <Bot className="h-6 w-6 text-primary" /> AI Assistant
          </DrawerTitle>
          <DrawerDescription>Ask questions about your code or learning path.</DrawerDescription>
        </DrawerHeader>
        
        <div className="flex-1 overflow-hidden p-4">
            <ScrollArea className="h-full pr-4">
                <div className="flex flex-col gap-4">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                            <Avatar className="h-8 w-8">
                                {msg.role === 'ai' ? (
                                    <>
                                        <AvatarImage src="/bot-avatar.png" />
                                        <AvatarFallback className="bg-primary text-primary-foreground"><Bot className="h-4 w-4" /></AvatarFallback>
                                    </>
                                ) : (
                                    <>
                                        <AvatarImage src="/user-avatar.png" />
                                        <AvatarFallback className="bg-muted text-muted-foreground"><User className="h-4 w-4" /></AvatarFallback>
                                    </>
                                )}
                            </Avatar>
                            <div className={`rounded-lg p-3 max-w-[80%] text-sm ${
                                msg.role === 'user' 
                                ? 'bg-primary text-primary-foreground' 
                                : 'bg-muted text-foreground'
                            }`}>
                                {msg.content}
                            </div>
                        </div>
                    ))}
                </div>
            </ScrollArea>
        </div>

        <DrawerFooter className="pt-2">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex w-full items-center space-x-2"
          >
            <Input 
                placeholder="Type your question..." 
                value={input} 
                onChange={(e) => setInput(e.target.value)}
                className="flex-1"
            />
            <Button type="submit" size="icon">
                <Send className="h-4 w-4" />
            </Button>
          </form>
          <DrawerClose asChild>
            <Button variant="outline">Close</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};

export default AIChatbot;
