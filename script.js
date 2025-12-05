const funnyQuotes = [
  {
    text: "I'm not lazy, I'm just on energy-saving mode.",
    person: "Anonymous",
    details: "Internet humor",
  },
  {
    text: "I am on a seafood diet. I see food and I eat it.",
    person: "Anonymous",
    details: "Classic joke",
  },
  {
    text: "If you think nobody cares if you're alive, try missing a couple of payments.",
    person: "Earl Wilson",
    details: "American journalist",
  },
  {
    text: "I always arrive late at the office, but I make up for it by leaving early.",
    person: "Charles Lamb",
    details: "English writer and essayist",
  },
  {
    text: "A clear conscience is usually the sign of a bad memory.",
    person: "Steven Wright",
    details: "Stand-up comedian",
  },
  {
    text: "I intend to live forever. So far, so good.",
    person: "Steven Wright",
    details: "Stand-up comedian",
  },
  {
    text: "The road to success is always under construction.",
    person: "Lily Tomlin",
    details: "American actress and comedian",
  },
  {
    text: "My wallet is like an onion. Opening it makes me cry.",
    person: "Anonymous",
    details: "Internet humor",
  },
  {
    text: "I could agree with you, but then we'd both be wrong.",
    person: "Harvey Specter",
    details: "Fictional character, Suits",
  },
  {
    text: "I am not arguing. I'm just explaining why I'm right.",
    person: "Anonymous",
    details: "Internet humor",
  },
  {
    text: "Common sense is like deodorant. The people who need it never use it.",
    person: "Anonymous",
    details: "Internet humor",
  },
  {
    text: "I'm not weird. I'm limited edition.",
    person: "Anonymous",
    details: "Internet humor",
  },
  {
    text: "Why don’t scientists trust atoms? Because they make up everything!",
    person: "Anonymous",
    details: "Science joke",
  },
  {
    text: "Doing nothing is hard, you never know when you’re done.",
    person: "Anonymous",
    details: "Funny quote",
  },
  {
    text: "I'm not great at the advice. Can I interest you in a sarcastic comment?",
    person: "Chandler Bing",
    details: "Fictional character, FRIENDS",
  },
  {
    text: "Life is short. Smile while you still have teeth.",
    person: "Anonymous",
    details: "Internet humor",
  },
  {
    text: "I'm multitasking: I can listen, ignore and forget at the same time.",
    person: "Anonymous",
    details: "Internet humor",
  },
  {
    text: "I'm not short, I'm concentrated awesome.",
    person: "Anonymous",
    details: "Internet humor",
  },
  {
    text: "My bed is a magical place where I suddenly remember everything I forgot to do.",
    person: "Anonymous",
    details: "Funny saying",
  },
  {
    text: "I don't need a hairstylist. My pillow gives me a new hairstyle every morning.",
    person: "Anonymous",
    details: "Internet humor",
  },
  {
    text: "I really need a day between Saturday and Sunday.",
    person: "Anonymous",
    details: "Relatable humor",
  },
  {
    text: "I put my phone in airplane mode, but it's not flying!",
    person: "Anonymous",
    details: "Tech humor",
  },
  {
    text: "If sleep is so important, why does school start so early?",
    person: "Anonymous",
    details: "Student humor",
  },
  {
    text: "My brain has too many tabs open.",
    person: "Anonymous",
    details: "Relatable humor",
  },
  {
    text: "I'm on a 30-day diet. So far I’ve lost 15 days.",
    person: "Anonymous",
    details: "Funny quote",
  },
  {
    text: "I don’t trip; I do random gravity checks.",
    person: "Anonymous",
    details: "Internet humor",
  },
  {
    text: "Why be moody when you can shake your booty?",
    person: "Anonymous",
    details: "Funny quote",
  },
  {
    text: "Maybe if we tell people the brain is an app, they’ll start using it.",
    person: "Anonymous",
    details: "Sarcastic humor",
  },
  {
    text: "I'm not clumsy, the floor just hates me.",
    person: "Anonymous",
    details: "Funny saying",
  },
];
let main = document.querySelector("main");
let btn = document.querySelector("button");
let div = document.createElement("div");
let p = document.createElement("p");
let h2 = document.createElement("h2");
let h4 = document.createElement("h4");
btn.addEventListener("click", () => {
  let quote = Math.floor(Math.random() * funnyQuotes.length);

  div.style.width = "600px";
  div.style.height = "250px";
  div.style.backgroundColor = "#222";
  div.style.borderRadius = "1rem";

  main.prepend(div);
  div.append(p);
  div.append(h4);

  div.append(h2);
  p.innerHTML = `" ${funnyQuotes[quote].text}"`;
  p.style.color = "coral";
  p.style.textAlign = "center";
  p.style.fontSize = "2.2rem";
  p.style.padding = "0.5rem";
  h2.innerText = ` - ${funnyQuotes[quote].person}`;
  h2.style.color = "#fff";
  h2.style.textAlign = "end";
  h2.style.fontSize = "2.2rem";
  h2.style.paddingRight = "1rem";
  h2.style.marginTop = "1rem";
  h2.style.fontFamily = "h2";
  h4.innerHTML = ` ${funnyQuotes[quote].details}`;
  h4.style.color = "cyan";
  h4.style.textAlign = "center";
  h4.style.fontSize = "2.2rem";
  btn.innerHTML = "Genrated";
});
