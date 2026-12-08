# **90-Day Agentic AI Engineering Roadmap**



3 Months

90 Days

Beginner to Production Engineer



Your uploaded file, **Agentic AI Using LangGraph**, contains 7 phases. We will convert the complete syllabus into a structured, day-wise 3-month learning and implementation plan.

**The objective is not just to learn Agentic AI concepts. The objective is to build, test, deploy and operate real-world AI agents.**

**Your 90-day target**

# **90**

Days of learning

# **7**

Learning phases

# **3**

Major projects

# **1**

Production-ready capstone

**Daily study structure (recommended)**

- 45 minutes – Theory and concepts
- 60 minutes – Hands-on coding
- 30 minutes – Practical exercises
- 15 minutes – Notes and revision

Approximately 2.5 hours daily. This is a proposed schedule, not a requirement from the source file.

## **Overall 90-day structure**

| Phase | Days  | Focus                         |
| ----- | ----- | ----------------------------- |
| 1     | 1–8   | Introduction to Agentic AI    |
| 2     | 9–15  | Async Python & Pydantic       |
| 3     | 16–27 | LangChain & Multi-Agent       |
| 4     | 28–45 | LangGraph Core                |
| 5     | 46–65 | Memory, RAG, HITL, Monitoring |
| 6     | 66–76 | Deployment & Production       |
| 7     | 77–90 | Real-world projects           |

## **Month 1 – Foundations, Python and LangChain**

Days 1–30

**Month 1 outcome:** Understand Agentic AI, prepare Python skills and build your first single-agent and multi-agent applications.

### **Phase 1: Introduction to Agentic AI (Days 1–8)**

Source syllabus: Phase 1

| Day | Topics                                                    | Practical assignment                             |
| --- | --------------------------------------------------------- | ------------------------------------------------ |
| 1   | What is AI? Traditional AI vs Generative AI vs Agentic AI | Understand differences with examples             |
| 2   | Evolution from Chatbots to Autonomous Agents              | Compare ChatGPT chatbot vs AI agent              |
| 3   | LLM applications vs AI agents                             | Design a basic agent architecture                |
| 4   | Agentic behaviours: Reasoning, Planning, Memory           | Draw an agent workflow                           |
| 5   | Tool usage and decision-making                            | Design an agent that uses a calculator           |
| 6   | Limitations of plain LLMs                                 | Identify hallucination and knowledge limitations |
| 7   | Agent architecture: Prompts, Tools, Memory, Reflection    | Create an architecture diagram                   |
| 8   | Environment instructions and Human Feedback               | Build a basic prompt-driven agent design         |

**Milestone:** You should be able to explain how an AI agent works and identify its major components.

### **Phase 2: Asynchronous Programming and Pydantic (Days 9–15)**

Source syllabus: Phase 2

| Day | Topics                         | Practical assignment                     |
| --- | ------------------------------ | ---------------------------------------- |
| 9   | Python fundamentals revision   | Functions, classes, modules              |
| 10  | Async programming fundamentals | Understand synchronous vs asynchronous   |
| 11  | `async` and `await`            | Write async functions                    |
| 12  | Event loops and concurrency    | Execute multiple async tasks             |
| 13  | Async API handling             | Call an external API asynchronously      |
| 14  | Why async is useful in agents  | Build concurrent tool calls              |
| 15  | Pydantic and data validation   | Create validated request/response models |

**Milestone:** Build an asynchronous Python API client with Pydantic validation.

### **Phase 3: LangChain Agent Fundamentals (Days 16–27)**

Source syllabus: Phase 3

| Day | Topics                                  | Practical assignment                |
| --- | --------------------------------------- | ----------------------------------- |
| 16  | Introduction to LangChain               | Understand LangChain architecture   |
| 17  | LLM setup                               | Connect an existing LLM API         |
| 18  | Prompt templates                        | Create reusable prompts             |
| 19  | Structured output                       | Generate structured JSON responses  |
| 20  | LangChain tools                         | Create custom Python tools          |
| 21  | Agent executor                          | Build your first single AI agent    |
| 22  | Tool calling and execution              | Connect multiple tools              |
| 23  | Error handling and tool responses       | Handle tool failures                |
| 24  | Introduction to Multi-Agent Systems     | Understand agent roles              |
| 25  | Agent collaboration and delegation      | Design researcher and writer agents |
| 26  | Sequential and collaborative execution  | Implement multi-agent workflow      |
| 27  | End-to-end LangChain multi-agent system | Build a small research assistant    |

**Month 1 project**

[ReasFlow: Assisting Reasoning-Centric Scientific Discovery via a Knowledge-Based Multi-Agent System — ReasLab Blog](https://images.openai.com/static-rsc-4/mXRGKJE9nOvWy1dsCM57kz9WDDFGVnv2vu9yTAsCCH_QliW8FHkymQgGJE9L7RYcQ0DxqCt6hflO3jpyMJT6igAbHfMHINQOPKmXaG93V_1ckeC3sPuFckn3QWQPdYC5RWBFCzjXlRYUG9qxUeZz9JTnLBGqnBDgVkErpD_lOiQ?purpose=inline)

[blog.reaslab.io](https://blog.reaslab.io/blog/reasflow-intro/?utm_source=chatgpt.com)

**Project 1: AI Research Assistant**

Features:

- User query handling
- Research agent
- Information processing agent
- Final response generation
- Tool integration

Month 1 milestone

Working single-agent and multi-agent applications.

## **Month 2 – LangGraph, Memory and Autonomous Agents**

Days 31–60

**Month 2 outcome:** Learn the core orchestration framework and build an agentic chatbot with persistence, tools, RAG and human approval.

### **Phase 4: LangGraph – Core Section (Days 28–45)**

Source syllabus: Phase 4

| Day | Topics                                | Practical assignment                |
| --- | ------------------------------------- | ----------------------------------- |
| 28  | Introduction to LangGraph             | Understand graph-based architecture |
| 29  | Why LangGraph? LangChain vs LangGraph | Compare both frameworks             |
| 30  | Graph-based workflows                 | Draw a workflow graph               |
| 31  | State management                      | Create shared agent state           |
| 32  | Nodes and edges                       | Implement basic nodes and edges     |
| 33  | Conditional edges                     | Implement decision-based routing    |
| 34  | Start and End nodes                   | Create a complete graph             |
| 35  | Graph compilation and StateGraph      | Compile and execute a graph         |
| 36  | CheckPointers (checkpointing)         | Implement checkpoint persistence    |
| 37  | Message State                         | Manage conversation messages        |
| 38  | Sequential workflows                  | Build sequential execution          |
| 39  | Parallel workflows                    | Execute multiple branches           |
| 40  | Conditional workflows                 | Build conditional routing           |
| 41  | Iterative workflows                   | Implement loops                     |
| 42  | Workflow pattern selection            | Compare four workflow patterns      |
| 43  | Basic chatbot architecture            | Create chatbot graph                |
| 44  | Message handling                      | Handle user input and AI responses  |
| 45  | Simple agentic chatbot                | Build complete LangGraph chatbot    |

**Milestone:** You can independently create and execute LangGraph workflows.

### **Phase 5: Memory, Planning, Monitoring and Autonomous Systems (Days 46–65)**

Source syllabus: Phase 5

| Day | Topics                             | Practical assignment                      |
| --- | ---------------------------------- | ----------------------------------------- |
| 46  | Why persistence is required        | Understand agent persistence              |
| 47  | Agent memory                       | Design memory architecture                |
| 48  | Short-term memory                  | Maintain conversation context             |
| 49  | Chat history                       | Store and retrieve messages               |
| 50  | Streaming responses                | Implement token streaming                 |
| 51  | Chat threading                     | Manage multiple conversation threads      |
| 52  | Conversation management            | Handle conversation lifecycle             |
| 53  | Permanent chat persistence         | Store conversations in a database         |
| 54  | Tool integration in LangGraph      | Connect custom tools                      |
| 55  | Search tool                        | Integrate search capabilities             |
| 56  | Calculator tool                    | Build calculator tool                     |
| 57  | API tool                           | Connect external REST APIs                |
| 58  | Introduction to RAG                | Understand retrieval-augmented generation |
| 59  | Document processing and embeddings | Load and embed documents                  |
| 60  | Vector database integration        | Implement ChromaDB retrieval              |
| 61  | RAG in Agentic Chatbot             | Connect RAG with LangGraph                |
| 62  | Human-in-the-loop workflows        | Implement approval and interruption       |
| 63  | LangSmith monitoring               | Trace agent executions                    |
| 64  | Debugging agent behaviour          | Investigate failed executions             |
| 65  | Complete autonomous chatbot        | Integrate memory, RAG, tools and HITL     |

**Month 2 project**

[How to Build an Agentic RAG Chatbot With Memory Using LangGraph and Mem0](https://images.openai.com/static-rsc-4/YonF04vdsXtkrZ_TyvmHpeh21K6UJOcAz4c6KvNc24qx3xZ5VoBx6yc6Dejgw4CnyhWafBej1P9mHbrFBl2kRjXgjfzWJpdN-yaf33gdVqspJ8FPXLlyDMFt93LxII4C06io2nG4JjwtleaYVIvqTpw5aTZ0JQzulsanHT8bQtY?purpose=inline)

[mem0.ai](https://mem0.ai/blog/agentic-rag-chatbot-with-memory?utm_source=chatgpt.com)

**Project 2: Your Own ChatGPT Agent**

Technology stack:

- LangGraph – Agent orchestration
- LangChain – LLM and tool integrations
- FastAPI – Backend APIs
- ChromaDB – Vector database
- SQLAlchemy – Database operations
- LangSmith – Monitoring

Features:

- Persistent conversations
- Multiple chat threads
- Document-based question answering
- Search and calculator tools
- Human approval
- Streaming responses

Month 2 milestone

A complete agentic chatbot with persistence and RAG.

## **Month 3 – Production Engineering and Real-World Projects**

Days 61–90

**Month 3 outcome:** Deploy your AI applications and build practical multi-agent systems.

### **Remaining Phase 5 (Days 61–65)**

| Day | Topics                         | Practical assignment                 |
| --- | ------------------------------ | ------------------------------------ |
| 61  | RAG in Agentic Chatbot         | Connect RAG with LangGraph           |
| 62  | Human-in-the-loop workflows    | Implement approval and interruption  |
| 63  | LangSmith monitoring           | Trace agent executions               |
| 64  | Debugging agent behaviour      | Investigate failed executions        |
| 65  | Autonomous chatbot integration | Complete memory, tools, RAG and HITL |

### **Phase 6: Deployment and Production Engineering (Days 66–76)**

Source syllabus: Phase 6

| Day | Topics                         | Practical assignment                       |
| --- | ------------------------------ | ------------------------------------------ |
| 66  | Production architecture        | Design backend and deployment architecture |
| 67  | FastAPI backend                | Build REST APIs                            |
| 68  | Database setup                 | Integrate PostgreSQL                       |
| 69  | Production folder structure    | Organize application modules               |
| 70  | Environment variables          | Configure API keys and secrets             |
| 71  | Docker fundamentals            | Create Dockerfile                          |
| 72  | Dockerizing Agentic AI chatbot | Containerize the application               |
| 73  | GitHub Actions CI/CD           | Create automated pipeline                  |
| 74  | AWS deployment                 | Deploy application to AWS                  |
| 75  | Render deployment              | Deploy application using Render            |
| 76  | Logging and monitoring basics  | Add production logging and health checks   |

**Deployment architecture**

**Frontend / Chat Interface**

**FastAPI Backend**

**LangGraph Agent Engine**

**LLM APIs**

Groq / OpenAI

**Tools**

Search / APIs

**PostgreSQL**

Chat persistence

**ChromaDB**

Vector storage

**Docker + CI/CD + AWS / Render**

### **Phase 7: Final Projects – End-to-End Real-World Agentic AI (Days 77–90)**

Source syllabus: Phase 7

We will divide the final 14 days into three projects.

**Project A – End-to-End Agentic Chatbot (Days 77–81)**

| Day | Assignment                              |
| --- | --------------------------------------- |
| 77  | Design complete chatbot architecture    |
| 78  | Implement LangGraph, tools and database |
| 79  | Integrate RAG, ChromaDB and HITL        |
| 80  | Integrate LangSmith and test workflows  |
| 81  | Deploy chatbot to AWS / Render          |

**Project B – Your Own ChatGPT Agent (Days 82–85)**

| Day | Assignment                                  |
| --- | ------------------------------------------- |
| 82  | Design ChatGPT-style agent architecture     |
| 83  | Implement FastAPI, LangGraph and SQLAlchemy |
| 84  | Integrate LLMs, ChromaDB and memory         |
| 85  | Test, debug and deploy the application      |

**Project C – TripMate AI Multi-Agent Travel Planner (Days 86–90)**

[Europe by Rail: AI-Planned Train Trip | Yanvara](https://images.openai.com/static-rsc-4/D66TkmJHoIP8cvOisaQAUQ-nYWzexqNpjzK7TUYBv14LcHng5xJBTLKk8aa0leWZ7_tiZYzTytAQ3pKJSfA6A9c9ewF9pUJDCHWi4yTCsxotJSEeoWxe04loxXPWEhI3LyJZx7rTtt4_9xWEJl02d4tXiNlKJoJDxc2w499Dyxk?purpose=inline)

[yanvara.com](https://yanvara.com/blog/europe-by-rail-planning-train-trip-with-ai?utm_source=chatgpt.com)

| Day | Assignment                                       |
| --- | ------------------------------------------------ |
| 86  | Design multi-agent travel planner architecture   |
| 87  | Build destination research and itinerary agents  |
| 88  | Integrate Groq, LangGraph and PostgreSQL         |
| 89  | Build FastAPI APIs and agent collaboration       |
| 90  | End-to-end testing, deployment and documentation |



Final milestone

&#x20;Three working AI applications, including a deployed multi-agent travel planner.



## **Month-wise checkpoints**

| Month   | Days  | Expected achievement                                                     |
| ------- | ----- | ------------------------------------------------------------------------ |
| Month 1 | 1–30  | Agentic AI fundamentals, Python async, LangChain and beginning LangGraph |
| Month 2 | 31–60 | LangGraph mastery, memory, tools, RAG fundamentals                       |
| Month 3 | 61–90 | HITL, monitoring, production deployment and three final projects         |

Note: Some phases intentionally continue across month boundaries. The final project work starts on Day 77.

## **Recommended technology stack**

These are the technologies referenced in your source syllabus, organized by purpose.

| Area                | Technology     |
| ------------------- | -------------- |
| Programming         | Python         |
| Agent framework     | LangChain      |
| Agent orchestration | LangGraph      |
| LLM                 | Groq / OpenAI  |
| API development     | FastAPI        |
| Validation          | Pydantic       |
| Database            | PostgreSQL     |
| ORM                 | SQLAlchemy     |
| Vector database     | ChromaDB       |
| Monitoring          | LangSmith      |
| Containerization    | Docker         |
| CI/CD               | GitHub Actions |
| Cloud               | AWS / Render   |

## **Progress tracker**

You can track your progress as you study.

**90-day learning progress**

# **0%**

0 of 90 days completed

**Phase 1 – Agentic AI Introduction**

Days 1–8

0/8 completed

12345678

**Phase 2 – Async Python & Pydantic**

Days 9–15

0/7 completed

9101112131415

**Phase 3 – LangChain**

Days 16–27

0/12 completed

161718192021222324252627

**Phase 4 – LangGraph**

Days 28–45

0/18 completed

282930313233343536373839404142434445

**Phase 5 – Memory, RAG & HITL**

Days 46–65

0/20 completed

4647484950515253545556575859606162636465

**Phase 6 – Deployment**

Days 66–76

0/11 completed

6667686970717273747576

**Phase 7 – Final Projects**

Days 77–90

0/14 completed

7778798081828384858687888990

Reset progress

## **How we will study**

My recommendation is to follow this sequence:

1. Understand the concept.
2. See a practical architecture.
3. Write the code yourself.
4. Build a small working feature.
5. Debug and test it.
6. Move to the next topic only after understanding the previous one.

**One important rule:** Don't spend all three months watching tutorials. Spend most of your time implementing systems.

The plan above is based on your uploaded syllabus.&#x20;

Agentic-Ai-Using-LangGraph.txt
