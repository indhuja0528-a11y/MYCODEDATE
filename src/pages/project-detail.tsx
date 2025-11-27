import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Github, ChevronLeft, ExternalLink } from 'lucide-react';
import CodeEditor from '@/components/code-editor';

const ProjectDetailPage = () => {
  const { id } = useParams();

  // Mock data - in real app fetch based on ID
  const project = {
    title: "E-Commerce Dashboard",
    description: "Build a full-featured admin dashboard with charts, data tables, and dark mode.",
    difficulty: "Intermediate",
    steps: [
        {
            title: "Step 1: Project Setup",
            content: "Initialize a new Vite project and install Tailwind CSS.",
            code: "npm create vite@latest my-dashboard -- --template react-ts\ncd my-dashboard\nnpm install -D tailwindcss postcss autoprefixer\nnpx tailwindcss init -p"
        },
        {
            title: "Step 2: Creating the Layout",
            content: "Create a sidebar and header component using Flexbox.",
            code: "const Layout = ({ children }) => (\n  <div className='flex h-screen'>\n    <Sidebar />\n    <main className='flex-1 p-6'>{children}</main>\n  </div>\n);"
        },
        {
            title: "Step 3: Integrating Charts",
            content: "Install Recharts and create a simple LineChart component.",
            code: "import { LineChart, Line, XAxis, YAxis } from 'recharts';\n\nconst MyChart = ({ data }) => (\n  <LineChart width={400} height={400} data={data}>\n    <Line type='monotone' dataKey='uv' stroke='#8884d8' />\n  </LineChart>\n);"
        }
    ]
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center gap-4 mb-6">
        <Button variant="ghost" size="icon" asChild>
            <Link to="/projects"><ChevronLeft className="h-6 w-6" /></Link>
        </Button>
        <div>
            <h1 className="text-3xl font-bold">{project.title}</h1>
            <div className="flex items-center gap-3 mt-2">
                <Badge>{project.difficulty}</Badge>
                <span className="text-muted-foreground text-sm">Estimated time: 2 hours</span>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
            <div className="prose dark:prose-invert max-w-none">
                <p className="text-lg text-muted-foreground">{project.description}</p>
            </div>

            <Accordion type="single" collapsible className="w-full">
                {project.steps.map((step, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                        <AccordionTrigger className="text-lg font-medium">
                            {step.title}
                        </AccordionTrigger>
                        <AccordionContent className="space-y-4">
                            <p>{step.content}</p>
                            <div className="mt-4">
                                <CodeEditor value={step.code} onChange={() => {}} readOnly height="200px" />
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>

        <div className="space-y-6">
            <div className="p-6 rounded-xl border bg-card text-card-foreground shadow-sm">
                <h3 className="font-semibold mb-4">Resources</h3>
                <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start" asChild>
                        <a href="#" target="_blank" rel="noreferrer">
                            <Github className="mr-2 h-4 w-4" /> Starter Code
                        </a>
                    </Button>
                    <Button variant="outline" className="w-full justify-start" asChild>
                        <a href="#" target="_blank" rel="noreferrer">
                            <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                        </a>
                    </Button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailPage;
