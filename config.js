// URL of the deployed Google Apps Script web app for internal referee storage.
// Replace the placeholder below with your actual deployment URL after deploying
// the script from google-apps-script/referee-storage.gs.
const REFEREE_API_URL = 'https://script.google.com/macros/s/AKfycbylQXFLxtKASmHWdWE9-LMDWkp48wmaAqXrHPi9O07b_H5AZ6lBoVg-1SphJ3q_sruD4g/exec';

const teamConfig = [
    // Dames
    { teamId: "364085", internalName: "Dames 1", cabinesBefore13h: { 
        cabineHome: "11", cabineAway: "8"
    }, cabinesAfter13h: { 
        cabineHome: "11", cabineAway: "8"
    }},
    { teamId: "364484", internalName: "Dames 2", cabinesBefore13h: { 
        cabineHome: "6", cabineAway: "2"
    }, cabinesAfter13h: { 
        cabineHome: "6", cabineAway: "2"
    }},

    // Meisjes
    { teamId: "380702", internalName: "MU20 Barcelona Girls", cabinesBefore13h: { 
        cabineHome: "11", cabineAway: "6"
    }, cabinesAfter13h: { 
        cabineHome: "11", cabineAway: "6"
    }},
    { teamId: "380703", internalName: "MU16 Ajax Girls", cabinesBefore13h: { 
        cabineHome: "-", cabineAway: "-"
    }, cabinesAfter13h: { 
        cabineHome: "-", cabineAway: "-"
    }},

    // Senioren Heren
    // Heren 1 always uses cabines 1+2 (home) and 5+6 (away), so these are not editable in the UI.
    { teamId: "364477", internalName: "Heren 1", cabinesEditable: false, cabinesBefore13h: { 
        cabineHome: "1 + 2", cabineAway: "5 + 6"
    }, cabinesAfter13h: { 
        cabineHome: "1 + 2", cabineAway: "5 + 6"
    }},
    { teamId: "364485", internalName: "Heren 2", cabinesBefore13h: { 
        cabineHome: "11", cabineAway: "8"
    }, cabinesAfter13h: { 
        cabineHome: "11", cabineAway: "8"
    }},
    { teamId: "367644", internalName: "Heren 3", cabinesBefore13h: { 
        cabineHome: "2", cabineAway: "6"
    }, cabinesAfter13h: { 
        cabineHome: "2", cabineAway: "6"
    }},
    { teamId: "367646", internalName: "Heren 4", cabinesBefore13h: { 
        cabineHome: "11", cabineAway: "8"
    }, cabinesAfter13h: { 
        cabineHome: "10", cabineAway: "7"
    }},
    { teamId: "367645", internalName: "Heren 5", cabinesBefore13h: { 
        cabineHome: "10", cabineAway: "7"
    }, cabinesAfter13h: { 
        cabineHome: "10", cabineAway: "7"
    }},
    { teamId: "367649", internalName: "Heren 6", cabinesBefore13h: { 
        cabineHome: "9", cabineAway: "4"
    }, cabinesAfter13h: { 
        cabineHome: "9", cabineAway: "4"
    }},
    { teamId: "367648", internalName: "Heren 7", cabinesBefore13h: { 
        cabineHome: "11", cabineAway: "8"
    }, cabinesAfter13h: { 
        cabineHome: "2", cabineAway: "6"
    }},
    { teamId: "364486", internalName: "Heren 8", cabinesBefore13h: { 
        cabineHome: "11", cabineAway: "6"
    }, cabinesAfter13h: { 
        cabineHome: "11", cabineAway: "6"
    }},
    { teamId: "380941", internalName: "Heren 9", cabinesBefore13h: { 
        cabineHome: "10", cabineAway: "7"
    }, cabinesAfter13h: { 
        cabineHome: "10", cabineAway: "7"
    }},
    { teamId: "367647", internalName: "Heren 10", cabinesBefore13h: { 
        cabineHome: "10", cabineAway: "7"
    }, cabinesAfter13h: { 
        cabineHome: "10", cabineAway: "7"
    }},
    
    // Vets
    { teamId: "364487", internalName: "Veteranen", cabinesBefore13h: { 
        cabineHome: "2", cabineAway: "6"
    }, cabinesAfter13h: { 
        cabineHome: "2", cabineAway: "6"
    }},

    // Jeugd
    { teamId: "364488", internalName: "U21 BD", cabinesBefore13h: { 
        cabineHome: "8", cabineAway: "2"
    }, cabinesAfter13h: { 
        cabineHome: "8", cabineAway: "2"
    }},
    { teamId: "388034", internalName: "U21 PSG", cabinesBefore13h: { 
        cabineHome: "8", cabineAway: "2"
    }, cabinesAfter13h: { 
        cabineHome: "8", cabineAway: "2"
    }},
    { teamId: "388035", internalName: "U21 St Etienne", cabinesBefore13h: { 
        cabineHome: "9", cabineAway: "1"
    }, cabinesAfter13h: { 
        cabineHome: "9", cabineAway: "1"
    }},
    { teamId: "378982", internalName: "U17 Lazio Roma", cabinesBefore13h: { 
        cabineHome: "10", cabineAway: "5"
    }, cabinesAfter13h: { 
        cabineHome: "10", cabineAway: "5"
    }},
    { teamId: "378985", internalName: "U17 AS Fiorentina", cabinesBefore13h: { 
        cabineHome: "7", cabineAway: "4"
    }, cabinesAfter13h: { 
        cabineHome: "7", cabineAway: "4"
    }},
    { teamId: "378981", internalName: "U16 Benfica", cabinesBefore13h: { 
        cabineHome: "9", cabineAway: "1"
    }, cabinesAfter13h: { 
        cabineHome: "9", cabineAway: "1"
    }},
    { teamId: "378980", internalName: "U15 Celta Paars", cabinesBefore13h: { 
        cabineHome: "10", cabineAway: "5"
    }, cabinesAfter13h: { 
        cabineHome: "10", cabineAway: "5"
    }},
    { teamId: "378986", internalName: "U15 Celta Wit", cabinesBefore13h: { 
        cabineHome: "8", cabineAway: "2"
    }, cabinesAfter13h: { 
        cabineHome: "8", cabineAway: "2"
    }},
    { teamId: "387810", internalName: "U14 Getafe", cabinesBefore13h: { 
        cabineHome: "8", cabineAway: "2"
    }, cabinesAfter13h: { 
        cabineHome: "8", cabineAway: "2"
    }},
    { teamId: "378979", internalName: "U14 Madrid", cabinesBefore13h: { 
        cabineHome: "11", cabineAway: "6"
    }, cabinesAfter13h: { 
        cabineHome: "11", cabineAway: "6"
    }},
    { teamId: "378976", internalName: "U13 Man City", cabinesBefore13h: { 
        cabineHome: "9", cabineAway: "1"
    }, cabinesAfter13h: { 
        cabineHome: "9", cabineAway: "1"
    }},
    { teamId: "378977", internalName: "U13 Man United", cabinesBefore13h: { 
        cabineHome: "7", cabineAway: "4"
    }, cabinesAfter13h: { 
        cabineHome: "7", cabineAway: "4"
    }},
    { teamId: "378974", internalName: "U12 Napoli", cabinesBefore13h: { 
        cabineHome: "7", cabineAway: "4"
    }, cabinesAfter13h: { 
        cabineHome: "7", cabineAway: "4"
    }},
    { teamId: "378975", internalName: "U12 Sampdoria", cabinesBefore13h: { 
        cabineHome: "7", cabineAway: "4"
    }, cabinesAfter13h: { 
        cabineHome: "7", cabineAway: "4"
    }},
    { teamId: "379974", internalName: "U12 Inter Milaan", cabinesBefore13h: { 
        cabineHome: "9", cabineAway: "1"
    }, cabinesAfter13h: { 
        cabineHome: "9", cabineAway: "1"
    }},
    { teamId: "378972", internalName: "U11 Celtic", cabinesBefore13h: { 
        cabineHome: "9", cabineAway: "1"
    }, cabinesAfter13h: { 
        cabineHome: "9", cabineAway: "1"
    }},
    { teamId: "378973", internalName: "U11 Rangers", cabinesBefore13h: { 
        cabineHome: "7", cabineAway: "4"
    }, cabinesAfter13h: { 
        cabineHome: "7", cabineAway: "4"
    }},
    { teamId: "378967", internalName: "U10 Arsenal", cabinesBefore13h: { 
        cabineHome: "9", cabineAway: "1"
    }, cabinesAfter13h: { 
        cabineHome: "9", cabineAway: "1"
    }},
    { teamId: "378966", internalName: "U10 Chelsea", cabinesBefore13h: { 
        cabineHome: "9", cabineAway: "1"
    }, cabinesAfter13h: { 
        cabineHome: "9", cabineAway: "1"
    }},
    { teamId: "378965", internalName: "U10 Liverpool", cabinesBefore13h: { 
        cabineHome: "7", cabineAway: "4"
    }, cabinesAfter13h: { 
        cabineHome: "7", cabineAway: "4"
    }},
    { teamId: "378964", internalName: "U9 Bayer Leverkusen", cabinesBefore13h: { 
        cabineHome: "-", cabineAway: "-"
    }, cabinesAfter13h: { 
        cabineHome: "-", cabineAway: "-"
    }},
    { teamId: "378963", internalName: "U9 Bayern München", cabinesBefore13h: { 
        cabineHome: "-", cabineAway: "-"
    }, cabinesAfter13h: { 
        cabineHome: "-", cabineAway: "-"
    }},
    { teamId: "378962", internalName: "U9 Eintr. Frankfurt", cabinesBefore13h: { 
        cabineHome: "-", cabineAway: "-"
    }, cabinesAfter13h: { 
        cabineHome: "-", cabineAway: "-"
    }},
    { teamId: "378960", internalName: "U8 Porto", cabinesBefore13h: { 
        cabineHome: "-", cabineAway: "-"
    }, cabinesAfter13h: { 
        cabineHome: "-", cabineAway: "-"
    }},
    { teamId: "378959", internalName: "U8 Sporting", cabinesBefore13h: { 
        cabineHome: "-", cabineAway: "-"
    }, cabinesAfter13h: { 
        cabineHome: "-", cabineAway: "-"
    }},
    { teamId: "378958", internalName: "U8 Braga", cabinesBefore13h: { 
        cabineHome: "-", cabineAway: "-"
    }, cabinesAfter13h: { 
        cabineHome: "-", cabineAway: "-"
    }},
    { teamId: "378955", internalName: "U7 PSV", cabinesBefore13h: { 
        cabineHome: "-", cabineAway: "-"
    }, cabinesAfter13h: { 
        cabineHome: "-", cabineAway: "-"
    }},
    { teamId: "378957", internalName: "U7 Feyenoord", cabinesBefore13h: { 
        cabineHome: "-", cabineAway: "-"
    }, cabinesAfter13h: { 
        cabineHome: "-", cabineAway: "-"
    }},
    { teamId: "378953", internalName: "U6 FC Kopenhagen", cabinesBefore13h: { 
        cabineHome: "-", cabineAway: "-"
    }, cabinesAfter13h: { 
        cabineHome: "-", cabineAway: "-"
    }},
    { teamId: "378954", internalName: "U6 Brondby", cabinesBefore13h: { 
        cabineHome: "-", cabineAway: "-"
    }, cabinesAfter13h: { 
        cabineHome: "-", cabineAway: "-"
    }},
];

const barServiceConfig = [
  {
    "date": "05/09/2026",
    "playerShifts": [
      { "startTime": "09:00", "endTime": "13:00", "team": "Matisse Loveniers", "player": "Heren 8" },
      { "startTime": "11:00", "endTime": "15:00", "team": "Jonas Marichal", "player": "Heren 8" },
      { "startTime": "14:00", "endTime": "18:00", "team": "Michiel Mattheeusen", "player": "Heren 8" },
      { "startTime": "16:00", "endTime": "20:00", "team": "Kobe Peter Van Elsen", "player": "Heren 8" },
    ],
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U14 Madrid",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "U12 Sampdoria",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U15 Celta Wit",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U21 BD",
        "amountOfParents": 1
      }
    ]
  },
    {
    "date": "06/09/2026",
    "playerShifts": [
        { "startTime": "10:30", "endTime": "14:30", "team": "Lies Noe", "player": "D1" },
        { "startTime": "12:30", "endTime": "16:30", "team": "Anneleen Goethals", "player": "D1" },
        { "startTime": "14:30", "endTime": "18:30", "team": "Lisa Baekelandt", "player": "D2" },
        { "startTime": "16:00", "endTime": "20:00", "team": "Katharina Gremminger", "player": "D2" }
    ],
    "teamShifts": []
  },
  {
    "date": "12/09/2026",
    "playerShifts": [
      { "startTime": "09:00", "endTime": "13:00", "team": "Luka Revijn", "player": "H4" },
      { "startTime": "11:00", "endTime": "15:00", "team": "Xander Rooman", "player": "H4" },
      { "startTime": "14:00", "endTime": "18:00", "team": "Kenan Salim", "player": "H4" },
      { "startTime": "16:00", "endTime": "20:00", "team": "Andrew Sneij", "player": "H4" }
    ],
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U11 Celtic",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "U15 Celta Paars",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U14 Getafe",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U16 Benfica",
        "amountOfParents": 1
      }
    ]
  },
    {
    "date": "13/09/2026",
    "playerShifts": [
        { "startTime": "10:30", "endTime": "14:30", "team": "Lina De Roeck", "player": "D2" },
        { "startTime": "13:00", "endTime": "17:00", "team": "Benny Bracke", "player": "Vets" },
        { "startTime": "16:00", "endTime": "20:00", "team": "Joris Beens", "player": "Vets" }
    ],
    "teamShifts": []
  },
  {
    "date": "19/09/2026",
    "playerShifts": [
        { "startTime": "09:00", "endTime": "13:00", "team": "David Janssen", "player": "H1&2" },
        { "startTime": "11:00", "endTime": "15:00", "team": "Thibaut Debaenst", "player": "H1&2" },
        { "startTime": "14:00", "endTime": "18:00", "team": "Jeroen Demarbaix", "player": "H1&2" },
        { "startTime": "16:00", "endTime": "20:00", "team": "Maarten Demarbaix", "player": "H1&2" }
    ],
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U10 Arsenal",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "U12 Inter Milaan",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U17 Lazio Roma",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U21 St Etienne",
        "amountOfParents": 1
      }
    ]
  },
    {
    "date": "20/09/2026",
    "playerShifts": [
        { "startTime": "10:30", "endTime": "14:30", "team": "Margot Michielsen", "player": "D2" },
        { "startTime": "13:00", "endTime": "17:00", "team": "Sara Kockx", "player": "D2" },
        { "startTime": "14:30", "endTime": "18:30", "team": "Ann-Sophie Leroy", "player": "D2" },
        { "startTime": "16:00", "endTime": "20:00", "team": "Heleen Luyckx", "player": "D2" }
    ],
    "teamShifts": []
  },
  {
    "date": "26/09/2026",
    "playerShifts": [
        { "startTime": "09:00", "endTime": "13:00", "team": "Viktor Joossens", "player": "H9" },
        { "startTime": "11:00", "endTime": "15:00", "team": "Leto Lambrigts", "player": "H9" },
        { "startTime": "14:00", "endTime": "18:00", "team": "Stan Leysens", "player": "H9" },
        { "startTime": "16:00", "endTime": "20:00", "team": "Rayan Meljado", "player": "H9" }
    ],
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U11 Rangers",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "MU20 Barcelona Girls",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U13 Man United",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U21 PSG",
        "amountOfParents": 1
      }
    ]
  },
  {
    "date": "27/09/2026",
    "playerShifts": [
        { "startTime": "10:30", "endTime": "14:30", "team": "Evelien Jorens", "player": "D2" },
        { "startTime": "13:00", "endTime": "17:00", "team": "Jordy Cathoir", "player": "Vets" },
        { "startTime": "14:30", "endTime": "18:30", "team": "Stefaan Castelein", "player": "Vets" },
        { "startTime": "16:00", "endTime": "20:00", "team": "Johan Herstraete", "player": "Vets" }
    ],
    "teamShifts": []
  },
  {
    "date": "01/10/2026",
    "playerShifts": [],
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": null,
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": null,
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": null,
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U14 Getafe",
        "amountOfParents": 1
      }
    ]
  },
  {
    "date": "03/10/2026",
    "playerShifts": [],
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U10 Liverpool",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "U12 Napoli",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U17 AS Fiorentina",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U21 BD",
        "amountOfParents": 1
      }
    ]
  },
  {
    "date": "10/10/2026",
    "playerShifts": [],
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U9 Bayern München",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "U14 Madrid",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U15 Celta Wit",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U21 PSG",
        "amountOfParents": 1
      }
    ]
  },
  {
    "date": "17/10/2026",
    "playerShifts": [],
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U9 Bayer Leverkusen",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "U10 Chelsea",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U13 Man City",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U16 Benfica",
        "amountOfParents": 1
      }
    ]
  },
  {
    "date": "24/10/2026",
    "playerShifts": [],
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U9 Eintr. Frankfurt",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "U15 Celta Paars",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U13 Man City",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U21 PSG",
        "amountOfParents": 1
      }
    ]
  },
  {
    "date": "31/10/2026",
    "playerShifts": [],
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U7 Feyenoord",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "U14 Madrid",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U17 Lazio Roma",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U21 St Etienne",
        "amountOfParents": 1
      }
    ]
  },
  {
    "date": "07/11/2026",
    "playerShifts": [],
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U6 FC Kopenhagen",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "MU20 Barcelona Girls",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U14 Getafe",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U16 Benfica",
        "amountOfParents": 1
      }
    ]
  },
  {
    "date": "14/11/2026",
    "playerShifts": [],
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U8 Porto",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "U12 Sampdoria",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U17 AS Fiorentina",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U21 BD",
        "amountOfParents": 1
      }
    ]
  },
  {
    "date": "21/11/2026",
    "playerShifts": [],
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U8 Sporting",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "U12 Inter Milaan",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U15 Celta Wit",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U21 PSG",
        "amountOfParents": 1
      }
    ]
  },
  {
    "date": "28/11/2026",
    "playerShifts": [],
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U8 Braga",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "U12 Napoli",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U13 Man United",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U21 St Etienne",
        "amountOfParents": 1
      }
    ]
  },
  {
    "date": "05/12/2026",
    "playerShifts": [],
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "MU16 Ajax Girls",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "U12 Sampdoria",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U17 Lazio Roma",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U21 BD",
        "amountOfParents": 1
      }
    ]
  },
  {
    "date": "12/12/2026",
    "playerShifts": [],
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U12 Sampdoria",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "U10 Chelsea",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U12 Inter Milaan",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": null,
        "amountOfParents": 1
      }
    ]
  },
    {
    "date": "09/01/2027",
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U7 PSV",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "MU16 Ajax Girls",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U17 AS Fiorentina",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U21 PSG",
        "amountOfParents": 3
      }
    ]
  },
  {
    "date": "16/01/2027",
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U6 Brondby",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "U12 Napoli",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U14 Getafe",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U21 St Etienne",
        "amountOfParents": 3
      }
    ]
  },
  {
    "date": "23/01/2027",
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U11 Celtic",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "MU20 Barcelona Girls",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U13 Man United",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U15 Celta Paars",
        "amountOfParents": 3
      }
    ]
  },
  {
    "date": "30/01/2027",
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U10 Arsenal",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "U12 Napoli",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U13 Man City",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U16 Benfica",
        "amountOfParents": 3
      }
    ]
  },
  {
    "date": "13/02/2027",
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U11 Rangers",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "U14 Madrid",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U15 Celta Wit",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U16 Benfica",
        "amountOfParents": 3
      }
    ]
  },
  {
    "date": "20/02/2027",
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U10 Liverpool",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "U10 Chelsea",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U17 Lazio Roma",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U21 PSG",
        "amountOfParents": 3
      }
    ]
  },
  {
    "date": "27/02/2027",
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U9 Bayer Leverkusen",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "MU16 Ajax Girls",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U17 AS Fiorentina",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U21 St Etienne",
        "amountOfParents": 3
      }
    ]
  },
  {
    "date": "06/03/2027",
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U9 Bayern München",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "U14 Madrid",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U14 Getafe",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U21 St Etienne",
        "amountOfParents": 3
      }
    ]
  },
  {
    "date": "13/03/2027",
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U8 Porto",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "MU20 Barcelona Girls",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U15 Celta Wit",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U15 Celta Paars",
        "amountOfParents": 3
      }
    ]
  },
  {
    "date": "20/03/2027",
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U9 Eintr. Frankfurt",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "MU16 Ajax Girls",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U13 Man City",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U16 Benfica",
        "amountOfParents": 3
      }
    ]
  },
  {
    "date": "03/04/2027",
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U8 Sporting",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "MU20 Barcelona Girls",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U17 AS Fiorentina",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U21 PSG",
        "amountOfParents": 3
      }
    ]
  },
  {
    "date": "10/04/2027",
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U8 Braga",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "U10 Chelsea",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U17 Lazio Roma",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U21 St Etienne",
        "amountOfParents": 3
      }
    ]
  },
  {
    "date": "17/04/2027",
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U6 FC Kopenhagen",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "U14 Madrid",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U13 Man United",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U16 Benfica",
        "amountOfParents": 3
      }
    ]
  },
  {
    "date": "24/04/2027",
    "teamShifts": [
      {
        "startTime": "08:30",
        "endTime": "11:00",
        "team": "U7 Feyenoord",
        "amountOfParents": 3
      },
      {
        "startTime": "11:00",
        "endTime": "13:30",
        "team": "U12 Inter Milaan",
        "amountOfParents": 3
      },
      {
        "startTime": "13:30",
        "endTime": "16:00",
        "team": "U15 Celta Wit",
        "amountOfParents": 3
      },
      {
        "startTime": "16:00",
        "endTime": "18:30",
        "team": "U15 Celta Paars",
        "amountOfParents": 3
      }
    ]
  }
];


// Maps RBFA pitch codes to our internal field names
const pitchCodeToFieldName = {
    1: 'A-KGV',
    2: 'B-KGV',
    3: 'C',
};

// The RBFA calendar only gives us a match's start time, not its duration, so we assume
// every match (and therefore its cabine usage) occupies this many minutes. Used to detect
// cabine usage conflicts between teams whose matches overlap in time.
const CABINE_USAGE_DURATION_MINUTES = 120;

// U6, U7, U8 and U9 teams play shorter matches, so their cabine usage is shorter too.
const CABINE_USAGE_DURATION_MINUTES_YOUNGEST = 75;
const YOUNGEST_TEAM_AGE_PREFIXES = ["U6", "U7", "U8", "U9", "U10", "U11", "MU16"];

// Returns the cabine usage duration (in minutes) for a given team's internal name,
// using the shorter duration for U6/U7/U8/U9 teams and the default for everyone else.
function getCabineUsageDurationMinutes(internalName) {
    const isYoungestTeam = YOUNGEST_TEAM_AGE_PREFIXES.some(prefix =>
        internalName && internalName.startsWith(prefix + " ")
    );
    return isYoungestTeam ? CABINE_USAGE_DURATION_MINUTES_YOUNGEST : CABINE_USAGE_DURATION_MINUTES;
}

// A cabine must already be free this many minutes before a match starts (e.g. so the team
// can get ready), so this is subtracted from a match's start time when checking for cabine
// usage conflicts with the preceding match.
const CABINE_FREE_BEFORE_MATCH_MINUTES = 15;

// The valid cabine numbers that can be picked from the editable cabine dropdowns (there is no cabine 3).
const CABINE_DROPDOWN_OPTIONS = ["1", "2", "2L", "2R", "4", "5", "5L", "5R", "6", "6L", "6R", "7", "7L", "7R", "8", "8L", "8R", "9", "9L", "9R", "10", "10L", "10R", "11", "11L", "11R", "tennis"];

// On Saturdays, some field + kickoff-time combinations use a completely fixed cabine plan
// instead of each team's own configured cabine preference (which is why several youth teams
// above have "-" configured - they're covered by this table instead). Each entry lists the
// field, the kickoff time (as minutes-from-midnight, e.g. 9:30 -> 570) and one cabine pair per
// match expected in that exact slot; pairs are handed out in the order the matches appear for
// that field.
const SATURDAY_CABINE_OVERRIDES = [
    { fieldName: 'A-KGV', startMinutes: 9 * 60, cabinePairs: [
        { cabineHome: "11L", cabineAway: "6L" },
        { cabineHome: "11R", cabineAway: "6R" },
        { cabineHome: "8R", cabineAway: "2R" },
    ]},
    { fieldName: 'A-KGV', startMinutes: 9 * 60 + 30, cabinePairs: [
        { cabineHome: "8L", cabineAway: "2L" },
        { cabineHome: "8R", cabineAway: "2R" }
    ]},
    { fieldName: 'A-KGV', startMinutes: 10 * 60 + 30, cabinePairs: [
        { cabineHome: "11L", cabineAway: "6L" },
        { cabineHome: "11R", cabineAway: "6R" },
        { cabineHome: "8", cabineAway: "tennis" }
    ]},
    { fieldName: 'A-KGV', startMinutes: 12 * 60, cabinePairs: [
        { cabineHome: "8", cabineAway: "2" },
    ]},
    { fieldName: 'A-KGV', startMinutes: 12 * 60 + 15, cabinePairs: [
        { cabineHome: "8", cabineAway: "2" },
    ]},
    { fieldName: 'A-KGV', startMinutes: 14 * 60 + 30, cabinePairs: [
        { cabineHome: "11", cabineAway: "6" },
    ]},
    { fieldName: 'A-KGV', startMinutes: 17 * 60, cabinePairs: [
        { cabineHome: "7", cabineAway: "4" },
    ]},

    { fieldName: 'B-KGV', startMinutes: 9 * 60 + 30, cabinePairs: [
        { cabineHome: "9", cabineAway: "1" },
        { cabineHome: "7", cabineAway: "4" }
    ]},
    { fieldName: 'B-KGV', startMinutes: 11 * 60 + 30, cabinePairs: [
        { cabineHome: "9", cabineAway: "1" },
        { cabineHome: "7", cabineAway: "4" }
    ]},
    { fieldName: 'B-KGV', startMinutes: 14 * 60, cabinePairs: [
        { cabineHome: "9", cabineAway: "1" },
    ]},
    { fieldName: 'B-KGV', startMinutes: 14 * 60 + 30, cabinePairs: [
        { cabineHome: "9", cabineAway: "1" },
        { cabineHome: "7", cabineAway: "4" }
    ]},
    { fieldName: 'B-KGV', startMinutes: 17 * 60, cabinePairs: [
        { cabineHome: "9", cabineAway: "1" },
    ]},

    { fieldName: 'C', startMinutes: 10 * 60, cabinePairs: [
        { cabineHome: "10", cabineAway: "5" }
    ]},
    { fieldName: 'C', startMinutes: 11 * 60, cabinePairs: [
        { cabineHome: "10", cabineAway: "5" }
    ]},
    { fieldName: 'C', startMinutes: 14 * 60, cabinePairs: [
        { cabineHome: "10", cabineAway: "5" }
    ]},
    { fieldName: 'C', startMinutes: 14 * 60 + 30, cabinePairs: [
        { cabineHome: "10", cabineAway: "5" }
    ]},
        { fieldName: 'C', startMinutes: 17 * 60, cabinePairs: [
        { cabineHome: "8", cabineAway: "2" }
    ]},
];
