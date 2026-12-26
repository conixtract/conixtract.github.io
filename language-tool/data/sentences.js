/* PLACEHOLDER SENTENCES.

   A sentence is only offered once every word in it is known. The site works
   that out from the text, using the words and their forms in words.js, so a
   sentence needs no level. Run  node language-tool/tools/check-content.mjs
   after editing to find sentences with words the dictionary does not contain.

   en, de   translations; the first one is shown, all are accepted as answers */

/* Proper names that may appear in sentences without being vocabulary. */
export const names = ['Ana', 'Pablo'];

export const sentences = [
  { id: 's-soy-ana', es: 'Hola, yo soy Ana.', en: ['Hello, I am Ana.', 'Hi, I am Ana.'], de: ['Hallo, ich bin Ana.'] },
  { id: 's-eres-amigo', es: 'Tú eres un amigo.', en: ['You are a friend.'], de: ['Du bist ein Freund.'] },
  { id: 's-no-gracias', es: 'No, gracias.', en: ['No, thank you.', 'No, thanks.'], de: ['Nein, danke.'] },
  { id: 's-si-gracias', es: 'Sí, gracias.', en: ['Yes, thank you.', 'Yes, thanks.'], de: ['Ja, danke.'] },
  { id: 's-es-libro', es: 'Es un libro.', en: ['It is a book.'], de: ['Es ist ein Buch.', 'Das ist ein Buch.'] },
  { id: 's-no-casa', es: 'No es una casa.', en: ['It is not a house.'], de: ['Es ist kein Haus.', 'Das ist kein Haus.'] },
  { id: 's-ana-pablo', es: 'Yo soy Ana y tú eres Pablo.', en: ['I am Ana and you are Pablo.'], de: ['Ich bin Ana und du bist Pablo.'] },
  { id: 's-adios-amigo', es: 'Adiós, amigo.', en: ['Goodbye, friend.', 'Bye, friend.'], de: ['Tschüss, Freund.', 'Auf Wiedersehen, Freund.'] },

  { id: 's-tengo-perro', es: 'Tengo un perro.', en: ['I have a dog.'], de: ['Ich habe einen Hund.'] },
  { id: 's-casa-pequena', es: 'Mi casa es pequeña.', en: ['My house is small.', 'My house is little.'], de: ['Mein Haus ist klein.'] },
  { id: 's-gato-casa', es: 'El gato está en la casa.', en: ['The cat is in the house.'], de: ['Die Katze ist im Haus.', 'Die Katze ist in dem Haus.'] },
  { id: 's-mujer-libro', es: 'La mujer tiene un libro grande.', en: ['The woman has a big book.', 'The woman has a large book.'], de: ['Die Frau hat ein großes Buch.'] },
  { id: 's-perro-grande', es: 'El perro no es grande.', en: ['The dog is not big.', 'The dog is not large.'], de: ['Der Hund ist nicht groß.'] },
  { id: 's-nino-casa', es: 'El niño está en casa.', en: ['The boy is at home.', 'The child is at home.'], de: ['Der Junge ist zu Hause.', 'Das Kind ist zu Hause.'] },

  { id: 's-quiero-cafe', es: 'Quiero un café, por favor.', en: ['I want a coffee, please.'], de: ['Ich will einen Kaffee, bitte.', 'Ich möchte einen Kaffee, bitte.'] },
  { id: 's-bebo-agua', es: 'Bebo agua.', en: ['I drink water.', 'I am drinking water.'], de: ['Ich trinke Wasser.'] },
  { id: 's-nino-manzana', es: 'El niño come una manzana.', en: ['The boy eats an apple.', 'The boy is eating an apple.', 'The child eats an apple.', 'The child is eating an apple.'], de: ['Der Junge isst einen Apfel.', 'Das Kind isst einen Apfel.'] },
  { id: 's-pan-agua', es: 'Quiero pan y agua.', en: ['I want bread and water.'], de: ['Ich will Brot und Wasser.', 'Ich möchte Brot und Wasser.'] },
  { id: 's-hoy-casa', es: 'Hoy como en casa.', en: ['Today I eat at home.', 'Today I am eating at home.', 'I am eating at home today.'], de: ['Heute esse ich zu Hause.', 'Ich esse heute zu Hause.'] },
  { id: 's-amigo-leche', es: 'Mi amigo no bebe leche.', en: ['My friend does not drink milk.'], de: ['Mein Freund trinkt keine Milch.'] },
];
