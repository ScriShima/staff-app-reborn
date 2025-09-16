import { translate } from 'i18n';
import messages from '../../messages';

export const DURATIONS = [
  {
    value: 0,
    label: '0min',
  },
  {
    value: 5,
    label: '5min',
  },
  {
    value: 10,
    label: '10min',
  },
  {
    value: 15,
    label: '15min',
  },
  {
    value: 20,
    label: '20min',
  },
  {
    value: 25,
    label: '25min',
  },
  {
    value: 30,
    label: '30min',
  },
  {
    value: 35,
    label: '35min',
  },
  {
    value: 40,
    label: '40min',
  },
  {
    value: 45,
    label: '45min',
  },
  {
    value: 50,
    label: '50min',
  },
  {
    value: 55,
    label: '55min',
  },
  {
    value: 60,
    label: '1h 0min',
  },
  {
    value: 65,
    label: '1h 5min',
  },
  {
    value: 70,
    label: '1h 10min',
  },
  {
    value: 75,
    label: '1h 15min',
  },
  {
    value: 80,
    label: '1h 20min',
  },
  {
    value: 85,
    label: '1h 25min',
  },
  {
    value: 90,
    label: '1h 30min',
  },
  {
    value: 95,
    label: '1h 35min',
  },
  {
    value: 100,
    label: '1h 40min',
  },
  {
    value: 105,
    label: '1h 45min',
  },
  {
    value: 110,
    label: '1h 50min',
  },
  {
    value: 115,
    label: '1h 55min',
  },
  {
    value: 120,
    label: '2h 0min',
  },
  {
    value: 125,
    label: '2h 5min',
  },
  {
    value: 130,
    label: '2h 10min',
  },
  {
    value: 135,
    label: '2h 15min',
  },
  {
    value: 140,
    label: '2h 20min',
  },
  {
    value: 145,
    label: '2h 25min',
  },
  {
    value: 150,
    label: '2h 30min',
  },
  {
    value: 155,
    label: '2h 35min',
  },
  {
    value: 160,
    label: '2h 40min',
  },
  {
    value: 165,
    label: '2h 45min',
  },
  {
    value: 170,
    label: '2h 50min',
  },
  {
    value: 175,
    label: '2h 55min',
  },
  {
    value: 180,
    label: '3h 0min',
  },
  {
    value: 185,
    label: '3h 5min',
  },
  {
    value: 190,
    label: '3h 10min',
  },
  {
    value: 195,
    label: '3h 15min',
  },
  {
    value: 200,
    label: '3h 20min',
  },
  {
    value: 205,
    label: '3h 25min',
  },
  {
    value: 210,
    label: '3h 30min',
  },
  {
    value: 215,
    label: '3h 35min',
  },
  {
    value: 220,
    label: '3h 40min',
  },
  {
    value: 225,
    label: '3h 45min',
  },
  {
    value: 230,
    label: '3h 50min',
  },
  {
    value: 235,
    label: '3h 55min',
  },
  {
    value: 240,
    label: '4h 0min',
  },
  {
    value: 245,
    label: '4h 5min',
  },
  {
    value: 250,
    label: '4h 10min',
  },
  {
    value: 255,
    label: '4h 15min',
  },
  {
    value: 260,
    label: '4h 20min',
  },
  {
    value: 265,
    label: '4h 25min',
  },
  {
    value: 270,
    label: '4h 30min',
  },
  {
    value: 275,
    label: '4h 35min',
  },
  {
    value: 280,
    label: '4h 40min',
  },
  {
    value: 285,
    label: '4h 45min',
  },
  {
    value: 290,
    label: '4h 50min',
  },
  {
    value: 295,
    label: '4h 55min',
  },
  {
    value: 300,
    label: '5h 0min',
  },
  {
    value: 305,
    label: '5h 5min',
  },
  {
    value: 310,
    label: '5h 10min',
  },
  {
    value: 315,
    label: '5h 15min',
  },
  {
    value: 320,
    label: '5h 20min',
  },
  {
    value: 325,
    label: '5h 25min',
  },
  {
    value: 330,
    label: '5h 30min',
  },
  {
    value: 335,
    label: '5h 35min',
  },
  {
    value: 340,
    label: '5h 40min',
  },
  {
    value: 345,
    label: '5h 45min',
  },
  {
    value: 350,
    label: '5h 50min',
  },
  {
    value: 355,
    label: '5h 55min',
  },
  {
    value: 360,
    label: '6h 0min',
  },
  {
    value: 365,
    label: '6h 5min',
  },
  {
    value: 370,
    label: '6h 10min',
  },
  {
    value: 375,
    label: '6h 15min',
  },
  {
    value: 380,
    label: '6h 20min',
  },
  {
    value: 385,
    label: '6h 25min',
  },
  {
    value: 390,
    label: '6h 30min',
  },
  {
    value: 395,
    label: '6h 35min',
  },
  {
    value: 400,
    label: '6h 40min',
  },
  {
    value: 405,
    label: '6h 45min',
  },
  {
    value: 410,
    label: '6h 50min',
  },
  {
    value: 415,
    label: '6h 55min',
  },
  {
    value: 420,
    label: '7h 0min',
  },
  {
    value: 425,
    label: '7h 5min',
  },
  {
    value: 430,
    label: '7h 10min',
  },
  {
    value: 435,
    label: '7h 15min',
  },
  {
    value: 440,
    label: '7h 20min',
  },
  {
    value: 445,
    label: '7h 25min',
  },
  {
    value: 450,
    label: '7h 30min',
  },
  {
    value: 455,
    label: '7h 35min',
  },
  {
    value: 460,
    label: '7h 40min',
  },
  {
    value: 465,
    label: '7h 45min',
  },
  {
    value: 470,
    label: '7h 50min',
  },
  {
    value: 475,
    label: '7h 55min',
  },
  {
    value: 480,
    label: '8h 0min',
  },
  {
    value: 485,
    label: '8h 5min',
  },
  {
    value: 490,
    label: '8h 10min',
  },
  {
    value: 495,
    label: '8h 15min',
  },
  {
    value: 500,
    label: '8h 20min',
  },
  {
    value: 505,
    label: '8h 25min',
  },
  {
    value: 510,
    label: '8h 30min',
  },
  {
    value: 515,
    label: '8h 35min',
  },
  {
    value: 520,
    label: '8h 40min',
  },
  {
    value: 525,
    label: '8h 45min',
  },
  {
    value: 530,
    label: '8h 50min',
  },
  {
    value: 535,
    label: '8h 55min',
  },
  {
    value: 540,
    label: '9h 0min',
  },
  {
    value: 545,
    label: '9h 5min',
  },
  {
    value: 550,
    label: '9h 10min',
  },
  {
    value: 555,
    label: '9h 15min',
  },
  {
    value: 560,
    label: '9h 20min',
  },
  {
    value: 565,
    label: '9h 25min',
  },
  {
    value: 570,
    label: '9h 30min',
  },
  {
    value: 575,
    label: '9h 35min',
  },
  {
    value: 580,
    label: '9h 40min',
  },
  {
    value: 585,
    label: '9h 45min',
  },
  {
    value: 590,
    label: '9h 50min',
  },
  {
    value: 595,
    label: '9h 55min',
  },
  {
    value: 600,
    label: '10h 0min',
  },
];
