import type { ImageMetadata } from 'astro';
import fermat from '../images/fermat.png';
import tvks from '../images/tvks.png';
import moxie from '../images/moxie.png';
import flowers from '../images/flowers.jpg';
import dotmentia from '../images/dotmentia.jpg';

export interface Project {
  title: string;
  href?: string;
  image: ImageMetadata;
  alt: string;
  /** Which part of the image stays visible when it is cropped. Defaults to the top. */
  position?: 'top' | 'center';
  description: string;
  tag: string;
  details: string;
}

export const projects: Project[] = [
  {
    title: 'Fermat',
    href: 'https://rishipappu.github.io/fermat/',
    image: fermat,
    alt: "Fermat's Lab in dark mode, with a 3D graph of a saddle surface crossing a sphere beside their equations",
    description:
      'A desktop app for reading and doing math. Ask Fermat about a theorem beside the textbook page, then work through homework in the Lab with 3D graphs, a whiteboard, and LaTeX proofs.',
    tag: 'AI',
    details: 'Electron, PDF.js, KaTeX. Windows, Mac, and Linux.',
  },
  {
    title: 'Tri-Valley Kannada Sangha',
    image: tvks,
    alt: "Two screens of the TVKS events app prototype: the list of events and the page for a New Year's Eve gala",
    description:
      'Digital infrastructure for a 501(c)(3) non-profit: a website revamp, a membership app, a content management system, and the database behind them.',
    tag: 'FullStack',
    details: 'Prototype screens with sample data.',
  },
  {
    title: 'Moxie',
    href: 'https://rishipappu.github.io/moxie/',
    image: moxie,
    alt: 'The Moxie wordmark beside a pixel sprite of the Pokémon Scrafty, on yellow',
    description:
      'Reads a Pokémon GBA ROM on your own device and turns it into a Pokédex, region map, walkthrough, boss guide, and damage calculator. Games are never uploaded.',
    tag: 'CrossPlatform',
    details: 'TypeScript, React Native, Expo. iOS, Android, and web.',
  },
  {
    title: 'Image Classifier',
    href: 'https://github.com/rishipappu/udacity_flowers',
    image: flowers,
    alt: 'Three sample flowers from the classifier: an orchid, a red and yellow bloom, and an orange daisy',
    description:
      "A command-line tool that trains on flower photos and names the species, using transfer learning. Built for Udacity's AI Programming with Python Nanodegree.",
    tag: 'DeepLearning',
    details: 'Python, PyTorch.',
  },
  {
    title: 'Dotmentia',
    href: 'https://devpost.com/software/dotmentia',
    image: dotmentia,
    alt: 'A Google Home speaker',
    position: 'center',
    description:
      'An Android app that helps dementia patients recognize familiar faces by talking to a Google Home Mini. 1st Place Overall at Los Altos Hacks IV.',
    tag: 'ComputerVision',
    details: 'OpenCV, Dialogflow.',
  },
];
