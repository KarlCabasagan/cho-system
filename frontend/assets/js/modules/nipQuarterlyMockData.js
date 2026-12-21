/**
 * CHO MARAWI PORTAL - NIP QUARTERLY TALLY MOCK DATA
 * Extracted from MARAWI NIP DATA - UPGRADED.xlsx (per brgy & Q1-Q4).
 * Compact [male, female] tuples per (quarter -> month -> barangayId -> antigenId).
 */

export const NIP_ANTIGENS = [
  {
    "id": 1,
    "code": "CPAB",
    "name": "CPAB",
    "label": "1. CPAB - Total"
  },
  {
    "id": 2,
    "code": "BCG",
    "name": "BCG",
    "label": "2. BCG - Total"
  },
  {
    "id": 3,
    "code": "HEPB",
    "name": "HepB, within 24 hours",
    "label": "3. HepB, within 24 hours - Total"
  },
  {
    "id": 4,
    "code": "DPT-",
    "name": "DPT- HiB- HepB 1",
    "label": "4. DPT- HiB- HepB 1 - Total"
  },
  {
    "id": 5,
    "code": "DPT-",
    "name": "DPT- HiB- HepB 2",
    "label": "5. DPT- HiB- HepB 2 - Total"
  },
  {
    "id": 6,
    "code": "DPT-",
    "name": "DPT- HiB- HepB 3",
    "label": "6. DPT- HiB- HepB 3 - Total"
  },
  {
    "id": 7,
    "code": "OPV",
    "name": "OPV 1",
    "label": "7. OPV 1 - Total"
  },
  {
    "id": 8,
    "code": "OPV",
    "name": "OPV 2",
    "label": "8. OPV 2 - Total"
  },
  {
    "id": 9,
    "code": "OPV",
    "name": "OPV 3",
    "label": "9. OPV 3- Total"
  },
  {
    "id": 10,
    "code": "IPV",
    "name": "IPV",
    "label": "10. IPV - Total"
  },
  {
    "id": 11,
    "code": "IPV2",
    "name": "IPV2",
    "label": "11. IPV2 - Total"
  },
  {
    "id": 12,
    "code": "PCV",
    "name": "PCV 1",
    "label": "12. PCV 1 - Total"
  },
  {
    "id": 13,
    "code": "PCV",
    "name": "PCV 2",
    "label": "13. PCV 2 - Total"
  },
  {
    "id": 14,
    "code": "PCV",
    "name": "PCV 3",
    "label": "14. PCV 3 - Total"
  },
  {
    "id": 15,
    "code": "MCV",
    "name": "MCV 1",
    "label": "15. MCV 1 - Total"
  },
  {
    "id": 16,
    "code": "MCV",
    "name": "MCV 2",
    "label": "16. MCV 2 - Total"
  },
  {
    "id": 17,
    "code": "FIC",
    "name": "FIC",
    "label": "17. FIC - Total"
  },
  {
    "id": 18,
    "code": "CIC",
    "name": "CIC",
    "label": "18. CIC - Total"
  }
];

export const NIP_CATCHMENTS = [
  "CHO A",
  "CHO B",
  "CHO C",
  "BASAK MALUTLUT CATHMENT",
  "DIMALNA CATCHMENT",
  "SUGOD CATCHMENT",
  "OLO AMBOLONG CATCHMENT",
  "WAWALAYAN CATCHMENT"
];

export const MOCK_NIP_QUARTERLY_DATA = {"source_file":"MySQL Database (Quarterly Tallies)","year":2026,"updatedAt":"2026-12-21T02:55:00.000Z","barangays":[{"id":1,"name":"BUBONG LUMBAC","catchment":"CHO A","total_pop":589,"year_target":9,"q_target":2,"month_target":1},{"id":2,"name":"BUADI ITOWA","catchment":"CHO A","total_pop":2531,"year_target":41,"q_target":10.25,"month_target":3.42},{"id":3,"name":"SAGONSONGAN HOST","catchment":"CHO A","total_pop":1156,"year_target":40,"q_target":10,"month_target":3.33},{"id":4,"name":"BUBONG PUNUD","catchment":"CHO A","total_pop":2222,"year_target":19,"q_target":4.75,"month_target":1.58},{"id":5,"name":"MIPAGA","catchment":"CHO A","total_pop":1949,"year_target":90,"q_target":22.5,"month_target":7.5},{"id":6,"name":"BUBONG PAGALAMATAN","catchment":"CHO A","total_pop":1556,"year_target":40,"q_target":10,"month_target":3.33},{"id":7,"name":"BUADI PARBA","catchment":"CHO A","total_pop":9999,"year_target":71,"q_target":17.75,"month_target":5.92},{"id":8,"name":"EMIE PUNUD","catchment":"CHO A","total_pop":3004,"year_target":81,"q_target":20.25,"month_target":6.75},{"id":9,"name":"ROROGAGUS PROPER","catchment":"CHO A","total_pop":5144,"year_target":122,"q_target":30.5,"month_target":10.17},{"id":10,"name":"SOMIORANG","catchment":"CHO A","total_pop":623,"year_target":15,"q_target":3.75,"month_target":1.25},{"id":11,"name":"ROROGAGUS EAST","catchment":"CHO A","total_pop":1464,"year_target":99,"q_target":24.75,"month_target":8.25},{"id":12,"name":"DULAY PROPER","catchment":"CHO B","total_pop":5015,"year_target":143,"q_target":35.75,"month_target":11.92},{"id":13,"name":"DULAY WEST","catchment":"CHO B","total_pop":809,"year_target":35,"q_target":8.75,"month_target":2.92},{"id":14,"name":"MALIMONO","catchment":"CHO B","total_pop":2415,"year_target":128,"q_target":32,"month_target":10.67},{"id":15,"name":"CABASARAN","catchment":"CHO B","total_pop":3269,"year_target":97,"q_target":24.25,"month_target":8.08},{"id":16,"name":"BANCO","catchment":"CHO B","total_pop":2218,"year_target":57,"q_target":14.25,"month_target":4.75},{"id":17,"name":"KORMATAN MATAMPAY","catchment":"CHO B","total_pop":1268,"year_target":12,"q_target":3,"month_target":1},{"id":18,"name":"GUIMBA","catchment":"CHO B","total_pop":2220,"year_target":21,"q_target":5.25,"month_target":1.75},{"id":19,"name":"PAPANDAYAN CANIOGAN","catchment":"CHO B","total_pop":2522,"year_target":32,"q_target":8,"month_target":2.67},{"id":20,"name":"PANTAON","catchment":"CHO B","total_pop":515,"year_target":40,"q_target":10,"month_target":3.33},{"id":21,"name":"TOLALI","catchment":"CHO B","total_pop":2278,"year_target":92,"q_target":23,"month_target":7.67},{"id":22,"name":"PAPANDAYAN","catchment":"CHO B","total_pop":3206,"year_target":89,"q_target":22.25,"month_target":7.42},{"id":23,"name":"PANGGAO SADUC","catchment":"CHO C","total_pop":3563,"year_target":106,"q_target":26.5,"month_target":8.83},{"id":24,"name":"SADUC PROPER","catchment":"CHO C","total_pop":1827,"year_target":60,"q_target":15,"month_target":5},{"id":25,"name":"RAYA SADUC","catchment":"CHO C","total_pop":2518,"year_target":102,"q_target":25.5,"month_target":8.5},{"id":26,"name":"LILOD SADUC","catchment":"CHO C","total_pop":3411,"year_target":92,"q_target":23,"month_target":7.67},{"id":27,"name":"MATAMPAY","catchment":"CHO C","total_pop":3992,"year_target":108,"q_target":27,"month_target":9},{"id":28,"name":"TAMPILONG","catchment":"CHO C","total_pop":2187,"year_target":64,"q_target":16,"month_target":5.33},{"id":29,"name":"BUBONGA MARAWI","catchment":"CHO C","total_pop":1968,"year_target":35,"q_target":8.75,"month_target":2.92},{"id":30,"name":"BO.FORT","catchment":"CHO C","total_pop":5948,"year_target":57,"q_target":14.25,"month_target":4.75},{"id":31,"name":"DATU SABER","catchment":"CHO C","total_pop":559,"year_target":109,"q_target":27.25,"month_target":9.08},{"id":32,"name":"MARAWI POBLACION","catchment":"CHO C","total_pop":5425,"year_target":116,"q_target":29,"month_target":9.67},{"id":33,"name":"BANGON","catchment":"UNASSIGNED","total_pop":2260,"year_target":52,"q_target":13,"month_target":4.33},{"id":34,"name":"LUKSADATU","catchment":"UNASSIGNED","total_pop":1057,"year_target":90,"q_target":22.5,"month_target":7.5},{"id":35,"name":"BO.GREEN","catchment":"UNASSIGNED","total_pop":809,"year_target":114,"q_target":28.5,"month_target":9.5},{"id":36,"name":"TUCA","catchment":"UNASSIGNED","total_pop":1371,"year_target":24,"q_target":6,"month_target":2},{"id":37,"name":"LUMBACA TOROS","catchment":"UNASSIGNED","total_pop":559,"year_target":16,"q_target":4,"month_target":1.33},{"id":38,"name":"TOROS","catchment":"UNASSIGNED","total_pop":1529,"year_target":8,"q_target":2,"month_target":0.67},{"id":39,"name":"BACOLOD CHICO","catchment":"UNASSIGNED","total_pop":937,"year_target":25,"q_target":6.25,"month_target":2.08},{"id":40,"name":"AMITO MARANTAO","catchment":"UNASSIGNED","total_pop":2251,"year_target":38,"q_target":9.5,"month_target":3.17},{"id":41,"name":"PINDOLONAN","catchment":"UNASSIGNED","total_pop":1000,"year_target":34,"q_target":8.5,"month_target":2.83},{"id":42,"name":"DAYAWAN","catchment":"UNASSIGNED","total_pop":796,"year_target":32,"q_target":8,"month_target":2.67},{"id":43,"name":"POONA MARANTAO","catchment":"UNASSIGNED","total_pop":1570,"year_target":56,"q_target":14,"month_target":4.67},{"id":44,"name":"BASAK MALUTLUT","catchment":"BASAK MALUTLUT CATHMENT","total_pop":4746,"year_target":96,"q_target":24,"month_target":8},{"id":45,"name":"EAST BASAK","catchment":"BASAK MALUTLUT CATHMENT","total_pop":2288,"year_target":61,"q_target":15.25,"month_target":5.08},{"id":46,"name":"BEYABA DAMAG","catchment":"BASAK MALUTLUT CATHMENT","total_pop":2260,"year_target":66,"q_target":16.5,"month_target":5.5},{"id":47,"name":"CADAYONAN II","catchment":"BASAK MALUTLUT CATHMENT","total_pop":3269,"year_target":93,"q_target":23.25,"month_target":7.75},{"id":48,"name":"DIMALNA","catchment":"DIMALNA CATCHMENT","total_pop":1268,"year_target":165,"q_target":41.25,"month_target":13.75},{"id":49,"name":"CABINGAN","catchment":"DIMALNA CATCHMENT","total_pop":4448,"year_target":158,"q_target":39.5,"month_target":13.17},{"id":50,"name":"RAPASUN","catchment":"DIMALNA CATCHMENT","total_pop":4567,"year_target":75,"q_target":18.75,"month_target":6.25},{"id":51,"name":"LOMIDONG","catchment":"DIMALNA CATCHMENT","total_pop":4431,"year_target":141,"q_target":35.25,"month_target":11.75},{"id":52,"name":"BANGA","catchment":"DIMALNA CATCHMENT","total_pop":1199,"year_target":43,"q_target":10.75,"month_target":3.58},{"id":53,"name":"SUGOD","catchment":"SUGOD CATCHMENT","total_pop":3563,"year_target":81,"q_target":20.25,"month_target":6.75},{"id":54,"name":"KILALA","catchment":"SUGOD CATCHMENT","total_pop":478,"year_target":52,"q_target":13,"month_target":4.33},{"id":55,"name":"PATANI","catchment":"SUGOD CATCHMENT","total_pop":1096,"year_target":77,"q_target":19.25,"month_target":6.42},{"id":56,"name":"PUGAAN","catchment":"SUGOD CATCHMENT","total_pop":1161,"year_target":81,"q_target":20.25,"month_target":6.75},{"id":57,"name":"AMBOLONG","catchment":"OLO AMBOLONG CATCHMENT","total_pop":1094,"year_target":58,"q_target":14.5,"month_target":4.83},{"id":58,"name":"OLO AMBOLONG","catchment":"OLO AMBOLONG CATCHMENT","total_pop":2415,"year_target":54,"q_target":13.5,"month_target":4.5},{"id":59,"name":"PARIDI","catchment":"OLO AMBOLONG CATCHMENT","total_pop":767,"year_target":7,"q_target":1.75,"month_target":0.58},{"id":60,"name":"TUCA AMBOLONG","catchment":"OLO AMBOLONG CATCHMENT","total_pop":1749,"year_target":45,"q_target":11.25,"month_target":3.75},{"id":61,"name":"CADAYONAN I","catchment":"OLO AMBOLONG CATCHMENT","total_pop":1338,"year_target":13,"q_target":3.25,"month_target":1.08},{"id":62,"name":"TIMBANGALAN","catchment":"OLO AMBOLONG CATCHMENT","total_pop":1620,"year_target":78,"q_target":19.5,"month_target":6.5},{"id":63,"name":"BOTO AMBOLONG","catchment":"OLO AMBOLONG CATCHMENT","total_pop":1151,"year_target":88,"q_target":22,"month_target":7.33},{"id":64,"name":"TONGAN-TONGAN","catchment":"OLO AMBOLONG CATCHMENT","total_pop":5102,"year_target":1,"q_target":0.25,"month_target":0.08},{"id":65,"name":"GADONGAN","catchment":"OLO AMBOLONG CATCHMENT","total_pop":1567,"year_target":61,"q_target":15.25,"month_target":5.08},{"id":66,"name":"MIPANTAO GADONGAN","catchment":"OLO AMBOLONG CATCHMENT","total_pop":478,"year_target":100,"q_target":25,"month_target":8.33},{"id":67,"name":"PAGAYAWAN","catchment":"OLO AMBOLONG CATCHMENT","total_pop":1057,"year_target":60,"q_target":15,"month_target":5},{"id":68,"name":"BUBONG CADAYONAN","catchment":"OLO AMBOLONG CATCHMENT","total_pop":770,"year_target":22,"q_target":5.5,"month_target":1.83},{"id":69,"name":"PAGALAMATAN GAMBAI","catchment":"OLO AMBOLONG CATCHMENT","total_pop":1156,"year_target":94,"q_target":23.5,"month_target":7.83},{"id":70,"name":"WAWALAYAN CALOOCAN","catchment":"WAWALAYAN CATCHMENT","total_pop":2241,"year_target":116,"q_target":29,"month_target":9.67},{"id":71,"name":"CALOOOCAN WEST","catchment":"WAWALAYAN CATCHMENT","total_pop":1338,"year_target":43,"q_target":10.75,"month_target":3.58},{"id":72,"name":"CALOOCAN EAST","catchment":"WAWALAYAN CATCHMENT","total_pop":3205,"year_target":72,"q_target":18,"month_target":6},{"id":73,"name":"BOGANGA SHELTER","catchment":"WAWALAYAN CATCHMENT","total_pop":503,"year_target":92,"q_target":23,"month_target":7.67},{"id":74,"name":"SAGONSONGAN SHELTER","catchment":"WAWALAYAN CATCHMENT","total_pop":5144,"year_target":55,"q_target":13.75,"month_target":4.58}],"tallies":{"Q1":{"JANUARY":{"1":{"1":[2,1],"2":[1,1],"3":[1,1],"4":[1,1],"7":[1,1],"15":[1,1],"17":[1,1]},"2":{"1":[3,4],"2":[3,4],"4":[3,4],"7":[3,4],"15":[3,4],"17":[3,4]},"12":{"1":[6,5],"2":[5,5],"4":[5,5],"7":[5,5],"15":[5,5],"17":[5,5]},"23":{"1":[4,4],"2":[4,3],"4":[4,3],"7":[4,3],"15":[4,3],"17":[4,3]}},"FEBRUARY":{"1":{"1":[1,1],"2":[1,0],"4":[1,0],"7":[1,0],"15":[1,0],"17":[1,0]},"2":{"1":[2,3],"2":[2,3],"4":[2,3],"7":[2,3],"15":[2,3],"17":[2,3]},"12":{"1":[4,4],"2":[4,3],"4":[4,3],"7":[4,3],"15":[4,3],"17":[4,3]}},"MARCH":{"1":{"1":[0,1],"2":[0,1],"4":[0,1],"7":[0,1],"15":[0,1],"17":[0,1]},"12":{"1":[5,5],"2":[5,4],"4":[5,4],"7":[5,4],"15":[5,4],"17":[5,4]}}},"Q2":{"MAY":{"1":{"1":[1,0],"2":[1,0],"4":[1,0],"7":[1,0],"15":[1,0],"17":[1,0]},"12":{"1":[6,5],"2":[5,5],"4":[5,5],"7":[5,5],"15":[5,5],"17":[5,5]}},"JUNE":{"12":{"1":[4,6],"2":[4,5],"4":[4,5],"7":[4,5],"15":[4,5],"17":[4,5]}}},"Q3":{"JULY":{"1":{"1":[1,1],"2":[1,1],"4":[1,1],"7":[1,1],"15":[1,1],"17":[1,1]},"12":{"1":[5,4],"2":[4,4],"4":[4,4],"7":[4,4],"15":[4,4],"17":[4,4]}},"AUGUST":{"12":{"1":[5,5],"2":[5,4],"4":[5,4],"7":[5,4],"15":[5,4],"17":[5,4]}},"SEPTEMBER":{"12":{"1":[4,5],"2":[4,4],"4":[4,4],"7":[4,4],"15":[4,4],"17":[4,4]}}},"Q4":{"OCTOBER":{"1":{"1":[0,1],"2":[0,1],"4":[0,1],"7":[0,1],"15":[0,1],"17":[0,1]},"12":{"1":[6,5],"2":[5,5],"4":[5,5],"7":[5,5],"15":[5,5],"17":[5,5]}},"NOVEMBER":{"12":{"1":[5,4],"2":[4,4],"4":[4,4],"7":[4,4],"15":[4,4],"17":[4,4]}},"DECEMBER":{"1":{"1":[1,0],"2":[1,0],"4":[1,0],"7":[1,0],"15":[1,0],"17":[1,0]},"12":{"1":[5,5],"2":[5,4],"4":[5,4],"7":[5,4],"15":[5,4],"17":[5,4]}}}}};
