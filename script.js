// Category data with common questions and answers
const categoryData = {
    'computer-basics': {
        title: 'Computer Basics',
        description: 'Learn the fundamentals of using your computer',
        questions: [
            {
                question: 'How do I turn on my computer?',
                answer: `
                    <strong>Turning on your computer:</strong>
                    <ol>
                        <li>Find the power button on your computer (usually on the front or side)</li>
                        <li>Press and hold the power button for 1-2 seconds</li>
                        <li>Wait for the screen to light up and show the login screen</li>
                        <li>If prompted, enter your password or PIN</li>
                    </ol>
                    <p><strong>Tip:</strong> The power button usually has a symbol that looks like a circle with a line through it.</p>
                `
            },
            {
                question: 'What is a mouse and how do I use it?',
                answer: `
                    <strong>Understanding your mouse:</strong>
                    <p>A mouse is a device you move on your desk to control the cursor (arrow) on your screen.</p>
                    <ol>
                        <li><strong>Moving:</strong> Move the mouse on your desk to move the cursor on screen</li>
                        <li><strong>Clicking:</strong> Press the left button once to select something</li>
                        <li><strong>Double-clicking:</strong> Press the left button twice quickly to open files</li>
                        <li><strong>Right-clicking:</strong> Press the right button to see options menu</li>
                        <li><strong>Scrolling:</strong> Use the wheel in the middle to scroll up and down</li>
                    </ol>
                `,
                hasTutorial: true,
                tutorial: [
                    {
                        title: 'Step 1: Understanding the Mouse',
                        content: `<p>The mouse is your main tool for interacting with your computer. It has three main parts:</p>
                        <div class="step-image">🖱️</div>
                        <p><strong>Left Button:</strong> Used for clicking and selecting</p>
                        <p><strong>Right Button:</strong> Opens context menus</p>
                        <p><strong>Scroll Wheel:</strong> Scrolls pages up and down</p>`
                    },
                    {
                        title: 'Step 2: Moving the Cursor',
                        content: `<p>Try moving your mouse on your desk right now. Watch the arrow (cursor) move on your screen!</p>
                        <div class="step-image">👆</div>
                        <p>The cursor follows your mouse movements. Move it slowly at first to get used to it.</p>`
                    },
                    {
                        title: 'Step 3: Clicking',
                        content: `<p>Clicking is the most common mouse action. Practice these:</p>
                        <div class="interactive-demo">
                            <p>Try clicking the button below:</p>
                            <button class="demo-button" onclick="this.textContent='Great! You clicked!'; this.style.background='#4caf50';">Click Me!</button>
                        </div>
                        <p><strong>Single Click:</strong> Selects items</p>
                        <p><strong>Double Click:</strong> Opens files or programs</p>`
                    },
                    {
                        title: 'Step 4: Right-Clicking',
                        content: `<p>Right-clicking opens a menu with options. Try it on different things!</p>
                        <div class="interactive-demo">
                            <p>Right-click anywhere on this page to see a menu appear!</p>
                        </div>
                        <p><strong>Tip:</strong> Right-clicking is like asking "What can I do with this?"</p>`
                    },
                    {
                        title: 'Step 5: Scrolling',
                        content: `<p>Use the scroll wheel to move up and down on pages.</p>
                        <div class="step-image">⚙️</div>
                        <p><strong>Scroll Up:</strong> Roll the wheel toward you</p>
                        <p><strong>Scroll Down:</strong> Roll the wheel away from you</p>
                        <p>Try scrolling on this page right now!</p>`
                    }
                ]
            },
            {
                question: 'How do I shut down my computer?',
                answer: `
                    <strong>Shutting down safely:</strong>
                    <ol>
                        <li>Click the Start button (Windows logo) or Apple menu (Mac)</li>
                        <li>Click "Shut down" or "Power"</li>
                        <li>Select "Shut down" from the menu</li>
                        <li>Wait for the computer to turn off completely</li>
                    </ol>
                    <p><strong>Important:</strong> Always shut down properly - don't just press the power button or unplug it!</p>
                `
            },
            {
                question: 'What is a desktop?',
                answer: `
                    <strong>The Desktop explained:</strong>
                    <p>The desktop is the main screen you see after logging in. It's like your workspace where you can:</p>
                    <ul>
                        <li>See icons (small pictures) for programs and files</li>
                        <li>Store shortcuts to things you use often</li>
                        <li>See your background picture</li>
                    </ul>
                    <p>Think of it like the top of a physical desk - it's where you organize your work!</p>
                `
            }
        ]
    },
    'internet': {
        title: 'Internet & Browsing',
        description: 'Learn how to navigate the web safely and effectively',
        questions: [
            {
                question: 'How do I open a web browser?',
                answer: `
                    <strong>Opening a web browser:</strong>
                    <ol>
                        <li>Look for icons on your desktop or taskbar (bottom of screen)</li>
                        <li>Common browsers: Chrome (colored circle), Edge (blue "e"), Firefox (orange fox)</li>
                        <li>Double-click the browser icon</li>
                        <li>Wait for the browser window to open</li>
                    </ol>
                    <p><strong>Tip:</strong> You can also search for "browser" in the Start menu.</p>
                `
            },
            {
                question: 'How do I search for something on the internet?',
                answer: `
                    <strong>Searching the internet:</strong>
                    <ol>
                        <li>Open your web browser</li>
                        <li>Click in the address bar at the top (where it says "Search Google" or similar)</li>
                        <li>Type what you're looking for (e.g., "how to bake a cake")</li>
                        <li>Press Enter or click the search button</li>
                        <li>Click on a result that looks helpful</li>
                    </ol>
                    <p><strong>Popular search engines:</strong> Google, Bing, DuckDuckGo</p>
                `,
                hasTutorial: true,
                tutorial: [
                    {
                        title: 'Step 1: Open Your Browser',
                        content: `<p>First, you need to open a web browser. Look for these icons on your computer:</p>
                        <div class="interactive-demo">
                            <p>Common browsers:</p>
                            <button class="demo-button" onclick="this.textContent='Chrome opened!'; setTimeout(() => this.textContent='Chrome', 2000)">🌐 Chrome</button>
                            <button class="demo-button" onclick="this.textContent='Edge opened!'; setTimeout(() => this.textContent='Edge', 2000)">🔵 Edge</button>
                            <button class="demo-button" onclick="this.textContent='Firefox opened!'; setTimeout(() => this.textContent='Firefox', 2000)">🦊 Firefox</button>
                        </div>
                        <p>Double-click any browser icon to open it!</p>`
                    },
                    {
                        title: 'Step 2: Find the Search Bar',
                        content: `<p>The search bar is usually at the top of your browser window.</p>
                        <div class="interactive-demo">
                            <div style="background: white; padding: 10px; border: 2px solid #ddd; border-radius: 5px; text-align: left;">
                                <div style="background: #f0f0f0; padding: 8px; border-radius: 3px; color: #666; font-size: 0.9rem;">🔍 Search Google or type a URL</div>
                            </div>
                        </div>
                        <p>Click inside this box to start typing your search!</p>`
                    },
                    {
                        title: 'Step 3: Type Your Question',
                        content: `<p>Type what you want to find. Be specific!</p>
                        <div class="interactive-demo">
                            <input type="text" placeholder="Try typing: how to bake a cake" style="width: 100%; padding: 10px; border: 2px solid #2196f3; border-radius: 5px; font-size: 1rem;">
                        </div>
                        <p><strong>Good examples:</strong></p>
                        <ul>
                            <li>"how to bake a chocolate cake"</li>
                            <li>"weather today"</li>
                            <li>"best restaurants near me"</li>
                        </ul>`
                    },
                    {
                        title: 'Step 4: Press Enter or Click Search',
                        content: `<p>After typing, press Enter on your keyboard or click the search button.</p>
                        <div class="interactive-demo">
                            <button class="demo-button" onclick="this.textContent='Searching...'; setTimeout(() => {this.textContent='✓ Results found!'; this.style.background='#4caf50'}, 1000)">🔍 Search</button>
                        </div>
                        <p>You'll see a list of results - click on the one that looks most helpful!</p>`
                    },
                    {
                        title: 'Step 5: Review Your Results',
                        content: `<p>Search results show websites that match your question. Look for:</p>
                        <ul>
                            <li><strong>Title:</strong> Tells you what the page is about</li>
                            <li><strong>Description:</strong> A preview of the content</li>
                            <li><strong>URL:</strong> The website address</li>
                        </ul>
                        <p><strong>Tip:</strong> Official websites (ending in .gov, .edu) are usually trustworthy!</p>`
                    }
                ]
            },
            {
                question: 'What is a URL and how do I use it?',
                answer: `
                    <strong>Understanding URLs:</strong>
                    <p>A URL (web address) is like a street address for websites. For example: www.google.com</p>
                    <ol>
                        <li>Click in the address bar at the top of your browser</li>
                        <li>Type the website address (you don't need to type "http://")</li>
                        <li>Press Enter</li>
                        <li>The website will load</li>
                    </ol>
                    <p><strong>Example URLs:</strong> google.com, facebook.com, youtube.com</p>
                `
            },
            {
                question: 'How do I bookmark a website?',
                answer: `
                    <strong>Saving websites as bookmarks:</strong>
                    <ol>
                        <li>Go to the website you want to save</li>
                        <li>Look for a star icon in the address bar (usually on the right)</li>
                        <li>Click the star icon</li>
                        <li>Choose a name for the bookmark (or use the default)</li>
                        <li>Click "Save" or "Done"</li>
                    </ol>
                    <p><strong>To find your bookmarks later:</strong> Click the star icon or menu button to see all your saved sites.</p>
                `
            }
        ]
    },
    'email': {
        title: 'Email',
        description: 'Learn how to send, receive, and manage emails',
        questions: [
            {
                question: 'How do I create an email account?',
                answer: `
                    <strong>Creating an email account:</strong>
                    <ol>
                        <li>Go to a free email provider (Gmail, Outlook, Yahoo)</li>
                        <li>Click "Create account" or "Sign up"</li>
                        <li>Fill in your information (name, desired email address, password)</li>
                        <li>Choose a strong password (mix of letters, numbers, symbols)</li>
                        <li>Verify your phone number or alternate email</li>
                        <li>Accept the terms and create your account</li>
                    </ol>
                    <p><strong>Popular free email services:</strong> Gmail (gmail.com), Outlook (outlook.com), Yahoo Mail (yahoo.com)</p>
                `
            },
            {
                question: 'How do I send an email?',
                answer: `
                    <strong>Sending an email:</strong>
                    <ol>
                        <li>Log into your email account</li>
                        <li>Click "Compose" or "New" button (usually a big button or plus icon)</li>
                        <li>In the "To" field, type the recipient's email address</li>
                        <li>In the "Subject" field, type what the email is about</li>
                        <li>In the large box, type your message</li>
                        <li>Click "Send" button</li>
                    </ol>
                    <p><strong>Tip:</strong> Always check the email address before sending - one typo and it won't reach the right person!</p>
                `,
                hasPractice: true,
                practiceType: 'email'
            },
            {
                question: 'How do I read my emails?',
                answer: `
                    <strong>Reading emails:</strong>
                    <ol>
                        <li>Log into your email account</li>
                        <li>You'll see a list of emails in your inbox</li>
                        <li>New emails are usually at the top and may be bold</li>
                        <li>Click on an email to open and read it</li>
                        <li>Use the "Reply" button to respond to the sender</li>
                    </ol>
                    <p><strong>Email folders:</strong> Inbox (new emails), Sent (emails you sent), Trash (deleted emails)</p>
                `
            },
            {
                question: 'How do I attach a file to an email?',
                answer: `
                    <strong>Attaching files to emails:</strong>
                    <ol>
                        <li>While composing an email, look for a paperclip icon (📎) or "Attach" button</li>
                        <li>Click the paperclip or "Attach" button</li>
                        <li>A window will open showing your files</li>
                        <li>Navigate to the file you want to send</li>
                        <li>Click on the file to select it</li>
                        <li>Click "Open" or "Attach"</li>
                        <li>The file will appear below your message</li>
                        <li>Click "Send" when ready</li>
                    </ol>
                    <p><strong>Tip:</strong> Large files may take longer to send. Most email services limit file size to 25MB.</p>
                `
            }
        ]
    },
    'files': {
        title: 'Files & Folders',
        description: 'Learn how to organize and manage your documents',
        questions: [
            {
                question: 'What is a folder and how do I create one?',
                answer: `
                    <strong>Creating folders:</strong>
                    <p>A folder is like a filing cabinet drawer - it helps you organize your files.</p>
                    <ol>
                        <li>Open File Explorer (Windows) or Finder (Mac)</li>
                        <li>Navigate to where you want the folder (Desktop, Documents, etc.)</li>
                        <li>Right-click in an empty space</li>
                        <li>Select "New" then "Folder"</li>
                        <li>Type a name for your folder</li>
                        <li>Press Enter</li>
                    </ol>
                    <p><strong>Tip:</strong> Give folders clear names like "Photos 2024" or "Work Documents"</p>
                `,
                hasTutorial: true,
                tutorial: [
                    {
                        title: 'Step 1: Understanding Folders',
                        content: `<p>Think of folders like drawers in a filing cabinet. They help you organize your files!</p>
                        <div class="step-image">📁</div>
                        <p><strong>Why use folders?</strong></p>
                        <ul>
                            <li>Keep related files together</li>
                            <li>Find things faster</li>
                            <li>Stay organized</li>
                        </ul>`
                    },
                    {
                        title: 'Step 2: Open File Explorer',
                        content: `<p>On Windows, press the <strong>Windows key + E</strong> to open File Explorer.</p>
                        <div class="interactive-demo">
                            <p>Try this keyboard shortcut now: Press <kbd style="background: #f0f0f0; padding: 5px 10px; border-radius: 3px; border: 1px solid #ddd;">Windows + E</kbd></p>
                        </div>
                        <p>On Mac, click the Finder icon in your dock (the blue and white face icon).</p>`
                    },
                    {
                        title: 'Step 3: Right-Click to Create',
                        content: `<p>Right-click in an empty area to see a menu with options.</p>
                        <div class="interactive-demo">
                            <p>Right-click anywhere in this box:</p>
                            <div style="background: white; padding: 30px; border: 2px dashed #ddd; border-radius: 5px; min-height: 100px;" oncontextmenu="event.preventDefault(); alert('Menu would appear here!\n\nSelect: New → Folder'); return false;">
                                Right-click here!
                            </div>
                        </div>
                        <p>Look for "New" → "Folder" in the menu!</p>`
                    },
                    {
                        title: 'Step 4: Name Your Folder',
                        content: `<p>After creating a folder, it will appear with a name like "New Folder".</p>
                        <div class="interactive-demo">
                            <div style="display: flex; align-items: center; gap: 10px; background: white; padding: 10px; border-radius: 5px;">
                                <span style="font-size: 2rem;">📁</span>
                                <input type="text" value="New Folder" style="flex: 1; padding: 5px; border: 2px solid #2196f3; border-radius: 3px;" onfocus="this.select()">
                            </div>
                        </div>
                        <p><strong>Good folder names:</strong> "Photos 2024", "Work Documents", "Recipes"</p>
                        <p><strong>Bad folder names:</strong> "Stuff", "Things", "New Folder"</p>`
                    },
                    {
                        title: 'Step 5: Organize Your Files',
                        content: `<p>Now you can drag files into your new folder to organize them!</p>
                        <div class="step-image">📁 → 📄</div>
                        <p><strong>Practice:</strong> Create folders for different types of files:</p>
                        <ul>
                            <li>📸 Photos</li>
                            <li>📄 Documents</li>
                            <li>🎵 Music</li>
                            <li>📥 Downloads</li>
                        </ul>
                        <p>This will make finding your files much easier!</p>`
                    }
                ]
            },
            {
                question: 'How do I save a file?',
                answer: `
                    <strong>Saving files:</strong>
                    <ol>
                        <li>In the program you're using (Word, Notepad, etc.), click "File" in the top menu</li>
                        <li>Click "Save" or "Save As"</li>
                        <li>Choose where to save (Desktop, Documents, or a specific folder)</li>
                        <li>Type a name for your file</li>
                        <li>Click "Save"</li>
                    </ol>
                    <p><strong>Keyboard shortcut:</strong> Press Ctrl+S (Windows) or Cmd+S (Mac) to save quickly!</p>
                `
            },
            {
                question: 'How do I find a file I saved?',
                answer: `
                    <strong>Finding your files:</strong>
                    <ol>
                        <li>Open File Explorer (Windows) or Finder (Mac)</li>
                        <li>Check common locations: Desktop, Documents, Downloads</li>
                        <li>Use the search box at the top right</li>
                        <li>Type part of the file name</li>
                        <li>Results will appear as you type</li>
                    </ol>
                    <p><strong>Tip:</strong> If you remember when you saved it, you can sort files by date to find recent ones.</p>
                `
            },
            {
                question: 'How do I delete a file?',
                answer: `
                    <strong>Deleting files:</strong>
                    <ol>
                        <li>Find the file you want to delete</li>
                        <li>Right-click on the file</li>
                        <li>Click "Delete" or drag it to the Recycle Bin (Windows) or Trash (Mac)</li>
                        <li>Confirm if asked</li>
                    </ol>
                    <p><strong>Important:</strong> Deleted files go to Recycle Bin/Trash first. You can recover them from there if needed. Empty the bin to permanently delete.</p>
                `
            }
        ]
    },
    'security': {
        title: 'Online Safety',
        description: 'Learn how to stay safe and protect yourself online',
        questions: [
            {
                question: 'How do I create a strong password?',
                answer: `
                    <strong>Creating strong passwords:</strong>
                    <ol>
                        <li>Use at least 12 characters</li>
                        <li>Mix uppercase and lowercase letters</li>
                        <li>Include numbers and symbols (!, @, #, etc.)</li>
                        <li>Don't use personal information (name, birthday)</li>
                        <li>Don't use common words like "password"</li>
                        <li>Use a different password for each account</li>
                    </ol>
                    <p><strong>Example:</strong> "MyCat!2024#Happy" is much better than "password123"</p>
                    <p><strong>Tip:</strong> Consider using a password manager to remember all your passwords!</p>
                `,
                hasPractice: true,
                practiceType: 'password'
            },
            {
                question: 'How do I recognize a scam email?',
                answer: `
                    <strong>Spotting scam emails:</strong>
                    <p>Warning signs of a scam:</p>
                    <ul>
                        <li>Asks for personal information (passwords, credit card numbers)</li>
                        <li>Urgent language ("Act now!" or "Your account will be closed!")</li>
                        <li>Poor spelling and grammar</li>
                        <li>Unexpected attachments or links</li>
                        <li>Sender's email looks suspicious</li>
                        <li>Offers that seem too good to be true</li>
                    </ul>
                    <p><strong>Rule of thumb:</strong> If you're unsure, don't click links or download attachments. Contact the company directly using their official website.</p>
                `
            },
            {
                question: 'What is two-factor authentication?',
                answer: `
                    <strong>Two-factor authentication (2FA):</strong>
                    <p>2FA adds an extra layer of security to your accounts.</p>
                    <ol>
                        <li>After entering your password, you'll need a second code</li>
                        <li>This code is usually sent to your phone via text or an app</li>
                        <li>Enter the code to complete login</li>
                    </ol>
                    <p><strong>Why it's important:</strong> Even if someone steals your password, they can't access your account without your phone.</p>
                    <p><strong>How to enable:</strong> Go to your account settings and look for "Security" or "Two-factor authentication"</p>
                `
            },
            {
                question: 'How do I know if a website is safe?',
                answer: `
                    <strong>Identifying safe websites:</strong>
                    <p>Look for these signs:</p>
                    <ul>
                        <li><strong>HTTPS:</strong> Check for a lock icon 🔒 in the address bar</li>
                        <li><strong>URL:</strong> Make sure the website address matches what you expect</li>
                        <li><strong>Design:</strong> Professional-looking sites are usually more trustworthy</li>
                        <li><strong>Contact info:</strong> Legitimate sites have clear contact information</li>
                    </ul>
                    <p><strong>Red flags:</strong> Pop-ups asking for personal info, misspelled URLs, requests to download software unexpectedly</p>
                    <p><strong>Tip:</strong> When shopping online, stick to well-known retailers or check reviews first.</p>
                `
            }
        ]
    },
    'troubleshooting': {
        title: 'Troubleshooting',
        description: 'Learn how to fix common computer problems',
        questions: [
            {
                question: 'My computer is running slowly. What should I do?',
                answer: `
                    <strong>Speeding up a slow computer:</strong>
                    <ol>
                        <li><strong>Restart:</strong> Turn off and on your computer (fixes many issues)</li>
                        <li><strong>Close programs:</strong> Close programs you're not using</li>
                        <li><strong>Check storage:</strong> Delete files you don't need (especially large ones)</li>
                        <li><strong>Update software:</strong> Make sure your computer and programs are up to date</li>
                        <li><strong>Scan for viruses:</strong> Run your antivirus software</li>
                        <li><strong>Clear browser cache:</strong> In your browser settings, clear browsing data</li>
                    </ol>
                    <p><strong>If still slow:</strong> Consider adding more storage space or consulting a tech professional.</p>
                `
            },
            {
                question: 'My internet connection is not working. How do I fix it?',
                answer: `
                    <strong>Fixing internet connection:</strong>
                    <ol>
                        <li><strong>Check other devices:</strong> See if other devices can connect</li>
                        <li><strong>Restart router:</strong> Unplug your router for 30 seconds, then plug it back in</li>
                        <li><strong>Restart computer:</strong> Turn off and on your computer</li>
                        <li><strong>Check cables:</strong> Make sure all cables are plugged in securely</li>
                        <li><strong>Check Wi-Fi:</strong> Make sure Wi-Fi is turned on (look for Wi-Fi icon)</li>
                        <li><strong>Move closer:</strong> If using Wi-Fi, try moving closer to the router</li>
                        <li><strong>Contact provider:</strong> If nothing works, call your internet service provider</li>
                    </ol>
                `
            },
            {
                question: 'My screen is frozen. What do I do?',
                answer: `
                    <strong>Dealing with a frozen screen:</strong>
                    <ol>
                        <li><strong>Wait:</strong> Sometimes the computer is just processing - wait 30 seconds</li>
                        <li><strong>Try clicking:</strong> Click on different parts of the screen</li>
                        <li><strong>Close program:</strong> Try pressing Alt+F4 (Windows) or Cmd+Q (Mac) to close the current program</li>
                        <li><strong>Task Manager:</strong> Press Ctrl+Shift+Esc (Windows) or Cmd+Option+Esc (Mac) to open Task Manager</li>
                        <li><strong>End task:</strong> Select the frozen program and click "End Task"</li>
                        <li><strong>Last resort:</strong> Hold the power button for 5-10 seconds to force shutdown (only if nothing else works)</li>
                    </ol>
                    <p><strong>Warning:</strong> Force shutdown may cause you to lose unsaved work!</p>
                `
            },
            {
                question: 'I can\'t print. How do I fix this?',
                answer: `
                    <strong>Fixing printer problems:</strong>
                    <ol>
                        <li><strong>Check power:</strong> Make sure printer is turned on</li>
                        <li><strong>Check connection:</strong> Verify USB cable or Wi-Fi connection</li>
                        <li><strong>Check paper:</strong> Make sure there's paper in the printer</li>
                        <li><strong>Check ink/toner:</strong> Verify you have ink or toner</li>
                        <li><strong>Restart:</strong> Turn printer off and on</li>
                        <li><strong>Check queue:</strong> Open printer settings and clear any stuck print jobs</li>
                        <li><strong>Reinstall driver:</strong> Go to printer manufacturer's website and download latest driver</li>
                    </ol>
                    <p><strong>Tip:</strong> Most printers have a "Test Print" option in their settings menu.</p>
                `
            }
        ]
    }
};

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    const welcomeScreen = document.getElementById('welcome-screen');
    const mainScreen = document.getElementById('main-screen');
    const questionScreen = document.getElementById('question-screen');
    const getStartedBtn = document.getElementById('get-started-btn');
    const categoryCards = document.querySelectorAll('.category-card');
    const backButton = document.getElementById('back-button');
    const navItems = document.querySelectorAll('.nav-item');
    const categoryTitle = document.getElementById('category-title');
    const categoryDescription = document.getElementById('category-description');
    const questionsList = document.getElementById('questions-list');
    const customQuestionInput = document.getElementById('custom-question');
    const submitButton = document.getElementById('submit-question');
    const answerSection = document.getElementById('answer-section');
    const answerContent = document.getElementById('answer-content');
    const tutorialSection = document.getElementById('tutorial-section');
    const tutorialContent = document.getElementById('tutorial-content');
    const prevStepButton = document.getElementById('prev-step');
    const nextStepButton = document.getElementById('next-step');
    const finishTutorialButton = document.getElementById('finish-tutorial');
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    const practiceSection = document.getElementById('practice-section');
    const practiceContent = document.getElementById('practice-content');

    let currentCategory = null;
    let currentTutorial = null;
    let currentStep = 0;

    // Handle Get Started button
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', function() {
            showScreen('main-screen');
        });
    }

    // Handle category card clicks
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            showQuestionScreen(category);
        });
    });

    // Handle feature card clicks
    const featureCards = document.querySelectorAll('.feature-card.clickable');
    featureCards.forEach(card => {
        card.addEventListener('click', function() {
            const action = this.getAttribute('data-action');
            handleFeatureAction(action);
        });
    });

    // Handle navigation items
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const nav = this.getAttribute('data-nav');
            
            // Remove active class from all nav items
            document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
            // Add active class to clicked item
            this.classList.add('active');
            
            if (nav === 'home') {
                if (welcomeScreen.classList.contains('active')) {
                    // Already on welcome screen
                } else {
                    showScreen('main-screen');
                }
            } else if (nav === 'search') {
                // Could add search functionality here
                alert('Search feature coming soon!');
            } else if (nav === 'settings') {
                alert('Settings feature coming soon!');
            } else if (nav === 'profile') {
                alert('Profile feature coming soon!');
            } else if (nav === 'notifications') {
                alert('You have 5 new notifications!');
            }
        });
    });

    // Handle back button
    if (backButton) {
        backButton.addEventListener('click', function() {
            showHomeScreen();
        });
    }

    // Handle tutorial navigation
    nextStepButton.addEventListener('click', nextTutorialStep);
    prevStepButton.addEventListener('click', prevTutorialStep);
    finishTutorialButton.addEventListener('click', finishTutorial);

    // Handle submit custom question
    submitButton.addEventListener('click', function() {
        const question = customQuestionInput.value.trim();
        if (question) {
            answerCustomQuestion(question);
        }
    });

    // Allow Enter key to submit (with Shift+Enter for new line)
    customQuestionInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            submitButton.click();
        }
    });

    function showQuestionScreen(category) {
        currentCategory = category;
        const data = categoryData[category];
        
        if (!data) return;

        // Update screen content
        categoryTitle.textContent = data.title;
        categoryDescription.textContent = data.description;
        
        // Clear previous content
        questionsList.innerHTML = '';
        customQuestionInput.value = '';
        answerSection.classList.add('hidden');
        hideTutorial();
        hidePractice();

        // Add common questions
        data.questions.forEach((item, index) => {
            const questionItem = document.createElement('div');
            questionItem.className = 'question-item' + (item.hasTutorial ? ' has-tutorial' : '');
            questionItem.innerHTML = `
                <h4>${item.question}</h4>
                <p>Click to see the answer${item.hasTutorial ? ' • Includes interactive tutorial!' : ''}${item.hasPractice ? ' • Try the practice exercise!' : ''}</p>
            `;
            questionItem.addEventListener('click', function() {
                showAnswer(item.answer);
                if (item.hasTutorial) {
                    showTutorial(item.tutorial);
                } else {
                    hideTutorial();
                }
                if (item.hasPractice) {
                    showPractice(item.practiceType);
                } else {
                    hidePractice();
                }
            });
            questionsList.appendChild(questionItem);
        });

        // Switch screens
        showScreen('question-screen');
        
        // Scroll to top
        window.scrollTo(0, 0);
    }

    function showScreen(screenId) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        // Show the requested screen
        const screen = document.getElementById(screenId);
        if (screen) {
            screen.classList.add('active');
        }
        
        // If going back to main screen, reset state
        if (screenId === 'main-screen') {
            answerSection.classList.add('hidden');
            hideTutorial();
            hidePractice();
            currentCategory = null;
        }
        
        window.scrollTo(0, 0);
    }

    function showHomeScreen() {
        showScreen('main-screen');
    }

    function handleFeatureAction(action) {
        switch(action) {
            case 'profile':
                showProfileSetup();
                break;
            case 'lessons':
                showLessonsExplorer();
                break;
            case 'start-learning':
                showStartLearning();
                break;
            case 'interface-info':
                showFeatureInfo('Simple Interface', 
                    'Our interface is designed with simplicity in mind. Every element is carefully placed to make learning technology as easy as possible. No confusing menus or hidden features - everything you need is right at your fingertips!',
                    '✓');
                break;
            case 'tutorials-info':
                showFeatureInfo('Interactive Tutorials', 
                    'Learn by doing! Our interactive tutorials guide you step-by-step through real tasks. Practice clicking, typing, and navigating just like you would in real applications. Hands-on learning makes everything stick better!',
                    '▶️');
                break;
            case 'progress-info':
                showFeatureInfo('Progress Tracking', 
                    'See how far you\'ve come! Track your learning progress, see which topics you\'ve mastered, and get reminders to continue your journey. Learning technology is a journey, and we help you stay on track!',
                    '☑️');
                break;
        }
    }

    function showProfileSetup() {
        const modal = createModal(
            'Create Your Profile',
            `
                <div style="text-align: center; padding: 20px 0;">
                    <div style="font-size: 4rem; margin-bottom: 20px;">👤</div>
                    <h3 style="color: #2196f3; margin-bottom: 15px;">Welcome to Serava!</h3>
                    <p style="color: #666; margin-bottom: 25px; line-height: 1.6;">
                        Setting up your profile helps us personalize your learning experience. 
                        Don't worry - this is quick and easy!
                    </p>
                    <div style="background: #e3f2fd; border-radius: 10px; padding: 20px; margin: 20px 0; text-align: left;">
                        <div style="margin-bottom: 15px;">
                            <label style="display: block; font-weight: 600; color: #1976d2; margin-bottom: 5px;">Your Name</label>
                            <input type="text" id="profile-name" placeholder="Enter your name" style="width: 100%; padding: 10px; border: 2px solid #ddd; border-radius: 8px; font-size: 1rem;">
                        </div>
                        <div style="margin-bottom: 15px;">
                            <label style="display: block; font-weight: 600; color: #1976d2; margin-bottom: 5px;">Tech Experience Level</label>
                            <select id="profile-level" style="width: 100%; padding: 10px; border: 2px solid #ddd; border-radius: 8px; font-size: 1rem;">
                                <option>Beginner - Just starting out</option>
                                <option>Some experience - Know the basics</option>
                                <option>Comfortable - Want to learn more</option>
                            </select>
                        </div>
                        <div>
                            <label style="display: block; font-weight: 600; color: #1976d2; margin-bottom: 5px;">What do you want to learn?</label>
                            <textarea id="profile-goals" placeholder="e.g., Email, Internet browsing, File management..." rows="3" style="width: 100%; padding: 10px; border: 2px solid #ddd; border-radius: 8px; font-size: 1rem; resize: vertical;"></textarea>
                        </div>
                    </div>
                    <button onclick="saveProfile()" style="background: linear-gradient(135deg, #2196f3 0%, #1976d2 100%); color: white; border: none; border-radius: 25px; padding: 12px 30px; font-size: 1rem; font-weight: 600; cursor: pointer; box-shadow: 0 4px 12px rgba(33, 150, 243, 0.3);">
                        Save Profile
                    </button>
                </div>
            `
        );
    }

    function showLessonsExplorer() {
        const modal = createModal(
            'Explore Lessons',
            `
                <div style="text-align: center; padding: 20px 0;">
                    <div style="font-size: 4rem; margin-bottom: 20px;">📚</div>
                    <h3 style="color: #2196f3; margin-bottom: 15px;">Browse Our Courses</h3>
                    <p style="color: #666; margin-bottom: 25px; line-height: 1.6;">
                        Choose a topic below to start learning. Each course is designed to be easy to follow and practical!
                    </p>
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin: 20px 0;">
                        <div onclick="selectLesson('computer-basics')" onmouseover="this.style.transform='scale(1.05)'; this.style.boxShadow='0 4px 12px rgba(33, 150, 243, 0.4)'" onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='none'" style="background: linear-gradient(135deg, #2196f3 0%, #1976d2 100%); color: white; padding: 20px; border-radius: 12px; cursor: pointer; transition: all 0.2s;">
                            <div style="font-size: 2.5rem; margin-bottom: 10px;">💻</div>
                            <div style="font-weight: 600;">Computer Basics</div>
                        </div>
                        <div onclick="selectLesson('internet')" onmouseover="this.style.transform='scale(1.05)'; this.style.boxShadow='0 4px 12px rgba(33, 150, 243, 0.4)'" onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='none'" style="background: linear-gradient(135deg, #2196f3 0%, #1976d2 100%); color: white; padding: 20px; border-radius: 12px; cursor: pointer; transition: all 0.2s;">
                            <div style="font-size: 2.5rem; margin-bottom: 10px;">🌐</div>
                            <div style="font-weight: 600;">Internet & Browsing</div>
                        </div>
                        <div onclick="selectLesson('email')" onmouseover="this.style.transform='scale(1.05)'; this.style.boxShadow='0 4px 12px rgba(33, 150, 243, 0.4)'" onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='none'" style="background: linear-gradient(135deg, #2196f3 0%, #1976d2 100%); color: white; padding: 20px; border-radius: 12px; cursor: pointer; transition: all 0.2s;">
                            <div style="font-size: 2.5rem; margin-bottom: 10px;">📧</div>
                            <div style="font-weight: 600;">Email</div>
                        </div>
                        <div onclick="selectLesson('files')" onmouseover="this.style.transform='scale(1.05)'; this.style.boxShadow='0 4px 12px rgba(33, 150, 243, 0.4)'" onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='none'" style="background: linear-gradient(135deg, #2196f3 0%, #1976d2 100%); color: white; padding: 20px; border-radius: 12px; cursor: pointer; transition: all 0.2s;">
                            <div style="font-size: 2.5rem; margin-bottom: 10px;">📁</div>
                            <div style="font-weight: 600;">Files & Folders</div>
                        </div>
                        <div onclick="selectLesson('security')" onmouseover="this.style.transform='scale(1.05)'; this.style.boxShadow='0 4px 12px rgba(33, 150, 243, 0.4)'" onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='none'" style="background: linear-gradient(135deg, #2196f3 0%, #1976d2 100%); color: white; padding: 20px; border-radius: 12px; cursor: pointer; transition: all 0.2s;">
                            <div style="font-size: 2.5rem; margin-bottom: 10px;">🔒</div>
                            <div style="font-weight: 600;">Online Safety</div>
                        </div>
                        <div onclick="selectLesson('troubleshooting')" onmouseover="this.style.transform='scale(1.05)'; this.style.boxShadow='0 4px 12px rgba(33, 150, 243, 0.4)'" onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='none'" style="background: linear-gradient(135deg, #2196f3 0%, #1976d2 100%); color: white; padding: 20px; border-radius: 12px; cursor: pointer; transition: all 0.2s;">
                            <div style="font-size: 2.5rem; margin-bottom: 10px;">🔧</div>
                            <div style="font-weight: 600;">Troubleshooting</div>
                        </div>
                    </div>
                </div>
            `
        );
    }

    function showStartLearning() {
        const modal = createModal(
            'Start Learning',
            `
                <div style="text-align: center; padding: 20px 0;">
                    <div style="font-size: 4rem; margin-bottom: 20px;">▶️</div>
                    <h3 style="color: #2196f3; margin-bottom: 15px;">Ready to Begin?</h3>
                    <p style="color: #666; margin-bottom: 25px; line-height: 1.6;">
                        Great! Let's start your technology learning journey. Here are some recommended starting points:
                    </p>
                    <div style="background: #e3f2fd; border-radius: 10px; padding: 20px; margin: 20px 0; text-align: left;">
                        <div style="margin-bottom: 15px; padding-bottom: 15px; border-bottom: 1px solid #bbdefb;">
                            <div style="font-weight: 600; color: #1976d2; margin-bottom: 5px;">🎯 Recommended First Steps:</div>
                            <ul style="color: #666; margin-left: 20px; line-height: 1.8;">
                                <li>Start with "Computer Basics" to learn the fundamentals</li>
                                <li>Then try "Internet & Browsing" to explore the web</li>
                                <li>Learn "Email" to communicate online</li>
                            </ul>
                        </div>
                        <div>
                            <div style="font-weight: 600; color: #1976d2; margin-bottom: 10px;">💡 Tips for Success:</div>
                            <ul style="color: #666; margin-left: 20px; line-height: 1.8;">
                                <li>Take your time - there's no rush!</li>
                                <li>Practice what you learn</li>
                                <li>Don't be afraid to ask questions</li>
                                <li>Review topics you've learned</li>
                            </ul>
                        </div>
                    </div>
                    <button onclick="startFirstLesson()" style="background: linear-gradient(135deg, #2196f3 0%, #1976d2 100%); color: white; border: none; border-radius: 25px; padding: 12px 30px; font-size: 1rem; font-weight: 600; cursor: pointer; box-shadow: 0 4px 12px rgba(33, 150, 243, 0.3); margin-top: 10px;">
                        Start with Computer Basics
                    </button>
                </div>
            `
        );
    }

    function showFeatureInfo(title, description, icon) {
        const modal = createModal(
            title,
            `
                <div style="text-align: center; padding: 20px 0;">
                    <div style="font-size: 4rem; margin-bottom: 20px;">${icon}</div>
                    <h3 style="color: #2196f3; margin-bottom: 15px;">${title}</h3>
                    <p style="color: #666; line-height: 1.8; text-align: left; background: #e3f2fd; padding: 20px; border-radius: 10px;">
                        ${description}
                    </p>
                </div>
            `
        );
    }

    function createModal(title, content) {
        // Remove existing modal if any
        const existingModal = document.getElementById('feature-modal');
        if (existingModal) {
            existingModal.remove();
        }

        // Create modal overlay
        const modal = document.createElement('div');
        modal.id = 'feature-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: fadeIn 0.3s ease;
        `;

        // Create modal content
        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: white;
            border-radius: 20px;
            padding: 30px;
            max-width: 90%;
            max-height: 90vh;
            overflow-y: auto;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
            position: relative;
            animation: slideUp 0.3s ease;
        `;

        // Add close button
        const closeBtn = document.createElement('button');
        closeBtn.innerHTML = '×';
        closeBtn.style.cssText = `
            position: absolute;
            top: 15px;
            right: 15px;
            background: #f5f5f5;
            border: none;
            border-radius: 50%;
            width: 35px;
            height: 35px;
            font-size: 1.5rem;
            cursor: pointer;
            color: #666;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: background 0.2s;
        `;
        closeBtn.onmouseover = () => closeBtn.style.background = '#e0e0e0';
        closeBtn.onmouseout = () => closeBtn.style.background = '#f5f5f5';
        closeBtn.onclick = () => modal.remove();

        // Add title
        const titleEl = document.createElement('h2');
        titleEl.textContent = title;
        titleEl.style.cssText = `
            color: #2196f3;
            margin-bottom: 20px;
            font-size: 1.5rem;
            text-align: center;
        `;

        // Add content
        modalContent.appendChild(closeBtn);
        modalContent.appendChild(titleEl);
        modalContent.innerHTML += content;
        modal.appendChild(modalContent);

        // Close on overlay click
        modal.onclick = (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        };

        document.body.appendChild(modal);

        // Add animations
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            @keyframes slideUp {
                from { transform: translateY(30px); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }

    // Global functions for onclick handlers
    window.saveProfile = function() {
        const name = document.getElementById('profile-name')?.value || 'User';
        const level = document.getElementById('profile-level')?.value || 'Beginner';
        const goals = document.getElementById('profile-goals')?.value || '';
        
        localStorage.setItem('serava_profile', JSON.stringify({
            name: name,
            level: level,
            goals: goals,
            created: new Date().toISOString()
        }));

        const modal = document.getElementById('feature-modal');
        if (modal) {
            modal.remove();
        }

        alert(`Welcome, ${name}! Your profile has been saved. 🎉`);
    };

    window.selectLesson = function(category) {
        const modal = document.getElementById('feature-modal');
        if (modal) {
            modal.remove();
        }
        showQuestionScreen(category);
    };

    window.startFirstLesson = function() {
        const modal = document.getElementById('feature-modal');
        if (modal) {
            modal.remove();
        }
        showQuestionScreen('computer-basics');
    };

    function showAnswer(answer) {
        answerContent.innerHTML = answer;
        answerSection.classList.remove('hidden');
        answerSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function showTutorial(tutorialSteps) {
        currentTutorial = tutorialSteps;
        currentStep = 0;
        tutorialSection.classList.remove('hidden');
        renderTutorialStep();
        updateTutorialControls();
    }

    function hideTutorial() {
        tutorialSection.classList.add('hidden');
        currentTutorial = null;
        currentStep = 0;
    }

    function renderTutorialStep() {
        if (!currentTutorial || currentStep >= currentTutorial.length) return;
        
        const step = currentTutorial[currentStep];
        tutorialContent.innerHTML = `
            <div class="tutorial-step active">
                <h4>${step.title}</h4>
                ${step.content}
            </div>
        `;
        
        const progress = ((currentStep + 1) / currentTutorial.length) * 100;
        progressFill.style.width = progress + '%';
        progressText.textContent = `Step ${currentStep + 1} of ${currentTutorial.length}`;
    }

    function updateTutorialControls() {
        prevStepButton.disabled = currentStep === 0;
        
        if (currentStep === currentTutorial.length - 1) {
            nextStepButton.classList.add('hidden');
            finishTutorialButton.classList.remove('hidden');
        } else {
            nextStepButton.classList.remove('hidden');
            finishTutorialButton.classList.add('hidden');
        }
    }

    function nextTutorialStep() {
        if (currentTutorial && currentStep < currentTutorial.length - 1) {
            currentStep++;
            renderTutorialStep();
            updateTutorialControls();
            tutorialContent.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }

    function prevTutorialStep() {
        if (currentTutorial && currentStep > 0) {
            currentStep--;
            renderTutorialStep();
            updateTutorialControls();
            tutorialContent.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }

    function finishTutorial() {
        hideTutorial();
        alert('Great job completing the tutorial! 🎉');
    }

    function showPractice(practiceType) {
        practiceSection.classList.remove('hidden');
        
        if (practiceType === 'password') {
            practiceContent.innerHTML = `
                <div class="practice-exercise">
                    <label>Practice: Create a Strong Password</label>
                    <input type="password" id="practice-password" class="practice-input" placeholder="Type a password to check its strength">
                    <div class="password-strength">
                        <div id="password-strength-bar" class="password-strength-bar"></div>
                    </div>
                    <div id="password-feedback" class="feedback"></div>
                    <button class="check-button" onclick="checkPassword()">Check Password Strength</button>
                </div>
            `;
            
            const passwordInput = document.getElementById('practice-password');
            passwordInput.addEventListener('input', function() {
                checkPasswordStrength(this.value);
            });
        } else if (practiceType === 'email') {
            practiceContent.innerHTML = `
                <div class="practice-exercise">
                    <label>Practice: Check if an Email Address is Valid</label>
                    <input type="text" id="practice-email" class="practice-input" placeholder="example@email.com">
                    <div id="email-feedback" class="feedback"></div>
                    <button class="check-button" onclick="checkEmail()">Check Email Format</button>
                </div>
            `;
        }
    }

    function hidePractice() {
        practiceSection.classList.add('hidden');
    }

    function checkPasswordStrength(password) {
        const strengthBar = document.getElementById('password-strength-bar');
        const feedback = document.getElementById('password-feedback');
        const input = document.getElementById('practice-password');
        
        if (!password) {
            strengthBar.className = 'password-strength-bar';
            strengthBar.style.width = '0%';
            feedback.classList.remove('show');
            input.classList.remove('valid', 'invalid');
            return;
        }

        let strength = 0;
        let feedbackText = '';
        
        if (password.length >= 8) strength++;
        if (password.length >= 12) strength++;
        if (/[a-z]/.test(password)) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^a-zA-Z0-9]/.test(password)) strength++;

        if (strength <= 2) {
            strengthBar.className = 'password-strength-bar weak';
            feedbackText = '❌ Weak password. Add more characters, numbers, or symbols.';
            input.classList.remove('valid');
            input.classList.add('invalid');
        } else if (strength <= 4) {
            strengthBar.className = 'password-strength-bar medium';
            feedbackText = '⚠️ Medium strength. Good, but could be stronger!';
            input.classList.remove('valid', 'invalid');
        } else {
            strengthBar.className = 'password-strength-bar strong';
            feedbackText = '✅ Strong password! Great job!';
            input.classList.remove('invalid');
            input.classList.add('valid');
        }

        feedback.textContent = feedbackText;
        feedback.className = 'feedback show ' + (strength <= 2 ? 'error' : strength <= 4 ? 'info' : 'success');
    }

    function checkPassword() {
        const password = document.getElementById('practice-password').value;
        if (!password) {
            alert('Please enter a password first!');
            return;
        }
        checkPasswordStrength(password);
    }

    function checkEmail() {
        const email = document.getElementById('practice-email').value;
        const feedback = document.getElementById('email-feedback');
        const input = document.getElementById('practice-email');
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!email) {
            feedback.textContent = 'Please enter an email address.';
            feedback.className = 'feedback show info';
            input.classList.remove('valid', 'invalid');
            return;
        }

        if (emailRegex.test(email)) {
            feedback.textContent = '✅ Valid email format! Good job!';
            feedback.className = 'feedback show success';
            input.classList.remove('invalid');
            input.classList.add('valid');
        } else {
            feedback.textContent = '❌ Invalid email format. Make sure it has: text@domain.com';
            feedback.className = 'feedback show error';
            input.classList.remove('valid');
            input.classList.add('invalid');
        }
    }

    // Make functions globally available for onclick handlers
    window.checkPassword = checkPassword;
    window.checkEmail = checkEmail;

    function answerCustomQuestion(question) {
        // Simple keyword matching for common questions
        const lowerQuestion = question.toLowerCase();
        let answer = '';

        if (currentCategory && categoryData[currentCategory]) {
            // Try to find a matching question in the category
            const matchingQ = categoryData[currentCategory].questions.find(q => 
                lowerQuestion.includes(q.question.toLowerCase().substring(0, 10)) ||
                q.question.toLowerCase().includes(lowerQuestion.substring(0, 10))
            );

            if (matchingQ) {
                answer = matchingQ.answer;
            }
        }

        // If no match found, provide a helpful generic response
        if (!answer) {
            answer = `
                <p>Thanks for your question: <strong>"${question}"</strong></p>
                <p>I'm still learning, but here are some tips:</p>
                <ul>
                    <li>Check the common questions above - your answer might be there!</li>
                    <li>Try searching online using your question as search terms</li>
                    <li>Look for official help documentation from the software or service you're using</li>
                    <li>Consider asking a tech-savvy friend or family member</li>
                </ul>
                <p><strong>Tip:</strong> Be specific in your question. For example, instead of "it doesn't work," try "I can't open my email in Gmail."</p>
            `;
        }

        showAnswer(answer);
    }
});
