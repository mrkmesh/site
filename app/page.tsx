const Arrow = () => <span aria-hidden="true">↗</span>;

const principles = [
  {
    index: "01",
    title: "端到端私密",
    body: "Relay 只转发不透明字节。成员之间的内容由 SDK 加密，节点不解析、不修改上层载荷。",
  },
  {
    index: "02",
    title: "任何人都能运行",
    body: "无需身份审批，也无需预先持有 MRK。公开一个合格的 WSS 端点，即可加入网络。",
  },
  {
    index: "03",
    title: "传输与结算分离",
    body: "实时数据留在 Relay；专用账本只负责注册、质押、托管与最终结算。",
  },
  {
    index: "04",
    title: "边界清晰",
    body: "MRK 不创建虚拟网卡、不决定路由，也不是通用区块链。应用始终掌握自己的协议。",
  },
] as const;

const nodeSteps = [
  ["注册", "发布 WSS 端点、Relay 身份与价格。"],
  ["在线", "通过公开可达性验证，为私网转发流量。"],
  ["获得", "按合格在线时长与真实服务结算 MRK。"],
] as const;

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="MRK 首页">
          <span className="brand-mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>MRK</span>
        </a>

        <nav aria-label="主导航">
          <a href="#network">网络</a>
          <a href="#protocol">协议</a>
          <a href="#nodes">节点</a>
        </nav>

        <a className="header-link" href="#explorer">
          Explorer <Arrow />
        </a>
      </header>

      <section className="hero section-shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Permissionless private relay</p>
          <h1>
            为私有连接，
            <br />
            建一张<span>开放的网。</span>
          </h1>
          <p className="hero-lead">
            MRK 是面向 VPN、代理与远程访问应用的 WSS 中继基础设施。
            端到端传输不透明字节，用一条专用结算账本连接节点、价格与信任。
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#network">
              了解工作方式 <span aria-hidden="true">↓</span>
            </a>
            <a className="text-link" href="#nodes">
              运行 Relay Node <Arrow />
            </a>
          </div>
          <p className="draft-note">协议草案 · MVP 正在构建</p>
        </div>

        <div className="network-visual" aria-label="应用通过 MRK Relay 建立私有连接的示意图">
          <div className="orbital orbital-one" />
          <div className="orbital orbital-two" />
          <div className="relay-core">
            <span className="pulse" />
            <small>MRK</small>
            <strong>RELAY</strong>
            <em>WSS / TLS 1.3</em>
          </div>
          <div className="endpoint endpoint-a">
            <span>A</span>
            <p>APP INSTANCE</p>
          </div>
          <div className="endpoint endpoint-b">
            <span>B</span>
            <p>APP INSTANCE</p>
          </div>
          <div className="ledger-chip">
            <span className="ledger-dot" />
            <div><small>SETTLEMENT</small><strong>MSL LEDGER</strong></div>
          </div>
          <div className="route-label route-in">ENCRYPTED IN</div>
          <div className="route-label route-out">OPAQUE OUT</div>
          <div className="visual-caption">
            <span>01 / DATA PLANE</span>
            <span>PAYLOAD: UNREADABLE</span>
          </div>
        </div>
      </section>

      <section className="manifesto section-shell" aria-label="MRK 简介">
        <p>基础设施应当足够简单，<br />让应用专注于自己的协议。</p>
        <div>
          <span className="manifesto-line" />
          <p>
            MRK 只做三件事：<strong>认证成员、转发字节、结算节点。</strong>
            它不替应用决定网络语义，也不把实时数据放进账本。
          </p>
        </div>
      </section>

      <section className="architecture section-shell" id="network">
        <div className="section-heading">
          <p className="section-index">01 — 网络</p>
          <h2>数据走最短的路，<br />信任留给可验证的层。</h2>
          <p>
            成员连接同一个 Relay 后建立逻辑通道。SDK 负责加密、背压和流控；
            Relay 只维护在线目录与转发表。
          </p>
        </div>

        <div className="flow-diagram">
          <div className="flow-card">
            <span>CLIENT A</span>
            <strong>应用实例</strong>
            <small>MRK SDK · E2E encrypted</small>
          </div>
          <div className="flow-line"><i /> <span>WSS</span></div>
          <div className="flow-card flow-card-active">
            <span>OPEN RELAY</span>
            <strong>字节中继</strong>
            <small>Route · Meter · Forward</small>
          </div>
          <div className="flow-line"><i /> <span>WSS</span></div>
          <div className="flow-card">
            <span>CLIENT B</span>
            <strong>应用实例</strong>
            <small>MRK SDK · E2E encrypted</small>
          </div>
        </div>

        <div className="layer-row">
          <div><span>DATA PLANE</span><strong>不透明字节流</strong><small>低延迟 · 有界背压 · 逻辑通道复用</small></div>
          <div><span>SETTLEMENT PLANE</span><strong>MRK Settlement Ledger</strong><small>节点注册 · 资金托管 · 最终结算</small></div>
        </div>
      </section>

      <section className="principles section-shell" id="protocol">
        <div className="section-heading compact">
          <p className="section-index">02 — 原则</p>
          <h2>克制，是协议的能力。</h2>
        </div>
        <div className="principle-grid">
          {principles.map((item) => (
            <article key={item.index}>
              <span>{item.index}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="economy section-shell">
        <div className="economy-copy">
          <p className="section-index">03 — 结算</p>
          <h2>奖励在线，<br />而不是叙事。</h2>
          <p>
            Genesis 之后，新增 MRK 只能因合格节点在线时长释放。
            流量服务收入来自用户已持有的 MRK，不会扩大供应。
          </p>
          <div className="invariant"><span>✓</span> 协议供应上限不可由治理提高</div>
        </div>
        <div className="supply-card">
          <div className="supply-top">
            <span>MAX SUPPLY</span>
            <strong>1,000,000,000</strong>
            <small>MRK</small>
          </div>
          <div className="supply-bar"><span /><span /></div>
          <div className="supply-split">
            <div><span>50%</span><p>Genesis 协议国库</p><small>无私钥 · 仅治理支出</small></div>
            <div><span>50%</span><p>节点在线发行池</p><small>按合格在线时长释放</small></div>
          </div>
          <p className="supply-footnote">流量收入与协议发行彼此独立</p>
        </div>
      </section>

      <section className="nodes section-shell" id="nodes">
        <div className="nodes-intro">
          <p className="section-index light">04 — 节点</p>
          <h2>把你的服务器，<br />变成网络的一部分。</h2>
          <p>
            一个公网地址、一个 WSS 端点、一个节点身份。
            不需要准入许可，也不要求启动质押。
          </p>
          <a className="button button-light" href="#node-start">查看启动路径 <span aria-hidden="true">↓</span></a>
        </div>
        <div className="node-path" id="node-start">
          {nodeSteps.map(([title, body], index) => (
            <article key={title}>
              <span>0{index + 1}</span>
              <div><h3>{title}</h3><p>{body}</p></div>
            </article>
          ))}
          <div className="terminal" aria-label="节点命令示例">
            <div className="terminal-bar"><i /><i /><i /><span>MRK CLI</span></div>
            <code><b>$</b> mrk node init --ledger-id mrk-devnet-1</code>
            <code><b>$</b> mrk node run</code>
            <code className="success"><b>●</b> relay active · waiting for peers</code>
          </div>
        </div>
      </section>

      <section className="explorer section-shell" id="explorer">
        <div>
          <p className="section-index">05 — 可验证</p>
          <h2>网络状态，<br />无需猜测。</h2>
        </div>
        <div className="explorer-copy">
          <p>
            每个 Node 都内置只读 Explorer。查看区块、检查点、账户、节点注册、
            治理提案与国库状态，不依赖中心化索引服务。
          </p>
          <div className="explorer-tags">
            <span>Blocks</span><span>Checkpoints</span><span>Nodes</span><span>Governance</span>
          </div>
          <p className="mono-path">/explorer</p>
        </div>
      </section>

      <footer className="footer section-shell">
        <div className="footer-brand">
          <span className="brand-mark brand-mark-light" aria-hidden="true"><i /><i /><i /></span>
          <strong>MRK</strong>
        </div>
        <p>Open relay infrastructure<br />for private networks.</p>
        <div className="footer-meta"><span>PROTOCOL DRAFT · 2026</span><span>BUILD THE QUIET LAYER.</span></div>
      </footer>
    </main>
  );
}
