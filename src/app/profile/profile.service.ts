// import { Injectable } from '@angular/core';
// import { Observable } from 'rxjs';
// import { Tag } from '../_models/Tag';
// import { Project } from '../_models/Project';

// @Injectable({
//   providedIn: 'root',
// })
// export class ProfileService {
//   constructor() {}

//   getAboutInfo(): string[] {
//     return [
//       `<p class="about-text">With 5 years of Software Development experience, currently crafting solutions for environmental health 
//       at the Office of Water Programs, my work as a Full Stack Developer involves building web applications 
//       that detect harmful chemicals in water resources. With a focus on <span class="highlight">React</span>, 
//       Tailwind CSS, and JavaScript, I bring innovative approaches to frontend creation. Meanwhile, 
//       Python, Flask, and MSSQL underpin a robust backend system.Our collaborative efforts support the 
//       California State Water Resources Control Board's mission to ensure water safety.</p>`,

//       `<p class="about-text">As a Master of Science candidate in Computer Science at California State University-Sacramento, 
//       I'm sharpening my expertise in data structures, algorithms, and database management systems. 
//       This academic foundation complements my hands-on experience, where I proactively address technical 
//       challenges and contribute to the advancement of web technologies. Motivated by a commitment to 
//       societal betterment, I continuously explore new technologies to enhance our digital world.</p>`,

//       `<p class="about-text">Here are a few technologies I’ve been working with recently:<br><br>
//         <ul class="tech-list">
//         <div>
//           <li>JavaScript (ES6+)</li>
//           <li>TypeScript</li>
//           <li>React</li>
//           </div>
//           <div>
//           <li>Python</li>
//           <li>SQL Alchemy</li>
//           <li>Microsoft SQL Server</li>
//           </div>
//         </ul>
//       </p>`,
//     ];
//   }

//   skillsData: any = [
//     {
//       id: '1',
//       skill: 'JAVASCRIPT',
//       progress: '80%',
//     },
//     {
//       id: '2',
//       skill: 'REACT',
//       progress: '70%',
//     },
    
//     {
//       id: '3',
//       skill: 'NODE',
//       progress: '60%',
//     },

    
//     {
//       id: '4',
//       skill: 'HTML',
//       progress: '80%',
//     },
//     {
//       id: '5',
//       skill: 'CSS',
//       progress: '80%',
//     },
//     {
//       id: '6',
//       skill: 'PYTHON',
//       progress: '60%',
//     },
    
  
//   ];

//   skills(): Observable<any> {
//     return this.skillsData;
//   }

//   projects: Project[] = [
//           {
//         id: 0,
//         title: 'Linkedin Automatic Refferal Request',
//         description:
//         'I developed a LinkedIn referral automation system using Python and Selenium to simplify the process of connecting with professionals for job referrals. The tool automatically searches for relevant employees based on company and role, sends personalized connection requests, and tracks responses in real time. Integrated intelligent message templates to ensure genuine and human-like communication. This project significantly reduced the manual effort required for networking and improved the efficiency of referral outreach by over 50%'.

//         githubLink: 'https://github.com/NEKKALAPUSIVASATYASAILIKHITHA/linkedintool',
//         image: '../../assets/images/tutorial_website.png',
//         technologies: [Tag.PYTHON, Tag.SELENIUM, Tag.AUTOMATION, Tag.WEB_SCRAPING],

//       },
//       {
//         id: 1,
//         title: 'Interactive News Analysis',
//         description:
//         'I developed an AI-based news understanding system that allows users to upload three news articles and interact with them through natural language queries. The model processes and extracts contextual information from the articles to answer user questions accurately. This project leverages Natural Language Processing (NLP) and machine learning techniques to enhance content comprehension and enable interactive exploration of news data.'
//         githubLink: 'https://github.com/NEKKALAPUSIVASATYASAILIKHITHA/newsresearchtool',
//         image: '../../assets/images/insta_blocker.png',
//          technologies: [Tag.PYTHON, Tag.FLASK, Tag.NLP],


//       },

    
//   ];

//   GetProjects() {
//     return this.projects;
//   }

//   GetProjectById(id: number): Project {
//     let project = this?.projects?.find((project) => project?.id === id);
//     if (project === undefined) {
//       throw new TypeError('There is no project that matches.' + id);
//     }
//     return project;
//   }
// }
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Tag } from '../_models/Tag';
import { Project } from '../_models/Project';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  constructor() {}

  getAboutInfo(): string[] {
    return [
      `<p class="about-text">I am <span class="highlight">Nekkalapu Siva Satya Sai Likhitha</span>, an Information Technology student passionate about building intelligent and user-friendly applications. My curiosity for how technology enhances real-world experiences has driven me to explore both software development and machine learning. I enjoy transforming data and ideas into meaningful, interactive solutions.</p>`,

      `<p class="about-text">I am currently strengthening my skills in data structures, algorithms, and machine learning concepts, while also exploring projects that merge web technologies with intelligent systems. I’m motivated by curiosity, creativity, and a drive to innovate through technology.</p>`,

      `<p class="about-text">Here are a few technologies I’ve been working with recently:<br><br>
        <ul class="tech-list">
          <div>
            <li>Python</li>
            <li>Flask</li>
            <li>Machine Learning</li>
          </div>
          <div>
            <li>React</li>
            <li>TypeScript</li>
            <li>HTML & CSS</li>
          </div>
        </ul>
      </p>`,
    ];
  }

  skillsData: any = [
    { id: '1', skill: 'PYTHON', progress: '85%' },
    { id: '2', skill: 'FLASK', progress: '75%' },
    { id: '3', skill: 'MACHINE LEARNING', progress: '70%' },
    { id: '4', skill: 'REACT', progress: '70%' },
    { id: '5', skill: 'HTML', progress: '80%' },
    { id: '6', skill: 'CSS', progress: '80%' },
  ];

  skills(): Observable<any> {
    return of(this.skillsData);
  }

  projects: Project[] = [
    {
      id: 0,
      title: 'LinkedIn Automatic Referral Request',
      description:
        'I developed a LinkedIn referral automation system using Python and Selenium to simplify the process of connecting with professionals for job referrals. The tool automatically searches for relevant employees based on company and role, sends personalized connection requests, and tracks responses in real time. Intelligent message templates ensure genuine and human-like communication, improving referral outreach efficiency by over 50%.',
      githubLink: 'https://github.com/NEKKALAPUSIVASATYASAILIKHITHA/linkedintool',
      image: '../../assets/images/tutorial_website.png',
      technologies: [Tag.PYTHON, Tag.SELENIUM, Tag.AUTOMATION, Tag.WEB_SCRAPING],
    },
    {
      id: 1,
      title: 'Interactive News Analysis',
      description:
        'I developed an AI-based news understanding system that allows users to upload three news articles and interact with them through natural language queries. The model processes and extracts contextual information from the articles to answer user questions accurately. This project leverages Natural Language Processing (NLP) and machine learning techniques to enhance content comprehension and enable interactive exploration of news data.',
      githubLink: 'https://github.com/NEKKALAPUSIVASATYASAILIKHITHA/newsresearchtool',
      image: '../../assets/images/insta_blocker.png',
      technologies: [Tag.PYTHON, Tag.FLASK, Tag.NLP],
    },
  ];

  GetProjects() {
    return this.projects;
  }

  GetProjectById(id: number): Project {
    const project = this.projects.find((project) => project.id === id);
    if (!project) {
      throw new TypeError('There is no project that matches id: ' + id);
    }
    return project;
  }
}
