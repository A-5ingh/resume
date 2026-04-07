import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useExperience } from '../../context/ResumeContext';
import { GlassCard } from '../shared/GlassCard';
import { GradientText } from '../shared/GradientText';
import { Briefcase, Calendar } from 'lucide-react';

const DescriptionRenderer: React.FC<{ description: string | string[] }> = ({ description }) => {
  const [open, setOpen] = useState(false);
  const lines = Array.isArray(description) ? description : String(description).split(/\n+/).map(l => l.trim()).filter(Boolean);
  const visible = open ? lines : lines.slice(0, 2);

  return (
    <div>
      <DescriptionList>
        {visible.map((line, i) => (
          <DescriptionItem key={i}>{line}</DescriptionItem>
        ))}
      </DescriptionList>
      {lines.length > 2 && (
        <ShowMoreButton onClick={() => setOpen(s => !s)} aria-expanded={open}>
          {open ? 'Show less' : `+${lines.length - 2} more`}
        </ShowMoreButton>
      )}
    </div>
  );
};

const Experience = () => {
  const experience = useExperience();

  return (
    <ExperienceSection id="experience">
      <SectionTitle>
        <GradientText>Experience</GradientText>
      </SectionTitle>
      <Timeline>
        {experience.map((item, index) => (
          <TimelineItem
            key={item.role}
            as={motion.div}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.2 }}
          >
            <TimelineContent>
              <GlassCard>
                <Header>
                  <RoleWrapper>
                    <IconBox>
                      <Briefcase size={20} />
                    </IconBox>
                    <div>
                      <Role>{item.role}</Role>
                      <Company>{item.company}</Company>
                    </div>
                  </RoleWrapper>
                  <Period>
                    <Calendar size={16} />
                    {item.period}
                  </Period>
                </Header>
                <DescriptionRenderer description={item.description} />
                <TechStack>
                  {item.technologies.map((tech) => (
                    <TechTag key={tech}>{tech}</TechTag>
                  ))}
                </TechStack>
              </GlassCard>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </ExperienceSection>
  );
};

const ExperienceSection = styled.section`
  padding: 6rem 1rem;
  background: ${({ theme }) => theme.surface};
  position: relative;
`;

const SectionTitle = styled.h2`
  font-size: 3rem;
  text-align: center;
  margin-bottom: 4rem;
  color: ${({ theme }) => theme.onSurface};
`;

const Timeline = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 2px;
    background: ${({ theme }) => theme.outlineVariant};
    
    @media (min-width: 768px) {
      left: 50%;
      transform: translateX(-50%);
    }
  }
`;

const TimelineItem = styled.div`
  margin-bottom: 3.5rem;
  position: relative;
  transition: all 0.3s ease;
  
  @media (min-width: 768px) {
    display: flex;
    justify-content: center;
    
    &:nth-child(odd) {
      justify-content: flex-start;
      
      & > div {
        margin-right: 50%;
        padding-right: 2rem;
      }
    }
    
    &:nth-child(even) {
      justify-content: flex-end;
      
      & > div {
        margin-left: 50%;
        padding-left: 2rem;
      }
    }
  }
`;

const TimelineContent = styled.div`
  position: relative;
  width: 100%;
  
  @media (max-width: 768px) {
    padding-left: 2rem;
    
    &::before {
      content: '';
      position: absolute;
      left: -5px;
      top: 24px;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: ${({ theme }) => theme.primary};
      border: 2px solid ${({ theme }) => theme.surface};
    }
  }
  
  @media (min-width: 768px) {
    &::before {
      content: '';
      position: absolute;
      top: 24px;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: ${({ theme }) => theme.primary};
      border: 4px solid ${({ theme }) => theme.surface};
      z-index: 1;
    }
    
    ${TimelineItem}:nth-child(odd) &::before {
      right: -2rem;
      transform: translateX(50%);
    }
    
    ${TimelineItem}:nth-child(even) &::before {
      left: -2rem;
      transform: translateX(-50%);
    }
  }
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  gap: 1rem;
`;

const RoleWrapper = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
`;

const IconBox = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 0.5rem;
  background: ${({ theme }) => theme.primaryContainer};
  color: ${({ theme }) => theme.onPrimaryContainer};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Role = styled.h3`
  font-size: 1.3rem;
  color: ${({ theme }) => theme.onSurface};
  margin-bottom: 0.35rem;
  font-weight: 600;
`;

const Company = styled.div`
  color: ${({ theme }) => theme.onSurfaceVariant};
  font-size: 0.9rem;
`;

const Period = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${({ theme }) => theme.onSurfaceVariant};
  font-size: 0.9rem;
  background: ${({ theme }) => theme.surfaceContainerHigh};
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  border: none;
`;

const Description = styled.p`
  color: ${({ theme }) => theme.onSurfaceVariant};
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

const DescriptionList = styled.ul`
  color: ${({ theme }) => theme.onSurfaceVariant};
  margin: 0 0 0.75rem 1.25rem;
  padding: 0;
  line-height: 1.6;
  list-style-type: none;

  & li::before {
    content: '▪ ';
    color: ${({ theme }) => theme.primary};
    margin-right: 0.5rem;
    font-weight: 600;
  }
`;

const DescriptionItem = styled.li`
  margin-bottom: 0.5rem;
  font-size: 0.95rem;
  opacity: 0.9;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 1;
  }
`;

const ShowMoreButton = styled.button`
  background: transparent;
  border: 1px solid ${({ theme }) => theme.primary};
  color: ${({ theme }) => theme.primary};
  cursor: pointer;
  font-weight: 600;
  padding: 0.35rem 0.75rem;
  margin-top: 0.5rem;
  border-radius: 0.25rem;
  transition: all 0.2s ease;
  font-size: 0.85rem;

  &:hover {
    background: ${({ theme }) => theme.primaryContainer};
    color: ${({ theme }) => theme.onPrimaryContainer};
    border-color: ${({ theme }) => theme.primary};
  }

  &:active {
    transform: scale(0.98);
  }
`;

const TechStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 0.5rem;
`;

const TechTag = styled.span`
  background: ${({ theme }) => theme.secondaryContainer};
  color: ${({ theme }) => theme.onSecondaryContainer};
  padding: 0.35rem 0.85rem;
  border-radius: 9999px;
  font-size: 0.85rem;
  font-weight: 500;
  transition: all 0.2s ease;
  border: none;

  &:hover {
    background: ${({ theme }) => theme.secondary};
    transform: translateY(-2px);
  }
`;

export default Experience;
