 // Live Relationship Counter - Updates every second
        function updateLiveCounter() {
            const startDate = new Date('2019-03-03T00:00:00');
            const now = new Date();
            
            // Calculate total difference in milliseconds
            const diff = now - startDate;
            
            // Calculate each unit
            const seconds = Math.floor(diff / 1000);
            const minutes = Math.floor(seconds / 60);
            const hours = Math.floor(minutes / 60);
            const days = Math.floor(hours / 24);
            const weeks = Math.floor(days / 7);
            
            // Calculate months and years more accurately
            let years = now.getFullYear() - startDate.getFullYear();
            let months = now.getMonth() - startDate.getMonth();
            
            if (months < 0) {
                years--;
                months += 12;
            }
            
            // Add remaining months from the day difference
            const dayDiff = now.getDate() - startDate.getDate();
            if (dayDiff < 0) {
                months--;
                if (months < 0) {
                    years--;
                    months += 12;
                }
            }
            
            const totalMonths = years * 12 + months;
            
            // Get remainders for display
            const displaySeconds = seconds % 60;
            const displayMinutes = minutes % 60;
            const displayHours = hours % 24;
            
            // Update the counters
            document.getElementById('yearsCounter').textContent = years;
            document.getElementById('monthsCounter').textContent = totalMonths;
            document.getElementById('weeksCounter').textContent = weeks;
            document.getElementById('daysCounter').textContent = days;
            document.getElementById('hoursCounter').textContent = displayHours;
            document.getElementById('minutesCounter').textContent = displayMinutes;
            document.getElementById('secondsCounter').textContent = displaySeconds;
        }

        // Update counter immediately and then every second
        updateLiveCounter();
        setInterval(updateLiveCounter, 1000);

        // Quiz Result
        function showQuizResult(choice) {
            const result = document.getElementById('quizResult');
            const messages = {
                'late-night': "I love our late-night talks too! Those moments are so special 🌙💕",
                'laughter': "Your laugh is my favorite sound! We do have the best time together 😄✨",
                'understanding': "The way we understand each other is truly magical 💭💖",
                'everything': "Me too! Everything about us is perfect! 💖🌟"
            };
            
            result.textContent = messages[choice];
            result.classList.add('show');
            
            // Create hearts
            for (let i = 0; i < 10; i++) {
                setTimeout(() => createFloatingHeart(), i * 100);
            }
        }

        function createFloatingHeart() {
            const heart = document.createElement('div');
            heart.textContent = '💕';
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.bottom = '0';
            heart.style.fontSize = '30px';
            heart.style.animation = 'floatHeart 3s ease-out forwards';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '999';
            document.body.appendChild(heart);
            
            setTimeout(() => heart.remove(), 3000);
        }

        // Floating Hearts Background
        function createFloatingHearts() {
            const container = document.getElementById('floatingHearts');
            const hearts = ['💗', '💖', '💕', '💓', '💝', '💘'];
            
            setInterval(() => {
                const heart = document.createElement('div');
                heart.className = 'heart';
                heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
                heart.style.left = Math.random() * 100 + '%';
                heart.style.animationDuration = (Math.random() * 3 + 5) + 's';
                heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
                container.appendChild(heart);
                
                setTimeout(() => heart.remove(), 8000);
            }, 800);
        }

        // Typed Message Effect
        function typeMessage() {
            const messages = [
                "Even though we're miles apart,",
                "you're always in my heart.",
                "Every day I think of you,",
                "and dream of all we'll do.",
                "This distance is just temporary,",
                "but my love for you is forever.",
                "You make every day brighter,",
                "and my heart feel lighter.",
                "I can't wait until we're together again. 💕"
            ];
            
            const container = document.getElementById('typedMessage');
            let lineIndex = 0;
            
            function typeLine() {
                if (lineIndex < messages.length) {
                    const span = document.createElement('span');
                    span.textContent = messages[lineIndex];
                    span.style.display = 'block';
                    span.style.marginBottom = '15px';
                    span.style.animationDelay = '0s';
                    container.appendChild(span);
                    lineIndex++;
                    setTimeout(typeLine, 1200);
                }
            }
            
            typeLine();
        }

        // Sparkles Effect
        function createSparkles(event) {
            const sparkles = ['✨', '⭐', '💫', '🌟'];
            for (let i = 0; i < 6; i++) {
                const sparkle = document.createElement('div');
                sparkle.className = 'sparkle';
                sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
                sparkle.style.left = event.pageX + (Math.random() - 0.5) * 100 + 'px';
                sparkle.style.top = event.pageY + (Math.random() - 0.5) * 100 + 'px';
                sparkle.style.fontSize = Math.random() * 20 + 20 + 'px';
                document.body.appendChild(sparkle);
                
                setTimeout(() => sparkle.remove(), 1000);
            }
        }

        // Flip Card Function
        function flipCard(card) {
            card.classList.toggle('flipped');
        }

        // No Button Handler
        let noClickCount = 0;
        function handleNo() {
            const noBtn = document.getElementById('noBtn');
            const responseMsg = document.getElementById('responseMessage');
            noClickCount++;
            
            const messages = [
                "Are you sure? 🥺",
                "Really? Please reconsider... 💔",
                "My heart is breaking... 😢",
                "Just click Yes, pretty please? 🙏💕",
                "I'll keep asking until you say yes! 💖"
            ];
            
            if (noClickCount < messages.length) {
                responseMsg.textContent = messages[noClickCount - 1];
                responseMsg.classList.add('show');
                
                // Make Yes button bigger and more enticing
                const yesBtn = document.getElementById('yesBtn');
                yesBtn.style.transform = `scale(${1 + noClickCount * 0.1})`;
                yesBtn.style.animation = 'heartbeat 1s infinite';
            } else {
                // After multiple clicks, auto-convert to Yes
                responseMsg.textContent = "Okay fine, I'm taking that as a yes! 💖✨";
                responseMsg.classList.add('show');
                setTimeout(handleYes, 1500);
            }
        }

        // Yes Button Handler
        function handleYes() {
            const responseMsg = document.getElementById('responseMessage');
            responseMsg.textContent = "Yay! You made me the happiest! 💖✨🎉";
            responseMsg.classList.add('show');
            
            // Create confetti
            for (let i = 0; i < 100; i++) {
                setTimeout(() => {
                    const confetti = document.createElement('div');
                    confetti.className = 'confetti';
                    confetti.style.left = Math.random() * 100 + '%';
                    confetti.style.top = '-10px';
                    confetti.style.background = ['#ff9ec5', '#ffb6d9', '#c96a8e', '#d47a9e'][Math.floor(Math.random() * 4)];
                    confetti.style.position = 'fixed';
                    document.body.appendChild(confetti);
                    
                    setTimeout(() => confetti.remove(), 3000);
                }, i * 30);
            }
            
            // Create heart explosion
            for (let i = 0; i < 20; i++) {
                setTimeout(() => {
                    const heart = document.createElement('div');
                    heart.textContent = '💕';
                    heart.style.position = 'fixed';
                    heart.style.left = '50%';
                    heart.style.top = '50%';
                    heart.style.fontSize = '30px';
                    heart.style.animation = 'confettiFall 2s ease-out';
                    heart.style.transform = `translate(-50%, -50%) rotate(${Math.random() * 360}deg)`;
                    document.body.appendChild(heart);
                    
                    setTimeout(() => heart.remove(), 2000);
                }, i * 100);
            }
        }

        // Music Control
        let musicPlaying = false;
        function toggleMusic() {
            const music = document.getElementById('bgMusic');
            const control = document.getElementById('musicControl');
            
            if (musicPlaying) {
                music.pause();
                control.textContent = '🎵 Music Off';
                musicPlaying = false;
            } else {
                music.play();
                control.textContent = '🎵 Music On';
                musicPlaying = true;
            }
        }

        // Auto-play music (with user interaction)
        document.addEventListener('click', function() {
            const music = document.getElementById('bgMusic');
            if (!musicPlaying) {
                music.volume = 0.3;
                music.play().catch(() => {});
                musicPlaying = true;
                document.getElementById('musicControl').textContent = '🎵 Music On';
            }
        }, { once: true });

        // Initialize
        window.addEventListener('load', () => {
            createFloatingHearts();
            setTimeout(typeMessage, 1000);
        });

        // Scroll animations
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        });

        document.querySelectorAll('section').forEach(section => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(30px)';
            section.style.transition = 'all 0.8s ease';
            observer.observe(section);
        });