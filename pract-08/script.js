const btn = document.getElementById("go");
const inp = document.getElementById("source-text");
const res = document.getElementById("result-text");

btn.addEventListener("click", () => {
    res.innerHTML = "";
    const word = inp.value.trim();
    
    for (const letter of word) {
        if (letter === " ") {
            const space = document.createElement("span");
            space.style.display = "inline-block";
            space.style.width = "20px";
            res.appendChild(space);
            continue;
        }
        
        const img = document.createElement("img");
        const isLowercase = (letter === letter.toLowerCase() && letter !== letter.toUpperCase());
        
        if (isLowercase) {
            img.src = `images/small_${letter}.png`;
        } else {
            img.src = `images/${letter}.png`;
        }
        img.style.width = "50px";

        res.appendChild(img);
    } 
});