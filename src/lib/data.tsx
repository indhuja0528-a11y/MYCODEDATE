import { faker } from '@faker-js/faker';
import { BookOpen, Code, Users } from 'lucide-react';

export const stats = [
  {
    label: "Domains Covered",
    value: "12+",
    icon: <Code className="h-6 w-6 text-muted-foreground" />,
  },
  {
    label: "Projects Completed",
    value: "1,500+",
    icon: <BookOpen className="h-6 w-6 text-muted-foreground" />,
  },
  {
    label: "Active Learners",
    value: "5,000+",
    icon: <Users className="h-6 w-6 text-muted-foreground" />,
  },
];

const createFeaturedItem = (id: number, type: 'Project' | 'Tutorial' | 'Challenge') => {
    const difficulties = ['Beginner', 'Intermediate', 'Advanced'];
    return {
        id,
        title: faker.hacker.phrase().replace(/^./, (c) => c.toUpperCase()),
        description: faker.lorem.sentence(),
        type,
        difficulty: difficulties[faker.number.int({ min: 0, max: 2 })],
        image: `https://picsum.photos/seed/${faker.string.uuid()}/400/300`,
    };
};

export const featuredContent = [
    createFeaturedItem(1, 'Project'),
    createFeaturedItem(2, 'Tutorial'),
    createFeaturedItem(3, 'Challenge'),
    createFeaturedItem(4, 'Tutorial'),
    createFeaturedItem(5, 'Project'),
    createFeaturedItem(6, 'Challenge'),
];
