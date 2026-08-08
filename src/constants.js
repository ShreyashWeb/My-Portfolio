// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';

// Experience Section Logo's
import navoditaLogo from './assets/company_logo/Navodita InfoTech Logo.webp';
import itvedantLogo from './assets/company_logo/IT Vedant Logo.png';
import google_logo from './assets/company_logo/Google Ambassador Logo.jpeg';
import GFG_logo from './assets/company_logo/GFG Logo.jpg';

// Education Section Logo's
import SrmcemLogo from './assets/education_logo/Srmcem logo.png';
import BPSLogo from './assets/education_logo/BPS logo.png';
import MontfortLogo from './assets/education_logo/MONTFORT logo.jpg';

// Project Section Logo's
import githubdetLogo from './assets/work_logo/github_det.png';
import csprepLogo from './assets/work_logo/cs_prep.png';
import movierecLogo from './assets/work_logo/movie_rec.png';
import taskremLogo from './assets/work_logo/task_rem.png';
import npmLogo from './assets/work_logo/npm.png';
import webverLogo from './assets/work_logo/web_dig.png';
import cmLogo from './assets/work_logo/cm.png';
import imagesearchLogo from './assets/work_logo/image_search.png';
import removebgLogo from './assets/work_logo/remove_bg.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'SASS', logo: sassLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Angular', logo: angularLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Springboot', logo: springbootLogo },
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Firebase', logo: firebaseLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Compass', logo: mcLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];

export const experiences = [
    {
      id: 0,
      img: GFG_logo,
      role: "GFG Campus Mantri",
      company: "GeeksforGeeks",
      date: "Jun 2026 - Present",
      desc: "Appointed as the official GeeksforGeeks Campus Mantri (Campus Ambassador) to promote coding, Data Structures & Algorithms (DSA), and technical learning initiatives on campus. Drive awareness by connecting students with GeeksforGeeks learning resources, career opportunities, and programs. Foster an active tech and programming community through organizing hands-on workshops, coding contests, and collaborative activities, while serving as a strategic bridge between GeeksforGeeks and the student body.",
      skills: [
        "Leadership",
        "Community Building",
        "Data Structures & Algorithms (DSA)",
        "Public Speaking",
        "Event Management",
        "Communication",
        "Teamwork",
        "Strategic Advocacy",
      ],
    },
    {
      id: 1,
      img: google_logo,
      role: "Google Student Ambassador",
      company: "Google Student Ambassadors (India) ",
      date: "May 2026 - Present",
      desc: "Selected as a Google Student Ambassador 2026 to promote innovation, leadership, and AI-driven learning. Drive awareness and adoption of Gemini AI tools by helping students explore practical applications in academics, productivity, and creativity. Foster a collaborative tech culture by organizing workshops, tech events, and student-led learning programs, working closely with the global ambassador network to execute impactful initiatives.",
      skills: [
        "Leadership",
        "Community Building",
        "Public Speaking",
        "Gemini AI & Tools",
        "Event Management",
        "Communication",
        "Teamwork",
        "Strategic Collaboration",
      ],
    },
    {
      id: 2,
      img: navoditaLogo,
      role: "Machine Learning Intern",
      company: "Navodita Infotech",
      date: "May 2026 - June 2026",
      desc: "Gained hands-on experience in Natural Language Processing (NLP) and machine learning workflows. Learned to clean and preprocess raw text data (TF-IDF vectorization), train and benchmark multiple classifiers (Logistic Regression, SVM, Naive Bayes), and tune hyperparameters to optimize performance. Acquired experience in model evaluation using confusion matrices and interpreting feature importance. Successfully translated notebook-level ML models into production-ready web interfaces using Streamlit, learning how to present predictions, confidence scores, and model comparisons in an interactive UI.",
      skills: [
        "Python",
        "Streamlit",
        "Natural Language Processing (NLP)",
        "Scikit-Learn",
        "Machine Learning",
        "Data Preprocessing",
        "Hyperparameter Tuning",
        "Jupyter Notebook",
        "Data Visualization",
      ],
    },
    {
      id: 3,
      img: itvedantLogo,
      role: "Full Stack Developer Intern",
      company: "Vibgyor Advicorp Pvt. Ltd.",
      date: "Feb 2026 - Apr 2026",
      desc: "Contributed to backend and frontend development as a Full Stack Developer Intern. Demonstrated a strong understanding of Java and the Spring Boot Framework to develop and optimize RESTful APIs and backend services. Collaborated closely with cross-functional teams to integrate responsive UI layouts, connect relational databases, and deliver high-performance web applications.",
      skills: [
        "Java",
        "Spring Boot",
        "ReactJS",
        "SQL",
        "REST APIs",
        "JavaScript",
        "HTML",
        "CSS",
      ],
    },
  ];
  
  export const education = [
    {
      id: 0,
      img: SrmcemLogo,
      school: "Shri Ramswaroop Memorial College of Engineering and Management, Lucknow",
      date: "Sept 2024 - July 2028",
      grade: "7.81 CGPA",
      desc: "Currently pursuing my Bachelor of Technology in Computer Science & Engineering. My coursework covers core computer science subjects, including Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, and Modern Web Development. I am actively engaged in technical workshops, hackathons, and coding challenges to sharpen my software engineering skills. I enjoy collaborating on peer projects, designing user-centric web applications, and constantly updating my technical stack with emerging AI technologies.",
      degree: "Bachelor of Technology - B.Tech (Computer Science and Engineering)",
    },
    {
      id: 1,
      img: MontfortLogo,
      school: "Montfort Inter College, Lucknow",
      date: "Jun 2022 - July 2024",
      grade: "86%",
      desc: "Successfully completed senior secondary education (Class XII) under the CBSE curriculum, specializing in Physics, Chemistry, and Mathematics (PCM) with Computer Science. Developed strong analytical reasoning and mathematical skills, and discovered my passion for programming during these years through practical lab projects, building a solid base in data structures, algorithms, and structural programming paradigms.",
      degree: "CBSE(XII) - PCM with Computer Science",
    },
    {
      id: 2,
      img: BPSLogo,
      school: "Buddha Public School, Bahraich",
      date: "Apr 2010 - Mar 2022",
      grade: "86%",
      desc: "Completed secondary school education (Class X) under the CBSE board, securing academic honors. Acquired a strong foundational understanding in mathematics, sciences, and logical analysis. Actively participated in school science exhibitions, math quizzes, and early computer classes, sparking my initial curiosity in technology and computing systems.",
      degree: "CBSE(X), Science with Computer Applications",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "GitHub Profile Detective",
      description:
        "A powerful and user-friendly React.js application designed to uncover and showcase detailed GitHub profile information. Simply enter a GitHub username, and the app fetches comprehensive data, including profile stats, repositories, followers, and contributions. The intuitive interface ensures a seamless experience, making it a must-visit tool for developers and recruiters.",
      image: githubdetLogo,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
      github: "https://github.com/codingmastr/GitHub-Profile-Search-App-Using-React-JS",
      webapp: "https://githubprofiledetective.netlify.app/",
    },
    {
      id: 1,
      title: "CS Prep",
      description:
        "A full-stack quiz-based platform designed for GATE/UGC NET students to practice previous year questions and create customized tests. The platform offers comprehensive profile stats and detailed results, helping students track and improve their preparation journey effectively.",
      image: csprepLogo,
      tags: ["React JS", "Node.js", "MongoDB", "Express", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/codingmastr/CSPrep",
      webapp: "https://csprep.netlify.app/",
    },
    {
      id: 2,
      title: "Movie Recommendation App",
      description:
        "A React-based web application that provides movie recommendations based on different criteria, such as genres, user preferences, and popular trends. The intuitive design and smooth experience make it a go-to app for movie enthusiasts.",
      image: movierecLogo,
      tags: ["React JS", "API", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/codingmastr/Movie-Recommendation-App",
      webapp: "https://movie-recommendation-app-jet.vercel.app/",
    },
    {
      id: 3,
      title: "Email Validator NPM Package",
      description:
        "An efficient and customizable NPM package for validating email addresses. Built using React.js and Node.js, it provides robust validation features to help developers ensure that email inputs meet required formats and standards.",
      image: npmLogo,
      tags: ["React JS", "Node.js", "NPM", "Validation"],
      github: "https://github.com/codingmastr/cmtk-email-validator",
      webapp: "https://www.npmjs.com/package/cmtk-email-validator",
    },
    {
      id: 4,
      title: "Task Reminder Chrome Extension Tool",
      description:
        "A productivity-boosting Chrome extension designed to help users manage and remember their daily tasks. Built using JavaScript, it offers a simple interface with reminders and task notifications to keep users on track.",
      image: taskremLogo,
      tags: ["JavaScript", "Chrome Extension", "HTML", "CSS"],
      github: "https://github.com/codingmastr/Task-Reminder-Tool",
      webapp: "chrome://extensions/?id=kngheeibjnnidhfoomkpnbeghackheci",
    },
    {
      id: 5,
      title: "Webverse Digital",
      description:
        "The official website for Webverse Digital, a creative digital marketing agency. Built using HTML, CSS, and JavaScript, it features visually appealing animations and a clean design to showcase the agency's services.",
      image: webverLogo,
      tags: ["HTML", "CSS", "JavaScript", "Framer Motion"],
      github: "https://github.com/codingmastr/Webverse-Digital",
      webapp: "https://webversedigital.com/",
    },
    {
      id: 6,
      title: "Coding Master",
      description:
        "An ed-tech platform where users can access tech and coding-related blogs, notes, interview questions, e-books, and premium content with payment integration. Built with full-stack technologies for a seamless learning experience.",
      image: cmLogo,
      tags: ["React JS", "Node.js", "MongoDB", "Express", "Payment Integration"],
      github: "https://codingmasterweb.in/",
      webapp: "https://codingmasterweb.in/",
    },
    {
      id: 7,
      title: "Image Search App",
      description:
        "A React.js-based image search application that allows users to search and download high-quality images from the web. Built using external APIs to ensure a vast library of results for various queries.",
      image: imagesearchLogo,
      tags: ["React JS", "API", "Search Feature", "CSS", "Javascript"],
      github: "https://github.com/codingmastr/Image-Search-App",
      webapp: "https://imagsearch.netlify.app/",
    },
    {
      id: 8,
      title: "Image Background Remover",
      description:
        "An efficient background removal app built with React.js and API integration. Users can upload any image, remove the background, and download the transparent version for further use.",
      image: removebgLogo,
      tags: ["React JS", "API", "Image Processing", "HTML", "CSS", "Javascript"],
      github: "https://github.com/codingmastr/Image-Background-Remover",
      webapp: "https://removeyourbg.netlify.app/",
    },
  ];  