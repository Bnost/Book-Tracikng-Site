// KİTAP İNCELEMELERİ - detay sayfasında gösterilir.
// Baştaki sayı, kitabın books.js'teki id'sidir.
// Buradaki kişiler ve yorumlar örnek olarak uydurulmuştur.

const reviews = {
  // Kızıl Yükseliş
  1: [
    { name: "Elif", rating: 5, text: "The first chapters are a bit slow, but once the Institute part started I couldn't put it down." },
    { name: "Mert", rating: 4.5, text: "The caste system is very well thought out. Darrow being caught between two worlds is moving." },
    { name: "Zeynep", rating: 4, text: "Fast-paced and gripping. With so many characters, I got them mixed up at times." }
  ],
  // Pal Sokağı Çocukları
  2: [
    { name: "Ayşe", rating: 5, text: "I read it as a child, and years later I was moved in exactly the same way." },
    { name: "Burak", rating: 4.5, text: "Nemecsek is one of the best characters in literature. Short but very powerful." },
    { name: "Deniz", rating: 4.5, text: "The children's seriousness and their friendship are portrayed very sincerely." }
  ],
  // 1984
  3: [
    { name: "Kerem", rating: 5, text: "Hard to believe when it was written, it's still very relevant today." },
    { name: "Selin", rating: 5, text: "A disturbing book, but one that absolutely must be read." },
    { name: "Ozan", rating: 4.5, text: "The long explanatory section in the middle slows it down, but the ending is shocking." }
  ],
  // Hayvan Çiftliği
  4: [
    { name: "Cem", rating: 5, text: "Finished it in one sitting. I felt so sorry for Boxer." },
    { name: "Melis", rating: 4.5, text: "It's wonderful how much it conveys in such simple language." },
    { name: "Hakan", rating: 4, text: "The message is very clear, a powerful satire. I wish it had been a bit longer." }
  ],
  // Fahrenheit 451
  5: [
    { name: "Naz", rating: 4.5, text: "A story that everyone who loves books will read with an aching heart." },
    { name: "Emre", rating: 4, text: "The idea is very strong, and the writing is almost poetic in places." },
    { name: "İrem", rating: 3.5, text: "I liked the subject but some of the descriptions felt heavy to me." }
  ],
  // Hababam Sınıfı
  6: [
    { name: "Fatma", rating: 4.5, text: "I knew the movie by heart, and the book is at least as fun." },
    { name: "Yusuf", rating: 4, text: "It reads very easily because it comes in short chapters." },
    { name: "Berk", rating: 3.5, text: "Funny, but quite different from the movie; you have to read it knowing that." }
  ],
  // Suç ve Ceza
  7: [
    { name: "Derya", rating: 5, text: "I felt like I was inside Raskolnikov's mind. A masterpiece." },
    { name: "Umut", rating: 4.5, text: "The conversations with Porfiry are the best parts of the book." },
    { name: "Gizem", rating: 4.5, text: "It takes time to get used to the Russian names but it's absolutely worth it." }
  ],
  // Simyacı
  8: [
    { name: "Pelin", rating: 4, text: "When you read it at the right time, it gives you hope." },
    { name: "Arda", rating: 2.5, text: "A nice fable, but it repeats its messages too much." },
    { name: "Sude", rating: 4, text: "Simple and fluent. I underlined many sentences." }
  ],
  // Son Dilek
  9: [
    { name: "Kaan", rating: 5, text: "I read it after playing the games, and entering Geralt's world from here was a joy." },
    { name: "Ece", rating: 4.5, text: "The dark versions of the tales are great. My favorite story was the title story, Son Dilek." },
    { name: "Tolga", rating: 4.5, text: "The dialogues are witty and clever, the right book to start the series." }
  ],
  // Kader Kılıcı
  10: [
    { name: "Onur", rating: 5, text: "The story of Geralt and Ciri moved me deeply." },
    { name: "Buse", rating: 4.5, text: "I found it even more mature and emotional than the first book." },
    { name: "Efe", rating: 4, text: "One or two stories are weaker than the others, but the finale is very strong." }
  ],
  // Tanrıların Gölgesi
  11: [
    { name: "Barış", rating: 5, text: "Orka is the best fantasy character I've read in recent years." },
    { name: "Aslı", rating: 4, text: "The Viking atmosphere is amazing, the fight scenes are like a movie." },
    { name: "Serkan", rating: 3, text: "Hard to get used to the terms, and the beginning is slow. The last hundred pages are breathless, though." }
  ],
  // Tanrıların Açlığı
  12: [
    { name: "Cansu", rating: 5, text: "No second-book syndrome, it's even better than the first." },
    { name: "Doruk", rating: 4.5, text: "Reading through the eyes of the new characters has expanded the world." },
    { name: "Nehir", rating: 4, text: "A bit long, but every page is worth it for the final chapters." }
  ],
  // Yaşamak
  13: [
    { name: "Hande", rating: 5, text: "After finishing it, I couldn't read anything for a long time." },
    { name: "Volkan", rating: 5, text: "Can such deep pain really be told in such plain language?" },
    { name: "Tuğçe", rating: 5, text: "So sad, but strangely it gives you the strength to live." }
  ],
  // Otomatik Portakal
  14: [
    { name: "Alp", rating: 4.5, text: "The language is hard at first, but then it pulls you in." },
    { name: "Yağmur", rating: 2.5, text: "The violent scenes are disturbing, yet it still makes you think." },
    { name: "Koray", rating: 3.5, text: "A striking book on free will, but not for everyone." }
  ],
  // Satranç
  19: [
    { name: "Can", rating: 5, text: "Only about eighty pages, but I read it in one sitting. Dr. B.'s time in the hotel room is terrifying." },
    { name: "Selin", rating: 4.5, text: "You don't need to know chess to enjoy it. It is really about what loneliness does to a person's mind." },
    { name: "Emre", rating: 4, text: "The ending came too quickly for me, but the tension in the final game is excellent." }
  ],
  // Beyaz Diş
  20: [
    { name: "Ece", rating: 4.5, text: "Seeing the world through a wolf's eyes was very different. The chapters with Weedon Scott are beautiful." },
    { name: "Ozan", rating: 4, text: "The fighting chapters were hard to read, but they make the ending even more meaningful." },
    { name: "Derya", rating: 3.5, text: "A good adventure story, though some descriptions of the wild felt long to me." }
  ]
};

// BENİM İNCELEMELERİM - okuduğum kitaplar için kendi ağzımdan yazılmış hazır incelemeler.
// Detay sayfasında "senin incelemen" olarak görünür, oradan düzenlenip silinebilir.
// Düzenlenen ya da silinen inceleme tarayıcıda saklanır ve buradakinin yerine geçer.
const benimIncelemeler = {
  // Pal Sokağı Çocukları
  2: { name: "Me", rating: 5, text: "When I read it as a child, I thought it was just a fight over a lot. Reading it now, I was deeply moved by how much loyalty Nemecsek showed at such a young age. My eyes filled with tears on the last pages." },
  // Fahrenheit 451
  5: { name: "Me", rating: 4, text: "The idea of a world where books are burned is frightening, but what really made me think was that people had given up books of their own accord. The language of some chapters was a bit heavy, but when I finished I wanted to put down my phone and read a book." },
  // Tanrıların Açlığı
  12: { name: "Me", rating: 4.5, text: "It's a long book but I never got bored. Orka's chapters were again my favorites, and Varg's growing up among the Blood-Sworn is very well written. I'm eagerly waiting for the third book." },
  // Satranç
  19: { name: "Me", rating: 4.5, text: "I picked it up because it was short and finished it the same night. How Dr. B. kept himself sane by playing chess against himself in his head was both impressive and frightening. I would read it again just for the last game." }
};
