export const projectData = {
  section_title: "Selected work",
  section_sub_title:
    "A collection of real-world and academic projects built across Android, Web, Hardware, and System domains.",
  projects: [
    {
      icon: "📱",
      badge: "Android · Firebase",
      title: "Smart Home Dashboard — Android App",
      description:
        "A native Android application built with Android Studio that allows users to monitor and control smart home devices in real time. Uses Firebase Realtime Database for live device state synchronization.",
      tags: ["Android Studio", "Java", "Firebase", "Realtime DB"],
    },
    {
      icon: "🌐",
      badge: "Web · Firebase",
      title: "Smart Home Dashboard — Web Application",
      description:
        "A responsive web-based dashboard for controlling and monitoring smart home devices. Built with JavaScript and Firebase, providing a browser-accessible interface alongside the Android app.",
      tags: ["JavaScript", "HTML/CSS", "Firebase", "Responsive"],
    },
    {
      icon: "🔧",
      badge: "Hardware · IoT",
      title: "Smart Home Hardware — Implementation",
      description:
        "Physical implementation of the smart home system using microcontrollers and sensors. Integrates hardware components with the Android and Web dashboards via Firebase to enable real device control.",
      tags: ["IoT", "Microcontroller", "Firebase", "Sensors"],
    },
    {
      icon: "🎓",
      badge: "Java · OOP",
      title: "Student Result Management System",
      description:
        "A Java-based console application to manage and calculate student grades, GPA, and results. Demonstrates strong OOP principles including inheritance, encapsulation, and file I/O.",
      tags: ["Java", "OOP", "File I/O", "Console App"],
    },
    {
      icon: "💰",
      badge: "Python · CLI",
      title: "Expense Tracker — CLI Tool",
      description:
        "A Python command-line tool for tracking daily income and expenses, generating monthly summaries, and saving records to CSV. Practical automation script showcasing Python scripting skills.",
      tags: ["Python", "CSV", "Automation", "Linux"],
    },
    {
      icon: "🔍",
      badge: "Python · Networking",
      title: "Network Port Scanner",
      description:
        "A lightweight Python script that scans a target IP address for open ports and displays active services. Built to strengthen networking fundamentals and socket programming knowledge on Linux.",
      tags: ["Python", "Networking", "Sockets", "Linux"],
    },
    {
      icon: "🧮",
      badge: "C++ · Algorithms",
      title: "Scientific Calculator — C++",
      description:
        "A console-based scientific calculator written in C++ supporting arithmetic, trigonometry, logarithms, and power functions. Showcases strong C++ fundamentals and algorithm implementation.",
      tags: ["C++", "Math", "Algorithms", "Console"],
    },
  ],
} as const;
