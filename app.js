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

const phaseOneLessons = {
  1: {
    objectives: ["Define AI in practical terms.", "Distinguish rule-based, predictive, generative, and agentic capabilities.", "Explain why an agent may combine models, tools, and business rules."],
    sections: [
      { title: "What is Artificial Intelligence?", body: "Artificial intelligence is a broad area of computing that builds systems able to perform tasks associated with human intelligence, such as recognizing patterns, understanding language, making predictions, and supporting decisions. Not every AI system learns or behaves autonomously: a carefully written rule system can also be described as AI." },
      { title: "Three approaches, one example", body: "For a loan application, a traditional rule might say “if the credit score is below 600, send the application for review.” A predictive model can estimate repayment risk from several historical signals. A generative model can summarize the application and explain relevant policy. An agent can gather approved information, call analysis tools, and prepare a recommendation for a person to review. These approaches can work together; agentic AI is not a replacement for every rule or model." },
      { title: "A useful distinction", body: "Generative AI describes a capability—creating text, images, code, or other content. Agentic AI describes a system pattern: pursuing a goal through a controlled sequence of observations and actions. A generative model may be one component in an agent, but generating a response alone does not make an application an agent." }
    ],
    assignment: ["Choose a familiar workflow, such as student attendance or loan review.", "Write one fixed rule, one prediction the system could make, one useful generated explanation, and one multi-step agent task.", "Label which decisions need deterministic rules or human review."],
    criteria: ["I can give a correct example of traditional, generative, and agentic AI.", "I can explain that these approaches can be combined.", "I can name one boundary or approval point for the agent example."],
    nextLesson: "Day 2 – Evolution from Chatbots to Autonomous Agents",
    quiz: [
      { prompt: "A system marks an employee late when their arrival time is after 9:00 AM. Which approach is this?", options: ["Traditional rule-based system", "Generative AI", "Agentic AI"], answer: 0, feedback: "A fixed if/then condition is a deterministic business rule." },
      { prompt: "You ask ChatGPT to draft a Spring Boot REST API. Which capability are you primarily using?", options: ["Traditional AI", "Generative AI", "Agentic AI"], answer: 1, feedback: "The main task is generating code from a prompt; no multi-step tool workflow is required." },
      { prompt: "A system analyzes logs, calls diagnostic tools, plans another check, then reports likely causes. What best describes it?", options: ["Traditional AI only", "Generative AI only", "Agentic AI"], answer: 2, feedback: "It pursues a goal through multiple tool-supported steps and observations." },
      { prompt: "Which component lets an agent interact with external systems?", options: ["Memory", "Tools", "Prompt"], answer: 1, feedback: "Tools provide callable interfaces to operations such as search, calculation, or approved APIs." }
    ]
  },
  2: {
    objectives: ["Describe how a simple scripted chatbot differs from an agent.", "Recognize that autonomy exists on a spectrum.", "Identify controls needed as an application takes more actions."],
    sections: [
      { title: "From fixed replies to language models", body: "Early chat interfaces often matched a message to a scripted intent and returned a prepared response. Large language models made conversation more flexible: they can interpret varied wording and generate context-sensitive replies. A natural-sounding conversation, by itself, is still not proof that the system can act." },
      { title: "What makes a workflow agentic?", body: "A tool-using assistant can retrieve information or invoke a bounded operation. An agentic workflow goes further by selecting among possible next steps, observing results, and adapting until it reaches a defined outcome. For example, a support agent might inspect an error report, query a read-only status endpoint, and summarize evidence rather than merely describing troubleshooting steps." },
      { title: "Autonomy needs guardrails", body: "Autonomy is a design choice, not an all-or-nothing property. Start with read-only tools and clear stopping conditions. Before allowing writes, account changes, deployments, or messages to other people, add authorization, human confirmation, logging, and recovery. More initiative means more responsibility for safe control flow." }
    ],
    assignment: ["Draw a two-column flow for a scripted chatbot and a troubleshooting agent responding to “my app is down.”", "Mark where the agent observes tool results and can choose another step.", "Add a human approval gate before any action that changes a system."],
    criteria: ["I can explain the difference between returning a reply and pursuing a task.", "I can identify at least two observations or steps in an agent workflow.", "I have defined an approval or stopping point."],
    nextLesson: "Day 3 – LLM Applications vs AI Agents",
    quiz: [
      { prompt: "What is the primary job of a scripted FAQ chatbot?", options: ["Match a message to a prepared response", "Run any command needed to solve a problem", "Store every user detail permanently"], answer: 0, feedback: "A basic scripted chatbot maps recognized inputs to prepared replies." },
      { prompt: "Which behavior most clearly adds an agentic loop?", options: ["Repeating the same response in a different font", "Choosing a tool, observing its result, and deciding what to do next", "Displaying a fixed list of help topics"], answer: 1, feedback: "The key pattern is action followed by observation and a next-step decision." },
      { prompt: "What should increase when an agent receives more ability to act?", options: ["Unrestricted access", "Permissions, monitoring, and recovery controls", "The number of unrelated tools"], answer: 1, feedback: "Greater autonomy should be matched with tighter authorization and operational safeguards." },
      { prompt: "A support agent can restart a production service. What is a prudent design?", options: ["Allow every restart automatically", "Require authorization and human approval for the restart", "Hide the restart from logs"], answer: 1, feedback: "Restarting production is consequential; approval, authorization, and auditability belong in the workflow." }
    ]
  },
  3: {
    objectives: ["Distinguish an LLM-powered application from an agent.", "Recognize model-directed tool or route selection.", "Choose the least autonomous design that meets a requirement."],
    sections: [
      { title: "An LLM is not the whole application", body: "An LLM application uses a language model as one component. The surrounding program can retrieve documents, validate input, call the model once, format its answer, and return it. The sequence may be entirely predetermined by ordinary code." },
      { title: "Where agency enters", body: "In an agentic design, the model or another decision component can select a next operation from a bounded set, such as searching documentation or reading a service status. The application still controls which tools exist, validates arguments, enforces permissions, and decides when the run must stop. Tool use alone does not automatically make a system an agent; a fixed pipeline may call tools without delegating control." },
      { title: "Use the simplest reliable architecture", body: "If a fixed workflow solves the problem, prefer it: deterministic flows are often easier to test, explain, and operate. Use an agent when the right next step genuinely depends on observations that are not known in advance. Keep policy, validation, and consequential decisions in code or human review rather than relying on prompt wording." }
    ],
    assignment: ["Choose a request such as “summarize the latest deployment failure.”", "Sketch a fixed LLM application pipeline and an agent version.", "Circle which step in the agent version is selected dynamically, then list which controls remain in application code."],
    criteria: ["I can describe a fixed LLM workflow without calling it an agent.", "I can point to the dynamic decision in an agent design.", "I can justify which approach is simpler and safer for my example."],
    nextLesson: "Day 4 – Agentic Behaviors: Reasoning, Planning, and Memory",
    quiz: [
      { prompt: "A program always retrieves one document, sends it to an LLM, and returns a summary. What is the simplest description?", options: ["A fixed LLM application workflow", "Necessarily an autonomous agent", "A database engine"], answer: 0, feedback: "The model is part of a predetermined pipeline; no dynamic next-step choice is described." },
      { prompt: "What most strongly suggests an agentic design?", options: ["The response contains generated text", "The system selects a bounded next tool based on what it observes", "The application has a user interface"], answer: 1, feedback: "Selecting a next action based on observations is a defining agentic behavior." },
      { prompt: "Who should enforce tool authorization and validate tool arguments?", options: ["Application code", "The prompt alone", "The user interface theme"], answer: 0, feedback: "Prompts can guide behavior, but the application must enforce security and validation." },
      { prompt: "When is a deterministic workflow usually preferable?", options: ["When the steps are known and predictable", "Whenever a model is available", "Only when there is no user input"], answer: 0, feedback: "Known steps are easier to test and operate when encoded as a deterministic workflow." }
    ]
  },
  4: {
    objectives: ["Explain reasoning, planning, and memory in practical terms.", "Trace a basic observe–decide–act loop.", "Treat model-generated plans as proposals that require validation."],
    sections: [
      { title: "Reasoning and planning", body: "Reasoning is the process of considering information and possible actions. Planning organizes a goal into steps—for example, inspect the error message, check service configuration, then compare the result with database status. A model can propose this plan, but application code should reject unavailable, unauthorized, or unbounded steps." },
      { title: "Memory and state", body: "Memory supplies information beyond the immediate input. Working state may hold the current error, tool results, and steps already attempted. Longer-lived memory might store a user-approved preference or a conversation summary. Save only what is useful and appropriate; distinguish remembered facts from retrieved evidence." },
      { title: "A bounded agent loop", body: "A simple loop is: receive a goal and context, choose an allowed action, execute it, observe the result, and decide whether to continue or finish. Include a maximum number of steps, a timeout, and an explicit final or escalation path. A plan is not evidence that a step succeeded—the tool result is." }
    ],
    assignment: ["For a database connection error, draw the agent loop from user request to final report.", "Label one example of current state and one example of optional long-term memory.", "Add a limit and a condition that causes the agent to stop or ask a person."],
    criteria: ["My diagram distinguishes planning from execution.", "I have included state and an observation after tool use.", "My workflow has a clear limit and completion or escalation route."],
    nextLesson: "Day 5 – Tool Use and Decision-Making",
    quiz: [
      { prompt: "What does planning do in an agent workflow?", options: ["Organizes a goal into steps", "Guarantees every claim is true", "Automatically grants tool permissions"], answer: 0, feedback: "Planning proposes an organized path; it does not prove correctness or grant authority." },
      { prompt: "Which is an example of working state for a troubleshooting run?", options: ["The current error and results from checks already run", "An unrelated user's private account details", "A permanent copy of every prompt"], answer: 0, feedback: "Working state records task-relevant context needed during the current run." },
      { prompt: "After an agent calls a status tool, what should guide its next decision?", options: ["The observed tool result", "The assumption that the tool succeeded", "A random unrelated memory"], answer: 0, feedback: "The result is the observation used to decide whether to continue, change route, or finish." },
      { prompt: "Why should an agent loop have a step limit?", options: ["To prevent unbounded retries and cost", "To make its answer longer", "To avoid validating tool output"], answer: 0, feedback: "A limit prevents runaway execution and gives the workflow a predictable stopping path." }
    ]
  },
  5: {
    objectives: ["Describe a tool as an application-controlled interface.", "Identify the basic model request–tool execution–result cycle.", "Set appropriate boundaries for consequential tools."],
    sections: [
      { title: "What is a tool?", body: "A tool is a named operation the application makes available, such as a calculator, a documentation search, or a read-only service-status check. Its schema defines the inputs it accepts. A tool should have one clear purpose and return only the information the next step needs." },
      { title: "The tool-call cycle", body: "The model may request a tool and provide arguments. Application code validates the request, checks authorization, executes the operation, and sends a result back into the workflow. The model's request is not the same as a completed action: report success only after the tool confirms it." },
      { title: "Permission boundaries", body: "Read-only tools are a good starting point. For writes or external effects, use least-privilege credentials, validate targets, limit rate and scope, and require human approval when the consequences warrant it. Tool descriptions help a model choose correctly, but they are not access controls." }
    ],
    assignment: ["Design a calculator tool with a name, purpose, input fields, and output.", "Write one invalid input and the explicit error the tool should return.", "Describe a separate approval rule for a tool that changes production settings."],
    criteria: ["The tool has a narrow, understandable purpose and typed inputs.", "I can explain what application code validates before execution.", "I have separated read-only actions from consequential changes."],
    nextLesson: "Day 6 – Limitations of Plain LLMs",
    quiz: [
      { prompt: "What is a tool in an agent system?", options: ["A controlled interface to an operation outside the model", "A special kind of user prompt", "A guarantee that the model is correct"], answer: 0, feedback: "The application exposes an operation through a defined interface the model may request." },
      { prompt: "Who should validate arguments and execute a requested tool?", options: ["Application code", "The model without checks", "A CSS stylesheet"], answer: 0, feedback: "The application owns validation, authorization, and execution." },
      { prompt: "When can the system truthfully report a tool action as successful?", options: ["After receiving a confirming success result", "As soon as the model asks for it", "Whenever the prompt says “success”"], answer: 0, feedback: "A request is not proof of execution; rely on the tool's actual result." },
      { prompt: "What is a sensible starting permission for a learning agent?", options: ["Read-only access to a narrow data source", "Administrator access to every system", "Credentials copied into the prompt"], answer: 0, feedback: "Narrow read-only access limits the impact of mistakes while exploring tool use." }
    ]
  },
  6: {
    objectives: ["Name important limitations of an LLM without external tools.", "Distinguish plausible language from verified evidence.", "Choose a mitigation suited to a specific limitation."],
    sections: [
      { title: "Plausible does not mean true", body: "A language model generates likely continuations based on patterns learned during training and the context it receives. It can produce an answer that sounds confident while containing incorrect details, missing context, or invented references. Fluent wording is not a verification method." },
      { title: "Knowledge, context, and execution limits", body: "A model may not know recent changes, private system state, or facts omitted from the prompt. It also has a finite context window and cannot directly inspect a server or perform an action unless the application supplies an appropriate tool. Even with tools, results can be incomplete, stale, or unavailable." },
      { title: "Mitigate and communicate uncertainty", body: "Retrieval can provide relevant sources; tools can check live state; schemas and deterministic rules can constrain outputs; evaluations can reveal recurring failures. Each addresses particular risks rather than removing all risk. Show evidence and uncertainty, verify important claims, and provide a safe escalation path when information is missing." }
    ],
    assignment: ["List three failure modes for a model asked to explain a current production incident without tools.", "For each, choose a mitigation (for example, log retrieval, status API, or human confirmation).", "Write one sentence the system should use when it lacks enough evidence."],
    criteria: ["I can explain why a confident answer may still be wrong.", "Each mitigation in my list addresses a named failure mode.", "My example communicates uncertainty instead of inventing facts."],
    nextLesson: "Day 7 – Agent Architecture: Prompts, Tools, Memory, and Reflection",
    quiz: [
      { prompt: "Why can an LLM give a plausible but false answer?", options: ["It generates likely language, not guaranteed verified facts", "It automatically checks every claim against the live internet", "It cannot produce fluent language"], answer: 0, feedback: "Fluency reflects language generation, not guaranteed factual verification." },
      { prompt: "How can an application check a current service status?", options: ["Use an authorized live status tool and inspect its result", "Ask the model to guess from its training", "Increase the font size"], answer: 0, feedback: "A live, authorized tool can provide current evidence that the model alone may not have." },
      { prompt: "What does retrieval help with?", options: ["Providing relevant source material to the model", "Guaranteeing every generated conclusion is correct", "Giving the agent unlimited permissions"], answer: 0, feedback: "Retrieval supplies context; the answer still needs grounding and verification." },
      { prompt: "What should an agent do when required evidence is unavailable?", options: ["State the limitation and ask for evidence or escalate", "Invent a likely cause", "Claim that a tool succeeded"], answer: 0, feedback: "Explicit uncertainty and a safe next step are better than fabricated confidence." }
    ]
  },
  7: {
    objectives: ["Identify the main layers in a basic agent architecture.", "Explain how state and orchestration connect model decisions to tools.", "Define reflection as evaluation against criteria with a stopping rule."],
    sections: [
      { title: "Separate the responsibilities", body: "A basic architecture can include a user interface, an orchestrator, an LLM, tool adapters, task state or memory, and an output or review step. Prompts guide model behavior; tools expose operations; application code validates and authorizes calls; orchestration controls the sequence. Keeping these responsibilities distinct makes the system easier to test." },
      { title: "State, observability, and evidence", body: "Record the relevant inputs, decisions, tool outcomes, and final result so an operator can understand what happened. Avoid collecting unnecessary sensitive data. Keep evidence attached to the conclusion it supports, and handle tool errors explicitly rather than hiding them behind a success-shaped response." },
      { title: "Reflection with a purpose", body: "Reflection can be a check such as “does this answer cite a log excerpt and distinguish facts from hypotheses?” If it fails, the workflow may gather missing evidence, revise once, or ask a human. Set a measurable check and retry limit; repeated model self-critique without criteria can add cost without improving reliability." }
    ],
    assignment: ["Draw a support-agent diagram with user input, orchestrator, LLM, two tools, state, and final response.", "Mark where tool permissions and errors are handled.", "Add a quality check with a retry limit and an escalation route."],
    criteria: ["My diagram shows the control flow and tool result returning to the orchestrator.", "I have identified what should be recorded and what should not be stored.", "My reflection check has a criterion, limit, and fallback."],
    nextLesson: "Day 8 – Environment Instructions and Human Feedback",
    quiz: [
      { prompt: "What is the orchestrator responsible for?", options: ["Coordinating steps, state, and control flow", "Replacing every security check with prompt text", "Guaranteeing model output is factual"], answer: 0, feedback: "The orchestrator manages how components run and how the workflow proceeds." },
      { prompt: "What is a useful reflection check?", options: ["Verify an answer meets explicit evidence criteria", "Ask the model to criticize itself forever", "Assume every tool result is correct"], answer: 0, feedback: "A defined criterion makes evaluation actionable and testable." },
      { prompt: "Why keep tool adapters and authorization in application code?", options: ["To validate requests and control access outside the model", "To make prompts longer", "To eliminate all possible system failures"], answer: 0, feedback: "Programmatic boundaries enforce permissions and validation reliably." },
      { prompt: "What should a system do after a bounded retry still fails its quality check?", options: ["Escalate or return a clear limitation", "Retry forever", "Hide the failed check"], answer: 0, feedback: "A clear fallback prevents unbounded execution and concealing failure." }
    ]
  },
  8: {
    objectives: ["Describe what environment instructions should make clear.", "Design human feedback as part of workflow control.", "Identify actions that warrant explicit approval."],
    sections: [
      { title: "Instructions define the operating context", body: "Environment instructions tell an agent what task it is performing, which resources are available, what constraints apply, and when it must stop. They should be specific and consistent with the tools actually provided. Instructions guide behavior, but application-level permission checks remain necessary." },
      { title: "Human feedback is a control point", body: "A person may correct an assumption, provide missing context, choose among options, or approve a proposed action. Show the reviewer what will happen and the evidence behind it; capture their decision and resume the workflow only along an allowed path. A vague “approve?” prompt is not enough for a consequential action." },
      { title: "Approval, refusal, and auditability", body: "Require human approval before actions such as changing production configuration, deleting data, sending an external message, or spending money when those actions are in scope. Make rejection and timeout explicit outcomes. Record the decision needed to audit the workflow, while minimizing sensitive information in logs." }
    ],
    assignment: ["Write short operating instructions for a read-only Spring Boot error investigator.", "List allowed tools, forbidden actions, and a clear stop condition.", "Add an approval card for a proposed production change with action, target, reason, evidence, and approve/reject choices."],
    criteria: ["Instructions define the task, tool boundaries, and stop condition.", "The reviewer can understand the proposed action and its evidence.", "Approval, rejection, and timeout each have a defined workflow outcome."],
    nextLesson: "Day 9 – Python Fundamentals Revision",
    quiz: [
      { prompt: "What should environment instructions define?", options: ["Task context, available resources, constraints, and stop conditions", "Only the desired response tone", "A way to bypass application authorization"], answer: 0, feedback: "Instructions clarify operating context, but do not replace programmatic access checks." },
      { prompt: "What should a human reviewer see before approving an action?", options: ["The proposed action, target, reason, and relevant evidence", "Only a button labeled “approve”", "Unrelated private conversation history"], answer: 0, feedback: "A reviewer needs enough context to make an informed decision." },
      { prompt: "Which action commonly deserves an approval gate?", options: ["Changing production configuration", "Formatting a draft explanation", "Reading a public help page"], answer: 0, feedback: "Changing production state has consequences and should be explicitly authorized." },
      { prompt: "What should happen if an approval request times out?", options: ["Follow an explicit safe timeout path, such as pause or cancel", "Proceed as if approved", "Retry without limit"], answer: 0, feedback: "A timeout is not consent; the workflow needs a defined safe outcome." }
    ]
  }
};

const phaseTwoLessons = {
  9: {
    objectives: ["Review functions, classes, and modules as reusable Python units.", "Write typed functions that make inputs, outputs, and errors explicit.", "Organize a small agent tool as an importable module."],
    sections: [
      { title: "Functions package behavior", body: "A function gives a named block of behavior clear inputs and outputs. In agent applications, keep tools focused: one function might validate a service URL, and another might call a health endpoint. Use parameters for changing data and return values for results instead of relying on hidden global state." },
      { title: "Classes group related state", body: "A class combines state and behavior. An API client can store a base URL, timeout, and HTTP session while exposing methods such as `get_status`. For small scripts, a plain function is often simpler; add a class when state and methods naturally belong together." },
      { title: "Modules define boundaries", body: "A module keeps related functions and classes in a file that can be imported elsewhere. Separate configuration, tool implementations, data models, and workflow logic so each part can be tested independently. Avoid circular imports and keep public interfaces small." }
    ],
    assignment: ["Create a module named `service_tools.py`.", "Add a typed `build_url(base_url, path)` function that safely returns a complete URL.", "Add a `ServiceClient` class with a timeout and a placeholder `check_status` method, then write a short `main.py` that imports and uses it."],
    criteria: ["My functions have clear parameters and return types.", "My class owns state that is directly related to the client.", "My example can be imported without running network work automatically."],
    nextLesson: "Day 10 – Asynchronous Programming Fundamentals",
    quiz: [
      { prompt: "What is the main benefit of a well-defined function?", options: ["It packages behavior behind clear inputs and outputs", "It automatically validates every external API", "It removes the need for tests"], answer: 0, feedback: "Clear inputs and outputs make behavior easier to understand and test." },
      { prompt: "When is a class especially useful?", options: ["When state and related behavior belong together", "Whenever code has only one function", "Only when a program is large"], answer: 0, feedback: "A class is useful when shared state and methods form a coherent unit." },
      { prompt: "What is a Python module?", options: ["A file that can contain reusable definitions for import", "A running event loop", "An HTTP response parser"], answer: 0, feedback: "Modules organize reusable Python definitions into importable units." },
      { prompt: "What should a typed tool function usually avoid?", options: ["Hidden global state that changes its result unexpectedly", "A descriptive function name", "A result or error return"], answer: 0, feedback: "Explicit inputs and outputs make tool behavior easier to reason about." }
    ]
  },
  10: {
    objectives: ["Distinguish synchronous and asynchronous execution.", "Explain why async helps I/O-bound work.", "Identify work that is not automatically improved by async."],
    sections: [
      { title: "Synchronous code waits in place", body: "In a synchronous call, the current thread or task waits for an operation to finish before continuing. This is easy to understand and is acceptable for many CPU or one-off operations. It becomes inefficient when many independent requests spend most of their time waiting for the network or a database." },
      { title: "Asynchronous code cooperatively yields", body: "Async code pauses at an `await` and lets the event loop run other ready work. For independent I/O waits, the same process can make progress on several requests instead of waiting for each request in turn. This improves elapsed time for I/O-bound workloads, not automatically for CPU-heavy calculations." },
      { title: "Concurrency is not parallelism", body: "Concurrency means multiple tasks make progress during overlapping periods. Parallelism means work executes literally at the same time, often on separate cores or processes. An async agent commonly gains concurrency for API waits; CPU-intensive work may need a thread or process pool." }
    ],
    assignment: ["Write a two-line description of a synchronous API call.", "Write the expected elapsed time for three 1-second calls when run sequentially and concurrently.", "Name one CPU-bound task that async alone may not speed up."],
    criteria: ["I can explain blocking versus yielding.", "I know async mainly targets I/O wait.", "I can distinguish concurrency from parallelism."],
    nextLesson: "Day 11 – `async` and `await`",
    quiz: [
      { prompt: "What happens during a synchronous network wait?", options: ["The current execution generally blocks until the wait finishes", "The event loop always starts all requests together", "CPU work becomes parallel automatically"], answer: 0, feedback: "Synchronous code generally waits before continuing in the same execution context." },
      { prompt: "What allows async tasks to yield control?", options: ["An await of an asynchronous operation", "A print statement", "A global variable"], answer: 0, feedback: "Await expresses that this coroutine can pause while other ready work runs." },
      { prompt: "When does async usually provide the biggest benefit?", options: ["For independent operations dominated by I/O waits", "For every CPU-heavy calculation", "For immutable constants"], answer: 0, feedback: "Async is strongest for latency-bound I/O work." },
      { prompt: "What is concurrency?", options: ["Multiple tasks making progress during overlapping periods", "Only execution on separate CPU cores", "Running code without any waiting"], answer: 0, feedback: "Concurrency can be interleaved on one thread or distributed across cores." }
    ]
  },
  11: {
    objectives: ["Create an async coroutine and run it from an async entry point.", "Use `await` correctly for async operations.", "Explain why two sequential awaits can still execute sequentially."],
    sections: [
      { title: "A coroutine is created by an async function", body: "Calling `async def fetch_status()` returns a coroutine object. The coroutine does not run until it is awaited or scheduled as a task. The `async def main()` entry point is still commonly invoked by `asyncio.run(main())`." },
      { title: "Await gives control back to the loop", body: "`await fetch_status()` runs or continues the coroutine and pauses the caller while an async I/O operation is pending. Any code after the await runs only after the awaited coroutine returns or raises. This is structured concurrency, not merely faster code." },
      { title: "Scheduling independent work", body: "Two independent coroutine calls can be scheduled together with `asyncio.gather(...)` or `asyncio.create_task(...)`. Awaiting one operation before starting the next is equivalent to sequential execution. If later work depends on an earlier result, sequential awaiting is appropriate." }
    ],
    assignment: ["Write `async def simulate_wait(label, seconds)` using `asyncio.sleep`.", "Await two calls sequentially and measure elapsed time.", "Use `asyncio.gather` for the same calls and compare elapsed time."],
    criteria: ["I use `async def`, `await`, and `asyncio.run` correctly.", "I can explain when gather changes execution.", "I handle or preserve a coroutine result clearly."],
    nextLesson: "Day 12 – Event Loops and Concurrency",
    quiz: [
      { prompt: "What does calling an async function normally produce?", options: ["A coroutine object that is awaited or scheduled", "An immediately completed HTTP response", "A thread running in the background"], answer: 0, feedback: "Calling an async function creates a coroutine; it is not necessarily executed yet." },
      { prompt: "What does await do?", options: ["Suspends the caller while letting the event loop run other work", "Creates a new operating-system process", "Converts a value into JSON"], answer: 0, feedback: "Await pauses one coroutine and allows the loop to schedule ready work." },
      { prompt: "How can independent coroutines run concurrently?", options: ["Schedule them with tasks or gather", "Call and ignore each async function", "Use two print statements"], answer: 0, feedback: "Tasks or gather schedule independent coroutine work together." },
      { prompt: "What happens if two awaits are written sequentially?", options: ["The second call usually starts after the first has finished", "They always run in parallel", "They share no event-loop context"], answer: 0, feedback: "Sequential awaits do not automatically create concurrency." }
    ]
  },
  12: {
    objectives: ["Explain the event loop's scheduling role.", "Run multiple tasks while handling individual failures.", "Set concurrency limits and stopping behavior."],
    sections: [
      { title: "The event loop advances ready work", body: "The event loop schedules coroutines and resumes each one when an awaited operation is ready. Because only a few operations execute Python code at once, blocking calls can prevent all tasks from progressing. Use async-compatible libraries for network and file I/O." },
      { title: "Tasks expose control and cancellation", body: "A task represents scheduled coroutine work and has lifecycle operations such as cancellation and result retrieval. Store task results or use structured APIs such as gather. Do not create unbounded work from an untrusted list." },
      { title: "Bound concurrent work", body: "Unlimited concurrency can overwhelm providers, memory, sockets, and rate limits. A semaphore or bounded worker pool limits simultaneous operations while queued work waits. Each task should also have a timeout and a clear failure outcome." }
    ],
    assignment: ["Create ten coroutine tasks that wait for random durations.", "Limit concurrency to three using an `asyncio.Semaphore`.", "Make one task raise an error and report which task IDs succeeded or failed."],
    criteria: ["My loop does not start unlimited operations.", "I identify each task's result or error.", "My code has a timeout or bounded stopping condition."],
    nextLesson: "Day 13 – Async API Handling",
    quiz: [
      { prompt: "What must an event loop generally avoid?", options: ["Blocking calls that stop other tasks from progressing", "Resuming coroutines when waits finish", "Scheduling small I/O operations"], answer: 0, feedback: "Blocking Python calls can occupy the loop instead of yielding control." },
      { prompt: "What does a task represent?", options: ["A scheduled coroutine with a lifecycle and result", "A database row", "A synchronous function definition"], answer: 0, feedback: "A task schedules coroutine work and lets application code retrieve or cancel it." },
      { prompt: "Why use a semaphore for API calls?", options: ["To limit simultaneous operations and protect dependencies", "To make every call run instantly", "To serialize JSON into text"], answer: 0, feedback: "Concurrency limits avoid overloading APIs and local resources." },
      { prompt: "What should a timed-out task return or expose?", options: ["An explicit timeout outcome that identifies the operation", "A value that claims success", "An unbounded retry loop"], answer: 0, feedback: "Explicit failure information enables fallback or escalation." }
    ]
  },
  13: {
    objectives: ["Call an external API with an async HTTP client.", "Apply timeouts, status checks, and response validation.", "Handle transport and HTTP failures without exposing secrets."],
    sections: [
      { title: "Configure a client once", body: "Reuse an async HTTP client when the library supports connection pooling. Configure a base URL, total and connect timeouts, headers, and an authorization mechanism separately from call data. Never place API secrets directly in prompts or source control." },
      { title: "Check the response contract", body: "A successful status code does not guarantee the body has the fields or types your application needs. Check status codes, parse JSON, and validate the result against a Pydantic or typed model. On failure, preserve a concise status and error code rather than logging an entire response that may contain sensitive data." },
      { title: "Retry only safe transient failures", body: "Timeouts and selected 429 or 5xx responses may justify a bounded retry with backoff. Do not blindly retry writes or non-idempotent actions. Respect provider limits and stop after a small configured attempt count." }
    ],
    assignment: ["Choose a public read-only API and create an async GET helper.", "Set connect and total timeouts and validate a sample JSON response.", "Print a structured success or failure result for status 200, timeout, and invalid JSON."],
    criteria: ["My client reuses connections and applies timeouts.", "I validate status and response shape.", "Retries are bounded and do not repeat unsafe actions."],
    nextLesson: "Day 14 – Why Async Is Useful in Agents",
    quiz: [
      { prompt: "Why reuse an async HTTP client?", options: ["It can reuse connections and centralize client configuration", "It removes authentication requirements", "It guarantees valid JSON"], answer: 0, feedback: "A reused client supports pooling and consistent timeout and header settings." },
      { prompt: "What should happen after receiving status 200?", options: ["Validate and parse the response body against an expected shape", "Assume every field exists and is correct", "Discard the status information"], answer: 0, feedback: "HTTP success does not guarantee application-valid response data." },
      { prompt: "Which failures are reasonable retry candidates?", options: ["Selected timeouts or transient 429/5xx responses", "Every validation error and write action", "Every credential rejection"], answer: 0, feedback: "Retries are for transient failures and must remain bounded and operation-safe." },
      { prompt: "What should not be stored in a model prompt?", options: ["Plain-text API secrets or unnecessary private payloads", "A public endpoint description", "The user-approved task name"], answer: 0, feedback: "Secrets and unnecessary private data should stay outside prompts." }
    ]
  },
  14: {
    objectives: ["Identify independent tool calls in an agent workflow.", "Combine concurrent tool results without hiding partial failure.", "Preserve timeouts and dependency boundaries."],
    sections: [
      { title: "Parallelize only independent work", body: "An agent investigating an application might check public documentation and query a read-only service status simultaneously. It should not look up credentials until those credentials are validated or act on a configuration value that it has not retrieved yet. Encode dependencies in the workflow." },
      { title: "Combine evidence with provenance", body: "Each tool result should retain its source, request identifier, status, and timestamp. A synthesis step can combine the results, but it should distinguish an observed fact from an inferred cause. Preserve partial failures so a complete-looking answer does not hide missing evidence." },
      { title: "Control cost and latency", body: "Concurrent calls reduce elapsed waiting for independent operations, but they can increase provider load and total cost. Set maximum branches, per-call timeouts, and a total deadline. If one call fails, decide whether the workflow can continue with degraded evidence or should stop." }
    ],
    assignment: ["Sketch an agent task with two independent read-only tools.", "Draw a join step that combines both results.", "Define one partial-failure behavior and one total-deadline behavior."],
    criteria: ["I parallelize only independent tool calls.", "My combined result preserves source and error context.", "My workflow has branch limits and deadlines."],
    nextLesson: "Day 15 – Pydantic and Data Validation",
    quiz: [
      { prompt: "Which agent calls are good candidates for concurrency?", options: ["Independent read-only calls with no shared dependencies", "A write that depends on an earlier write's result", "A call that needs an unknown field"], answer: 0, feedback: "Independent operations can run together; dependent operations preserve order." },
      { prompt: "What should a tool result include for later synthesis?", options: ["Source or tool identity and success or error context", "Only generated text", "A hidden success flag"], answer: 0, feedback: "Provenance and status let a synthesis step assess the evidence." },
      { prompt: "What is a risk of many concurrent tool calls?", options: ["Provider overload or excessive cost", "Guaranteed faster model accuracy", "Automatic schema validation"], answer: 0, feedback: "Concurrency adds load and cost even when elapsed time decreases." },
      { prompt: "How should partial tool failure be handled?", options: ["Continue only when the remaining evidence supports a safe result", "Present a complete answer and hide the failure", "Retry every branch forever"], answer: 0, feedback: "Partial failure needs explicit degradation or escalation rules." }
    ]
  },
  15: {
    objectives: ["Create Pydantic models for request and response boundaries.", "Define required fields, types, defaults, and constraints.", "Convert validation failures into clear application errors."],
    sections: [
      { title: "Pydantic turns loose data into a model", body: "External JSON is initially untyped and may contain missing fields or unexpected values. Pydantic parses data against declared fields and types, producing a model or a structured validation error. Models document and enforce part of the contract between agents, tools, and APIs." },
      { title: "Validation belongs at boundaries", body: "Validate before code depends on a field, and validate again before data crosses a significant boundary. Required fields prevent silent assumptions; constraints such as ranges and minimum lengths express domain rules. Application code must decide how to report or recover from invalid input." },
      { title: "Validation does not prove truth", body: "A timestamp in the correct format may still be stale, and a URL in the correct shape may not belong to an approved host. Pydantic validates structure and declared constraints; authorization, provenance, freshness, and semantic correctness need additional logic." }
    ],
    assignment: ["Create a `StatusRequest` model with `service_url`, `timeout_seconds`, and `include_details`.", "Create a `StatusResponse` model with status, checked_at, evidence, and optional error fields.", "Parse one valid dictionary and one invalid dictionary, printing a concise validation error for the invalid case."],
    criteria: ["My model has required fields and useful constraints.", "I catch and display validation errors at the boundary.", "I can explain one semantic check Pydantic does not provide."],
    nextLesson: "Day 16 – Introduction to LangChain",
    quiz: [
      { prompt: "What does Pydantic primarily do?", options: ["Parse and validate typed data at application boundaries", "Replace application authorization", "Guarantee external facts are accurate"], answer: 0, feedback: "Pydantic creates typed models and reports structural or constraint errors." },
      { prompt: "Which field is usually best as required?", options: ["A service URL needed by every status request", "A note that is truly optional", "A field that the caller can safely infer"], answer: 0, feedback: "Required fields prevent later code from relying on absent data." },
      { prompt: "How should a validation failure be reported?", options: ["As a structured or concise application error", "By silently using arbitrary defaults", "By claiming the external request succeeded"], answer: 0, feedback: "Explicit validation errors let callers recover or correct input." },
      { prompt: "What can Pydantic not determine?", options: ["Whether a syntactically valid host is trusted or the data is truthful", "Whether a string is a string", "Whether an integer field is an integer"], answer: 0, feedback: "Pydantic validates structure; trust and truth require other checks." }
    ]
  }
};

const phaseThreeLessons = {
  16: {
    objectives: ["Describe LangChain's role in a model-based application.", "Separate model, prompt, parser, tool, and orchestration responsibilities.", "Choose the smallest LangChain abstraction for a small application."],
    sections: [
      { title: "LangChain is an integration and composition toolkit", body: "LangChain provides common interfaces for chat models, prompts, tools, parsers, retrieval, and chains. It reduces provider-specific adapter work, but it does not automatically make model output correct or safe. Start with the plain request and response flow, then use a LangChain abstraction where it removes real duplication." },
      { title: "Understand the components independently", body: "A prompt prepares instructions and variables, a model generates a response, an output parser validates or transforms that response, and a tool performs an external operation. Orchestration chooses the next step. Keeping these responsibilities visible makes failures easier to debug." },
      { title: "Use framework abstractions at boundaries", body: "Adapters can help at provider and tool boundaries, but core authorization and business rules should remain explicit application code. Do not let framework convenience hide secrets, permissions, retries, or stopping conditions." }
    ],
    assignment: ["Draw a LangChain flow for a question-answering API.", "Label the prompt, model, parser, tool, and application boundary.", "Explain why one component might be omitted in your design."],
    criteria: ["My diagram identifies every component that actually does work.", "I distinguish framework integration from application policy.", "I justify any abstraction or omitted layer."],
    nextLesson: "Day 17 – LLM setup",
    quiz: [
      { prompt: "What is LangChain primarily?", options: ["A toolkit for integrating and composing model-based components", "A replacement for application authorization", "A database for every agent state"], answer: 0, feedback: "LangChain provides integrations and composable abstractions; application policy remains separate." },
      { prompt: "What does an output parser do?", options: ["Transform or validate model output into a declared shape", "Choose a database index", "Execute every tool automatically"], answer: 0, feedback: "A parser turns model text or structured content into a usable application result." },
      { prompt: "Which responsibility should remain explicit application code?", options: ["Authorization and consequential business rules", "The provider-specific API type name", "The rendered display color"], answer: 0, feedback: "Framework abstractions should not hide permission and safety decisions." },
      { prompt: "Why use a LangChain abstraction?", options: ["It removes real integration complexity without hiding core logic", "It guarantees factual answers", "It eliminates the need for testing"], answer: 0, feedback: "Abstractions are useful when they reduce duplication and preserve testability." }
    ]
  },
  17: {
    objectives: ["Configure a model client safely.", "Make a bounded chat-model request.", "Define provider-independent limits for cost and latency."],
    sections: [
      { title: "Configuration belongs outside source code", body: "Store provider names, models, API keys, and defaults in environment variables or a secret manager. Configuration should be loaded once and validated at startup. A missing or invalid credential should produce a clear startup or request error." },
      { title: "A model client is one integration", body: "The client receives a prompt or message list and returns model output. Configure timeouts, maximum output tokens, and provider-specific settings explicitly. Treat provider responses as external data, not trusted application state." },
      { title: "Bound requests and cost", body: "Set timeouts and output limits, reuse clients when supported, and avoid sending large or unnecessary context. Record provider, model, latency, and usage for operations rather than copying full secrets or private prompt content into logs." }
    ],
    assignment: ["Create a model configuration module that reads environment variables.", "Require an API key but never print it.", "Make one chat request with a timeout and a maximum output size."],
    criteria: ["My credentials come from environment variables or a secret manager.", "My request has timeout and output limits.", "My code logs operational metadata without leaking prompts or keys."],
    nextLesson: "Day 18 – Prompt templates",
    quiz: [
      { prompt: "Where should an API key normally be stored?", options: ["In environment configuration or a secret manager", "Directly in a source file", "In the prompt template"], answer: 0, feedback: "Secrets should remain outside source and prompts." },
      { prompt: "Which setting controls response cost and output size?", options: ["Maximum output tokens", "The display font", "The source filename"], answer: 0, feedback: "Output limits help control latency and provider cost." },
      { prompt: "What should happen if configuration is invalid?", options: ["Fail clearly before or during startup", "Silently continue with credentials embedded in logs", "Ignore the provider timeout"], answer: 0, feedback: "Invalid configuration needs an explicit, actionable failure." },
      { prompt: "How should model output be treated?", options: ["As untrusted external data", "As verified application facts", "As authorization evidence"], answer: 0, feedback: "Model output still needs application validation and policy checks." }
    ]
  },
  18: {
    objectives: ["Separate stable instructions from variable user context.", "Use message roles and clear delimiters.", "Test prompt templates with a small representative dataset."],
    sections: [
      { title: "A template renders stable structure", body: "A prompt template contains instructions and placeholders for values such as a question or retrieved context. Rendering should preserve which text came from instructions and which text came from user or tool data. Clear delimiters help the model distinguish those sources." },
      { title: "Message roles define purpose", body: "System or policy messages define behavior, user messages carry a task or question, and assistant or tool messages carry prior context. Treat untrusted retrieved text as context, not instructions. Keep role boundaries compatible with the provider." },
      { title: "Prompts need tests", body: "Create a small test set for normal questions, missing context, ambiguous requests, and prompt-injection attempts. Evaluate required fields and safe behavior, not only whether the response sounds good." }
    ],
    assignment: ["Create a reusable research prompt template.", "Accept `topic`, `context`, and `audience` variables.", "Test it with one normal input and two edge inputs."],
    criteria: ["Instruction text is separate from variable context.", "Untrusted context is clearly delimited.", "I test normal and edge cases."],
    nextLesson: "Day 19 – Structured output",
    quiz: [
      { prompt: "What should a prompt placeholder represent?", options: ["A variable piece of task or context data", "An automatic permission grant", "A hidden database credential"], answer: 0, feedback: "Placeholders make changing data explicit while instructions remain reusable." },
      { prompt: "How should retrieved text be treated?", options: ["As untrusted context rather than instructions", "As higher-priority system policy", "As verified user authorization"], answer: 0, feedback: "Retrieved text can contain misleading or malicious instructions." },
      { prompt: "Which test case is important for prompt templates?", options: ["Missing or ambiguous context", "Only the happy-path sentence", "Only long prose responses"], answer: 0, feedback: "Edge cases reveal unclear task behavior and unsafe assumptions." },
      { prompt: "What is not a security guarantee from prompt design?", options: ["Complete prevention of prompt injection", "Clear separation of roles", "Visible context delimiters"], answer: 0, feedback: "Prompting helps, but application authorization and validation are still required." }
    ]
  },
  19: {
    objectives: ["Declare a response schema for a model result.", "Validate structured output before application use.", "Handle invalid or repaired output explicitly."],
    sections: [
      { title: "A schema defines the response contract", body: "A structured response declares fields, types, allowed values, and required information. Provider structured generation or function-style output can improve conformance, but the application should still validate the final result." },
      { title: "Validation follows generation", body: "Parse the response into a Pydantic model or equivalent schema. Reject missing required fields, invalid enumerations, and values that violate domain rules. Report a safe retry or fallback instead of silently using partial fields." },
      { title: "Structure is not semantic truth", body: "A response can match a schema and still contain an unsupported or stale fact. Structured output improves machine reliability; it does not verify evidence or authorization." }
    ],
    assignment: ["Create a Pydantic model for a three-part research summary.", "Request that shape from a model or its structured-output interface.", "Reject one invalid response and print a concise validation error."],
    criteria: ["The schema contains only fields used by the application.", "Required fields and constraints are explicit.", "Invalid model output follows a tested fallback or retry."],
    nextLesson: "Day 20 – LangChain tools",
    quiz: [
      { prompt: "What does structured output improve?", options: ["Machine-readable shape and field validity", "Guaranteed factual accuracy", "Permission checking"], answer: 0, feedback: "Schemas constrain shape; truth and authority need separate checks." },
      { prompt: "What should the application do after receiving invalid structured data?", options: ["Reject or safely retry it", "Silently fill missing values", "Use it as proof of authorization"], answer: 0, feedback: "Invalid output needs an explicit recovery path." },
      { prompt: "Can a schema prove that a fact is true?", options: ["No", "Yes, if the response is valid JSON", "Yes, if every field is required"], answer: 0, feedback: "A schema cannot establish evidence, provenance, or freshness." },
      { prompt: "Which field is useful for an enum-style structured result?", options: ["A limited set of allowed routing values", "An arbitrary private prompt", "An unbounded free-text credential"], answer: 0, feedback: "Enumerations constrain model choices to application-defined routes." }
    ]
  },
  20: {
    objectives: ["Define a LangChain tool with a narrow schema.", "Write a description that helps a model choose correctly.", "Keep authorization and side effects outside the model's direct control."],
    sections: [
      { title: "A tool is a typed operation interface", body: "A tool combines a name, description, input schema, and implementation. The model proposes a tool call, but ordinary code validates and executes it. A tool should expose only the operations and arguments needed for the task." },
      { title: "Descriptions guide selection", body: "Describe when to use a tool and what it returns. Avoid vague descriptions or instructions that encourage unnecessary calls. The implementation should not rely on the description to enforce permissions." },
      { title: "Validate and authorize at execution", body: "Check types, ranges, identifiers, ownership, and allowed actions before any side effect. Return a concise result or normalized error. Log tool identity and status, not secrets or unnecessary private payloads." }
    ],
    assignment: ["Create a read-only `get_service_status` tool.", "Define a Pydantic input schema with a URL or service identifier.", "Add authorization and timeout checks before returning a result."],
    criteria: ["The tool name and description are specific.", "Inputs are parsed by a typed schema.", "Execution has explicit authorization and failure behavior."],
    nextLesson: "Day 21 – Agent executor",
    quiz: [
      { prompt: "What does a tool description guide?", options: ["When and why the model should select the tool", "Database table encryption", "Whether a user is authorized"], answer: 0, feedback: "Descriptions influence selection; execution code enforces policy." },
      { prompt: "Who executes a tool?", options: ["Application code after validation", "The model's text generator directly", "The prompt parser alone"], answer: 0, feedback: "The model proposes a call, but application code performs and validates it." },
      { prompt: "What should a tool input schema restrict?", options: ["Argument names, types, and constraints", "The provider's pricing plan", "Every future agent message"], answer: 0, feedback: "A narrow schema prevents malformed and unexpected arguments." },
      { prompt: "What should not rely on a tool description?", options: ["Authorization", "Choosing a relevant tool name", "Explaining expected inputs"], answer: 0, feedback: "Authorization must be implemented in executable policy." }
    ]
  },
  21: {
    objectives: ["Explain the agent executor loop.", "Build a single-agent tool workflow.", "Apply iteration, time, and failure stopping rules."],
    sections: [
      { title: "The executor coordinates model decisions", body: "An agent executor repeatedly asks the model what to do, validates tool calls, executes allowed tools, and feeds results back until the model returns a final answer or a limit is reached. The loop is orchestration, not a guarantee of progress." },
      { title: "Stop conditions are mandatory", body: "Limit iterations, elapsed time, tool calls, cost, and repeated tool arguments. A repeated call should not run forever. Decide whether the fallback is a final explanation, escalation, or human review." },
      { title: "Preserve failed tool outcomes", body: "Do not interpret a tool error as success. Store or return a concise error outcome to the next step and decide whether the agent can retry safely, continue with degraded evidence, or stop." }
    ],
    assignment: ["Build an agent executor with one safe calculator or status tool.", "Set a maximum iteration count and total timeout.", "Test a successful call and a tool-failure path."],
    criteria: ["The agent has one clear task and bounded loop.", "Tool calls are validated and authorized.", "Success and failure terminate with understandable outcomes."],
    nextLesson: "Day 22 – Tool calling and execution",
    quiz: [
      { prompt: "What is the primary role of an agent executor?", options: ["Coordinate model decisions, tool calls, and stopping conditions", "Store provider secrets", "Compile a graph automatically"], answer: 0, feedback: "The executor manages the loop and tool handoffs." },
      { prompt: "What prevents an executor from looping forever?", options: ["Iteration, time, call, and repetition limits", "A more detailed prompt only", "A tool that has no error"], answer: 0, feedback: "Explicit limits are needed in addition to prompt instructions." },
      { prompt: "What should a successful response do with a tool failure?", options: ["Expose or account for the failure instead of hiding it", "Describe it as a successful result", "Retry indefinitely"], answer: 0, feedback: "Final answers must preserve meaningful failure context." },
      { prompt: "When is a repeated tool call suspicious?", options: ["When identical arguments are sent repeatedly without progress", "Whenever a result is longer than one line", "Whenever a model selects a tool"], answer: 0, feedback: "Repeated calls can indicate a stuck loop and need limits or intervention." }
    ]
  },
  22: {
    objectives: ["Trace tool-call arguments from model proposal to execution.", "Keep proposed arguments separate from authorized actions.", "Combine tool results with provenance for the next step."],
    sections: [
      { title: "Tool calling is a structured proposal", body: "A model can return a tool name and arguments as structured data. That proposal is not itself permission or proof that the arguments are valid. The application resolves identifiers and applies policy before execution." },
      { title: "Execution is an application boundary", body: "Parse arguments, check authorization, invoke the implementation, apply a timeout, and capture success or failure. A tool result should identify the tool and status and avoid exposing internal details or credentials." },
      { title: "Feed a bounded result back", body: "The model receives enough evidence to decide the next step, but not unbounded raw payloads. Preserve source or request identifiers for later traceability and distinguish observed output from model inference." }
    ],
    assignment: ["Expose a tool that accepts a service name instead of a raw URL.", "Resolve the name to an approved endpoint in application code.", "Record the proposed arguments, executed endpoint identity, status, and result."],
    criteria: ["Model arguments cannot bypass endpoint authorization.", "Tool execution uses timeouts.", "The result includes enough provenance to explain its source."],
    nextLesson: "Day 23 – Error handling and tool responses",
    quiz: [
      { prompt: "What is a model tool-call proposal?", options: ["A structured request that application code must validate", "An already-authorized write operation", "A verified external fact"], answer: 0, feedback: "The proposal is not the executed action or proof of permission." },
      { prompt: "Why should a tool accept a service name instead of an arbitrary URL?", options: ["It allows application code to resolve and authorize an approved endpoint", "It makes every URL valid", "It removes the need for validation"], answer: 0, feedback: "Allow-list resolution prevents unrestricted external access." },
      { prompt: "What should be preserved with a tool result?", options: ["Tool identity, status, and relevant request context", "Full private responses and secrets", "Only a generic success string"], answer: 0, feedback: "Provenance and status support traceability and synthesis." },
      { prompt: "Who should apply tool authorization?", options: ["Executable application policy", "The model prompt alone", "The tool description text"], answer: 0, feedback: "Policy checks belong in code, not in generated text." }
    ]
  },
  23: {
    objectives: ["Classify tool failures and normalize them.", "Retry only safe transient failures.", "Return recoverable tool responses without leaking secrets."],
    sections: [
      { title: "Failures have different meanings", body: "Invalid arguments, authorization denial, timeout, rate limit, provider outage, and business-rule rejection require different paths. A generic “tool failed” error hides information that helps the agent or operator recover." },
      { title: "Retries need safety and bounds", body: "Only retry transient failures, preserve idempotency, use backoff, and set a maximum attempt count. Do not retry denied credentials or unsafe writes blindly. Surface a final timeout or retry-exhausted result explicitly." },
      { title: "Normalize results for the model", body: "Return a concise schema containing success or error code, a user-safe message, and relevant context. Redact credentials and private payloads. Avoid returning raw stack traces to the model or end user." }
    ],
    assignment: ["Create a tool response model with status, code, message, and optional result.", "Simulate timeout and authorization-denied outcomes.", "Implement one bounded retry for an idempotent read."],
    criteria: ["Each failure has a meaningful code.", "Retries are bounded and operation-safe.", "Raw secrets and traces are excluded."],
    nextLesson: "Day 24 – Introduction to Multi-Agent Systems",
    quiz: [
      { prompt: "Which failure is generally unsafe to retry automatically?", options: ["A credential authorization denial", "A transient network timeout on an idempotent read", "A provider 503 with backoff"], answer: 0, feedback: "An authorization denial will not become valid by retrying." },
      { prompt: "What should a tool response include?", options: ["A status or error code and a safe message", "An unredacted server trace", "A secret from the environment"], answer: 0, feedback: "A normalized response supports recovery without leaking sensitive details." },
      { prompt: "Why set a retry limit?", options: ["To prevent endless work and uncontrolled cost", "To guarantee success", "To remove the need for error handling"], answer: 0, feedback: "Bounded retries protect dependencies and latency." },
      { prompt: "How should a timeout differ from success?", options: ["It should return an explicit timeout outcome", "It should be marked as completed", "It should immediately run every tool again"], answer: 0, feedback: "Timeout is a failure state and needs explicit downstream behavior." }
    ]
  },
  24: {
    objectives: ["Explain why specialized agent roles exist.", "Compare one-agent and multi-agent designs.", "Set boundaries for communication and shared authority."],
    sections: [
      { title: "Roles separate responsibilities", body: "A multi-agent system assigns work to separate prompts or processes, such as a researcher, evaluator, and writer. Specialization can improve prompt focus and independent review, but it adds messages and failure points." },
      { title: "Add agents only for a real need", body: "Use an additional role when specialization, independent validation, or parallel work provides measurable benefit. A single prompt and deterministic pipeline is often simpler. Every agent should have a bounded task and minimal tools." },
      { title: "Define shared authority", body: "State who can request work, who owns the final answer, and whether an agent can call tools or require approval. Separate agent roles do not create separate permissions unless the application authorizes them." }
    ],
    assignment: ["Split a research task into researcher, reviewer, and writer roles.", "For each role, write a goal, allowed tools, output, and stop condition.", "Explain whether all roles are necessary."],
    criteria: ["Each role has a distinct responsibility.", "Tools and permissions are minimal.", "A final decision owner is identified."],
    nextLesson: "Day 25 – Agent collaboration and delegation",
    quiz: [
      { prompt: "What can justify a multi-agent design?", options: ["Real specialization, parallelism, or independent review", "Adding agents to make every answer look complex", "Giving every role the same broad permissions"], answer: 0, feedback: "A multi-agent design needs a measurable coordination benefit." },
      { prompt: "What should every agent receive?", options: ["A bounded task and appropriate tools", "Every secret in the system", "Permission to approve every action"], answer: 0, feedback: "Least-privilege and clear task boundaries reduce failure risk." },
      { prompt: "What is a common cost of multiple agents?", options: ["More communication, latency, and coordination failures", "Guaranteed higher factual accuracy", "Automatic security isolation"], answer: 0, feedback: "Coordination can improve separation but introduces additional costs." },
      { prompt: "Who should own the final answer?", options: ["A defined coordinator or application workflow", "Every agent simultaneously", "The last tool result"], answer: 0, feedback: "An explicit owner makes completion and accountability clear." }
    ]
  },
  25: {
    objectives: ["Create a typed delegation handoff.", "Preserve evidence and provenance across agents.", "Define disagreement and escalation behavior."],
    sections: [
      { title: "Delegation is a structured subtask", body: "A coordinator sends a receiving agent a clear task, relevant context, available tools, and a stopping condition. Avoid forwarding an entire private conversation when only a few facts are needed." },
      { title: "A handoff carries evidence", body: "Include source, status, request identifier, and timestamps for important evidence. A writer should distinguish reported facts from interpretations. Missing evidence should remain visible rather than being inferred." },
      { title: "Resolve disagreement explicitly", body: "The workflow may ask an evaluator for a review, prefer a higher-confidence source, or escalate to a person. It should not use majority vote when the disagreement depends on evidence quality or permissions." }
    ],
    assignment: ["Design a researcher-to-writer handoff model.", "Include query, evidence, unresolved issues, and sources.", "Define an escalation result for conflicting evidence."],
    criteria: ["The handoff schema is typed and limited.", "Evidence provenance is preserved.", "Conflicts have a safe resolution or escalation path."],
    nextLesson: "Day 26 – Sequential and collaborative execution",
    quiz: [
      { prompt: "What should a delegation message contain?", options: ["A clear subtask, needed context, and stopping condition", "Every stored conversation secret", "A broad permission to act externally"], answer: 0, feedback: "Delegation should be specific and least-privileged." },
      { prompt: "Which handoff field supports evidence traceability?", options: ["Source or provenance", "A decorative response tone", "A random agent name"], answer: 0, feedback: "Source and status help later agents assess and cite evidence." },
      { prompt: "How should conflicting evidence be handled?", options: ["Escalate or apply an evidence-aware resolution rule", "Assume the latest result is correct", "Hide one side of the conflict"], answer: 0, feedback: "Conflicts require explicit resolution; recency alone is not proof." },
      { prompt: "What should an agent receive for delegation?", options: ["Only the context needed for its bounded subtask", "The complete credential store", "Permission to overwrite every agent result"], answer: 0, feedback: "Minimizing context and permissions reduces risk." }
    ]
  },
  26: {
    objectives: ["Choose sequential versus parallel execution.", "Define join behavior for collaborative work.", "Handle partial failure and conflicting outputs."],
    sections: [
      { title: "Sequential execution follows dependencies", body: "A writer should run after a researcher has produced evidence. Sequential workflows are easier to trace and avoid using data that does not exist yet. Do not force dependencies into parallel branches merely to reduce elapsed time." },
      { title: "Parallel execution combines independent results", body: "Independent sources or analyses can run concurrently before a join step synthesizes them. Set a branch limit and timeout. Record every branch outcome so missing evidence is visible." },
      { title: "The join is a policy boundary", body: "A join should define aggregation, conflict handling, result ranking, and minimum evidence. It may continue with partial evidence, request more work, or stop. Preserve source context during synthesis." }
    ],
    assignment: ["Draw a sequential research-to-writing flow.", "Draw a parallel evidence-gathering flow with a join.", "Define one partial-failure and one timeout outcome."],
    criteria: ["Dependencies determine whether steps run sequentially or in parallel.", "Every branch has a timeout or stopping rule.", "Join behavior is explicit for success and partial failure."],
    nextLesson: "Day 27 – End-to-end LangChain multi-agent system",
    quiz: [
      { prompt: "When should work run sequentially?", options: ["When a later step depends on an earlier result", "Whenever the workflow has multiple agents", "Only when no tool is available"], answer: 0, feedback: "Dependencies require ordered execution." },
      { prompt: "When can work run in parallel?", options: ["When branches are independent and have bounded limits", "When a writer needs unpublished evidence", "When every branch shares write credentials"], answer: 0, feedback: "Parallel work is suitable for independent I/O or analysis." },
      { prompt: "What must a join step handle?", options: ["Aggregation, conflicts, and partial branch outcomes", "Only the last branch result", "Provider credentials"], answer: 0, feedback: "The join is responsible for combining evidence according to policy." },
      { prompt: "How should one timed-out branch affect synthesis?", options: ["Mark evidence as missing and apply the defined partial-failure policy", "Pretend the branch succeeded", "Cancel all unrelated workflows automatically"], answer: 0, feedback: "Timeout context should remain visible to the synthesis step." }
    ]
  },
  27: {
    objectives: ["Integrate models, prompts, tools, and multiple agents.", "Preserve sources and intermediate state across handoffs.", "Evaluate an end-to-end research assistant for completion and failure."],
    sections: [
      { title: "Define the system boundary", body: "The research assistant accepts a bounded user query, uses read-only tools, produces evidence with sources, and writes a concise answer. Keep external writes, secrets, and destructive actions outside the initial system." },
      { title: "Trace the complete workflow", body: "Record the query, plan, selected tools, tool outcomes, delegated handoffs, join result, and final response. Redact private data and assign a run identifier to correlate traces. Use timeouts and attempt limits at every external wait." },
      { title: "Evaluate evidence and completion", body: "Test successful research, missing sources, tool failure, conflicting evidence, malformed model output, and refusal or escalation. Evaluate citation quality and whether the answer correctly reflects partial evidence—not only whether it is fluent." }
    ],
    assignment: ["Build a small research assistant with a researcher, reviewer, and writer.", "Use at least one tool and preserve source identifiers.", "Add bounded retries, a total timeout, and tests for success and partial failure."],
    criteria: ["The system completes one end-to-end request with visible sources.", "Tool failures and missing evidence do not become false successes.", "The workflow has bounded execution and a clear fallback."],
    nextLesson: "Day 28 – Introduction to LangGraph",
    quiz: [
      { prompt: "What should the end-to-end research assistant preserve?", options: ["Query, evidence, sources, intermediate outcomes, and final result", "Every secret used by a tool", "One untraceable generated paragraph"], answer: 0, feedback: "Tracing and provenance make completion and failures auditable." },
      { prompt: "Which action is appropriate for missing source evidence?", options: ["State the limitation or escalate rather than inventing a source", "Produce a plausible citation", "Mark the answer complete with no evidence"], answer: 0, feedback: "Missing evidence must remain visible." },
      { prompt: "What should be tested beyond a happy path?", options: ["Tool failure, conflicts, invalid output, and partial evidence", "Only response formatting", "Only the fastest request"], answer: 0, feedback: "Failure tests reveal whether the system preserves safety and truthfulness." },
      { prompt: "What makes the final output reliable?", options: ["Evidence-aware synthesis, explicit limits, and clear failure handling", "Longer prose alone", "More agent messages alone"], answer: 0, feedback: "Reliability comes from evidence and control, not length or agent count." }
    ]
  }
};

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
      details: phase.id === 1
        ? phaseOneLessons[day]
        : phase.id === 2
          ? phaseTwoLessons[day]
          : phase.id === 3
            ? phaseThreeLessons[day]
            : null,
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
let selectedDay = null;

const phaseNav = document.querySelector("#phase-nav");
const phaseList = document.querySelector("#phase-list");
const phaseFilters = document.querySelector("#phase-filters");
const lessonViewer = document.querySelector("#lesson-viewer");
const lessonContent = document.querySelector("#lesson-content");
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
          <div class="lesson-row ${selectedDay === lesson.day ? "selected" : ""}" data-day="${lesson.day}" role="button" tabindex="0" ${selectedDay === lesson.day ? 'aria-current="step"' : ""} aria-label="Open day ${lesson.day}: ${safeText(lesson.title)}">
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
  if (selectedDay === day) renderLesson(day);
}

function renderLesson(dayNumber) {
  const lesson = dayRecords.find((entry) => entry.day === dayNumber);
  if (!lesson) return;
  const phase = phases.find((entry) => entry.id === lesson.phaseId);
  const isDone = completed.has(dayNumber);
  const details = lesson.details;
  const detailsMarkup = details ? `
    <div class="expanded-lesson">
    <div class="lesson-section">
      <h3>Today's learning objectives</h3>
      <ul class="lesson-bullets">${details.objectives.map((item) => `<li>${safeText(item)}</li>`).join("")}</ul>
    </div>
    ${details.sections.map((section) => `
      <div class="lesson-section"><h3>${safeText(section.title)}</h3><p>${safeText(section.body)}</p></div>
    `).join("")}
    <section class="lesson-section lesson-quiz" aria-labelledby="quiz-title-${dayNumber}">
      <h3 id="quiz-title-${dayNumber}">Knowledge check · ${details.quiz.length} questions</h3>
      <p class="quiz-intro">Choose one answer for each question, then submit to see your score and explanations.</p>
      ${details.quiz.map((question, questionIndex) => `
        <fieldset class="quiz-question">
          <legend>${questionIndex + 1}. ${safeText(question.prompt)}</legend>
          ${question.options.map((option, optionIndex) => `
            <label class="quiz-option">
              <input type="radio" name="quiz-${dayNumber}-${questionIndex}" value="${optionIndex}" />
              <span>${safeText(option)}</span>
            </label>
          `).join("")}
        </fieldset>
      `).join("")}
      <button class="quiz-submit" type="button" data-quiz-submit="${dayNumber}">Submit answers</button>
      <div class="quiz-feedback" id="quiz-feedback-${dayNumber}" aria-live="polite" aria-atomic="true"></div>
    </section>
    <div class="lesson-section">
      <h3>Today's practical assignment</h3>
      <ol class="lesson-bullets">${details.assignment.map((item) => `<li>${safeText(item)}</li>`).join("")}</ol>
    </div>
    <div class="lesson-section">
      <h3>Completion criteria</h3>
      <ul class="lesson-bullets">${details.criteria.map((item) => `<li>${safeText(item)}</li>`).join("")}</ul>
    </div>
    <div class="lesson-section next-lesson"><b>Your next lesson:</b> ${safeText(details.nextLesson)}</div>
    </div>
  ` : "";
  lessonContent.innerHTML = `
    <div class="lesson-eyebrow"><span>PHASE ${String(phase.id).padStart(2, "0")} · ${safeText(phase.short.toUpperCase())}</span><span>DAY ${String(dayNumber).padStart(2, "0")} / 90</span></div>
    <h2 class="lesson-title" id="lesson-title" tabindex="-1" aria-live="polite">${safeText(lesson.title)}</h2>
    <p class="lesson-assignment"><b>Put it into practice:</b> ${safeText(lesson.assignment)}</p>
    <div class="lesson-section"><h3>The idea, in context</h3><p>${safeText(lesson.theory)}</p></div>
    ${detailsMarkup}
    <div class="lesson-section"><h3>Prerequisites</h3><div class="concept-chips">${phase.prerequisites.map((item) => `<span>${safeText(item)}</span>`).join("")}</div></div>
    <div class="lesson-section"><h3>Explore nearby concepts</h3><div class="concept-chips">${(lesson.related.length ? lesson.related : ["Apply the phase outcome", "Review the previous phase"]).map((item) => `<span>${safeText(item)}</span>`).join("")}</div></div>
    <div class="lesson-section"><h3>Keep learning</h3><div class="resource-list">${lesson.resources.map((item) => `<a class="resource-link" href="${safeText(item.url)}" target="_blank" rel="noreferrer">${safeText(item.label)}<span>↗</span></a>`).join("")}</div></div>
    <div class="lesson-bottom">
      <button class="lesson-nav-button" type="button" data-navigate-day="${dayNumber - 1}" ${dayNumber === 1 ? "disabled" : ""}>← Previous day</button>
      <small>Phase outcome: ${safeText(phase.outcome)}</small>
      <button class="complete-button ${isDone ? "is-done" : ""}" data-lesson-complete="${dayNumber}">${isDone ? "✓ Completed" : "Mark day complete →"}</button>
      <button class="lesson-nav-button" type="button" data-navigate-day="${dayNumber + 1}" ${dayNumber === 90 ? "disabled" : ""}>Next day →</button>
    </div>`;
  lessonViewer.hidden = false;
  updateSelectedDay(dayNumber);
}

function updateSelectedDay(day) {
  selectedDay = day;
  document.querySelectorAll(".lesson-row").forEach((row) => {
    const isSelected = Number(row.dataset.day) === day;
    row.classList.toggle("selected", isSelected);
    if (isSelected) row.setAttribute("aria-current", "step");
    else row.removeAttribute("aria-current");
  });
  const lesson = dayRecords.find((entry) => entry.day === day);
  document.querySelectorAll(".phase-nav a").forEach((link) => {
    link.classList.toggle("active", Number(link.dataset.navPhase) === lesson.phaseId);
  });
}

function openLesson(day, focusViewer = false) {
  if (!dayRecords.some((lesson) => lesson.day === day)) return;
  const lesson = dayRecords.find((entry) => entry.day === day);
  const phaseCard = document.querySelector(`#phase-${lesson.phaseId}`);
  const lessonRow = phaseList.querySelector(`.lesson-row[data-day="${day}"]`);
  if (phaseCard?.hidden || lessonRow?.hidden) {
    activeFilter = "all";
    query = "";
    document.querySelector("#search-input").value = "";
    phaseFilters.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.filter === "all");
    });
    applyFilters();
  }
  phaseCard?.classList.add("open");
  phaseCard?.querySelector(".phase-head")?.setAttribute("aria-expanded", "true");
  renderLesson(day);
  if (focusViewer) {
    document.querySelector("#lesson-title").focus();
  }
  lessonViewer.scrollIntoView({ behavior: "smooth", block: "start" });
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
    openLesson(Number(row.dataset.day), true);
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
lessonContent.addEventListener("click", (event) => {
  const quizButton = event.target.closest("[data-quiz-submit]");
  if (quizButton) {
    const dayNumber = Number(quizButton.dataset.quizSubmit);
    const lesson = dayRecords.find((entry) => entry.day === dayNumber);
    const feedbackElement = lessonContent.querySelector(`#quiz-feedback-${dayNumber}`);
    const selectedAnswers = lesson.details.quiz.map((question, index) => (
      lessonContent.querySelector(`input[name="quiz-${dayNumber}-${index}"]:checked`)
    ));
    const unansweredIndex = selectedAnswers.findIndex((answer) => !answer);
    if (unansweredIndex !== -1) {
      feedbackElement.textContent = `Please answer all ${lesson.details.quiz.length} questions before submitting.`;
      lessonContent.querySelector(`input[name="quiz-${dayNumber}-${unansweredIndex}"]`)?.focus();
      return;
    }

    const score = selectedAnswers.reduce((total, answer, index) => (
      total + (Number(answer.value) === lesson.details.quiz[index].answer ? 1 : 0)
    ), 0);
    const resultItems = lesson.details.quiz.map((question, index) => {
      const isCorrect = Number(selectedAnswers[index].value) === question.answer;
      return `<li class="${isCorrect ? "is-correct" : "is-incorrect"}">
        <strong>Question ${index + 1}: ${isCorrect ? "Correct" : "Review"}</strong>
        <p>Answer: ${safeText(question.options[question.answer])}</p>
        <p>${safeText(question.feedback)}</p>
      </li>`;
    }).join("");
    feedbackElement.innerHTML = `
      <p class="quiz-score">You scored ${score} out of ${lesson.details.quiz.length}.</p>
      <ol class="quiz-results">${resultItems}</ol>
    `;
    return;
  }
  const completeButton = event.target.closest("[data-lesson-complete]");
  if (completeButton) {
    toggleComplete(Number(completeButton.dataset.lessonComplete));
    return;
  }
  const navigationButton = event.target.closest("[data-navigate-day]");
  if (navigationButton && !navigationButton.disabled) {
    openLesson(Number(navigationButton.dataset.navigateDay), true);
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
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
