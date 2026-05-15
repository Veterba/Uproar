Uproar AS — Company Brief for Landing Page
What Uproar AS is (one paragraph)
Uproar AS is a Norway-based B2B AI company that delivers custom-trained AI assistants for businesses. Unlike services that wrap ChatGPT or Claude with a system prompt, Uproar fundamentally inverts the standard LLM training architecture: instead of ~99% internet data and ~1% client context (the typical RAG approach), Uproar trains models with ~70% client-specific data and ~30% curated industry context. The result is an AI that doesn't act like the company — it is the company, in terms of voice, knowledge, and behavior. All training and inference happen on Uproar's own infrastructure in Norway. Client data never leaves the EU and is never used to train models for other clients.
The core philosophical position
"AI should adapt to humans, not the other way around."
Every other AI company forces businesses to learn prompt engineering, write elaborate system instructions, and bend their workflows to fit the tool. Uproar reverses this. The user does their normal work. The AI has already been trained to understand the company's voice, terminology, and context. No prompt engineering required.
This isn't a marketing slogan — it's a literal architectural choice expressed in the 70/30 training ratio.
Why this exists (the problem)
Most companies using generic AI today face four hidden costs:

Prompt tax — employees waste time re-explaining their business to the AI in every conversation
Voice collapse — AI-generated content sounds the same across all companies (the "delve / tapestry / in today's fast-paced world" problem)
Inconsistency — every employee prompts differently, so output varies wildly
Trust gap — companies fear sending sensitive data to OpenAI/Anthropic, so they withhold the most valuable context, making the AI less useful

How it works (technical, simplified)

Start with an open-source base model (Llama, Mistral, Qwen)
Collect the client's data: emails, documents, website copy, internal wikis, past marketing
Fine-tune the model using LoRA/QLoRA on Uproar's servers in Norway
Add ~30% carefully curated industry context to maintain general knowledge
Deploy the customized model on Uproar's GPU servers (RTX 6000 Ada / A100)
Optional: hybrid architecture with RAG layer for frequently changing facts (prices, current projects)

The training period is positioned to clients as "onboarding an AI employee" — typically 3-4 weeks, like hiring a new hire who needs to learn the company.
The four phases of onboarding an Uproar AI

Interview (week 1) — Uproar team meets with the client, maps data sources, defines tone and use cases
Training (weeks 2-4) — Model is fine-tuned on the client's data on Uproar's secure servers in Norway
Probation (weeks 5-6) — Client tests the AI under Uproar's guidance, adjustments made
Full hire (week 7+) — AI goes into daily use, with ongoing learning from new company data

Product lineup — named AI roles, not features
Each Uproar AI has a name and a specialization. This humanizes the product and reinforces the "AI as employee, not tool" framing.

Anna — External communication (emails to customers, social posts, press releases, newsletters)
Erik — Internal documentation (meeting notes, procedures, wikis, training materials)
Magnus — Visual sketches and concepts (trained on the company's brand book and past visual work)
Lise — Cross-department translator (sits in Slack/Teams, translates between technical, marketing, and business teams in real-time)

Companies can subscribe to one or several. Each one is trained separately on the relevant subset of the company's data.
Target audience
Primary: Communication leads and department heads at small-to-medium businesses (20-200 employees) who are responsible for both internal and external communication. They feel the four hidden costs daily but can't articulate why ChatGPT doesn't feel like enough. Not technical buyers — need to be spoken to in business outcomes, not architecture details.
Secondary: Technical buyers (CTOs, AI leads) who do want to understand the architecture and will dig deeper.
Industries especially well-served: legal firms, financial services, healthcare, government contractors, agencies — anyone with strict confidentiality requirements who can't send data to US cloud providers.
Positioning vs alternatives

vs ChatGPT/Claude — those are universal models pretending to be your company through prompts. Uproar IS your company.
vs RAG-only solutions — RAG is a cheat sheet for a stranger. Uproar's model has internalized the company's identity.
vs hiring more people — Uproar costs roughly 10-20% of an additional full-time hire, scales without HR overhead, works 24/7.

Key differentiators / selling points

Data sovereignty: training and inference fully in Norway / EU; GDPR-native; Schrems II-safe
Data isolation: a client's data is never used to train another client's model
Architectural honesty: 70/30 is not marketing — it's measurable in the training dataset
AI-as-employee framing: onboarding, probation, performance reviews; not a SaaS subscription
Exit guarantee: if a client cancels, they get their model weights and all their data back
Hybrid approach when needed: fine-tuning for identity + RAG layer for fast-changing facts

Tone of voice

Direct, human, slightly understated — opposite of "revolutionary AI-powered synergy"
Confident about technical depth but not arrogant
Concrete numbers and timelines, never vague promises
Comfortable saying "no" — e.g., "if you're a 5-person team, you don't need us, use ChatGPT with a good system prompt"
Norwegian sensibility: pragmatic, transparent, slightly dry

Pricing positioning (not exact prices on the page)

Premium B2B — costs less than a full-time hire, more than a SaaS subscription
Specific numbers come up only in the booked call
Norwegian market reference: typical onboarding 80,000-120,000 NOK, monthly 15,000-25,000 NOK
Smaller tier exists for businesses that don't need full custom training (shared base model + per-client LoRA adapter)
Pricing is intentionally not self-serve — this is enterprise, requires a conversation

Common objections to address

"How is this different from RAG?"
"Will my data be used to train other clients' AIs?" (Never.)
"What happens if I cancel?" (You get your model weights and data back.)
"Why not just use ChatGPT Enterprise?"
"How long until the AI sounds like us?" (Usable in 3-4 weeks, refined over months.)
"Isn't this overkill for our size?" (For 5-person teams: yes. For 20+: no.)

One-line summaries for taglines / hero / meta

"Your voice. Your AI."
"An AI that learns from you, not the other way around."
"70% you. 30% world. 100% yours."
"We onboard an AI to your company. Not the other way around."
"Built in Norway. Trained on your data. Sounds like you."

The manifesto (closing position)
There's a public debate about what AI does to creative work, communication, and human language. Most see two options: embrace AI fully and let it take over, or resist and fall behind. Uproar believes in a third path — AI that doesn't replace humans, but learns from them and amplifies what they're already good at. It's a technological stance, but also a human one: we want a working life where employees don't have to "become more like AI" to be effective, and a communication world where each company's voice still sounds different from its neighbor's, even when both use AI.  