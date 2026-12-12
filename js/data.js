/* =========================================================
   DATA.JS — sample content (books with text, words, quotes)
   Edit this file to change the demo library.
   All texts are public domain.
   ========================================================= */

// "pages" = what the Reading Space shows, one entry per page
const sampleBooks = [
  { id: "jane", title: "Jane Eyre", author: "Charlotte Brontë", cover: "jane", status: "toread", page: 0, pages: [
    "There was no possibility of taking a walk that day. We had been wandering, indeed, in the leafless shrubbery an hour in the morning; but since dinner (Mrs. Reed, when there was no company, dined early) the cold winter wind had brought with it clouds so sombre, and a rain so penetrating, that further out-door exercise was now out of the question.",
    "I was glad of it: I never liked long walks, especially on chilly afternoons: dreadful to me was the coming home in the raw twilight, with nipped fingers and toes, and a heart saddened by the chidings of Bessie, the nurse, and humbled by the consciousness of my physical inferiority to Eliza, John, and Georgiana Reed.",
    "The said Eliza, John, and Georgiana were now clustered round their mama in the drawing-room: she lay reclined on a sofa by the fireside, and with her darlings about her looked perfectly happy. Me, she had dispensed from joining the group."
  ] },
  { id: "alice", title: "Alice’s Adventures in Wonderland", author: "Lewis Carroll", cover: "alice", status: "toread", page: 0, pages: [
    "Alice was beginning to get very tired of sitting by her sister on the bank, and of having nothing to do: once or twice she had peeped into the book her sister was reading, but it had no pictures or conversations in it, “and what is the use of a book,” thought Alice “without pictures or conversations?”",
    "So she was considering in her own mind (as well as she could, for the hot day made her feel very sleepy and stupid), whether the pleasure of making a daisy-chain would be worth the trouble of getting up and picking the daisies, when suddenly a White Rabbit with pink eyes ran close by her.",
    "There was nothing so very remarkable in that; nor did Alice think it so very much out of the way to hear the Rabbit say to itself, “Oh dear! Oh dear! I shall be late!”"
  ] },
  { id: "frank", title: "Frankenstein", author: "Mary Shelley", cover: "frank", status: "toread", page: 0, pages: [
    "You will rejoice to hear that no disaster has accompanied the commencement of an enterprise which you have regarded with such evil forebodings. I arrived here yesterday, and my first task is to assure my dear sister of my welfare and increasing confidence in the success of my undertaking.",
    "I am already far north of London, and as I walk in the streets of Petersburgh, I feel a cold northern breeze play upon my cheeks, which braces my nerves and fills me with delight.",
    "Do you understand this feeling? This breeze, which has travelled from the regions towards which I am advancing, gives me a foretaste of those icy climes."
  ] },
  { id: "dorian", title: "The Picture of Dorian Gray", author: "Oscar Wilde", cover: "dorian", status: "toread", page: 0, pages: [
    "The studio was filled with the rich odour of roses, and when the light summer wind stirred amidst the trees of the garden, there came through the open door the heavy scent of the lilac, or the more delicate perfume of the pink-flowering thorn.",
    "From the corner of the divan of Persian saddle-bags on which he was lying, smoking, as was his custom, innumerable cigarettes, Lord Henry Wotton could just catch the gleam of the honey-sweet and honey-coloured blossoms of a laburnum.",
    "The tremulous branches seemed hardly able to bear the burden of a beauty so flamelike as theirs; and now and then the fantastic shadows of birds in flight flitted across the long tussore-silk curtains that were stretched in front of the huge window."
  ] },
  { id: "pride", title: "Pride and Prejudice", author: "Jane Austen", cover: "pride", status: "toread", page: 0, pages: [
    "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
    "However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered the rightful property of some one or other of their daughters.",
    "“My dear Mr. Bennet,” said his lady to him one day, “have you heard that Netherfield Park is let at last?” Mr. Bennet replied that he had not."
  ] },
  { id: "gatsby", title: "The Great Gatsby", author: "F. Scott Fitzgerald", cover: "gatsby", status: "toread", page: 0, pages: [
    "In my younger and more vulnerable years my father gave me some advice that I’ve been turning over in my mind ever since.",
    "“Whenever you feel like criticizing anyone,” he told me, “just remember that all the people in this world haven’t had the advantages that you’ve had.”",
    "He didn’t say any more, but we’ve always been unusually communicative in a reserved way, and I understood that he meant a great deal more than that."
  ] },
  { id: "wuthering", title: "Wuthering Heights", author: "Emily Brontë", cover: "wuthering", status: "toread", page: 0, pages: [
    "1801.—I have just returned from a visit to my landlord—the solitary neighbour that I shall be troubled with. This is certainly a beautiful country! In all England, I do not believe that I could have fixed on a situation so completely removed from the stir of society.",
    "A perfect misanthropist’s Heaven: and Mr. Heathcliff and I are such a suitable pair to divide the desolation between us.",
    "A capital fellow! He little imagined how my heart warmed towards him when I beheld his black eyes withdraw so suspiciously under their brows, as I rode up, and when his fingers sheltered themselves, with a jealous resolution, still further in his waistcoat, as I announced my name."
  ] }
];

// Words already in "My Dictionary"
const sampleWords = [
  { word: "sombre",  type: "(adj.)", definition: "dark and gloomy",                           example: "The sky turned sombre before the rain.", book: "Jane Eyre" },
  { word: "chiding", type: "(n.)",   definition: "a scolding",                                example: "She dreaded Bessie’s chidings.",         book: "Jane Eyre" },
  { word: "ensnare", type: "(v.)",   definition: "to catch in a trap",                        example: "No net could ensnare her.",              book: "Jane Eyre" },
  { word: "solace",  type: "(n.)",   definition: "comfort in a time of sadness",              example: "He found solace in his books.",          book: "Wuthering Heights" },
  { word: "languid", type: "(adj.)", definition: "slow and relaxed, with very little energy", example: "A languid afternoon by the window.",     book: "Pride and Prejudice" },
  { word: "forlorn", type: "(adj.)", definition: "lonely and sad",                            example: "A forlorn figure stood at the gate.",    book: "Wuthering Heights" }
];

// Quotes already in "My Dictionary"
const sampleQuotes = [
  { text: "I am no bird; and no net ensnares me.",                      author: "Charlotte Brontë", book: "Jane Eyre" },
  { text: "I declare after all there is no enjoyment like reading!",    author: "Jane Austen",      book: "Pride and Prejudice" },
  { text: "Whatever our souls are made of, his and mine are the same.", author: "Emily Brontë",     book: "Wuthering Heights" },
  { text: "The only way to get rid of a temptation is to yield to it.", author: "Oscar Wilde",      book: "The Picture of Dorian Gray" },
  { text: "Beware; for I am fearless, and therefore powerful.",         author: "Mary Shelley",     book: "Frankenstein" }
];

// Wrong answers used to complete the daily quiz
const wrongDefinitions = [
  "a small round fruit", "to move very quickly", "a sudden loud noise",
  "full of cheerful energy", "a place where old books are kept", "a formal meeting between friends"
];

// Optional demo history (only loaded when the user clicks the button in Settings)
// [days ago, seconds read, pages read]
const demoLogDays = [
  [1, 900, 11], [2, 720, 9], [3, 1200, 14], [4, 600, 7], [5, 840, 10],
  [8, 900, 12], [9, 780, 9], [10, 660, 8], [11, 1020, 13], [12, 600, 7], [13, 900, 11], [14, 840, 10],
  [15, 720, 9], [16, 1080, 14], [17, 600, 8], [18, 780, 9], [19, 900, 11], [20, 660, 8]
];
