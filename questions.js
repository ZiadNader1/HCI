const questions = [
  {
    id: 1,
    question: "What does emotion interaction in HCI mainly focus on?",
    options: {
      a: "Hardware speed",
      b: "Human feelings and emotional responses during interaction",
      c: "Database management",
      d: "Programming syntax"
    },
    correctAnswer: "b",
    explanation: "Emotion interaction (or affective interaction) focuses on how users feel during interaction, ensuring technology adapts to and respects human emotions rather than just optimizing hardware execution."
  },
  {
    id: 2,
    question: "In HCI, emotion is important because it affects:",
    options: {
      a: "Only the computer hardware",
      b: "User experience, satisfaction, and decision-making",
      c: "Only the screen size",
      d: "Network security"
    },
    correctAnswer: "b",
    explanation: "Emotions directly influence human cognitive processes, which shape decision-making capabilities, subjective satisfaction, and overall user experience (UX) when using interfaces."
  },
  {
    id: 3,
    question: "Which term refers to systems that can recognize, interpret, and respond to human emotions?",
    options: {
      a: "Cloud computing",
      b: "Affective computing",
      c: "Data mining",
      d: "Object-oriented computing"
    },
    correctAnswer: "b",
    explanation: "Affective computing, a term popularized by Rosalind Picard, is the study and development of systems and devices that can recognize, interpret, process, and simulate human affects (emotions)."
  },
  {
    id: 4,
    question: "Which of the following is an emotional response a user may have when using a confusing interface?",
    options: {
      a: "Frustration",
      b: "Compilation",
      c: "Encryption",
      d: "Formatting"
    },
    correctAnswer: "a",
    explanation: "Frustration is a typical negative emotion triggered when a system does not work as expected or has an unintuitive navigation flow, causing cognitive load."
  },
  {
    id: 5,
    question: "A pleasant interface can increase:",
    options: {
      a: "User anxiety",
      b: "User satisfaction",
      c: "System errors",
      d: "Hardware failure"
    },
    correctAnswer: "b",
    explanation: "An aesthetically pleasing and smooth interface induces positive affect, which increases overall user satisfaction and makes users more tolerant of minor system errors."
  },
  {
    id: 6,
    question: "Which of the following is commonly used to detect user emotion?",
    options: {
      a: "Facial expressions",
      b: "File extensions",
      c: "Keyboard shortcuts only",
      d: "Printer settings"
    },
    correctAnswer: "a",
    explanation: "Facial expressions are key physiological signals of human emotion and are commonly captured via cameras and processed using computer vision models."
  },
  {
    id: 7,
    question: "Which sensor can help detect emotion through body signals?",
    options: {
      a: "Biometric sensor",
      b: "Barcode scanner",
      c: "Hard disk",
      d: "Router"
    },
    correctAnswer: "a",
    explanation: "Biometric sensors (such as galvanic skin response, heart rate monitors, or EEG) measure physiological indicators that correlate strongly with emotional arousal and valence."
  },
  {
    id: 8,
    question: "In emotional interaction, voice tone can be used to identify:",
    options: {
      a: "User location only",
      b: "User emotional state",
      c: "Screen resolution",
      d: "File size"
    },
    correctAnswer: "b",
    explanation: "Acoustic properties of voice (like pitch, tempo, and volume variations) can be analyzed to determine user emotional states like stress, excitement, or boredom."
  },
  {
    id: 9,
    question: "Which of the following emotions may indicate a positive user experience?",
    options: {
      a: "Joy",
      b: "Anger",
      c: "Confusion",
      d: "Fear"
    },
    correctAnswer: "a",
    explanation: "Joy represents high user satisfaction, amusement, or pleasure during interaction, pointing to an emotionally successful design."
  },
  {
    id: 10,
    question: "Affective interfaces are designed to:",
    options: {
      a: "Ignore user feelings",
      b: "Respond appropriately to user emotions",
      c: "Increase user frustration",
      d: "Remove all interaction"
    },
    correctAnswer: "b",
    explanation: "Affective interfaces adapt dynamically to user feelings (e.g., offering encouragement when the user is frustrated, or keeping a calm tone when the user is stressed)."
  },
  {
    id: 11,
    question: "Which example best represents emotional interaction in HCI?",
    options: {
      a: "A system detecting user stress and offering help",
      b: "A computer turning on",
      c: "A file being saved",
      d: "A printer running out of paper"
    },
    correctAnswer: "a",
    explanation: "This is a closed-loop emotional interaction: the system senses user stress (e.g., via long pauses, mouse-thrashing, or biometric cues) and dynamically adapts to offer assistance."
  },
  {
    id: 12,
    question: "Which of the following can be used to express emotion in an interface?",
    options: {
      a: "Color, sound, animation, and feedback messages",
      b: "Only CPU speed",
      c: "Only memory size",
      d: "Only database tables"
    },
    correctAnswer: "a",
    explanation: "Sensory elements like colors, friendly sounds, micro-animations, and empathetic/encouraging copy are primary design tools used to evoke or communicate emotions in UI/UX."
  },
  {
    id: 13,
    question: "Red color in an interface is often associated with:",
    options: {
      a: "Warning or danger",
      b: "Relaxation only",
      c: "Success only",
      d: "Neutrality always"
    },
    correctAnswer: "a",
    explanation: "In color psychology and standard interface conventions, red is highly alerting and is globally recognized as indicating warnings, critical errors, or danger."
  },
  {
    id: 14,
    question: "Green color in an interface is often used to show:",
    options: {
      a: "Error",
      b: "Success or safety",
      c: "Danger",
      d: "Anger"
    },
    correctAnswer: "b",
    explanation: "Green generally evokes a positive emotional response, symbolizing growth, harmony, and, in interfaces, successful actions, approvals, and safe operations."
  },
  {
    id: 15,
    question: "Emotional design aims to make products:",
    options: {
      a: "More meaningful, enjoyable, and engaging",
      b: "More difficult to use",
      c: "Less accessible",
      d: "Slower"
    },
    correctAnswer: "a",
    explanation: "Emotional design looks beyond standard utilitarian usability to establish deep, positive personal connections between users and products, making them memorable and pleasant to use."
  },
  {
    id: 16,
    question: "Which of the following is a level of emotional design proposed by Donald Norman?",
    options: {
      a: "Visceral",
      b: "Physical",
      c: "Logical-only",
      d: "Mechanical"
    },
    correctAnswer: "a",
    explanation: "Donald Norman outlines three levels of emotional design in his seminal work: Visceral, Behavioral, and Reflective. Visceral design is the immediate, subconscious physical reaction."
  },
  {
    id: 17,
    question: "Donald Norman’s emotional design includes visceral, behavioral, and:",
    options: {
      a: "Reflective levels",
      b: "Electrical levels",
      c: "Database levels",
      d: "Network levels"
    },
    correctAnswer: "a",
    explanation: "The three levels are: Visceral (attractiveness, aesthetic appeal), Behavioral (usability, performance), and Reflective (personal meaning, prestige, self-identity)."
  },
  {
    id: 18,
    question: "The visceral level of emotional design relates mainly to:",
    options: {
      a: "First impression and appearance",
      b: "Programming logic",
      c: "Long-term memory storage",
      d: "File compression"
    },
    correctAnswer: "a",
    explanation: "Visceral design deals with immediate aesthetic appeal—how a product looks, feels, sounds, and smells at first sight before cognitive processing begins."
  },
  {
    id: 19,
    question: "The behavioral level of emotional design relates mainly to:",
    options: {
      a: "How well the product works during use",
      b: "The cost of hardware",
      c: "The number of files stored",
      d: "Internet speed"
    },
    correctAnswer: "a",
    explanation: "Behavioral design is about usability, function, performance, and physical feedback. It's the pleasure derived from utilizing a tool that works smoothly and efficiently."
  },
  {
    id: 20,
    question: "The reflective level of emotional design relates mainly to:",
    options: {
      a: "Personal meaning, memories, and identity",
      b: "Keyboard layout only",
      c: "Screen brightness only",
      d: "Battery type"
    },
    correctAnswer: "a",
    explanation: "Reflective design represents the highest cognitive level: it is about self-image, cultural meaning, and the long-term pride of ownership or memories associated with a product."
  },
  {
    id: 21,
    question: "Which emotion is most likely caused by repeated system errors?",
    options: {
      a: "Frustration",
      b: "Happiness",
      c: "Trust",
      d: "Excitement"
    },
    correctAnswer: "a",
    explanation: "When a system fails repeatedly and interrupts user flow without helpful paths out, users experience extreme frustration and loss of agency."
  },
  {
    id: 22,
    question: "Positive feedback messages can make users feel:",
    options: {
      a: "Encouraged",
      b: "Confused",
      c: "Ignored",
      d: "Threatened"
    },
    correctAnswer: "a",
    explanation: "Positive reinforcement, such as friendly confirmation messages or rewarding micro-animations, encourages the user, builds confidence, and fosters trust in the system."
  },
  {
    id: 23,
    question: "Which message is emotionally better for an error?",
    options: {
      a: '"You are wrong."',
      b: '"Invalid action."',
      c: '"Something went wrong. Please check your input and try again."',
      d: '"Failure."'
    },
    correctAnswer: "c",
    explanation: "An emotionally positive and supportive message avoids blaming the user directly ('You are wrong') and provides a constructive action step ('Please check and try again') to alleviate stress."
  },
  {
    id: 24,
    question: "Emotional interaction can improve usability by:",
    options: {
      a: "Making users feel comfortable and supported",
      b: "Hiding all functions",
      c: "Increasing system complexity",
      d: "Removing feedback"
    },
    correctAnswer: "a",
    explanation: "By acknowledging human feelings and providing a warm, responsive environment, users feel guided, valued, and less anxious during complex tasks."
  },
  {
    id: 25,
    question: "Which of the following is a negative emotional factor in HCI?",
    options: {
      a: "Confusing navigation",
      b: "Clear feedback",
      c: "Friendly interface",
      d: "Helpful instructions"
    },
    correctAnswer: "a",
    explanation: "Confusing navigation structures disorient users, spike cognitive load, and trigger anxiety and annoyance, which deteriorates the overall user experience."
  },
  {
    id: 26,
    question: "Which technology is often used to recognize facial emotions?",
    options: {
      a: "Computer vision",
      b: "Word processing",
      c: "Spreadsheet formulas",
      d: "File compression"
    },
    correctAnswer: "a",
    explanation: "Computer vision algorithms analyze real-time video or photo feeds to detect landmarks on a human face (like eyebrows, mouth shape, and eyes) to infer the user's emotion."
  },
  {
    id: 27,
    question: "Which of the following is an ethical concern in emotion-based HCI?",
    options: {
      a: "User privacy",
      b: "Screen size",
      c: "Font type only",
      d: "Battery charging"
    },
    correctAnswer: "a",
    explanation: "Detecting and analyzing human emotions exposes intimate personal states. Protecting the user's data privacy and preventing emotional manipulation are central ethical responsibilities."
  },
  {
    id: 28,
    question: "Why is privacy important in affective computing?",
    options: {
      a: "Emotional data can be sensitive personal information",
      b: "It increases file size",
      c: "It changes the keyboard layout",
      d: "It improves monitor resolution"
    },
    correctAnswer: "a",
    explanation: "Since emotions are deeply linked to personal thoughts, health, and vulnerabilities, emotional data is classified as highly sensitive biometric data that must be secured against unauthorized access."
  },
  {
    id: 29,
    question: "A system that changes its response when it detects user anger is an example of:",
    options: {
      a: "Emotion-aware interaction",
      b: "Manual calculation",
      c: "Static interface design",
      d: "File indexing"
    },
    correctAnswer: "a",
    explanation: "Emotion-aware interaction is when a system dynamically tracks user emotional states (like anger) and automatically alters its responses, interface tone, or offerings to support the user."
  },
  {
    id: 30,
    question: "Which of the following best describes empathy in HCI?",
    options: {
      a: "The system supports users in a considerate and helpful way",
      b: "The system ignores user needs",
      c: "The system deletes user data",
      d: "The system blocks all input"
    },
    correctAnswer: "a",
    explanation: "Empathy in HCI involves designing interfaces that behave compassionately—providing gentle error messages, adapting to frustration, acknowledging difficulties, and offering guidance when needed."
  },
  {
    id: 31,
    question: "Which interaction style may reduce user stress?",
    options: {
      a: "Clear instructions and supportive feedback",
      b: "Hidden buttons",
      c: "Sudden error sounds",
      d: "Complex menus"
    },
    correctAnswer: "a",
    explanation: "Supportive feedback and clear directions reduce anxiety by providing users with clear cognitive pathways and reassurance that they are on the right track."
  },
  {
    id: 32,
    question: "Which of the following is a possible input for emotion recognition?",
    options: {
      a: "Facial expression, speech, heart rate, and text",
      b: "Only monitor size",
      c: "Only printer model",
      d: "Only IP address"
    },
    correctAnswer: "a",
    explanation: "Multimodal emotion recognition systems combine physiological data (heart rate), audio data (speech properties), visual features (facial expression), and lexical cues (text sentiment) to achieve higher accuracy."
  },
  {
    id: 33,
    question: "Which field combines psychology, computer science, and design to improve user interaction?",
    options: {
      a: "Human-Computer Interaction",
      b: "Mechanical repair",
      c: "Accounting",
      d: "Civil engineering"
    },
    correctAnswer: "a",
    explanation: "Human-Computer Interaction (HCI) is inherently multidisciplinary, blending computer science (building systems), psychology (understanding users), and design (crafting interfaces)."
  },
  {
    id: 34,
    question: "Emotional feedback in HCI means:",
    options: {
      a: "The system provides responses that influence or reflect user emotions",
      b: "The system shuts down immediately",
      c: "The user cannot interact",
      d: "The computer ignores input"
    },
    correctAnswer: "a",
    explanation: "Emotional feedback involves the interface responding in a manner that addresses the user's emotional state, such as apologizing for system errors or celebrating achievements, thereby altering the user's emotional trajectory."
  },
  {
    id: 35,
    question: "Which of the following can increase user trust?",
    options: {
      a: "Consistent interface behavior",
      b: "Random error messages",
      c: "Unexpected changes",
      d: "Unclear warnings"
    },
    correctAnswer: "a",
    explanation: "Consistency in interface design helps users form accurate mental models, making behavior predictable. Predictability directly fosters psychological safety and user trust."
  },
  {
    id: 36,
    question: "Which design choice may create anxiety for users?",
    options: {
      a: "Time pressure and unclear instructions",
      b: "Simple navigation",
      c: "Friendly icons",
      d: "Clear confirmation messages"
    },
    correctAnswer: "a",
    explanation: "Artificial time constraints combined with ambiguous requirements prevent users from operating with comfort, leading directly to frustration and interface anxiety."
  },
  {
    id: 37,
    question: "In HCI, user frustration can be reduced by:",
    options: {
      a: "Giving clear feedback and easy recovery from errors",
      b: "Removing help options",
      c: "Making buttons hard to find",
      d: "Increasing unnecessary steps"
    },
    correctAnswer: "a",
    explanation: "When errors occur, immediate clear feedback (showing what went wrong) and clear recovery paths (e.g., 'Undo' or simple corrections) restore user agency and defuse frustration."
  },
  {
    id: 38,
    question: "Which of the following is the best goal of emotional interaction design?",
    options: {
      a: "To create meaningful, pleasant, and effective user experiences",
      b: "To make systems harder to use",
      c: "To reduce communication with users",
      d: "To ignore human emotions"
    },
    correctAnswer: "a",
    explanation: "The ultimate target of emotional interaction design is creating products that users don't just find functional, but actively enjoy and form positive connections with, increasing overall engagement."
  },
  {
    id: 39,
    question: "What is the primary focus of emotional interaction in interaction design?",
    options: {
      a: "Enhancing system performance through efficient algorithms",
      b: "Understanding how users’ emotions influence their interaction with technology",
      c: "Developing hardware components for better user interfaces",
      d: "Implementing security protocols in social media platforms"
    },
    correctAnswer: "b",
    explanation: "The core focus is understanding and optimizing the emotional dimensions of interaction—how user feelings (e.g., fear, joy, boredom) impact and are impacted by system workflows."
  },
  {
    id: 40,
    question: "Which of the following best describes ‘affective computing’?",
    options: {
      a: "Computing that focuses solely on data processing",
      b: "Designing systems that can recognize and respond to human emotions",
      c: "Developing algorithms for faster computation",
      d: "Creating databases for storing user information"
    },
    correctAnswer: "b",
    explanation: "Affective computing is research and technology that senses, processes, and simulates emotional states, enabling empathetic, context-aware human-machine dialogue."
  },
  {
    id: 41,
    question: "In Don Norman’s model of emotional design, which level is associated with the immediate, subconscious reactions to a product’s appearance?",
    options: {
      a: "Reflective level",
      b: "Behavioral level",
      c: "Visceral level",
      d: "Cognitive level"
    },
    correctAnswer: "c",
    explanation: "The visceral level concerns pre-cognitive, hardwired aesthetic reactions. It's the immediate 'wow' factor of visual beauty, touch, and sound."
  },
  {
    id: 42,
    question: "What is the role of ‘expressive interfaces’ in emotional design?",
    options: {
      a: "To minimize user interaction",
      b: "To convey emotions through design elements like colors and sounds",
      c: "To restrict user choices",
      d: "To increase the complexity of the interface"
    },
    correctAnswer: "b",
    explanation: "Expressive interfaces use sensory visual and auditory assets (like icons, soft sounds, custom typography, and animations) to signal feelings, responsiveness, and personality to the user."
  },
  {
    id: 43,
    question: "Which of the following is NOT a characteristic of annoying interfaces?",
    options: {
      a: "Excessive pop-up messages",
      b: "Slow response times",
      c: "Clear and intuitive navigation",
      d: "Intrusive advertisements"
    },
    correctAnswer: "c",
    explanation: "Clear and intuitive navigation is a hallmark of good UX design, minimizing friction, reducing cognitive load, and preventing annoyance."
  },
  {
    id: 44,
    question: "Which of the following is a characteristic of annoying interfaces?",
    options: {
      a: "Excessive pop-up messages",
      b: "Slow response times",
      c: "Intrusive advertisements",
      d: "All the mentioned"
    },
    correctAnswer: "d",
    explanation: "Annoying interfaces degrade user control and flow through unexpected interruptions (pop-ups), latency (slow speed), and visual clutter (ad spam)."
  },
  {
    id: 45,
    question: "What is ‘anthropomorphism’ in the context of interaction design?",
    options: {
      a: "Designing interfaces with human-like characteristics",
      b: "Creating abstract user interfaces",
      c: "Removing all human elements from design",
      d: "Focus solely on technical aspects of design"
    },
    correctAnswer: "a",
    explanation: "Anthropomorphism is the attribution of human traits, emotions, or intentions to non-human entities (e.g., using personal pronouns in voice assistants, or drawing faces on loading icons)."
  },
  {
    id: 46,
    question: "How can emotional design influence user behavior?",
    options: {
      a: "By making interfaces more complex",
      b: "By ignoring user preferences",
      c: "By evoking emotions that encourage certain actions",
      d: "By limiting user interaction"
    },
    correctAnswer: "c",
    explanation: "Positive emotions broaden a person's cognitive framework, increasing creativity and exploration, which can lead users to follow recommended behaviors and adopt products willingly."
  },
  {
    id: 47,
    question: "Which of the following is an example of affective computing in use?",
    options: {
      a: "A thermostat that adjusts temperature based on time of day",
      b: "A fitness app that changes its interface based on the user’s mood",
      c: "A calculator performing basic arithmetic",
      d: "All the mentioned"
    },
    correctAnswer: "d",
    explanation: "According to the quiz database key, all these options are considered here, though adaptive mood interfaces are the most direct classic representation of affective adaptation."
  },
  {
    id: 48,
    question: "What does the ‘reflective level’ in emotional design refer to?",
    options: {
      a: "Immediate reactions to a product’s appearance",
      b: "The usability and functionality of a product",
      c: "The user’s conscious thoughts and feelings about a product",
      d: "The technical specifications of a product"
    },
    correctAnswer: "c",
    explanation: "The reflective level is conscious, intellectualized interpretation. It deals with pride, self-identity, cultural value, and the stories users tell themselves about the product."
  },
  {
    id: 49,
    question: "Why is it important to consider emotions in interaction design?",
    options: {
      a: "Emotions have no impact on user experience",
      b: "Users prefer emotionless interfaces",
      c: "Emotions can significantly influence user satisfaction and engagement",
      d: "Emotional design increases development costs unnecessarily"
    },
    correctAnswer: "c",
    explanation: "Emotions shape memory retention, product loyalty, problem-solving abilities during usage, and general usability ratings, making them vital for design success."
  },
  {
    id: 50,
    question: "What is a key goal of emotional interaction in product design?",
    options: {
      a: "To reduce the number of features",
      b: "To improve emotional engagement and satisfaction",
      c: "To remove aesthetic considerations",
      d: "To focus only on system reliability"
    },
    correctAnswer: "b",
    explanation: "Improving emotional engagement and subjective satisfaction transforms products from simple utilities to pleasant, indispensable daily companions."
  },
  {
    id: 51,
    question: "What kind of emotional response is typically targeted at the behavioral level of design?",
    options: {
      a: "Aesthetic pleasure from appearance",
      b: "Cognitive reflection on product meaning",
      c: "Enjoyment and frustration during product use",
      d: "Ethical considerations of the product"
    },
    correctAnswer: "c",
    explanation: "Behavioral design is about usability and control. The primary emotional targets are maximizing user enjoyment/satisfaction and minimizing friction and frustration."
  },
  {
    id: 52,
    question: "Which of the following is true about users’ emotional responses?",
    options: {
      a: "All users respond to a product in the same emotional way",
      b: "Emotional responses are always logical and predictable",
      c: "Emotional responses vary based on context, experience, and individual traits",
      d: "Emotional responses are irrelevant in system usability testing"
    },
    correctAnswer: "c",
    explanation: "Emotions are subjective and contextual. Factors like culture, personality, age, past experience, and current mood ensure that emotional feedback varies between individuals."
  },
  {
    id: 53,
    question: "What is meant by ‘emotional attachment’ in interaction design?",
    options: {
      a: "When users forget to use the product",
      b: "When users form a bond with a product due to positive experiences",
      c: "When products are glued to a user’s workspace",
      d: "When users complain about the product"
    },
    correctAnswer: "b",
    explanation: "Emotional attachment describes the psychological bond users form with devices or applications over time due to consistent support, personal expression, and positive memories."
  },
  {
    id: 54,
    question: "Which design element can enhance positive emotional interaction?",
    options: {
      a: "Long loading times",
      b: "Abrupt error messages",
      c: "Friendly, conversational tone in messages",
      d: "Dark, cluttered interfaces"
    },
    correctAnswer: "c",
    explanation: "A conversational, warm, and supportive copywriting style reduces system coldness and humanizes the computer's interaction with the user."
  },
  {
    id: 55,
    question: "How can humor be effectively used in emotional interaction design?",
    options: {
      a: "As a distraction from poor usability",
      b: "To lighten user frustration and make interfaces more engaging",
      c: "To replace essential functionality",
      d: "To mock user errors"
    },
    correctAnswer: "b",
    explanation: "Used appropriately, humor (like Easter eggs or playful error icons) defuses tension, reduces stress in problematic states, and projects a welcoming personality."
  },
  {
    id: 56,
    question: "Why is it important to balance emotions in design?",
    options: {
      a: "Overly emotional interfaces are always better",
      b: "Neutral interfaces are universally preferred",
      c: "Too much emotion can overwhelm or annoy users",
      d: "Emotions do not affect user perception of functionality"
    },
    correctAnswer: "c",
    explanation: "Over-the-top emotional feedback (e.g. constant celebration animations or hyperactive alerts) can quickly become intrusive, distracting, and counterproductive to user focus."
  },
  {
    id: 57,
    question: "What is a typical problem with interfaces that ignore emotional design?",
    options: {
      a: "They consume more processing power",
      b: "They are more secure",
      c: "They fail to engage users meaningfully",
      d: "They are easier to maintain"
    },
    correctAnswer: "c",
    explanation: "Without emotional design considerations, interfaces feel sterile, mechanical, and rigid, leading to high abandonment rates and lack of user loyalty."
  },
  {
    id: 58,
    question: "Which of the following would be an example of negative emotional interaction?",
    options: {
      a: "A helpful chatbot with a friendly tone",
      b: "An app that celebrates milestones with animations",
      c: "An interface with constant, irrelevant pop-ups and alerts",
      d: "A weather app that uses icons to represent moods"
    },
    correctAnswer: "c",
    explanation: "Interruption-driven designs (unsolicited popups and alert fatigue) violate user autonomy and attention, directly fostering irritation and annoyance."
  },
  {
    id: 59,
    question: "How does color affect emotional interaction in interface design?",
    options: {
      a: "It only affects visual accessibility",
      b: "It plays a minor technical role",
      c: "It influences mood, attention, and emotional reaction",
      d: "It should be used randomly to avoid bias"
    },
    correctAnswer: "c",
    explanation: "Color evokes immediate visceral and cultural responses, altering mood (e.g. blue for calm, red for warning) and directing user attention to critical paths."
  },
  {
    id: 60,
    question: "What is the primary goal of emotional interaction design?",
    options: {
      a: "Strictly adhering to technical specifications without user research",
      b: "Minimizing all forms of user feedback to reduce cognitive load",
      c: "Purely functional and utilitarian design",
      d: "Designing interfaces that evoke feelings and create a positive user experience"
    },
    correctAnswer: "d",
    explanation: "The highest goal of emotional design is aligning usability with human affect, ensuring systems feel responsive, pleasant, helpful, and emotionally positive."
  },
  {
    id: 61,
    question: "According to Donald Norman, what are the three levels of emotional design?",
    options: {
      a: "Cognitive, Affective, Conative",
      b: "Visceral, Behavioral, Reflective",
      c: "Sensory, Motor, Perceptual",
      d: "Immediate, Delayed, Subconscious"
    },
    correctAnswer: "b",
    explanation: "Donald Norman defines three levels: Visceral (appearance), Behavioral (usability/performance), and Reflective (personal meaning and self-identity)."
  },
  {
    id: 62,
    question: "In emotional design, what does the ‘visceral’ level refer to?",
    options: {
      a: "It is primarily about the product’s efficiency and usability",
      b: "It’s the gut-level, immediate reaction to a product’s appearance",
      c: "It’s purely about aesthetics and visual appeal",
      d: "It concerns the user’s conscious reasoning about the product’s value"
    },
    correctAnswer: "b",
    explanation: "Visceral level is pre-cognitive, representing subconscious biological responses to physical styling, material, and look of a product."
  },
  {
    id: 63,
    question: "What characterizes the ‘reflective’ level of emotional design?",
    options: {
      a: "The user’s self-reflection and interpretation of the product’s meaning",
      b: "The efficiency and effectiveness of using the product to accomplish goals",
      c: "The intuitive and immediate physical response to the product’s shape",
      d: "The overall cost of the product compared to its competitors"
    },
    correctAnswer: "a",
    explanation: "Reflective level is the highest level of cognitive processing where users form intellectualized evaluations about self-image, memories, prestige, and product meaning."
  },
  {
    id: 64,
    question: "The ‘behavioral’ level of emotional design focuses on:",
    options: {
      a: "Enhancing user satisfaction through efficient and enjoyable use",
      b: "Encouraging users to share their experiences on social media",
      c: "Creating visually appealing interfaces",
      d: "Reducing the number of features to simplify the learning curve"
    },
    correctAnswer: "a",
    explanation: "Behavioral design is about usability, responsiveness, and performance—the feelings of control and pleasure during active product utilization."
  },
  {
    id: 65,
    question: "How can designers intentionally evoke positive emotions in users through interactive design?",
    options: {
      a: "By using only black and white colors to reduce visual complexity",
      b: "By incorporating elements like humor, personality, and surprise into the interface",
      c: "By creating a cold, impersonal, and purely functional interface",
      d: "By strictly limiting user interactions to prevent emotional reactions"
    },
    correctAnswer: "b",
    explanation: "Designing expressive interfaces with features like humor, visual rewards, soft transitions, and charming micro-copy evoke positive user affect and build empathy."
  },
  {
    id: 66,
    question: "Why is focusing on emotional interaction beneficial for product success?",
    options: {
      a: "It ensures that all users complete tasks in the shortest possible time",
      b: "It significantly reduces the development costs of the product",
      c: "It allows for the removal of all forms of user support and documentation",
      d: "It helps users feel more comfortable, confident, and engaged with the system, leading to greater adoption and loyalty"
    },
    correctAnswer: "d",
    explanation: "When an interface respects and responds to human feelings, it reduces stress, increases confidence, and builds long-term brand loyalty and adoption."
  },
  {
    id: 67,
    question: "How can effective feedback contribute to positive emotional interaction?",
    options: {
      a: "By using only complex jargon and technical terms in feedback",
      b: "By providing vague and ambiguous error messages",
      c: "By offering encouraging messages, positive sounds, and subtle animations for successful actions",
      d: "By making the system unresponsive to user input to create suspense"
    },
    correctAnswer: "c",
    explanation: "Reinforcing positive actions with rewards—like friendly status prompts, sound clips, or subtle sparks—promotes user encouragement and builds positive loops."
  },
  {
    id: 68,
    question: "User emotional responses to an interface are highly subjective and can be influenced by:",
    options: {
      a: "The size of the development team responsible for the product",
      b: "The number of features available in the software",
      c: "Cultural background, personal experiences, and individual personality",
      d: "The system’s programming language and database architecture"
    },
    correctAnswer: "c",
    explanation: "User affect is highly context-dependent, varied by individual factors like background culture, demographics, moods, and personality traits."
  },
  {
    id: 69,
    question: "In what way can ‘flow’ state and a sense of mastery be integrated into emotional design?",
    options: {
      a: "By offering a sense of accomplishment, control, and delight through intuitive and rewarding interactions",
      b: "By designing interfaces that are so complex they require extensive training",
      c: "By creating a sense of frustration to challenge users to learn more",
      d: "By frequently interrupting the user with irrelevant notifications"
    },
    correctAnswer: "a",
    explanation: "Flow state is reached when interactions are smooth, rewarding, and balanced in challenge, leaving the user with a positive feeling of mastery and accomplishment."
  },
  {
    id: 70,
    question: "What does the acronym WIMP stand for in user interface design?",
    options: {
      a: "Windows, Icons, Menus, Pointer",
      b: "Web, Internet, Multimedia, Protocol",
      c: "Windows, Input, Memory, Processing",
      d: "Widgets, Interfaces, Modes, Pages"
    },
    correctAnswer: "a",
    explanation: "WIMP stands for Windows, Icons, Menus, and Pointer—the foundational interaction style of standard modern graphical interfaces since the 1980s."
  },
  {
    id: 71,
    question: "Which of the following is a characteristic of direct manipulation interfaces?",
    options: {
      a: "Use of command-line inputs",
      b: "Immediate feedback and reversible actions",
      c: "Reliance on textual descriptions",
      d: "Complex syntax requirements"
    },
    correctAnswer: "b",
    explanation: "Direct manipulation interfaces (like dragging files to a trash icon) rely on continuous representation of objects, rapid/incremental physical actions, and immediately visible/reversible effects."
  },
  {
    id: 72,
    question: "In the context of user interfaces, what is a ‘natural user interface’ (NUI)?",
    options: {
      a: "An interface that uses only natural language processing",
      b: "An interface that requires no learning curve",
      c: "An interface that leverages intuitive actions like touch and gestures",
      d: "An interface that mimics natural environments"
    },
    correctAnswer: "c",
    explanation: "A Natural User Interface (NUI) allows users to interact using everyday human movements and gestures (like tapping, pinching to zoom, or body tracking) rather than artificial controls."
  },
  {
    id: 73,
    question: "Which interface type is primarily text-based and requires users to input commands?",
    options: {
      a: "Graphical User Interface (GUI)",
      b: "Command Line Interface (CLI)",
      c: "Natural User Interface (NUI)",
      d: "Voice User Interface (VUI)"
    },
    correctAnswer: "b",
    explanation: "Command Line Interfaces (CLIs) are entirely textual. Users command the system by typing exact syntax commands via keyboard, which requires high recall memory."
  },
  {
    id: 74,
    question: "What is a key advantage of graphical user interfaces over command-line interfaces?",
    options: {
      a: "Faster processing speed",
      b: "Lower memory usage",
      c: "More intuitive interaction through visual elements",
      d: "Greater security features"
    },
    correctAnswer: "c",
    explanation: "GUIs reduce cognitive load by relying on recognition rather than recall, using visual representations like buttons, icons, and menus to show what actions are possible."
  },
  {
    id: 75,
    question: "Which of the following is NOT typically considered a user interface style?",
    options: {
      a: "Command Line Interface",
      b: "Graphical User Interface",
      c: "Haptic interfaces",
      d: "Database Management Interface"
    },
    correctAnswer: "d",
    explanation: "A Database Management Interface (like SQL schemas) is a back-end system tool, not a human-facing interface interaction style like CLI, GUI, or haptics."
  },
  {
    id: 76,
    question: "What is the primary goal of user interface design in interaction design?",
    options: {
      a: "To create aesthetically pleasing layouts",
      b: "To ensure users can interact with systems effectively and efficiently",
      c: "To incorporate as many features as possible",
      d: "To minimize the use of colors and graphics"
    },
    correctAnswer: "b",
    explanation: "Interface design aims to establish clear channels of dialogue between users and systems to support task completion with minimal error and maximum efficiency."
  },
  {
    id: 77,
    question: "Which term describes the consistency of user interface elements across different parts of an application?",
    options: {
      a: "Affordance",
      b: "Feedback",
      c: "Mapping",
      d: "Consistency"
    },
    correctAnswer: "d",
    explanation: "Consistency ensures that similar tasks use similar operations and elements, reducing the user's need to learn new rules for different parts of an application."
  },
  {
    id: 78,
    question: "In interface design, what does ‘affordance’ refer to?",
    options: {
      a: "The cost of implementing a feature",
      b: "The perceived and actual properties of an object that determine how it could possibly be used",
      c: "The feedback provided after an action",
      d: "The mapping between controls and their effects"
    },
    correctAnswer: "b",
    explanation: "Affordance (popularized by Norman in design) represents visual or structural clues that tell a user how an object behaves (e.g. a physical button invites pushing)."
  },
  {
    id: 79,
    question: "Which of the following is an example of a multimodal interface?",
    options: {
      a: "A text-only command-line interface",
      b: "A GUI that uses only mouse input",
      c: "A system that combines voice commands and touch input",
      d: "An interface that relies solely on keyboard shortcuts"
    },
    correctAnswer: "c",
    explanation: "Multimodal interfaces process inputs from multiple human modalities (e.g., speech, touch, gaze, gestures) to make interaction natural and flexible."
  },
  {
    id: 80,
    question: "Which interface style is most commonly used in operating systems like Windows and macOS?",
    options: {
      a: "Command Line Interface",
      b: "Form-Fill Interface",
      c: "Graphical User Interface",
      d: "Voice User Interface"
    },
    correctAnswer: "c",
    explanation: "Standard desktop systems rely heavily on Graphical User Interfaces (GUIs), manipulating windows, icons, pointer coordinates, and folder directories."
  },
  {
    id: 81,
    question: "What is the primary benefit of using a Voice User Interface (VUI)?",
    options: {
      a: "It reduces storage space",
      b: "It allows hands-free and eyes-free interaction",
      c: "It eliminates the need for internet access",
      d: "It is more visually appealing"
    },
    correctAnswer: "b",
    explanation: "VUIs enable users to operate systems using spoken language, freeing their hands and eyes for secondary tasks (e.g., driving, cooking, or accessibility needs)."
  },
  {
    id: 82,
    question: "What is a common drawback of gesture-based interfaces?",
    options: {
      a: "They are not compatible with mobile devices",
      b: "They typically require high internet speeds",
      c: "They may lack precision and can be misinterpreted",
      d: "They are outdated and rarely used"
    },
    correctAnswer: "c",
    explanation: "Since gesture-based interactions rely on spatial sensors or cameras, they can suffer from recognition latency, lack of tactile feedback, and misinterpretation of background movements."
  },
  {
    id: 83,
    question: "Which term refers to how well the parts of a user interface guide the user toward correct interactions?",
    options: {
      a: "Mapping",
      b: "Affordance",
      c: "Visibility",
      d: "Feedback"
    },
    correctAnswer: "a",
    explanation: "Good mapping represents a clear, natural layout relationship between controls and their resultant actions (e.g. steering wheel turning wheels of a car)."
  },
  {
    id: 84,
    question: "What does ‘feedback’ in interface design refer to?",
    options: {
      a: "Suggestions from users",
      b: "Evaluation metrics",
      c: "The system’s response to a user’s action",
      d: "The cost of interface development"
    },
    correctAnswer: "c",
    explanation: "Feedback is the immediate sending back of information to the user about what action has been done and what has been accomplished (e.g. click noises, progress spinners)."
  },
  {
    id: 85,
    question: "A system where physical objects are used to represent and control digital information is known as a:",
    options: {
      a: "Command line interface",
      b: "Tangible user interface",
      c: "Graphical user interface",
      d: "Web-based interface"
    },
    correctAnswer: "b",
    explanation: "Tangible User Interfaces (TUIs) give physical form to digital information, allowing users to physically hold, slide, or rotate real-world items to manipulate digital data."
  },
  {
    id: 86,
    question: "What is a ‘form fill-in’ interface?",
    options: {
      a: "A command-based interface for developers",
      b: "A graphical interface used for media creation",
      c: "An interface that uses structured fields for user input",
      d: "A touch-based interface for drawing applications"
    },
    correctAnswer: "c",
    explanation: "Form fill-in interfaces are structured grids (like registration pages or survey forms) where users input text, toggle checklists, or select drop-downs to enter data."
  },
  {
    id: 87,
    question: "Which of these best describes a ‘ubiquitous interface’?",
    options: {
      a: "One that is only available in mobile devices",
      b: "An interface available in a specific location",
      c: "An interface embedded seamlessly in the environment",
      d: "An outdated interface style"
    },
    correctAnswer: "c",
    explanation: "Ubiquitous (or pervasive) computing refers to interfaces woven into the environment (smart walls, smart lights, smart mirrors) so they are present everywhere without feeling like distinct devices."
  },
  {
    id: 88,
    question: "In interface design, what is ‘mapping’?",
    options: {
      a: "Creating visual maps in the interface",
      b: "The relationship between controls and their effects",
      c: "Storing user inputs",
      d: "Tracking user activity"
    },
    correctAnswer: "b",
    explanation: "Mapping is the design principle linking physical or digital controls to their real-world consequences in a direct, logical, and expected way."
  },
  {
    id: 89,
    question: "In interactive design, what broadly defines an ‘interface’?",
    options: {
      a: "The underlying code and programming languages",
      b: "The graphical elements that are purely aesthetic",
      c: "The point of interaction between a user and a system",
      d: "The physical hardware components of a device"
    },
    correctAnswer: "c",
    explanation: "Broadly, an interface is the boundary zone—the hardware and software components—where a human and a digital system meet, communicate, and transfer information."
  },
  {
    id: 90,
    question: "Which type of interface typically requires users to memorize commands and syntax?",
    options: {
      a: "Gesture-based interfaces",
      b: "Graphical user interfaces (GUIs)",
      c: "Command-line interfaces (CLIs)",
      d: "Voice user interfaces (VUIs)"
    },
    correctAnswer: "c",
    explanation: "CLIs rely heavily on user recall rather than recognition, requiring exact commands, syntax flags, and directories to be memorized to use the system."
  },
  {
    id: 91,
    question: "What is a defining characteristic of Graphical User Interfaces (GUIs)?",
    options: {
      a: "Emphasis on text-based menus and typed commands",
      b: "Use of physical gestures without any visual feedback",
      c: "Reliance on spoken language for all interactions",
      d: "Interaction through direct manipulation of visual objects and metaphors"
    },
    correctAnswer: "d",
    explanation: "GUIs represent data using visual analogies (like folders, trash cans, and desktops) that the user directly clicks, drags, or clicks on via point-and-click tools."
  },
  {
    id: 92,
    question: "A primary advantage of Voice User Interfaces (VUIs) is that they:",
    options: {
      a: "Provide detailed visual feedback for every user action",
      b: "Require minimal visual attention, allowing hands-free operation",
      c: "Are ideal for complex data visualization and manipulation",
      d: "Necessitate a high level of technical proficiency to operate"
    },
    correctAnswer: "b",
    explanation: "VUIs use auditory pathways, enabling users to receive and provide input in contexts where eyes and hands are busy (e.g. driving, smart home assistants)."
  },
  {
    id: 93,
    question: "Which principle is most crucial for effective interface design?",
    options: {
      a: "Designing for consistency, clarity, and ease of learning and use",
      b: "Using complex animations and transitions for every interaction",
      c: "Providing as many features as possible on a single screen",
      d: "Focusing solely on the aesthetic appeal, regardless of functionality"
    },
    correctAnswer: "a",
    explanation: "User satisfaction and efficiency are optimized when interfaces are consistent, clear, accessible, and fast to learn."
  },
  {
    id: 94,
    question: "What defines a gesture-based interface?",
    options: {
      a: "They communicate exclusively through haptic feedback",
      b: "They are always less intuitive than GUIs",
      c: "They are limited to text input and output",
      d: "They rely on users performing physical movements to control the system"
    },
    correctAnswer: "d",
    explanation: "Gesture-based systems interpret physical movements (using cameras, accelerometers, or spatial trackers) to trigger system inputs (like swipe-to-scroll, or VR movements)."
  },
  {
    id: 95,
    question: "What significantly contributes to the learnability of an interface?",
    options: {
      a: "The number of developers involved in building the interface",
      b: "The consistency of design elements and interaction patterns",
      c: "The use of complex, non-standard terminology for all labels",
      d: "The hardware specifications of the device running the interface"
    },
    correctAnswer: "b",
    explanation: "Learnability increases when an interface uses predictable design conventions and vocabulary that align with the user's previous digital experiences."
  },
  {
    id: 96,
    question: "Which type of interface is designed for continuous, often unobtrusive interaction, typically worn on the user’s body?",
    options: {
      a: "Large-scale public displays",
      b: "Virtual reality (VR) headsets",
      c: "Desktop operating systems",
      d: "Wearable interfaces"
    },
    correctAnswer: "d",
    explanation: "Wearable interfaces (smartwatches, smart rings, fitness bands) are physically carried on the body, prioritizing glanceable information and low-attention alerts."
  },
  {
    id: 97,
    question: "Why is effective feedback crucial in interface design?",
    options: {
      a: "To make interfaces visually cluttered with excessive information",
      b: "To replace all user input with automated system decisions",
      c: "To delay user actions by requiring multiple confirmations",
      d: "To ensure that users receive immediate and clear responses to their actions"
    },
    correctAnswer: "d",
    explanation: "Immediate feedback prevents users from repeating actions, decreases anxiety, and confirms that the system has registered their input."
  },
  {
    id: 98,
    question: "A core aspect of designing effective interfaces involves:",
    options: {
      a: "Making interfaces complex and challenging to encourage advanced skills",
      b: "Prioritizing developer convenience over user experience",
      c: "Understanding the target users’ needs, abilities, and context of use",
      d: "Designing for the average user, ignoring all outliers"
    },
    correctAnswer: "c",
    explanation: "User-Centered Design (UCD) mandates that interface structures align directly with user cognitive capacity, tasks, and environments."
  },
  {
    id: 99,
    question: "What is a significant practical advantage of Voice User Interfaces (VUIs) over screen-based interfaces for certain contexts?",
    options: {
      a: "Their suitability for tasks requiring precise spatial manipulation",
      b: "Providing an infinite number of simultaneous interaction pathways",
      c: "Allowing users to interact without requiring visual attention or physical input from hands",
      d: "Their ability to display highly detailed 3D graphics"
    },
    correctAnswer: "c",
    explanation: "VUIs excel in eyes-busy, hands-busy scenarios by shifting interaction from visual/tactile channels to spoken natural language."
  },
  {
    id: 100,
    question: "What is a key defining characteristic that distinguishes wearable interfaces from other types of interfaces?",
    options: {
      a: "They always present a fully immersive virtual environment to the user",
      b: "Their primary purpose is to display large amounts of complex data on a fixed screen",
      c: "They replace all physical interaction with gesture-based commands",
      d: "They are integrated into clothing or accessories and offer continuous, often subtle interaction"
    },
    correctAnswer: "d",
    explanation: "Wearables are worn on the body, offering continuous sensing and micro-interactions that integrate naturally with daily activity."
  },
  {
    id: 101,
    question: "What role does ‘consistency’ play in making interfaces effective and user-friendly?",
    options: {
      a: "Designing interaction patterns that are predictable and behave similarly across the system",
      b: "Implementing different visual styles for every new feature",
      c: "Minimizing choices to only one option per screen",
      d: "Relying heavily on hidden menus and gestures that users must discover"
    },
    correctAnswer: "a",
    explanation: "Consistency allows users to transfer skills from one part of the system to another, accelerating learnability and building confidence."
  },
  {
    id: 102,
    question: "Which of the following is NOT a core activity in the interaction design process?",
    options: {
      a: "Identifying needs and establishing requirements",
      b: "Developing alternative designs",
      c: "Coding the final product",
      d: "Evaluating the designs"
    },
    correctAnswer: "c",
    explanation: "In interaction design, coding is the software engineering implementation phase. The design process focuses on requirements, prototyping alternatives, and UX evaluation."
  },
  {
    id: 103,
    question: "What distinguishes a conceptual model from a physical interface?",
    options: {
      a: "It includes design patterns",
      b: "It explains how users understand and interact with the system",
      c: "It only refers to technical implementation",
      d: "It shows branding elements"
    },
    correctAnswer: "b",
    explanation: "A conceptual model is the high-level explanation of how a system is organized and operates, shaping the user's mental model of the product."
  },
  {
    id: 104,
    question: "Which of the following is NOT a usability goal?",
    options: {
      a: "Efficiency",
      b: "Memorability",
      c: "Profitability",
      d: "Learnability"
    },
    correctAnswer: "c",
    explanation: "Usability goals focus on user capabilities: Effectiveness, Efficiency, Safety, Utility, Learnability, and Memorability. Profitability is a business goal."
  },
  {
    id: 105,
    question: "What is an example of poor mapping in an interface?",
    options: {
      a: "A light switch located next to the door",
      b: "A stove with knobs aligned to burners",
      c: "A volume button that increases volume when pressed upward",
      d: "A remote where the left arrow increases volume"
    },
    correctAnswer: "d",
    explanation: "Left arrows mapping to increase/volume-up violates spatial mapping expectations (where right or up correlates with raising parameters)."
  },
  {
    id: 106,
    question: "Which of the following is an example of a tangible user interface?",
    options: {
      a: "A touchscreen",
      b: "A physical knob controlling digital volume",
      c: "A voice-activated speaker",
      d: "A stylus used to draw on a tablet"
    },
    correctAnswer: "b",
    explanation: "A physical knob used to dial digital settings directly links physical affordance manipulation to digital state changes, representing a TUI."
  },
  {
    id: 107,
    question: "What is the purpose of consistency in interface design?",
    options: {
      a: "To limit user options",
      b: "To reduce the number of features",
      c: "To help users predict and learn system behavior",
      d: "To restrict accessibility"
    },
    correctAnswer: "c",
    explanation: "Consistency helps users predict behaviour based on previous knowledge, drastically lowering learning curves and errors."
  },
  {
    id: 108,
    question: "Which of the following is considered a user-centered design activity?",
    options: {
      a: "Writing code before testing",
      b: "Asking users to debug the system",
      c: "Involving users throughout the design and development process",
      d: "Designing based on developer preferences"
    },
    correctAnswer: "c",
    explanation: "User-Centered Design involves real users throughout analysis, requirement gathering, testing, and iterations to ensure the product solves user problems."
  },
  {
    id: 109,
    question: "A simplification of an HCI phenomenon is intended to:",
    options: {
      a: "Make it easier for designers to predict and evaluate alternative designs",
      b: "Ubiquitous computing",
      c: "Relevant to the design and evaluation of interactive products",
      d: "Information processing that explains how the mind"
    },
    correctAnswer: "a",
    explanation: "Simplifying HCI phenomena helps designers model user behavior, making it easier to predict and evaluate how alternative designs will perform in practice."
  },
  {
    id: 110,
    question: "What does HCI stand for?",
    options: {
      a: "Human-Computer Interface",
      b: "Human-Centered Interaction",
      c: "Human-Computer Interaction",
      d: "Human-Communication Interface"
    },
    correctAnswer: "c",
    explanation: "HCI stands for Human-Computer Interaction, which is the study of how people interact with computers and to what extent computers are or are not developed for successful interaction with human beings."
  },
  {
    id: 111,
    question: "Which of the following is NOT a goal of HCI?",
    options: {
      a: "Improving usability",
      b: "Enhancing user experience",
      c: "Increasing system speed",
      d: "Ensuring safety"
    },
    correctAnswer: "c",
    explanation: "Increasing raw system speed is a hardware or software engineering optimization goal, whereas HCI focuses on goals related to human use, such as usability, user experience, and safety."
  },
  {
    id: 112,
    question: "What is the term for how easily a user can learn to use a system?",
    options: {
      a: "Memorability",
      b: "Learnability",
      c: "Efficiency",
      d: "Satisfaction"
    },
    correctAnswer: "b",
    explanation: "Learnability is a key usability attribute that measures how easy it is for users to accomplish basic tasks the first time they encounter the design."
  },
  {
    id: 113,
    question: "Which HCI principle refers to the system providing feedback to user actions?",
    options: {
      a: "Consistency",
      b: "Visibility",
      c: "Flexibility",
      d: "Error prevention"
    },
    correctAnswer: "b",
    explanation: "Visibility (specifically visibility of system status) ensures that the system keeps users informed about what is going on through appropriate feedback within a reasonable time."
  },
  {
    id: 114,
    question: "What does \"UX\" stand for in design?",
    options: {
      a: "User Experience",
      b: "User Example",
      c: "Universal Experience",
      d: "User Execution"
    },
    correctAnswer: "a",
    explanation: "\"UX\" stands for User Experience, which encompasses all aspects of the end-user's interaction with the company, its services, and its products."
  },
  {
    id: 115,
    question: "Which evaluation method involves observing users interacting with a system?",
    options: {
      a: "Heuristic Evaluation",
      b: "Usability Testing",
      c: "Cognitive Walkthrough",
      d: "Think-Aloud Protocol"
    },
    correctAnswer: "b",
    explanation: "Usability testing refers to evaluating a product or service by testing it with representative users to observe how they interact with it."
  },
  {
    id: 116,
    question: "Which law states that the time to acquire a target is a function of distance and size?",
    options: {
      a: "Fitts’ Law",
      b: "Hick’s Law",
      c: "Miller’s Law",
      d: "Gestalt Law"
    },
    correctAnswer: "a",
    explanation: "Fitts' Law is a predictive model that states the time required to rapidly move to a target area is a function of the ratio between the distance to the target and the width of the target."
  },
  {
    id: 117,
    question: "What is the term for an interface that users can interact with using touch?",
    options: {
      a: "GUI",
      b: "TUI (Tangible User Interface)",
      c: "NUI (Natural User Interface)",
      d: "Touchscreen UI"
    },
    correctAnswer: "d",
    explanation: "A touchscreen UI is a visual display that can detect the presence and location of a touch within the display area."
  },
  {
    id: 118,
    question: "Which design approach focuses on users' needs and behaviors?",
    options: {
      a: "User-Centered Design",
      b: "System-Centered Design",
      c: "Activity-Centered Design",
      d: "Data-Centered Design"
    },
    correctAnswer: "a",
    explanation: "User-Centered Design (UCD) is an iterative design process in which designers focus on the users and their needs in each phase of the design process."
  },
  {
    id: 119,
    question: "Usability in HCI primarily refers to:",
    options: {
      a: "How visually appealing a system is",
      b: "How easily and efficiently users can achieve their goals",
      c: "How much storage space a system uses",
      d: "How many features a system has"
    },
    correctAnswer: "b",
    explanation: "Usability is a measure of how well a specific user in a specific context can start, learn, and use a product to achieve their goals effectively, efficiently, and satisfactorily."
  },
  {
    id: 120,
    question: "Which of the following is NOT a usability metric?",
    options: {
      a: "Effectiveness",
      b: "Efficiency",
      c: "Aesthetics",
      d: "Satisfaction"
    },
    correctAnswer: "c",
    explanation: "The core usability metrics defined by ISO 9241-11 are effectiveness, efficiency, and satisfaction. Aesthetics is a visual design metric, not a core usability metric."
  },
  {
    id: 121,
    question: "What does \"WIMP\" stand for in interface design?",
    options: {
      a: "Windows, Icons, Menus, Pointers",
      b: "Web, Input, Mouse, Pointer",
      c: "Widgets, Interface, Menus, Pages",
      d: "Windows, Interaction, Mouse, Pages"
    },
    correctAnswer: "a",
    explanation: "WIMP stands for Windows, Icons, Menus, and Pointers. It represents the style of graphical user interface (GUI) common on desktop computers."
  },
  {
    id: 122,
    question: "Which type of interface allows voice commands?",
    options: {
      a: "GUI",
      b: "VUI (Voice User Interface)",
      c: "CLI",
      d: "TUI"
    },
    correctAnswer: "b",
    explanation: "A Voice User Interface (VUI) allows people to use voice input and commands to interact with devices and computers."
  },
  {
    id: 123,
    question: "Which law predicts that more choices increase decision time?",
    options: {
      a: "Fitts’ Law",
      b: "Hick’s Law",
      c: "Miller’s Law",
      d: "Pareto Principle"
    },
    correctAnswer: "b",
    explanation: "Hick's Law (or the Hick-Hyman Law) describes the time it takes for a person to make a decision as a result of the possible choices they have: increasing the number of choices will logarithmically increase the decision time."
  },
  {
    id: 124,
    question: "The Gulf of Execution refers to:",
    options: {
      a: "The gap between user intentions and the system's feedback",
      b: "The gap between user goals and the actions needed to achieve them",
      c: "The gap between different users' expectations",
      d: "The time it takes to execute a task"
    },
    correctAnswer: "b",
    explanation: "The Gulf of Execution is the difference between the intentions of the user and the allowable actions configured by the system. It is how hard it is to figure out how to perform an action."
  },
  {
    id: 125,
    question: "What is the term for unexpected system behavior that confuses users?",
    options: {
      a: "Error",
      b: "Bug",
      c: "Affordance",
      d: "Gulf of Execution"
    },
    correctAnswer: "d",
    explanation: "In Donald Norman's model, a wide Gulf of Execution (or Gulf of Evaluation) creates barriers where unexpected or counterintuitive behaviors confuse the user trying to perform a task."
  },
  {
    id: 126,
    question: "An example of a wide Gulf of Execution is:",
    options: {
      a: "Clicking a clearly labeled “Save” button to save a file",
      b: "A user struggling to find the “Print” function hidden in a submenu",
      c: "Seeing a progress bar after uploading a file",
      d: "Receiving a confirmation message after deleting a document"
    },
    correctAnswer: "b",
    explanation: "When a function (like Print) is hidden deep inside menus, there is a large gap between the user's goal (printing) and the physical actions needed to accomplish it."
  },
  {
    id: 127,
    question: "Which of the following increases the Gulf of Execution?",
    options: {
      a: "Clear labeling of controls",
      b: "Intuitive menu layouts",
      c: "Confusing or inconsistent interface",
      d: "Tooltips and help messages"
    },
    correctAnswer: "c",
    explanation: "A confusing or inconsistent interface makes it difficult for users to map their goals to the appropriate actions, thus increasing the Gulf of Execution."
  },
  {
    id: 128,
    question: "Reducing the Gulf of Execution involves:",
    options: {
      a: "Providing immediate system feedback",
      b: "Making system actions match user expectations",
      c: "Preventing errors through confirmation dialogs",
      d: "Adding advanced features for expert users"
    },
    correctAnswer: "b",
    explanation: "To bridge the Gulf of Execution, designers should ensure that the controls and actions available on the interface match the user's mental model and expectations."
  },
  {
    id: 129,
    question: "Who introduced the concepts of Gulf of Execution and Gulf of Evaluation?",
    options: {
      a: "Ben Shneiderman",
      b: "Jakob Nielsen",
      c: "Donald Norman",
      d: "Alan Cooper"
    },
    correctAnswer: "c",
    explanation: "Donald Norman introduced these concepts in his books, notably 'The Design of Everyday Things', to explain the challenges in human-machine interaction."
  },
  {
    id: 130,
    question: "Which evaluation method relies on experts reviewing an interface?",
    options: {
      a: "Usability Testing",
      b: "Heuristic Evaluation",
      c: "Think-Aloud Protocol",
      d: "A/B Testing"
    },
    correctAnswer: "b",
    explanation: "Heuristic evaluation is a usability inspection method where one or more usability experts evaluate an interface against a set of recognized usability principles (heuristics)."
  },
  {
    id: 131,
    question: "Which principle suggests that users prefer systems that match their mental models?",
    options: {
      a: "Consistency",
      b: "Affordance",
      c: "Mapping",
      d: "Feedback"
    },
    correctAnswer: "c",
    explanation: "Mapping refers to the relationship between controls and their movements, and how they correspond to the physical actions or system states. Good mapping aligns with users' mental models."
  },
  {
    id: 132,
    question: "Which of the following is an example of good mapping?",
    options: {
      a: "A stove with knobs arranged in the same layout as the burners",
      b: "A menu where “Save” is hidden under “File → Export”",
      c: "A button labeled “X” without any tooltip",
      d: "A remote control with all buttons of the same size and shape"
    },
    correctAnswer: "a",
    explanation: "A spatial layout of knobs that corresponds directly to the spatial layout of burners is a classic example of good, natural mapping."
  },
  {
    id: 133,
    question: "Poor mapping can lead to:",
    options: {
      a: "Faster task completion",
      b: "User confusion and errors",
      c: "Better memorability",
      d: "Enhanced system feedback"
    },
    correctAnswer: "b",
    explanation: "When controls do not align naturally with expectations, users have to exert extra cognitive effort, leading to confusion, slower task completion, and errors."
  },
  {
    id: 134,
    question: "Which of the following is an example of poor mapping in software?",
    options: {
      a: "Dragging a file into a trash icon to delete it",
      b: "Volume knob turning clockwise to increase volume",
      c: "Scroll bar moving in sync with page content",
      d: "Pressing the “up” arrow key moves the cursor down on the screen"
    },
    correctAnswer: "d",
    explanation: "Having the 'up' key move the cursor down is an inverse and counterintuitive mapping that contradicts physical and visual conventions."
  },
  {
    id: 135,
    question: "Which HCI principle is closely related to mapping?",
    options: {
      a: "Feedback",
      b: "Error prevention",
      c: "Affordance",
      d: "Flexibility"
    },
    correctAnswer: "c",
    explanation: "Affordances indicate how an object can be used, and mapping determines how the action on that object translates to a system state change. They work together to make actions intuitive."
  },
  {
    id: 136,
    question: "In HCI, \"affordance\" refers to:",
    options: {
      a: "The cost of using a system",
      b: "The perceived and actual properties of an object that indicate how it can be used",
      c: "The flexibility of a system to adapt",
      d: "The speed at which tasks are performed"
    },
    correctAnswer: "b",
    explanation: "Coined by James J. Gibson and adapted to HCI by Donald Norman, affordance represents the actionable properties between the user and an object."
  },
  {
    id: 137,
    question: "Which of the following is an example of an affordance?",
    options: {
      a: "A button that looks raised and clickable",
      b: "A menu hidden under multiple layers",
      c: "A system running in the background",
      d: "A progress bar that updates slowly"
    },
    correctAnswer: "a",
    explanation: "A button that appears raised or 3D provides a visual affordance, signaling to the user that it can be pressed."
  },
  {
    id: 138,
    question: "A “scroll bar” in a software interface is an example of:",
    options: {
      a: "Poor visibility",
      b: "Affordance",
      c: "Inconsistent mapping",
      d: "All the mentioned"
    },
    correctAnswer: "b",
    explanation: "A scroll bar provides a clear physical affordance showing that there is more content available and indicating how to navigate it by dragging or clicking."
  },
  {
    id: 139,
    question: "In HCI, \"visibility\" refers to:",
    options: {
      a: "How visually appealing a system is",
      b: "How easily users can see the current state of the system and available options"
    },
    correctAnswer: "b",
    explanation: "Visibility refers to making the system state and the available interaction alternatives obvious to the user without forcing them to guess."
  },
  {
    id: 140,
    question: "Which of the following is an example of good visibility?",
    options: {
      a: "A progress bar showing file upload status",
      b: "A hidden menu with no label",
      c: "A button with no feedback when clicked",
      d: "A system error message that disappears immediately"
    },
    correctAnswer: "a",
    explanation: "A progress bar keeps the user updated on the current state of a long-running process, which is a perfect example of good visibility of system status."
  },
  {
    id: 141,
    question: "Poor visibility can lead to:",
    options: {
      a: "Faster task completion",
      b: "User confusion and mistakes",
      c: "Improved memorability",
      d: "Enhanced mapping"
    },
    correctAnswer: "b",
    explanation: "When system status or options are hidden, users are left in the dark, leading to repeated actions (like double-clicking a submit button) and errors."
  },
  {
    id: 142,
    question: "Which HCI principle is closely related to visibility?",
    options: {
      a: "Feedback",
      b: "Affordance",
      c: "Flexibility",
      d: "Consistency"
    },
    correctAnswer: "a",
    explanation: "Feedback directly provides visibility into the results of user actions, confirming that an instruction has been received and executed."
  },
  {
    id: 143,
    question: "What is the primary goal of \"Accessibility\" in HCI?",
    options: {
      a: "Making interfaces visually appealing",
      b: "Ensuring usability for people with disabilities",
      c: "Increasing system processing speed",
      d: "Reducing development costs"
    },
    correctAnswer: "b",
    explanation: "Accessibility ensures that people with diverse abilities—including those with visual, auditory, physical, cognitive, or speech impairments—can perceive, understand, navigate, and interact with the system."
  },
  {
    id: 144,
    question: "Which HCI principle suggests that buttons should look clickable?",
    options: {
      a: "Consistency",
      b: "Affordance",
      c: "Feedback",
      d: "Mapping"
    },
    correctAnswer: "b",
    explanation: "The visual style of a button should afford clicking—meaning it should physically or visually signal its clickable nature to the user."
  },
  {
    id: 145,
    question: "What does \"Cognitive Load\" refer to in HCI?",
    options: {
      a: "The physical weight of a device",
      b: "The amount of mental effort required to use a system",
      c: "The battery consumption of a device",
      d: "The number of pixels on a screen"
    },
    correctAnswer: "b",
    explanation: "Cognitive load refers to the total amount of mental effort or working memory capacity being used by a user to complete a task on an interface."
  },
  {
    id: 146,
    question: "Which of the following increases cognitive load?",
    options: {
      a: "Simple and consistent interface",
      b: "Complex menus with unnecessary options",
      c: "Clear visual cues and feedback",
      d: "Well-labeled controls"
    },
    correctAnswer: "b",
    explanation: "Presenting too many options or a cluttered layout forces the user to process more information, causing a spike in cognitive load."
  },
  {
    id: 147,
    question: "Which design approach helps reduce cognitive load?",
    options: {
      a: "Using consistent layouts and labels",
      b: "Hiding all options under submenus",
      c: "Using multiple fonts and colors randomly",
      d: "Avoiding feedback"
    },
    correctAnswer: "a",
    explanation: "Consistency in layouts and labeling allows users to reuse existing mental patterns, reducing the mental processing needed to navigate the interface."
  },
  {
    id: 148,
    question: "A progress bar during file upload helps reduce cognitive load because:",
    options: {
      a: "It increases user curiosity",
      b: "It informs the user about system status, reducing uncertainty",
      c: "It adds unnecessary visual elements",
      d: "It forces users to wait longer"
    },
    correctAnswer: "b",
    explanation: "By keeping the user informed of the progress, it eliminates anxiety and the mental work of wondering whether the action was registered or if the app froze."
  },
  {
    id: 149,
    question: "Which of the following is NOT a way to reduce cognitive load in interface design?",
    options: {
      a: "Chunking information into smaller groups",
      b: "Using familiar icons and controls",
      c: "Providing clear instructions",
      d: "Adding too many choices at once"
    },
    correctAnswer: "d",
    explanation: "Adding too many choices at once increases decision-making complexity (Hick's Law), which directly increases cognitive load."
  },
  {
    id: 150,
    question: "Cognitive load is closely related to which HCI principle?",
    options: {
      a: "Flexibility and efficiency",
      b: "Visibility and feedback",
      c: "Error prevention",
      d: "Consistency and simplicity"
    },
    correctAnswer: "d",
    explanation: "Consistency and simplicity directly minimize the amount of mental processing needed to understand and navigate an interface."
  },
  {
    id: 151,
    question: "What is the purpose of a \"Prototype\" in HCI?",
    options: {
      a: "To write final code",
      b: "To test and refine design ideas before development",
      c: "To replace user testing",
      d: "To measure system performance"
    },
    correctAnswer: "b",
    explanation: "Prototyping allows designers to quickly build mockups to test usability, validate requirements, and refine design ideas with users before spending time and money coding the final system."
  },
  {
    id: 152,
    question: "Which of the following is an example of a \"Natural User Interface (NUI)\"?",
    options: {
      a: "Command-Line Interface (CLI)",
      b: "Voice-controlled assistants (e.g., Siri, Alexa)",
      c: "Keyboard shortcuts",
      d: "Text-based menus"
    },
    correctAnswer: "b",
    explanation: "A Natural User Interface (NUI) allows users to interact with a system using natural human behaviors, such as voice commands or physical gestures."
  },
  {
    id: 153,
    question: "What does \"Usability\" primarily measure?",
    options: {
      a: "How fast a system processes data",
      b: "How easily and effectively users can achieve their goals",
      c: "How visually attractive an interface is",
      d: "How much a system costs to develop"
    },
    correctAnswer: "b",
    explanation: "Usability is a quality attribute that assesses how easy user interfaces are to use, specifically measuring effectiveness, efficiency, and satisfaction."
  },
  {
    id: 154,
    question: "Which law states that users remember about \"7 ± 2\" items in short-term memory?",
    options: {
      a: "Fitts’ Law",
      b: "Hick’s Law",
      c: "Miller’s Law",
      d: "Gestalt Law"
    },
    correctAnswer: "c",
    explanation: "Miller's Law, published by George Miller in 1956, suggests that the average number of objects an average human can hold in working memory is 7 ± 2."
  },
  {
    id: 155,
    question: "Which of the following is a common \"Input Device\" in HCI?",
    options: {
      a: "Monitor",
      b: "Printer",
      c: "Touchscreen",
      d: "Speaker"
    },
    correctAnswer: "c",
    explanation: "A touchscreen serves as both an input and output device, allowing users to enter data and interact with UI elements directly by touch."
  },
  {
    id: 156,
    question: "What does \"Haptic Feedback\" refer to?",
    options: {
      a: "Visual cues on a screen",
      b: "Touch-based responses (e.g., vibrations)",
      c: "Voice interactions",
      d: "Eye-tracking systems"
    },
    correctAnswer: "b",
    explanation: "Haptic feedback uses touch sensations, like vibrations or force feedback, to communicate information or confirmation to the user."
  },
  {
    id: 157,
    question: "Which of the following is a disadvantage of \"Command-Line Interfaces (CLI)\"?",
    options: {
      a: "High usability for beginners",
      b: "Fast execution for experts",
      c: "Low memory usage",
      d: "Precise control"
    },
    correctAnswer: "a",
    explanation: "A CLI requires users to memorize commands and syntax, which makes it very difficult and unintuitive for beginners, resulting in poor usability for novice users."
  },
  {
    id: 158,
    question: "What is the main focus of \"User Experience (UX) Design\"?",
    options: {
      a: "Only making interfaces visually appealing",
      b: "Enhancing overall user satisfaction and usability",
      c: "Maximizing system performance",
      d: "Reducing development time"
    },
    correctAnswer: "b",
    explanation: "UX design focuses on the complete experience of the user, ensuring the product is easy to use, useful, and satisfying to interact with over time."
  },
  {
    id: 159,
    question: "Which of the following is a key benefit of \"Consistency\" in interface design?",
    options: {
      a: "It makes systems harder to learn",
      b: "It reduces user learning time and errors",
      c: "It increases development costs",
      d: "It requires frequent redesigns"
    },
    correctAnswer: "b",
    explanation: "Consistency allows users to transfer their existing knowledge to new parts of the system, reducing learning time and minimizing errors."
  },
  {
    id: 160,
    question: "What does \"Eye Tracking\" measure in usability studies?",
    options: {
      a: "How fast users click buttons",
      b: "Where users look on a screen",
      c: "How loud users speak to a system",
      d: "How many errors users make"
    },
    correctAnswer: "b",
    explanation: "Eye tracking technology measures eye activity, such as fixations and saccades, to determine where and for how long users look at specific parts of a screen."
  },
  {
    id: 161,
    question: "What is the term for the phenomenon where users blame themselves for errors caused by poor design?",
    options: {
      a: "False-Consensus Effect",
      b: "Fundamental Attribution Error",
      c: "User Error Myth",
      d: "Halo Effect"
    },
    correctAnswer: "c",
    explanation: "The 'user error myth' (or user attribution bias) is the tendency for users to blame themselves for system failures that are actually caused by bad design or confusing UI."
  },
  {
    id: 162,
    question: "Which of these is NOT a Gestalt principle?",
    options: {
      a: "Proximity",
      b: "Closure",
      c: "Affordance",
      d: "Common Fate"
    },
    correctAnswer: "c",
    explanation: "Proximity, Closure, and Common Fate are classical Gestalt principles of visual perception. Affordance is an interaction design principle coined by Gibson and Norman."
  },
  {
    id: 163,
    question: "Which law explains why touch targets should be large enough?",
    options: {
      a: "Fitts' Law",
      b: "Miller's Law",
      c: "Pareto Principle",
      d: "None of the mentioned"
    },
    correctAnswer: "a",
    explanation: "Fitts' Law states that the time to acquire a target is a function of the distance and size of the target. Making touch targets larger makes them easier and faster to tap."
  },
  {
    id: 164,
    question: "What is the primary goal of interactive design?",
    options: {
      a: "To make interfaces visually appealing",
      b: "To create systems that respond effectively to user actions",
      c: "To reduce development costs",
      d: "To increase website loading speed"
    },
    correctAnswer: "b",
    explanation: "Interactive design focuses on creating systems that respond meaningfully and effectively to user inputs and actions, supporting human goals."
  },
  {
    id: 165,
    question: "Which is NOT a VR interaction technique?",
    options: {
      a: "Gaze-based selection",
      b: "Double-clicking",
      c: "Hand gesture recognition",
      d: "All the mentioned"
    },
    correctAnswer: "b",
    explanation: "Double-clicking is a traditional mouse/WIMP GUI technique. In virtual reality (VR), spatial inputs like gaze-selection, gestures, and controllers are used instead."
  },
  {
    id: 166,
    question: "In Human-Computer Interaction (HCI), the principle of Visibility primarily emphasizes:",
    options: {
      a: "The aesthetic appeal and attractiveness of the interface",
      b: "Making the functions, options, and current state of the system easily perceivable to the user",
      c: "Allowing users to customize the interface",
      d: "Preventing users from making errors"
    },
    correctAnswer: "b",
    explanation: "Visibility ensures that system status, available actions, and UI options are clearly visible and obvious, allowing users to understand the state of the interaction."
  },
  {
    id: 167,
    question: "Which of the following is a direct application of the Visibility principle in UI design?",
    options: {
      a: "Using subtle color palettes to avoid overwhelming the user",
      b: "Clearly labeling buttons and icons with their functions",
      c: "Allowing users to create custom keyboard shortcuts",
      d: "Implementing robust error handling"
    },
    correctAnswer: "b",
    explanation: "Clear labeling directly increases the visibility of controls, ensuring that users know exactly what action each control performs."
  },
  {
    id: 168,
    question: "Why is Visibility an important principle for usability?",
    options: {
      a: "It makes the interface look more professional and modern",
      b: "It helps users understand what actions are possible and what is happening, reducing confusion and frustration",
      c: "It allows developers to implement more complex features",
      d: "It improves the system's performance and responsiveness"
    },
    correctAnswer: "b",
    explanation: "When system operations are visible, users don't have to guess the current state or make blind actions, reducing frustration and error rates."
  },
  {
    id: 169,
    question: "Which of the following scenarios violates the principle of Visibility?",
    options: {
      a: "A progress bar showing loading status",
      b: "Important system notifications displayed prominently",
      c: "Frequently used functions hidden within multiple layers of menus",
      d: "Feedback provided immediately after an action"
    },
    correctAnswer: "c",
    explanation: "Hiding common commands deep inside menus violates visibility, making it difficult for users to discover and access crucial system functions."
  },
  {
    id: 170,
    question: "In the context of Visibility, what is the importance of providing feedback to user actions?",
    options: {
      a: "It makes the interface more interactive and engaging",
      b: "It makes the system's internal processes transparent",
      c: "It makes the consequences of user actions visible, confirming that their input was received and processed",
      d: "It allows users to undo actions"
    },
    correctAnswer: "c",
    explanation: "Feedback confirms to users that their action was registered (e.g., button pressed, form submitted), reducing anxiety and uncertainty."
  },
  {
    id: 171,
    question: "Which of the following design choices enhances Visibility in a software application?",
    options: {
      a: "Using cryptic abbreviations for menu items",
      b: "Providing clear visual cues for interactive elements, such as changes on hover",
      c: "Automatically saving data without explicit notification",
      d: "Minimizing all on-screen information"
    },
    correctAnswer: "b",
    explanation: "Visual cues (like hover states, cursors, and active colors) make interactive elements self-evident to users."
  },
  {
    id: 172,
    question: "How does the principle of Visibility relate to the concept of \"affordance\"?",
    options: {
      a: "Visibility makes the aesthetic qualities of affordances more apparent",
      b: "Visibility helps users perceive the affordances of an object or interface element, making it clear how it can be used",
      c: "Affordance is a prerequisite for achieving good Visibility",
      d: "Visibility and affordance are essentially the same HCI principle"
    },
    correctAnswer: "b",
    explanation: "Affordance defines the potential actions on an object; visibility ensures that these potential actions are clearly perceivable by the user."
  },
  {
    id: 173,
    question: "Consider a website with important contact information hidden in a small, inconspicuous link at the bottom of the page. This is a violation of:",
    options: {
      a: "Consistency",
      b: "Visibility",
      c: "Flexibility",
      d: "Feedback"
    },
    correctAnswer: "b",
    explanation: "Hiding essential contact information in a tiny footer link violates the visibility principle because users cannot easily locate or notice it."
  },
  {
    id: 174,
    question: "Which of the following is NOT a way to improve Visibility in a user interface?",
    options: {
      a: "Using clear and concise language in labels and instructions",
      b: "Providing visual hierarchy",
      c: "Minimizing the amount of information displayed to avoid clutter",
      d: "Relying on users to remember complex sequences of actions"
    },
    correctAnswer: "d",
    explanation: "Relying on user memory instead of making options and actions visible increases cognitive load and violates usability principles."
  },
  {
    id: 175,
    question: "The principle of Visibility suggests that users should be able to easily determine:",
    options: {
      a: "The underlying code and algorithms",
      b: "The personal preferences of the designer",
      c: "The available actions, the current state, and the results of past actions",
      d: "The most efficient way to complete a complex task"
    },
    correctAnswer: "c",
    explanation: "Visibility ensures that the system state, what actions can currently be taken, and the results of previous actions are obvious to the user."
  },
  {
    id: 176,
    question: "In Human-Computer Interaction (HCI), what does the term \"affordance\" primarily refer to?",
    options: {
      a: "The aesthetic appeal of a user interface",
      b: "The actual properties of an object that suggest how it can be used",
      c: "The user's ability to customize the interface",
      d: "The system's performance and speed"
    },
    correctAnswer: "b",
    explanation: "An affordance is a relation between an object and an actor (human) that defines the physical opportunities for action."
  },
  {
    id: 177,
    question: "Which of the following is the best example of a physical affordance in a user interface?",
    options: {
      a: "A progress bar indicating loading status",
      b: "A button with a raised appearance suggesting it can be pressed",
      c: "An underlined text indicating a hyperlink",
      d: "An icon representing a file"
    },
    correctAnswer: "b",
    explanation: "A 3D raised border on a button physically suggests that the button can be pushed or clicked down."
  },
  {
    id: 178,
    question: "What is the difference between a real affordance and a perceived affordance?",
    options: {
      a: "Real affordances are visible, while perceived affordances are hidden",
      b: "Real affordances are the actual capabilities of an object, while perceived affordances are what the user believes the object can do",
      c: "Perceived affordances are more important",
      d: "There is no practical difference"
    },
    correctAnswer: "b",
    explanation: "Real affordance refers to actual physical capabilities (e.g. touch screen detects touch). Perceived affordance is the user's perception of how an object can be operated based on visual cues."
  },
  {
    id: 179,
    question: "A door handle that is shaped to be easily gripped and pulled demonstrates good:",
    options: {
      a: "Consistency",
      b: "Feedback",
      c: "Affordance",
      d: "Visibility"
    },
    correctAnswer: "c",
    explanation: "The physical design of the handle affords pulling and gripping, conveying its function immediately to the user."
  },
  {
    id: 180,
    question: "Which of the following is an example of a metaphorical affordance in a digital interface?",
    options: {
      a: "A scrollbar indicating more content is available",
      b: "A trash can icon suggesting the action of deleting files",
      c: "A highlighted button indicating the primary action",
      d: "A dropdown menu appearing on hover"
    },
    correctAnswer: "b",
    explanation: "A trash can icon maps to the real-world metaphor of disposing of waste, indicating to the user that files dropped here will be deleted."
  },
  {
    id: 181,
    question: "What is a \"false affordance\"?",
    options: {
      a: "An affordance that is difficult to perceive",
      b: "A design element that appears to offer a certain functionality but does not actually provide it",
      c: "An affordance only available to expert users",
      d: "An affordance that was intended but not properly implemented"
    },
    correctAnswer: "b",
    explanation: "A false affordance occurs when a UI element looks like it supports an action (e.g. looks like a clickable button) but does not actually do anything when clicked."
  },
  {
    id: 182,
    question: "Why is the concept of affordance important in HCI design?",
    options: {
      a: "It ensures the aesthetic appeal of the interface.",
      b: "It helps users understand how to interact with the system intuitively, reducing the need for instructions.",
      c: "It maximizes the number of features that can be included in the interface.",
      d: "It improves the system's processing speed and efficiency."
    },
    correctAnswer: "b",
    explanation: "Correctly designed affordances give immediate clues to the operation of a device, eliminating user errors and the need for heavy instruction manuals."
  },
  {
    id: 183,
    question: "A greyed-out button in a user interface typically indicates a:",
    options: {
      a: "Hidden affordance.",
      b: "False affordance.",
      c: "Negative affordance (an action that is currently unavailable).",
      d: "Metaphorical affordance."
    },
    correctAnswer: "c",
    explanation: "A greyed-out button signals to the user that the action it normally represents is currently blocked or unavailable (a negative affordance)."
  },
  {
    id: 184,
    question: "In Human-Computer Interaction (HCI), what does the principle of Aesthetics primarily concern?",
    options: {
      a: "The functional efficiency and performance of the system.",
      b: "The visual appeal, pleasantness, and overall sensory experience of the user interface.",
      c: "The ease with which users can learn and remember how to use the system.",
      d: "The system's ability to adapt to different user needs and preferences."
    },
    correctAnswer: "b",
    explanation: "Aesthetics refers to the sensory beauty, color harmonies, clean layouts, and pleasant visual theme of an interface."
  },
  {
    id: 185,
    question: "Why is Aesthetics considered important in HCI design?",
    options: {
      a: "It is the primary factor determining the system's usability.",
      b: "It can influence user perception of usability, credibility, and satisfaction.",
      c: "It directly impacts the system's processing speed.",
      d: "It is mandatory for all software applications."
    },
    correctAnswer: "b",
    explanation: "Under the Aesthetic-Usability Effect, users tend to perceive attractive products as easier to use and more trustworthy."
  },
  {
    id: 186,
    question: "Which of the following design elements contributes most directly to the Aesthetics of a user interface?",
    options: {
      a: "The logical organization of menu items.",
      b: "The consistent use of fonts, colors, and visual style.",
      c: "The responsiveness of the system.",
      d: "Error messages."
    },
    correctAnswer: "b",
    explanation: "Visual consistency in typography, grid spacing, colors, and graphics is what forms a beautiful and cohesive aesthetic style."
  },
  {
    id: 187,
    question: "A user interface that is visually cluttered and uses a jarring combination of colors would be considered to have poor:",
    options: {
      a: "Consistency",
      b: "Visibility",
      c: "Aesthetics",
      d: "Feedback"
    },
    correctAnswer: "c",
    explanation: "A cluttered layout and clashing color scheme degrade the visual pleasantness and aesthetic appeal of the product."
  },
  {
    id: 188,
    question: "How can good Aesthetics contribute to a positive user experience?",
    options: {
      a: "By making the system more secure",
      b: "By increasing user engagement, reducing fatigue, and fostering a sense of enjoyment",
      c: "By enabling users to perform tasks more quickly",
      d: "By making technical complexity more apparent"
    },
    correctAnswer: "b",
    explanation: "Good aesthetics reduce user anxiety, make interactions enjoyable, and stimulate positive emotions that increase engagement."
  },
  {
    id: 189,
    question: "Which of the following is a key consideration when applying the principle of Aesthetics in UI design?",
    options: {
      a: "Maximizing the number of features available",
      b: "Ensuring that the visual design supports the usability and functionality of the interface",
      c: "Prioritizing personal preferences of the designer",
      d: "Using trendy visual styles regardless of appropriateness"
    },
    correctAnswer: "b",
    explanation: "Visual design must support the functional structure of the system rather than hinder usability with distracting elements."
  },
  {
    id: 190,
    question: "The \"Aesthetic-Usability Effect\" suggests that:",
    options: {
      a: "More aesthetically pleasing designs are inherently more usable.",
      b: "Users tend to perceive aesthetically pleasing designs as more usable, even if they aren't necessarily more efficient.",
      c: "Usability should always be prioritized over aesthetics.",
      d: "There is no relationship between aesthetics and usability."
    },
    correctAnswer: "b",
    explanation: "The Aesthetic-Usability Effect is a cognitive bias where users evaluate attractive interfaces as more usable and are more forgiving of usability flaws."
  },
  {
    id: 191,
    question: "Which of the following is an example of a design choice that enhances the Aesthetics of a mobile application?",
    options: {
      a: "Displaying a large amount of information on one screen.",
      b: "Using high-quality imagery and thoughtful white space.",
      c: "Extensive customization options for every element.",
      d: "Complex animations for every interaction."
    },
    correctAnswer: "b",
    explanation: "Thoughtful white space (breathing room) and high-quality graphics create a balanced, clean, and premium visual composition."
  },
  {
    id: 192,
    question: "Poor Aesthetics in a user interface can potentially lead to:",
    options: {
      a: "Increased system performance and stability.",
      b: "User frustration, decreased trust, and a negative perception of the system's quality.",
      c: "Improved learnability.",
      d: "More efficient task completion."
    },
    correctAnswer: "b",
    explanation: "Ugly, chaotic interfaces project a lack of professionalism, damaging user trust and leading to a low perception of the system's overall quality."
  },
  {
    id: 193,
    question: "When evaluating the Aesthetics of a user interface, which aspect is LEAST relevant?",
    options: {
      a: "Consistency of the visual style.",
      b: "Appropriateness for the audience and context.",
      c: "The technical complexity involved in implementing the visual design.",
      d: "Harmonious color palettes and balanced composition."
    },
    correctAnswer: "c",
    explanation: "The implementation complexity is a developer resource concern, not a direct measure of the aesthetic quality perceived by the user."
  },
  {
    id: 194,
    question: "What is the primary goal of interaction design?",
    options: {
      a: "To create aesthetically pleasing interfaces.",
      b: "To design interactive products that are easy and enjoyable to use.",
      c: "To develop complex algorithms.",
      d: "To focus solely on technical development."
    },
    correctAnswer: "b",
    explanation: "Interaction design focuses on supporting the way people communicate and interact in their everyday and working lives by creating usable, enjoyable digital products."
  },
  {
    id: 195,
    question: "Which interaction style is most relevant to the \"Social Interaction\" chapter in interaction design?",
    options: {
      a: "Form-filling interaction",
      b: "Direct manipulation",
      c: "Menu-driven interaction",
      d: "Conversational interaction"
    },
    correctAnswer: "d",
    explanation: "Conversational interactions (using natural language dialogue) are closest to how humans socially interact and build relationships."
  },
  {
    id: 196,
    question: "When designing for social interaction, what is a primary consideration?",
    options: {
      a: "Ignoring cultural norms.",
      b: "Considering how users interact with each other through the system.",
      c: "Prioritizing aesthetics only.",
      d: "Focusing on individual tasks only."
    },
    correctAnswer: "b",
    explanation: "Social interaction design focuses on facilitating and mediating communication, collaboration, and co-presence between multiple users."
  },
  {
    id: 197,
    question: "Understanding the user's perception of other users and the system's role in mediating their interaction is crucial for:",
    options: {
      a: "The system's internal processing speed.",
      b: "Physical dimensions of the interface.",
      c: "Number of features available.",
      d: "The user's mental model of the system."
    },
    correctAnswer: "d",
    explanation: "In social systems, the mental model includes not just the user's relationship to the computer, but how the computer acts as a medium for connecting with other people."
  },
  {
    id: 198,
    question: "Which design strategy best supports social interaction within an application?",
    options: {
      a: "Extensive customization.",
      b: "Robust search functions.",
      c: "Shared activities and collaborative spaces.",
      d: "Comprehensive user manuals."
    },
    correctAnswer: "c",
    explanation: "Collaborative spaces, multiplayer features, and shared activities allow users to interact, cooperate, and establish social ties directly."
  },
  {
    id: 199,
    question: "In the context of social interaction design, what does \"social presence\" refer to?",
    options: {
      a: "Increased reliability.",
      b: "Faster task completion.",
      c: "Reduced cognitive load.",
      d: "Enhanced sense of connection and awareness of others."
    },
    correctAnswer: "d",
    explanation: "Social presence is the feeling that others are co-present in the medium, creating a sense of connection, awareness, and proximity."
  },
  {
    id: 200,
    question: "The design of effective \"turn-taking\" mechanisms in a shared digital space is important to:",
    options: {
      a: "Promote reciprocal actions and mutual understanding.",
      b: "Remove all forms of communication channels.",
      c: "Ensure privacy only.",
      d: "Automate decisions."
    },
    correctAnswer: "a",
    explanation: "Like in face-to-face conversation, turn-taking in digital spaces (chat apps, shared editors) prevents chaos and promotes coordinated, reciprocal contributions."
  },
  {
    id: 201,
    question: "How can a system facilitate richer social interaction among its users?",
    options: {
      a: "Limiting the number of users.",
      b: "Enabling users to express themselves and interpret the expressions of others.",
      c: "Standardizing all interfaces.",
      d: "Strictly controlling content creation."
    },
    correctAnswer: "b",
    explanation: "Providing tools for emotional and textual self-expression (avatars, reactions, text) helps users communicate rich social cues."
  },
  {
    id: 202,
    question: "When considering the \"social interaction\" aspect, a designer's primary focus should be on:",
    options: {
      a: "Ensuring users operate independently.",
      b: "Understanding and designing for how users communicate, collaborate, and form relationships through the interface.",
      c: "Limiting content types.",
      d: "Prioritizing aesthetics over functionality."
    },
    correctAnswer: "b",
    explanation: "Social interaction design is explicitly centered on the communication pathways, collaborative capabilities, and relational patterns of users."
  },
  {
    id: 203,
    question: "What is the primary focus of social interaction design?",
    options: {
      a: "Enhancing performance through algorithms.",
      b: "Understanding how people communicate and collaborate through technology.",
      c: "Developing hardware components.",
      d: "Implementing security protocols."
    },
    correctAnswer: "b",
    explanation: "Social interaction design is the study and practice of designing systems that support social connection and collaborative work/play."
  },
  {
    id: 204,
    question: "Which best describes \"social presence\" in online interactions?",
    options: {
      a: "Physical presence in a shared environment.",
      b: "Ability to detect emotions.",
      c: "The degree to which a person is perceived as \"real\" in mediated communication.",
      d: "Number of users in a forum."
    },
    correctAnswer: "c",
    explanation: "Social presence is the subjective salience of the other person in a mediated interaction and the perceived intimacy of the connection."
  },
  {
    id: 205,
    question: "In the context of interaction design, what are \"social affordances\"?",
    options: {
      a: "Financial incentives.",
      b: "Design features that enable and promote social interactions among users.",
      c: "Costs of implementing social features.",
      d: "Legal permissions."
    },
    correctAnswer: "b",
    explanation: "Social affordances are the visual and functional properties of an interface that signal opportunities for social interaction (like a 'Like' button or comment section)."
  },
  {
    id: 206,
    question: "Which of the following is a challenge in designing for social interaction?",
    options: {
      a: "Ensuring user privacy and data protection",
      b: "Facilitating communication",
      c: "Supporting collaboration",
      d: "All the mentioned"
    },
    correctAnswer: "a",
    explanation: "Protecting user data and personal boundaries from harassment or leaks is a major challenge in social computing design."
  },
  {
    id: 207,
    question: "What role does feedback play in social interaction within user interfaces?",
    options: {
      a: "Customizing layouts.",
      b: "Automatic updates.",
      c: "Providing users with responses that acknowledge their actions, fostering engagement.",
      d: "Collecting data."
    },
    correctAnswer: "c",
    explanation: "Feedback (such as read receipts, likes, or typing indicators) reassures users that their social actions have been acknowledged by others."
  },
  {
    id: 208,
    question: "How do emoji use in social platforms enhance interaction?",
    options: {
      a: "Slowing communication.",
      b: "Replacing written language.",
      c: "Conveying emotions and tone in text-based communication.",
      d: "Increasing server load."
    },
    correctAnswer: "c",
    explanation: "Emojis act as non-verbal cues (analogous to facial expressions and body language in real life) that clarify emotional intent in text chats."
  },
  {
    id: 209,
    question: "Which social media feature most strongly supports \"user-generated content\"?",
    options: {
      a: "Auto-play advertisements",
      b: "Story feeds",
      c: "Comment moderation tools",
      d: "The ability to post photos, videos, and updates"
    },
    correctAnswer: "d",
    explanation: "Features allowing users to create, upload, and share their own photos, videos, and statuses directly empower user-generated content."
  },
  {
    id: 210,
    question: "Which of the following is a disadvantage of always-on social media connectivity?",
    options: {
      a: "Increased storage capacity",
      b: "Improved social bonding",
      c: "Constant interruptions and decreased focus",
      d: "Better video quality during calls"
    },
    correctAnswer: "c",
    explanation: "Constant notifications and always-on connectivity disrupt attention span, increase interruptions, and lead to phantom vibration syndrome and stress."
  }
];
