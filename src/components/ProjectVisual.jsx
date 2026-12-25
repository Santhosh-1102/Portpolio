/**
 * Clean 16:10 technical architecture diagrams derived strictly from verified resume & repo code.
 */

function DiagramBox({ x, y, w, h, title, sub, accent = false }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="12"
        fill="#141822"
        stroke={accent ? '#63D8E8' : 'rgba(255,255,255,0.18)'}
        strokeWidth={accent ? '1.5' : '1'}
      />
      <text
        x={x + w / 2}
        y={y + (sub ? h / 2 - 4 : h / 2 + 4)}
        textAnchor="middle"
        fill="#F5F5F7"
        fontSize="13"
        fontWeight="700"
        fontFamily="Inter, system-ui, sans-serif"
      >
        {title}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 14}
          textAnchor="middle"
          fill="#94A3B8"
          fontSize="10.5"
          fontFamily="JetBrains Mono, monospace"
        >
          {sub}
        </text>
      )}
    </g>
  )
}

function ArrowLine({ x1, y1, x2, y2, label }) {
  const mx = (x1 + x2) / 2
  const my = (y1 + y2) / 2
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="#63D8E8"
        strokeOpacity="0.65"
        strokeWidth="1.5"
        markerEnd="url(#iceArrow)"
      />
      {label && (
        <g>
          <rect
            x={mx - 42}
            y={my - 10}
            width="84"
            height="18"
            rx="5"
            fill="#0B0D13"
            stroke="rgba(255,255,255,0.14)"
          />
          <text
            x={mx}
            y={my + 2.5}
            textAnchor="middle"
            fill="#CBD5E1"
            fontSize="9.5"
            fontFamily="JetBrains Mono, monospace"
          >
            {label}
          </text>
        </g>
      )}
    </g>
  )
}

export default function ProjectVisual({ projectId, compact = false }) {
  return (
    <div
      className={`relative w-full aspect-[16/10] bg-[#0B0D13] overflow-hidden ${
        compact ? 'rounded-2xl border border-white/10' : ''
      }`}
    >
      <svg
        viewBox="0 0 640 400"
        className="w-full h-full block"
        role="img"
        aria-label={`${projectId} architecture diagram`}
      >
        <defs>
          <pattern id={`grid-${projectId}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="1"
            />
          </pattern>
          <marker
            id="iceArrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#63D8E8" />
          </marker>
        </defs>

        <rect width="640" height="400" fill={`url(#grid-${projectId})`} />

        {projectId === 'intellidesk' && (
          <g>
            <text x="32" y="34" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono, monospace">
              INTELLIDESK // SPRING BOOT 3 + HYBRID RAG ARCHITECTURE
            </text>
            <DiagramBox x={32} y={70} w={156} h={64} title="React 18 Client" sub="HTTPS / REST" />
            <ArrowLine x1={188} y1={102} x2={236} y2={102} label="/api/v1" />
            <DiagramBox x={242} y={64} w={172} h={76} title="Spring Security 6" sub="JWT • 3-Role RBAC" accent />
            <ArrowLine x1={414} y1={102} x2={456} y2={102} />
            <DiagramBox x={462} y={70} w={146} h={64} title="Redis 7 Cache" sub="OTP 5-min TTL" />

            <ArrowLine x1={328} y1={140} x2={328} y2={182} />
            <DiagramBox x={210} y={188} w={236} h={70} title="Ticket SLA Engine" sub="Open → Closed • 2–48h SLA" />

            <ArrowLine x1={270} y1={258} x2={165} y2={300} />
            <ArrowLine x1={386} y1={258} x2={475} y2={300} />

            <DiagramBox x={44} y={306} w={252} h={66} title="PostgreSQL 16 + pgvector" sub="15 Tables • HNSW + Full-Text" accent />
            <DiagramBox x={344} y={306} w={252} h={66} title="Gemini AI + Apache Tika" sub="Doc Chunking • Multimodal" />
          </g>
        )}

        {projectId === 'delivery-microservices' && (
          <g>
            <text x="32" y="34" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono, monospace">
              DELIVERY BACKEND // 3-SERVICE OPENFEIGN MICROSERVICES
            </text>
            <DiagramBox x={36} y={76} w={164} h={70} title="Restaurant Service" sub="Menus & Items" accent />
            <DiagramBox x={238} y={76} w={164} h={70} title="Order Service" sub="Checkout & State" accent />
            <DiagramBox x={440} y={76} w={164} h={70} title="Delivery Service" sub="Dispatch & Status" accent />

            <ArrowLine x1={238} y1={111} x2={206} y2={111} label="Feign" />
            <ArrowLine x1={402} y1={111} x2={434} y2={111} label="Feign" />

            <ArrowLine x1={118} y1={146} x2={210} y2={208} />
            <ArrowLine x1={320} y1={146} x2={320} y2={208} />
            <ArrowLine x1={522} y1={146} x2={430} y2={208} />

            <DiagramBox x={150} y={214} w={340} h={62} title="Spring Security & REST Controllers" sub="Authenticated Service Contracts • Log Tracing" />
            <ArrowLine x1={320} y1={276} x2={320} y2={308} />
            <DiagramBox x={64} y={312} w={236} h={60} title="PostgreSQL" sub="Relational Domain Data" />
            <DiagramBox x={340} y={312} w={236} h={60} title="Selenium + TestNG" sub="40+ Automated Tests" />
          </g>
        )}

        {projectId === 'libraryhub' && (
          <g>
            <text x="32" y="34" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono, monospace">
              LIBRARYHUB // SPRING MVC + THYMELEAF + POSTGRESQL
            </text>
            <DiagramBox x={40} y={76} w={240} h={68} title="Thymeleaf + Tailwind UI" sub="Catalog & 14d Loan Countdown" />
            <DiagramBox x={360} y={76} w={240} h={68} title="Admin Chart.js Views" sub="Inventory & Loan Telemetry" />

            <ArrowLine x1={160} y1={144} x2={260} y2={186} />
            <ArrowLine x1={480} y1={144} x2={380} y2={186} />

            <DiagramBox x={135} y={192} w={370} h={68} title="Spring MVC + Spring Security 6" sub="ROLE_ADMIN / ROLE_STUDENT • BCrypt • CSRF" accent />

            <ArrowLine x1={250} y1={260} x2={165} y2={302} />
            <ArrowLine x1={390} y1={260} x2={475} y2={302} />

            <DiagramBox x={44} y={308} w={252} h={64} title="Managed PostgreSQL" sub="24+ Titles • 8+ Accounts" />
            <DiagramBox x={344} y={308} w={252} h={64} title="Docker + Render CI/CD" sub="Multi-Stage GitHub Deploy" />
          </g>
        )}

        {projectId === 'bankingportal-api' && (
          <g>
            <text x="32" y="34" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono, monospace">
              BANKINGPORTAL-API // SPRING SECURITY + JWT + MYSQL
            </text>
            <DiagramBox x={44} y={102} w={156} h={68} title="Postman / Client" sub="REST Requests" />
            <ArrowLine x1={200} y1={136} x2={244} y2={136} />
            <DiagramBox x={250} y={96} w={172} h={80} title="JWT Auth Filter" sub="Spring Security" accent />
            <ArrowLine x1={422} y1={136} x2={462} y2={136} />
            <DiagramBox x={468} y={102} w={132} h={68} title="Banking API" sub="PIN • Transfer" />

            <ArrowLine x1={336} y1={176} x2={336} y2={228} />
            <DiagramBox x={130} y={234} w={380} h={66} title="Global Exception Handler & Domain Services" sub="Balance Checks • Account Guards" />
            <ArrowLine x1={320} y1={300} x2={320} y2={322} />
            <DiagramBox x={190} y={326} w={260} h={52} title="MySQL + Docker Container" sub="Persistent Ledger" />
          </g>
        )}

        {projectId === 'movie-booking-system' && (
          <g>
            <text x="32" y="34" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono, monospace">
              MOVIE BOOKING // SPRING CLOUD GATEWAY + REGISTRY
            </text>
            <DiagramBox x={210} y={68} w={220} h={64} title="Client Requests" sub="Unified Entry" />
            <ArrowLine x1={320} y1={132} x2={320} y2={170} />
            <DiagramBox x={165} y={176} w={310} h={68} title="Spring Cloud API Gateway" sub="Centralized Routing" accent />
            <ArrowLine x1={240} y1={244} x2={165} y2={292} />
            <ArrowLine x1={400} y1={244} x2={475} y2={292} />
            <DiagramBox x={48} y={298} w={248} h={68} title="Service Registry" sub="Dynamic Discovery" />
            <DiagramBox x={344} y={298} w={248} h={68} title="Booking Modules" sub="Spring Boot + Maven" />
          </g>
        )}

        {projectId === 'manufacturing-analytics' && (
          <g>
            <text x="32" y="34" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono, monospace">
              MFG INTELLIGENCE // PYTHON + POSTGRESQL + STREAMLIT BI
            </text>
            <DiagramBox x={32} y={70} w={164} h={66} title="Raw Plant Feeds" sub="127K+ Rows • 5 CSVs" />
            <ArrowLine x1={196} y1={103} x2={236} y2={103} label="10 Rules" />
            <DiagramBox x={242} y={64} w={172} h={78} title="Pandas QA & Clean" sub="96.6% → 100% Score" accent />
            <ArrowLine x1={414} y1={103} x2={456} y2={103} label="SQL" />
            <DiagramBox x={462} y={70} w={146} h={66} title="PostgreSQL 18" sub="5 Tables • 22 Queries" />

            <ArrowLine x1={328} y1={142} x2={328} y2={184} />
            <DiagramBox x={175} y={190} w={290} h={68} title="KPI, NumPy Z-Score & RCA Engine" sub="2,604 Batch + 1,196 Sensor Anomalies" />

            <ArrowLine x1={270} y1={258} x2={165} y2={300} />
            <ArrowLine x1={386} y1={258} x2={475} y2={300} />

            <DiagramBox x={44} y={306} w={252} h={66} title="7-Page Streamlit + Plotly" sub="Dark/Light BI • Live Filters" accent />
            <DiagramBox x={344} y={306} w={252} h={66} title="OpenPyXL + ReportLab" sub="6 Automated Excel & PDF Reports" />
          </g>
        )}

        {projectId === 'employee-management' && (
          <g>
            <text x="32" y="34" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono, monospace">
              EMPLOYEE MANAGEMENT // LAYERED SPRING BOOT CRUD
            </text>
            <DiagramBox x={150} y={70} w={340} h={60} title="REST Controller Layer" sub="Versioned CRUD Endpoints" accent />
            <ArrowLine x1={320} y1={130} x2={320} y2={166} />
            <DiagramBox x={150} y={172} w={340} h={60} title="Service Layer" sub="OOP Validation & Business Logic" />
            <ArrowLine x1={320} y1={232} x2={320} y2={268} />
            <DiagramBox x={150} y={274} w={340} h={60} title="Spring Data JPA + Hibernate" sub="Entity Persistence • Maven Wrapper" />
          </g>
        )}
      </svg>
    </div>
  )
}
