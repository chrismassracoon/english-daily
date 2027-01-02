/* Firebase: вхід через Google, база результатів і спільний ШІ. Якщо поставити null, усе лишається тільки в браузері.
   Ці значення не секретні, вони є на кожному сайті з Firebase: доступ обмежують правила Firestore й App Check (див. README). */
DATA.cloud = {
  apiKey: 'AIzaSyDJY4SreEQB4NZC858lzYdJiToPoP8bBS8',
  authDomain: 'english-daily-fa0f8.firebaseapp.com',
  projectId: 'english-daily-fa0f8',
  storageBucket: 'english-daily-fa0f8.firebasestorage.app',
  messagingSenderId: '608814370751',
  appId: '1:608814370751:web:32e15c2064e73662fc9b0a',
  captcha: '6Lep51YuAAAAACkJK3GJAbAFL6lQlBfbHlJ9uHgC' // ключ сайту reCAPTCHA Enterprise для App Check, публічний; без нього спільного ШІ немає
};
