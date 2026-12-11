export interface FamilyDetail {
  id: 'bride' | 'groom';
  role: string;
  personName: string;
  relation: string;
  parents: string;
  addressLines: string[];
  region: string;
  phones?: { display: string; tel: string; whatsapp: string }[];
}

export interface ProgramEvent {
  time: string;
  title: string;
  description: string;
  motif: 'lamp' | 'lotus' | 'thali' | 'sadya';
}

export const WEDDING_DATA = {
  coupleTitle: 'Dr. Jothika.M & Hariharan.V.T',
  shortMark: 'Jothika & Hariharan',
  brideName: 'Dr. Jothika.M',
  groomName: 'Hariharan.V.T',
  dateISO: '2027-01-31T10:00:00+05:30',
  endISO: '2027-01-31T10:45:00+05:30',
  thalennuDate: 'Saturday, 30 January 2027',
  thalennuTime: 'Starts from 5:00 PM onwards',
  thalennuVenue: 'Bride’s Residence — "Thraya"',
  thalennuAddress:
    'Thraya, Padinjare Puthiyaduth, Madapally College P.O., Vadakara, Kozhikode',
  dateDisplay: 'Sunday, 31 January 2027',
  muhurtham: '10:00 AM – 10:45 AM',
  venueName: 'Cacatte Conventional Centre',
  venueLocality: 'Mahe',
  venueAddress: 'Near Mahe Boat House, Boulevard Road, Manjakkal, Mahe - 670 310',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Cacatte+Conventional+Centre+Near+Mahe+Boat+House+Boulevard+Road+Manjakkal+Mahe+670310',
  hostClosing: 'Sharing the happiness',
  hostName: 'Aswathi.M',
  primaryWhatsappNumber: '919487130019',
  families: [
    {
      id: 'bride',
      role: 'The Bride',
      personName: 'Dr. Jothika.M',
      relation: 'Daughter of',
      parents: 'Mr. Murali.B & Mrs. Reeja.P.P',
      addressLines: [
        'Thraya, Padinjare Puthiyaduth,',
        'Madapally College P.O.,',
        'Vadakara, Kozhikode',
      ],
      region: 'Vadakara, Kozhikode',
      phones: [
        { display: '94871 30019', tel: '+919487130019', whatsapp: '919487130019' },
        { display: '94879 70018', tel: '+919487970018', whatsapp: '919487970018' },
      ],
    },
    {
      id: 'groom',
      role: 'The Groom',
      personName: 'Hariharan.V.T',
      relation: 'Son of',
      parents: 'Mr. Thankappan.V & Mrs. Vijayalakshmi P.K.',
      addressLines: [
        'Thanikkal House, Thekkethara,',
        'Puduserry,',
        'Palakkad',
      ],
      region: 'Puduserry, Palakkad',
    },
  ] as FamilyDetail[],
  thalennuSummary: {
    time: 'Starts from 5:00 PM onwards',
    title: 'Join the Kalyana Thalennu of Our Daughter Dr. Jothika.M',
    description:
      'We warmly invite family, neighbours, and dear friends to join us at our residence "Thraya" in Vadakara starting from 5:00 PM onwards for traditional wedding-eve blessings, music, and a festive dinner.',
  },
  weddingDayProgram: [
    {
      time: '09:30 AM',
      title: 'Welcome & Ashtamangalyam',
      description:
        'Arrival of the groom’s family and reception with traditional Thalappoli, Ashtamangalyam, and Nadaswaram.',
      motif: 'lamp',
    },
    {
      time: '10:00 AM – 10:45 AM',
      title: 'Shubha Muhurtham',
      description:
        'The sacred Thalikettu, Pudava Kodukkal, and exchange of lotus & jasmine garlands at Cacatte Conventional Centre.',
      motif: 'thali',
    },
    {
      time: '11:30 AM onwards',
      title: 'Traditional Kerala Sadya',
      description:
        'A grand vegetarian Kerala wedding Sadya served on fresh plantain leaves with payasam.',
      motif: 'sadya',
    },
  ] as ProgramEvent[],
};

export function buildIcsContent(eventType: 'wedding' | 'thalennu' = 'wedding'): string {
  if (eventType === 'thalennu') {
    return [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//JothikaHariharan//KalyanaThalennu//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      'UID:jothika-kalyana-thalennu-20270130@wedding',
      'DTSTAMP:20261211T000000Z',
      'DTSTART:20270130T113000Z',
      'DTEND:20270130T160000Z',
      'SUMMARY:Kalyana Thalennu — Dr. Jothika.M (Vadakara)',
      'DESCRIPTION:Join the Murali & Reeja family for the Kalyana Thalennu (starts from 5:00 PM onwards) of our daughter Dr. Jothika.M.\\nContacts: 94871 30019 / 94879 70018',
      'LOCATION:Thraya, Padinjare Puthiyaduth, Madapally College P.O., Vadakara, Kozhikode',
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
  }

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//JothikaHariharan//WeddingInvitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:jothika-hariharan-20270131@wedding',
    'DTSTAMP:20261211T000000Z',
    'DTSTART:20270131T043000Z',
    'DTEND:20270131T051500Z',
    'SUMMARY:Wedding of Dr. Jothika.M & Hariharan.V.T',
    'DESCRIPTION:With the blessings of Mr. Murali.B & Mrs. Reeja.P.P and Mr. Thankappan.V & Mrs. Vijayalakshmi P.K.\\nMuhurtham: 10:00 AM - 10:45 AM IST\\nFollowed by Traditional Kerala Sadya.\\nContacts: 94871 30019 / 94879 70018',
    'LOCATION:Cacatte Conventional Centre, Near Mahe Boat House, Boulevard Road, Manjakkal, Mahe - 670 310',
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export function buildGoogleCalendarUrl(eventType: 'wedding' | 'thalennu' = 'wedding'): string {
  if (eventType === 'thalennu') {
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: 'Kalyana Thalennu: Dr. Jothika.M (Murali & Reeja Family)',
      dates: '20270130T113000Z/20270130T160000Z',
      details:
        'Join us for the Kalyana Thalennu celebration (starts from 5:00 PM onwards) of our daughter Dr. Jothika.M at our residence in Vadakara. Contact: 94871 30019, 94879 70018.',
      location:
        'Thraya, Padinjare Puthiyaduth, Madapally College P.O., Vadakara, Kozhikode',
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: 'Wedding: Dr. Jothika.M & Hariharan.V.T',
    dates: '20270131T043000Z/20270131T063000Z',
    details:
      'With the blessings of our families, join us for the Muhurtham (10:00 AM - 10:45 AM IST) followed by traditional Kerala Sadya. Contact: 94871 30019, 94879 70018.',
    location:
      'Cacatte Conventional Centre, Near Mahe Boat House, Boulevard Road, Manjakkal, Mahe - 670 310',
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildShareMessage(inviteUrl: string): string {
  return [
    'Shubha Vivaham — Wedding Invitation',
    '',
    'With the blessings of our families,',
    'Mr. Murali.B & Mrs. Reeja.P.P (Vadakara, Kozhikode)',
    'cordially invite you to join the Kalyana Thalennu & Wedding celebration of our daughter',
    '',
    'Dr. Jothika.M',
    'with',
    'Hariharan.V.T',
    '(S/o Mr. Thankappan.V & Mrs. Vijayalakshmi P.K., Palakkad)',
    '',
    'Kalyana Thalennu: Saturday, 30 January 2027 (Starts from 5:00 PM onwards) · Thraya, Vadakara',
    'Wedding Muhurtham: Sunday, 31 January 2027 (10:00 AM – 10:45 AM) · Cacatte Conventional Centre, Mahe',
    '',
    `View Digital Invitation & Directions: ${inviteUrl}`,
    '',
    'Sharing the happiness,',
    'Aswathi.M',
  ].join('\n');
}
