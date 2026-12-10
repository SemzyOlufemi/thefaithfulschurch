export type Sermon = {
  id: string;
  title: string;
  speaker: string;
  series: string;
  topic: string;
  date: string;
  thumbnail: string;
  duration: string;
};

export const sermons: Sermon[] = [
  {
    id: "s1",
    title: "Rooted: Building a Life That Cannot Be Shaken",
    speaker: "Pastor Samuel Adeyemi",
    series: "Rooted in the Word",
    topic: "Foundations",
    date: "2026-07-27",
    thumbnail:
      "https://images.unsplash.com/photo-1508963493744-76fce69379c0?q=80&w=800&auto=format&fit=crop",
    duration: "48 min",
  },
  {
    id: "s2",
    title: "Sent: Know Your God",
    speaker: "Pastor KOLAWOLE SAMUEL",
    series: "Sent to the World",
    topic: "Missions",
    date: "2026-07-20",
    thumbnail:
      "https://images.unsplash.com/photo-1438032005730-c779502df39b?q=80&w=800&auto=format&fit=crop",
    duration: "52 min",
  },
  {
    id: "s3",
    title: "Discovering the Purpose Planted in You",
    speaker: "Pastor KOLAWOLE SAMUEL",
    series: "Center for Self-Discovery",
    topic: "Identity",
    date: "2026-07-13",
    thumbnail:
      "https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=800&auto=format&fit=crop",
    duration: "44 min",
  },
  {
    id: "s4",
    title: "The Anatomy of a Praying Church",
    speaker: "Pastor Samuel Ikpeya",
    series: "Prayer & Power",
    topic: "Prayer",
    date: "2026-07-06",
    thumbnail:
      "https://images.unsplash.com/photo-1490127252417-7c393f993ee4?q=80&w=800&auto=format&fit=crop",
    duration: "39 min",
  },
  {
    id: "s5",
    title: "Faith That Moves Mountains",
    speaker: "Pastor Lawal",
    series: "Rooted in the Word",
    topic: "Faith",
    date: "2026-06-29",
    thumbnail:
      "https://images.unsplash.com/photo-1445633629932-0029acc44e88?q=80&w=800&auto=format&fit=crop",
    duration: "50 min",
  },
  {
    id: "s6",
    title: "Grace for the Journey",
    speaker: "Pastor Samuel Adeyemi",
    series: "Rooted in the Word",
    topic: "Grace",
    date: "2026-06-22",
    thumbnail:
      "https://images.unsplash.com/photo-1516450137517-162bfbeb8dba?q=80&w=800&auto=format&fit=crop",
    duration: "46 min",
  },
  {
    id: "s7",
    title: "Carrying the Presence Beyond These Walls",
    speaker: "Pastor Emmanuel Okafor",
    series: "Sent to the World",
    topic: "Missions",
    date: "2026-06-15",
    thumbnail:
      "https://images.unsplash.com/photo-1445633743309-b60418bedbf7?q=80&w=800&auto=format&fit=crop",
    duration: "41 min",
  },
  {
    id: "s8",
    title: "Renewed: Letting God Rewrite Your Story",
    speaker: "Pastor Grace Adeyemi",
    series: "Center for Self-Discovery",
    topic: "Identity",
    date: "2026-06-08",
    thumbnail:
      "https://images.unsplash.com/photo-1476234251651-f353703a034d?q=80&w=800&auto=format&fit=crop",
    duration: "47 min",
  },
];

export const seriesList = Array.from(new Set(sermons.map((s) => s.series)));
export const speakerList = Array.from(new Set(sermons.map((s) => s.speaker)));
export const topicList = Array.from(new Set(sermons.map((s) => s.topic)));

export type ChurchEvent = {
  id: string;
  name: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
};

export const events: ChurchEvent[] = [
  {
    id: "e1",
    name: "Global Prayer & Fasting Conference",
    date: "WEDNESDAY, TUESDAY, SUNDAY",
    time: "5:00 pm – 7 : 00 PM",
    location: "Main Auditorium, Maryland, Lagos",
    description:
      "Three days of corporate prayer and fasting as we seek God's direction for the second half of the year.",
    image:
      "https://images.unsplash.com/photo-1544427920-c49ccfb85579?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "e2",
    name: "Faithfuls Youth Explosion",
    date: "2027-01-15",
    time: "4:00 PM – 7:00 PM",
    location: "Youth Hall, Church Premises",
    description:
      "An electric evening of worship, games, and testimonies designed for teens and young adults.",
    image:
      "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "e3",
    name: "Women of Faith",
    date: "First Wednesday of Every Month",
    time: "5:00 PM – 7:00 PM",
    location: "Fellowship Hall",
    description:
      "A morning of fellowship, ministration, and encouragement for women of all ages.",
    image:
      "https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "e4",
    name: "Men of Valour Summit",
    date: "2026-09-05",
    time: "10:00 AM – 2:00 PM",
    location: "Main Auditorium",
    description:
      "A gathering for men to be strengthened in purpose, leadership, and godly fatherhood.",
    image:
      "https://images.unsplash.com/photo-1520695910078-2a8fd0dc0f4c?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "e5",
    name: "Outreach: Sent to Maryland",
    date: "2026-09-12",
    time: "8:00 AM – 1:00 PM",
    location: "Meet at Church Car Park",
    description:
      "Join us as we take food, clothing, and the Gospel to families across our local community.",
    image:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=800&auto=format&fit=crop",
  },
];

export type Ministry = {
  id: string;
  name: string;
  description: string;
  icon: string;
  image: string;
};

export const ministries: Ministry[] = [
  {
    id: "m1",
    name: "Youth Ministry",
    description:
      "Raising a bold generation rooted in the Word and unashamed of the Gospel.",
    icon: "flame",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "m2",
    name: "Women's Ministry",
    description:
      "Discipling women to walk in purpose, strength, and grace at every season of life.",
    icon: "heart",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "m3",
    name: "Men's Ministry",
    description:
      "Building men of integrity who lead their homes, workplaces, and communities well.",
    icon: "shield",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "m4",
    name: "Prayer Ministry",
    description:
      "Standing in the gap for our church, city, and nations through fervent, effectual prayer.",
    icon: "hands",
    image:
      "https://images.unsplash.com/photo-1476611338391-6f395a0ebc7b?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "m5",
    name: "Worship Ministry",
    description:
      "Leading the congregation into the presence of God through anointed praise and worship.",
    icon: "music",
    image:
      "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "m6",
    name: "Outreach Ministry",
    description:
      "Carrying the love of Christ beyond our walls through evangelism and community service.",
    icon: "globe",
    image:
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?q=80&w=900&auto=format&fit=crop",
  },
];

export const serviceTimes = [
  { label: "Sunday Worship Service", value: "Sundays · 9:00 AM" },
  {
    label: "Mid-Week Communion Service",
    value: "First Wednesday of the month · 5:00 PM",
  },
  {
    label: "Women's Online Prayer",
    value: "Last Tuesday of the month · 12:00 AM (Online)",
  },
];

export const churchAddress = "291/293 Ikorodu Rd, Idi Iroko Bus Stop, Maryland, Lagos";
export const churchPhone = "+234 703118 9152 / +234 8033348438";
export const churchEmail = "thfaithfulschurch@gmail.com";
export const tagline =
  "Center for Self-Discovery. Rooted in the Word. Sent to the World.";
