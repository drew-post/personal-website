import { ProjectItem } from '../models/project-item.model';

export const PROJECTS: ProjectItem[] = [
  {
    title: 'Sygnomics Internship Project',
    route: 'sygnomics',
    tags: ['React', 'Typescript', 'Node.js'],
    imagePath: 'sygnomics.jpg',
    details: {
      title: 'Slalom Build: Sygnomics Internship Project',
      techDescription: [
        'React',
        'Node.js',
        'TypeScript',
        'Amazon DynamoDB',
        'Amazon Simple Storage Service (Amazon S3)',
        'AWS Lambda',
        'Amazon CloudFront',
        'Amazon Cognito',
      ],
      link: 'https://www.slalombuild.com/our-work/sygnomics',
      imageArray: ['assets/images/sygnomics.jpg'],
    },
  },
  {
    title: 'My Personal Website',
    route: 'personal-website',
    tags: ['Angular', 'Typescript', 'Github Pages'],
    imagePath: 'personal-website.jpg',
    details: {
      title: 'My Personal Website',
      techDescription: ['Angular', 'Typescript', 'Github Pages'],
      imageArray: ['assets/images/personal-website-tour.gif'],
      link: 'https://github.com/drew-post/personal-website',
    },
  },
  {
    title: 'andioop Discord Bot',
    route: 'andioop',
    tags: ['Javascript', 'Discord.js', 'Node.js'],
    imagePath: 'andioop-info.jpg',
    details: {
      title: 'andIOop Discord Bot',
      techDescription: ['Discord.js', 'Javascript', 'Node.js'],
      imageArray: [
        'assets/images/andioop-info.jpg',
        'assets/images/andioop-help.jpg',
        'assets/images/andioop-avatar.gif',
        'assets/images/andioop-cat-fact.gif',
        'assets/images/andioop-random-dog.gif',
        'assets/images/andioop-vine.gif',
      ],
      link: 'https://github.com/drew-post/andioop',
    },
  },
  {
    title: 'Meet the Team Project',
    route: 'meet-the-team',
    tags: ['Angular', 'Typescript'],
    imagePath: 'meet-the-team-homepage.jpg',
    details: {
      title: 'Meet The Team Project',
      techDescription: ['Angular', 'TypeScript'],
      imageArray: [
        'assets/images/meet-the-team-view.gif',
        'assets/images/meet-the-team-search.gif',
        'assets/images/meet-the-team-sort.gif',
      ],
      link: 'https://github.com/drew-post/meet-the-team',
    },
  },
];
