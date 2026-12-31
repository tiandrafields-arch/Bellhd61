const DATA = {
 "registration": {
  "date": "2026-12-01",
  "status": "Active and inactive registrations",
  "total": 25839,
  "democratic": 16560,
  "republican": 2115,
  "noParty": 6737,
  "otherParties": 427,
  "black": 19287,
  "white": 5242,
  "otherRace": 1310,
  "source": "https://electionstatistics.sos.la.gov/Data/Registration_Statistics/parish/2026_1201_par_comb.xlsx",
  "sourceRow": "PAR 17 REP 061"
 },
 "baseline": {
  "date": "2022-12",
  "total": 25589,
  "democratic": 17280,
  "republican": 2066,
  "otherParty": 6243,
  "black": 19379,
  "white": 5128,
  "otherRace": 1082,
  "source": "https://redist.legis.la.gov/2023_07/Adopted%20Plans%20From%20the%202022%201st%20Extraordinary%20Session/House/Reports/Report%20-%20House%20Districts%20by%20Parish%20%26%20Precinct%20-%20Pop%20%282020%29%2C%20VAP%20%282020%29%20and%20Registration%20%2812-2022%29.pdf"
 },
 "sources": {
  "registration": "https://electionstatistics.sos.la.gov/Data/Registration_Statistics/parish/2026_1201_par_comb.xlsx",
  "precincts": "https://maps.brla.gov/gis/rest/services/Governmental_Units/Voting_Precinct/MapServer/0",
  "council": "https://maps.brla.gov/gis/rest/services/Governmental_Units/Council_District/MapServer/0",
  "precinctVotes": "https://maps.brla.gov/gis/rest/services/Demographic/General_Election_20241105/MapServer/8",
  "houseCrosscheck": "https://maps.brla.gov/gis/rest/services/Governmental_Units/LA_House/MapServer/0",
  "enactedMap": "https://house.legis.la.gov/H_Reps/DistMaps24/Act%204%20%28HB14%29%201st%20ES%202022%20-%20House%20District%2061.pdf",
  "aggregateVotes": "https://voterportal.sos.la.gov/ElectionResults/ElectionResults/Data?blob=20241105/csv/ByPrecinct_66922.csv",
  "turnout": "https://electionstatistics.sos.la.gov/Data/Post_Election_Statistics/parish/2026_1212_par.pdf",
  "history": "https://www.multistate.us/elections/district?st=LA&chamber=House&d=61",
  "issues": "https://alfredbell.com/issues",
  "rules": "https://www.sos.la.gov/elections-voting/how-candidates-are-elected",
  "election": "https://www.sos.la.gov/media/byfpyc5f/elections-calendar-2027.pdf",
  "finance": "https://www.ethics.la.gov/Pub/CampFinan/Sched/20270206.pdf",
  "watch": "https://house.louisiana.gov/H_Misc/proclamations/House%20District%20No.%2061%20Proclamation.pdf"
 },
 "calendar": [
  {
   "date": "2026-12-28",
   "title": "Petition deadline passed",
   "detail": "The deadline to submit nominating petitions to the registrar has passed.",
   "source": "https://www.sos.la.gov/media/byfpyc5f/elections-calendar-2027.pdf",
   "category": "Watch"
  },
  {
   "date": "2027-01-04",
   "title": "House resignation takes effect",
   "detail": "C. Denise Marcelle leaves office at 9:30 a.m. The Speaker signed the proclamation on December 22.",
   "source": "https://house.louisiana.gov/H_Misc/proclamations/House%20District%20No.%2061%20Proclamation.pdf",
   "category": "Election"
  },
  {
   "date": "2027-01-05",
   "title": "Qualifying closes January 7 at 4:30 p.m.",
   "detail": "File the notice of candidacy and qualifying fee or certified petition with the proper official. Retain the receipt.",
   "source": "https://house.louisiana.gov/H_Misc/proclamations/House%20District%20No.%2061%20Proclamation.pdf",
   "category": "Election",
   "end": "2027-01-07"
  },
  {
   "date": "2027-01-06",
   "title": "Register in person or by mail",
   "detail": "Primary election registration deadline.",
   "source": "https://www.sos.la.gov/media/byfpyc5f/elections-calendar-2027.pdf",
   "category": "Election"
  },
  {
   "date": "2027-01-07",
   "title": "Primary finance report • 30 days",
   "detail": "Report through December 28. Check the starting date against the prior annual report and first transaction. File electronically and keep the receipt.",
   "source": "https://www.ethics.la.gov/Pub/CampFinan/Sched/20270206.pdf",
   "category": "Finance"
  },
  {
   "date": "2027-01-12",
   "title": "Candidate financial disclosure",
   "detail": "Expected deadline based on three business days after qualifying closes. Check whether a prior filing satisfies the requirement.",
   "source": "https://www.legis.la.gov/legis/Law.aspx?d=469719",
   "category": "Finance"
  },
  {
   "date": "2027-01-14",
   "title": "Candidacy objection deadline",
   "detail": "Ordinary deadline at 4:30 p.m. Confirm court procedure with Louisiana election counsel.",
   "source": "https://legis.la.gov/legis/LawPrint.aspx?d=81410",
   "category": "Watch"
  },
  {
   "date": "2027-01-16",
   "title": "Register online for the primary",
   "detail": "Complete online registration through GeauxVote.",
   "source": "https://www.sos.la.gov/media/byfpyc5f/elections-calendar-2027.pdf",
   "category": "Election"
  },
  {
   "date": "2027-01-18",
   "title": "Primary special reporting",
   "detail": "Report covered transactions within two business days. Check district receipts above $1,000 and qualifying payments over $500 to endorsers against the Board schedule.",
   "source": "https://www.ethics.la.gov/Pub/CampFinan/Sched/20270206.pdf",
   "category": "Finance",
   "end": "2027-02-06"
  },
  {
   "date": "2027-01-23",
   "title": "Early voting for the primary",
   "detail": "8:30 a.m. to 6 p.m. Closed Sunday, January 24.",
   "source": "https://www.sos.la.gov/elections-voting/ways-to-vote",
   "category": "Election",
   "end": "2027-01-30"
  },
  {
   "date": "2027-01-27",
   "title": "Primary finance report • 10 days",
   "detail": "Report December 29 through January 17.",
   "source": "https://www.ethics.la.gov/Pub/CampFinan/Sched/20270206.pdf",
   "category": "Finance"
  },
  {
   "date": "2027-02-02",
   "title": "Request an absentee ballot • primary",
   "detail": "Standard deadline. Check exceptions for military, overseas and hospitalized voters.",
   "source": "https://www.sos.la.gov/elections-voting/ways-to-vote",
   "category": "Election"
  },
  {
   "date": "2027-02-05",
   "title": "Return an absentee ballot • primary",
   "detail": "Standard receipt deadline. Confirm exceptions with the registrar.",
   "source": "https://www.sos.la.gov/elections-voting/ways-to-vote",
   "category": "Election"
  },
  {
   "date": "2027-02-06",
   "title": "Special primary",
   "detail": "Polls open from 7 a.m. to 8 p.m. Central. Check your voting location in GeauxVote.",
   "source": "https://www.sos.la.gov/elections-voting/ways-to-vote",
   "category": "Election"
  },
  {
   "date": "2027-02-10",
   "title": "Register in person or by mail for the runoff",
   "detail": "Applies if a runoff is needed.",
   "source": "https://www.sos.la.gov/media/byfpyc5f/elections-calendar-2027.pdf",
   "category": "Election"
  },
  {
   "date": "2027-02-20",
   "title": "Register online for the runoff",
   "detail": "Applies if a runoff is needed.",
   "source": "https://www.sos.la.gov/media/byfpyc5f/elections-calendar-2027.pdf",
   "category": "Election"
  },
  {
   "date": "2027-02-22",
   "title": "General special reporting",
   "detail": "Report covered transactions within two business days. Check district receipts above $1,000 and qualifying payments over $500 to endorsers against the Board schedule.",
   "source": "https://www.ethics.la.gov/Pub/CampFinan/Sched/20270206.pdf",
   "category": "Finance",
   "end": "2027-03-13"
  },
  {
   "date": "2027-02-27",
   "title": "Early voting for the runoff",
   "detail": "If needed. 8:30 a.m. to 6 p.m. Closed Sunday, February 28.",
   "source": "https://www.sos.la.gov/elections-voting/ways-to-vote",
   "category": "Election",
   "end": "2027-03-06"
  },
  {
   "date": "2027-03-03",
   "title": "All primary candidates file",
   "detail": "The general report covers January 18 through February 21. All primary candidates must file.",
   "source": "https://www.ethics.la.gov/Pub/CampFinan/Sched/20270206.pdf",
   "category": "Finance"
  },
  {
   "date": "2027-03-09",
   "title": "Request an absentee ballot • runoff",
   "detail": "Standard deadline. Check exceptions for military, overseas and hospitalized voters.",
   "source": "https://www.sos.la.gov/elections-voting/ways-to-vote",
   "category": "Election"
  },
  {
   "date": "2027-03-12",
   "title": "Return an absentee ballot • runoff",
   "detail": "Standard receipt deadline. Confirm exceptions with the registrar.",
   "source": "https://www.sos.la.gov/elections-voting/ways-to-vote",
   "category": "Election"
  },
  {
   "date": "2027-03-13",
   "title": "Special runoff if needed",
   "detail": "Polls open from 7 a.m. to 8 p.m. Central. Check your voting location in GeauxVote.",
   "source": "https://www.sos.la.gov/elections-voting/ways-to-vote",
   "category": "Election"
  },
  {
   "date": "2027-04-22",
   "title": "Report after the general election",
   "detail": "For candidates in the general election. Covers February 22 through April 12.",
   "source": "https://www.ethics.la.gov/Pub/CampFinan/Sched/20270206.pdf",
   "category": "Finance"
  },
  {
   "date": "2028-03-15",
   "title": "Annual and supplemental reporting",
   "detail": "Review year end cash, liabilities and activity with the treasurer. See the Board schedule for applicability.",
   "source": "https://www.ethics.la.gov/Pub/CampFinan/Sched/20270206.pdf",
   "category": "Finance"
  }
 ],
 "turnout": [
  {
   "label": "Gubernatorial primary · 2023 / 10",
   "registered": 26005,
   "votes": 7245,
   "source": "https://electionstatistics.sos.la.gov/Data/Post_Election_Statistics/statewide/2023_1014_sta.pdf"
  },
  {
   "label": "Gubernatorial general · 2023 / 11",
   "registered": 26049,
   "votes": 4028,
   "source": "https://electionstatistics.sos.la.gov/Data/Post_Election_Statistics/statewide/2023_1118_sta.pdf"
  },
  {
   "label": "Presidential election · 2024 / 11",
   "registered": 26397,
   "votes": 14757,
   "source": "https://electionstatistics.sos.la.gov/Data/Post_Election_Statistics/statewide/2024_1105_sta.pdf"
  },
  {
   "label": "May primary election · 2026 / 05",
   "registered": 25638,
   "votes": 8524,
   "source": "https://electionstatistics.sos.la.gov/Data/Post_Election_Statistics/statewide/2026_0516_sta.pdf"
  },
  {
   "label": "June election · 2026 / 06",
   "registered": 25676,
   "votes": 5768,
   "source": "https://electionstatistics.sos.la.gov/Data/Post_Election_Statistics/statewide/2026_0627_sta.pdf"
  },
  {
   "label": "Federal midterm election · 2026 / 11",
   "registered": 25689,
   "votes": 12171,
   "source": "https://electionstatistics.sos.la.gov/Data/Post_Election_Statistics/statewide/2026_1103_sta.pdf"
  },
  {
   "label": "December runoff · 2026 / 12",
   "registered": 25846,
   "votes": 6441,
   "source": "https://electionstatistics.sos.la.gov/Data/Post_Election_Statistics/statewide/2026_1212_sta.pdf"
  }
 ],
 "precinctTurnout": [
  {
   "id": "1-2",
   "registered": 1347,
   "votes": 121
  },
  {
   "id": "1-7",
   "registered": 902,
   "votes": 332
  },
  {
   "id": "1-14",
   "registered": 1194,
   "votes": 316
  },
  {
   "id": "1-27",
   "registered": 975,
   "votes": 215
  },
  {
   "id": "1-28",
   "registered": 993,
   "votes": 229
  },
  {
   "id": "1-29",
   "registered": 906,
   "votes": 216
  },
  {
   "id": "1-30",
   "registered": 807,
   "votes": 157
  },
  {
   "id": "1-31",
   "registered": 1574,
   "votes": 283
  },
  {
   "id": "1-32",
   "registered": 1112,
   "votes": 267
  },
  {
   "id": "1-33",
   "registered": 813,
   "votes": 277
  },
  {
   "id": "1-36",
   "registered": 1241,
   "votes": 264
  },
  {
   "id": "1-37",
   "registered": 1537,
   "votes": 385
  },
  {
   "id": "1-40",
   "registered": 959,
   "votes": 306
  },
  {
   "id": "1-50",
   "registered": 935,
   "votes": 245
  },
  {
   "id": "1-54",
   "registered": 1073,
   "votes": 436
  },
  {
   "id": "1-57",
   "registered": 840,
   "votes": 233
  },
  {
   "id": "1-61",
   "registered": 1282,
   "votes": 268
  },
  {
   "id": "1-62",
   "registered": 945,
   "votes": 263
  },
  {
   "id": "1-63",
   "registered": 1005,
   "votes": 216
  },
  {
   "id": "1-64",
   "registered": 722,
   "votes": 250
  },
  {
   "id": "1-78",
   "registered": 1236,
   "votes": 354
  },
  {
   "id": "1-93",
   "registered": 403,
   "votes": 64
  },
  {
   "id": "1-96",
   "registered": 1331,
   "votes": 417
  },
  {
   "id": "1-104",
   "registered": 1714,
   "votes": 327
  }
 ],
 "council2020": "In 2020, Bell received 1,908 votes in the council primary and 2,368 in the runoff against LaMont Cole.",
 "decAreas": {
  "1-2": {
   "registered": 1346,
   "white": 42,
   "black": 1238,
   "raceOther": 66,
   "dem": 861,
   "rep": 34,
   "noParty": 417,
   "otherParty": 34,
   "other": 451
  },
  "1-7": {
   "registered": 901,
   "white": 781,
   "black": 59,
   "raceOther": 61,
   "dem": 359,
   "rep": 195,
   "noParty": 331,
   "otherParty": 16,
   "other": 347
  },
  "1-14": {
   "registered": 1195,
   "white": 10,
   "black": 1157,
   "raceOther": 28,
   "dem": 917,
   "rep": 24,
   "noParty": 235,
   "otherParty": 19,
   "other": 254
  },
  "1-27": {
   "registered": 974,
   "white": 16,
   "black": 934,
   "raceOther": 24,
   "dem": 730,
   "rep": 18,
   "noParty": 212,
   "otherParty": 14,
   "other": 226
  },
  "1-28": {
   "registered": 993,
   "white": 22,
   "black": 929,
   "raceOther": 42,
   "dem": 729,
   "rep": 31,
   "noParty": 225,
   "otherParty": 8,
   "other": 233
  },
  "1-29": {
   "registered": 905,
   "white": 18,
   "black": 851,
   "raceOther": 36,
   "dem": 663,
   "rep": 25,
   "noParty": 198,
   "otherParty": 19,
   "other": 217
  },
  "1-30": {
   "registered": 807,
   "white": 16,
   "black": 768,
   "raceOther": 23,
   "dem": 600,
   "rep": 25,
   "noParty": 161,
   "otherParty": 21,
   "other": 182
  },
  "1-31": {
   "registered": 1578,
   "white": 68,
   "black": 1459,
   "raceOther": 51,
   "dem": 1107,
   "rep": 48,
   "noParty": 402,
   "otherParty": 21,
   "other": 423
  },
  "1-32": {
   "registered": 1112,
   "white": 14,
   "black": 1067,
   "raceOther": 31,
   "dem": 811,
   "rep": 26,
   "noParty": 253,
   "otherParty": 22,
   "other": 275
  },
  "1-33": {
   "registered": 813,
   "white": 564,
   "black": 199,
   "raceOther": 50,
   "dem": 320,
   "rep": 218,
   "noParty": 264,
   "otherParty": 11,
   "other": 275
  },
  "1-36": {
   "registered": 1241,
   "white": 201,
   "black": 972,
   "raceOther": 68,
   "dem": 778,
   "rep": 87,
   "noParty": 348,
   "otherParty": 28,
   "other": 376
  },
  "1-37": {
   "registered": 1535,
   "white": 656,
   "black": 770,
   "raceOther": 109,
   "dem": 919,
   "rep": 154,
   "noParty": 434,
   "otherParty": 28,
   "other": 462
  },
  "1-40": {
   "registered": 959,
   "white": 745,
   "black": 129,
   "raceOther": 85,
   "dem": 375,
   "rep": 221,
   "noParty": 343,
   "otherParty": 20,
   "other": 363
  },
  "1-50": {
   "registered": 935,
   "white": 26,
   "black": 863,
   "raceOther": 46,
   "dem": 695,
   "rep": 25,
   "noParty": 205,
   "otherParty": 10,
   "other": 215
  },
  "1-54": {
   "registered": 1072,
   "white": 137,
   "black": 837,
   "raceOther": 98,
   "dem": 717,
   "rep": 112,
   "noParty": 233,
   "otherParty": 10,
   "other": 243
  },
  "1-57": {
   "registered": 840,
   "white": 564,
   "black": 226,
   "raceOther": 50,
   "dem": 358,
   "rep": 196,
   "noParty": 276,
   "otherParty": 10,
   "other": 286
  },
  "1-61": {
   "registered": 1282,
   "white": 30,
   "black": 1205,
   "raceOther": 47,
   "dem": 903,
   "rep": 46,
   "noParty": 316,
   "otherParty": 17,
   "other": 333
  },
  "1-62": {
   "registered": 944,
   "white": 12,
   "black": 891,
   "raceOther": 41,
   "dem": 707,
   "rep": 20,
   "noParty": 201,
   "otherParty": 16,
   "other": 217
  },
  "1-63": {
   "registered": 1004,
   "white": 12,
   "black": 964,
   "raceOther": 28,
   "dem": 764,
   "rep": 29,
   "noParty": 186,
   "otherParty": 25,
   "other": 211
  },
  "1-64": {
   "registered": 720,
   "white": 636,
   "black": 31,
   "raceOther": 53,
   "dem": 232,
   "rep": 197,
   "noParty": 277,
   "otherParty": 14,
   "other": 291
  },
  "1-78": {
   "registered": 1235,
   "white": 128,
   "black": 1050,
   "raceOther": 57,
   "dem": 844,
   "rep": 84,
   "noParty": 294,
   "otherParty": 13,
   "other": 307
  },
  "1-93": {
   "registered": 403,
   "white": 46,
   "black": 336,
   "raceOther": 21,
   "dem": 245,
   "rep": 31,
   "noParty": 122,
   "otherParty": 5,
   "other": 127
  },
  "1-96": {
   "registered": 1331,
   "white": 255,
   "black": 962,
   "raceOther": 114,
   "dem": 814,
   "rep": 149,
   "noParty": 361,
   "otherParty": 7,
   "other": 368
  },
  "1-104": {
   "registered": 1714,
   "white": 243,
   "black": 1390,
   "raceOther": 81,
   "dem": 1112,
   "rep": 120,
   "noParty": 443,
   "otherParty": 39,
   "other": 482
  }
 },
 "races": [
  {
   "date": "July 11, 2020",
   "office": "State committee 61 B",
   "status": "Won",
   "b": 1904,
   "t": 4224,
   "rows": {
    "2": [
     43,
     84
    ],
    "7": [
     32,
     82
    ],
    "14": [
     108,
     220
    ],
    "26": [
     30,
     74
    ],
    "27": [
     83,
     152
    ],
    "28": [
     69,
     138
    ],
    "29": [
     53,
     124
    ],
    "30": [
     51,
     102
    ],
    "32": [
     104,
     176
    ],
    "33": [
     21,
     62
    ],
    "36": [
     52,
     157
    ],
    "37": [
     47,
     124
    ],
    "40": [
     15,
     81
    ],
    "50": [
     83,
     142
    ],
    "54": [
     127,
     368
    ],
    "57": [
     16,
     53
    ],
    "61": [
     84,
     156
    ],
    "62": [
     87,
     168
    ],
    "63": [
     70,
     121
    ],
    "64": [
     10,
     47
    ],
    "104": [
     77,
     179
    ],
    "999": [
     642,
     1414
    ]
   },
   "url": "https://voterportal.sos.la.gov/ElectionResults/ElectionResults/Data?blob=20200711/csv/ByPrecinct_57878.csv"
  },
  {
   "date": "Nov 3, 2020",
   "office": "Council 7 primary",
   "status": "Advanced",
   "b": 1908,
   "t": 13991,
   "rows": {
    "10": [
     58,
     387
    ],
    "14": [
     79,
     586
    ],
    "15": [
     94,
     567
    ],
    "26": [
     48,
     251
    ],
    "27": [
     73,
     400
    ],
    "28": [
     55,
     369
    ],
    "29": [
     54,
     356
    ],
    "30": [
     56,
     347
    ],
    "31": [
     99,
     559
    ],
    "32": [
     101,
     503
    ],
    "35": [
     32,
     327
    ],
    "37": [
     64,
     441
    ],
    "39": [
     33,
     326
    ],
    "40": [
     29,
     285
    ],
    "48": [
     45,
     619
    ],
    "50": [
     61,
     365
    ],
    "57": [
     14,
     226
    ],
    "61": [
     68,
     444
    ],
    "62": [
     42,
     344
    ],
    "63": [
     94,
     406
    ],
    "64": [
     21,
     244
    ],
    "999": [
     688,
     5639
    ]
   },
   "url": "https://voterportal.sos.la.gov/ElectionResults/ElectionResults/Data?blob=20201103/csv/ByPrecinct_60282.csv"
  },
  {
   "date": "Dec 5, 2020",
   "office": "Council 7 runoff",
   "status": "Lost",
   "b": 2368,
   "t": 8467,
   "rows": {
    "10": [
     79,
     257
    ],
    "14": [
     119,
     465
    ],
    "15": [
     115,
     399
    ],
    "26": [
     39,
     148
    ],
    "27": [
     85,
     318
    ],
    "28": [
     78,
     264
    ],
    "29": [
     66,
     244
    ],
    "30": [
     62,
     219
    ],
    "31": [
     118,
     377
    ],
    "32": [
     118,
     346
    ],
    "35": [
     85,
     280
    ],
    "37": [
     100,
     335
    ],
    "39": [
     95,
     326
    ],
    "40": [
     75,
     272
    ],
    "48": [
     168,
     550
    ],
    "50": [
     78,
     269
    ],
    "57": [
     57,
     176
    ],
    "61": [
     114,
     333
    ],
    "62": [
     86,
     322
    ],
    "63": [
     91,
     285
    ],
    "64": [
     68,
     210
    ],
    "999": [
     472,
     2072
    ]
   },
   "url": "https://voterportal.sos.la.gov/ElectionResults/ElectionResults/Data?blob=20201205/csv/ByPrecinct_61464.csv"
  },
  {
   "date": "March 23, 2024",
   "office": "State committee 61 B",
   "status": "Lost",
   "b": 916,
   "t": 2361,
   "rows": {
    "2": [
     6,
     16
    ],
    "7": [
     15,
     66
    ],
    "14": [
     60,
     101
    ],
    "27": [
     31,
     58
    ],
    "28": [
     28,
     68
    ],
    "29": [
     38,
     64
    ],
    "30": [
     22,
     48
    ],
    "31": [
     49,
     93
    ],
    "32": [
     54,
     92
    ],
    "33": [
     10,
     34
    ],
    "36": [
     27,
     70
    ],
    "37": [
     22,
     66
    ],
    "40": [
     9,
     53
    ],
    "50": [
     23,
     61
    ],
    "54": [
     31,
     90
    ],
    "57": [
     8,
     37
    ],
    "61": [
     42,
     92
    ],
    "62": [
     42,
     83
    ],
    "63": [
     31,
     55
    ],
    "64": [
     10,
     33
    ],
    "78": [
     25,
     63
    ],
    "93": [
     6,
     16
    ],
    "96": [
     19,
     78
    ],
    "104": [
     26,
     77
    ],
    "999": [
     282,
     847
    ]
   },
   "url": "https://voterportal.sos.la.gov/ElectionResults/ElectionResults/Data?blob=20240323/csv/ByPrecinct_65156.csv"
  },
  {
   "date": "Nov 5, 2024",
   "office": "Council 7 primary",
   "status": "Lost",
   "b": 6092,
   "t": 12895,
   "rows": {
    "14": [
     186,
     418
    ],
    "15": [
     157,
     391
    ],
    "26": [
     82,
     189
    ],
    "27": [
     111,
     281
    ],
    "28": [
     112,
     269
    ],
    "29": [
     82,
     240
    ],
    "30": [
     141,
     289
    ],
    "31": [
     179,
     465
    ],
    "32": [
     171,
     367
    ],
    "33": [
     138,
     256
    ],
    "35": [
     159,
     305
    ],
    "37": [
     180,
     404
    ],
    "39": [
     204,
     311
    ],
    "40": [
     189,
     308
    ],
    "48": [
     309,
     479
    ],
    "50": [
     113,
     272
    ],
    "57": [
     106,
     189
    ],
    "59": [
     73,
     191
    ],
    "61": [
     137,
     348
    ],
    "62": [
     131,
     315
    ],
    "63": [
     145,
     311
    ],
    "64": [
     107,
     219
    ],
    "65": [
     145,
     252
    ],
    "73": [
     146,
     366
    ],
    "999": [
     2589,
     5460
    ]
   },
   "url": "https://voterportal.sos.la.gov/ElectionResults/ElectionResults/Data?blob=20241105/csv/ByPrecinct_66922.csv"
  }
 ],
 "refs": {
  "pro": "https://house.louisiana.gov/H_Misc/proclamations/House%20District%20No.%2061%20Proclamation.pdf",
  "cand": "https://voterportal.sos.la.gov/CandidateInquiry/ParishCandidate/Print?electionDate=02%2F06%2F2027&electionId=353&parishId=18",
  "dec": "https://voterportal.sos.la.gov/ElectionResults/ElectionResults/Data?blob=20261212/csv/ByPrecinct_71342.csv",
  "nov": "https://voterportal.sos.la.gov/ElectionResults/ElectionResults/Data?blob=20261103/csv/ByPrecinct_70180.csv",
  "c329": "https://voterportal.sos.la.gov/CandidateInquiry/ParishCandidate/Print?electionDate=03%2F23%2F2024&electionId=329&parishId=18",
  "bell": "https://alfredbell.com/",
  "jamie": "https://electjamierobinson.com/about",
  "changes": "https://electionstatistics.sos.la.gov/Data/Polling_Location_Changes/2026%20Polling%20Location%20Changes.xlsx",
  "sta": "https://electionstatistics.sos.la.gov/Data/Post_Election_Statistics/statewide/2026_1212_sta.pdf",
  "126538": "https://ethics.la.gov/CampaignFinanceSearch/ShowEFormPDF.aspx?Save=PDF&ReportID=126538",
  "126539": "https://ethics.la.gov/CampaignFinanceSearch/ShowEFormPDF.aspx?Save=PDF&ReportID=126539",
  "126540": "https://ethics.la.gov/CampaignFinanceSearch/ShowEFormPDF.aspx?Save=PDF&ReportID=126540"
 }
};

// District totals and current precinct area counts. Tiers run from zero to three recorded dates.
DATA.voterFile = {
 "records": 19721,
 "codes": 32,
 "tiers": [
  10043,
  3330,
  2913,
  3435
 ],
 "participation": [
  6613,
  6892,
  5956
 ],
 "areas": {
  "1-2": [
   560,
   96,
   56,
   57
  ],
  "1-7": [
   251,
   135,
   139,
   196
  ],
  "1-14": [
   450,
   144,
   152,
   187
  ],
  "1-27": [
   375,
   135,
   110,
   127
  ],
  "1-28": [
   398,
   120,
   95,
   137
  ],
  "1-29": [
   401,
   131,
   91,
   113
  ],
  "1-30": [
   302,
   112,
   90,
   78
  ],
  "1-31": [
   658,
   181,
   135,
   152
  ],
  "1-32": [
   387,
   144,
   132,
   143
  ],
  "1-33": [
   267,
   144,
   146,
   125
  ],
  "1-36": [
   525,
   155,
   151,
   174
  ],
  "1-37": [
   597,
   189,
   166,
   169
  ],
  "1-40": [
   318,
   148,
   134,
   145
  ],
  "1-50": [
   405,
   113,
   92,
   140
  ],
  "1-54": [
   382,
   164,
   168,
   224
  ],
  "1-57": [
   323,
   136,
   91,
   119
  ],
  "1-61": [
   517,
   173,
   135,
   133
  ],
  "1-62": [
   368,
   116,
   111,
   168
  ],
  "1-63": [
   414,
   98,
   90,
   112
  ],
  "1-64": [
   230,
   129,
   104,
   130
  ],
  "1-78": [
   487,
   146,
   168,
   156
  ],
  "1-93": [
   159,
   53,
   38,
   41
  ],
  "1-96": [
   531,
   191,
   158,
   197
  ],
  "1-104": [
   738,
   177,
   161,
   212
  ]
 }
};
