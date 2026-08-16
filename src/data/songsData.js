export const ROTATIONS = [
  {
    "id": "barber-shop-playlist",
    "name": "Indian Barbershop Bangers",
    "hindiName": "इण्डियन बारबर शॉप बैंगर सांग्स",
    "subtitle": "68 Tracks • Spotify Curated • By Yash Bhardwaj",
    "description": "The ultimate 90s Indian Barbershop playlist. Classic Kumar Sanu, Alka Yagnik, Udit Narayan, Sadhana Sargam, and Altaf Raja hits.",
    "color": "#D96B27",
    "badge": "SPOTIFY PLAYLIST • 2AVjI8Z57bqMJVtU3V9X1Q",
    "cassetteColor": "bg-[#D96B27] text-amber-100 border-amber-900",
    "coverTag": "MORNING SHIFT",
    "playlistId": "2AVjI8Z57bqMJVtU3V9X1Q",
    "timeSlot": "06:00 AM - 12:00 PM • MORNING SALOON"
  },
  {
    "id": "barbershop-truckdrivers-mistris-playlist",
    "name": "Barbershop, Truck Drivers & Mistris Hits",
    "hindiName": "बारबर शॉप, ट्रक ड्राइवर और मिस्त्री हिट्स",
    "subtitle": "48 Tracks • YouTube Playlist",
    "description": "Bollywood 90s & 2000s classic romantic collection for Barbershops, Highway Truck Drivers, and Mistris.",
    "color": "#8C2520",
    "badge": "YOUTUBE PLAYLIST • PLq-bT4s33RYADNkcClDkLPovaKJx0HTDM",
    "cassetteColor": "bg-[#8C2520] text-red-100 border-red-900",
    "coverTag": "AFTERNOON SHIFT",
    "playlistId": "PLq-bT4s33RYADNkcClDkLPovaKJx0HTDM",
    "timeSlot": "12:00 PM - 06:00 PM • AFTERNOON DHABA"
  },
  {
    "id": "truck-driver-gaddi-playlist",
    "name": "Truck Driver Special - Main Nikla Gaddi Leke",
    "hindiName": "ट्रक ड्राइवर के गाने (गाड़ी स्पेशल 90s)",
    "subtitle": "55 Tracks • Highway Dhaba Cassette",
    "description": "Classic Bollywood 90s highway truck driver hits, dhaba cassettes, Sunny Deol, Kumar Sanu, Alka Yagnik, Udit Narayan, and Altaf Raja.",
    "color": "#8C2520",
    "badge": "YOUTUBE PLAYLIST • PLBKzzWUn97obv4qD4CcPba5U1nrha2vGH",
    "cassetteColor": "bg-[#8C2520] text-red-100 border-red-900",
    "coverTag": "EVENING HIGHWAY",
    "playlistId": "PLBKzzWUn97obv4qD4CcPba5U1nrha2vGH",
    "timeSlot": "06:00 PM - 12:00 AM • EVENING HIGHWAY"
  },
  {
    "id": "90s-bus-driver-playlist",
    "name": "90s Bus Driver Playlist (Hindi)",
    "hindiName": "90s बस ड्राइवर प्लेलिस्ट (हिंदी)",
    "subtitle": "65 Tracks • Spotify Curated • Deluxe Edition",
    "description": "Curated 90s & 2000s Bollywood bus driver cassette classics. Hits by Kumar Sanu, Udit Narayan, Alka Yagnik, and Nadeem-Shravan.",
    "color": "#D96B27",
    "badge": "SPOTIFY PLAYLIST • 23lBvgqNB8DNNYs0u5OYJk",
    "cassetteColor": "bg-[#D96B27] text-amber-100 border-amber-900",
    "coverTag": "LATE NIGHT BUS",
    "playlistId": "23lBvgqNB8DNNYs0u5OYJk",
    "timeSlot": "12:00 AM - 06:00 AM • LATE NIGHT BUS"
  }
];

export function getActiveScheduleId() {
  const hour = new Date().getHours();
  if (hour >= 0 && hour < 6) {
    return "90s-bus-driver-playlist";
  } else if (hour >= 6 && hour < 12) {
    return "barber-shop-playlist";
  } else if (hour >= 12 && hour < 18) {
    return "barbershop-truckdrivers-mistris-playlist";
  } else {
    return "truck-driver-gaddi-playlist";
  }
}

export const SONGS = [
  {
    "id": "bs-1",
    "title": "Mujhse Mohabbat Ka",
    "artist": "Kumar Sanu, Alka Yagnik",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "9NUxzYiNG9s",
    "fallbackIds": [
      "asVkFSVdJPo",
      "2nfvIqqw0CI"
    ],
    "duration": "05:11",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-2",
    "title": "Tumsa Koi Pyaara",
    "artist": "Kumar Sanu, Alka Yagnik",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "HubRXgH0Erc",
    "fallbackIds": [
      "ZyNJcyBZKK0",
      "coZOD1Ly-qs"
    ],
    "duration": "05:42",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-3",
    "title": "Woh Meri Neend Mera Chain",
    "artist": "Sadhana Sargam",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "bga_0ziOOfQ",
    "fallbackIds": [
      "ANfhewEM4Ts",
      "enuJ95QMmtE"
    ],
    "duration": "04:58",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-4",
    "title": "Saaton Janam Main Tere",
    "artist": "Kumar Sanu, Alka Yagnik",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "f0oiheLlFW4",
    "fallbackIds": [
      "b6VhJ5SjyTQ",
      "oFxbBeYhLqM"
    ],
    "duration": "05:39",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-5",
    "title": "Oye Raju",
    "artist": "Anand Raj Anand",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "nNhv8A_rJTg",
    "fallbackIds": [
      "mLquigYu_og",
      "A6aHDj3voJY"
    ],
    "duration": "05:55",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-6",
    "title": "Bahut Pyar Karte Hai",
    "artist": "S. P. Balasubrahmanyam",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "rqEjOLu105I",
    "fallbackIds": [
      "mwvZM7KMcHM",
      "PynLnVnO71g"
    ],
    "duration": "03:05",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-7",
    "title": "Jeeta Tha Jiske Liye",
    "artist": "Kumar Sanu, Alka Yagnik, Ajay Devgan",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "fa5Yzxdh8e4",
    "fallbackIds": [
      "mGFHNncE-tc",
      "hRnFEcvvjYY"
    ],
    "duration": "07:38",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-8",
    "title": "Teri Umeed Tera Intezar",
    "artist": "Sadhana Sargam, Kumar Sanu",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "rJFHXuqy1Is",
    "fallbackIds": [
      "xvevXfFGPFY",
      "ttbTEk7dduQ"
    ],
    "duration": "06:18",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-9",
    "title": "Tumse Milne Ko Dil",
    "artist": "Alka Yagnik, Kumar Sanu",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "5y_TCKNzAMI",
    "fallbackIds": [
      "W49bb08RErg",
      "NlsD9BbyYKA"
    ],
    "duration": "05:00",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-10",
    "title": "Ek Sanam Chahiye Aashiqui Ke Liye",
    "artist": "Kumar Sanu, Super Cassettes Industries Private Limited, Sameer Anjaan",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "fBylcT-TWZw",
    "fallbackIds": [
      "yXbSZFNBvvE",
      "G5sjHPy-SzU"
    ],
    "duration": "06:12",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-11",
    "title": "Tu Pyar Hai Kisi Aur Ka",
    "artist": "Anuradha Paudwal",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "U0qBRoeQa-g",
    "fallbackIds": [
      "DJHwuJZ2uYg",
      "GkPuJ5HYtYQ"
    ],
    "duration": "06:52",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-12",
    "title": "Sochenge Tumhe Pyar",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "lFdSi01tpYM",
    "fallbackIds": [
      "aP2r2VBO39g",
      "HErjhwbrYW4"
    ],
    "duration": "06:02",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-13",
    "title": "Raah Mein Unse Mulaqat",
    "artist": "Kumar Sanu, Alka Yagnik",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "vYGPudMvxvI",
    "fallbackIds": [
      "AQSRq6eGWp0",
      "dDR4oiyjUBA"
    ],
    "duration": "08:39",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-14",
    "title": "Main Duniya Bhula Doonga",
    "artist": "Anuradha Paudwal, Kumar Sanu, Super Cassettes Industries Private Limited, Sameer Anjaan",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "otQmzlm-s7Q",
    "fallbackIds": [
      "UYLH8eM8yNE",
      "b7qcOIhN5Dg"
    ],
    "duration": "05:18",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-15",
    "title": "Tumhein Apna Banane Ki Kasam Khai Hai",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "tPNwGuu_rQ4",
    "fallbackIds": [
      "6Ma7xfGTAhc",
      "bTu1zJDFtXc"
    ],
    "duration": "05:39",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-16",
    "title": "Tum Dil Ki Dhadkan Mein",
    "artist": "Abhijeet, Alka Yagnik",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "DkW47igiJtw",
    "fallbackIds": [
      "3Z_x7vBqr6E",
      "uSh_y13Qhf4"
    ],
    "duration": "05:51",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-17",
    "title": "Dulhe Ka Sehra",
    "artist": "Nusrat Fateh Ali Khan",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "iZAv9zDeFSc",
    "fallbackIds": [
      "g-d8wAIITdc",
      "wbVuaioWFhc"
    ],
    "duration": "08:32",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-18",
    "title": "Maine Pyar Tumhi Se Kiya Hai",
    "artist": "Anuradha Paudwal, Kumar Sanu",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "FbCvF0aDgwA",
    "fallbackIds": [
      "GpIIHjafRcM",
      "-N-k56i7M2k"
    ],
    "duration": "07:02",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-19",
    "title": "Ab Tere Bin",
    "artist": "Kumar Sanu, Super Cassettes Industries Private Limited, Sameer Anjaan",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "vwWwhV_JQX8",
    "fallbackIds": [
      "rTatsmUgmiA",
      "rXHY4Cv9cA8"
    ],
    "duration": "05:46",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-20",
    "title": "Kitna Haseen Chehra",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "NzZxyWr9OA4",
    "fallbackIds": [
      "PsywlJ3GJPM",
      "qGOTe3KmCdY"
    ],
    "duration": "05:54",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-21",
    "title": "Tujhko Na Dekhun",
    "artist": "Sunidhi Chauhan, Udit Narayan",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "geaqCxhfP5A",
    "fallbackIds": [
      "Fx7ztNslNSI",
      "Ne3qG7yORzY"
    ],
    "duration": "04:53",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-22",
    "title": "Tum Se Achcha Kaun Hai Chand Tare Phool",
    "artist": "Tauseef Akhtar",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "BtdiNnrftYM",
    "fallbackIds": [
      "PJdGni0vdXM",
      "VooIxMVuWXY"
    ],
    "duration": "05:04",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-23",
    "title": "Tum Dil Ki Dhadkan Mein",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "nRJ8vHpi6_g",
    "fallbackIds": [
      "ft4nRzX2oqA",
      "DkW47igiJtw"
    ],
    "duration": "05:14",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-24",
    "title": "Dil Hai Ke Manta Nahin",
    "artist": "Kumar Sanu, Anuradha Paudwal",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "bjbLEvSvi-Y",
    "fallbackIds": [
      "ntiZxIY7r5k",
      "OSd9cS_QeRU"
    ],
    "duration": "05:00",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-25",
    "title": "Sab Kuchh Bhula Diya (Female)",
    "artist": "Sonu Nigam, Sapna Awasthi, Bali Brahmbhatt, Kartik Awasthi",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "xKx_80QM2LU",
    "fallbackIds": [
      "Q6BxJblqOzo",
      "4esgP97NLvE"
    ],
    "duration": "07:55",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-26",
    "title": "Dheere Dheere Pyar Ko",
    "artist": "Alka Yagnik, Kumar Sanu",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "zuPoUsdXrqM",
    "fallbackIds": [
      "jGrOSjdXpnU",
      "wCB63407OWs"
    ],
    "duration": "05:28",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-27",
    "title": "Dil Hai Ke Manta Nahin",
    "artist": "Various Artists",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "bjbLEvSvi-Y",
    "fallbackIds": [
      "ntiZxIY7r5k",
      "OSd9cS_QeRU"
    ],
    "duration": "05:00",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-28",
    "title": "Jeeye to Jeeye Kaise",
    "artist": "Pankaj Udhas",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "GsMnhtOFHYw",
    "fallbackIds": [
      "wYdXuNtJkPk",
      "XOxz0Hr3Hzo"
    ],
    "duration": "03:29",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-29",
    "title": "Hum Laakh Chupaye",
    "artist": "Asha Bhosle, Kumar Sanu, Nadeem Shravan, Syed Rahi",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "xCO-hiv-CR0",
    "fallbackIds": [
      "qoKKPEIm_Xw",
      "V0-pHWduyB8"
    ],
    "duration": "06:55",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-30",
    "title": "Nahin Yeh Ho Nahin Sakta",
    "artist": "Kumar Sanu, Sadhana Sargam",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "NNxf_AKuL0M",
    "fallbackIds": [
      "RjJxWRFfG3s",
      "RF1_-NLfBdw"
    ],
    "duration": "06:04",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-31",
    "title": "Kahin Mujhe Pyar Hua Toh Nahin",
    "artist": "Alka Yagnik, Kumar Sanu",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "GXYucMSjkzU",
    "fallbackIds": [
      "5q8BNYUJAX0",
      "YqekuQW-wII"
    ],
    "duration": "07:03",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-32",
    "title": "Tera Naam Liya",
    "artist": "Manhar Udhas, Anuradha Paudwal, Laxmikant–Pyarelal",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "WWGibhzNyR8",
    "fallbackIds": [
      "RZv3ALr5b6w",
      "7oGLUJj8Gs4"
    ],
    "duration": "05:54",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-33",
    "title": "Kitna Pyaara Tujhe Rabne Banaya",
    "artist": "Alka Yagnik, Udit Narayan",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "tZqlD8VN9AE",
    "fallbackIds": [
      "wV8njoRVefQ",
      "XYU7LRfQKqo"
    ],
    "duration": "06:22",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-34",
    "title": "Hum Pyaar Hai Tumhare",
    "artist": "Kumar Sanu, Alka Yagnik",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "0OLJaYETWoA",
    "fallbackIds": [
      "fccHd-3vrpc",
      "2EDd_SxRpeI"
    ],
    "duration": "07:06",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-35",
    "title": "Ek Ladki Ko Dekha",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "htMvfOfixuM",
    "fallbackIds": [
      "fTauOK8J-U8",
      "eNMUaeMtCUI"
    ],
    "duration": "04:35",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-36",
    "title": "Tere Dar Par Sanam",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "05o4kCUY2Ys",
    "fallbackIds": [
      "0wL9vuVtVuM",
      "KVljdJiYGSo"
    ],
    "duration": "06:08",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-37",
    "title": "Chura Ke Dil Mera",
    "artist": "Kumar Sanu, Alka Yagnik",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "Yqj1_V90KJo",
    "fallbackIds": [
      "WfUujUWEXjc",
      "3vQS80G2eec"
    ],
    "duration": "07:48",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-38",
    "title": "Tu Meri Zindagi Hai",
    "artist": "Anuradha Paudwal, Kumar Sanu, Super Cassettes Industries Private Limited, Sameer Anjaan",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "oEg_iXEWlt4",
    "fallbackIds": [
      "HpC3OEd_KF0",
      "a4QyYyloteQ"
    ],
    "duration": "04:45",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-39",
    "title": "Chori Chori Dil Tera",
    "artist": "Kumar Sanu, Sujata Goswamy",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "B8MSjHTo154",
    "fallbackIds": [
      "QjqKXFGM3eI",
      "taZfEm9qiIo"
    ],
    "duration": "06:39",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-40",
    "title": "Ek Aaisi Ladki",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "R3V8n8hQ1N4",
    "fallbackIds": [],
    "duration": "04:25",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-41",
    "title": "Achchha Sila Diya Toone Mere Pyar Ka",
    "artist": "Sonu Nigam",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "K57JqE-v8Cg",
    "fallbackIds": [],
    "duration": "05:08",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-42",
    "title": "Tere Dard Se Dil",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "TgHYW8ubFko",
    "fallbackIds": [
      "xRYqWbANfqA",
      "wYLm8zHfuKU"
    ],
    "duration": "04:41",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-43",
    "title": "Na Kajare Ki Dhar",
    "artist": "Pankaj Udhas, Sadhana Sargam",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "C_wxaIOPMZk",
    "fallbackIds": [
      "At599yZ_LX4",
      "UQU8eJqpF94"
    ],
    "duration": "05:22",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-44",
    "title": "Hum Yaar Hai Tumhare",
    "artist": "Udit Narayan, Alka Yagnik",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "uIOrAkrjwp4",
    "fallbackIds": [
      "0OLJaYETWoA",
      "IPX3L4vRCAo"
    ],
    "duration": "07:14",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-45",
    "title": "Aitbaar Nahi Karna",
    "artist": "Abhijeet, Sadhana Sargam",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "hz6y_lHf4kU",
    "fallbackIds": [
      "wStrcSNT_Ag",
      "TMAnvwG76s0"
    ],
    "duration": "04:37",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-46",
    "title": "Dekha Hai Pehli Baar",
    "artist": "Alka Yagnik, S. P. Balasubrahmanyam",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "bBjVLCAAM1A",
    "fallbackIds": [
      "5bL8Ta9ii7A",
      "l9pTGj4vFzo"
    ],
    "duration": "06:05",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-47",
    "title": "Ankh Hai Bhari Bhari",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "OgocnLh9P1M",
    "fallbackIds": [
      "kq0BmZ9xJps",
      "lj4848922tk"
    ],
    "duration": "07:17",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-48",
    "title": "Kya Karte They Sajna",
    "artist": "Udit Narayan, Anuradha Paudwal",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "_jQaes9v0G8",
    "fallbackIds": [
      "i3MU67tvVH0",
      "URggyPrFG60"
    ],
    "duration": "07:01",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-49",
    "title": "Dekhne Walon Ne - From ''Chori Chori Chupke Chupke''",
    "artist": "Udit Narayan, Alka Yagnik",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "_dUAVM5ERXA",
    "fallbackIds": [
      "7wCI8W0QOmU",
      "dmwWAZYS-q4"
    ],
    "duration": "06:13",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-50",
    "title": "Tum To Thehre Pardesi",
    "artist": "Altaf Raja",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "2yW19l93f4s",
    "fallbackIds": [],
    "duration": "14:34",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-51",
    "title": "Chehra Kya Dekhte Ho",
    "artist": "Asha Bhosle, Kumar Sanu",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "9v2bq2JHt4I",
    "fallbackIds": [
      "fguQ-rH1Xaw",
      "sTBaR_zEWIE"
    ],
    "duration": "05:58",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-52",
    "title": "Na Kajare Ki Dhar",
    "artist": "Pankaj Udhas, Sadhana Sargam",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "C_wxaIOPMZk",
    "fallbackIds": [
      "At599yZ_LX4",
      "UQU8eJqpF94"
    ],
    "duration": "05:22",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-53",
    "title": "Too Shayar Hai Main Teri Shayari",
    "artist": "Alka Yagnik",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "Fjzzvbskhu4",
    "fallbackIds": [
      "rTGSWaD-2Lg",
      "ioWh9vMixyw"
    ],
    "duration": "06:29",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-54",
    "title": "Paas Woh Aane Lage",
    "artist": "Kumar Sanu, Alka Yagnik",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "plB0ytzIlqI",
    "fallbackIds": [
      "emZfVgqe8e4",
      "0MjKm2I97b4"
    ],
    "duration": "06:12",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-55",
    "title": "Chhupana Bhi Nahin Aata Vinod Rathod",
    "artist": "Vinod Rathod",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "OsBqRHx2JAA",
    "fallbackIds": [
      "beyJY99Rusk",
      "ceLz-7YwCcw"
    ],
    "duration": "06:59",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-56",
    "title": "Is Tarah Aashiqui Ka - Kumar Sanu Version",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "T7IZuj5fvYM",
    "fallbackIds": [
      "X4J_Wcz7UFc",
      "Y-o8NQ8Y36A"
    ],
    "duration": "07:23",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-57",
    "title": "Tumse Milna",
    "artist": "Udit Narayan, Alka Yagnik",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "4VtPirIHyQ0",
    "fallbackIds": [
      "526hvVlBP1U",
      "4Xed9hB007Y"
    ],
    "duration": "04:41",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-58",
    "title": "Kyo Kisi Ko",
    "artist": "Udit Narayan",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "iCZfjggJg3M",
    "fallbackIds": [
      "s4slgbuwOfw",
      "OvdBTc5EIh8"
    ],
    "duration": "05:37",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-59",
    "title": "Dil Ka Aalam",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "4t8v9M1n6P2",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-60",
    "title": "Pehli Pehli Baar Mohabbat Ki Hai",
    "artist": "Kumar Sanu, Alka Yagnik",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "cBGDDBHN22U",
    "fallbackIds": [
      "TY7zJ-9_cb8",
      "lnPXwsgqj2Q"
    ],
    "duration": "07:39",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-61",
    "title": "Sanam Bewafa",
    "artist": "Lata Mangeshkar, Vipin Sachdeva",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "K57JqE-v8Cg",
    "fallbackIds": [],
    "duration": "06:10",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-62",
    "title": "Kaash Kahin Aisa Hota",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "PU6YYa0k4bk",
    "fallbackIds": [
      "TRUuSFW80Rk",
      "VdwSOKwdpmw"
    ],
    "duration": "05:05",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-63",
    "title": "Aawara Hawa Ka Jhonka Hoon",
    "artist": "Altaf Raja",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "-pIMyf5dOnA",
    "fallbackIds": [
      "_IOBsVNMNC8",
      "jEL02Nz7Dds"
    ],
    "duration": "12:57",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-64",
    "title": "Love Tujhe Love Main Karta",
    "artist": "Kumar Sanu, Alka Yagnik",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "GxaTSDnI71w",
    "fallbackIds": [
      "TUn9KsGH9Gw",
      "jkLkkQp7EeY"
    ],
    "duration": "05:46",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-65",
    "title": "Tere Dard Se Dil",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "xRYqWbANfqA",
    "fallbackIds": [
      "XWKazQwFFdY",
      "fg1NINOgBZg"
    ],
    "duration": "04:51",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-66",
    "title": "Dil Cheer Ke Dekh",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "_wDJTSfB4bQ",
    "fallbackIds": [
      "yeqmj4IG7CA",
      "D3tauA4O7Zo"
    ],
    "duration": "05:13",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-67",
    "title": "Premi Aashiq Aawara",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "vVcpyNB7Kuk",
    "fallbackIds": [
      "rMbQufI9xQw",
      "k_OErsZBp4Y"
    ],
    "duration": "04:56",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bs-68",
    "title": "Dil Diwana",
    "artist": "Anuradha Paudwal, Kumar Sanu",
    "movieOrAlbum": "Barbershop Classic",
    "year": "90s",
    "youtubeId": "amML_UjltQI",
    "fallbackIds": [
      "VzLjgTnjDY4",
      "yrEySClTefI"
    ],
    "duration": "06:18",
    "rotationId": "barber-shop-playlist",
    "tags": [
      "Barbershop",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "btm-1",
    "title": "Kisi Din Banoongi Main",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "mZwJs1YQ-Wk",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-2",
    "title": "Phool Maangu Na Bahaar Maangu",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "_rRHFeqGjvk",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-3",
    "title": "Tujhe Na Dekhu Toh Chain",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "mmgdG4UvF3Y",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-4",
    "title": "Dheere Dheere Se Meri Zindagi Mein Aana",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "pKsD2GiQhOo",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-5",
    "title": "Dil Kehta Hai",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "PqiddY3o3aY",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-6",
    "title": "Bas Ek Sanam Chahiye Aashiqui Ke Liye",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "fBylcT-TWZw",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-7",
    "title": "Tumhe Apna Banane Ki Kasam",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "-aMgmlXHoT4",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-8",
    "title": "Tum Dil Ki Dhadkan Mein - 4K Romantic Video",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "3Z_x7vBqr6E",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-9",
    "title": "Dekhne Waalon Ne",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "H-qBdVg_dZs",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-10",
    "title": "Is Tarah Aashiqui Ka",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "yXhhtK9n4IY",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-11",
    "title": "Tune Zindagi Mein - 4K Video",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "a2SByvJ9HwY",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-12",
    "title": "Tumhein Dekhe Meri",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "XAN53e-rJkY",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-13",
    "title": "Teri Umeed Tera Intezar",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "xvevXfFGPFY",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-14",
    "title": "Aaye Ho Meri Zindagi Mein (Male)",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "r7cUMWxS6Xo",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-15",
    "title": "Mujhse Mohabbat Ka Izhaar",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "2sebRYy5VSw",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-16",
    "title": "Beshak Tum Meri Mohabbat Ho",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "gUVfCsEhSes",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-17",
    "title": "Aksar Is Duniya Mein - Suniel Shetty & Mahima Choudhary",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "-u1YYyRmmsc",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-18",
    "title": "Jeeta Tha Jiske Liye Full",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "CTuvMubzXpU",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-19",
    "title": "Sheesha Ho Ya Dil Ho with lyrics",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "RPyIFNVqk9A",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-20",
    "title": "Mera Chand Mujhe Aaya Hai Nazar with lyrics",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "DeSa4z6rV9c",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-21",
    "title": "Aankh Hai Bhari Bhari (Male)",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "OgocnLh9P1M",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-22",
    "title": ": Tu Meri Zindagi Hai",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "oEg_iXEWlt4",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-23",
    "title": "Gawah Hai Chand Tare",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "xeJN83GiA7U",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-24",
    "title": "Bepanah Pyaar Hai Aaja Tera Intezaar Hai Aajaa",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "X0TSpxXi9BE",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-25",
    "title": "Sochenge Tumhe Pyar",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "lFdSi01tpYM",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-26",
    "title": "Kasam Khake Kaho",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "ZfZPVSiNasI",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-27",
    "title": "Kisi Se Tum Pyar Karo",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "Ra_t_r0NW5c",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-28",
    "title": "Tere Naam Humne Kiya Hai Full Song",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "OMoU0Pfibc4",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-29",
    "title": "Aye Mere Humsafar Full Song",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "sWqjZpBtcxc",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-30",
    "title": "Jab Se Tumko Dekha",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "vi_KpOeRrWo",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-31",
    "title": "Full Video: Har Dil Jo Pyar Karega Title Song",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "V0jFYD0PirU",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-32",
    "title": "Dil Ke Badle Sanam Ki ...It'S Fate",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "fvwyPGBOEgY",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-33",
    "title": "Jhanjhariya - Male",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "eaK7jIqcVD0",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-34",
    "title": "Hoshwalon Ko Khabar Kya",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "ag3ENMEV89o",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-35",
    "title": "Kahin Door Jab Din Dhal Jaye",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "HoADbhCND48",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-36",
    "title": "Koi Fariyaad",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "LZenFfb1SQk",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-37",
    "title": "Tumko Dekha To Yeh Khayal Aaya (Jagjit Singh)",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "rpbWtViydI0",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-38",
    "title": "Raja Ko Rani Se Pyar Ho Gaya",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "t5JSLRB9ZAU",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-39",
    "title": "Kitaben Bahut Si - HD",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "708MrJ6ZJsI",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-40",
    "title": "Lal Dupatta Full Song",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "1jjDs69WWUQ",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-41",
    "title": "Pyaar Ki Ek Kahani",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "JLqyUKT1PZc",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-42",
    "title": "Paas Woh Aane Lage",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "plB0ytzIlqI",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-43",
    "title": "Dil Hai Ki Manta Nahin",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "C9efe0rjDlE",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-44",
    "title": "Aapke Pyaar Mein",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "L6bSHDaDLyc",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-45",
    "title": "Barsaat Ke Mausam Mein",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "rrzSZ0NMID4",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-46",
    "title": "Chand Chhupa Badal Mein",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "9a6UaCBEV6o",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-47",
    "title": "Chori Chori Chupke Chupke",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "GmzXuJPjRtE",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "btm-48",
    "title": "Surili Akhiyon Wale",
    "artist": "Various Artists",
    "movieOrAlbum": "90s Highway Classic",
    "year": "90s",
    "youtubeId": "0dUdnlAps9Q",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "barbershop-truckdrivers-mistris-playlist",
    "tags": [
      "90s Hit",
      "Romantic",
      "YouTube"
    ]
  },
  {
    "id": "tdg-1",
    "title": "Tu jo hans hans ke sanam mujhse baat karti hai",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "EkS35lQdLsk",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-2",
    "title": "Ram Jaane",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "m5US3tqrasA",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-3",
    "title": "Hamsafar Ke Liye",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "rMIzE3lKB3Q",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-4",
    "title": "Mohammad Faiz - Kabhi Shaam Dhale",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "HIzKpkGgQn8",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-5",
    "title": "Tu Mere Samne",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "_swzlQkiP2g",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-6",
    "title": "Rab Di Kasam",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "P_rIbpu7QvU",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-7",
    "title": "Apun Jaise Tapori",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "wJ_bSe21efk",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-8",
    "title": "Jis Desh Mein",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "hISg1T4bcW8",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-9",
    "title": "Chhammak Chhallo (Dance)",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "C7Sq9firOFA",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-10",
    "title": "O Piya (Lyric Video)",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "hWXL36LLOFY",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-11",
    "title": "Salamat Rahe Dostana Hamara (Part 1) (Lyric Video)",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "eeylWjakS2o",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-12",
    "title": "Hum Bewafa Hargiz Na Thay",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "2CeEnk_3o5g",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-13",
    "title": "Mujhe Teri Nazarne",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "M1W58bCoRFo",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-14",
    "title": "Haste Ho Rulate Ho Abhijeet",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "CPPPeZK1cIA",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-15",
    "title": "Puchho Na Yaar Kya Hua Asha Bhosle, Mohammed Rafi, Rishi Kapoor, Padmini Kolhapure",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "K4gJe8H8Oi0",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-16",
    "title": "Hoga Tumse Pyara Kaun (Video) Rishi Kapoor, Padmini K",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "Ys3uSMvyd-Y",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-17",
    "title": "Pehla Pehla Pyar Ho Gaya",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "yUynWjO5IQw",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-18",
    "title": "Bewafa Pyar Ke",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "w80UwAbzqQI",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-19",
    "title": "Pyar Do Pyar lo",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "jPXJtCYnbkE",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-20",
    "title": "Shael Oswal - Hiriye",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "CoEmMKrFY2k",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-21",
    "title": "Har Kisiko Nahin Milta Yahan Pyar Male",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "9AhikGiAQaI",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-22",
    "title": "Ek ladki bas Gayee Udit Narayan",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "WeIPRNYQT8Y",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-23",
    "title": "Sona Sona Soniye",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "eVcvlZvQri0",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-24",
    "title": "Aaja Aaja",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "VS9rguhFjq8",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-25",
    "title": "Tera Saath Hai Kitna Pyara",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "MoXEicAJ1pE",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-26",
    "title": "Janeman Tu Khub Hai",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "5ihXqhret8A",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-27",
    "title": "Ek Ho Gaye Hum Aur Tum",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "6XMFMFvSTa4",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-28",
    "title": "Dhoop Mein Nikla Na Karo",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "bVdqybfTKGA",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-29",
    "title": "Diwana Hai Ye Man",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "LM2kxpwQ3sA",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-30",
    "title": "Hawaon Ne Yeh Kaha",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "fRlK3HapDKk",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-31",
    "title": "Tere Jaisa Yaar Kahan",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "6D9c7YfXx-8",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-32",
    "title": "Janu Meri Jaan Song",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "viIJIlcwHKI",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-33",
    "title": "Humko Mohabbat Dhoond Rahi Thi",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "bjJvmrlsJyY",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-34",
    "title": "Saagar Jaisi Aankhon Wali",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "HpLIPK48a-c",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-35",
    "title": "Zihaal e Miskin - Rohit Zinjurke, Nimrit Ahluwalia",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "hLlMhCb6W0c",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-36",
    "title": "Dhokebaaz (Video) Vivek Oberoi, Tridha Choudhury",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "2hGgC2N7dPk",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-37",
    "title": "Galat (Lyric Video) Asees Kaur",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "cZtkrLosAkk",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-38",
    "title": "Gur Nalon Ishq Mitha Malaika Arora",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "_rGz16v3CUM",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-39",
    "title": "Sunidhi Chauhan - Yalla Yalla",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "Zsy3O5C6wdg",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-40",
    "title": "Badshah - SANAK",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "Qkphc_wWZY0",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-41",
    "title": "Rocky - Aa Dekhen Zara (Remix)",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "eIeHyS0Jq-I",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-42",
    "title": "Mera Laung Gawacha (Video) Bally Sagoo",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "hDW4yiW8HKk",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-43",
    "title": "Shamma Jalaye Rakhna - John Abraham",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "Vop8bw4DLBE",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-44",
    "title": "Dil Kya Kare (Did I Love You?) - Mallika Sherawat",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "S0xlgie2BIk",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-45",
    "title": "Vinchoo Chawla (विंचू चावला)",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "eQLP7ILJMnY",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-46",
    "title": "Falguni Pathak - Aiyo Rama (Cover Version)",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "u0KhNdV5rvg",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-47",
    "title": "ढोलकीच्या तालावर - Anuradha Paudwal",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "UVzT9ApiE70",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-48",
    "title": "Dil Lena Khel Hai Dildar Ka (Video) Rishi Kapoor & Padmini Kolhapure",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "SG5g_vaTxTQ",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-49",
    "title": "Kabhi Kabhi Bezuban (Lyric Video) - Lata Mangeshkar",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "Nb2TOAPUMZ8",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-50",
    "title": "खेळ कुणाला दैवाचा कळला (देवता) - Anuradha Paudwal, Suresh Wadkar, Usha Mangeshkar",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "jnMm5iZpyw8",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-51",
    "title": "Pankaj Udhas - Chandi Jaisa Rang Hai Tera",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "0pU3DAURJfs",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-52",
    "title": "Jalwa Ram Shankar",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "v1WAxW4Kh24",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-53",
    "title": "Ye Jo Halka Halka Suroor Hai (Video) JalRaj",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "efE5Y-kkrWw",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "tdg-54",
    "title": "Chamak Cham Cham (Music Video)",
    "artist": "Various Artists",
    "movieOrAlbum": "Highway Dhaba Cassette",
    "year": "90s",
    "youtubeId": "MEhQUMsW8Y4",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "truck-driver-gaddi-playlist",
    "tags": [
      "Highway Hit",
      "Truck Driver",
      "90s"
    ]
  },
  {
    "id": "bdp-1",
    "title": "Zindagi Ki Talash Mein",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Saathi (1991)",
    "year": "90s",
    "youtubeId": "kAsf34QzPO0",
    "fallbackIds": [
      "n5-ZiGYs2RU",
      "wyLbbE0a0ig"
    ],
    "duration": "07:03",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-2",
    "title": "Mouka Milenga to Hum",
    "artist": "Udit Narayan, Alka Yagnik",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "78CN-Fx7oNo",
    "fallbackIds": [],
    "duration": "05:32",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-3",
    "title": "Dil Ka Aalam",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "BaAoZA0fup0",
    "fallbackIds": [],
    "duration": "05:00",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-4",
    "title": "Jeeta Tha Jiske Liye",
    "artist": "Kumar Sanu, Alka Yagnik, Ajay Devgan",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "fa5Yzxdh8e4",
    "fallbackIds": [],
    "duration": "07:38",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-5",
    "title": "Woh Meri Neend Mera Chain",
    "artist": "Sadhana Sargam",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "ANfhewEM4Ts",
    "fallbackIds": [],
    "duration": "04:58",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-6",
    "title": "Tu Dharti Pe Chaahe Jahan Bhi",
    "artist": "Kumar Sanu, Alka Yagnik",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "RQqYw5nJK7A",
    "fallbackIds": [],
    "duration": "09:09",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-7",
    "title": "Meri Wafayen Yaad Karoge",
    "artist": "Kumar Sanu, Asha Bhosle, Nadeem Shravan, Sameer Anjaan",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "qYeWywZQ_IE",
    "fallbackIds": [],
    "duration": "05:40",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-8",
    "title": "Bahut Jatate Ho Pyar",
    "artist": "Alka Yagnik, Mohammed Aziz",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "P7P2zqzEYRY",
    "fallbackIds": [],
    "duration": "07:11",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-9",
    "title": "Milte Milte Haseen Wadiyon Mein",
    "artist": "Anuradha Paudwal, Vipin Sachdeva",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "14vY28rhQ7I",
    "fallbackIds": [],
    "duration": "06:33",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-10",
    "title": "Saaton Janam Main Tere",
    "artist": "Kumar Sanu, Alka Yagnik",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "f0oiheLlFW4",
    "fallbackIds": [],
    "duration": "05:39",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-11",
    "title": "Kitna Haseen Chehra",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "NzZxyWr9OA4",
    "fallbackIds": [],
    "duration": "05:54",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-12",
    "title": "Jab Tum Aa Jaate Ho",
    "artist": "Sonu Nigam, Kavita Krishnamurthy",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "X8TdLtS_8jE",
    "fallbackIds": [],
    "duration": "06:47",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-13",
    "title": "Hum Unse Mohabbat Karke",
    "artist": "Kumar Sanu, Sadhana Sargam",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "JrdtHe_QrmY",
    "fallbackIds": [],
    "duration": "08:54",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-14",
    "title": "Hui Aankh Nam",
    "artist": "Anuradha Paudwal",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "l_kEAR8dm5M",
    "fallbackIds": [],
    "duration": "05:04",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-15",
    "title": "Kaash Kahin Aisa Hota",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "PU6YYa0k4bk",
    "fallbackIds": [],
    "duration": "05:05",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-16",
    "title": "Aitbaar Nahi Karna (Duet)",
    "artist": "Abhijeet, Sadhana Sargam",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "wStrcSNT_Ag",
    "fallbackIds": [],
    "duration": "02:36",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-17",
    "title": "Jaam Woh Hai Jo Bhar Ke",
    "artist": "Kumar Sanu, Nadeem Shravan, Sameer Anjaan",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "CeqvB2NQ_qM",
    "fallbackIds": [],
    "duration": "05:08",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-18",
    "title": "Tumhein Dekhen Meri Aankhen",
    "artist": "Alka Yagnik, P Sunanda, Kumar Sanu",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "d9L37Xv96gU",
    "fallbackIds": [],
    "duration": "06:50",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-19",
    "title": "Tu Pyar Hai Kisi Aur Ka",
    "artist": "Anuradha Paudwal",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "U0qBRoeQa-g",
    "fallbackIds": [],
    "duration": "06:52",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-20",
    "title": "Teri Mohabbat Ne Dil",
    "artist": "Alka Yagnik, Kumar Sanu",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "NtnMwmjhPQA",
    "fallbackIds": [],
    "duration": "06:15",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-21",
    "title": "Is Pyar Se Meri Taraf Na Dekho - Duet Version",
    "artist": "Kumar Sanu, Alka Yagnik",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "CUVFE69EudI",
    "fallbackIds": [],
    "duration": "05:23",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-22",
    "title": "Pehli Pehli Baar Mohabbat Ki Hai",
    "artist": "Kumar Sanu, Alka Yagnik",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "cBGDDBHN22U",
    "fallbackIds": [],
    "duration": "07:39",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-23",
    "title": "Hum Pyar Karne Wale",
    "artist": "Anuradha Paudwal, Udit Narayan",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "pXQQhqKmYgg",
    "fallbackIds": [],
    "duration": "06:57",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-24",
    "title": "Hum Tere Bin Kahin Reh Nahin Paate",
    "artist": "Anuradha Paudwal, Manhar Udhas",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "yt3w1-S5-ao",
    "fallbackIds": [],
    "duration": "08:11",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-25",
    "title": "Jab Jab Pyar Pe Pehra Hua Hai",
    "artist": "Anuradha Paudwal, Kumar Sanu",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "A5p2nPUgiko",
    "fallbackIds": [],
    "duration": "06:21",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-26",
    "title": "Tu Shayar Hai Main Teri Shayari",
    "artist": "Alka Yagnik",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "Fjzzvbskhu4",
    "fallbackIds": [],
    "duration": "06:24",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-27",
    "title": "Tere Dard Se Dil",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "xRYqWbANfqA",
    "fallbackIds": [],
    "duration": "04:51",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-28",
    "title": "Milne Ki Tum Koshish Karna",
    "artist": "Asha Bhosle, Kumar Sanu",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "_f9kIjhuYMo",
    "fallbackIds": [],
    "duration": "06:03",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-29",
    "title": "Is Tarah Aashiqui Ka - Kumar Sanu Version",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "T7IZuj5fvYM",
    "fallbackIds": [],
    "duration": "07:23",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-30",
    "title": "Aayiye Aapka Intezaar Tha",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "qTWFXi2popo",
    "fallbackIds": [],
    "duration": "07:54",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-31",
    "title": "Hum Laakh Chupaye",
    "artist": "Asha Bhosle, Kumar Sanu, Nadeem Shravan, Syed Rahi",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "xCO-hiv-CR0",
    "fallbackIds": [],
    "duration": "06:55",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-32",
    "title": "Tu Meri Zindagi Hai",
    "artist": "Anuradha Paudwal, Kumar Sanu",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "oEg_iXEWlt4",
    "fallbackIds": [],
    "duration": "04:45",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-33",
    "title": "Tumhein Apna Banane Ki Kasam Khai Hai",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "tPNwGuu_rQ4",
    "fallbackIds": [],
    "duration": "05:39",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-34",
    "title": "Ab Tere Bin",
    "artist": "Kumar Sanu, Super Cassettes Industries Private Limited, Sameer Anjaan",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "rTatsmUgmiA",
    "fallbackIds": [],
    "duration": "05:46",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-35",
    "title": "Tumhari Nazron Mein Humne Dekha",
    "artist": "Asha Bhosle, Kumar Sanu",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "aO-Ho06vTJs",
    "fallbackIds": [],
    "duration": "05:03",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-36",
    "title": "Aankhon Mein Neendein Na Dil",
    "artist": "Alka Yagnik, Kumar Sanu",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "dPpfEmYP_bU",
    "fallbackIds": [],
    "duration": "05:59",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-37",
    "title": "Nahin Yeh Ho Nahin Sakta",
    "artist": "Kumar Sanu, Sadhana Sargam",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "NNxf_AKuL0M",
    "fallbackIds": [],
    "duration": "06:04",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-38",
    "title": "Kahin Mujhe Pyar Hua Toh Nahin",
    "artist": "Alka Yagnik, Kumar Sanu",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "GXYucMSjkzU",
    "fallbackIds": [],
    "duration": "07:03",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-39",
    "title": "Hum Teri Mohabbat Me",
    "artist": "Kumar Sanu, Sadhana Sargam",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "1W3kALt5GCk",
    "fallbackIds": [],
    "duration": "06:28",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-40",
    "title": "Dil Cheer Ke Dekh",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "yeqmj4IG7CA",
    "fallbackIds": [],
    "duration": "05:13",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-41",
    "title": "Adayein Bhi Hain Mohabbat Bhi Hai",
    "artist": "Anuradha Paudwal, Kumar Sanu",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "MK7a38CM0BA",
    "fallbackIds": [],
    "duration": "05:30",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-42",
    "title": "Saathiya Bin Tere Dil Mane Na",
    "artist": "Anand-Milind, Kumar Sanu, Alka Yagnik, Sameer Anjaan",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "m4musHdwmDs",
    "fallbackIds": [],
    "duration": "06:41",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-43",
    "title": "Premi Aashiq Aawara",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "vVcpyNB7Kuk",
    "fallbackIds": [],
    "duration": "04:56",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-44",
    "title": "Paas Woh Aane Lage",
    "artist": "Kumar Sanu, Alka Yagnik",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "plB0ytzIlqI",
    "fallbackIds": [],
    "duration": "06:12",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-45",
    "title": "Chand Se Parda",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "jD3SGW0NHY0",
    "fallbackIds": [],
    "duration": "06:19",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-46",
    "title": "Maine Pyar Tumhi Se Kiya Hai",
    "artist": "Anuradha Paudwal, Kumar Sanu",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "FbCvF0aDgwA",
    "fallbackIds": [],
    "duration": "07:02",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-47",
    "title": "Maine Yeh Dil Tumko Diya",
    "artist": "Alka Yagnik, Kumar Sanu, Nadeem Shravan, Rani Malik",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "0ZAne_DmJj0",
    "fallbackIds": [],
    "duration": "05:41",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-48",
    "title": "Dil Jab Se Toot Gaya",
    "artist": "Pankaj Udhas, Alka Yagnik",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "B0M31Fmx_JM",
    "fallbackIds": [],
    "duration": "05:33",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-49",
    "title": "Dekha Teri Mast Nigahon Mein",
    "artist": "Asha Bhosle, Kumar Sanu",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "-206HhiJX4Y",
    "fallbackIds": [],
    "duration": "08:28",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-50",
    "title": "Ye Un Dinon Ki Baat Hain",
    "artist": "Sonu Nigam, Sarika Kapoor",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "dsSBo8zZ10A",
    "fallbackIds": [],
    "duration": "06:06",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-51",
    "title": "Ankh Hai Bhari Bhari",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "OgocnLh9P1M",
    "fallbackIds": [],
    "duration": "07:17",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-52",
    "title": "Humse Tum Dosti Kar Lo",
    "artist": "Udit Narayan, Alka Yagnik",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "URrkCi9a4Eo",
    "fallbackIds": [],
    "duration": "09:17",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-53",
    "title": "Kam Se Kam Itna Kaha Hota",
    "artist": "Alka Yagnik, Mukul Agarwal",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "rRYK_FjBFhM",
    "fallbackIds": [],
    "duration": "05:57",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-54",
    "title": "Chaaha Toh Bahut",
    "artist": "Kumar Sanu, Bela",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "00V7IokvbTA",
    "fallbackIds": [],
    "duration": "07:48",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-55",
    "title": "Tumse Milne Ki Tamanna Hai",
    "artist": "S. P. Balasubrahmanyam",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "HIr_kpG4Fnc",
    "fallbackIds": [],
    "duration": "05:29",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-56",
    "title": "Jeeye to Jeeye Kaise",
    "artist": "Kumar Sanu, S. P. Balasubrahmanyam",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "7TOj5pAzPZU",
    "fallbackIds": [],
    "duration": "06:37",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-57",
    "title": "Pehli Baar Mile Hain",
    "artist": "S. P. Balasubrahmanyam",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "XC-L3tE0nj8",
    "fallbackIds": [],
    "duration": "06:16",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-58",
    "title": "Too Shayar Hai Main Teri Shayari",
    "artist": "Alka Yagnik",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "Fjzzvbskhu4",
    "fallbackIds": [],
    "duration": "06:29",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-59",
    "title": "Jeeye to Jeeye Kaise",
    "artist": "Kumar Sanu, S. P. Balasubrahmanyam",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "7TOj5pAzPZU",
    "fallbackIds": [],
    "duration": "06:37",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-60",
    "title": "Mera Dil Bhi Kitna Pagal Hai",
    "artist": "Nadeem Shravan, Sameer Anjaan",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "DIvHIjOYq3U",
    "fallbackIds": [],
    "duration": "05:24",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-61",
    "title": "Jeeye to Jeeye Kaise",
    "artist": "Pankaj Udhas",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "Wv0_QldgpkQ",
    "fallbackIds": [],
    "duration": "03:29",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-62",
    "title": "Mera Dil Bhi Kitna Pagal Hai",
    "artist": "Nadeem Shravan, Sameer Anjaan",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "DIvHIjOYq3U",
    "fallbackIds": [],
    "duration": "05:24",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-63",
    "title": "Bahut Pyar Karte Hai",
    "artist": "S. P. Balasubrahmanyam",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "rqEjOLu105I",
    "fallbackIds": [],
    "duration": "03:05",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-64",
    "title": "Dil Ka Kya Kasoor",
    "artist": "Kumar Sanu",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "XhscAbLmvbs",
    "fallbackIds": [],
    "duration": "05:17",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  },
  {
    "id": "bdp-65",
    "title": "Aashiqui Mein Har Aashiq",
    "artist": "Sadhana Sargam",
    "movieOrAlbum": "Bus Driver 90s Hits",
    "year": "90s",
    "youtubeId": "L85rSpXikXs",
    "fallbackIds": [],
    "duration": "05:18",
    "rotationId": "90s-bus-driver-playlist",
    "tags": [
      "Bus Driver",
      "90s Hit",
      "Spotify"
    ]
  }
];
