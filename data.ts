export interface PageContent {
  herName: string;
  yourName: string;
  heroEyebrow: string;
  title: string;
  message: string;
  closing: string;
  songTitle: string;
  letterEyebrow: string;
  letterTitle: string;
  letterMessage: string;
  letterPromise: string;
}

export const DEFAULT_CONTENT: PageContent = {
  herName: "Priyanka",
  yourName: "Shubham Sharma",
  heroEyebrow: "meri best friend • meri cutie • meri zimmedari",
  title: "you are my cutie.",
  message:
    "you are my cutie .you are very important in my life only with my mom words first but after my mom i agree all your words. i always respect you but annoy sometimes it's okay but i like to annoy you but i always love yoy my cutie\ntheek hai na khayal rakha kar apna pagal .\nmoti kahi ki\npar hai to tu cutie",
  closing: "tera pagal - Shubham",
  songTitle: "Jhol",
  letterEyebrow: "6th class se leke aaj tak",
  letterTitle: "to hello my cutie pie princess",
  letterMessage:
    "to hello my cutie pie princess to hamari shuruaat 6th class me hui thi jaha tu vo safed kapdo me aati thi mujhe aaj bhi yaad hai tere maths me 2 number aaye the or maine har sambhav paryas kiya tha tujhe hasane ke liye fir tu badi mushkil se chup Hui thi moti kahi ki fir bhi main har try karta tha tujhse milne ka tujhse baat karne ka meri hamesha notes complete hote the bas vo thodi se baat ke liye main tujhse notebook leta tha bada pagal tha main but hamesha teri care karta tha tu mujhe bacha samajhti hai pata ni kyu but ek baar meri or apni choice me farq dekhiyo samajh aayega baki tu cutie to hai or meri bhi  ab nahi jaane dunga tujhe galat hatho me jab tak teri shadi ni ho jaati tab tak ha uske baad to kya pata tera husband block karwa de whatever kaha chala gaya main bhi vo to baad ki baat hai bas ab yaar khayal rakha kar apna dukhi na hoye kar main hu na tere pass chal byee my cutiepie my jaan love you chal byee",
  letterPromise: "jhumka degi parso fir main use bag pe laga ke dikhauga sabko 😂",
};

export const PRIYANKA_PHOTO = "/images/priyanka.jpg";

// Jhol - direct mp3 link jo sabke liye bajega, YouTube embed nahi. CORS fix ke liye crossOrigin hataya.
export const JHOL_MP3 = "https://bajaao.pendujatt.com.se/load/320/57306766/659467/Jhol.mp3";
// Fallback YouTube - agar mp3 CORS se block ho to ye pakka bajega
export const JHOL_YOUTUBE = "https://www.youtube.com/embed/4ZwmRpYJ_5Y?rel=0&modestbranding=1";
