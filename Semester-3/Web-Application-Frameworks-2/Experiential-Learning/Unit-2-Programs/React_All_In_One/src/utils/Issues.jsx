const issues = [
    {
      id: 1,
      status: "New",
      owner: "Ramesh",
      effort: 5,
      created: new Date("2024-11-27"),
      due: undefined,
      title: "Error in the console when clicking",
    },
    {
      id: 2,
      status: "Assigned",
      owner: "Sita",
      effort: 3,
      created: new Date("2024-11-26"),
      due: new Date("2024-12-01"),
      title: "API response time is too slow",
    },
    {
      id: 3,
      status: "In Progress",
      owner: "Anil",
      effort: 8,
      created: new Date("2024-11-25"),
      due: new Date("2024-12-03"),
      title: "UI alignment issues on the login page",
    },
  ];
  
  export default issues;