import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Rocket, Github, ArrowRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "E-Commerce Dashboard",
    description: "Build a full-featured admin dashboard with charts, data tables, and dark mode.",
    tech: ["React", "Tailwind", "Recharts"],
    difficulty: "Intermediate",
    image: "https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400/1e293b/e2e8f0?text=Dashboard"
  },
  {
    id: 2,
    title: "Real-time Chat App",
    description: "Create a chat application using Supabase for real-time subscriptions.",
    tech: ["React", "Supabase", "TypeScript"],
    difficulty: "Advanced",
    image: "https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400/1e293b/e2e8f0?text=Chat+App"
  },
  {
    id: 3,
    title: "Task Management Board",
    description: "A drag-and-drop Kanban board clone with local storage persistence.",
    tech: ["React", "Dnd-Kit", "Zustand"],
    difficulty: "Beginner",
    image: "https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400/1e293b/e2e8f0?text=Kanban"
  }
];

const ProjectsPage = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Guided Projects</h1>
        <p className="text-muted-foreground text-lg">Build real-world applications with step-by-step instructions.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <Card key={project.id} className="overflow-hidden flex flex-col h-full border-muted hover:border-primary/50 transition-all">
            <div className="aspect-video w-full bg-muted relative">
                <img src={project.image} alt={project.title} className="object-cover w-full h-full opacity-80 hover:opacity-100 transition-opacity" />
            </div>
            <CardHeader>
              <div className="flex justify-between items-center mb-2">
                <Badge variant="outline">{project.difficulty}</Badge>
              </div>
              <CardTitle>{project.title}</CardTitle>
              <CardDescription>{project.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="flex flex-wrap gap-2">
                {project.tech.map(t => (
                  <Badge key={t} variant="secondary" className="text-xs">{t}</Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full">
                <Link to={`/projects/${project.id}`}>
                  Start Project <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;
