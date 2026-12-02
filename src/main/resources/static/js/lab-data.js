/* =====================================================
   LAB-DATA.JS  –  content for all 48 Computing Labs
   Round types: drop | seq | quiz | binary | robot | sort
                search | stack | pixels
   ===================================================== */
const K = a => a.map(([icon, title, text]) => ({ icon, title, text }));
const drop  = (title, zones, items) => ({ t: 'drop', title, zones, items });
const match = (title, pairs) => ({ t: 'drop', title, one: true, zones: pairs.map(p => p[1]), items: pairs.map((p, i) => [p[0], i]) });
const seq   = (title, steps) => ({ t: 'seq', title, steps });
const quiz  = (title, qs, extra) => Object.assign({ t: 'quiz', title, qs }, extra || {});
const L = (knowledge, hint, rounds) => ({ knowledge: K(knowledge), hint, rounds });

const LAB_DATA = {

/* ───────── Labs 1–12 ───────── */
'kidpix-studio': L([
  ['🎨','Digital Art','Drawing programs let you paint with a mouse, finger or pen instead of real paint.'],
  ['🖌️','Tools','Each tool has one job: draw, paint, erase or fill.'],
  ['💾','Save Your Work','Save a picture as a file so you can open it again later.']],
  'Pencil draws thin lines, brush paints soft strokes, eraser removes, bucket fills.', [
  match('Match each drawing tool with its job', [['✏️ Pencil','Draws thin lines'],['🖌️ Brush','Paints soft, wide strokes'],['🧽 Eraser','Removes mistakes'],['🪣 Paint bucket','Fills an area with colour'],['🔵 Stamp','Prints a copy of a shape']]),
  seq('Complete a digital-art task: a sunny house', ['Open a blank canvas','Draw a house with the pencil','Fill the walls with the paint bucket','Erase a stray line','Save the picture']),
  quiz('Art quiz', [['Which tool fills a whole shape with colour?',['Eraser','Paint bucket','Pencil','Stamp'],1],['Which tool removes a mistake?',['Brush','Stamp','Eraser','Bucket'],2],['What should you do before closing your picture?',['Save it','Delete it','Shut the screen','Nothing'],0]])]),

'variables-boxes': L([
  ['📦','A Variable','A variable is a named box that stores one value.'],
  ['🏷️','Name and Value','The name is the label on the box; the value is what is inside.'],
  ['🔄','Changing Values','Putting a new value in a box replaces the old one.']],
  'The box name stays the same, but the value inside can change.', [
  match('Drag each value card into the right variable box', [['🔤 "Mia"','name = ?'],['🔢 12','age = ?'],['✅ true','isHappy = ?'],['🔢 3.5','height = ?']]),
  quiz('What is inside the box now?', [['x = 5, then x = 9. What is x now?',['5','9','14','0'],1],['score = 2, then score = score + 3. What is score?',['2','3','5','23'],2],['Which is a good variable name for a pet age?',['petAge','###','5pets!','pet age'],0]])]),

'ai-learning-basics': L([
  ['🤖','What is AI?','Artificial Intelligence lets machines do tasks that normally need human thinking.'],
  ['📚','Learning from Data','AI learns by studying many examples.'],
  ['🎙️','AI Around Us','Voice assistants, maps and recommendations use AI.']],
  'AI learns patterns from lots of examples.', [
  match('Match each AI picture with its description', [['🤖 Robot','A machine that can move and follow instructions'],['🗣️ Smart assistant','Answers questions when you speak'],['🚗 Self-driving car','Uses sensors and AI to drive'],['📷 Face unlock','Recognises a face to open a phone']]),
  quiz('AI quiz', [['What does AI stand for?',['Artificial Intelligence','Automatic Internet','Advanced Input','Animated Icons'],0],['How does AI learn?',['From examples (data)','By sleeping','From magic','By eating'],0],['Which is an AI helper?',['Voice assistant','Paper clip','Ruler','Pencil'],0]])]),

'apollo-landing-save': L([
  ['🚀','Apollo Guidance Computer','Apollo 11 used a tiny computer to help land on the Moon in 1969.'],
  ['⚠️','1202 Alarm','The computer warned it was overloaded, but kept the most important jobs running.'],
  ['🧑‍🚀','Teamwork','Astronauts and ground control worked together with the computer.']],
  'Put each part where it belongs, then answer the questions.', [
  drop('Drag spacecraft parts into their positions', ['Top – Command Module','Middle – Lunar Module','Bottom – Rocket Engine'], [['🧑‍🚀 Crew cabin',0],['🏠 Landing legs',1],['🔥 Main thrusters',2],['📡 Antenna',0],['⛽ Descent fuel tank',1],['🚀 Booster stage',2]]),
  quiz('Space computing quiz', [['What did the Apollo computer help do?',['Guide the landing','Play music','Send emails','Cook food'],0],['Which year was the first Moon landing?',['1969','1999','1929','1989'],0],['What should a computer do when overloaded?',['Do the most important jobs first','Turn off','Delete everything','Ignore all tasks'],0]])]),

'smart-tv': L([
  ['📺','Smart TV','A smart TV is a TV with a computer inside that can use the internet and apps.'],
  ['🔘','Remote Control','Buttons send signals to the TV to change channels or volume.'],
  ['📶','Wi-Fi','A smart TV connects to Wi-Fi to stream shows.']],
  'Each remote button has one special job.', [
  match('Match each remote button with its function', [['🔴 Power','Turns the TV on or off'],['🔊 Volume +','Makes the sound louder'],['⏭️ Channel','Changes the programme'],['🔇 Mute','Silences the sound'],['🏠 Home','Opens the app menu']]),
  drop('Drag icons onto the smart-TV interface', ['Apps row','Settings area','Input / Connections'], [['▶️ Video app',0],['🎵 Music app',0],['⚙️ Brightness',1],['🔤 Language',1],['📶 Wi-Fi',2],['🔌 HDMI port',2]]),
  quiz('Smart device quiz', [['What does a smart TV need to stream videos?',['Internet','Paint','Batteries only','Paper'],0],['Which is a smart device?',['Smart TV','Brick','Spoon','Rock'],0]])]),

'data-organization-lab': L([
  ['🗂️','Data','Data is facts, such as words, numbers, pictures and sounds.'],
  ['📇','Records','A record groups facts about one thing, like a student card.'],
  ['🧹','Organising','Sorting data into groups makes it easy to find.']],
  'Ask: is it letters, numbers, a picture or a full record?', [
  drop('Drag data cards into the correct categories', ['📝 Text','🔢 Numbers','🖼️ Images','📇 Records'], [['"Hello"',0],['Apple',0],['42',1],['3.14',1],['🐶 photo.png',2],['🌅 sunset.jpg',2],['Name: Ravi, Age: 9',3],['ID 17 | Grade 3 | Tamil',3]]),
  match('Match each data with its type', [['"Chennai"','Text'],['2026','Number'],['🖼️ cat.png','Image'],['Name | Age | Class','Record']]),
  quiz('Data quiz', [['Which is a number?',['256','Hello','Cat','Blue'],0],['A student card with name, age and class is a…',['Record','Sound','Colour','Shape'],0]])]),

'web-weaver-lab': L([
  ['🕷️','HTML','HTML is the language that builds the structure of web pages.'],
  ['🏷️','Tags','Tags like h1 and p tell the browser what each part is.'],
  ['🧱','Building a Page','A page has a title, headings, paragraphs and images.']],
  'h1 is a big heading, p is a paragraph, img is a picture, a is a link.', [
  match('Match each HTML tag with its function', [['<h1>','Big heading'],['<p>','Paragraph of text'],['<img>','Shows a picture'],['<a>','Makes a link'],['<title>','Name in the browser tab']]),
  drop('Drag elements into the right webpage positions', ['Top – Header','Middle – Content','Bottom – Footer'], [['🏷️ Website title',0],['🧭 Menu links',0],['📝 Story paragraph',1],['🖼️ Photo',1],['© Copyright note',2],['📧 Contact link',2]]),
  seq('Build a simple webpage in order', ['Write <html> to start the page','Add <head> with a <title>','Open <body>','Add <h1> and <p>','Close </body> and </html>'])]),

'sound-and-media': L([
  ['🎵','Audio Files','MP3 and WAV files store sound.'],
  ['🎬','Video Files','MP4 and AVI files store moving pictures with sound.'],
  ['⏯️','Controls','Play, pause, stop and volume buttons control media.']],
  'MP3 = audio, MP4 = video, JPG = picture.', [
  match('Match each file icon with its format', [['🎵 song.mp3','Audio format'],['🎬 movie.mp4','Video format'],['🖼️ photo.jpg','Image format'],['🔊 voice.wav','Uncompressed audio']]),
  match('Drag media controls to the right buttons', [['▶️','Play'],['⏸️','Pause'],['⏹️','Stop'],['🔉','Volume down'],['⏩','Fast forward']]),
  quiz('Multimedia quiz', [['Which one is a video file?',['clip.mp4','tune.mp3','pic.png','note.txt'],0],['Multimedia means mixing…',['Text, sound, pictures and video','Only numbers','Only paper','Only food'],0]])]),

'internet-guide-lab': L([
  ['🌐','A Website','A website is a collection of pages stored on a server.'],
  ['🖥️','Server','A server stores websites and sends them when asked.'],
  ['📡','Router','A router sends data between your devices and the internet.']],
  'You ask (browser) → router → server → page comes back.', [
  match('Match each picture with its role', [['🧭 Browser','Lets you view websites'],['🖥️ Server','Stores websites and sends pages'],['📡 Router','Directs data between networks'],['📄 Website','Pages you read and click']]),
  seq('Arrange the steps to open a website', ['Type the web address in the browser','The router sends the request out','The server finds the website','The server sends the page back','The browser shows the page'])]),

'ai-friends': L([
  ['🤖','AI Helpers','AI helpers can chat, translate, draw, recommend and more.'],
  ['🧰','Right Tool','Choose the AI tool that fits the job.'],
  ['🔒','Use Wisely','Never share private details like passwords with AI tools.']],
  'Think: what is the job – talking, drawing, translating or navigating?', [
  match('Match each AI assistant with its capability', [['🗣️ Voice assistant','Answers spoken questions'],['🌍 Translator','Changes words into another language'],['🎨 Image generator','Creates pictures from words'],['🗺️ Map guide','Finds the best route']]),
  drop('Select the suitable AI tool for each everyday task', ['Homework help','Travel','Creative play'], [['💬 Chat assistant',0],['📖 Reading helper',0],['🧭 Route planner',1],['🌍 Language translator',1],['🎨 AI art maker',2],['🎶 AI music maker',2]])]),

'barcode-blunder-fix': L([
  ['🏷️','Barcodes','A barcode is a pattern of lines that stores a number.'],
  ['🔦','Scanner','A scanner reads the lines with a light and finds the product.'],
  ['🛒','Uses','Shops, libraries and parcels use barcodes.']],
  'A good barcode needs quiet zones, bars and numbers in order.', [
  seq('Drag barcode parts into the correct sequence', ['Quiet zone (blank edge)','Start guard bars','Number bars','End guard bars','Quiet zone (blank edge)']),
  drop('Identify scanning errors', ['✅ Scans fine','❌ Will not scan'], [['Clean, flat barcode',0],['Bright, clear light',0],['Torn barcode',1],['Smudged lines',1],['Barcode upside down in shadow',1]]),
  match('Match barcode pictures with their uses', [['🛒 Supermarket','Prices products at checkout'],['📚 Library','Tracks borrowed books'],['📦 Parcel','Tracks deliveries']])]),

'adventure-apps': L([
  ['📲','Apps','An app is a program made for one job on a phone or tablet.'],
  ['🗺️','Everyday Apps','Maps, cameras, music players and games are all apps.'],
  ['🔒','Permissions','Apps ask for permission to use your camera or location.']],
  'Look at the icon: what job does the app do?', [
  match('Match each app icon with its purpose', [['📷 Camera','Takes photos and videos'],['🗺️ Maps','Shows directions'],['🎵 Music','Plays songs'],['📧 Mail','Sends messages'],['🎮 Games','Plays for fun']]),
  drop('Sort app features into categories', ['🎮 Fun','📚 Learning','🛠️ Tools'], [['Score and levels',0],['Puzzles',0],['Quiz cards',1],['Reading books',1],['Calculator',2],['Torch',2]]),
  quiz('App usage quiz', [['Who should you ask before downloading a new app?',['A trusted adult','A stranger','Nobody','A robot'],0],['What does a Maps app help with?',['Finding places','Baking','Painting','Swimming'],0]])]),

/* ───────── Labs 13–24 ───────── */
'ai-art-studio': L([
  ['🖼️','AI Art','AI art tools turn written descriptions into new pictures.'],
  ['✍️','Prompts','A prompt is the sentence you give the AI, like "a blue dragon reading a book".'],
  ['⚖️','Be Honest','Say when a picture was made with AI.']],
  'Clear prompts with details give better pictures.', [
  drop('Drag AI-art tools into the correct workspace area', ['✍️ Prompt box','🎛️ Style panel','🖼️ Result gallery'], [['Type a sentence',0],['Add details',0],['Cartoon style',1],['Colour palette',1],['Generated picture',2],['Save / share button',2]]),
  match('Match prompts with generated images', [['"A red rocket on the moon"','🚀🌕 Rocket on the moon'],['"A cat wearing a hat"','🐱🎩 Cat with a hat'],['"A big sunny beach"','🏖️☀️ Sunny beach']]),
  quiz('AI art quiz', [['What is a prompt?',['Words that tell AI what to make','A kind of paint','A broken pixel','A printer'],0],['Should you say if a picture was made by AI?',['Yes','No','Never','Only on Mondays'],0]])]),

'safe-gadget-habits': L([
  ['🛡️','Safe Use','Use gadgets gently and take breaks.'],
  ['👀','Eyes and Posture','Keep the screen at eye level and sit up straight.'],
  ['🔋','Charging','Charge with the proper charger and unplug when full.']],
  'Healthy habits keep both you and your gadget safe.', [
  drop('Drag safe-use actions onto the right device', ['📱 Phone','💻 Laptop','🎧 Headphones'], [['Use a protective case',0],['Do not use while walking',0],['Sit with your back straight',1],['Keep it on a flat table',1],['Keep volume low',2],['Clean gently',2]]),
  drop('Spot the habit: safe or unsafe?', ['✅ Safe habit','⚠️ Unsafe habit'], [['Taking screen breaks',0],['Using the right charger',0],['Charging under a pillow',1],['Eating over a keyboard',1],['Texting while crossing the road',1],['Asking before installing apps',0]])]),

'language-families-lab': L([
  ['💬','Programming Languages','Programmers write instructions in languages the computer can follow.'],
  ['🌐','Families','Some languages are for the web, some for apps, some for data.'],
  ['🐍','Famous Ones','Python, Java, C, JavaScript, HTML and SQL are popular.']],
  'JavaScript and HTML build web pages; Java builds apps; SQL and R handle data.', [
  match('Match language logos with their names and uses', [['🐍 Python','Easy to read, used in AI and data'],['☕ Java','Builds large apps and Android apps'],['🌐 JavaScript','Makes web pages interactive'],['🗄️ SQL','Asks questions of databases'],['🅲 C','Fast language for system software']]),
  drop('Sort language cards into categories', ['🌐 Web','📱 Application','📊 Data processing'], [['HTML',0],['JavaScript',0],['Java',1],['Swift',1],['SQL',2],['R',2]])]),

'dennis-ritchie': L([
  ['👨‍💻','Who was he?','Dennis Ritchie (1941–2011) was an American computer scientist.'],
  ['🅲','The C Language','He created C in the early 1970s at Bell Labs.'],
  ['🐧','Unix','He helped Ken Thompson build the Unix operating system.']],
  'Ritchie = C language + Unix.', [
  match('Match Dennis Ritchie with his work', [['🅲 C language','Created by Dennis Ritchie'],['🐧 Unix','Operating system he co-created'],['🏢 Bell Labs','Where he worked'],['📘 The C book','Wrote it with Brian Kernighan']]),
  seq('Arrange his contributions in time order', ['Born in 1941','Joins Bell Labs','Helps create Unix','Creates the C language','Receives the Turing Award (1983)']),
  quiz('History quiz', [['Which language did Dennis Ritchie create?',['C','Python','HTML','Scratch'],0],['He worked at…',['Bell Labs','A bakery','A zoo','A bank'],0]])]),

'internet-introduction': L([
  ['🌐','The Internet','The internet is a huge network of connected computers all over the world.'],
  ['🔌','Modem','A modem connects your home to the internet provider.'],
  ['💻','Browser','A browser is the program that opens websites.']],
  'Browser shows pages, modem connects home, network joins computers.', [
  match('Match each picture with its name', [['🌐 Globe with lines','The Internet'],['📶 Box with blinking lights','Modem'],['🧭 Window to websites','Browser'],['🕸️ Linked computers','Network']]),
  match('Drag icons to their descriptions', [['🧭 Browser','Used to open and view websites'],['📶 Modem','Connects your home to the internet'],['📄 Website','A group of web pages'],['🕸️ Network','Computers connected to share data']])]),

'binary-place-values': L([
  ['01','Binary','Computers use only 0 and 1 to store everything.'],
  ['📊','Place Values','From right to left the places are 1, 2, 4, 8.'],
  ['➕','Converting','Add the place values that have a 1.']],
  'Binary 1010 = 8 + 2 = 10.', [
  { t: 'binary', title: 'Drag 0s and 1s into the place-value slots', nums: [5, 9, 12] },
  quiz('Convert binary to decimal', [['What is 0011 in decimal?',['3','4','1','11'],0],['What is 0110 in decimal?',['5','6','7','4'],1],['What is 1001 in decimal?',['9','8','10','1'],0],['Which place value is the second from the right?',['2','4','8','1'],0]])]),

'antikythera-mechanism': L([
  ['⚙️','Ancient Computer','The Antikythera Mechanism is a 2,000-year-old Greek device found in a shipwreck.'],
  ['🌙','What it Did','It predicted the Sun, Moon and eclipses using gears.'],
  ['🔧','Gears','Bronze gears turned together like a clock.']],
  'Gears connect from the handle to the dials.', [
  drop('Drag gear images into matching positions', ['Handle side','Middle gear train','Front dials'], [['🔧 Hand crank',0],['⚙️ Drive gear',0],['⚙️ Large gear',1],['⚙️ Small gear',1],['🌙 Moon dial',2],['☀️ Sun dial',2]]),
  quiz('Early computing devices', [['The Antikythera Mechanism was found in…',['A shipwreck','A castle','A school','A desert tent'],0],['What did it predict?',['Eclipses and star positions','Football scores','Prices','Passwords'],0],['Which early tool also helps to count?',['Abacus','Spoon','Pillow','Soap'],0]])]),

'weather-tracking-lab': L([
  ['🌦️','Weather Data','Sensors collect weather data every minute.'],
  ['🌡️','Measurements','Thermometer: heat. Hygrometer: humidity. Anemometer: wind.'],
  ['📺','Displays','Computers show the data on charts and dials.']],
  'Thermometer = temperature, hygrometer = humidity, anemometer = wind.', [
  match('Match each sensor with its measurement', [['🌡️ Thermometer','Temperature'],['💧 Hygrometer','Humidity'],['🌬️ Anemometer','Wind speed'],['☔ Rain gauge','Rainfall'],['⏲️ Barometer','Air pressure']]),
  drop('Drag data into the correct displays', ['🌡️ Temperature dial','💧 Humidity meter','🌬️ Wind display'], [['32 °C',0],['18 °C',0],['70 %',1],['45 %',1],['12 km/h',2],['30 km/h',2]])]),

'digital-watch-delay': L([
  ['⌚','Digital Watch','A digital watch counts tiny vibrations to keep time.'],
  ['💎','Crystal','A quartz crystal vibrates exactly 32,768 times a second.'],
  ['🔋','Battery','The battery powers the chip and the display.']],
  'Battery → crystal → counter → display.', [
  match('Match each clock component with its function', [['🔋 Battery','Provides power'],['💎 Quartz crystal','Makes steady vibrations'],['🧠 Counter chip','Counts the vibrations'],['🔢 Display','Shows the time']]),
  seq('Arrange the steps of digital timekeeping', ['Battery powers the watch','Crystal vibrates steadily','Chip counts the vibrations','Chip turns counts into seconds and minutes','Display shows the time']),
  quiz('Timing quiz', [['60 seconds make…',['1 minute','1 hour','1 day','1 week'],0],['If a watch is 5 minutes slow at 3:00, the real time is…',['3:05','2:55','3:10','2:50'],0],['What keeps the beat inside the watch?',['A crystal','A spoon','A fan','A string'],0]])]),

'lightbot-debug-lab': L([
  ['🧩','Instructions','A program is a list of instructions the robot follows exactly.'],
  ['🐞','Debugging','A bug is a mistake in the instructions. Debugging means finding and fixing it.'],
  ['➡️','Order Matters','Changing the order changes where the robot ends up.']],
  'Move step by step: ⬆️ up, ⬇️ down, ⬅️ left, ➡️ right.', [
  { t: 'robot', title: 'Guide the robot to the ⭐ target', levels: [
    { w: 5, h: 3, start: [0, 0], goal: [3, 0], walls: [], slots: 3, note: 'Reach the star with 3 instructions.' },
    { w: 5, h: 4, start: [0, 0], goal: [2, 2], walls: [[1, 0], [1, 1]], slots: 4, note: 'Walls block the way! Plan around them.' },
    { w: 5, h: 4, start: [0, 0], goal: [3, 1], walls: [], slots: 4, pre: ['R', 'R', 'L', 'D'], note: 'DEBUG: one instruction is wrong. Replace it!' }] }]),

'robot-helpers': L([
  ['🦾','Robots','Robots are machines that sense, think and act.'],
  ['👁️','Sensors','Sensors let the robot see, hear and touch.'],
  ['🧠','Controller','The controller is the robot brain.']],
  'Sensors sense, controller thinks, wheels and arms act.', [
  match('Match each robot part with its function', [['👁️ Camera sensor','Sees objects'],['🧠 Controller','Makes decisions'],['⚙️ Wheels','Move the robot'],['🦾 Arm','Picks things up'],['🔋 Battery','Gives power']]),
  drop('Drag parts into the correct robot positions', ['Head','Body','Arms','Base'], [['👁️ Camera',0],['👂 Microphone',0],['🧠 Controller',1],['🔋 Battery',1],['🤏 Gripper',2],['💪 Joint motor',2],['⚙️ Wheels',3],['🦶 Foot sensor',3]])]),

'edsger-dijkstra': L([
  ['🧑‍🏫','Who was he?','Edsger Dijkstra (1930–2002) was a Dutch computer scientist.'],
  ['🛣️','Shortest Path','His algorithm finds the shortest path between places on a map.'],
  ['🏆','Turing Award','He won the Turing Award in 1972.']],
  'Dijkstra = shortest path.', [
  seq('Arrange the algorithm steps (shortest path)', ['Give the start place distance 0','Give all other places distance infinity','Visit the closest unvisited place','Update the distances of its neighbours','Repeat until the destination is reached']),
  match('Match Dijkstra with shortest-path ideas', [['🛣️ Shortest path','The goal of his famous algorithm'],['📍 Node','A place on the map'],['➖ Edge','A road between two places'],['📏 Weight','The length or cost of a road']]),
  quiz('Route challenge', [['A→B costs 4, B→D costs 3, A→C costs 2, C→D costs 6. Shortest A to D?',['7 (via B)','8 (via C)','10','6'],0],['What does Dijkstra\'s algorithm find?',['Shortest route','Longest word','Biggest file','Best colour'],0]])]),

/* ───────── Labs 25–36 ───────── */
'story-app-builder': L([
  ['📖','Interactive Story','In an interactive story, buttons let the reader change what happens.'],
  ['🎭','Characters and Events','Characters do things when events happen, like a button press.'],
  ['🧱','Blocks','Blocks of code can be dragged into order.']],
  'Beginning → problem → choice → ending.', [
  seq('Drag story blocks into the correct order', ['Once upon a time, a robot wakes up','The robot finds a locked door','The reader taps the key button','The door opens','The robot makes a new friend']),
  match('Match buttons, characters and events', [['🔘 Tap button','Starts the next scene'],['🤖 Robot character','Moves and talks'],['🚪 Door event','Opens when the key is used'],['🔊 Sound block','Plays a noise']])]),

'drawing-adventures': L([
  ['✏️','Drawing Tools','Pencil, brush, shapes and colours make digital pictures.'],
  ['🔷','Shapes','Circles, squares and triangles build many drawings.'],
  ['🎨','Colours','Red, yellow and blue mix to make new colours.']],
  'Build the picture from big shapes first.', [
  match('Match each drawing tool with its function', [['✏️ Pencil','Draws thin lines'],['🖌️ Brush','Paints wide strokes'],['🔷 Shape tool','Adds squares and circles'],['🎨 Colour picker','Chooses a colour']]),
  drop('Drag shapes and colours onto the canvas', ['☁️ Sky','🏠 House','🌱 Ground'], [['🔵 Blue',0],['☀️ Yellow circle',0],['🔺 Red triangle roof',1],['🟧 Orange square wall',1],['🟢 Green',2],['🌼 Flower',2]]),
  quiz('Picture challenge', [['Which shape makes a roof?',['Triangle','Circle','Star','Heart'],0],['Mixing blue and yellow gives…',['Green','Red','Black','Pink'],0]])]),

'picture-data-lab': L([
  ['🟦','Pixels','A picture is made of tiny coloured squares called pixels.'],
  ['🎨','Colours as Numbers','Each pixel colour is stored as numbers.'],
  ['🗂️','Formats','JPG, PNG and GIF are image file formats.']],
  'More pixels = sharper picture.', [
  match('Match each image word with what it means', [['🟦 Pixel','Tiny square of colour'],['🎨 RGB','Red, green and blue mixed'],['🖼️ PNG','Image format with clear backgrounds'],['🎞️ GIF','Image format that can move']]),
  { t: 'pixels', title: 'Drag colour blocks to recreate the image (a heart!)', grid: ['.R.R.', 'RRRRR', 'RRRRR', '.RRR.', '..R..'], colors: { R: '#e74c3c', B: '#3498db', G: '#2ecc71', Y: '#f1c40f' } }]),

'digital-assistant-watch': L([
  ['🔔','Notifications','A smartwatch buzzes to show messages and alerts.'],
  ['❤️','Fitness','Sensors count steps and measure heart rate.'],
  ['🕒','Time','It shows time, alarms and timers.']],
  'Bell = notification, heart = fitness, clock = time.', [
  match('Match smartwatch icons with their functions', [['🔔 Bell','Shows a notification'],['❤️ Heart','Heart-rate tracker'],['👟 Shoe','Counts steps'],['⏰ Clock','Alarm and time'],['📍 Pin','Shows location']]),
  drop('Drag icons onto the correct watch buttons', ['🔔 Notifications button','🏃 Fitness button','🕒 Time button'], [['✉️ Message',0],['📞 Call alert',0],['❤️ Heart rate',1],['👟 Step counter',1],['⏰ Alarm',2],['⏱️ Stopwatch',2]])]),

'algorithm-challenges': L([
  ['🧮','Algorithm','An algorithm is a list of steps to solve a problem.'],
  ['⚡','Efficient','A good algorithm solves the problem in fewer steps.'],
  ['🧩','Logic','Logic puzzles train careful, step-by-step thinking.']],
  'Every step must be in a sensible order.', [
  seq('Drag the steps for making a sandwich', ['Take two slices of bread','Spread butter','Add a filling','Put the slices together','Cut and serve']),
  quiz('Logic puzzles & efficiency', [['Which sequence finds the biggest of 3 numbers fastest?',['Compare two, then compare winner with third','Sort all possible orders','Count to 1000','Guess randomly'],0],['What comes next: 2, 4, 6, 8, ?',['10','9','12','7'],0],['To search a sorted list quickly you can…',['Check the middle first','Check every item','Close your eyes','Start again'],0]])]),

'if-then-story-lab': L([
  ['🔀','Conditions','IF checks something. THEN says what to do when it is true.'],
  ['🔁','Else','ELSE tells what to do when the condition is false.'],
  ['📖','Choices','Stories can change when the reader chooses.']],
  'IF it rains THEN take an umbrella.', [
  match('Match each condition with its outcome', [['IF it is raining','THEN take an umbrella'],['IF the door is locked','THEN use the key'],['IF the light is red','THEN stop'],['IF you are hungry','THEN eat a snack']]),
  drop('Drag IF and THEN blocks into position', ['IF part (condition)','THEN part (action)'], [['The dragon is asleep',0],['The path is blocked',0],['Walk past quietly',1],['Climb over the rock',1]]),
  quiz('Story responds to choices', [['IF the bridge is broken THEN…',['Find another way','Jump in lava','Stay forever','Delete the story'],0],['ELSE runs when the condition is…',['False','True','Blue','Loud'],0]])]),

'slide-rule-sandbox': L([
  ['📏','Slide Rule','A slide rule multiplies and divides by sliding number scales.'],
  ['📐','Log Scales','Its scales are spaced by logarithms, so adding lengths multiplies numbers.'],
  ['🧑‍🔬','Used for Rockets','Engineers used slide rules before calculators.']],
  'Line up 1 on scale C with the first number, then read the answer.', [
  drop('Drag number scales to the matching positions', ['Fixed scale (D)','Sliding scale (C)','Cursor (hairline)'], [['Base number 2',0],['Answer is read here',0],['Slide 1 over the base',1],['Multiplier 3 is here',1],['Thin red line',2],['Helps read exact numbers',2]]),
  quiz('Multiplication & division challenges', [['Using a slide rule: 2 × 3 = ?',['6','5','8','23'],0],['Using a slide rule: 8 ÷ 2 = ?',['4','6','10','16'],0],['Slide rules were replaced by…',['Calculators','Spoons','Maps','Books'],0]])]),

'digital-kindness-lab': L([
  ['💖','Be Kind Online','Treat people online the way you would face to face.'],
  ['🛑','Stop Bullying','Do not share hurtful messages. Tell a trusted adult.'],
  ['🔒','Stay Safe','Never share passwords or addresses.']],
  'Kind, respectful and safe – that is a good digital citizen.', [
  match('Match online situations with the best response', [['Someone sends a mean message','Do not reply – tell a trusted adult'],['A friend shares a funny photo','Ask before you share it'],['A stranger asks for your address','Never share – tell an adult'],['A classmate is left out of a group chat','Invite them kindly']]),
  drop('Drag actions into the right scenario box', ['😊 Kind and safe','🚫 Not kind or unsafe'], [['Say thank you',0],['Give a friendly comment',0],['Share a password',1],['Make fun of a post',1],['Report bullying',0],['Post someone\'s photo without asking',1]])]),

'ken-thompson': L([
  ['🐧','Who was he?','Ken Thompson is an American computer scientist born in 1943.'],
  ['🖥️','Unix','He created the first Unix at Bell Labs in 1969 with Dennis Ritchie.'],
  ['🅱️','Other Work','He also made the B language and helped create Go.']],
  'Thompson = Unix, B language and Go.', [
  match('Match Ken Thompson with his contributions', [['🐧 Unix','Operating system he created'],['🅱️ B language','Language before C'],['🐹 Go','Language he helped design at Google'],['🏢 Bell Labs','Where he worked']]),
  drop('Arrange operating-system components', ['🧠 Core','📁 Storage','🧑‍💻 User'], [['Kernel',0],['Process scheduler',0],['File system',1],['Disk driver',1],['Shell',2],['Command line',2]]),
  quiz('Knowledge quiz', [['Which OS did Ken Thompson help create?',['Unix','Candy OS','Paint OS','Toy OS'],0],['Which award did Thompson and Ritchie share in 1983?',['Turing Award','Spelling Bee','Olympic gold','Oscar'],0]])]),

'robot-arm-slip': L([
  ['🦿','Robot Arm','A robot arm moves in steps: rotate, reach, grip, lift.'],
  ['🎯','Accuracy','One wrong movement can make the arm miss or drop things.'],
  ['🐞','Fixing Errors','Check each step and replace the wrong one.']],
  'Reach → grip → lift → move → release.', [
  seq('Drag robot-arm movements into the correct sequence to pick up the ball', ['Rotate the base toward the ball','Lower the arm','Close the gripper','Lift the arm','Move to the box and open the gripper']),
  drop('Identify the incorrect movements', ['✅ Correct move','❌ Wrong move'], [['Lower arm before gripping',0],['Close gripper on the ball',0],['Open gripper while lifting',1],['Spin wildly with ball',1],['Lift after gripping',0]]),
  quiz('Guide the arm', [['What should the gripper do to hold an object?',['Close','Open','Spin','Turn off'],0],['If the arm misses the object, you should…',['Debug the steps','Ignore it','Unplug the room','Paint the arm'],0]])]),

'computing-project-studio': L([
  ['📐','Project Stages','Every computing project has plan, design, code and test.'],
  ['📝','Plan','Decide what you want to build.'],
  ['🧪','Test','Test to find bugs before sharing.']],
  'Plan → Design → Code → Test.', [
  match('Match each project stage with its activity', [['📝 Planning','Decide goals and ideas'],['🎨 Design','Sketch screens and flow'],['⌨️ Coding','Write the program'],['🧪 Testing','Find and fix bugs']]),
  drop('Drag cards into the correct workflow stage', ['1 · Plan','2 · Design','3 · Code','4 · Test'], [['List what the app should do',0],['Draw the menu screen',1],['Choose colours and buttons',1],['Write the score function',2],['Run the app and look for errors',3],['Ask a friend to try it',3]])]),

'music-creation-lab': L([
  ['🎼','Digital Music','Computers can record, edit and compose music.'],
  ['⏱️','Timeline','Sounds are placed on a timeline, one after another.'],
  ['🥁','Rhythm','Rhythm is a steady pattern of beats.']],
  'Notes on a timeline play from left to right.', [
  seq('Drag notes and sound blocks into the timeline', ['🥁 Drum beat','🎹 Piano chord','🎸 Guitar riff','🎤 Voice line','🎺 Finale']),
  match('Match audio tools with their functions', [['🎤 Microphone','Records sound'],['🎚️ Mixer','Balances volumes'],['🎹 Keyboard','Plays notes'],['🎧 Headphones','Lets you listen privately']]),
  quiz('Rhythm challenge', [['Beat pattern: clap, clap, stomp, clap, clap, ? ',['stomp','jump','sleep','spin'],0],['How many beats in "1-2-3-4"?',['4','2','3','8'],0]])]),

/* ───────── Labs 37–48 ───────── */
'john-von-neumann': L([
  ['🏛️','Who was he?','John von Neumann (1903–1957) was a Hungarian-American mathematician.'],
  ['🧱','Architecture','His design stores programs and data in the same memory.'],
  ['🔄','Fetch & Execute','The CPU fetches an instruction, then runs it.']],
  'Input → CPU + Memory → Output.', [
  match('Match each computer part with its function', [['🧠 CPU','Processes instructions'],['💾 Memory','Stores programs and data'],['⌨️ Input','Sends data into the computer'],['🖥️ Output','Shows results']]),
  drop('Drag components into the architecture diagram', ['⬅️ Input side','⚙️ Processing core','➡️ Output side'], [['Keyboard',0],['Mouse',0],['CPU',1],['Memory',1],['Monitor',2],['Printer',2]])]),

'circuit-city-lab': L([
  ['🔌','Circuit','A circuit is a closed loop that lets electricity flow.'],
  ['🔋','Parts','Battery gives power, wire carries it, switch controls it, bulb lights.'],
  ['💡','Open vs Closed','The bulb lights only when the circuit is closed.']],
  'Electricity needs a complete loop.', [
  seq('Connect the parts to complete a working circuit', ['🔋 Battery','➖ Wire','🔘 Switch (ON)','➖ Wire','💡 Bulb']),
  match('Match circuit components with their jobs', [['🔋 Battery','Gives electrical energy'],['➖ Wire','Carries electricity'],['🔘 Switch','Opens or closes the loop'],['💡 Bulb','Turns electricity into light']]),
  quiz('Will the bulb light?', [['Battery + wires + bulb in a loop, switch ON.',['Yes','No','Only at night','Only if it rains'],0],['Switch OFF in the loop.',['No – circuit is open','Yes – always','Maybe','Louder'],0]])]),

'cyber-shield-challenge': L([
  ['🔐','Cyber Threats','Viruses, phishing and hackers try to harm systems.'],
  ['🛡️','Protection','Passwords, firewalls and updates keep systems safe.'],
  ['🎣','Phishing','Phishing tricks you into giving private info.']],
  'Strong password + firewall + updates + think before you click.', [
  match('Match each threat with a protection', [['🦠 Virus','Antivirus software'],['🎣 Phishing email','Do not click – report it'],['🔑 Weak password','Use a long, strong password'],['🌐 Unknown network traffic','Firewall']]),
  drop('Drag security tools to protect the system', ['🔑 Account','💻 Computer','🌐 Network'], [['Strong password',0],['Two-step login',0],['Antivirus',1],['Software updates',1],['Firewall',2],['Safe Wi-Fi',2]])]),

'machine-learning-garden': L([
  ['🌱','Machine Learning','A computer learns by studying many labelled examples.'],
  ['🏷️','Labels','A label tells what the example is.'],
  ['🔮','Predictions','After training, the computer predicts labels for new examples.']],
  'More good training data → better predictions.', [
  match('Match ML words with their meaning', [['📚 Training data','Examples the computer learns from'],['🏷️ Label','The correct answer for an example'],['🔮 Prediction','The computer guess for a new example'],['🧪 Classifier','The model that sorts things into groups']]),
  drop('Drag data samples into categories to train the classifier', ['🍎 Fruit','🥕 Vegetable'], [['Apple',0],['Banana',0],['Grapes',0],['Carrot',1],['Broccoli',1],['Spinach',1]]),
  quiz('Garden quiz', [['The classifier sees round, red, sweet. It predicts…',['Apple','Carrot','Rock','Cloud'],0],['What happens if training data is wrong?',['Predictions get worse','Nothing','Faster internet','More colours'],0]])]),

'robotics-workshop': L([
  ['🔧','Mechanical Parts','Gears, wheels and motors make robots move.'],
  ['🔌','Electronic Parts','Sensors, boards and batteries give robots senses and power.'],
  ['🛠️','Assembly','Build the frame first, then add electronics and test.']],
  'Mechanical = moves, electronic = senses and thinks.', [
  match('Match parts with their uses', [['⚙️ Gear','Transfers motion'],['🔩 Motor','Spins wheels and joints'],['📡 Sensor','Detects the world'],['🧠 Circuit board','Controls the robot']]),
  drop('Drag components into the robot-building workspace', ['🧱 Frame','🔌 Electronics','🧪 Final test'], [['Metal chassis',0],['Wheels',0],['Battery pack',1],['Sensor',1],['Run line-follow test',2],['Check for loose wires',2]])]),

'sensor-safari': L([
  ['📡','Sensors','A sensor detects something and turns it into data.'],
  ['🔦','Types','Temperature, motion, light and distance sensors.'],
  ['🌍','Everywhere','Sensors are in phones, doors, cars and farms.']],
  'Match each sensor to what it detects.', [
  match('Match sensor images with what they detect', [['🌡️ Temperature sensor','Hot or cold'],['🏃 Motion sensor','Movement'],['💡 Light sensor','Brightness'],['📏 Distance sensor','How far something is']]),
  drop('Drag sensors to the right objects', ['🚪 Automatic door','🌞 Street light','🚗 Parking car'], [['Motion sensor',0],['Pressure mat',0],['Light sensor',1],['Timer',1],['Distance sensor',2],['Rear camera',2]])]),

'sorting-speedway': L([
  ['🏁','Sorting','Sorting puts items in order, like smallest to biggest.'],
  ['🫧','Methods','Bubble sort swaps neighbours; selection sort picks the smallest each time.'],
  ['⚡','Speed','Better methods sort big lists faster.']],
  'Ascending = small to big. Descending = big to small.', [{ t: 'sort', title: 'Sort the number cards, then watch the racers move' }]),

'search-sprint': L([
  ['🔎','Searching','Searching finds one item in a list.'],
  ['🚶','Linear Search','Checks items one by one from the start.'],
  ['✂️','Binary Search','On a sorted list, check the middle and cut the list in half.']],
  'Always look at the middle card of the remaining cards.', [
  match('Match search methods with their descriptions', [['🚶 Linear search','Checks every item one by one'],['✂️ Binary search','Halves a sorted list each time'],['📚 Sorted list','Needed for binary search'],['🎯 Target','The value you are looking for']]),
  { t: 'search', title: 'Drag the 🔍 magnifier to the middle card to find the target', list: [3, 8, 12, 17, 21, 26, 31, 38, 45], target: 31 }]),

'recursion-mountain': L([
  ['⛰️','Recursion','Recursion is when a function calls itself to solve a smaller problem.'],
  ['🛑','Base Case','The base case tells the function when to stop.'],
  ['🔁','Recursive Call','The function calls itself with a smaller number.']],
  'Every recursion needs a base case, or it never stops!', [
  seq('Arrange the recursive function steps', ['Start: countdown(n)','If n is 0, stop (base case)','Otherwise print n','Call countdown(n − 1)','Repeat until the base case']),
  match('Match base cases and recursive calls', [['n == 0','Base case (stop here)'],['countdown(n − 1)','Recursive call'],['Smaller problem each time','Why recursion works'],['No base case','Never stops']]),
  quiz('Climb the mountain – every correct answer moves you up!', [['What does a base case do?',['Stops the recursion','Starts it','Prints colours','Deletes n'],0],['Factorial of 3 = 3 × factorial(?)',['2','3','1','0'],0],['What is factorial(3)?',['6','3','9','1'],0],['What happens without a base case?',['It never stops','It finishes faster','It sings','Nothing'],0]], { climb: true })]),

'stack-tower': L([
  ['🗼','Stack','A stack is a pile where the last block in is the first block out (LIFO).'],
  ['⬆️','PUSH','PUSH puts a block on top of the stack.'],
  ['⬇️','POP','POP removes the top block.']],
  'Only the top block can be removed.', [{ t: 'stack', title: 'Follow the instructions to build and remove blocks on the tower', ops: ['PUSH 🟥', 'PUSH 🟦', 'PUSH 🟩', 'POP', 'PUSH 🟨', 'POP', 'POP'], blocks: ['🟥', '🟦', '🟩', '🟨'] },
  quiz('Stack quiz', [['What does LIFO mean?',['Last In, First Out','Last In, Fast Out','Long In, First Out','Left In, First Out'],0],['After PUSH A, PUSH B, POP, which block is on top?',['A','B','C','None'],0]])]),

'capstone-creator': L([
  ['🎓','Capstone','A capstone project brings together everything you have learned.'],
  ['📋','Requirements','Requirements say what the system must do.'],
  ['🧪','Testing','Test that the finished system matches the requirements.']],
  'Requirements → Design → Implementation → Testing.', [
  match('Match each system stage with its activity', [['📋 Requirements','List what users need'],['🎨 Design','Plan screens and data'],['⌨️ Implementation','Write the code'],['🧪 Testing','Check everything works']]),
  drop('Drag project components into a complete system plan', ['📋 Requirements','🎨 Design','⌨️ Implementation','🧪 Testing'], [['User wants a quiz app',0],['Must work on phones',0],['Screen sketches',1],['Database of questions',1],['Write the quiz logic',2],['Build the score screen',2],['Try with five users',3],['Fix bugs found',3]])]),

'final-boss': L([
  ['🏆','Final Challenge','Show you can use everything from all 48 labs.'],
  ['💪','Mixed Skills','Programming, algorithms, networks, AI, security and hardware.'],
  ['🌟','Keep Going','Every expert started as a beginner. Keep creating!']],
  'Use pictures, drag-and-drop and logic together.', [
  quiz('Round 1 · Programming & algorithms', [['What is a variable?',['A named box that stores a value','A broken key','A type of cable','A game'],0],['What does IF … THEN do?',['Makes a decision','Prints a picture','Turns off power','Deletes files'],0],['Which sort method swaps neighbours?',['Bubble sort','Rainbow sort','Moon sort','Drum sort'],0]]),
  match('Round 2 · Image matching: networks and hardware', [['📡 Router','Directs network traffic'],['🧭 Browser','Opens websites'],['🧠 CPU','Processes instructions'],['💾 Memory','Stores programs and data']]),
  drop('Round 3 · Drag-and-drop: AI & cybersecurity', ['🤖 AI','🔐 Cybersecurity'], [['Learns from data',0],['Predicts labels',0],['Strong password',1],['Firewall',1],['Phishing awareness',1],['Image recognition',0]]),
  seq('Round 4 · Logic: open a website', ['Type the address','Router sends the request','Server finds the page','Page returns to the browser','Browser shows the page']),
  quiz('Round 5 · Boss quiz', [['Binary 0101 equals…',['5','4','3','10'],0],['A stack removes which block first?',['The top one','The bottom one','The middle one','A random one'],0],['Who created the C language?',['Dennis Ritchie','Edsger Dijkstra','John von Neumann','Ken Thompson'],0],['A sensor does what?',['Detects the world','Cooks','Sings','Folds paper'],0]])])
};
