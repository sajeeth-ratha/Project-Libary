const books = [
  { title: 'After We Burned', author: 'Marieke Nijkamp', genre: 'Fiction', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 2026, rating: 4.6, blurb: 'After a suspicious fire at the high school leaves one student dead, friends are left to pick up the pieces and uncover a darker truth.', image: 'images/books/real/educated.png' },
  { title: 'American Spirits', author: 'Barb Rosenstock', genre: 'History', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Reserved', year: 2025, rating: 4.2, blurb: 'Meet Kate and Maggie Fox, the famous sisters behind a spiritualist sensation, in this gripping historical narrative.', image: 'images/books/real/james-sallis.png' },
  { title: 'Angelica and the Bear Prince', author: 'Trung Le Nguyen', genre: 'Fiction', format: ['Book', 'E-Book'], language: 'English', audience: 'Teens', availability: 'Available', year: 2024, rating: 4.7, blurb: 'A heartfelt story about burnout, friendship, and unexpected romance, wrapped in whimsical fantasy visuals.', image: 'images/books/real/nightbooks.png' },
  { title: 'Ban This!', author: 'Christina Ellis; Renee Ellis', genre: 'Education', format: ['Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 2023, rating: 4.4, blurb: 'A timely look at censorship, activism, and how one school fought to protect the freedom to read.', image: 'images/books/real/petit-nicolas.png' },
  { title: 'Sto godina samoce', author: 'Gabriel Garcia Marquez', genre: 'Fiction', format: ['Book'], language: 'Croatian', audience: 'Adults', availability: 'Reserved', year: 1967, rating: 4.9, blurb: 'A foundational magical-realist novel about family, memory, and the rise and fall of a town.', image: 'images/books/real/hundred-years-solitude.png' },
  { title: 'Forgotten on Sunday', author: 'Valerie Perrin', genre: 'Fiction', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 2024, rating: 4.4, blurb: 'A nostalgic, emotional novel centered on memory, love, and the fragile beauty of ordinary life.', image: 'images/books/real/forgotten-on-sunday.png' },
  { title: 'Flashlight', author: 'Susan Choi', genre: 'Fiction', format: ['Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 2025, rating: 4.1, blurb: 'A striking contemporary novel with psychological depth and vivid emotional landscapes.', image: 'images/books/real/flashlight.png' },
  { title: 'The Night Ocean', author: 'Paul La Farge', genre: 'History', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Reserved', year: 2017, rating: 4.0, blurb: 'A literary mystery weaving authorship, identity, and myth into a layered narrative.', image: 'images/books/real/the-night-ocean.png' },
  { title: 'Sin Eater', author: 'Megan Campisi', genre: 'Fiction', format: ['Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 2020, rating: 4.2, blurb: 'A dark, immersive tale of power, ritual, and resistance in an alternate historical world.', image: 'images/books/real/sin-eater.png' },
  { title: 'Harry Potter and the Deathly Hallows', author: 'J. K. Rowling', genre: 'Fiction', format: ['Book', 'E-Book', 'Audio'], language: 'English', audience: 'Teens', availability: 'Available', year: 2007, rating: 4.9, blurb: 'The climactic finale of the Harry Potter saga, balancing grief, bravery, and hope.', image: 'images/books/real/harry-potter-7.png' },
  { title: 'Beyond the Ocean Door', author: 'Amisha Sathi', genre: 'Fantasy', format: ['Book'], language: 'English', audience: 'Teens', availability: 'Available', year: 2024, rating: 4.3, blurb: 'A magical portal fantasy driven by friendship, danger, and daring choices.', image: 'images/books/real/beyond-ocean-door.png' },
  { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', genre: 'History', format: ['Book', 'E-Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 1925, rating: 4.6, blurb: 'A defining classic on wealth, longing, and the illusions at the heart of the American dream.', image: 'images/books/real/great-gatsby.png' },
  { title: 'Le Petit Prince', author: 'Antoine de Saint-Exupery', genre: 'Education', format: ['Book'], language: 'French', audience: 'Children', availability: 'Available', year: 1943, rating: 4.8, blurb: 'A poetic fable on wonder, responsibility, and seeing with the heart.', image: 'images/books/real/le-petit-prince.png' },
  { title: 'Slika Doriana Graya', author: 'Oscar Wilde', genre: 'Fiction', format: ['Book', 'E-Book'], language: 'Croatian', audience: 'Adults', availability: 'Reserved', year: 1890, rating: 4.5, blurb: 'A gothic classic on vanity, morality, and the hidden cost of eternal youth.', image: 'images/books/real/dorian-gray.png' },
  { title: 'Lhomme qui voit a travers les murailles', author: 'Guy de Teramond', genre: 'Fiction', format: ['Book'], language: 'French', audience: 'Adults', availability: 'Available', year: 1910, rating: 3.9, blurb: 'A rare vintage mystery with supernatural undertones and pulp-era intrigue.', image: 'images/books/real/lhomme-voit.png' },
  { title: 'The Quantum Paradox', author: 'Eliza Vance', genre: 'Science', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 2026, rating: 4.8, blurb: 'A groundbreaking sci-fi novel exploring the very fabric of space, time, and cosmic mysteries.', image: 'images/books/real/quantum_paradox.png' },
  { title: 'Silent Echoes', author: 'Eliza Reed', genre: 'Fiction', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2025, rating: 4.5, blurb: 'A gripping mystery thriller set in dark alleyways, following a detective with nothing to lose.', image: 'images/books/real/silent_echoes.png' },
  { title: 'The Crystal Spire', author: 'Evelyn R. Thorne', genre: 'Fiction', format: ['Book', 'E-Book'], language: 'English', audience: 'Teens', availability: 'Reserved', year: 2026, rating: 4.7, blurb: 'A magical tale of ascension, ancient glowing castles, and a quest that could change the realm forever.', image: 'images/books/real/crystal_spire.png' },
  { title: 'Empires of Sand', author: 'Benjamin H. Clarke', genre: 'History', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2024, rating: 4.9, blurb: 'The untold story of great desert civilizations, the pyramids, and ancient trade routes.', image: 'images/books/real/empires_sand.png' },
  { title: '1984', author: 'George Orwell', genre: 'Fiction', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1949, rating: 4.8, blurb: 'A dystopian social science fiction novel and cautionary tale about the dangers of totalitarianism.', image: 'images/books/real/1984.jpg' },
  { title: 'To Kill a Mockingbird', author: 'Harper Lee', genre: 'Fiction', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Reserved', year: 1960, rating: 4.9, blurb: 'A novel about the serious issues of rape and racial inequality, told with warmth and humor.', image: 'images/books/real/mockingbird.jpg' },
  { title: 'The Hobbit', author: 'J.R.R. Tolkien', genre: 'Fiction', format: ['Book', 'E-Book'], language: 'English', audience: 'Teens', availability: 'Available', year: 1937, rating: 4.7, blurb: 'A classic fantasy novel following the quest of home-loving Bilbo Baggins.', image: 'images/books/real/hobbit.jpg' },
  { title: 'Pride and Prejudice', author: 'Jane Austen', genre: 'Fiction', format: ['Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1813, rating: 4.6, blurb: 'A romantic novel of manners that follows the character development of Elizabeth Bennet.', image: 'images/books/real/pride.jpg' },
  { title: 'The Catcher in the Rye', author: 'J.D. Salinger', genre: 'Fiction', format: ['Book', 'Audio'], language: 'English', audience: 'Teens', availability: 'Available', year: 1951, rating: 4.4, blurb: 'A classic novel of teenage angst and alienation, following Holden Caulfield.', image: 'images/books/real/catcher.jpg' },
  { title: 'The Hero of Ages', author: 'Brandon Sanderson', genre: 'Education', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 2008, rating: 3.7, blurb: 'A compelling education book by Brandon Sanderson.', image: 'images/books/real/openlib_14658094.jpg' },
  { title: 'Percy Jackson\'s Greek Gods', author: 'Rick Riordan', genre: 'Fiction', format: ['Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 2006, rating: 4.9, blurb: 'A compelling fiction book by Rick Riordan.', image: 'images/books/real/openlib_7396660.jpg' },
  { title: 'The Hitch Hiker\'s Guide to the Galaxy', author: 'Douglas Adams', genre: 'Science', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1979, rating: 4.2, blurb: 'A compelling science book by Douglas Adams.', image: 'images/books/real/openlib_12986869.jpg' },
  { title: 'Watchmen', author: 'Alan Moore', genre: 'Fiction', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 1987, rating: 4.9, blurb: 'A compelling fiction book by Alan Moore.', image: 'images/books/real/openlib_7774899.jpg' },
  { title: 'The Pigeon finds a hot dog!', author: 'Mo Willems', genre: 'Fiction', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 2004, rating: 4.5, blurb: 'A compelling fiction book by Mo Willems.', image: 'images/books/real/openlib_3334789.jpg' },
  { title: 'Maus I', author: 'Art Spiegelman', genre: 'Education', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1986, rating: 4.5, blurb: 'A compelling education book by Art Spiegelman.', image: 'images/books/real/openlib_10210168.jpg' },
  { title: 'Diary of a Wimpy Kid', author: 'Jeff Kinney', genre: 'Science', format: ['Book', 'E-Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2017, rating: 4.7, blurb: 'A compelling science book by Jeff Kinney.', image: 'images/books/real/openlib_10332154.jpg' },
  { title: 'Dog Man', author: 'Dav Pilkey', genre: 'Science', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 1999, rating: 4.7, blurb: 'A compelling science book by Dav Pilkey.', image: 'images/books/real/openlib_14415649.jpg' },
  { title: 'Stellaluna', author: 'Janell Cannon', genre: 'History', format: ['Book', 'E-Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 1990, rating: 4.8, blurb: 'A compelling history book by Janell Cannon.', image: 'images/books/real/openlib_11026591.jpg' },
  { title: 'The Sea of Monsters', author: 'Rick Riordan', genre: 'Science', format: ['Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 2005, rating: 4.4, blurb: 'A compelling science book by Rick Riordan.', image: 'images/books/real/openlib_108909.jpg' },
  { title: 'Cabin Fever', author: 'Jeff Kinney', genre: 'Science', format: ['Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 2007, rating: 3.5, blurb: 'A compelling science book by Jeff Kinney.', image: 'images/books/real/openlib_7247522.jpg' },
  { title: 'The Martian', author: 'Andy Weir', genre: 'Science', format: ['Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 2011, rating: 3.9, blurb: 'A compelling science book by Andy Weir.', image: 'images/books/real/openlib_11447888.jpg' },
  { title: 'Dog Days', author: 'Jeff Kinney', genre: 'History', format: ['Book', 'E-Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2007, rating: 5.0, blurb: 'A compelling history book by Jeff Kinney.', image: 'images/books/real/openlib_12366143.jpg' },
  { title: 'The Nightingale', author: 'Kristin Hannah', genre: 'History', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2000, rating: 4.5, blurb: 'A compelling history book by Kristin Hannah.', image: 'images/books/real/openlib_8314147.jpg' },
  { title: 'The Fellowship of the Ring', author: 'J.R.R. Tolkien', genre: 'Fiction', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1954, rating: 3.6, blurb: 'A compelling fiction book by J.R.R. Tolkien.', image: 'images/books/real/openlib_14627060.jpg' },
  { title: 'The Titan\'s Curse', author: 'Rick Riordan', genre: 'Education', format: ['Book', 'E-Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2007, rating: 4.6, blurb: 'A compelling education book by Rick Riordan.', image: 'images/books/real/openlib_14601475.jpg' },
  { title: 'Double Down', author: 'Jeff Kinney', genre: 'Science', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 2007, rating: 4.6, blurb: 'A compelling science book by Jeff Kinney.', image: 'images/books/real/openlib_7888937.jpg' },
  { title: 'The Lost Hero', author: 'Rick Riordan', genre: 'Science', format: ['Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 2010, rating: 4.2, blurb: 'A compelling science book by Rick Riordan.', image: 'images/books/real/openlib_12848687.jpg' },
  { title: 'Ender\'s Game', author: 'Orson Scott Card', genre: 'Education', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1985, rating: 4.9, blurb: 'A compelling education book by Orson Scott Card.', image: 'images/books/real/openlib_12996033.jpg' },
  { title: 'Howl\'s Moving Castle', author: 'Diana Wynne Jones', genre: 'Education', format: ['Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1986, rating: 3.8, blurb: 'A compelling education book by Diana Wynne Jones.', image: 'images/books/real/openlib_8783945.jpg' },
  { title: 'Empire of Storms', author: 'Sarah J. Maas', genre: 'Education', format: ['Book', 'E-Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2016, rating: 4.2, blurb: 'A compelling education book by Sarah J. Maas.', image: 'images/books/real/openlib_14349313.jpg' },
  { title: 'Old School', author: 'Jeff Kinney', genre: 'Science', format: ['Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 2007, rating: 4.7, blurb: 'A compelling science book by Jeff Kinney.', image: 'images/books/real/openlib_8314206.jpg' },
  { title: 'The Lord of the Rings', author: 'J.R.R. Tolkien', genre: 'Education', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 1954, rating: 3.8, blurb: 'A compelling education book by J.R.R. Tolkien.', image: 'images/books/real/openlib_14625765.jpg' },
  { title: 'The Final Empire', author: 'Brandon Sanderson', genre: 'History', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 2001, rating: 4.7, blurb: 'A compelling history book by Brandon Sanderson.', image: 'images/books/real/openlib_14658160.jpg' },
  { title: 'The Throne of Fire', author: 'Rick Riordan', genre: 'Science', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 2011, rating: 5.0, blurb: 'A compelling science book by Rick Riordan.', image: 'images/books/real/openlib_6934834.jpg' },
  { title: 'The Two Towers', author: 'J.R.R. Tolkien', genre: 'Science', format: ['Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1954, rating: 3.9, blurb: 'A compelling science book by J.R.R. Tolkien.', image: 'images/books/real/openlib_14627564.jpg' },
  { title: 'The Mark of Athena', author: 'Rick Riordan', genre: 'Fiction', format: ['Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 2011, rating: 3.6, blurb: 'A compelling fiction book by Rick Riordan.', image: 'images/books/real/openlib_12848680.jpg' },
  { title: 'The Last Olympian', author: 'Rick Riordan', genre: 'History', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2009, rating: 4.8, blurb: 'A compelling history book by Rick Riordan.', image: 'images/books/real/openlib_6624107.jpg' },
  { title: 'The Well of Ascension', author: 'Brandon Sanderson', genre: 'Fiction', format: ['Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 2007, rating: 3.9, blurb: 'A compelling fiction book by Brandon Sanderson.', image: 'images/books/real/openlib_14658341.jpg' },
  { title: 'As a man thinketh', author: 'James Allen', genre: 'Education', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 1902, rating: 4.6, blurb: 'A compelling education book by James Allen.', image: 'images/books/real/openlib_6268048.jpg' },
  { title: 'Queen of Shadows', author: 'Sarah J. Maas', genre: 'Fiction', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2015, rating: 3.8, blurb: 'A compelling fiction book by Sarah J. Maas.', image: 'images/books/real/openlib_7994583.jpg' },
  { title: 'A Storm of Swords', author: 'George R. R. Martin', genre: 'Fiction', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2000, rating: 3.9, blurb: 'A compelling fiction book by George R. R. Martin.', image: 'images/books/real/openlib_15124196.jpg' },
  { title: 'Into the Wild', author: 'Erin Hunter', genre: 'Fiction', format: ['Book', 'E-Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2003, rating: 3.9, blurb: 'A compelling fiction book by Erin Hunter.', image: 'images/books/real/openlib_12720669.jpg' },
  { title: 'Rodrick Rules', author: 'Jeff Kinney', genre: 'Fiction', format: ['Book', 'E-Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2007, rating: 4.0, blurb: 'A compelling fiction book by Jeff Kinney.', image: 'images/books/real/openlib_8542270.jpg' },
  { title: 'The Return of the King', author: 'J.R.R. Tolkien', genre: 'Education', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1950, rating: 4.9, blurb: 'A compelling education book by J.R.R. Tolkien.', image: 'images/books/real/openlib_14627062.jpg' },
  { title: 'Stories of Your Life and Others', author: 'Ted Chiang', genre: 'Science', format: ['Book', 'E-Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2002, rating: 4.7, blurb: 'A compelling science book by Ted Chiang.', image: 'images/books/real/openlib_524046.jpg' },
  { title: 'Dune', author: 'Frank Herbert', genre: 'History', format: ['Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1965, rating: 4.3, blurb: 'A compelling history book by Frank Herbert.', image: 'images/books/real/openlib_11481354.jpg' },
  { title: 'Le petit prince', author: 'Antoine de Saint-Exupéry', genre: 'History', format: ['Book', 'E-Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 1943, rating: 4.4, blurb: 'A compelling history book by Antoine de Saint-Exupéry.', image: 'images/books/real/openlib_10708272.jpg' },
  { title: 'Nineteen Eighty-Four', author: 'George Orwell', genre: 'Science', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 1949, rating: 4.4, blurb: 'A compelling science book by George Orwell.', image: 'images/books/real/openlib_9267242.jpg' },
  { title: 'The Name of the Wind', author: 'Patrick Rothfuss', genre: 'Science', format: ['Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 2007, rating: 4.6, blurb: 'A compelling science book by Patrick Rothfuss.', image: 'images/books/real/openlib_11480483.jpg' },
  { title: 'Works (Hitch Hiker\'s Guide to the Galaxy / Restaurant at the End of the Universe / Life, the Universe and Everything / So Long, and Thanks for All the Fish / Mostly Harmless / Young Zaphod Plays it Safe)', author: 'Douglas Adams', genre: 'Education', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1996, rating: 3.7, blurb: 'A compelling education book by Douglas Adams.', image: 'images/books/real/openlib_12065834.jpg' },
  { title: 'Good Omens', author: 'Neil Gaiman', genre: 'History', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1990, rating: 4.0, blurb: 'A compelling history book by Neil Gaiman.', image: 'images/books/real/openlib_10482258.jpg' },
  { title: 'A Thousand Splendid Suns', author: 'Khaled Hosseini', genre: 'Fiction', format: ['Book', 'E-Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2007, rating: 4.2, blurb: 'A compelling fiction book by Khaled Hosseini.', image: 'images/books/real/openlib_8579790.jpg' },
  { title: 'A Monster Calls', author: 'Patrick Ness', genre: 'History', format: ['Book', 'E-Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2011, rating: 4.0, blurb: 'A compelling history book by Patrick Ness.', image: 'images/books/real/openlib_7011713.jpg' },
  { title: 'The Hobbit', author: 'J.R.R. Tolkien', genre: 'Fiction', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 1937, rating: 4.4, blurb: 'A compelling fiction book by J.R.R. Tolkien.', image: 'images/books/real/openlib_14627509.jpg' },
  { title: 'The Battle of the Labyrinth', author: 'Rick Riordan', genre: 'Fiction', format: ['Book', 'E-Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2005, rating: 4.5, blurb: 'A compelling fiction book by Rick Riordan.', image: 'images/books/real/openlib_6274739.jpg' },
  { title: 'The Wise Man’s Fear', author: 'Patrick Rothfuss', genre: 'Fiction', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2011, rating: 4.6, blurb: 'A compelling fiction book by Patrick Rothfuss.', image: 'images/books/real/openlib_8294024.jpg' },
  { title: 'Season of Mists', author: 'Neil Gaiman', genre: 'Education', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 1991, rating: 3.6, blurb: 'A compelling education book by Neil Gaiman.', image: 'images/books/real/openlib_797933.jpg' },
  { title: 'Harry Potter and the Half-Blood Prince', author: 'J. K. Rowling', genre: 'Fiction', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 2005, rating: 4.9, blurb: 'A compelling fiction book by J. K. Rowling.', image: 'images/books/real/openlib_10716273.jpg' },
  { title: 'The Lightning Thief', author: 'Rick Riordan', genre: 'History', format: ['Book', 'E-Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2005, rating: 4.6, blurb: 'A compelling history book by Rick Riordan.', image: 'images/books/real/openlib_7239831.jpg' },
  { title: 'The Blood of Olympus', author: 'Rick Riordan', genre: 'History', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2001, rating: 3.8, blurb: 'A compelling history book by Rick Riordan.', image: 'images/books/real/openlib_7303498.jpg' },
  { title: 'Percy Jackson\'s Greek heroes', author: 'Rick Riordan', genre: 'History', format: ['Book', 'E-Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2015, rating: 4.2, blurb: 'A compelling history book by Rick Riordan.', image: 'images/books/real/openlib_13012029.jpg' },
  { title: 'A Clash of Kings', author: 'George R. R. Martin', genre: 'Science', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1998, rating: 4.8, blurb: 'A compelling science book by George R. R. Martin.', image: 'images/books/real/openlib_8231751.jpg' },
  { title: 'Wonder', author: 'R. J. Palacio', genre: 'Fiction', format: ['Book', 'E-Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2001, rating: 4.1, blurb: 'A compelling fiction book by R. J. Palacio.', image: 'images/books/real/openlib_8223160.jpg' },
  { title: 'The Raven', author: 'Edgar Allan Poe', genre: 'Education', format: ['Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1845, rating: 4.3, blurb: 'A compelling education book by Edgar Allan Poe.', image: 'images/books/real/openlib_8246077.jpg' },
  { title: 'Guards! Guards!', author: 'Terry Pratchett', genre: 'Science', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 1989, rating: 4.6, blurb: 'A compelling science book by Terry Pratchett.', image: 'images/books/real/openlib_13095550.jpg' },
  { title: 'Harry Potter and the Prisoner of Azkaban', author: 'J. K. Rowling', genre: 'Fiction', format: ['Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1999, rating: 4.0, blurb: 'A compelling fiction book by J. K. Rowling.', image: 'images/books/real/openlib_10580435.jpg' },
  { title: 'Are you ready to play outside?', author: 'Mo Willems', genre: 'Education', format: ['Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 2001, rating: 4.4, blurb: 'A compelling education book by Mo Willems.', image: 'images/books/real/openlib_14417189.jpg' },
  { title: 'Novels (Adventures of Huckleberry Finn / Adventures of Tom Sawyer)', author: 'Mark Twain', genre: 'Science', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 1922, rating: 4.3, blurb: 'A compelling science book by Mark Twain.', image: 'images/books/real/openlib_12374727.jpg' },
  { title: 'A Game of Thrones', author: 'George R. R. Martin', genre: 'History', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1996, rating: 3.9, blurb: 'A compelling history book by George R. R. Martin.', image: 'images/books/real/openlib_9269962.jpg' },
  { title: 'The Dark Prophecy', author: 'Rick Riordan', genre: 'Fiction', format: ['Book', 'E-Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2017, rating: 4.6, blurb: 'A compelling fiction book by Rick Riordan.', image: 'images/books/real/openlib_11807743.jpg' },
  { title: 'Le Comte de Monte Cristo', author: 'Alexandre Dumas', genre: 'Science', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1830, rating: 3.6, blurb: 'A compelling science book by Alexandre Dumas.', image: 'images/books/real/openlib_14566393.jpg' },
  { title: 'Harry Potter and the Philosopher\'s Stone', author: 'J. K. Rowling', genre: 'History', format: ['Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1997, rating: 4.5, blurb: 'A compelling history book by J. K. Rowling.', image: 'images/books/real/openlib_15155833.jpg' },
  { title: 'The Outsiders', author: 'S. E. Hinton', genre: 'Education', format: ['Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1967, rating: 3.5, blurb: 'A compelling education book by S. E. Hinton.', image: 'images/books/real/openlib_7263662.jpg' },
  { title: 'The Hate U Give', author: 'Angie Thomas', genre: 'Science', format: ['Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 2017, rating: 4.9, blurb: 'A compelling science book by Angie Thomas.', image: 'images/books/real/openlib_11521588.jpg' },
  { title: 'Harry Potter and the Goblet of Fire', author: 'J. K. Rowling', genre: 'Fiction', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2000, rating: 4.1, blurb: 'A compelling fiction book by J. K. Rowling.', image: 'images/books/real/openlib_12059372.jpg' },
  { title: 'Amulet', author: 'Kazu Kibuishi', genre: 'Fiction', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2008, rating: 4.3, blurb: 'A compelling fiction book by Kazu Kibuishi.', image: 'images/books/real/openlib_2420582.jpg' },
  { title: 'The Pigeon Needs a Bath!', author: 'Mo Willems', genre: 'Education', format: ['Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 2014, rating: 4.5, blurb: 'A compelling education book by Mo Willems.', image: 'images/books/real/openlib_8172547.jpg' },
  { title: 'Bud, Not Buddy', author: 'Christopher Paul Curtis', genre: 'Education', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1994, rating: 4.0, blurb: 'A compelling education book by Christopher Paul Curtis.', image: 'images/books/real/openlib_9342833.jpg' },
  { title: 'The Green Mile', author: 'Stephen King', genre: 'Fiction', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1996, rating: 4.5, blurb: 'A compelling fiction book by Stephen King.', image: 'images/books/real/openlib_9334567.jpg' },
  { title: 'Преступление и наказание', author: 'Фёдор Михайлович Достоевский', genre: 'Education', format: ['Book', 'E-Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 1866, rating: 3.7, blurb: 'A compelling education book by Фёдор Михайлович Достоевский.', image: 'images/books/real/openlib_9411873.jpg' },
  { title: 'The Complete Sherlock Holmes [4 novels, 56 stories]', author: 'Arthur Conan Doyle', genre: 'Education', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 1900, rating: 5.0, blurb: 'A compelling education book by Arthur Conan Doyle.', image: 'images/books/real/openlib_12501284.jpg' },
  { title: 'We Are in a Book! (Elephant & Piggie)', author: 'Mo Willems', genre: 'Education', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 1988, rating: 4.5, blurb: 'A compelling education book by Mo Willems.', image: 'images/books/real/openlib_14416025.jpg' },
  { title: 'Frog and Toad All Year', author: 'Arnold Lobel', genre: 'History', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1976, rating: 3.7, blurb: 'A compelling history book by Arnold Lobel.', image: 'images/books/real/openlib_11305216.jpg' },
  { title: 'Drama', author: 'Raina Telgemeier', genre: 'Science', format: ['Book', 'E-Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2012, rating: 4.8, blurb: 'A compelling science book by Raina Telgemeier.', image: 'images/books/real/openlib_12360868.jpg' },
  { title: 'Bumi Manusia', author: 'Pramoedya Ananta Toer', genre: 'Education', format: ['Book', 'E-Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 1972, rating: 4.7, blurb: 'A compelling education book by Pramoedya Ananta Toer.', image: 'images/books/real/openlib_6643692.jpg' },
  { title: 'Sadako and the Thousand Paper Cranes', author: 'Eleanor Coerr', genre: 'Education', format: ['Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1977, rating: 4.6, blurb: 'A compelling education book by Eleanor Coerr.', image: 'images/books/real/openlib_10870775.jpg' },
  { title: 'Les Robots', author: 'Isaac Asimov', genre: 'Fiction', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1950, rating: 3.8, blurb: 'A compelling fiction book by Isaac Asimov.', image: 'images/books/real/openlib_12385229.jpg' },
  { title: 'Pride and Prejudice', author: 'Jane Austen', genre: 'Fiction', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1813, rating: 3.8, blurb: 'A compelling fiction book by Jane Austen.', image: 'images/books/real/openlib_14348537.jpg' },
  { title: 'Holes', author: 'Louis Sachar', genre: 'Fiction', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1988, rating: 3.9, blurb: 'A compelling fiction book by Louis Sachar.', image: 'images/books/real/openlib_19797.jpg' },
  { title: 'Flowers for Algernon', author: 'Daniel Keyes', genre: 'Education', format: ['Book', 'E-Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 1966, rating: 5.0, blurb: 'A compelling education book by Daniel Keyes.', image: 'images/books/real/openlib_12947700.jpg' },
  { title: 'Quattro topi nella giungla nera', author: 'Elisabetta Dami', genre: 'Fiction', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2003, rating: 4.1, blurb: 'A compelling fiction book by Elisabetta Dami.', image: 'images/books/real/openlib_278419.jpg' },
  { title: 'Reaper Man', author: 'Terry Pratchett', genre: 'Education', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 1991, rating: 3.9, blurb: 'A compelling education book by Terry Pratchett.', image: 'images/books/real/openlib_14648856.jpg' },
  { title: 'Guess How Much I Love You', author: 'Sam McBratney', genre: 'Science', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1994, rating: 4.7, blurb: 'A compelling science book by Sam McBratney.', image: 'images/books/real/openlib_13282906.jpg' },
  { title: 'And Then There Were None', author: 'Agatha Christie', genre: 'Education', format: ['Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1939, rating: 4.6, blurb: 'A compelling education book by Agatha Christie.', image: 'images/books/real/openlib_11172296.jpg' },
  { title: 'Anne of Green Gables', author: 'Lucy Maud Montgomery', genre: 'History', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1908, rating: 4.5, blurb: 'A compelling history book by Lucy Maud Montgomery.', image: 'images/books/real/openlib_14641084.jpg' },
  { title: 'Momo oder Die seltsame Geschichte von den Zeit-Dieben und von dem Kind, das den Menschen die gestohlene Zeit zurückbrachte', author: 'Michael Ende', genre: 'Science', format: ['Book', 'E-Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 1973, rating: 3.9, blurb: 'A compelling science book by Michael Ende.', image: 'images/books/real/openlib_8574580.jpg' },
  { title: 'Saga', author: 'Brian K. Vaughan', genre: 'History', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2013, rating: 3.9, blurb: 'A compelling history book by Brian K. Vaughan.', image: 'images/books/real/openlib_12648950.jpg' },
  { title: 'Animal Farm', author: 'George Orwell', genre: 'Science', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 1945, rating: 3.6, blurb: 'A compelling science book by George Orwell.', image: 'images/books/real/openlib_11261770.jpg' },
  { title: 'Don\'t Let the Pigeon Drive the Bus!', author: 'Mo Willems', genre: 'Education', format: ['Book', 'E-Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2003, rating: 4.1, blurb: 'A compelling education book by Mo Willems.', image: 'images/books/real/openlib_544664.jpg' },
  { title: 'The Long Haul', author: 'Jeff Kinney', genre: 'History', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 2014, rating: 4.3, blurb: 'A compelling history book by Jeff Kinney.', image: 'images/books/real/openlib_7316502.jpg' },
  { title: 'What was I scared of?', author: 'Dr. Seuss', genre: 'History', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 1961, rating: 4.1, blurb: 'A compelling history book by Dr. Seuss.', image: 'images/books/real/openlib_14420601.jpg' },
  { title: 'The Stand', author: 'Stephen King', genre: 'History', format: ['Book', 'E-Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 1978, rating: 4.3, blurb: 'A compelling history book by Stephen King.', image: 'images/books/real/openlib_9255992.jpg' },
  { title: 'The Selection (The Selection #1)', author: 'Kiera Cass', genre: 'Fiction', format: ['Book', 'E-Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2012, rating: 4.8, blurb: 'A compelling fiction book by Kiera Cass.', image: 'images/books/real/openlib_7101900.jpg' },
  { title: 'The Kingdom of Fantasy', author: 'Elisabetta Dami', genre: 'Science', format: ['Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 2005, rating: 4.2, blurb: 'A compelling science book by Elisabetta Dami.', image: 'images/books/real/openlib_14416105.jpg' },
  { title: 'The Shining', author: 'Stephen King', genre: 'History', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 1977, rating: 3.5, blurb: 'A compelling history book by Stephen King.', image: 'images/books/real/openlib_12376585.jpg' },
  { title: 'Cryptonomicon', author: 'Neal Stephenson', genre: 'History', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 1999, rating: 4.6, blurb: 'A compelling history book by Neal Stephenson.', image: 'images/books/real/openlib_6424001.jpg' },
  { title: 'Sapiens', author: 'Yuval Noah Harari', genre: 'Science', format: ['Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 2011, rating: 4.4, blurb: 'A compelling science book by Yuval Noah Harari.', image: 'images/books/real/openlib_8634250.jpg' },
  { title: 'House of Hades', author: 'Rick Riordan', genre: 'Fiction', format: ['Book', 'E-Book'], language: 'English', audience: 'Adults', availability: 'Available', year: 2013, rating: 4.6, blurb: 'A compelling fiction book by Rick Riordan.', image: 'images/books/real/openlib_8057334.jpg' },
  { title: 'The Gruffalo', author: 'Julia Donaldson', genre: 'Science', format: ['Book', 'E-Book', 'Audio'], language: 'English', audience: 'Adults', availability: 'Available', year: 1999, rating: 4.8, blurb: 'A compelling science book by Julia Donaldson.', image: 'images/books/real/openlib_8561698.jpg' }
]

let initializedBooks = localStorage.getItem('libraryBooksData');
if (initializedBooks) {
  const parsed = JSON.parse(initializedBooks);
  books.length = 0;
  parsed.forEach(p => books.push(p));
} else {
  books.forEach((book, index) => {
    book.id = index + 1;
    const allFormats = ["Book", "eBook", "eAudiobook"];
    const numFormats = Math.floor(Math.random() * 3) + 1; 
    const shuffled = allFormats.sort(() => 0.5 - Math.random());
    book.format = shuffled.slice(0, numFormats);
    
    book.formatStatuses = {};
    book.format.forEach(fmt => {
       book.formatStatuses[fmt] = Math.random() > 0.5 ? "Available" : "Checked Out";
    });
  });
  localStorage.setItem('libraryBooksData', JSON.stringify(books));
}

const quickThemes = ['Fiction', 'History', 'Science', 'Education'];

document.addEventListener("DOMContentLoaded", () => {
  if (!document.getElementById("catalog-grid")) return;
const el = (id) => document.getElementById(id);
  const q = el('catalog-search');
  const authorSearch = el('author-search');
  const language = el('language');
  const audience = el('audience');
  const availability = el('availability');
  const yearMin = el('year-min');
  const yearMax = el('year-max');
  const rating = el('rating');
  const sort = el('sort');
  const grid = el('catalog-grid');
  const count = el('result-count');
  const tags = el('active-filters');
  const clear = el('clear-filters');
  const quickTags = el('quick-tags');
  const audienceTabs = Array.from(document.querySelectorAll('.audience-tabs .tab'));
  const yearSelect = el('year-select');
  const applyYear = el('apply-year');
  const genreChecks = Array.from(document.querySelectorAll('input[name="genre"]'));
  const formatChecks = Array.from(document.querySelectorAll('input[name="format"]'));
  let theme = '';
  let selectedAudience = 'Adults';
  const topHeading = document.querySelector('.top-row-wrap h2');
  
  function checkedValues(nodes) { return nodes.filter((n) => n.checked).map((n) => n.value); }
  function renderThemeTags() {
    quickTags.innerHTML = quickThemes.map(t => `<button class="quick-tag ${theme===t?'active':''}" data-theme="${t}">${t}</button>`).join('');
    quickTags.querySelectorAll('.quick-tag').forEach((btn) => btn.addEventListener('click', () => { theme = theme === btn.dataset.theme ? '' : btn.dataset.theme; renderThemeTags(); applyFilters(); }));
  }
  
  function draw(items) {
    if (!items.length) {
      grid.innerHTML = `<div class="empty-state"><h3>No results found</h3><p>Try removing some filters or changing your search terms.</p></div>`;
      count.textContent = '0 Books Found';
      return;
    }
  
      const detailsUrl = (b) => {
      return `book-details.html?id=${b.id}`;
    };
  
    const favorites = JSON.parse(localStorage.getItem("libraryFavorites") || "[]");

    grid.innerHTML = items.map((b) => {
      const isFav = favorites.includes(b.id);
      return `
      <article class="book-list-card" style="position: relative;">
        <button class="btn btn-sm btn-favorite" data-id="${b.id}" aria-label="Add to Favorites" style="position: absolute; top: 10px; right: 10px; z-index: 10; background: white; border-radius: 50%; width: 36px; height: 36px; padding: 0; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 4px rgba(0,0,0,0.1); border: 1px solid #ddd; color: ${isFav ? '#dc3545' : '#ccc'}; transition: all 0.2s;">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" class="bi bi-heart-fill" viewBox="0 0 16 16">
            <path fill-rule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z"/>
          </svg>
        </button>
        <a href="${detailsUrl(b)}" class="book-visual"><img src="${b.image}" alt="Cover of ${b.title}"></a>
        <div class="book-main">
          <h3 class="text-truncate-2" title="${b.title}" style="margin-bottom: 0.5rem;"><a href="${detailsUrl(b)}" style="text-decoration: none; color: inherit;">${b.title}</a></h3>
          <p class="by text-truncate-2" title="${b.author}">By ${b.author}</p>
          <div class="format-links">${b.format.map(f => { const st = b.formatStatuses[f]; const cl = st === 'Available' ? '#28a745' : '#dc3545'; return `<span style="color: ${cl}; font-size: 0.8rem; font-weight: bold; margin-right: 8px;">${f}</span>` }).join('')}</div>
          <p class="desc">${b.blurb}</p>
        </div>
      </article>
    `}).join('');
    count.textContent = `${items.length} Books Found`;

    document.querySelectorAll(".btn-favorite").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const id = parseInt(btn.getAttribute("data-id"));
        let favs = JSON.parse(localStorage.getItem("libraryFavorites") || "[]");
        
        if (favs.includes(id)) {
          favs = favs.filter(favId => favId !== id);
          btn.style.color = '#ccc';
        } else {
          favs.push(id);
          btn.style.color = '#dc3545';
          btn.style.transform = 'scale(1.2)';
          setTimeout(() => btn.style.transform = 'scale(1)', 200);
        }
        
        localStorage.setItem("libraryFavorites", JSON.stringify(favs));
      });
    });
  }
  
  function drawTags(genres, formats) {
    const out = [];
    if (theme) out.push(`<span class='tag'>Theme: ${theme}</span>`);
    genres.forEach((v) => out.push(`<span class='tag'>Genre: ${v}</span>`));
    formats.forEach((v) => out.push(`<span class='tag'>Format: ${v}</span>`));
    const push = (k, v) => v && out.push(`<span class='tag'>${k}: ${v}</span>`);
    push('Language', language.value); push('Audience', audience.value); push('Availability', availability.value);
    push('Min Rating', rating.value); push('Year From', yearMin.value); push('Year To', yearMax.value);
    tags.innerHTML = out.join('');
  }
  
  let currentPage = 1;
  const itemsPerPage = 16;
  const paginationControls = document.getElementById('pagination-controls');
  
  function renderPagination(totalItems) {
    if (!paginationControls) return;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    if (totalPages <= 1) {
      paginationControls.innerHTML = '';
      return;
    }
    
    let html = '';
    html += `<li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
               <a class="page-link" href="#" data-page="${currentPage - 1}">Previous</a>
             </li>`;
             
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= currentPage - 2 && i <= currentPage + 2)) {
        html += `<li class="page-item ${i === currentPage ? 'active' : ''}">
                   <a class="page-link" href="#" data-page="${i}">${i}</a>
                 </li>`;
      } else if (i === currentPage - 3 || i === currentPage + 3) {
        html += `<li class="page-item disabled"><a class="page-link" href="#">...</a></li>`;
      }
    }
    
    html += `<li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
               <a class="page-link" href="#" data-page="${currentPage + 1}">Next</a>
             </li>`;
             
    paginationControls.innerHTML = html;
    
    paginationControls.querySelectorAll('a.page-link').forEach(a => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const p = parseInt(a.getAttribute('data-page'));
        if (p && p > 0 && p <= totalPages && p !== currentPage) {
          currentPage = p;
          applyFilters(false);
          window.scrollTo({ top: document.querySelector('.catalog-top').offsetTop - 80, behavior: 'smooth' });
        }
      });
    });
  }
  
  function applyFilters(resetPage = true) {
    if (resetPage !== false) currentPage = 1;
    
    const genres = checkedValues(genreChecks);
    const formats = checkedValues(formatChecks);
    const minY = Number(yearMin.value || 0);
    const maxY = Number(yearMax.value || 9999);
    const minR = Number(rating.value || 0);
    const text = q.value.toLowerCase();
    const authorText = authorSearch ? authorSearch.value.toLowerCase().trim() : '';
  
    let filtered = books.filter((b) => {
      const textOk = !text || `${b.title} ${b.author} ${b.genre} ${b.blurb}`.toLowerCase().includes(text);
      const themeOk = !theme || b.genre === theme;
      const genreOk = genres.length === 0 || genres.includes(b.genre);
      const formatOk = formats.length === 0 || formats.some(f => b.format.includes(f));
      const langOk = !language.value || b.language === language.value;
      const audienceFilter = audience.value || selectedAudience;
      const audienceOk = !audienceFilter || b.audience === audienceFilter;
      const availOk = !availability.value || b.availability === availability.value;
      const yearOk = b.year >= minY && b.year <= maxY;
      const ratingOk = b.rating >= minR;
      const authorOk = !authorText || b.author.toLowerCase().includes(authorText);
      return textOk && themeOk && genreOk && formatOk && langOk && audienceOk && availOk && yearOk && ratingOk && authorOk;
    });
  
    const sortKey = sort.value;
    if (sortKey === 'year') filtered.sort((a, b) => b.year - a.year);
    else if (sortKey === 'rating') filtered.sort((a, b) => b.rating - a.rating);
    else filtered.sort((a, b) => String(a[sortKey]).localeCompare(String(b[sortKey])));
  
    renderPagination(filtered.length);
    const paged = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
    
    draw(paged);
    count.textContent = `${filtered.length} Books Found`;
    drawTags(genres, formats);
    if (topHeading) {
      topHeading.textContent = `Best Books for ${selectedAudience} ${yearSelect ? yearSelect.value : '2026'}`;
    }
  }
  
  [q, authorSearch, language, audience, availability, yearMin, yearMax, rating, sort, ...genreChecks, ...formatChecks].forEach((node) => { if(node) node.addEventListener('input', applyFilters); });
  audienceTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      audienceTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const label = tab.textContent.trim();
      selectedAudience = label === 'Kids' ? 'Children' : label;
      audience.value = selectedAudience;
      applyFilters();
    });
  });
  if (applyYear) {
    applyYear.addEventListener('click', () => applyFilters());
  }
  clear.addEventListener('click', () => {
    theme = '';
    q.value = ''; language.value = ''; audience.value = ''; availability.value = '';
    yearMin.value = ''; yearMax.value = ''; rating.value = ''; sort.value = 'title';
    selectedAudience = 'Adults';
    audienceTabs.forEach((t) => t.classList.remove('active'));
    if (audienceTabs[0]) audienceTabs[0].classList.add('active');
    genreChecks.forEach((n) => { n.checked = false; });
    formatChecks.forEach((n) => { n.checked = false; });
    renderThemeTags();
    applyFilters();
  });
  
  const filterSections = Array.from(document.querySelectorAll('.fsec'));
  if (window.matchMedia('(max-width: 980px)').matches) {
    filterSections.forEach((sec) => sec.addEventListener('toggle', () => {
      if (sec.open) filterSections.forEach((other) => { if (other !== sec) other.open = false; });
    }));
  }
  
  renderThemeTags();
  applyFilters();
  
  
});
