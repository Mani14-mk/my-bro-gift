// Letter text
const letterText = `Rishi anna eppadi irukkinga, 

video, audio laam eppadi tharama panirukkama, 1st of all Miss you all mukkiyama unna romba romba miss pannuven. 
Naa unkitta sanada podala naa vera yaaru kitta poi sanda podurathu naa enga akka kitta kuda evlo sanda pottathu illa. 
But ennaku nee neriya memories kuduthurukka, eppo thoonuthu irundha time laa sanda mattu thaane pottam nu but vidu ‘SORRY’ ellathukkum. Unnaku thaan yaa naa oru 1000 vaati letter eluthuran mudiyala mudiyala. Ennakandi evlo voo pannirukka naa sonnathu kaaga neriya vishiyam pannirukka. Ennaku nee annupura pasam malar reels laam romba pidikkum. Already naa ellam sonnathu thaan edhukku mela solla onnum illa. Unna naa nallavan nu sollava illa kettavan nu sollava nu theriya but eppadi irundhalum ennoda anne nee. Ennoda anne, enn anne, embuttu anne, ennaku nee vandhuku apparam thaan valkai pidikka start aachu evlovo eduathula vittukuduma irundhurukka. But eni unnalam pakkave mudiyathu nu nenicha thaan kastama irukku. 
Nee eppothum ennoda hero, naa padam nu onnu future laa edutha kandippa hero nee thaan adhuku munnadi nadikka konjamavathu kathukko. Unmaiyaa sonna ennaku enga amma ku next unna thaan still romba pidikkum nee thaan ennoda second father but enna brain mattum work aaga matinguthu enna seiyaa. Nee pesarathu, sirikkarathu, apparam oru reaction kuduppiyala enna pathu murikkarathu, apparam oru sila reactions laa nalla irukkum kadasiyaa nee kova padurathu illame kandippa miss pannuven.

Onnum mattum kadasiyaa unkitta kekkanum, 
ennaku nu yaarum illa ennaku nu anne/thambi/appa/cosuin/friend nu ellama irundhathu nee thaan eniyum iruppiyaa ???? irundha nalla irukkum.`;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initParticles();

    // Only init music toggle if elements exist
    if (document.getElementById('musicToggle')) {
        initMusicToggle();
    }

    // If we are on the letter page, type the letter!
    if (document.getElementById('letterContent')) {
        setTimeout(() => {
            typeLetterText();
        }, 500);
    }
});

// Particle System
function initParticles() {
    const particleContainer = document.getElementById('particles');
    if (!particleContainer) return;
    const symbols = ['○', '◇', '◆', '☆', '✦', '▽', '△'];
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDuration = (10 + Math.random() * 20) + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particleContainer.appendChild(particle);
    }
}

// Music Toggle
function initMusicToggle() {
    const bgMusic = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');
    let isMuted = true; // Audio is blocked by default without interaction

    musicToggle.addEventListener('click', () => {
        if (isMuted) {
            bgMusic.play().catch(e => console.log('Audio play failed:', e));
            musicToggle.classList.remove('muted');
            isMuted = false;
        } else {
            bgMusic.pause();
            musicToggle.classList.add('muted');
            isMuted = true;
        }
    });

    // Try playing immediately if browser allows across pages, otherwise keep muted UI
    bgMusic.play().then(() => {
        musicToggle.classList.remove('muted');
        isMuted = false;
    }).catch(() => {
        musicToggle.classList.add('muted');
        isMuted = true;
    });
}

// Letter Typing Animation
function typeLetterText() {
    const letterContentElement = document.getElementById('letterContent');
    if (!letterContentElement) return;

    letterContentElement.textContent = '';

    let charIndex = 0;
    const typingSpeed = 50; // milliseconds per character

    function typeCharacter() {
        if (charIndex < letterText.length) {
            letterContentElement.textContent += letterText[charIndex];
            charIndex++;
            setTimeout(typeCharacter, typingSpeed);
        }
    }

    typeCharacter();
}
