---
title: 유한 그래프에서 문장 하나로 말할 수 없는 성질
title_en: Properties of finite graphs not expressible by one sentence
aliases: [연결성은 1차 문장으로 말할 수 없다, 유한 그래프의 연결성, connectivity is not first-order, first-order definability of graph properties, acyclicity is not first-order]
kind: theorem
field: logic-foundations
msc: ["03C13", "05C40"]
level: undergrad
summary: 유한 그래프가 연결 그래프인지, 숲인지, 나무인지, 이분 그래프인지, 꼭짓점이 짝수 개인지는 그래프의 언어의 문장 하나로 가려낼 수 없다. 유한한 순서에서 한 칸 건너 있는 두 원소를 이어 만든 그래프로, 순서의 게임을 그래프의 게임으로 옮겨 증명한다. 유한 그래프의 성질은 모두 문장들의 집합으로는 말할 수 있고, 무한한 그래프까지 넣으면 이어져 있다는 것은 문장들의 집합으로도 말할 수 없다는 것과 견준다.
requires: [graph, graph-isomorphism, walk-and-path-in-a-graph, components-of-a-graph, tree, bipartite-graph, orders-and-graphs-as-structures, quantifier-depth, ehrenfeucht-fraisse-game, theory-and-elementary-equivalence, satisfaction-depends-on-free-variables, number-of-elements-is-unique, finite-linear-orders-and-depth, partial-isomorphism, ehrenfeucht-fraisse-theorem, characterizations-of-trees, bipartite-iff-no-odd-cycle, cycle-in-a-graph, compactness-with-parameters, sentences-about-size]
proof: full
sources:
  - ref: pikhurko-verbitsky-logical-complexity
    loc: "1.1절 Basic notions and examples, 첫 문단과 식 (1), 그 뒤의 예, p.3; 3절 끝, 경로 P_n 과 P_{n+1}에 관한 문단, p.14"
    checked: original
    note: "출처는 꼭짓점만 양화해서는 이분 그래프인지, 연결 그래프인지 같은 기본 성질을 식 하나로 나타낼 수 없다고 적고 증명은 다른 책을 가리킨다. (4)의 두 성질이다. p.14 의 문단은 꼭짓점이 하나 차이 나는 두 경로를 둘째가 버틸 수 있는 판 수를 적는다. 이 항목은 경로를 직접 견주지 않고 순서의 결과를 옮긴다. 출처의 그래프는 이 항목과 같이 꼭짓점 집합이 공집합이 아닌 유한집합이다. p.3 은 어느 두 꼭짓점이나 거리가 n − 1 이하라는 것을 문장 하나로 적으며, 반례 '문장 하나로 말할 수 있는 성질'이 거리 2 인 경우이다."
  - ref: open-logic-project-text
    loc: "Partial Isomorphisms 절, Corollary cor:b-n-f, content/model-theory/basics/partial-iso.tex:215–221"
    checked: original
    note: "유한한 관계 언어에서 게임과 ≡_n 이 같다는 결과이고, 그래프의 언어에 쓴다."
  - ref: cameron-random-graph
    loc: "1.6 First-order theory of random graphs 절, Corollary 1 다음 문단, p.10"
    checked: original
    note: "출처는 연결이라는 것과 해밀턴 사이클을 갖는다는 것을 1차 성질이 아닌 예로 들고 증명은 적지 않는다. (4)가 앞의 것을 유한 그래프에서 증명한다."
  - ref: zambella-creche-model-theory
    loc: "Preliminaries and notation 장, Yet more notation 절, 연습문제 ex_grafo_bipartito, preliminaries.tex:398–409"
    checked: original
    note: "출처는 두 자리 관계의 모든 쌍이 어떤 부분집합 A 에서 그 여집합으로 가는 것임을 문장 하나로 적으라고 한다. 방향을 잊고 A 와 여집합 사이를 잇기만 하면 된다고 하면 그래프에서는 이분 그래프라는 뜻이라고 덧붙인다. (4)는 그 성질이 유한 그래프에서 문장 하나로 되지 않는다는 것이다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-23
---

:::statement
그래프, 꼭짓점, 변, 변이 없는 그래프는 [[graph|그래프]]의 것이고, 동형은 [[graph-isomorphism|그래프의 동형]], 걸음은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]], 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]], 숲과 나무는 [[tree|나무와 숲]], 이분 그래프는 [[bipartite-graph|이분 그래프]]의 것이다. 이 사이트의 그래프는 꼭짓점 집합이 유한집합이다. 그래프의 언어 $L_{\mathrm{gr}} = \{\tilde{R}\}$, 그래프의 이론 $T_{\mathrm{gr}}$, 그래프를 $L_{\mathrm{gr}}$-구조로 본다는 말, 길이 $d$ 이하의 걸음을 말하는 $\delta_d$는 [[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]의 것이다. $\equiv_n$은 [[quantifier-depth|양화사 깊이]], $\operatorname{EF}_n$은 [[ehrenfeucht-fraisse-game|에렌포이히트–프라이세 게임]]의 것이고, $L_{\mathrm{gr}}$-이론은 [[theory-and-elementary-equivalence|이론과 초등 동치]], 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. 원소의 개수 $|V|$는 [[number-of-elements-is-unique]]의 것이다. 아래에서 $n$은 $0$ 이상인 정수이다.

**한 칸 건너 잇는 그래프.** $m \ge 3$인 정수 $m$에 대하여, 꼭짓점 집합이 $\{1, \dots, m\}$이고 변 집합이
$$
\begin{aligned}
&\{\{i, i + 2\} : 1 \le i \le m - 2\} \\
&\quad \cup \{\{1, m - 1\}\}
\end{aligned}
$$
인 그래프를 $G_m$으로 쓴다. $\{1, \dots, m\}$에 정수의 순서를 준 전순서집합을 $L_<$-구조로 본 것을 $O_m$으로 쓴다. 이 두 이름은 이 항목에서만 쓴다.

다음이 성립한다.

1. (변이 없는 그래프) $G$와 $G'$이 $V$, $V'$ 위의 변이 없는 그래프이고 $|V| \ge n$, $|V'| \ge n$이면 $G \equiv_n G'$이다. 따라서 "모든 그래프 $G$에서, $G \models A$인 것은 정확히 $G$의 꼭짓점이 짝수 개일 때"인 $L_{\mathrm{gr}}$-문장 $A$는 없다.
2. ($G_m$의 모양) $m \ge 3$이라 하자.
   - (i) $m$이 홀수이면 $G_m$은 나무이고 이분 그래프이다.
   - (ii) $m \ge 6$이고 $m$이 짝수이면 $G_m$은 연결 그래프도 숲도 아니다. 더욱이 $m = 4j + 2$ ($j \in \mathbb{N}$)이면 $G_m$은 이분 그래프도 아니다.
3. (순서에서 그래프로) $m, m' \ge 3$이면 $\operatorname{EF}_{n+2}(O_m, O_{m'}) \subseteq \operatorname{EF}_n(G_m, G_{m'})$이다. 따라서 $m$과 $m'$이 모두 $2^{n+2} - 1$ 이상이면 $G_m \equiv_n G_{m'}$이다.
4. (문장 하나로 말할 수 없다) $\mathcal{P}$가 "연결 그래프이다", "숲이다", "나무이다", "이분 그래프이다" 가운데 하나라 하자. "모든 그래프 $G$에서, $G \models A$인 것은 정확히 $G$가 $\mathcal{P}$를 만족할 때"인 $L_{\mathrm{gr}}$-문장 $A$는 없다.
5. (문장들의 집합으로는) 앞의 (4)와 견줄 두 사실이다.
   - (i) $\mathcal{P}$가 그래프에 관한 조건이고, 동형인 두 그래프 가운데 하나가 $\mathcal{P}$를 만족하면 다른 것도 만족한다고 하자. 그러면 "모든 그래프 $G$에서, $G \models T$인 것은 정확히 $G$가 $\mathcal{P}$를 만족할 때"인 $L_{\mathrm{gr}}$-이론 $T$가 있다.
   - (ii) "$T_{\mathrm{gr}}$의 모든 모형 $\mathfrak{M}$에서, $\mathfrak{M} \models T$인 것은 정확히 $\mathfrak{M}$의 정의역의 모든 $a$, $b$에 대하여 $\mathfrak{M} \models \delta_d[a, b]$인 정수 $d \ge 0$이 있을 때"인 $L_{\mathrm{gr}}$-이론 $T$는 없다.
:::

:::english
Graphs on this site have finite vertex sets, and they are regarded as $L_{\mathrm{gr}}$-structures, $L_{\mathrm{gr}} = \{\tilde{R}\}$; $T_{\mathrm{gr}}$ is the theory of graphs. Let $n \ge 0$ be an integer.

**Joining every other element.** For an integer $m \ge 3$, let $G_m$ be the graph with vertex set $\{1, \dots, m\}$ and edge set
$$
\begin{aligned}
&\{\{i, i + 2\} : 1 \le i \le m - 2\} \\
&\quad \cup \{\{1, m - 1\}\}.
\end{aligned}
$$
Let $O_m$ be $\{1, \dots, m\}$ with the order of the integers, regarded as an $L_<$-structure. These two names are used only here.

The following hold.

1. (Edgeless graphs) If $G$ and $G'$ are the edgeless graphs on $V$ and $V'$ with $|V| \ge n$ and $|V'| \ge n$, then $G \equiv_n G'$. Hence there is no $L_{\mathrm{gr}}$-sentence $A$ such that for every graph $G$, $G \models A$ if and only if $G$ has an even number of vertices.
2. (The shape of $G_m$) Let $m \ge 3$.
   - (i) If $m$ is odd, then $G_m$ is a tree and is bipartite.
   - (ii) If $m \ge 6$ and $m$ is even, then $G_m$ is neither connected nor a forest. If moreover $m = 4j + 2$ with $j \in \mathbb{N}$, then $G_m$ is not bipartite.
3. (From orders to graphs) If $m, m' \ge 3$, then $\operatorname{EF}_{n+2}(O_m, O_{m'}) \subseteq \operatorname{EF}_n(G_m, G_{m'})$. Hence $G_m \equiv_n G_{m'}$ whenever $m$ and $m'$ are both at least $2^{n+2} - 1$.
4. (Not expressible by one sentence) Let $\mathcal{P}$ be one of "is connected", "is a forest", "is a tree", "is bipartite". There is no $L_{\mathrm{gr}}$-sentence $A$ such that for every graph $G$, $G \models A$ if and only if $G$ satisfies $\mathcal{P}$.
5. (By sets of sentences) Two facts to compare with (4).
   - (i) Let $\mathcal{P}$ be a condition on graphs such that if one of two isomorphic graphs satisfies $\mathcal{P}$, so does the other. Then there is an $L_{\mathrm{gr}}$-theory $T$ such that for every graph $G$, $G \models T$ if and only if $G$ satisfies $\mathcal{P}$.
   - (ii) There is no $L_{\mathrm{gr}}$-theory $T$ such that for every model $\mathfrak{M}$ of $T_{\mathrm{gr}}$, $\mathfrak{M} \models T$ if and only if for all $a$, $b$ in the domain of $\mathfrak{M}$ there is an integer $d \ge 0$ with $\mathfrak{M} \models \delta_d[a, b]$.
:::

## 직관

문장 하나는 깊이가 정해져 있어서 꼭짓점을 몇 개 짚어 보고 그 둘레를 살피는 만큼만 봅니다. 연결 그래프인지는 멀리 떨어진 두 꼭짓점이 어떻게든 이어지는지를 묻는 성질입니다. 그래서 가까이에서는 똑같이 생겼지만 하나는 이어져 있고 하나는 끊어진 두 그래프를 만들면 됩니다.

$G_m$은 그런 쌍을 순서에서 얻는 방법입니다. 수를 하나씩 건너뛰며 이어 나가면 홀수의 줄과 짝수의 줄이 생깁니다. 여기에 $1$과 $m - 1$을 잇는 변을 하나 더합니다. $m$이 홀수이면 $m - 1$은 짝수이므로 이 변이 두 줄을 이어 하나의 긴 길을 만듭니다. $m$이 짝수이면 $m - 1$은 홀수이므로 홀수의 줄이 스스로 닫혀 사이클이 되고 짝수의 줄은 따로 남습니다. 두 모양의 차이는 $m$이 홀수인지 짝수인지에서 나오고, [[finite-linear-orders-and-depth|유한한 순서와 양화사 깊이]]에서 보았듯이 긴 순서에서는 그것을 문장으로 알아낼 수 없습니다.

그래프의 변을 순서의 말로 적을 수 있으므로 그래프를 구별하는 방법은 순서를 구별하는 방법이 됩니다. 변을 알아보는 데 두 판이 더 듭니다. (3)의 $n + 2$가 그것입니다.

"모든 그래프"가 유한한 그래프만을 뜻하는지, 무한한 것도 넣는지에 따라 물음이 달라집니다. 무한한 것까지 넣으면 (5)의 (ii)처럼 콤팩트성으로 더 강한 결론을 얻습니다. 유한한 그래프에서는 (5)의 (i)에 의해 문장을 무한히 많이 쓰면 무엇이든 말할 수 있으므로, 물음이 될 수 있는 것은 문장 하나로 되는지입니다.

## 증명

:::idea
(3)에서는 순서의 게임에서 두 판이 남은 상태가 "바로 한 칸 건너"와 "맨 앞", "맨 끝의 바로 앞"을 지킨다는 것을 칸의 크기로 확인한다. 논리식을 바꾸어 적는 대신 $\operatorname{EF}_{i+2}(O_m, O_{m'})$들을 그래프의 게임에서 둘째가 지키는 집합으로 쓴다. (5)의 (ii)는 긴 경로의 두 끝을 콤팩트성으로 무한히 멀리 보낸다.
:::

:::hint
$2^2 - 1 = 3$이므로 칸의 크기 $0$과 $1$은 $\approx_2$로 정확히 지켜진다. $u < v$가 $G_m$에서 인접하는 조건을 $\{u, v\}$의 칸의 크기로 적어 보라.
:::

:::hint
(4)에서 $n$이 주어지면 홀수인 $m$과 $4j + 2$ 꼴의 $m'$을 $2^{n+2} - 1$ 이상으로 잡는다.
:::

:::proof
**(1)** $0 \le i \le n$인 $i$에 대하여, 정의역의 원소가 $n - i$개 이하인 $V$에서 $V'$으로의 단사인 부분함수 전체의 집합을 $\mathcal{J}_i$라 하자. 두 그래프에 인접한 꼭짓점이 없으므로 [[partial-isomorphism|부분 동형사상]]의 (3)의 (iii)에 의해 $\mathcal{J}_i$의 원소는 유한 부분 동형사상이다. $1 \le i \le n$, $h \in \mathcal{J}_i$, $a \in V$라 하자. $a \in \operatorname{dom} h$이면 $h \cup \{(a, h(a))\} = h \in \mathcal{J}_{i-1}$이다. 아니면 $h$의 값은 $n - i$개 이하이고 $n - i < n \le |V'|$이므로 $h$의 값이 아닌 $b \in V'$이 있고, $h \cup \{(a, b)\} \in \mathcal{J}_{i-1}$이다. $b \in V'$이 먼저 주어져도 같다. [[ehrenfeucht-fraisse-game|에렌포이히트–프라이세 게임]]의 (4)에 의해 $\emptyset \in \mathcal{J}_n \subseteq \operatorname{EF}_n(G, G')$이고, [[ehrenfeucht-fraisse-theorem|에렌포이히트–프라이세 정리]]의 (1)에 의해 $G \equiv_n G'$이다. 둘째 문장은 꼭짓점이 $n + 1$개와 $n + 2$개인 변이 없는 그래프에 그 정리의 (5)를 쓴 것이다.

**(2)** (i) $m$이 홀수라 하자. $2, 4, \dots, m - 1, 1, 3, \dots, m$으로 늘어놓으면 이웃한 두 수가 모두 $G_m$에서 인접한다. $m - 1$과 $1$은 $\{1, m - 1\}$로, 나머지는 $\{i, i + 2\}$로 이어진다. 따라서 모든 두 꼭짓점이 걸음으로 이어지고 $G_m$은 연결 그래프이다. $m \ne 4$이므로 $\{1, m - 1\}$은 $\{1, 3\}$과 다르고, 변은 $(m - 2) + 1 = m - 1$개이다. [[characterizations-of-trees|나무의 판정]]에 의해 $G_m$은 나무이다. 나무에는 사이클이 없으므로 [[bipartite-iff-no-odd-cycle|홀수 사이클과 이분 그래프]]의 (2)에 의해 이분 그래프이다.

(ii) $m \ge 6$이 짝수라 하자. $m - 1$은 홀수이므로 변의 두 끝은 둘 다 홀수이거나 둘 다 짝수이다. 그래서 $1$에서 시작하는 걸음은 홀수인 꼭짓점만 지나고([[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (4)의 (i)), $1$과 $2$는 이어져 있지 않다. $G_m$은 연결 그래프가 아니다. $1, 3, \dots, m - 1, 1$은 서로 다른 꼭짓점 $m/2 \ge 3$개를 지나 처음으로 돌아오는 [[cycle-in-a-graph|사이클]]이고 길이가 $m/2$이므로 $G_m$은 숲이 아니다. $m = 4j + 2$이면 길이 $2j + 1$은 홀수이므로 홀수 사이클과 이분 그래프의 (2)에 의해 이분 그래프가 아니다.

**(3)** *$n = 0$인 경우.* $h \in \operatorname{EF}_2(O_m, O_{m'})$이라 하자. $h$는 유한 부분 동형사상이므로 순서를 지키고 단사이다. $u, v \in \operatorname{dom} h$, $u < v$라 하자. 에렌포이히트–프라이세 게임의 (2)에 의해 $h|_{\{u, v\}} \in \operatorname{EF}_2(O_m, O_{m'})$이고, [[finite-linear-orders-and-depth|유한한 순서와 양화사 깊이]]의 (2)에 의해 $u, v$의 칸의 크기 $l_0, l_1, l_2$와 $h(u), h(v)$의 칸의 크기 $l_0', l_1', l_2'$에서 $l_i \approx_2 l_i'$이다. $2^2 - 1 = 3$이므로 $0$이나 $1$은 자기 자신하고만 $\approx_2$이고, $l_i$가 $0$ 또는 $1$인 것과 $l_i'$이 같은 값인 것은 같은 조건이다. $G_m$의 정의에 의해 $u$와 $v$가 인접하는 것은 정확히 $v = u + 2$이거나 $u = 1$, $v = m - 1$일 때, 곧 $l_1 = 1$이거나 $l_0 = 0$, $l_2 = 1$일 때이다. $G_{m'}$에서도 같으므로 $u$와 $v$가 인접하는 것은 정확히 $h(u)$와 $h(v)$가 인접할 때이다. 자기 자신과 인접하는 꼭짓점은 없다. 부분 동형사상의 (3)의 (iii)에 의해 $h \in \operatorname{EF}_0(G_m, G_{m'})$이다.

*일반적인 $n$.* $0 \le i \le n$에서 $\mathcal{J}_i = \operatorname{EF}_{i+2}(O_m, O_{m'})$으로 두자. $\mathcal{J}_i \subseteq \mathcal{J}_0$이므로 앞의 경우에 의해 $\mathcal{J}_i$는 $G_m$에서 $G_{m'}$으로의 유한 부분 동형사상들의 집합이다. $i \ge 1$이고 $h \in \mathcal{J}_i$이면, $\operatorname{EF}_{i+2}(O_m, O_{m'})$의 정의에 의해 (앞으로)와 (뒤로)로 넓힌 것이 $\operatorname{EF}_{i+1}(O_m, O_{m'}) = \mathcal{J}_{i-1}$에 있다. 에렌포이히트–프라이세 게임의 (4)에 의해 $\mathcal{J}_n \subseteq \operatorname{EF}_n(G_m, G_{m'})$이다.

$m$과 $m'$이 $2^{n+2} - 1$ 이상이면 유한한 순서와 양화사 깊이의 (2)를 짝지은 원소가 없는 경우에 써서 $\emptyset \in \operatorname{EF}_{n+2}(O_m, O_{m'})$이고, 앞의 결과와 에렌포이히트–프라이세 정리의 (1)에 의해 $G_m \equiv_n G_{m'}$이다.

**(4)** $n \ge 0$마다 $m = 2^{n+2} - 1$, $m' = 2^{n+2} + 2$로 둔다. $m$은 $3$ 이상인 홀수이고 $m' = 4 \cdot 2^n + 2 \ge 6$이다. (3)에 의해 $G_m \equiv_n G_{m'}$이고, (2)에 의해 $G_m$은 네 성질을 모두 만족하며 $G_{m'}$은 하나도 만족하지 않는다. 에렌포이히트–프라이세 정리의 (5)를, 구조가 그래프를 $L_{\mathrm{gr}}$-구조로 본 것이라는 조건을 $\mathcal{Q}$로 두고 쓴다.

**(5)** (i) $L_{\mathrm{gr}}$는 유한하고 함수 기호가 없다. 꼭짓점 집합이 $\{1, \dots, m\}$ ($m \in \mathbb{N}$)인 그래프 $H$마다 에렌포이히트–프라이세 정리의 (6)의 문장을 $C_H$라 하자. 곧 $C_H$가 참인 $L_{\mathrm{gr}}$-구조는 정확히 $H$와 동형인 것이다. 그런 $H$ 가운데 $\mathcal{P}$를 만족하지 않는 것 전체에 대한 $\neg C_H$들의 집합을 $T$라 하자. 그래프 $G$는 [[graph-isomorphism|그래프의 동형]]의 (5)에 의해 그런 $H$ 하나와 동형이고, 그래프의 동형과 구조의 동형은 같은 말이다(순서와 그래프를 구조로 보기의 (3)). $G$가 $\mathcal{P}$를 만족하지 않으면 $H$도 만족하지 않으므로 $\neg C_H \in T$이고 $G \not\models T$이다. $G$가 $\mathcal{P}$를 만족하면, $\mathcal{P}$를 만족하지 않는 어느 $H$와도 동형이 아니므로 $G \models T$이다.

(ii) 그런 $T$가 있다고 하자. $T \cup T_{\mathrm{gr}}$와 $\Phi = \{\neg \delta_d : d \ge 0\}$에 [[compactness-with-parameters|매개 상수와 원소가 있는 콤팩트성]]의 (4)를 쓴다. $\Phi$의 유한 부분집합이 주어지면 거기 나오는 $d$가 모두 $N$ 이하인 정수 $N \ge 0$을 잡고, 꼭짓점 집합이 $\{1, \dots, N + 2\}$이고 변이 $\{i, i + 1\}$ ($1 \le i \le N + 1$)인 그래프를 생각한다. 어느 두 꼭짓점도 걸음으로 이어지므로 가정에 의해 이 그래프는 $T \cup T_{\mathrm{gr}}$의 모형이다(순서와 그래프를 구조로 보기의 (4)의 (ii)). 걸음을 한 칸 옮길 때마다 수가 $1$만큼 바뀌므로 $1$에서 $N + 2$로 가는 걸음의 길이는 $N + 1$ 이상이고, 열 $\langle 1, N + 2 \rangle$는 그 유한 부분집합의 모든 원소를 만족시킨다. 따라서 $T \cup T_{\mathrm{gr}}$의 모형 $\mathfrak{M}$과 그 원소 $a$, $b$로서 모든 $d$에서 $\mathfrak{M} \not\models \delta_d[a, b]$인 것이 있다. 이것은 $T$에 대한 가정과 어긋난다.
:::

## 예시와 반례

:::example[$G_7$과 $G_{10}$]
$G_7$의 변은 $\{1, 3\}$, $\{2, 4\}$, $\{3, 5\}$, $\{4, 6\}$, $\{5, 7\}$, $\{1, 6\}$이고, $2, 4, 6, 1, 3, 5, 7$로 늘어선 길 하나입니다. $G_{10}$에서는 $1, 3, 5, 7, 9$가 길이 $5$인 사이클을 이루고 $2, 4, 6, 8, 10$이 따로 길을 이룹니다. $7$과 $10$은 $2^3 - 1 = 7$ 이상이므로 (3)에 의해 $G_7 \equiv_1 G_{10}$입니다. 깊이 $1$ 이하인 문장은 두 그래프를 구별하지 못합니다. 깊이를 더 허락하면 구별됩니다. $G_{10}$에서 이웃이 하나뿐인 두 꼭짓점 $2$와 $10$은 길이 $4$인 걸음으로 이어지는데, $G_7$에서 그런 두 꼭짓점 $2$와 $7$을 잇는 걸음의 길이는 $6$ 이상입니다.
:::

:::example[숲을 말하는 문장들의 집합]
$k \ge 3$인 정수 $k$마다 "서로 다른 꼭짓점 $k$개가 차례로 인접하고 마지막이 처음과 인접한다"를 문장
$$
\begin{aligned}
&\exists x_1 \cdots \exists x_k \Bigl(\mathrm{Dis}_k \\
&\quad \land \textstyle\bigwedge_{i=1}^{k-1} x_i \mathrel{\tilde{R}} x_{i+1} \\
&\quad \land x_k \mathrel{\tilde{R}} x_1\Bigr)
\end{aligned}
$$
로 적을 수 있습니다($\mathrm{Dis}_k$는 [[sentences-about-size|크기를 말하는 문장]]의 것입니다). 그래프가 숲인 것은 정확히 이 문장들이 모두 거짓일 때입니다. 부정을 모으면 (5)의 (i)이 말하는 이론이 하나 나옵니다. (4)에 의해 이 무한히 많은 문장을 문장 하나로 바꿀 수는 없습니다.
:::

:::counterexample[$m = 4$는 (2)에서 빠진다]
$m = 4$이면 $\{1, m - 1\} = \{1, 3\}$이 이미 있는 변과 같아서 $G_4$의 변은 $\{1, 3\}$과 $\{2, 4\}$ 둘뿐입니다. 연결 그래프는 아니지만 사이클이 없으므로 숲입니다. (2)의 (ii)에서 $m \ge 6$이라는 조건을 $m \ge 4$로 넓힐 수 없습니다.
:::

:::counterexample[문장 하나로 말할 수 있는 성질]
연결에 관한 성질이 모두 말할 수 없는 것은 아닙니다. 모든 두 꼭짓점 사이에 길이 $2$ 이하인 걸음이 있다는 것은 $\forall x_1 \forall x_2\, \delta_2$로 말할 수 있습니다. 길이의 한계를 정해 주면 문장 하나로 되고, 한계 없이 이어져 있다고 하면 되지 않습니다. 증명에서 쓴 $G_m$에서는 멀리 떨어진 두 꼭짓점을 잇는 걸음의 길이가 $m$과 함께 커집니다.
:::

## 확인 질문

:::check[(4)의 증명을 "꼭짓점의 개수가 짝수이다"에도 쓸 수 있는가?]
쓸 수 있습니다. $m = 2^{n+2} - 1$은 홀수이고 $m' = 2^{n+2} + 2$는 짝수이며 $G_m \equiv_n G_{m'}$이기 때문입니다. (1)의 증명은 순서를 거치지 않고 변이 없는 그래프만으로 같은 결론을 얻습니다.
:::

:::check[(5)의 (i)의 이론 $T$를 $T_{\mathrm{gr}}$의 무한한 모형에 쓰면 무엇이 되는가?]
$C_H$는 유한한 구조 $H$와 동형인 구조에서만 참이므로, 무한한 모형에서는 모든 $\neg C_H$가 참입니다. $\mathcal{P}$가 연결 그래프라는 조건이어도, 서로 이어져 있지 않은 두 원소를 갖는 무한한 모형이 $T$의 모형이 됩니다. 이 $T$는 유한한 그래프에 대해서만 $\mathcal{P}$를 말합니다.
:::

:::check[(3)에서 $n + 2$를 $n + 1$로 바꾸면 증명의 어디가 막히는가?]
$n = 0$인 경우에 막힙니다. $\approx_1$의 문턱은 $1$이어서 칸의 크기가 $0$인지는 지키지만 $1$인지는 지키지 못합니다. 한 칸 건너 있는 두 수가 더 멀리 있는 두 수와 짝지어질 수 있고, 그러면 변이 변이 아닌 것으로 갑니다.
:::
