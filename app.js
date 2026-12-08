const resource = (label, url) => ({ label, url });

const phases = [
  {
    id: 1, title: "Introduction to Agentic AI", short: "Agentic AI", days: "01—08",
    outcome: "Explain how agents work and identify their building blocks.",
    intro: "Start with the mental model. An agent is not simply a clever prompt: it is a system that observes context, chooses actions, uses tools, and evaluates what happened. Learn where that loop helps—and where it needs guardrails.",
    prerequisites: ["Basic computer literacy", "Curiosity about AI", "No prior ML required"],
    resources: [resource("What are AI agents? · Anthropic", "https://www.anthropic.com/engineering/building-effective-agents"), resource("Prompt engineering guide · Anthropic", "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview"), resource("Generative AI · Google Cloud", "https://cloud.google.com/use-cases/generative-ai")],
    lessons: [
      ["What is AI? Traditional vs generative vs agentic AI", "Compare the three approaches using one real-world problem.", "Traditional AI learns patterns to classify or predict; generative models produce new content from learned distributions. Agentic systems add a control loop: they can interpret a goal, select actions, call tools, and adapt based on results. These are complementary approaches, not a ladder where one makes the others obsolete."],
      ["From chatbots to autonomous agents", "Compare a chatbot conversation with an agent completing a task.", "A scripted chatbot primarily maps messages to replies. A tool-using assistant can retrieve information or perform bounded actions, while an agent can plan multiple steps and react to observations. Autonomy is a spectrum: each increase in initiative also increases the need for permissions, observability, and recovery."],
      ["LLM applications vs AI agents", "Sketch an application and an agent for the same user request.", "An LLM application may use a model as one component in a deterministic pipeline. An agent gives the model some control over the next operation, typically by selecting among tools or routes. Use the least autonomous design that meets the task: predictable workflows are easier to test and operate."],
      ["Agentic behaviors: reasoning, planning, memory", "Draw an agent loop and mark where it plans, acts, and remembers.", "Reasoning proposes how to make progress; planning structures that proposal into steps; memory supplies useful context across steps or sessions. An implementation should distinguish internal working state from durable memory and validate plans against available capabilities instead of treating generated reasoning as ground truth."],
      ["Tool use and decision-making", "Design a calculator tool and define when the agent may call it.", "A tool is a typed interface to an operation outside the model: search, calculation, or an API request. The model can choose a tool and provide arguments, while ordinary program code validates inputs, executes the operation, and returns a bounded result. Treat tool invocation as a permission boundary."],
      ["Limitations of plain LLMs", "List likely failure modes for a model-only answer to a current question.", "A language model generates plausible continuations from learned patterns; by itself it cannot guarantee factuality, freshness, or successful execution of an action. Context limits, ambiguity, biased data, and sampling variation affect outputs. Retrieval, tools, constraints, and evaluation reduce specific risks but do not eliminate the need for verification."],
      ["Agent architecture: prompts, tools, memory, reflection", "Create an architecture diagram for a support assistant.", "A practical agent separates policy and instructions, model inference, tool adapters, state or memory, and orchestration. Reflection can mean evaluating a result against explicit criteria and retrying or escalating—not asking a model to repeatedly critique itself without a stopping rule. Keep dependencies observable and independently testable."],
      ["Environment instructions and human feedback", "Write an agent policy with a clear approval point for consequential actions.", "Environment instructions define the operating context, available resources, and boundaries. Human feedback can correct a response, approve an action, or redirect the workflow. For consequential operations, design the approval step into the control flow and show the reviewer the proposed action and relevant evidence."]
    ]
  },
  {
    id: 2, title: "Async Python & Pydantic", short: "Async Python", days: "09—15",
    outcome: "Build an asynchronous Python API client with validated data.",
    intro: "Agent workloads spend much of their time waiting on model and tool APIs. Async I/O lets one process make progress on other work while a request waits, while Pydantic turns loose external data into explicit, validated contracts.",
    prerequisites: ["Python functions and modules", "Basic types and exceptions", "Comfort with the command line"],
    resources: [resource("asyncio · Python docs", "https://docs.python.org/3/library/asyncio.html"), resource("Coroutines and tasks · Python docs", "https://docs.python.org/3/library/asyncio-task.html"), resource("Pydantic documentation", "https://docs.pydantic.dev/latest/")],
    lessons: [
      ["Python fundamentals revision", "Refactor a small script into functions, a class, and importable modules.", "Functions package behavior behind clear inputs and outputs; classes group state with related behavior; modules provide reusable namespaces. These basics make an agent's tools and orchestration easier to test. Prefer small units with explicit types and errors over one large function that hides side effects."],
      ["Asynchronous programming fundamentals", "Compare elapsed time for sequential waits and concurrent I/O waits.", "Synchronous code blocks its current thread while an operation waits. Asynchronous code cooperatively yields control during I/O, allowing other tasks on the event loop to run. This helps latency-bound workloads; it does not automatically make CPU-heavy computation faster."],
      ["async and await", "Write a coroutine that fetches data and await its result from an async entry point.", "Calling an async function creates a coroutine; it does not run it to completion until awaited or scheduled. `await` suspends the current coroutine while the event loop can run other tasks. Awaiting sequentially is still sequential, so concurrency requires scheduling independent work together."],
      ["Event loops and concurrency", "Run several independent simulated requests concurrently and handle each result.", "An event loop schedules coroutines and resumes them when awaited operations become ready. Concurrency interleaves progress; parallelism executes work simultaneously on multiple cores. Async programs need explicit timeouts, cancellation handling, and bounded concurrency to remain reliable under load."],
      ["Async API handling", "Call a public API asynchronously and validate its response shape.", "An async HTTP client avoids blocking the event loop during network waits. A robust client sets connection and request timeouts, checks status codes, handles expected transport errors, and parses the response against a known schema. Retry only transient failures and avoid retrying non-idempotent operations blindly."],
      ["Why async is useful in agents", "Run two independent tool calls concurrently and combine their results.", "An agent may wait on several independent sources—search, internal APIs, or model calls. Running independent I/O concurrently can reduce total latency from roughly the sum of waits toward the longest wait. Preserve cancellation and error context, and avoid parallelizing steps whose inputs depend on earlier results."],
      ["Pydantic and data validation", "Create request and response models with required fields and constraints.", "Pydantic parses Python data into declared models and reports structured validation errors when inputs do not match. Models form contracts between API endpoints, tools, and agent nodes. Validation improves reliability at boundaries; it cannot establish that syntactically valid data is true or safe."]
    ]
  },
  {
    id: 3, title: "LangChain Agent Fundamentals", short: "LangChain", days: "16—27",
    outcome: "Build a single agent, then coordinate a small multi-agent workflow.",
    intro: "Learn the building blocks around model calls: reusable prompts, typed output, tools, and execution. Then explore multi-agent designs as a coordination problem—use separate roles only when they genuinely improve a workflow.",
    prerequisites: ["Python functions and basic types", "Async basics are helpful", "API credentials stored safely"],
    resources: [resource("LangChain introduction", "https://python.langchain.com/docs/introduction/"), resource("Models · LangChain", "https://python.langchain.com/docs/concepts/chat_models/"), resource("Tools · LangChain", "https://python.langchain.com/docs/concepts/tools/")],
    lessons: [
      ["Introduction to LangChain", "Map a model, prompt, tool, and output parser to their jobs.", "LangChain provides integrations and composable abstractions for connecting models with prompts, tools, and data. Its value is reducing adapter work, not replacing an understanding of the underlying request and response flow. Keep framework abstractions at boundaries so core application logic remains understandable."],
      ["LLM setup", "Configure a model client from environment variables and make one bounded request.", "A model integration wraps provider-specific request and response details behind a consistent interface. Select a model based on quality, latency, context needs, and cost, then make limits explicit. Never embed API keys in source or logs; treat model output as untrusted input."],
      ["Prompt templates", "Create a reusable prompt with explicit variables and a small test set.", "A prompt template separates stable instructions from changing user data. Clear task definitions, relevant context, and output expectations reduce ambiguity, but prompts are not security controls. Test templates against representative and adversarial examples, and keep untrusted content clearly delimited."],
      ["Structured output", "Ask a model for a typed response and validate it before using it.", "Structured output constrains a model response to a schema such as fields, types, and enumerated values. Provider-native structured generation or constrained decoding can improve shape reliability, but semantic correctness still requires application checks. Reject or repair invalid results explicitly rather than quietly assuming success."],
      ["LangChain tools", "Implement a custom tool with a narrow schema and a useful description.", "A tool pairs a name and description with a callable operation and an input schema. The description guides tool selection; the schema constrains arguments; the implementation owns authorization, validation, and side effects. Keep tools small and return concise, relevant results."],
      ["Agent executor", "Build an agent that uses one safe, deterministic tool.", "An agent executor coordinates model decisions and tool calls until a final answer or stopping condition is reached. The loop needs limits on iterations and execution time, clear tool errors, and a defined fallback when the model cannot proceed. A successful response should not conceal a failed tool operation."],
      ["Tool calling and execution", "Connect two tools and inspect the chosen tool, arguments, and result.", "Tool calling is a structured handoff: the model requests an operation, application code validates and runs it, and the result returns to the model. Separate the model's proposed arguments from the executed action. Add authorization and confirmation around writes, external messages, or other consequential effects."],
      ["Error handling and tool responses", "Simulate a tool timeout and return a clear, recoverable error.", "Tool failures include invalid input, timeouts, rate limits, permission denials, and upstream errors. Normalize these into informative outcomes without leaking secrets or pretending an action succeeded. Retry only when the error is transient and the operation is safe to repeat."],
      ["Introduction to multi-agent systems", "Identify which parts of a research task benefit from distinct agent roles.", "A multi-agent system distributes work among specialized prompts or processes and coordinates their results. It can provide useful separation of concerns, but adds communication cost, latency, and failure modes. Establish whether parallelism, specialization, or independent review justifies that complexity."],
      ["Agent collaboration and delegation", "Design a researcher-to-writer handoff with a structured evidence payload.", "Delegation works best when the receiving agent gets a clear subtask, bounded tools, and a typed handoff containing evidence and provenance. Define who owns the final decision and how disagreement is handled. Agents should not receive broader permissions merely because they are separate roles."],
      ["Sequential and collaborative execution", "Implement a sequential researcher/writer flow and note where tasks could run in parallel.", "Sequential execution passes outputs in order when later work depends on earlier findings. Collaborative or parallel execution gathers independent outputs before synthesis. A workflow graph should encode these dependencies explicitly and define behavior for partial failures and conflicting results."],
      ["End-to-end LangChain multi-agent system", "Build a small research assistant with sources, synthesis, and a final answer.", "An end-to-end system combines user input, orchestration, bounded tools, intermediate state, and a final response. Preserve source references through each handoff so synthesis can distinguish evidence from inference. Evaluate task completion and citation quality, not just whether the final prose sounds polished."]
    ]
  },
  {
    id: 4, title: "LangGraph Core", short: "LangGraph", days: "28—45",
    outcome: "Design, compile, and run stateful graph workflows with routing and loops.",
    intro: "Model your application as a graph rather than an invisible chain of decisions. Explicit state, nodes, edges, and checkpoints make an agent's route easier to inspect, resume, test, and control.",
    prerequisites: ["Python and typed data structures", "Model and tool calling basics", "Functions that transform inputs into outputs"],
    resources: [resource("LangGraph overview", "https://docs.langchain.com/oss/python/langgraph/overview"), resource("Graph API concepts", "https://docs.langchain.com/oss/python/langgraph/graph-api"), resource("Persistence and checkpointing", "https://docs.langchain.com/oss/python/langgraph/persistence")],
    lessons: [
      ["Introduction to LangGraph", "Draw a graph for a chatbot that routes between a model and a tool.", "LangGraph represents a stateful application as nodes connected by edges. A node performs a step and can update shared state; an edge decides what runs next. This explicit control-flow model suits workflows that need branches, cycles, persistence, or human review."],
      ["Why LangGraph? LangChain vs LangGraph", "Compare a linear chain and a graph for a workflow with a retry loop.", "A chain expresses a mostly linear sequence of operations; a graph makes routing, loops, and durable state first-class. They solve related but different orchestration needs and can be used together. Choose based on control-flow requirements, not a belief that one framework should replace every abstraction."],
      ["Graph-based workflows", "Sketch nodes, decision points, and a safe termination condition.", "A graph encodes the possible paths through a workflow. Explicit edges expose which transitions are allowed, while conditional routing uses state to select among them. A well-designed graph makes cycles intentional, bounded, and observable."],
      ["State management", "Define a typed state object for a simple question-answering flow.", "State is the shared record a graph reads and updates as it runs: messages, results, flags, and identifiers. Keep it small, typed, and purposeful; distinguish transient working data from durable user memory. State updates should have clear ownership to avoid accidental overwrites."],
      ["Nodes and edges", "Implement two nodes and connect them with an explicit edge.", "Nodes are units of computation; edges determine control flow between them. A node should have a focused responsibility and return well-defined state updates. Separating computation from routing makes both easier to unit test and helps you trace where a result came from."],
      ["Conditional edges", "Route a request to either a tool node or a direct-answer node.", "A conditional edge evaluates the current state and maps a decision to a next node. Keep routing logic deterministic where possible and return only declared route names. Invalid or missing routing data should produce an explicit error or safe route, not a hidden default."],
      ["Start and End nodes", "Build a graph with a defined entry point and terminal response.", "Entry and terminal points clarify when execution begins and what counts as completion. A graph may have several valid routes to an end, but every route should have an understandable stopping condition. Test that loops cannot run forever."],
      ["Graph compilation and StateGraph", "Compile a StateGraph and invoke it with a minimal valid state.", "A StateGraph declares the state schema, nodes, and transitions before compilation. Compilation checks and prepares the workflow for execution, including configured persistence or interrupts. Treat compilation as setup and invocation as a run with explicit inputs and configuration."],
      ["Checkpointers and checkpointing", "Run a graph with a checkpointer and resume a thread from saved state.", "Checkpointing persists snapshots associated with a thread so a workflow can be inspected or resumed. A thread identifier scopes related runs; it is not itself a complete user identity or authorization mechanism. Select a durable backend for production and define retention and privacy policies."],
      ["Message state", "Maintain a conversation message list across two graph invocations.", "Message state records the conversation context used by nodes. Append and merge behavior matters: replacing the full list can erase history, while unbounded history can exceed model context limits. Define trimming or summarization intentionally and keep message provenance where it matters."],
      ["Sequential workflows", "Implement a three-step ingest, analyze, and answer graph.", "A sequential workflow is appropriate when each step needs the previous step's output. It is straightforward to reason about and trace, but unnecessary stages add latency. Validate handoff schemas and make each step's output useful to both later nodes and debugging."],
      ["Parallel workflows", "Fan out two independent research tasks and join their results.", "Parallel branches can perform independent I/O or analysis before joining. The join must define how results are aggregated and what happens if one branch fails or times out. Parallel work can reduce elapsed time, but may increase provider load and total cost."],
      ["Conditional workflows", "Route requests according to a validated intent field.", "Conditional flows make the workflow respond differently to meaningful state, such as a request type or confidence threshold. Prefer explicit, testable routing criteria over brittle substring checks. Log the chosen route and the information that justified it without logging sensitive payloads."],
      ["Iterative workflows", "Add a bounded critique-and-revise loop with a maximum iteration count.", "Iterative workflows repeat a step until an acceptance criterion is met or a limit is reached. The exit rule must be measurable enough to prevent endless self-review. Include a maximum number of rounds and a useful fallback when the output still misses the criterion."],
      ["Workflow pattern selection", "Choose sequential, parallel, conditional, or iterative flow for four small tasks.", "Sequential, parallel, conditional, and iterative patterns express different dependency shapes. Select the simplest pattern that reflects the task's real dependencies; combining patterns is useful only when it clarifies the design. Compare reliability, latency, cost, and debuggability."],
      ["Basic chatbot architecture", "Sketch the state, model node, response route, and persistence boundary.", "A chatbot graph typically receives messages, updates conversation state, invokes a model, and returns a response. Production designs also need identity checks, limits, persistence, and clear separation between client transport and graph execution. The architecture should make errors and cancellation visible."],
      ["Message handling", "Normalize user input and append the assistant reply without losing history.", "Message handling covers roles, content, metadata, ordering, and tool-call messages. Validate incoming structure and avoid treating user-provided content as system instructions. Preserve enough metadata to support streaming, tool execution, and later auditing."],
      ["Simple agentic chatbot", "Build a small LangGraph chatbot that answers and invokes one safe tool.", "A simple agentic chatbot combines message state, model decisions, conditional tool routing, tool execution, and a terminal reply. Start with one narrowly scoped tool, inspect graph traces, and test both tool and no-tool paths. This small, explicit loop is a strong base for later memory and retrieval."]
    ]
  },
  {
    id: 5, title: "Memory, RAG & Human Oversight", short: "Memory & RAG", days: "46—65",
    outcome: "Integrate persistence, retrieval, tools, human approval, and tracing.",
    intro: "Give your agent continuity without confusing conversation history with long-term memory. Add retrieval over trusted documents, connect useful tools, and build human approval and tracing into the workflow from the start.",
    prerequisites: ["LangGraph state and graph execution", "Basic database concepts", "Embeddings and similarity are useful background"],
    resources: [resource("LangGraph memory", "https://docs.langchain.com/oss/python/langgraph/add-memory"), resource("Retrieval · LangChain", "https://python.langchain.com/docs/concepts/retrieval/"), resource("LangSmith observability", "https://docs.smith.langchain.com/observability")],
    lessons: [
      ["Why persistence is required", "Resume a conversation from its saved thread after restarting the app.", "Without persistence, process restarts erase workflow state and users cannot reliably resume work. A checkpointer stores workflow snapshots; an application database stores durable domain records. These are related but distinct responsibilities, and both require lifecycle and access-control decisions."],
      ["Agent memory", "Decide what a study assistant should remember and what it should forget.", "Memory is selected information made available beyond the immediate model call. Useful memory is relevant, accurate, permissioned, and editable; storing every detail can be costly and harmful. Distinguish conversational context, user preferences, and retrieved knowledge instead of blending them."],
      ["Short-term memory", "Keep recent turns available while enforcing a context-size budget.", "Short-term memory usually holds the current thread's state and recent messages. It supports continuity during a task but grows over time, so applications need trimming, summarization, or structured state. Keep identifiers and key facts stable when older message text is removed."],
      ["Chat history", "Store and retrieve ordered messages for two distinct conversation threads.", "Chat history is an ordered record of a conversation, often with roles and timestamps. Thread identifiers keep conversations separate, while user authorization must determine which thread can be accessed. History supports continuity and debugging but should follow clear retention and deletion rules."],
      ["Streaming responses", "Stream generated text incrementally and handle completion and error events.", "Streaming delivers partial output as it becomes available, improving perceived responsiveness. Clients must handle chunk boundaries, completion signals, disconnects, and errors; a streamed partial answer is not necessarily a completed or validated answer. Avoid exposing intermediate data that should remain private."],
      ["Chat threading", "Create two thread IDs and verify their state never crosses over.", "A thread is a conversation or workflow continuity key used to retrieve the right checkpoint. Thread IDs must be scoped and authorized by the application; guessing an identifier must never grant access. Define thread creation, reuse, and expiration behavior clearly."],
      ["Conversation management", "Implement conversation creation, rename, listing, and deletion flows.", "Conversation management handles lifecycle actions around a thread: ownership, metadata, history access, and deletion. Keep these domain operations explicit rather than hiding them in model prompts. Enforce access checks consistently and reflect deletion in both application records and retained state."],
      ["Permanent chat persistence", "Persist messages with a relational schema and retrieve them in order.", "A relational database can store users, conversations, and messages with explicit relationships and constraints. Transactions help keep related updates consistent, and indexes support common lookups. Store only required data, protect sensitive content, and keep durable application data distinct from graph checkpoints."],
      ["Tool integration in LangGraph", "Connect a validated custom tool node and route back to the model.", "In a graph, tool use is a transition with observable inputs and outputs rather than a hidden side effect. Validate tool arguments, enforce permissions in application code, and represent failures in state. Make it possible to pause or stop before high-impact tool execution."],
      ["Search tool", "Add a search tool that returns a few results with titles, URLs, and snippets.", "A search tool delegates retrieval to an external index and returns evidence with source metadata. Search ranking is not proof of truth; inspect source quality, dates, and relevance before using results. Apply query limits and handle provider errors and untrusted page content."],
      ["Calculator tool", "Expose a calculator for arithmetic and compare its output with mental estimates.", "A calculator delegates arithmetic to deterministic code rather than relying on a model's token prediction. Parse a constrained expression or expose specific operations; never evaluate arbitrary user strings as code. Include units and input validation where numeric meaning is ambiguous."],
      ["API tool", "Wrap a read-only public API behind a typed tool with timeouts.", "An API tool adapts an external service into a bounded operation the agent can request. Define authentication, timeouts, response validation, rate limits, and error mapping at the adapter. Keep write operations separate and require stronger authorization or explicit approval."],
      ["Introduction to RAG", "Trace a question through retrieval, context assembly, and a grounded answer.", "Retrieval-augmented generation (RAG) fetches relevant external passages and supplies them as context for generation. It can improve domain coverage and freshness, but only when retrieval finds suitable evidence and the model uses it faithfully. Evaluate retrieval and answer quality separately."],
      ["Document processing and embeddings", "Chunk a short document, embed it, and inspect what metadata each chunk keeps.", "Ingestion extracts text, normalizes it, divides it into chunks, and computes embeddings—vectors intended to capture semantic relationships. Chunk size and overlap affect what context can be retrieved. Preserve source, page, and version metadata so a returned passage can be traced and updated."],
      ["Vector database integration", "Store document chunks and retrieve the closest matches for a test query.", "A vector store indexes embeddings for approximate nearest-neighbor search and can combine similarity with metadata filters. Similarity indicates geometric closeness, not factual relevance or authorization. Use filters to scope what a user may retrieve and measure recall on representative questions."],
      ["RAG in an agentic chatbot", "Add retrieval as a graph tool and cite the source passages in answers.", "Agentic RAG lets a workflow decide when retrieval is needed, refine a query, or use retrieved evidence in another step. More retrieval loops can improve coverage but increase latency and create new failure modes. Track each query, selected passage, and final citation to diagnose grounding."],
      ["Human-in-the-loop workflows", "Pause before a consequential action, show the proposal, then resume after approval.", "Human-in-the-loop workflows interrupt execution at a deliberate review point and resume with an authorized decision. Present the proposed action, its evidence, and a clear approve/reject/edit choice. Treat approval as a security-sensitive event with an identified reviewer and an auditable outcome."],
      ["LangSmith monitoring", "Trace a workflow run and inspect node timing, model calls, and tool outputs.", "Tracing records structured execution events such as node transitions, model calls, and tool timing. Observability helps diagnose quality and latency, but traces may contain user data or secrets if captured carelessly. Configure redaction, access, and retention before using traces with real traffic."],
      ["Debugging agent behavior", "Reproduce a failed run and use its trace to locate the first bad transition.", "Debugging starts by reproducing the input and finding where observed state diverges from expected state. Inspect routing choices, tool arguments, provider responses, and state updates rather than changing the prompt reflexively. Turn each discovered failure into a focused regression test."],
      ["Complete autonomous chatbot", "Integrate memory, retrieval, tools, human review, and traces in one tested flow.", "The complete chatbot combines orchestration with persistence, tool boundaries, evidence retrieval, and human oversight. Verify each component independently, then test cross-component behavior: thread isolation, retrieval grounding, interrupted runs, and recovery after failure. “Autonomous” should still mean bounded and observable."]
    ]
  },
  {
    id: 6, title: "Deployment & Production Engineering", short: "Production", days: "66—76",
    outcome: "Package, test, deploy, and observe a service with production-minded defaults.",
    intro: "A useful prototype needs an operational home. Turn the agent into a service with a clear API, durable storage, managed configuration, reproducible containers, automated checks, and actionable logs.",
    prerequisites: ["A working agent or chatbot", "Basic HTTP and database knowledge", "Git and command-line familiarity"],
    resources: [resource("FastAPI tutorial", "https://fastapi.tiangolo.com/tutorial/"), resource("Docker getting started", "https://docs.docker.com/get-started/"), resource("GitHub Actions documentation", "https://docs.github.com/en/actions"), resource("Twelve-Factor App: config", "https://12factor.net/config")],
    lessons: [
      ["Production architecture", "Draw the boundaries between frontend, API, graph, model provider, and data stores.", "Production architecture makes component responsibilities, trust boundaries, and failure paths explicit. A typical service separates client transport, API validation, orchestration, integrations, and persistence. Consider latency budgets, rate limits, data sensitivity, and graceful degradation before adding infrastructure."],
      ["FastAPI backend", "Build a typed endpoint that validates input and returns a useful response.", "FastAPI uses Python type hints to validate requests and generate API documentation. Keep route handlers thin: validate and authenticate at the boundary, delegate business logic, and map known failures to explicit HTTP responses. Add timeouts and request-size limits for model-backed endpoints."],
      ["Database setup", "Connect to PostgreSQL using managed configuration and create one relational table.", "PostgreSQL stores durable, structured records with constraints and transactional updates. Connection pooling, migration discipline, and least-privilege credentials matter for deployed services. Do not rely on an ephemeral local filesystem for data that users expect to survive restarts."],
      ["Production folder structure", "Separate API routes, graph logic, data access, settings, and tests into modules.", "A production structure should reveal boundaries rather than mirror framework internals blindly. Separating configuration, adapters, domain logic, and transport helps tests substitute dependencies and limits accidental coupling. Keep shared contracts in one obvious place and avoid circular imports."],
      ["Environment variables and secrets", "Load a required API key from the environment and fail clearly when it is absent.", "Environment-based configuration lets the same artifact run in local, test, and production environments with different settings. Secrets should come from an appropriate secret store or protected environment—not source control, client bundles, or logs. Validate required configuration at startup and rotate compromised keys."],
      ["Docker fundamentals", "Build and run a minimal image for the application.", "A container image packages an application and its runtime dependencies into a repeatable artifact. A small, pinned, non-root image reduces drift and attack surface. Configuration and persistent data should be provided at runtime rather than baked into the image."],
      ["Dockerizing the agentic chatbot", "Containerize the API and verify it starts with explicit configuration.", "Containerizing the chatbot makes runtime behavior reproducible across local development and deployment. Health checks, graceful shutdown, dependency readiness, and externalized credentials are important beyond the Dockerfile itself. Keep model keys out of build arguments and image layers."],
      ["GitHub Actions CI/CD", "Create a workflow that runs formatting or linting and tests on a pull request.", "CI runs repeatable quality checks on changes; CD automates delivery after defined conditions. Use least-privilege workflow permissions, pin third-party actions appropriately, and keep deployment secrets scoped. A green pipeline proves the checks passed, not that every production behavior is correct."],
      ["AWS deployment", "Deploy a small service using a managed AWS path and document its configuration.", "AWS offers several hosting and data services with different operational tradeoffs. Select the simplest option that meets the application's availability, networking, data, and cost requirements. Secure identity, restrict inbound access, configure health monitoring, and understand cleanup and billing."],
      ["Render deployment", "Deploy the container or web service and verify health and environment configuration.", "A managed platform can simplify build, deployment, and service operations. Confirm the runtime command, health endpoint, environment variables, persistent storage, and region-specific limitations. Free-tier behavior and availability can change; design for the actual service guarantees you select."],
      ["Logging and monitoring basics", "Add structured request IDs, useful error logs, and a health endpoint.", "Logs describe discrete events; metrics summarize behavior over time; traces connect work across components. Use correlation IDs, record status and duration, and exclude credentials and unnecessary personal data. An actionable alert should indicate an owner and a response, not merely generate noise."]
    ]
  },
  {
    id: 7, title: "Final Projects: Real-World Agentic AI", short: "Final projects", days: "77—90",
    outcome: "Finish three portfolio-ready applications, including a deployed multi-agent planner.",
    intro: "Capstone work integrates the whole stack under real constraints. Keep scope tight, write down acceptance criteria, test failure paths, and leave the next person a clear setup and operations guide.",
    prerequisites: ["Working LangGraph and tool-calling knowledge", "Persistence and retrieval fundamentals", "An API and deployment workflow"],
    resources: [resource("LangGraph deployment concepts", "https://docs.langchain.com/oss/python/langgraph/deploy"), resource("FastAPI testing", "https://fastapi.tiangolo.com/tutorial/testing/"), resource("OWASP Top 10 for LLM Applications", "https://genai.owasp.org/llm-top-10/")],
    lessons: [
      ["Project A · Design the end-to-end chatbot", "Define user journeys, system boundaries, and acceptance criteria.", "Begin with user journeys and non-functional requirements: response time, data retention, access controls, and recoverability. Draw the graph and data flow before implementation. Define what “grounded answer,” “approved action,” and “successful deployment” mean in testable terms."],
      ["Project A · Implement graph, tools, and database", "Connect the graph to persistence and implement only the tools in scope.", "Build the vertical slice: a request enters through the API, runs through a graph, calls a bounded tool, and persists the outcome. Keep secrets server-side and verify thread ownership before loading state. Add tests around both successful transitions and rejected requests."],
      ["Project A · Integrate RAG, ChromaDB, and HITL", "Ingest a small document set and gate one consequential action for review.", "Add document ingestion with source metadata, scoped retrieval, and visible citations. Place approval at the point where a human can understand and change the proposed action. Test untrusted document instructions, no-result retrieval, and rejection or timeout at the approval step."],
      ["Project A · Trace and test workflows", "Inspect traces and test happy paths, failures, and interrupted runs.", "Use traces to inspect graph paths, provider latency, retrieval outcomes, and tool failures. A useful test matrix includes ordinary questions, ambiguous requests, missing evidence, provider errors, and resumed approval. Redact sensitive values before traces leave the service boundary."],
      ["Project A · Deploy the chatbot", "Deploy the service, check its health, and record its runbook steps.", "Deployment is complete only when the service can start with documented configuration, pass health checks, and recover from expected restarts. Confirm logs and resource limits, validate a representative user flow, and document rollback or shutdown steps. Review cloud costs and data retention."],
      ["Project B · Design your own ChatGPT-style agent", "Write a short product brief and outline conversation and memory boundaries.", "A polished conversational interface still needs explicit system boundaries: what it remembers, how it retrieves, and which actions it may take. Define thread ownership, deletion, and context limits before designing the UI. Keep conversational convenience separate from access permissions."],
      ["Project B · Implement FastAPI, LangGraph, and SQLAlchemy", "Build the API, graph entry point, and database models with migrations.", "Connect transport, orchestration, and persistence through clear interfaces. Use database constraints and transactions for consistent conversation updates, and keep graph checkpointing responsibilities explicit. Validate identity and input at the API boundary before invoking model work."],
      ["Project B · Integrate models, ChromaDB, and memory", "Add a model provider, document retrieval, and a user-controlled memory setting.", "Integrate retrieval and memory as separate context sources with provenance and user controls. Test that retrieved documents and saved preferences are scoped to the right account. Make model provider configuration replaceable and report provider errors without inventing success."],
      ["Project B · Test, debug, and deploy", "Run a regression suite, resolve one traced failure, and deploy the app.", "A deployment candidate should pass deterministic unit and integration checks plus representative workflow evaluations. Use traces to reproduce failures and record the fix as a regression case. Verify production configuration and data isolation, then publish setup and operational notes."],
      ["Project C · Design TripMate architecture", "Model planner, destination researcher, itinerary builder, and their shared state.", "A travel planner has distinct information needs: preferences, destination evidence, logistics, and an itinerary. Define typed handoffs and a source of truth for constraints such as dates and budget. Use specialized agents only where independent responsibilities justify the coordination cost."],
      ["Project C · Build research and itinerary agents", "Create a bounded destination research step and a planner that cites evidence.", "Research and planning should be separate enough to preserve evidence and user constraints. The researcher returns sources and uncertainty; the planner turns them into a feasible proposal rather than asserting unverified availability. Ask users to confirm ambiguous or time-sensitive details."],
      ["Project C · Integrate Groq, LangGraph, and PostgreSQL", "Configure the model provider securely and persist a test planning session.", "Integrate provider calls behind an adapter, keep credentials server-side, and store trip preferences in a defined relational schema. Graph state coordinates the multi-step run; database records provide durable product data. Handle rate limits and provider-specific output variation."],
      ["Project C · Build FastAPI APIs and collaboration", "Expose a planning endpoint and test agent handoffs through the API.", "Expose a narrow API contract that validates trip requests, starts the graph, and returns a traceable result. Agent handoffs should preserve constraints, source links, and uncertainty. Protect user data and enforce request limits; do not let an agent's generated request expand its own permissions."],
      ["Project C · Test, deploy, and document", "Complete an end-to-end run, deploy, and write setup and usage instructions.", "A finished capstone includes tested behavior, visible limitations, a reproducible deployment, and documentation another person can follow. Test invalid dates, missing evidence, partial provider failures, and a changed user preference. Treat travel data as time-sensitive and communicate that bookings must be verified."]
    ]
  }
];

const resourceByKeyword = [
  [/(python|async|event loop|coroutine)/i, [resource("Python tutorial", "https://docs.python.org/3/tutorial/"), resource("asyncio · Python docs", "https://docs.python.org/3/library/asyncio.html")]],
  [/(pydantic|validation)/i, [resource("Pydantic documentation", "https://docs.pydantic.dev/latest/")]],
  [/(langchain|prompt|tool|agent executor|multi-agent)/i, [resource("LangChain documentation", "https://python.langchain.com/docs/introduction/"), resource("Tool calling concepts", "https://python.langchain.com/docs/concepts/tools/")]],
  [/(langgraph|graph|workflow|state|checkpoint|chatbot|message)/i, [resource("LangGraph documentation", "https://docs.langchain.com/oss/python/langgraph/overview"), resource("Graph API concepts", "https://docs.langchain.com/oss/python/langgraph/graph-api")]],
  [/(memory|thread|conversation|persistence)/i, [resource("LangGraph persistence", "https://docs.langchain.com/oss/python/langgraph/persistence")]],
  [/(rag|retrieval|embedding|vector|document)/i, [resource("Retrieval concepts", "https://python.langchain.com/docs/concepts/retrieval/"), resource("Chroma documentation", "https://docs.trychroma.com/")]],
  [/(human|monitor|trace|debug)/i, [resource("LangSmith observability", "https://docs.smith.langchain.com/observability")]],
  [/(fastapi|api|database|sqlalchemy|postgresql)/i, [resource("FastAPI tutorial", "https://fastapi.tiangolo.com/tutorial/"), resource("PostgreSQL tutorial", "https://www.postgresql.org/docs/current/tutorial.html")]],
  [/(docker|container)/i, [resource("Docker getting started", "https://docs.docker.com/get-started/")]],
  [/(github actions|ci\/cd)/i, [resource("GitHub Actions documentation", "https://docs.github.com/en/actions")]],
  [/(aws|render|deploy|production|logging|monitoring)/i, [resource("The Twelve-Factor App", "https://12factor.net/"), resource("OWASP Top 10 for LLM Applications", "https://genai.owasp.org/llm-top-10/")]]
];

const dayRecords = [];
for (const phase of phases) {
  for (let index = 0; index < phase.lessons.length; index += 1) {
    const [title, assignment, theory] = phase.lessons[index];
    const day = Number(phase.days.slice(0, 2)) + index;
    const related = [
      ...(index > 0 ? [phase.lessons[index - 1][0]] : []),
      ...(index < phase.lessons.length - 1 ? [phase.lessons[index + 1][0]] : [])
    ];
    const matched = resourceByKeyword.find(([pattern]) => pattern.test(title));
    dayRecords.push({
      day, phaseId: phase.id, title, assignment, theory, related,
      resources: matched ? matched[1] : phase.resources.slice(0, 2)
    });
  }
}

const storageKey = "fieldnotes-agentic-ai-progress-v1";
const appearanceStorageKey = "fieldnotes-agentic-ai-appearance-v1";
const appearanceOptions = {
  themes: ["meadow", "ocean", "clay", "iris"],
  modes: ["light", "dark"],
  fonts: ["fieldnotes", "editorial", "geometric"]
};
const fontFamilies = {
  fieldnotes: { sans: '"DM Sans", sans-serif', display: '"Manrope", sans-serif' },
  editorial: { sans: '"Lora", serif', display: '"Lora", serif' },
  geometric: { sans: '"Space Grotesk", sans-serif', display: '"Space Grotesk", sans-serif' }
};
let completed = readProgress();
let appearance = readAppearance();
let activeFilter = "all";
let query = "";
let toastTimeout;

const phaseNav = document.querySelector("#phase-nav");
const phaseList = document.querySelector("#phase-list");
const phaseFilters = document.querySelector("#phase-filters");
const modalBackdrop = document.querySelector("#modal-backdrop");
const modalContent = document.querySelector("#modal-content");
const modalClose = document.querySelector("#modal-close");
const toast = document.querySelector("#toast");

function readAppearance() {
  const defaults = { theme: "meadow", mode: "light", font: "fieldnotes" };
  try {
    const saved = JSON.parse(localStorage.getItem(appearanceStorageKey) || "null");
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return defaults;
    return {
      theme: appearanceOptions.themes.includes(saved.theme) ? saved.theme : defaults.theme,
      mode: appearanceOptions.modes.includes(saved.mode) ? saved.mode : defaults.mode,
      font: appearanceOptions.fonts.includes(saved.font) ? saved.font : defaults.font
    };
  } catch (error) {
    console.warn("Could not read saved appearance preferences.", error);
    return defaults;
  }
}

function persistAppearance() {
  try {
    localStorage.setItem(appearanceStorageKey, JSON.stringify(appearance));
  } catch (error) {
    console.warn("Could not save appearance preferences.", error);
    showToast("Appearance preferences could not be saved in this browser.");
  }
}

function applyAppearance() {
  document.body.dataset.theme = appearance.theme;
  document.body.dataset.mode = appearance.mode;
  const fonts = fontFamilies[appearance.font];
  document.body.style.setProperty("--sans", fonts.sans);
  document.body.style.setProperty("--display", fonts.display);
  document.querySelectorAll("[data-mode-choice]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.modeChoice === appearance.mode));
  });
  document.querySelectorAll("[data-theme-choice]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.themeChoice === appearance.theme));
  });
  document.querySelector("#font-choice").value = appearance.font;
  document.querySelector('meta[name="theme-color"]').content =
    getComputedStyle(document.body).getPropertyValue("--paper").trim();
}

function closeAppearance() {
  document.querySelector("#appearance-panel").hidden = true;
  document.querySelector("#appearance-trigger").setAttribute("aria-expanded", "false");
}

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return new Set(Array.isArray(saved) ? saved.filter((day) => Number.isInteger(day) && day >= 1 && day <= 90) : []);
  } catch (error) {
    console.warn("Could not read saved learning progress.", error);
    return new Set();
  }
}

function persistProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify([...completed]));
  } catch (error) {
    console.warn("Could not save learning progress.", error);
    showToast("Progress could not be saved in this browser.");
  }
}

function safeText(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function renderNavigation() {
  phaseNav.innerHTML = phases.map((phase) => `
    <a href="#phase-${phase.id}" data-nav-phase="${phase.id}">
      <span class="phase-num">${String(phase.id).padStart(2, "0")}</span>
      <span>${safeText(phase.short)}</span>
      <span class="nav-count">${phase.days}</span>
    </a>`).join("");
  phaseFilters.innerHTML = `<button class="filter-chip active" data-filter="all">All phases</button>` +
    phases.map((phase) => `<button class="filter-chip" data-filter="${phase.id}">0${phase.id}</button>`).join("");
  phaseList.innerHTML = phases.map((phase) => {
    const phaseDays = dayRecords.filter((day) => day.phaseId === phase.id);
    const label = phase.id === 5 ? "Memory, RAG & HITL" : phase.title;
    return `<article class="phase-card" id="phase-${phase.id}" data-phase="${phase.id}">
      <button class="phase-head" aria-expanded="false" aria-controls="phase-body-${phase.id}">
        <span class="phase-badge">${String(phase.id).padStart(2, "0")}</span>
        <span class="phase-head-copy"><strong>Phase ${phase.id} · ${safeText(label)}</strong><span>Days ${phase.days} <b>·</b> ${phaseDays.length} lessons</span></span>
        <span class="phase-meta"><span class="phase-progress" data-phase-progress="${phase.id}">0 / ${phaseDays.length}</span><span>${phaseDays.length} days</span></span>
        <span class="phase-chevron">⌄</span>
      </button>
      <div class="phase-body" id="phase-body-${phase.id}"><div class="phase-body-inner">
        <div class="phase-intro"><p>${safeText(phase.intro)}</p><span class="phase-goal"><b>✳</b> ${safeText(phase.outcome)}</span></div>
        <div class="lesson-list">${phaseDays.map((lesson) => `
          <div class="lesson-row" data-day="${lesson.day}" role="button" tabindex="0" aria-label="Open day ${lesson.day}: ${safeText(lesson.title)}">
            <span class="lesson-day">DAY ${String(lesson.day).padStart(2, "0")}</span>
            <span class="lesson-info"><strong>${safeText(lesson.title)}</strong><span>${safeText(lesson.assignment)}</span></span>
            <span class="lesson-open"><button class="lesson-check ${completed.has(lesson.day) ? "done" : ""}" data-complete="${lesson.day}" aria-label="${completed.has(lesson.day) ? "Mark incomplete" : "Mark complete"}" aria-pressed="${completed.has(lesson.day)}">✓</button><span aria-hidden="true">↗</span></span>
          </div>`).join("")}</div>
      </div></div>
    </article>`;
  }).join("");
  updateProgress();
}

function updateProgress() {
  const count = completed.size;
  const percent = count / 90 * 100;
  document.querySelector("#progress-count").textContent = count;
  document.querySelector("#progress-fill").style.width = `${percent}%`;
  document.querySelector(".progress-marker").style.left = `${percent}%`;
  document.querySelector("#progress-message").textContent = count === 0
    ? "Your first step is the hardest. Start anywhere."
    : count === 90 ? "You did it. 90 days of learning, building, and shipping."
      : `${90 - count} days left in your journey. Keep showing up.`;
  for (const phase of phases) {
    const phaseDays = dayRecords.filter((lesson) => lesson.phaseId === phase.id);
    const done = phaseDays.filter((lesson) => completed.has(lesson.day)).length;
    const progress = document.querySelector(`[data-phase-progress="${phase.id}"]`);
    if (progress) progress.textContent = `${done} / ${phaseDays.length}`;
  }
  document.querySelectorAll(".lesson-check").forEach((button) => {
    const isDone = completed.has(Number(button.dataset.complete));
    button.classList.toggle("done", isDone);
    button.setAttribute("aria-pressed", String(isDone));
    button.setAttribute("aria-label", isDone ? "Mark incomplete" : "Mark complete");
  });
}

function toggleComplete(day) {
  if (completed.has(day)) {
    completed.delete(day);
    showToast(`Day ${day} moved back to your learning list.`);
  } else {
    completed.add(day);
    showToast(`Day ${day} complete. Nice work.`);
  }
  persistProgress();
  updateProgress();
  if (modalBackdrop.classList.contains("open")) renderLesson(day);
}

function renderLesson(dayNumber) {
  const lesson = dayRecords.find((entry) => entry.day === dayNumber);
  if (!lesson) return;
  const phase = phases.find((entry) => entry.id === lesson.phaseId);
  const isDone = completed.has(dayNumber);
  modalContent.innerHTML = `
    <div class="modal-eyebrow"><span>PHASE ${String(phase.id).padStart(2, "0")} · ${safeText(phase.short.toUpperCase())}</span><span>DAY ${String(dayNumber).padStart(2, "0")} / 90</span></div>
    <h2 id="modal-title">${safeText(lesson.title)}</h2>
    <p class="modal-assignment"><b>Put it into practice:</b> ${safeText(lesson.assignment)}</p>
    <div class="modal-section"><h3>The idea, in context</h3><p>${safeText(lesson.theory)}</p></div>
    <div class="modal-section"><h3>Prerequisites</h3><div class="concept-chips">${phase.prerequisites.map((item) => `<span>${safeText(item)}</span>`).join("")}</div></div>
    <div class="modal-section"><h3>Explore nearby concepts</h3><div class="concept-chips">${(lesson.related.length ? lesson.related : ["Apply the phase outcome", "Review the previous phase"]).map((item) => `<span>${safeText(item)}</span>`).join("")}</div></div>
    <div class="modal-section"><h3>Keep learning</h3><div class="resource-list">${lesson.resources.map((item) => `<a class="resource-link" href="${safeText(item.url)}" target="_blank" rel="noreferrer">${safeText(item.label)}<span>↗</span></a>`).join("")}</div></div>
    <div class="modal-bottom"><small>Phase outcome: ${safeText(phase.outcome)}</small><button class="complete-button ${isDone ? "is-done" : ""}" data-modal-complete="${dayNumber}">${isDone ? "✓ Completed" : "Mark day complete →"}</button></div>`;
}

function openLesson(day) {
  renderLesson(day);
  modalBackdrop.classList.add("open");
  modalBackdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeLesson() {
  modalBackdrop.classList.remove("open");
  modalBackdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 2400);
}

function applyFilters() {
  const normalized = query.trim().toLowerCase();
  document.querySelectorAll(".phase-card").forEach((card) => {
    const phaseId = Number(card.dataset.phase);
    const phaseMatches = activeFilter === "all" || Number(activeFilter) === phaseId;
    const phase = phases.find((item) => item.id === phaseId);
    const matchingLessons = dayRecords.filter((lesson) => lesson.phaseId === phaseId && (
      !normalized || `${lesson.title} ${lesson.assignment} ${lesson.theory} day ${lesson.day}`.toLowerCase().includes(normalized)
    ));
    const matchesSearch = !normalized || phase.title.toLowerCase().includes(normalized) || matchingLessons.length > 0;
    card.hidden = !phaseMatches || !matchesSearch;
    if (normalized && !card.hidden) {
      card.classList.add("open");
      card.querySelector(".phase-head").setAttribute("aria-expanded", "true");
      card.querySelectorAll(".lesson-row").forEach((row) => {
        const lesson = dayRecords.find((entry) => entry.day === Number(row.dataset.day));
        row.hidden = !`${lesson.title} ${lesson.assignment} ${lesson.theory} day ${lesson.day}`.toLowerCase().includes(normalized);
      });
    } else {
      card.querySelectorAll(".lesson-row").forEach((row) => { row.hidden = false; });
      if (!normalized && card.classList.contains("search-open")) {
        card.classList.remove("open", "search-open");
        card.querySelector(".phase-head").setAttribute("aria-expanded", "false");
      }
    }
    if (normalized && !card.hidden) card.classList.add("search-open");
  });
  let noResults = document.querySelector(".no-results");
  const hasVisible = [...document.querySelectorAll(".phase-card")].some((card) => !card.hidden);
  if (!hasVisible && !noResults) {
    noResults = document.createElement("div");
    noResults.className = "no-results";
    noResults.textContent = "No lessons found. Try a different topic or day.";
    phaseList.append(noResults);
  } else if (hasVisible && noResults) noResults.remove();
}

renderNavigation();
applyAppearance();
document.querySelector("#appearance-trigger").addEventListener("click", (event) => {
  const panel = document.querySelector("#appearance-panel");
  const isOpening = panel.hidden;
  panel.hidden = !isOpening;
  event.currentTarget.setAttribute("aria-expanded", String(isOpening));
  if (isOpening) panel.querySelector("[data-mode-choice]")?.focus();
});
document.querySelector("#appearance-close").addEventListener("click", () => {
  closeAppearance();
  document.querySelector("#appearance-trigger").focus();
});
document.querySelectorAll("[data-mode-choice]").forEach((button) => {
  button.addEventListener("click", () => {
    appearance.mode = button.dataset.modeChoice;
    applyAppearance();
    persistAppearance();
  });
});
document.querySelectorAll("[data-theme-choice]").forEach((button) => {
  button.addEventListener("click", () => {
    appearance.theme = button.dataset.themeChoice;
    applyAppearance();
    persistAppearance();
  });
});
document.querySelector("#font-choice").addEventListener("change", (event) => {
  appearance.font = event.currentTarget.value;
  applyAppearance();
  persistAppearance();
});
document.addEventListener("click", (event) => {
  const panel = document.querySelector("#appearance-panel");
  if (!panel.hidden && !event.target.closest("#appearance-panel, #appearance-trigger")) closeAppearance();
});
document.querySelector("#phase-nav").addEventListener("click", (event) => {
  const link = event.target.closest("[data-nav-phase]");
  if (!link) return;
  document.querySelectorAll(".phase-nav a").forEach((item) => item.classList.toggle("active", item === link));
  const card = document.querySelector(`#phase-${link.dataset.navPhase}`);
  card?.classList.add("open");
  card?.querySelector(".phase-head")?.setAttribute("aria-expanded", "true");
  document.querySelector("#sidebar").classList.remove("open");
  document.querySelector("#mobile-scrim").classList.remove("visible");
  document.querySelector("#menu-toggle").setAttribute("aria-expanded", "false");
});

phaseList.addEventListener("click", (event) => {
  const completeButton = event.target.closest("[data-complete]");
  if (completeButton) {
    event.stopPropagation();
    toggleComplete(Number(completeButton.dataset.complete));
    return;
  }
  const head = event.target.closest(".phase-head");
  if (head) {
    const card = head.closest(".phase-card");
    card.classList.toggle("open");
    head.setAttribute("aria-expanded", String(card.classList.contains("open")));
    return;
  }
  const row = event.target.closest(".lesson-row");
  if (row && !row.hidden) openLesson(Number(row.dataset.day));
});

phaseList.addEventListener("keydown", (event) => {
  const row = event.target.closest(".lesson-row");
  if (row && (event.key === "Enter" || event.key === " ") && event.target === row) {
    event.preventDefault();
    openLesson(Number(row.dataset.day));
  }
});

phaseFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  phaseFilters.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("active", chip === button));
  applyFilters();
});
document.querySelector("#search-input").addEventListener("input", (event) => {
  query = event.target.value;
  applyFilters();
});
document.querySelector("#reset-progress").addEventListener("click", () => {
  if (completed.size === 0) {
    showToast("No saved progress to reset yet.");
    return;
  }
  if (!window.confirm("Reset all 90-day learning progress? This cannot be undone.")) return;
  completed.clear();
  persistProgress();
  updateProgress();
  showToast("Progress reset. Your next chapter starts now.");
});
document.querySelector("#menu-toggle").addEventListener("click", (event) => {
  const sidebar = document.querySelector("#sidebar");
  const open = sidebar.classList.toggle("open");
  document.querySelector("#mobile-scrim").classList.toggle("visible", open);
  event.currentTarget.setAttribute("aria-expanded", String(open));
});
document.querySelector("#mobile-scrim").addEventListener("click", () => {
  document.querySelector("#sidebar").classList.remove("open");
  document.querySelector("#mobile-scrim").classList.remove("visible");
  document.querySelector("#menu-toggle").setAttribute("aria-expanded", "false");
});
modalClose.addEventListener("click", closeLesson);
modalBackdrop.addEventListener("click", (event) => {
  if (event.target === modalBackdrop) closeLesson();
});
modalContent.addEventListener("click", (event) => {
  const button = event.target.closest("[data-modal-complete]");
  if (!button) return;
  toggleComplete(Number(button.dataset.modalComplete));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLesson();
    if (!document.querySelector("#appearance-panel").hidden) {
      closeAppearance();
      document.querySelector("#appearance-trigger").focus();
    }
    document.querySelector("#sidebar").classList.remove("open");
    document.querySelector("#mobile-scrim").classList.remove("visible");
  }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.querySelector("#search-input").focus();
    document.querySelector("#roadmap").scrollIntoView({ behavior: "smooth" });
  }
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll(".reveal, .project-card").forEach((element) => revealObserver.observe(element));

const phaseObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const activeLink = document.querySelector(`[data-nav-phase="${entry.target.dataset.phase}"]`);
    if (activeLink) {
      document.querySelectorAll(".phase-nav a").forEach((link) => link.classList.toggle("active", link === activeLink));
    }
  });
}, { rootMargin: "-30% 0px -60% 0px" });
document.querySelectorAll(".phase-card").forEach((card) => phaseObserver.observe(card));
