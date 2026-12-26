"use client";
import FeaturedCard from '@/components/card/FeaturedCard'
import Heading from '@/components/heading/Heading'
import { useState } from 'react'
import type { Project, SectionHeading } from '@/types/content'
import { caseStudyHrefForProject, privateCardFor } from '@/data/caseStudies'

const Featured = ({
    heading,
    projects,
}: {
    heading: SectionHeading;
    projects: Project[];
}) => {
    const [activeCard, setActiveCard] = useState(0);

    return (
        <div className='pt-24 md:px-3 lg:px-8 '>
            <Heading
                number={heading.number}
                title_1={heading.titleLine1}
                title_2={heading.titleLine2}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project, index) => {
                    const privateCard = privateCardFor(project.id);
                    return (
                    <FeaturedCard
                        key={project.id}
                        logo=""
                        title={project.title}
                        tag={project.tag}
                        description={privateCard?.description ?? project.description}
                        image={privateCard ? undefined : project.image?.url}
                        video={privateCard ? undefined : project.video}
                        active={activeCard === index}
                        onClick={() => setActiveCard(index)}
                        link={privateCard ? "" : project.link ?? ""}
                        googlePlay={privateCard ? undefined : project.googlePlay}
                        appStore={privateCard ? undefined : project.appStore}
                        technologies={project.technologies}
                        caseStudyHref={caseStudyHrefForProject(project.id)}
                    />
                    );
                })}
            </div>
        </div>
    )
}

export default Featured
