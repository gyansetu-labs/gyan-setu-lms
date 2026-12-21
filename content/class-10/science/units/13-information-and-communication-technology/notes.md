## Learning outcomes

After this unit you can:

- compare analog and digital signals with examples
- convert between bits, nibbles, bytes and larger units, and find the number of codes made by n bits
- describe the parts of a digital communication system in order
- compare baseband and broadband transmission
- describe wired and wireless transmission media and choose a suitable one for a task
- explain the positive and negative effects of ICT, including cybercrime
- explain netizen, netiquette, digital footprint, online reputation and digital wellbeing
- record, cut, join and edit a simple audio or video file

## Information and communication technology

**Information and communication technology (ICT)** is the use of computers, phones, networks and the internet to create, store, process and share information. A message sent on a phone, an online class, a mobile banking payment and a TV broadcast are all examples of ICT at work.

Information is carried from one place to another as a **signal**, which is a changing quantity, such as a voltage, a radio wave or a pulse of light, that carries information.

## Analog and digital signals

### Analog signal

An **analog signal** is a signal that changes continuously and can take any value within a range. The voltage from a microphone rises and falls smoothly in step with the sound wave. The human voice, the old landline telephone signal, and AM and FM radio are analog.

### Digital signal

A **digital signal** is a signal that can take only a fixed number of values, usually two. These two values stand for 0 and 1. Computers, mobile phones, digital TV and data on the internet use digital signals.

An analog signal can be changed into a digital one by measuring its value many times each second and writing each value as a binary number. This is done by an **analog-to-digital converter (ADC)**.

![A graph with a smooth grey wave and a red line made of flat steps that follows the wave](https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Digital.signal.svg/1280px-Digital.signal.svg.png "The smooth grey curve is an analog signal. The red stepped line is a digital version of it, which can take only certain fixed levels. Credit: Rbj, public domain, Wikimedia Commons")

**Diagram to draw:** Two graphs of signal (y-axis) against time (x-axis). Draw a smooth wave for the analog signal and a square wave that jumps between two levels, marked 0 and 1, for the digital signal.

| Analog signal | Digital signal |
|---|---|
| Changes continuously and can take any value | Takes only fixed values, usually 0 and 1 |
| Drawn as a smooth wave | Drawn as a square wave of steps |
| Easily affected by noise, which is hard to remove | Less affected by noise, since a receiver only has to tell 0 from 1 |
| Quality drops each time it is copied | Can be copied many times with no loss of quality |
| Examples: human voice, FM radio, old landline phone | Examples: computer data, digital TV, mobile phone data |

## Binary system and units of data

### Binary numbers

The **binary system** is a number system with only two digits, 0 and 1. Computers use it because their electronic switches have two states: off (0) and on (1). Each binary digit is called a **bit**, the smallest unit of data.

In binary, each place value is double the one to its right: 1, 2, 4, 8, 16 and so on. For example, binary 1011 = (1 × 8) + (0 × 4) + (1 × 2) + (1 × 1) = 11 in decimal.

### Number of codes from n bits

Each bit has two possible values. So n bits can make 2 × 2 × 2 ... (n times) different patterns:

**Number of combinations = 2ⁿ**

One bit gives 2 patterns, 4 bits give 2⁴ = 16 patterns, and 8 bits give 2⁸ = 256 patterns. That is why one byte can store any one of 256 different characters or values.

### Units of data

| Unit | Equal to |
|---|---|
| 1 nibble | 4 bits |
| 1 byte (B) | 8 bits |
| 1 kilobyte (KB) | 1024 bytes |
| 1 megabyte (MB) | 1024 KB |
| 1 gigabyte (GB) | 1024 MB |
| 1 terabyte (TB) | 1024 GB |

Each larger unit is 1024 (2¹⁰) times the one before it, because 1024 is the power of 2 closest to 1000. Makers of memory cards and hard disks often use 1000 instead, so a "64 GB" card shows a little less space on a phone.

## Digital communication system

A **communication system** is the set of devices that carries a message from a sender to a receiver. In a digital communication system, the message travels as a digital signal.

The message passes through these stages in order:

1. **Information source**: the original message, such as speech, text, a photo or a video.
2. **Input transducer**: a device that changes the message into an electrical signal. A microphone changes sound into an electrical signal; a camera changes light into one.
3. **Encoder**: changes the electrical signal into a digital code of 0s and 1s, and may compress it so it takes less space.
4. **Modulator**: puts the coded signal onto a high-frequency carrier wave so that it can travel a long distance. The transmitter then sends it out.
5. **Channel**: the path between the sender and receiver, such as a cable, an optical fibre or the air. Unwanted signals called **noise** may be added here.
6. **Demodulator**: at the receiver, separates the coded signal from the carrier wave.
7. **Decoder**: changes the digital code back into an electrical signal like the original.
8. **Output transducer**: changes the electrical signal back into a form people can use. A loudspeaker gives sound; a screen gives pictures.

A **transducer** is any device that changes energy from one form to another. A device that does both modulating and demodulating is called a **modem**. The router that connects a home to the internet contains one.

**Diagram to draw:** A row of boxes joined by arrows: information source → input transducer → encoder → modulator/transmitter → channel (with an arrow marked noise) → receiver/demodulator → decoder → output transducer → user.

## Baseband and broadband transmission

**Baseband transmission** sends one signal at a time, and that signal uses the whole capacity (bandwidth) of the cable. The signal is usually digital and is sent as it is, without a carrier wave. The cable connecting computers in a school computer lab (an Ethernet network) uses baseband.

**Broadband transmission** divides the capacity of the medium into many frequency channels, so many signals travel at the same time. Each signal is placed on its own carrier wave. Cable TV sends dozens of channels through one coaxial cable, and a DSL internet line carries phone calls and data on one telephone wire together.

| Baseband transmission | Broadband transmission |
|---|---|
| Carries one signal at a time | Carries many signals at the same time |
| The signal uses the whole bandwidth | The bandwidth is divided into many frequency channels |
| Usually digital signals sent directly | Signals are modulated onto different carrier waves |
| Suited to short distances | Suited to long distances |
| Example: Ethernet cable in a computer lab | Examples: cable TV, DSL internet |

## Transmission media

A **transmission medium** is the path through which a signal travels from sender to receiver. It can be wired (guided) or wireless (unguided).

### Wired media

- **Twisted pair cable**: two insulated copper wires twisted round each other. The twisting reduces noise from nearby wires. It is cheap and used in telephone lines and in computer networks (LAN cables).
- **Coaxial cable**: a central copper core, surrounded by an insulator, a metal mesh shield and an outer plastic jacket. The shield keeps out noise. It carries cable TV and connects dish antennas to set-top boxes.
- **Optical fibre**: a very thin strand of pure glass or plastic that carries data as pulses of light. The light stays inside the fibre by total internal reflection. It carries far more data than copper, over longer distances, and is not affected by electrical noise. Fibre-to-the-home (FTTH) internet and the cables that link countries use optical fibre.

![Cutaway of a cable showing a copper centre core, a white insulator, a brown metal shield and a black plastic jacket, each labelled](https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Coaxial_cable_cutaway.svg/1280px-Coaxial_cable_cutaway.svg.png "A coaxial cable cut open to show its layers. The metallic shield around the insulator keeps outside noise from reaching the centre core. Credit: Tkgd2007, CC BY 3.0, Wikimedia Commons")

![A bunch of thin glass fibres against a dark background, with a bright point of light at the end of each fibre](https://upload.wikimedia.org/wikipedia/commons/4/49/Fibreoptic.jpg "Optical fibres. Light shone into one end comes out at the other end, even though the fibres bend, because it reflects again and again inside each strand. Credit: BigRiz, CC BY-SA 3.0, Wikimedia Commons")

### Wireless media

- **Radio waves**: travel long distances and can pass through walls. FM radio, walkie-talkies and Wi-Fi use them.
- **Microwaves**: higher-frequency waves that travel in straight lines, so the towers that send and receive them must be in each other's line of sight. Mobile phone towers and microwave links on hilltops use them.
- **Satellite communication**: a communication satellite receives signals from a ground station, amplifies them and sends them back to a wide area of the Earth. Many such satellites are in geostationary orbit, about 36,000 km above the equator, where they stay over the same place. Direct-to-home (DTH) TV and communication with remote areas use satellites.

Wireless media are useful in Nepal's hills and mountains, where laying cables is difficult and costly. Wired media, especially optical fibre, give faster and more reliable connections where they can be laid.

## Digital TV, telecommunication and media

**Digital television** sends pictures and sound as compressed digital data. Several channels fit into the band that one analog channel used to need. The picture is clear until the signal becomes very weak, and the viewer can get an electronic programme guide. Digital TV reaches homes by DTH satellite, by cable, and over the internet as IPTV or streaming.

**Telecommunication** is communication over a distance by electrical signals, radio waves or light. In Nepal, Nepal Telecom, which is mostly owned by the government, offers landline, mobile and fibre internet services, and private companies also run mobile and internet services. The Nepal Telecommunications Authority regulates the sector. Mobile networks have moved from 2G voice calls to 4G networks that carry video and fast internet.

**Media** has also become digital. Newspapers run online news portals, FM radio stations broadcast across the country and stream on the internet, and anyone with a phone can publish videos and posts on social media.

## Digital devices in daily life

A **digital device** is a device that processes information in the form of digital signals. Common examples:

- Smartphones, computers and tablets for study, work and communication
- ATMs, QR-code payment and mobile wallets for banking and shopping
- Digital thermometers, blood pressure monitors and X-ray machines in health care
- CCTV cameras for security, and GPS in phones for finding the way
- Smart TVs, digital cameras and smartwatches

Many schools in Nepal now use internet connections, projectors and digital boards in classrooms. Students also use online videos and e-books to study at home.

## Effects of ICT

ICT has changed how people study, work and live. Its effects depend on how it is used.

### Positive effects

- Education: online classes, e-books and videos let students learn from anywhere. Many schools ran online classes when they closed during the COVID-19 pandemic.
- Communication: calls, messages and video calls keep families in touch, including family members working abroad.
- Banking and business: mobile banking and QR payments save time, and online shops reach more customers.
- Health: telemedicine lets doctors advise patients in remote areas.
- Government services: forms, results and information are available online.
- Jobs: new kinds of work such as software development, online freelancing and digital marketing.

### Negative effects

- Health problems: long screen time can cause eye strain, poor posture, headaches and lack of sleep.
- Addiction: some users find it hard to stop using games or social media, which can affect study and family life.
- Misinformation: false news and rumours spread quickly on social media.
- Loss of privacy: personal data and photos can be collected or shared without permission.
- Digital divide: people without devices, internet or skills are left behind.
- E-waste: old phones and computers contain harmful substances if thrown away carelessly.

### Cybercrime

**Cybercrime** is any crime committed using a computer, phone or the internet. Common forms are:

- **Hacking**: getting into someone's computer or account without permission
- **Phishing**: fake messages or websites that trick people into giving passwords, PINs or OTPs
- **Online fraud**: cheating people of money, for example with fake prizes or fake online shops
- **Cyberbullying**: threatening, insulting or shaming someone online
- **Identity theft**: using someone else's personal details to pretend to be them

In Nepal, the Electronic Transactions Act, 2063 BS deals with offences involving computers and the internet. Victims can report cybercrime to the Cyber Bureau of Nepal Police.

## Digital citizenship

**Digital citizenship** is the safe, responsible and respectful use of technology and the internet.

### Netizen and netiquette

A **netizen** is a person who uses the internet and takes part in online communities. **Netiquette** (net etiquette) is the set of rules of polite and responsible behaviour on the internet. Examples of netiquette:

- Be polite; do not post insulting or hurtful comments.
- Do not type whole messages in capital letters, which reads as shouting.
- Check facts before sharing news.
- Respect other people's privacy; do not share their photos or details without permission.
- Give credit when you use someone else's work, and do not copy it as your own.

### Digital footprint and online reputation

A **digital footprint** is the record of everything a person does online. It is **active** when you post, comment or upload something yourself. It is **passive** when websites and apps collect data about you, such as your location or browsing history. A digital footprint is hard to delete: a post can be copied and shared even after you remove it.

**Online reputation** is the impression that others form about a person or organisation from what they find online. Schools and employers sometimes look at a person's online profile, so careless posts can harm a reputation for years.

### Digital wellbeing

**Digital wellbeing** is a healthy balance between the use of digital devices and the rest of life. Ways to keep it:

- Set time limits for games and social media; most phones have built-in tools for this.
- Keep phones away during meals, study and before sleep.
- Follow the 20-20-20 habit: every 20 minutes, look at something about 20 feet (6 m) away for 20 seconds.
- Take regular breaks for physical activity and time with family and friends.

### Precautions for netizens

- Use strong passwords, different for each account, and turn on two-step verification.
- Never share an OTP, PIN or password with anyone, even someone who claims to be from a bank.
- Do not open links or attachments from unknown senders.
- Keep the phone and apps updated, and download apps only from official stores.
- Set social media accounts to private and accept requests only from people you know.
- Report cyberbullying or fraud to a parent, a teacher or the police.

## Making audio and video materials

Students can make their own audio and video materials, such as a recorded science explanation, a school news bulletin or a short documentary.

### Audio with Audacity

**Audacity** is a free, open-source program for recording and editing sound. The basic steps are:

1. Plan: write a short script.
2. Record: connect a microphone, choose a quiet room and press the record button. A phone voice recorder can also be used, and the file imported into Audacity.
3. Cut: select the unwanted parts, such as mistakes and long pauses, with the mouse and delete them.
4. Join: import or copy other clips, such as an introduction or background music, and place them one after another or on separate tracks.
5. Edit: remove background noise with the noise reduction tool, make the volume even, and add a fade-in and fade-out.
6. Export: save the finished file as MP3 (small size) or WAV (best quality).

### Video

1. Record clips with a phone or camera. Hold it steady, keep the light behind the camera, and hold the phone sideways for a wide picture.
2. Import the clips into a video editor on a computer or phone. Free examples include Shotcut and OpenShot.
3. Trim each clip and cut out unwanted parts.
4. Arrange the clips in order on the timeline to join them, adding transitions between them if needed.
5. Add titles, captions, voice-over and music.
6. Export the video, usually as an MP4 file, and check it before sharing.

Use only music and pictures that you have permission to use, such as copyright-free material, and ask people before you record or publish them.

## Worked examples

### Example 1: Bits in a file

Find the number of bits in a 2 KB file.

Given: size = 2 KB, 1 KB = 1024 bytes, 1 byte = 8 bits

To find: number of bits

Solution:

2 KB = 2 × 1024 bytes = 2048 bytes

2048 bytes = 2048 × 8 bits = 16,384 bits

Answer: A 2 KB file has 16,384 bits.

### Example 2: Combinations from bits

How many different codes can be made with 6 bits? How many bits are needed for at least 100 different codes?

Given: n = 6

To find: 2ⁿ, and the smallest n with 2ⁿ ≥ 100

Solution:

2⁶ = 64 codes

2⁶ = 64 is less than 100, and 2⁷ = 128 is more than 100, so 7 bits are needed.

Answer: 6 bits give 64 codes; at least 7 bits are needed for 100 codes.

### Example 3: Converting larger units

A film is 1.5 GB. Find its size in MB and in KB.

Given: size = 1.5 GB, 1 GB = 1024 MB, 1 MB = 1024 KB

To find: size in MB and KB

Solution:

1.5 GB = 1.5 × 1024 MB = 1536 MB

1536 MB = 1536 × 1024 KB = 1,572,864 KB

Answer: The film is 1536 MB, or 1,572,864 KB.

### Example 4: Photos on a phone

A phone has 32 GB of free space. Each photo takes 4 MB. How many photos can it store?

Given: free space = 32 GB, size of one photo = 4 MB

To find: number of photos

Solution:

32 GB = 32 × 1024 MB = 32,768 MB

Number of photos = 32,768 MB ÷ 4 MB = 8192

Answer: The phone can store 8192 photos.

## Activities and experiments

### Activity 1: Binary with paper cards

- Aim: to understand how bits make numbers.
- Materials: four cards showing 8, 4, 2 and 1 dots on one side, blank on the other.
- Method: Lay the cards in a row as 8, 4, 2, 1. A card facing up means 1 and facing down means 0. Make the numbers 0 to 15 by turning cards over.
- Observation: Every number from 0 to 15 has its own pattern, and there are 16 patterns in all.
- Conclusion: Four bits (one nibble) make 2⁴ = 16 combinations.

### Activity 2: Recording and editing a short audio clip

- Aim: to record, cut, join and export an audio file.
- Materials: a computer with Audacity, or a smartphone, and a microphone or earphones with a microphone.
- Method: Record a one-minute explanation of any science topic. Delete the mistakes and pauses. Add a short introduction recorded separately. Apply a fade-out at the end. Export as MP3.
- Observation: The edited file is shorter and clearer than the raw recording. The MP3 file is much smaller than a WAV file of the same length.
- Conclusion: Digital audio can be cut, joined and improved without losing quality, which is not possible with analog tape.

### Activity 3: Survey of ICT use

- Aim: to study how ICT is used at home and its effects.
- Materials: a notebook and a short questionnaire.
- Method: Ask five family members or neighbours which digital devices they use, what for, and for how many hours a day. Ask one benefit and one problem they have noticed.
- Observation: Record the answers in a table.
- Conclusion: Write three positive and three negative effects you found, and one suggestion for safe use.

## Key terms

- **Signal**: a changing voltage, wave or light pulse that carries information.
- **Analog signal**: a signal that varies continuously, like the voltage from a microphone.
- **Digital signal**: a signal with only fixed values, usually 0 and 1, sent as a square wave.
- **Bit**: a single binary digit, 0 or 1, the smallest unit of data.
- **Byte**: a group of 8 bits that can store one of 256 values.
- **Transducer**: a device that changes energy from one form to another, such as a microphone or loudspeaker.
- **Modulator**: the stage that places a signal on a high-frequency carrier wave for transmission.
- **Noise**: unwanted signals added in the channel that spoil the message.
- **Baseband transmission**: sending one signal at a time using the whole bandwidth of a cable.
- **Broadband transmission**: sending many signals together on separate frequency channels.
- **Optical fibre**: a thin glass strand that carries data as light by total internal reflection.
- **Cybercrime**: a crime carried out using computers, phones or the internet, such as phishing.
- **Netiquette**: rules of polite and responsible behaviour on the internet.
- **Digital footprint**: the lasting record of a person's online activity, active or passive.
- **Digital wellbeing**: a healthy balance between screen use and the rest of life.

## Summary

- An analog signal varies continuously; a digital signal has only fixed values such as 0 and 1, and resists noise better.
- One bit is 0 or 1; 4 bits make a nibble and 8 bits make a byte. n bits give 2ⁿ combinations.
- 1 KB = 1024 bytes, 1 MB = 1024 KB, 1 GB = 1024 MB and 1 TB = 1024 GB.
- A digital communication system has a source, input transducer, encoder, modulator, channel, demodulator, decoder and output transducer.
- Baseband sends one signal using the whole bandwidth; broadband sends many signals at once on different frequency channels.
- Twisted pair, coaxial cable and optical fibre are wired media; optical fibre carries the most data with the least noise.
- Radio waves, microwaves and satellites are wireless media; geostationary satellites orbit about 36,000 km above the equator.
- ICT helps education, communication, banking and health, but can also cause eye strain, addiction, privacy loss and cybercrime.
- Phishing, hacking, online fraud and cyberbullying are cybercrimes; in Nepal they can be reported to the Cyber Bureau of Nepal Police.
- Netiquette, care with one's digital footprint and a healthy balance of screen time are parts of digital citizenship.
- Audacity can record, cut, join and edit audio, and a video editor can trim, join and export clips as MP4.
