// projects

export const projects = [
  {
    title: 'CCDI Varsity Conditioning App',
    label: 'Capstone',
    year: 'In progress',
    role: 'Lead Programmer',
    summary:
      'A mobile application designed for the CCDI Wildcats Basketball Team to streamline training management, attendance monitoring, and athlete performance tracking. Developed using React Native (Expo) and Supabase.',
    problem:
      'Coaches and athletes previously relied on manual record-keeping, spreadsheets, and messaging platforms to manage training activities, attendance, and performance records. This made it difficult to organize information and monitor athlete progress consistently.',
    built: [
      'Implemented secure authentication and role-based access for administrators, coaches, and athletes.',
      'Developed user interfaces for different user roles using React Native and Expo Router.',
      'Integrated Supabase for database management and application data storage.',
      'Worked with the development team using Git and GitHub for version control and collaboration.',
    ],
    challenge:
      'Integrating authentication and role-based access while ensuring that users were directed to the correct screens based on their assigned roles. This involved configuring Supabase authentication, retrieving user roles from the database, and implementing the appropriate navigation flow.',
    stack: ['React Native', 'Expo', 'Supabase'],
    icon: '/varsity-icon.png',
    image: null,
    screens: ['/varsity-login.jpg', '/varsity-menu.jpg'],
    live: null,
    repo: null,
  },
]
