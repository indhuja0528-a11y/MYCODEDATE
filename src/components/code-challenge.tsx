import React, { useState } from 'react';
import CodeEditor from './code-editor';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Play, CheckCircle2, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TestCase {
  input: string;
  expected: string;
}

interface CodeChallengeProps {
  title: string;
  description: string;
  initialCode: string;
  testCases: TestCase[];
}

interface TestResult {
  pass: boolean;
  message: string;
}

const CodeChallenge: React.FC<CodeChallengeProps> = ({
  title,
  description,
  initialCode,
  testCases
}) => {
  const [code, setCode] = useState(initialCode);
  const [results, setResults] = useState<TestResult[] | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const runTests = () => {
    setIsRunning(true);
    setResults(null);

    // Simulating code execution and testing
    setTimeout(() => {
      const newResults = testCases.map((test) => {
        // In a real app, we would eval() or send to a sandbox API
        // Here we just mock a random success/fail or check basic string inclusion
        const isPass = Math.random() > 0.3; 
        return {
          pass: isPass,
          message: isPass 
            ? `Test passed: Input ${test.input}` 
            : `Test failed: Expected ${test.expected} for input ${test.input}`
        };
      });
      setResults(newResults);
      setIsRunning(false);
    }, 1000);
  };

  return (
    <Card className="w-full h-full flex flex-col">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-4">
        <Tabs defaultValue="editor" className="w-full flex-grow flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <TabsList>
              <TabsTrigger value="editor">Editor</TabsTrigger>
              <TabsTrigger value="results" disabled={!results}>Results</TabsTrigger>
            </TabsList>
            <Button 
              onClick={runTests} 
              disabled={isRunning}
              className="bg-secondary text-secondary-foreground hover:bg-secondary/80"
            >
              {isRunning ? 'Running...' : 'Run Tests'}
              {!isRunning && <Play className="ml-2 h-4 w-4" />}
            </Button>
          </div>
          
          <TabsContent value="editor" className="flex-grow mt-0">
            <CodeEditor value={code} onChange={setCode} height="400px" />
          </TabsContent>
          
          <TabsContent value="results" className="flex-grow mt-0">
            <div className="bg-muted rounded-md p-4 h-[400px] overflow-y-auto space-y-3">
              {results?.map((result, index) => (
                <div 
                  key={index} 
                  className={cn(
                    "p-3 rounded border flex items-start gap-3",
                    result.pass 
                      ? "bg-secondary/10 border-secondary/30 text-secondary-foreground" 
                      : "bg-destructive/10 border-destructive/30 text-destructive-foreground"
                  )}
                >
                  {result.pass ? (
                    <CheckCircle2 className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                  )}
                  <div className="text-sm font-mono">
                    {result.message}
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default CodeChallenge;
