var beingborn = true; 

// When you click on the egg
function lifeCycle() { 
    // get the egg
    const egg = document.getElementById("egg");
    // see what we're dealing with 
    if (beingborn) {
        // start the counting 
        count = 1 
        egg.classList.add('is-animating');
         // set an interval
        const intervalId = setInterval(() => {
            // increase the counter 
            count++;
            // change the image 
            egg.src = `https://cdn.jsdelivr.net/gh/maggie-needham/images@main/bigger-hatching-${count}.avif`
            // once you get to the 53rd image
            if (count === 53) {
                // stop the whole situation 
                clearInterval(intervalId); 
                beingborn = false;
                egg.classList.remove('is-animating');
            }
        }, 100);
    }
    else {
    // start the counting 
        count = 53
        egg.classList.add('is-animating');
        // set an interval 
        const intervalId = setInterval(() => {
            // decrease the counter 
            count--;
            // change the image 
            egg.src = `https://cdn.jsdelivr.net/gh/maggie-needham/images@main/bigger-hatching-${count}.avif`
            // once you get to the 60th image
            if (count === 1) {
                // stop the whole situation 
                clearInterval(intervalId); 
                beingborn = true;
               egg.classList.remove('is-animating');
            }
        }, 100);
    }
}

function content(input) {
    // Once you click one of the buttons, then it should show the corresponding text 
    // If you click one of the buttons and it already has the corresponding text, then it should just delete text
    // I'm sure there's a more elegant way to do this 
    const content = document.getElementById("content")
    if (input == "journalism") {
        if (content.textContent.includes("Fish Story")) { 
            content.textContent = ""
        } else {
            content.textContent = ""
            const link = document.createElement("a");
            link.href = "https://www.columbiaspectator.com/arts-and-culture/2026/11/11/review-fish-story-reveals-the-labor-and-life-of-the-global-maritime-economy/";
            link.textContent = "Review: Fish Story reveals the labor and life of the global maritime economy";
            content.appendChild(link);
            const link2 = document.createElement("a");
            link2.href = "https://www.columbiaspectator.com/arts-and-culture/2026/01/22/review-oedipus-is-a-feral-and-riveting-adaptation-of-sophocles-in-a-contemporary-political-landscape/"
            link2.textContent = "\n\nReview: Oedipus is a feral and riveting adaptation of Sophocles in a contemporary political landscape"
            content.appendChild(link2)
            const link3 = document.createElement("a");
            link3.href = "https://www.columbiaspectator.com/arts-and-culture/2025/10/27/anthropology-department-hosts-screening-of-free-leonard-peltier-for-indigenous-peoples-day/"
            link3.textContent = "\n\nAnthropology department hosts screening of Free Leonard Peltier for Indigenous Peoples Day"
            content.appendChild(link3)
        }
    }
    if (input == "academic") {
        if (content.textContent.includes("thesis")) {
            content.textContent = ""
        } else {
            content.textContent = "Wow she's writing such an amazing thesis!!"
            content.classList.toggle('is-visible')
        }   
    }

    if (input == "about") {
        if (content.textContent.includes("Poppy")) {
            content.textContent = ""
        } else {
            content.textContent = "Poppy Needham is a current senior at Barnard College studying history. She is the best ever basically, and is an awesome friend and sister. She is so creative and smart and funny!! Omg."
        }
    }
}

