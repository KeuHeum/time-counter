document.addEventListener("DOMContentLoaded", () => {
    let date = document.getElementById('date');
    let time = document.getElementById('time');
    let timeLeft = document.getElementById('time-left');

    function make_zero(num){
        return num.toString().padStart(2,'0')
    }

    function isConfettiTime(now = new Date()) {
        const currentSeconds = now.getHours()*3600 
                               + now.getMinutes()*60
                               + now.getSeconds();

        // const startSeconds = 0;    // 00:00:00
        const endSeconds   = 3*60; // 00:03:00

        // Return true every 00:00:00 ~ 00:03:00
        return currentSeconds <= endSeconds;
    }

    function loop() {
        let now = new Date();

        // Update Date
        let year  = make_zero(now.getFullYear());
        let month = make_zero(now.getMonth() + 1);
        let day   = make_zero(now.getDate());
        date.innerText = `${year}-${month}-${day}`;

        // Update Time
        let hour  = make_zero(now.getHours());
        let min   = make_zero(now.getMinutes());
        let sec   = make_zero(now.getSeconds());
        time.innerText = `${hour}:${min}:${sec}`;
        
        // Update Time Left
        hour = 24 - hour - 1;
        min = 60 - min - 1;
        sec = 60 - sec - 1;
        timeLeft.innerText = `${make_zero(hour)}:${make_zero(min)}:${make_zero(sec)}`;

        // Check Confetti Time
        isConTime = isConfettiTime(now);
        if (isConTime && !confettiActive) {
            StartConfetti();
        } else if (!isConTime && confettiActive) {
            DeactivateConfetti();
        }

        // Loop every 1 seconds
        now = new Date();
        let msUntilNextSecond = 1000 - now.getMilliseconds();
        setTimeout(loop, msUntilNextSecond);
    }

    loop();
});