import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Check, ChevronsUpDown, Search as SearchIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { featuredContent } from '@/lib/data'; // Reusing mock data for now

const concepts = [
  { value: "async-await", label: "Async/Await" },
  { value: "closures", label: "Closures" },
  { value: "hooks", label: "React Hooks" },
  { value: "typescript", label: "TypeScript Generics" },
  { value: "css-grid", label: "CSS Grid" },
];

const SearchPage = () => {
  const [open, setOpen] = useState(false);
  const [selectedConcept, setSelectedConcept] = useState("");
  const [keyword, setKeyword] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [type, setType] = useState("");

  // Mock filtering logic
  const filteredContent = featuredContent.filter(item => {
    const matchesKeyword = item.title.toLowerCase().includes(keyword.toLowerCase()) || item.description.toLowerCase().includes(keyword.toLowerCase());
    const matchesDifficulty = difficulty && difficulty !== 'all' ? item.difficulty.toLowerCase() === difficulty.toLowerCase() : true;
    const matchesType = type && type !== 'all' ? item.type.toLowerCase() === type.toLowerCase() : true;
    return matchesKeyword && matchesDifficulty && matchesType;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col space-y-4 md:space-y-0 md:flex-row md:items-end gap-4 bg-muted/30 p-6 rounded-xl border border-border">
        <div className="flex-1 space-y-2">
          <label className="text-sm font-medium">Keywords</label>
          <div className="relative">
            <SearchIcon className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
                placeholder="Search tutorials, projects..." 
                className="pl-8" 
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
            />
          </div>
        </div>

        <div className="w-full md:w-[200px] space-y-2">
          <label className="text-sm font-medium">Concept</label>
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                aria-expanded={open}
                className="w-full justify-between"
              >
                {selectedConcept
                  ? concepts.find((c) => c.value === selectedConcept)?.label
                  : "Select concept..."}
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-0">
              <Command>
                <CommandInput placeholder="Search concept..." />
                <CommandList>
                    <CommandEmpty>No concept found.</CommandEmpty>
                    <CommandGroup>
                    {concepts.map((concept) => (
                        <CommandItem
                        key={concept.value}
                        value={concept.value}
                        onSelect={(currentValue) => {
                            setSelectedConcept(currentValue === selectedConcept ? "" : currentValue);
                            setOpen(false);
                        }}
                        >
                        <Check
                            className={cn(
                            "mr-2 h-4 w-4",
                            selectedConcept === concept.value ? "opacity-100" : "opacity-0"
                            )}
                        />
                        {concept.label}
                        </CommandItem>
                    ))}
                    </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </div>

        <div className="w-full md:w-[180px] space-y-2">
          <label className="text-sm font-medium">Difficulty</label>
          <Select value={difficulty} onValueChange={setDifficulty}>
            <SelectTrigger>
              <SelectValue placeholder="Any Level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any Level</SelectItem>
              <SelectItem value="beginner">Beginner</SelectItem>
              <SelectItem value="intermediate">Intermediate</SelectItem>
              <SelectItem value="advanced">Advanced</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="w-full md:w-[180px] space-y-2">
          <label className="text-sm font-medium">Type</label>
          <Select value={type} onValueChange={setType}>
            <SelectTrigger>
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="project">Project</SelectItem>
              <SelectItem value="tutorial">Tutorial</SelectItem>
              <SelectItem value="challenge">Challenge</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredContent.length > 0 ? (
            filteredContent.map((item) => (
            <Card key={item.id} className="flex flex-col hover:border-primary/50 transition-colors">
                <CardHeader>
                <div className="flex justify-between items-start mb-2">
                    <Badge variant={item.type === 'Project' ? 'default' : 'secondary'}>{item.type}</Badge>
                    <span className="text-xs text-muted-foreground font-mono uppercase">{item.difficulty}</span>
                </div>
                <CardTitle className="line-clamp-1">{item.title}</CardTitle>
                <CardDescription className="line-clamp-2">{item.description}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto pt-0">
                    <Button variant="outline" className="w-full">View Details</Button>
                </CardContent>
            </Card>
            ))
        ) : (
            <div className="col-span-full text-center py-12 text-muted-foreground">
                No results found. Try adjusting your filters.
            </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
