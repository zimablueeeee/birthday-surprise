const message = `Happy birthday baby <3

So here we are again..the time of the year, where you somehow become even more beautiful every single year without even aging and I mean that.(What really is your secret:P) 

I hope you will have an amazing day and I hope your “16” treats u right.(because You’ll always be 15 in my eyes, no matter what your birthday says.):P
 
I wish I could hang out with you on your birthday and could’ve played your birthday anthem like we did every year before, but you know… that’s not really possible, you like copyright things 

Maybe next year we’ll finally get to celebrate this day together.

So for now you’ll just have to hum this in your head. 

Go, go…
Go, go, go, go…
Go, shawty, it’s your birthday…
We gon’ party like it’s your birthday…
We gon’ sip Bacardí like it’s your birthday…
And you know we don’t give a f**k, it’s your birthday… 

Vanika you literally mean the absolute world to me. If it wasn't for you I wouldn't know where I'd be or who I'd be.I never wanna lose you bc my life was absolutely shitty without you but then you came back into my life and changed everything. 

When I said you are AMAZING I really mean that. I’m constantly in awe of your strength, your kindness, and your unwavering spirit. You face every challenge with grace, and you never fail to inspire me with your resilience. And I want you to know that my love for you is infinite and unwavering. Just know I'm always gonna be here for you no matter what we go through and you can come to me about anything. I promise to cherish you, to support you, and to stand by your side through all of life's ups and downs. You are my everything, and I am committed to making you as happy as you make me.Yes things are not going how we planned before but idc bc in the end you are the only one I want. 

Anyways Happy birthday my baby girl I love you so much I can't even explain it.

And I really wanted to call you at 00:00 and wish you personally. But things aren’t as simple as they used to be, and I really didn’t want to become a problem on your special day.

If you happen to get a few spare minutes today, just give me a call. I’ve actually taken the day off because I wanted to be a small part of your big day. But it’s absolutely not compulsory 

Once again…

Happy Birthday my Beautiful Hagga.

You’re BEAUTIFUL,AMAZING, and truly IRREPLACEABLE .

I love you.<3

Have the happiest birthday.`;

const openBtn = document.getElementById("openBtn");
const letterSection = document.getElementById("letterSection");
const typewriter = document.getElementById("typewriter");
const wishBtn = document.getElementById("wishBtn");


let index = 0;
const response = document.getElementById("response");

const funnyReplies = [

"❌ Nice try... 😂",

"🤨 Really?",

"😂 That's a bold claim..",

"😂 Nope... Try again..",

"😄 Just press 15, Birthday Girl."

];

let wrongClicks = 0;

function checkAge(age){

if(age===15){

response.innerHTML="😂 I knew you'd choose this one.";

setTimeout(openLetter,1200);

}
else{

response.innerHTML=funnyReplies[wrongClicks % funnyReplies.length];

wrongClicks++;

}

}
function openLetter(){

document.querySelector(".hero").style.display="none";

letterSection.style.display="block";

typeText();

}

function typeText() {
    if (index < message.length) {
        typewriter.innerHTML += message.charAt(index);
        index++;
        setTimeout(typeText, 30);
    }
}


wishBtn.addEventListener("click", () => {

    confetti({
        particleCount: 300,
        spread: 180,
        origin: { y: 0.6 }
    });

    setTimeout(() => {

        alert(
`🎉 Now go enjoy your birthday. ❤️

And one last thing...

😂 Apni browser history delete karna mat bhulna.`
        );

    },500);

});