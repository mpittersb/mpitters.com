import { figmaLinks } from './figma-links';
import type { FlagCode } from '../lib/assets';

/**
 * Centiment case study copy and data, read from Figma (page "Centiment", v3 artboards, 2026-11-30).
 * Headlines use *asterisks* around the italic accent fragment (brief §11.1.2).
 */
export const centiment = {
  intro: {
    eyebrow: 'Case study · Centiment',
    // \n = line break (Figma breaks the line after "facelift." in every breakpoint).
    headline: 'Hired for a facelift\nBuilt *the foundations*',
    subtitle: 'A UI refresh became a design system, a shared data model and a design team.',
    figma: figmaLinks.centiment,
    tools: [
      { name: 'Figma', logo: 'figma-chip', bg: '#1e1e1e' },
      { name: 'Linear', logo: 'linear', bg: '#5e6ad2' },
      { name: 'Loom', logo: 'loom', bg: '#625df5' },
      { name: 'Material Icons', logo: 'material-icons', bg: '#6750a4' },
    ],
  },

  // Mobile order differs (Figma 390): handled with `order` in the page.
  facts: {
    company: { value: 'Centiment', note: 'Enterprise survey platform with a built-in audience' },
    basedIn: { value: 'United States', flag: 'us' as FlagCode },
    positioning: 'Powerful as Qualtrics. Friendly as Typeform',
    role: 'Product Design Lead',
    duration: { value: 'Nov 2023 – Aug 2025', length: '1 yr 10 mo' },
    industry: 'Market research',
    model: 'B2B SaaS',
  },

  process: {
    header: {
      eyebrow: 'Process',
      headline: 'Bringing design into *a product built by developers.*',
      description:
        'Centiment was a service business growing a product line, built so far by its dev team with occasional contract design. I joined to bring design in: absorbing what the team knew and turning it into a model everyone could build on.',
    },
    alt: 'Process: Question, Discover, Propose and Refine, iterating, with the outcome "Objects. Relationships. Attributes."',
  },

  designSystem: {
    header: {
      eyebrow: 'Design system',
      headline: 'A *design system* built from scratch',
      description:
        'I built the design system from zero in Figma. Two related systems. One for researchers. One for respondents. Themes included.',
    },
    stats: [
      { label: 'Main Libraries', value: '3' },
      { label: 'Components', value: '~180' },
      { label: 'Variants', value: '1,500+' },
      { label: 'Tokens in three tiers', value: '~500' },
    ],
    figmaFiles: {
      headline: 'Figma file structure shaped by *the product and the team.*',
      // Legend swatches are illustration colours (Artwork system), passed as data.
      legend: [
        { label: 'Library', swatch: '#141414' },
        { label: 'In progress', swatch: '#4a4ff2' },
        { label: 'Future', swatch: '#0092fa' },
        { label: 'Archived', swatch: '#c9c9c6' },
        { label: 'Meta', swatch: '#9a5fe0' },
      ],
      alt: 'Figma file structure: a Master foundations library, Builder and Respondent component libraries, a Meta handoff kit and the feature files that use them.',
    },
    atomic: [
      {
        title: 'Atom',
        text: 'Atoms are the smallest pieces of UI',
        label: 'Dropdown item',
        art: 'atom' as const,
        alt: 'Dropdown item atom in its Default, Choice and Flag variants.',
      },
      {
        title: 'Molecules',
        text: 'Atoms are combined into molecules with greater visual and interaction meaning than atoms',
        label: 'Dropdown menu',
        art: 'molecules' as const,
        alt: 'Dropdown menu molecule listing countries with flags.',
      },
      {
        title: 'Organisms',
        text: "Molecules and atoms work together to create organisms. Organisms are full interactive and visual pieces of Centiment's user interface.",
        label: 'Combobox',
        art: 'organisms' as const,
        alt: 'Combobox organism filtering countries as you type.',
      },
    ],
  },

  collaboration: {
    header: {
      eyebrow: 'Collaboration',
      headline: 'From sharing surveys to *working as a team.*',
      description:
        'Access used to be granted survey by survey. Now organisations hold workspaces, teams share everything inside them, and guests are invited exactly where they are needed.',
    },
    before: {
      label: 'Before: a thin collaboration layer',
      alt: 'Before: each person was connected to individual surveys.',
    },
    after: {
      label: 'After: collaboration built in',
      alt: 'After: an organisation with members who share workspaces, and a guest invited to one workspace.',
    },
  },

  surveyBuilder: {
    header: {
      eyebrow: '5 question bodies · 15 types',
      headline: 'Survey builder, *complete overhaul.*',
      description:
        'A complete overhaul of the survey builder: question types, options, logic and quotas. Side panel adapts to every question type, opening up all of its options in depth.',
    },
    questionTypes: [
      { label: 'Contact info', icon: 'contact-info' },
      { label: 'File upload', icon: 'file-upload' },
      { label: 'Matrix', icon: 'matrix' },
      { label: 'Open text', icon: 'open-text' },
      { label: 'Number', icon: 'number' },
      { label: 'Form', icon: 'form' },
      { label: 'Single select', icon: 'single-select' },
      { label: 'Multi select', icon: 'multi-select' },
      { label: 'Ranking', icon: 'ranking' },
      { label: 'Dropdown', icon: 'dropdown' },
      { label: 'Image', icon: 'image' },
      { label: 'Opinion scale', icon: 'opinion-scale' },
      { label: 'NPS', icon: 'nps' },
      { label: 'Star rating', icon: 'star-rating' },
      { label: 'CSAT', icon: 'csat' },
    ],
    ways: [
      {
        title: 'One workspace, one team.',
        text: 'Drove the move from Jira to Linear — a simpler, more intuitive tool that brought product, design and dev into one shared workflow.',
        art: 'tooling' as const,
        alt: 'From Jira to Linear.',
      },
      {
        title: 'One bar for every handoff.',
        text: 'Defined what “ready for dev” means and standardised it, so every handoff met the same bar.',
        art: 'ready' as const,
        alt: 'A row of checked “ready for dev” criteria.',
      },
      {
        title: 'Every decision has an owner.',
        text: 'Every component shipped with three named owners — product, design and dev — right in its Figma header.',
        art: 'ownership' as const,
        alt: 'Product, design and dev owners linked to a component.',
      },
    ],
  },
};
