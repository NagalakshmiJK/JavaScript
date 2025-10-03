<html>
    <head>
        <style>
            #demo{
                display:block;
                width: 100%;
                white-space: nowrap;
                overflow: hidden;
                box-sizing: border-box;
                font-size: 2em;
                position: relative;
            }
            .marquee{
                display: inline-block;
                position: absolute;
                will-change: transform;
                animation: marquee 8s linear infinite;
           }
            @keyframes marquee {
                0 % { left: 100 %; }
               100% {left: -100%; }
            }
        </style>
    </head>
    <body>
     <h2 id="demo"><span class="marquee"></span></h2>
    <script>
        const marquee = document.querySelector("#demo .marquee");
        const messages = [
        "Hello help with chatgpt",
        "Welcome to image scrolling",
        "Enjoy your day!",
        "welcome my fauorite",
        "All ways is my good "
        ];
        let index = 0;

        function scrollimage() {
        marquee.textContent = messages[index];
        marquee.style.animation = "none";
        void marquee.offsetWidth; // Trigger reflow to restart animation
        marquee.style.animation = null;
        index = (index + 1) % messages.length;
    }

        scrollimage(); // Show first message immediately
        setInterval(scrollimage, 2000);
    </script>
</body>
</html >