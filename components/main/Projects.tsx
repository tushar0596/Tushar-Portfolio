/* eslint-disable react-hooks/exhaustive-deps */
'use client';
import React, { memo, useMemo } from 'react';
import ProjectCard from '../ui/ProjectCard';
import { projectsData } from '@/data/Projects';
import { GlobeAltIcon } from '@heroicons/react/24/solid';
import SectionHeader from '../ui/SectionHeader';
import { ProjectCategories } from '@/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/Tabs';
import { useInView } from 'react-intersection-observer';


const Projects = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
  });

  const projectsCategories = [
    ProjectCategories.WebApplication,
    ProjectCategories.DesktopApplication,
    ProjectCategories.DevOps,
  ];

  const filterProjectsByCategory = useMemo(() => {
    return projectsCategories.reduce((acc, category) => {
      acc[category] = projectsData.filter((project) => project.category === category);
      return acc;
    }, {} as Record<ProjectCategories, typeof projectsData>);
  }, [projectsCategories, projectsData]);

  return (
    <section
      className="flex flex-col items-center justify-center py-20 space-y-8"
      id="projects"
      aria-labelledby="projects-section-header"
    >
      <SectionHeader
        title="Projects"
        subtitle="Selected Works and Professional Contributions"
        Icon={<GlobeAltIcon />}
      />

      <Tabs defaultValue={ProjectCategories.WebApplication}>
       

        {projectsCategories.map((category) => (
          <TabsContent key={category} value={category}>
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6 md:px-12"
              aria-label={`${category} project list`}
            >
              {filterProjectsByCategory[category]?.map((project) => (
                <ProjectCard
                  id={project.id}
                  key={project.id}
                  src={project.src}
                  title={project.title}
                  description={project.description}
                  startDate={project.startDate}
                  endDate={project.endDate}
                  technologyStack={project.technologyStack}
                  features={project.features}
                  challenges={project.challenges}
                  accomplishments={project.accomplishments}
                />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
};

export default memo(Projects);
