// Card meanings for Rising Ambitions, from the project's own guidebook (Rising_Ambitions_Tarot_Guidebook.md),
// tidied into open, full-sentence readings: for each card, its keywords and its upright and reversed meanings.
// (The first meanings written for the app, with career lines, are kept in meanings-original.js; that file isn't loaded.)

const MEANINGS = {
  "The Fool": {
    keywords: ["New beginnings", "Innocence", "Freedom", "Spontaneity", "Possibility"],
    upright: "A new chapter is opening. You are invited to step toward it with curiosity and trust, while staying aware of risks you may not yet see. Notice where you are being called to begin, and what it might feel like to say yes before everything is certain. You do not need every answer before you take the first step. Trust that you will learn what you need along the way, and let a sense of play and possibility guide you.",
    reversed: "You may be holding back through fear, or rushing ahead without thinking it through. This card asks you to find the balance between sensible caution and openness to experience. Consider which of the two is shaping your choices right now. There is no need to judge yourself for either. A little honest reflection may show you whether you need more courage or more care, and either way the next step can be a gentle one.",
  },
  "The Magician": {
    keywords: ["Willpower", "Skill", "Resourcefulness", "Initiative", "Manifestation"],
    upright: "You have more abilities and resources available than you might realise. When you focus them, an idea can become something real through deliberate action. Think about what you already hold in your hands and how you might put it to use. This is a moment when intention and action can work together. Be clear about what you want, gather what you need, and trust that you are capable of bringing it to life.",
    reversed: "Your abilities may be going unused, your attention may be scattered, or someone's intentions may be unclear. This is a gentle prompt to look beyond appearances and bring your actions back in line with your intentions. Ask yourself whether you are spreading your energy too thinly, or whether something feels slightly off about a situation or a promise. Clarity about your own purpose can help you see others more clearly too.",
  },
  "The High Priestess": {
    keywords: ["Intuition", "Hidden knowledge", "Mystery", "Stillness", "Inner wisdom"],
    upright: "Not everything is visible yet. This card invites you to observe, listen and notice what sits beneath the surface before deciding what to do. Your quieter instincts may already know more than you have put into words. Make space for quiet and stillness, and pay attention to dreams, hunches and small signs. Wisdom may come through listening rather than through doing, and the answer may reveal itself in its own time.",
    reversed: "You may be mistaking partial knowledge for the full picture, or setting your instincts aside. Something important may not have been revealed yet, so give yourself permission not to rush to conclusions. Notice whether outside noise is drowning out your inner voice. Taking a little time to slow down and listen to yourself could help you sense what is really going on beneath the surface.",
  },
  "The Empress": {
    keywords: ["Abundance", "Nurturing", "Creativity", "Fertility", "Comfort"],
    upright: "Growth comes through care, creativity and giving something room to flourish. Nurture what matters to you and make space for pleasure and connection. Consider what in your life is ready to grow if it is given a little more attention. This card often speaks of abundance in many forms, including creativity, comfort and love. Allow yourself to receive as well as give, and to enjoy the beauty already around you.",
    reversed: "You may be giving too much, neglecting your own needs or trying to control how something grows. This card invites you to restore balance and allow a little more space, for others and for yourself. Growth cannot be forced, and care works best when it flows in both directions. Consider where you might need to step back, rest or let things unfold more naturally.",
  },
  "The Emperor": {
    keywords: ["Structure", "Authority", "Stability", "Leadership", "Boundaries"],
    upright: "Stability can come from clear boundaries, responsibility and considered decisions. This card encourages you to shape structures that genuinely support your life. Think about where a little more order or clarity could help you feel steadier. You may be ready to take more responsibility or to step into a role that asks for steady leadership. Firm foundations can give you the freedom to grow with confidence.",
    reversed: "Structure may have tipped into control, or weak boundaries may be creating instability. Notice where authority is being misused and where more flexibility could help, whether that comes from you or from someone around you. Ask yourself whether the rules you are living by still serve you, or whether they have become a way of holding on too tightly. Strength can also mean knowing when to adapt.",
  },
  "The Hierophant": {
    keywords: ["Tradition", "Teaching", "Guidance", "Belonging", "Shared values"],
    upright: "Established knowledge, mentorship or community may offer you useful guidance. This is a good moment to reflect on the values and beliefs that are shaping your choices, and where they came from. There can be real comfort in shared traditions and in learning from those who have walked the path before you. Consider which teachings feel true to you and how they might support your next step.",
    reversed: "You may be questioning rules or expectations that no longer fit. You are free to think independently, and it helps to understand clearly what you are choosing to leave behind and why. Not every rule needs to be followed, and not every tradition needs to be rejected. Finding your own path may mean keeping what still feels meaningful while letting go of what no longer fits who you are becoming.",
  },
  "The Lovers": {
    keywords: ["Love", "Union", "Choice", "Alignment", "Values"],
    upright: "The Lovers speaks of connection and meaningful choice. It asks whether your relationships and decisions truly reflect your values. When what you choose and who you are line up, the path forward often feels clearer. This card can speak of love and partnership, but also of the bond between your heart and your choices. Notice what feels deeply right, and let that guide the decisions in front of you.",
    reversed: "A relationship or choice may be out of alignment. Mixed priorities or unclear communication could be at the heart of it, and an honest conversation, with someone else or with yourself, may be the first step. Consider whether you are choosing from fear, habit or the hope of pleasing others. Coming back to your own values can help you understand what truly matters and how to move forward with integrity.",
  },
  "The Chariot": {
    keywords: ["Determination", "Direction", "Willpower", "Control", "Victory"],
    upright: "Progress comes from choosing a direction and keeping going with effort and discipline. You may need to bring competing forces under control before you can move forward. Consider what you are steering toward and what is pulling you off course. Determination and focus can carry you a long way. Trust in your ability to hold steady, even when circumstances feel uncertain, and keep your attention on the road ahead.",
    reversed: "Your energy may be pulling in different directions, or force may be standing in for strategy. Before pushing ahead, take a moment to regain control and remind yourself where you actually want to go. Sometimes momentum is lost not through a lack of effort but through a lack of clarity. Reconnecting with your goal, and with why it matters to you, could help you move forward with purpose again.",
  },
  "Strength": {
    keywords: ["Courage", "Patience", "Compassion", "Self-control", "Resilience"],
    upright: "Difficulty can be met with patience and courage rather than force. Quiet confidence and compassion may carry you further than you expect. Think about where a softer kind of strength could serve you right now. True strength is often gentle. You may be able to guide a difficult situation, or a difficult feeling, through kindness and steady presence rather than control.",
    reversed: "Fear or frustration may be taking over. This card asks you to treat yourself patiently and to rebuild confidence through small, steady acts of self-trust. Remember that strength is not about never feeling afraid. It can be found in how gently you respond to yourself when things feel hard, and in your willingness to keep going one small step at a time.",
  },
  "The Hermit": {
    keywords: ["Introspection", "Solitude", "Guidance", "Wisdom", "Reflection"],
    upright: "Stepping back from outside noise can make space for honest reflection. Time alone with your own thoughts may help you find the clarity you have been looking for. This may be a time to turn inward and listen to your own wisdom. A pause from busyness could help you understand what you truly want and which direction feels right.",
    reversed: "Solitude may have turned into isolation, or you may be avoiding support you could use. Consider whether it is time to reach out and reconnect with the people around you. Reflection is valuable, but it may be time to share what you have learned or to let others in. A conversation with someone you trust could help you see things from a new angle.",
  },
  "Wheel of Fortune": {
    keywords: ["Change", "Cycles", "Turning point", "Opportunity", "Fate"],
    upright: "Circumstances are shifting. Stay open to change and look out for the opportunities it brings. If you are in a difficult phase, this card is a reminder that it will not last forever. Life moves in cycles, and a new phase may be beginning. Notice the timing of things, and trust that you can meet whatever comes next with openness and resilience.",
    reversed: "A change may feel unwelcome, or a familiar pattern may be repeating. Notice what is within your influence and choose how you respond, rather than waiting for the wheel to turn on its own. Even when circumstances feel out of your hands, you still have choices about how you meet them. Looking at what keeps repeating may help you break a cycle and find a new way forward.",
  },
  "Justice": {
    keywords: ["Fairness", "Truth", "Accountability", "Balance", "Consequences"],
    upright: "Look honestly at the facts, acknowledge your part and remember that choices have consequences. Fairness asks for integrity and balance, and this may be a moment to bring both to a situation. Clarity and honesty can help you find a fair way forward. Trust that decisions made with integrity tend to bring a sense of peace, even if they are not always easy.",
    reversed: "Facts may be unclear, or someone may be avoiding responsibility. This card invites you to examine your assumptions gently and to seek clarity before you decide what is fair. It may be worth asking whether you are being fair to yourself as well as to others. Taking responsibility for your part, while letting go of what was never yours to carry, can bring a sense of balance.",
  },
  "The Hanged Man": {
    keywords: ["Surrender", "Pause", "New perspective", "Patience", "Letting go"],
    upright: "Progress may come from a pause or a fresh perspective rather than more effort. Letting go of the need to control the timing could show you something you have been missing. Seeing things from a different angle may change everything. Rather than pushing for an answer, allow yourself to wait, observe and let new understanding come to you.",
    reversed: "You may be stuck in a pause that is no longer helping, or sacrificing more than you need to. Ask yourself what would need to change for things to start moving again. Waiting can be wise, but it can also become a way of avoiding a decision. Notice whether this pause is still helping you, or whether it is time to take a step, however small.",
  },
  "Death": {
    keywords: ["Ending", "Transformation", "Release", "Transition", "Renewal"],
    upright: "A chapter is ending so that another can begin. This card invites you to release what has run its course and to make room for the change that follows. Endings, however hard, often clear the way for something new. Death rarely speaks of a literal ending. More often it points to transformation, where letting go of an old way of being makes space for growth and renewal.",
    reversed: "You may be holding on to something that has already ended. Acknowledging the change could open up possibilities you cannot see while you are still resisting it. Change can feel frightening, especially when it asks you to leave something familiar behind. Gently allowing what is finished to close could bring relief and a sense of freedom.",
  },
  "Temperance": {
    keywords: ["Balance", "Moderation", "Integration", "Patience", "Healing"],
    upright: "Progress may come from bringing different parts of your life into balance and letting things develop steadily. Look for a workable middle ground rather than swinging between extremes. Patience and moderation may serve you well right now. By blending different ideas, needs or people with care, you may find a calmer and more sustainable way forward.",
    reversed: "Something may be out of balance. This is a gentle invitation to slow down, look at your habits and make small adjustments before the imbalance grows. Notice where you might be overdoing it, or pulling in two directions at once. Finding a gentler rhythm could help you feel more grounded and at ease.",
  },
  "The Devil": {
    keywords: ["Attachment", "Temptation", "Bondage", "Materialism", "Shadow"],
    upright: "Notice the habits, desires or attachments that may be limiting your freedom. This card asks what you are giving your power to, and why. Simply seeing a pattern clearly can be the start of loosening its hold. Sometimes we hold on to things because they feel safe or familiar, even when they no longer serve us. Recognising this without judgement may help you reclaim your sense of choice.",
    reversed: "You may be recognising an unhealthy pattern and beginning to free yourself from it. Lasting change comes from honesty and new choices, made one step at a time. Freedom often begins with small, brave decisions. Be patient with yourself as you let go of old habits, and notice how much lighter you feel with each step you take.",
  },
  "The Tower": {
    keywords: ["Upheaval", "Revelation", "Collapse", "Disruption", "Liberation"],
    upright: "An unstable situation may be shaken open. Though disruption can be unsettling, it often reveals what was not sustainable and gives you the chance to rebuild more honestly. Sudden change can be unsettling, but it may also bring clarity and relief. What remains after the dust settles could be more truthful and more aligned with who you are.",
    reversed: "You may be trying to hold together something that is no longer stable. Addressing what is not working now, before pressure builds, could make the change gentler. Avoiding change can sometimes make it harder in the long run. Being honest with yourself about what is shaky may allow you to make adjustments in a calmer and more considered way.",
  },
  "The Star": {
    keywords: ["Hope", "Renewal", "Inspiration", "Faith", "Serenity"],
    upright: "After a difficult time, hope is returning. This card invites you to allow healing and to move forward with openness and a clearer sense of what matters to you. The Star brings a sense of calm and renewal. Let yourself believe that better things are possible, and allow your hopes to guide you gently forward.",
    reversed: "You may be struggling to see a way forward. Give yourself time to recover, and know that small steps can slowly restore your confidence and hope. Hope can return slowly, so be patient with yourself. Reconnecting with something that inspires you, however small, may help you remember what you are working toward.",
  },
  "The Moon": {
    keywords: ["Uncertainty", "Illusion", "Intuition", "Dreams", "Hidden fears"],
    upright: "The situation may be unclear and appearances may be misleading. Pay attention to your instincts and fears, while remembering that not every feeling is a fact. This may be a time when intuition and imagination are especially strong. Allow yourself to feel your way through, and wait for clearer light before making big decisions.",
    reversed: "Uncertainty may be lifting, or something hidden may be coming into view. Check what is real before acting on anxious assumptions. As things become clearer, you may see a situation more realistically. Be gentle with yourself as you separate what you feared from what is actually true.",
  },
  "The Sun": {
    keywords: ["Joy", "Success", "Vitality", "Clarity", "Confidence"],
    upright: "Things are going well, and you are invited to enjoy it and let yourself be seen. Confidence and openness may make the situation clearer and lighter for everyone involved. This card brings warmth, optimism and a sense of possibility. Let yourself celebrate, share your joy with others and trust that good things can grow from here.",
    reversed: "Progress may feel slower than you hoped, or it may be hard to recognise what is already going well. Adjusting your expectations a little could help you rebuild confidence and find the light again. The warmth is still there, even if it feels hidden for now. Noticing small moments of joy and progress may help you reconnect with a brighter outlook.",
  },
  "Judgement": {
    keywords: ["Awakening", "Renewal", "Reckoning", "Calling", "Self-evaluation"],
    upright: "This is a moment to review the past without being ruled by it. Recognise what you have learned, and consider what you now feel ready to change. You may feel a call to grow, to change or to step into a new version of yourself. Listening to that call, and answering it honestly, could open a meaningful new chapter.",
    reversed: "You may be avoiding an important realisation, or judging yourself too harshly. This card invites you to face the lesson with kindness and allow yourself to grow from it. Growth does not require perfection. Looking back with compassion, rather than criticism, may help you understand what the past has been trying to teach you.",
  },
  "The World": {
    keywords: ["Completion", "Achievement", "Integration", "Wholeness", "Fulfilment"],
    upright: "A significant cycle is coming to completion. Take a moment to recognise how far you have come before you begin the next chapter. Celebrate what you have achieved and the person you have become along the way. This is a time to feel whole and complete, and to look forward to what comes next.",
    reversed: "Something may be close to completion but still need your attention. Consider what remains unfinished and what would help you reach a sense of closure. Sometimes the final steps feel the hardest. Giving the last details your attention, or making peace with what cannot be finished, may help you move forward with a lighter heart.",
  },
  "Ace of Wands": {
    keywords: ["Inspiration", "New venture", "Potential", "Enthusiasm", "Creative spark"],
    upright: "A fresh spark of energy or inspiration is arriving. Follow it, and give the idea a real chance to develop before you judge where it might lead. New energy is available to you. This could be the beginning of a project, passion or adventure that brings a renewed sense of purpose and excitement.",
    reversed: "Inspiration may be hard to act on, or a new start may be delayed. Reconnect with what excites you, and feel free to adjust the plan so it works for you. Sometimes a spark needs time before it catches. Be patient with yourself, and look for small ways to keep your enthusiasm alive while the right moment arrives.",
  },
  "Two of Wands": {
    keywords: ["Planning", "Decisions", "Discovery", "Ambition", "Future vision"],
    upright: "You are being invited to look beyond your current circumstances. Weigh your options and consider how far you are willing to venture. You may be standing at the edge of something bigger. This is a moment to dream, plan and imagine what your life could look like if you chose to expand your horizons.",
    reversed: "You may be staying with what is familiar, or hesitating to choose. Ask yourself whether your caution is protecting you or keeping your world smaller than it needs to be. Change can feel uncomfortable, but it can also be exciting. Consider what a small step outside your comfort zone might look like, and what it could make possible.",
  },
  "Three of Wands": {
    keywords: ["Expansion", "Foresight", "Progress", "Opportunity", "Looking ahead"],
    upright: "Your plans are moving beyond the starting point. Keep looking ahead and stay open to possibilities that may be wider than you first imagined. The groundwork you have laid may be starting to bear fruit. Trust the progress you are making, and allow yourself to imagine how far things could go from here.",
    reversed: "Progress may be slower than you expected. You can adjust the route without losing sight of the larger goal. Delays can be frustrating, but they can also offer time to refine your plans. Keep faith in your direction while staying flexible about how and when you get there.",
  },
  "Four of Wands": {
    keywords: ["Celebration", "Stability", "Homecoming", "Community", "Milestone"],
    upright: "A moment of stability, belonging or celebration deserves to be recognised. Enjoy the people who support you and the happiness you share with them. This card often signals a happy milestone, a homecoming or a sense of being truly settled. Let yourself pause, celebrate and appreciate what you have built.",
    reversed: "A milestone may feel unsettled, or support may seem to be missing. This could be a good time to ease any tension and strengthen your foundations. Celebration may feel out of reach for now, but connection can still be found. Reaching out to the people who matter to you may help you feel more grounded and supported.",
  },
  "Five of Wands": {
    keywords: ["Competition", "Conflict", "Friction", "Challenge", "Different opinions"],
    upright: "Competing opinions may be creating some friction. Disagreement can help you test and sharpen ideas, as long as it stays constructive. Different perspectives can bring energy and growth to a situation. Listen as well as speak, and look for the common ground beneath the competing voices.",
    reversed: "Conflict may be simmering under the surface, or beginning to settle. Being honest about any tension that remains can help everyone move on. It may help to notice whether the conflict is with others or within yourself. Clearing the air, or quietly letting go of a struggle that no longer matters, could bring relief.",
  },
  "Six of Wands": {
    keywords: ["Recognition", "Achievement", "Confidence", "Success", "Visibility"],
    upright: "Your efforts may be noticed, and a goal may be within reach. Take a moment to acknowledge how far you have come and enjoy the win. Recognition can be a lovely reminder of your strength and progress. Let yourself receive it graciously, and allow it to fuel your confidence for what comes next.",
    reversed: "You may feel overlooked, or be relying too heavily on other people's approval. Consider what success means to you beyond what others think. Your worth does not depend on applause. Taking a moment to acknowledge your own efforts may help you feel more secure, whether or not others notice them yet.",
  },
  "Seven of Wands": {
    keywords: ["Perseverance", "Defence", "Conviction", "Courage", "Standing firm"],
    upright: "This card encourages you to defend what matters and stand by your convictions. You do not need to fight every battle, so choose the ones that truly count. You may feel challenged, but you have more strength than you realise. Trust what you know to be right, and hold your ground with quiet confidence.",
    reversed: "Pressure may be leaving you exhausted or defensive. Think about which challenges deserve your energy, and where you could ask for support. You do not have to carry every challenge alone. Stepping back to rest, or letting others help you defend what matters, may give you the energy to keep going.",
  },
  "Eight of Wands": {
    keywords: ["Speed", "Movement", "News", "Momentum", "Progress"],
    upright: "Events are gathering pace. Stay responsive, communicate clearly and act while the momentum is on your side. Things may move quickly now, bringing news, progress or a welcome change of pace. Be ready to respond, and enjoy the sense of movement and possibility.",
    reversed: "Plans may be delayed, or messages may be misunderstood. Slowing down just enough to get the details right could save you time later. Rushing can lead to mistakes, and waiting can feel frustrating. Finding a steady pace, and checking that everyone understands each other, could help things flow more smoothly.",
  },
  "Nine of Wands": {
    keywords: ["Resilience", "Persistence", "Boundaries", "Caution", "Last stretch"],
    upright: "You may be tired, but you are still able to keep going. Persist while protecting your energy, and stay alert to what you need. You have come a long way and learned a great deal. Trust your resilience, keep healthy boundaries, and know that the finish line may be closer than it feels.",
    reversed: "Fatigue may be making you expect another setback. Allow yourself to rest, and notice the difference between resilience and pushing past your limits. Being tired does not mean you have failed. Giving yourself permission to pause, or to ask for help, may be the most courageous choice right now.",
  },
  "Ten of Wands": {
    keywords: ["Burden", "Responsibility", "Overload", "Duty", "Hard work"],
    upright: "You may be carrying too many responsibilities. Ask yourself what could be shared, simplified or set down. Hard work is admirable, but you do not have to do everything alone. Lightening the load may help you enjoy what you are working toward instead of only enduring it.",
    reversed: "You may be close to burnout, or ready to put something down at last. Rebalancing your responsibilities now could stop the pressure from growing. Letting go of some responsibilities can feel difficult, but it may give you room to breathe. Consider what is truly yours to carry, and what you could gently hand back or release.",
  },
  "Page of Wands": {
    keywords: ["Curiosity", "Discovery", "Enthusiasm", "Creative news", "Exploration"],
    upright: "A new interest or idea is awakening your curiosity. This is a lovely time to learn, experiment and follow the spark wherever it leads. This card carries the energy of a fresh adventure. Stay open, ask questions and let yourself enjoy discovering something new without needing to have it all figured out.",
    reversed: "Excitement may not be turning into action yet. Giving the idea some structure, and holding back on big promises, could help it grow. Enthusiasm is a wonderful starting point, and it becomes even more powerful with a little focus. Choosing one small action and following through on it could keep your momentum alive.",
  },
  "Knight of Wands": {
    keywords: ["Adventure", "Action", "Passion", "Confidence", "Impulsiveness"],
    upright: "Move toward what excites you, and give your enthusiasm enough direction that it can last. This card brings bold, adventurous energy. Let yourself be daring and passionate, while keeping one eye on where you are heading.",
    reversed: "Impatience or inconsistency may be causing problems. Slowing down to consider the consequences could help your energy go further. Passion is powerful, but it can burn out quickly if it is not grounded. Pausing to plan your next move may help you turn excitement into lasting progress.",
  },
  "Queen of Wands": {
    keywords: ["Confidence", "Warmth", "Independence", "Charisma", "Determination"],
    upright: "Trust your abilities and allow yourself to take up space. Your warmth and enthusiasm may encourage others more than you realise. This card shines with confidence and warmth. Lead from the heart, be proud of who you are, and let your energy light the way for yourself and others.",
    reversed: "Your confidence may have been shaken, or it may be coming out as rivalry. Reconnecting with your own strengths can be more freeing than comparing yourself with others. Your light does not need to compete with anyone else's. Taking time to nurture your own sense of worth may help your natural confidence return.",
  },
  "King of Wands": {
    keywords: ["Vision", "Leadership", "Enterprise", "Boldness", "Influence"],
    upright: "This card invites you to turn ambition into direction. Lead with conviction and integrity, and you may inspire others to act too. You may be ready to step into a bolder role or to lead something with vision and courage. Trust your instincts and your ability to bring others along with you.",
    reversed: "Ambition may be turning into arrogance or control. Making room for others, and grounding your plans in reality, could help you lead well. Strong leadership includes listening, flexibility and humility. Consider whether your vision leaves space for the ideas and needs of those around you.",
  },
  "Ace of Cups": {
    keywords: ["New feelings", "Love", "Compassion", "Openness", "Renewal"],
    upright: "A fresh emotional beginning may bring openness, affection or compassion. Make room for connection and creativity, and notice what is stirring in your heart. This card can mark the start of a new relationship, a creative flow or a deeper sense of self-love. Allow your heart to open and to receive as well as to give.",
    reversed: "Feelings may be held back or hard to process right now. This card gently asks you to give your emotional needs the attention they deserve. It is okay if your heart feels a little closed or tired. Small acts of kindness toward yourself may help you reconnect with the feelings you have been holding back.",
  },
  "Two of Cups": {
    keywords: ["Partnership", "Mutual attraction", "Harmony", "Connection", "Agreement"],
    upright: "A meaningful connection can grow through mutual respect, shared feeling and a willingness to meet each other halfway. This card often speaks of partnership, friendship or a meaningful bond. Notice where there is mutual understanding in your life, and how you might nurture it.",
    reversed: "A connection may be out of balance. Consider whether both sides are giving equally, and whether an honest conversation could help. Relationships thrive on balance and openness. Expressing your needs clearly, and listening to the other person's needs, could help restore a sense of harmony.",
  },
  "Three of Cups": {
    keywords: ["Friendship", "Celebration", "Community", "Support", "Shared joy"],
    upright: "This is a time to celebrate friendship and community. Lean into the connections that support you, and enjoy what is worth celebrating. This is a time for joy, shared moments and the warmth of good company. Allow yourself to be supported, and to celebrate the people who make your life brighter.",
    reversed: "Social dynamics may be creating tension, or celebrations may be tipping into excess. Setting healthier boundaries could help you enjoy your connections again. Not every social connection will feel nourishing. Notice who leaves you feeling lifted, and consider giving more of your time to those connections.",
  },
  "Four of Cups": {
    keywords: ["Contemplation", "Apathy", "Discontent", "Withdrawal", "Missed opportunity"],
    upright: "You may be feeling dissatisfied or withdrawn. Take time to understand the feeling, while staying open to an opportunity you might otherwise overlook. Sometimes we need time to sit with our feelings before we can move forward. Be gentle with yourself, but stay curious about what might be offered to you.",
    reversed: "You may be emerging from a flat or uninspired phase and becoming more open to possibilities. Notice what you may have missed before. A renewed sense of interest or motivation may be returning. Allow yourself to say yes to something that feels quietly hopeful.",
  },
  "Five of Cups": {
    keywords: ["Loss", "Regret", "Disappointment", "Grief", "Perspective"],
    upright: "Disappointment deserves to be acknowledged, but not everything is lost. When you are ready, look at what still remains. Grief and regret are natural, and they deserve space. In time, you may find that something meaningful is still standing, waiting for you to turn toward it.",
    reversed: "You may be starting to accept a loss and turn toward healing. You can take the lesson with you without denying that it hurt. Healing is rarely a straight line. Each small step toward acceptance can bring more peace and a renewed sense of hope.",
  },
  "Six of Cups": {
    keywords: ["Nostalgia", "Childhood", "Kindness", "Memories", "Reunion"],
    upright: "Memories and familiar comforts may bring you a sense of warmth. Appreciate the past while seeing the present clearly. This card may bring a reunion, a sweet memory or a gentle reminder of simpler times. Let that warmth inspire kindness toward yourself and others.",
    reversed: "You may be ready to move beyond old patterns. Keep what shaped you, and allow yourself to grow into who you are now. Nostalgia can be comforting, but it can also keep you looking backward. Consider what you would like to carry forward, and what is ready to be left behind.",
  },
  "Seven of Cups": {
    keywords: ["Choices", "Fantasy", "Imagination", "Temptation", "Possibilities"],
    upright: "Many possibilities are competing for your attention. Take time to tell the genuine opportunities apart from wishful thinking. Your imagination may be full of ideas and dreams. Enjoy exploring them, and then ask which ones feel truly possible and aligned with who you are.",
    reversed: "Confusion may be starting to clear, or too many options may be making it hard to choose. Focusing on what is realistic could make the next step easier. Clarity often comes from narrowing things down. Choosing one path, even a small one, may bring more peace than trying to hold every possibility at once.",
  },
  "Eight of Cups": {
    keywords: ["Departure", "Searching", "Disillusionment", "Letting go", "Deeper meaning"],
    upright: "Something may no longer be fulfilling you. This card asks you to notice when it might be time to walk away and look for deeper meaning. Leaving something behind can be difficult, even when it is the right choice. Trust the part of you that is searching for something more meaningful.",
    reversed: "You may know that change is needed but feel unable to leave, or you may be returning to something without resolving what drew you away. Consider what would need to shift for you to move forward. Change can feel daunting, and it is okay to take your time. Being honest about what you really want may help you find the courage to move forward.",
  },
  "Nine of Cups": {
    keywords: ["Satisfaction", "Wish fulfilment", "Pleasure", "Gratitude", "Contentment"],
    upright: "A wish may be coming closer to fulfilment. Appreciate what you have achieved, and resist the urge to move the goalposts straight away. This card is often known as the wish card. Allow yourself to feel grateful, enjoy the moment and trust that your desires are worth honouring.",
    reversed: "Something may feel less fulfilling than you expected, or pleasure may be tipping into excess. This is a chance to reconsider what you truly want. Sometimes we discover that what we wanted is not quite what we need. That realisation can be a valuable step toward a more meaningful kind of happiness.",
  },
  "Ten of Cups": {
    keywords: ["Fulfilment", "Harmony", "Family", "Belonging", "Shared happiness"],
    upright: "Emotional fulfilment can come through harmony, belonging and supportive relationships. Notice where you already have these, and how you might nurture them. This card speaks of emotional fulfilment and lasting happiness. Let yourself appreciate the love and support around you, and the life you are creating together.",
    reversed: "A happy appearance may be hiding tension or mismatched expectations. Honest connection may matter more than holding on to an ideal picture. Perfect harmony is rare, and real connection can be messy. Gentle, honest conversations may help you build something more genuine and lasting.",
  },
  "Page of Cups": {
    keywords: ["Sensitivity", "Imagination", "Emotional openness", "Surprise", "Creative message"],
    upright: "Be open to unexpected inspiration, sincere messages and fresh feelings. Something small and surprising may carry more meaning than it first seems. This card brings a youthful, open-hearted energy. Let yourself be playful, intuitive and curious about what your feelings and imagination are trying to tell you.",
    reversed: "Feelings may be hard to express, or imagination may be becoming a way to avoid something. Reconnecting with your creativity in small steps could help. It is okay to feel vulnerable. Allowing yourself to express your feelings, even in small ways, may help you feel more connected to yourself and others.",
  },
  "Knight of Cups": {
    keywords: ["Romance", "Idealism", "Invitation", "Charm", "Following the heart"],
    upright: "An invitation or emotional opportunity may be on its way. Follow what feels meaningful to you, while keeping your expectations grounded. This card carries romance, creativity and a sense of following your heart. Let yourself be moved by what inspires you, while staying grounded in what is real.",
    reversed: "Idealism may be clouding your judgement, or charm may be hiding inconsistency. Look at people's actions as well as their promises. Dreams and feelings are valuable, but they work best alongside honesty and consistency. Notice whether the reality matches the promise, in others and in yourself.",
  },
  "Queen of Cups": {
    keywords: ["Compassion", "Intuition", "Emotional maturity", "Care", "Understanding"],
    upright: "Listen to your own feelings and to the feelings of others, while keeping healthy boundaries in place. You may have a deep well of empathy and intuition to draw on. Trust your emotional wisdom, and remember that caring for yourself is part of caring for others.",
    reversed: "You may be absorbing other people's emotions, or neglecting your own needs. This card invites you to gently re-establish your boundaries. Compassion is a gift, but it can be draining without limits. Taking time to rest and to tend to your own feelings may help you feel more balanced.",
  },
  "King of Cups": {
    keywords: ["Emotional balance", "Wisdom", "Diplomacy", "Compassion", "Self-control"],
    upright: "Strong feelings can be acknowledged without letting them take over. This card invites you to respond with compassion and thoughtful judgement. Emotional maturity can be a quiet source of strength. You may be able to stay calm and kind in a situation that others find overwhelming.",
    reversed: "Emotions may be suppressed, unpredictable or used to influence others. Look for an honest, balanced way to respond, both in yourself and in those around you. Holding feelings in can be as unbalanced as letting them overflow. Finding a safe, steady way to express what you feel may bring a sense of calm.",
  },
  "Ace of Swords": {
    keywords: ["Clarity", "Truth", "Breakthrough", "Communication", "New idea"],
    upright: "A moment of clarity or a powerful idea may cut through confusion. Seek the truth, and allow yourself to communicate directly. This card can mark a breakthrough, a new idea or a moment when everything suddenly makes sense. Trust your clarity, and use it to move forward with honesty.",
    reversed: "Facts may be unclear, or communication may be distorted. Check what you have heard before you make a decision. Taking a little time to gather more information, or to clarify what you mean, may help you avoid misunderstandings and make a clearer choice.",
  },
  "Two of Swords": {
    keywords: ["Indecision", "Stalemate", "Balance", "Avoidance", "Difficult choice"],
    upright: "You may be caught between two options. Consider both sides carefully, and notice whether there is a truth you have been avoiding. Avoiding a decision can feel safer for a while, but it may also keep you stuck. Trust that you are capable of choosing, even if no option feels perfect.",
    reversed: "A stalemate may be breaking, though new information could make the choice feel harder. Working through the facts step by step may help. You do not need to have every answer at once. Breaking the decision into smaller pieces may help you move forward with more confidence.",
  },
  "Three of Swords": {
    keywords: ["Heartbreak", "Grief", "Separation", "Painful truth", "Disappointment"],
    upright: "A painful truth or separation may need to be acknowledged. Understanding what happened is part of moving through it. Heartache is a natural part of life, and it deserves to be felt rather than pushed away. Allowing yourself to grieve can be the beginning of healing.",
    reversed: "You may be beginning to heal, or to let go of an old hurt. Give yourself time to recover, and try not to reopen familiar wounds. Healing takes time and gentleness. Being kind to yourself, and letting go of what you cannot change, may help you find peace again.",
  },
  "Four of Swords": {
    keywords: ["Rest", "Recovery", "Stillness", "Contemplation", "Retreat"],
    upright: "This card invites you to step back from demands and let your mind and energy recover before the next challenge. Rest is not a luxury; it is part of moving forward. Allow yourself a period of quiet, and trust that clarity will return when you are ready.",
    reversed: "You may be struggling to rest, or going back to activity too soon. Making recovery a real priority could help more than you expect. Burnout can creep in when we ignore the need for rest. Giving yourself permission to slow down may be the most helpful thing you can do right now.",
  },
  "Five of Swords": {
    keywords: ["Conflict", "Defeat", "Self-interest", "Tension", "Hollow victory"],
    upright: "A disagreement may be becoming more about winning than about resolving the issue. It may be worth considering what the conflict is really costing you. Winning at all costs can leave everyone feeling worse. Consider whether it is time to step back, find common ground or simply walk away.",
    reversed: "There may be a chance to make peace, or to recognise harm that was done. You can take responsibility for your part without accepting repeated mistreatment. Making peace does not always mean forgetting. It can mean choosing to move forward with clearer boundaries and a lighter heart.",
  },
  "Six of Swords": {
    keywords: ["Transition", "Moving on", "Passage", "Recovery", "Gradual progress"],
    upright: "You are moving away from difficulty toward calmer ground. The transition may take time, but a more manageable chapter is beginning. This card often speaks of moving on to something better. Be patient with the journey, and trust that calmer waters are ahead.",
    reversed: "Moving on may feel hard, or unresolved issues may be travelling with you. Consider what still needs attention for the transition to feel complete. Leaving the past behind can take time. Being gentle with yourself as you work through what remains may help you move forward more freely.",
  },
  "Seven of Swords": {
    keywords: ["Strategy", "Secrecy", "Deception", "Independence", "Evasion"],
    upright: "Thinking strategically may serve you well. It is also worth asking whether discretion is truly needed, or whether someone is avoiding accountability. Notice whether everything is being shared openly, including by you. Honesty and careful thought may help you protect yourself without losing your integrity.",
    reversed: "A secret may be coming to light, or you may be ready to admit something. Facing the truth and choosing accountability can bring a sense of relief. Being honest can feel uncomfortable, but it often brings freedom. Letting go of secrets, whether your own or others', may help you move forward with a clearer conscience.",
  },
  "Eight of Swords": {
    keywords: ["Restriction", "Powerlessness", "Fear", "Limiting beliefs", "Mental traps"],
    upright: "You may feel trapped, but fear and assumptions can make limits feel tighter than they are. Look for one step that is still within your control. Sometimes the biggest barriers are the stories we tell ourselves. Gently questioning those stories may show you that you are freer than you feel.",
    reversed: "You may be realising that some barriers are less fixed than they seemed. A new perspective could help you see the choices you have. Freedom often starts with a shift in thinking. Trust that you can take small, brave steps toward the life you want.",
  },
  "Nine of Swords": {
    keywords: ["Anxiety", "Worry", "Guilt", "Sleeplessness", "Mental distress"],
    upright: "Worry may feel overwhelming right now. Try to separate your fears from the facts, and reach out for support rather than carrying everything alone. Anxious thoughts can feel louder at night or when we are alone. Remember that you do not have to face them in silence, and that support is available.",
    reversed: "Anxiety may be easing, or hidden worries may be asking for your attention. Being honest with yourself and taking practical steps toward support could help. Facing your worries, rather than hiding from them, can bring relief. Talking things through with someone you trust may help them feel lighter.",
  },
  "Ten of Swords": {
    keywords: ["Ending", "Betrayal", "Rock bottom", "Finality", "Painful conclusion"],
    upright: "A difficult cycle may have reached its end. Accepting what is over can be the first step toward recovery. Even the hardest endings can make space for something new. Allow yourself to rest, and know that the worst may already be behind you.",
    reversed: "You may be recovering from an ending, or resisting one that has already happened. Allow yourself to heal, and try not to keep reopening what needs to close. Recovery is a process, and it is okay to take it slowly. Letting go of what has already ended may help you begin again with fresh energy.",
  },
  "Page of Swords": {
    keywords: ["Curiosity", "Vigilance", "Questions", "New ideas", "Communication"],
    upright: "This is a good time to ask questions, gather information and speak honestly. Quick thinking works best when it is paired with careful judgement. Your curiosity may lead you to valuable insights. Stay alert, keep learning, and trust your ability to think things through.",
    reversed: "Information may be unreliable, or words may be used carelessly. Check your sources, and be wary of passing on claims you have not confirmed. Being careful with your words, and checking what you hear, can help you avoid misunderstandings and keep your relationships strong.",
  },
  "Knight of Swords": {
    keywords: ["Ambition", "Decisiveness", "Speed", "Directness", "Intellect"],
    upright: "Move toward your goal with conviction, while leaving room for other perspectives and careful judgement. This card brings energy, focus and a desire to act quickly. Use that drive wisely, and consider how your words and actions affect others.",
    reversed: "Impulsiveness or aggression may be creating conflict. Pausing to consider the impact of your words and actions could change the outcome. Speed can be useful, but not when it leaves people or details behind. Slowing down slightly may help you reach your goal more smoothly.",
  },
  "Queen of Swords": {
    keywords: ["Clear judgement", "Independence", "Honesty", "Boundaries", "Discernment"],
    upright: "Look at the situation objectively and communicate honestly. Decide based on what you know, rather than what you wish were true. Clarity and honesty can be acts of kindness. Trust your perception, and do not be afraid to speak your truth with grace.",
    reversed: "Past pain may be making you guarded or critical. You can keep your discernment without letting your boundaries turn into walls. Protecting yourself is important, but so is staying open to connection. Softening your edges, without losing your clarity, may help you feel more at ease.",
  },
  "King of Swords": {
    keywords: ["Logic", "Authority", "Truth", "Ethics", "Strategic thought"],
    upright: "Reason and clear communication can help you make fair decisions. Let principles, rather than passing emotions, guide your choices. Clear thinking and integrity can help you navigate complex situations. Trust your ability to weigh things carefully and make sound decisions.",
    reversed: "Authority may be used unfairly, or logic may be used to control. It may be worth questioning motives and asking for accountability. Power works best when it is used fairly. Notice whether logic is being used to understand a situation, or to avoid feeling it.",
  },
  "Ace of Pentacles": {
    keywords: ["Opportunity", "Prosperity", "Material beginning", "Security", "Potential"],
    upright: "A tangible opportunity may offer greater stability or prosperity. Recognise the opening, and give it the care it needs to grow. This card often signals a new beginning in work, money, health or home. Plant the seed with care, and trust that steady effort can help it grow into something lasting.",
    reversed: "An opportunity may be delayed, poorly managed or overlooked. Checking the practical details and your preparation could make all the difference. Not every opportunity is the right one, and some take longer to arrive. Being patient and practical may help you recognise and prepare for the right one.",
  },
  "Two of Pentacles": {
    keywords: ["Balance", "Adaptability", "Priorities", "Change", "Juggling"],
    upright: "You may be juggling several responsibilities at once. Staying flexible, and adjusting your priorities as things change, can help you keep everything in balance. Life may feel busy, but you are capable of handling it. A little flexibility, and a sense of humour, can help you keep moving with ease.",
    reversed: "Too many demands may be competing for your attention. Simplifying, and deciding what truly needs your energy now, could ease the pressure. You do not have to keep every plate spinning. Letting go of one or two commitments may help you feel more in control and less stretched.",
  },
  "Three of Pentacles": {
    keywords: ["Teamwork", "Craftsmanship", "Collaboration", "Learning", "Recognition"],
    upright: "Progress comes through skill and working well with others. Value the feedback you receive, and take pride in developing your craft. Teamwork and shared effort can lead to something greater than any one person could achieve alone. Recognise your own contribution and the value of others' too.",
    reversed: "Collaboration may be strained, or quality may be slipping. Revisiting expectations and clarifying what each person brings could help. Good collaboration depends on clear communication and mutual respect. Making sure everyone feels heard may help the work come together more smoothly.",
  },
  "Four of Pentacles": {
    keywords: ["Security", "Conservation", "Control", "Possessiveness", "Holding on"],
    upright: "Protecting what you have can be sensible, but holding on too tightly may stop you from growing or from being generous. Security is important, and so is openness. Consider whether your need for control is protecting you, or keeping you from new experiences.",
    reversed: "You may be loosening your grip, or swinging toward careless spending. This is a chance to find a healthier relationship with security and resources. Finding balance with money and possessions can take time. Notice how you feel about security, and what would help you feel safe without holding on too tightly.",
  },
  "Five of Pentacles": {
    keywords: ["Hardship", "Insecurity", "Exclusion", "Loss", "Seeking help"],
    upright: "Hardship may be leaving you feeling unsupported. Help may be closer than it seems, so try not to let pride stop you from asking for it. Difficult times can feel isolating, but you are not alone. Reaching out, even in small ways, may open a door to support you had not noticed.",
    reversed: "Conditions may be improving, or you may be ready to accept support. Small, practical steps can help you move toward stability. Hard times often pass more easily with help. Allowing others to support you can be a sign of strength rather than weakness.",
  },
  "Six of Pentacles": {
    keywords: ["Generosity", "Giving", "Receiving", "Fairness", "Support"],
    upright: "The balance between giving and receiving matters here. Offer or accept help in ways that feel fair and respectful to everyone. Generosity can flow in both directions. Notice where you have something to share, and where you might allow yourself to receive.",
    reversed: "Support may come with conditions, or an exchange may feel unequal. It may help to look closely at the balance of power involved. Healthy exchanges leave both people feeling respected. Consider whether any arrangement in your life needs to be made fairer or clearer.",
  },
  "Seven of Pentacles": {
    keywords: ["Patience", "Assessment", "Investment", "Long-term growth", "Perseverance"],
    upright: "Take time to assess how your efforts are developing. Patience is valuable, and so is recognising that not every investment should continue unchanged. Growth often happens slowly and quietly. Trust the effort you have put in, and give yourself time to see the results.",
    reversed: "Results may be slower than you expected. Review what is working, and be wary of continuing something only because you have already put so much into it. It is okay to change direction if something is not working. Honest reflection may help you put your energy where it will make the most difference.",
  },
  "Eight of Pentacles": {
    keywords: ["Practice", "Dedication", "Skill", "Craft", "Mastery"],
    upright: "Improvement comes from practice, attention to detail and a commitment to developing your abilities. Steady effort may be quietly building something lasting. Dedication and practice can lead to real mastery. Take pride in your work, and enjoy the satisfaction of getting better at something you care about.",
    reversed: "You may be losing focus, or perfectionism may be holding you back. Aim for steady improvement rather than flawlessness. Progress, not perfection, is what matters. Coming back to your work with fresh focus may help you rediscover your enjoyment of it.",
  },
  "Nine of Pentacles": {
    keywords: ["Independence", "Comfort", "Self-sufficiency", "Achievement", "Refinement"],
    upright: "Enjoy the stability you have built through discipline and your own effort. You are invited to recognise how much you can rely on yourself. This card speaks of independence, comfort and self-respect. Let yourself enjoy what you have created, and take pride in what you have achieved.",
    reversed: "Your independence may feel less secure than it appears. Building genuine stability may matter more than measuring your worth through status. True security comes from within as well as from what you own. Consider what would help you feel safe, settled and confident in your own life.",
  },
  "Ten of Pentacles": {
    keywords: ["Legacy", "Wealth", "Family", "Stability", "Long-term security"],
    upright: "Think about what you are building over time, and how your choices affect your family or community. This card speaks of lasting security and resources that are shared. Your efforts may be laying foundations that will support you and those you love for years to come. Take pride in the legacy you are building.",
    reversed: "Security may be under strain, or disagreements about shared resources may arise. Revisiting your foundations and agreements could help. Long-term security often depends on clear communication and shared values. Taking time to talk openly about plans and expectations may prevent misunderstandings later.",
  },
  "Page of Pentacles": {
    keywords: ["Study", "Opportunity", "Practicality", "Ambition", "New skills"],
    upright: "A practical opportunity is offering you a chance to learn. Approach it with curiosity, and build your skills one step at a time. This card brings the energy of a student or beginner. Stay curious, be patient with yourself, and enjoy the process of learning something new.",
    reversed: "A useful opportunity may be slipping away through delay or distraction. Turning your intentions into a realistic plan could help you seize it. Small, consistent steps can make a big difference. Choosing one practical action and following through may help you regain momentum.",
  },
  "Knight of Pentacles": {
    keywords: ["Reliability", "Routine", "Patience", "Responsibility", "Steady progress"],
    upright: "Reliable effort and attention to detail create lasting results, even when progress does not feel dramatic. Steady progress can be deeply rewarding. Trust the value of patience and consistency, even when the results take time to show.",
    reversed: "Routine may have turned into stagnation, or caution may be preventing change. Consider where a little movement could help things feel less stuck. Routine can provide stability, but too much of it can make life feel dull. Trying something slightly different may help you feel more energised.",
  },
  "Queen of Pentacles": {
    keywords: ["Practical care", "Security", "Resourcefulness", "Nurturing", "Abundance"],
    upright: "This card invites you to combine warmth with practical competence. Care for yourself and others, while managing your resources wisely. The Queen of Pentacles speaks of nurturing, comfort and practical wisdom. You may be the steady presence others rely on, and it is important to feel supported too.",
    reversed: "You may be neglecting your own needs while looking after everyone else's. Restoring balance means including yourself in your care. You deserve the same care and attention you give to others. Making time for rest and nourishment may help you feel more balanced.",
  },
  "King of Pentacles": {
    keywords: ["Prosperity", "Stability", "Responsibility", "Security", "Material success"],
    upright: "Material stability is built through patience, discipline and sound judgement. Manage your resources responsibly and think about the long term. This card speaks of success, stability and the ability to provide for yourself and others. Trust your practical wisdom and your capacity to create lasting security.",
    reversed: "Wealth or status may be taking priority over everything else, or resources may be managed carelessly. It may be time to reconsider what security really means to you. Security is about more than wealth or possessions. Reflecting on what truly makes you feel safe and fulfilled may help you find a healthier balance.",
  },
};
