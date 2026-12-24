---
title: 확장 그래프족
title_en: Expander Families
aliases: [확장 그래프, 확장 회로망족, 익스팬더, 확장자 그래프, expander, expander graph, expander family, family of expanders]
kind: definition
field: combinatorics
msc: ["05C48", "05C50"]
level: undergrad
summary: 꼭짓점의 개수는 한없이 커지지만 차수는 정해진 수를 넘지 않고 변 확장 상수는 정해진 양수보다 작아지지 않는 그래프의 열을 확장 그래프족으로 정의한다. 둘째로 작은 라플라스 고윳값으로 바꾸어 말해도 같다는 것, 전도도를 준 회로망과의 관계, 지름의 어림, 차수가 모두 같을 때의 한계를 증명한다.
requires: [set-operations, finite-set, number-of-elements-is-unique, disjoint-union-count, mathematical-induction, real-number-arithmetic, order-properties-of-reals, archimedean-property, power-of-a-real-number, square-root-exists, floor-function, geometric-sequence-limit, sum-over-a-finite-set, graph, degree-and-handshake-lemma, components-of-a-graph, weighted-network, symmetric-weight-operators, ordered-eigenvalues, adjacency-matrix-and-walks, spectrum-closed-walks-and-diameter, spanning-tree-count-examples, hypercube-graph, edge-expansion-constant, edge-expansion-from-spectral-gap, cheeger-inequality-for-networks, alon-boppana-bound]
sources:
  - ref: nica-spectral-graph-theory
    loc: "2절 Invariants 의 Diameter and girth, p.11 (d-정칙 그래프족의 뜻과 Example 2.7); Isoperimetric number, Example 2.8, pp.12–13, Exercise 2.9, Exercise 2.11 과 그 뒤의 문단, pp.13–14; 12절 Spectral bounds 의 Isoperimetric constant, Theorem 12.15 의 증명 뒤의 문단들, p.87; Notes, p.88; 11절 More eigenvalues 의 Corollary 11.5, p.77"
    checked: original
    note: "출처는 d 를 정해 놓고 꼭짓점의 개수가 무한대로 가는 d-정칙 그래프의 열을 'd-regular family' 라 하고, 등주 상수 β_k 가 'bounded away from 0' 이면 'expander' 라 한다. 이 항목은 차수가 모두 같다는 것 대신 정해진 수 이하라는 것만 요구하고, 꼭짓점의 개수가 유계가 아니라는 것만 요구하며, 회로망의 열에서도 정의한다. 확장 그래프족인 것과 둘째 고윳값에 고른 틈이 있는 것이 같다는 p.87 의 문장이 (1)이다. (4)는 공의 크기가 (1 + β/d) 의 거듭제곱으로 자란다는 Exercise 2.11 과 같은 길이고, 출처의 결론은 로그로 적은 지름의 어림이다. 완전그래프와 사이클의 값은 Exercise 2.9 이고, 초입방체의 값 1 은 Example 2.8 이다. 반례 '모두 연결 그래프이고 차수가 유계인 열'의 사이클은 p.87 에서 차수가 일정하고 β ∼ 4/n 인 예로 나온다. (5)는 알론–보파나 정리의 따름이고, p.88 의 Notes 가 d-정칙 그래프의 열에서 고윳값을 더 좁은 구간에 모을 수 없다고 말하는 것과 같은 사실이다. 확인 질문 '모든 $G_j$가 $3$-정칙이고 $\\lambda^\\downarrow_2(G_j) \\le 2.8$이며 크기가 유계가 아닌 열이 있을 수 있는가?'는 Corollary 11.5 를 d = 3 에 쓴 것이다. 지름은 작지만 확장 그래프족이 아닌 예로 출처는 나무에서 만든 Example 2.7 을 든다."
  - ref: afp-expander-graphs
    loc: "Λ_e 의 정의, Expander_Graphs_Definition.thy:707–708"
    checked: original
    note: "변 확장 상수에 해당하는 수의 정의이다. 고리와 겹친 변을 허락하는 정칙 다중그래프에서 정하며, 이 항목의 회로망에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프는 [[graph|그래프]], 차수는 [[degree-and-handshake-lemma|차수와 악수 보조정리]], 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]], 회로망 $(V, c)$와 $c_x$, 그래프 $G$에서 만든 회로망 $(V, c^G)$, 회로망에서 만든 그래프 $G_c$는 [[weighted-network|회로망과 전도도]]의 것이다. $a^G$, $\mathrm{M}_a$, $\mathrm{L}_a$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], $\lambda^\downarrow_k$, $\lambda^\uparrow_k$는 [[ordered-eigenvalues|크기순 고윳값]], $\lambda^\downarrow_k(G)$와 지름 $\operatorname{diam}(G)$는 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]], $d$-정칙 그래프는 [[adjacency-matrix-and-walks|인접행렬과 걸음의 개수]], 변 확장 상수 $\operatorname{h}(V, a)$는 [[edge-expansion-constant|변 확장 상수]]의 것이다.

집합의 열 $(V_j)_{j \ge 1}$이 있고 $V_j$가 모두 원소가 $2$개 이상인 유한집합이라 하자. 모든 자연수 $N$에 대하여 $|V_j| \ge N$인 $j$가 있으면 $V_j$의 **크기가 유계가 아니다**라고 하자.

**확장 그래프족.** 그래프 $G_j = (V_j, E_j)$의 열 $(G_j)_{j \ge 1}$이 **확장 그래프족**(expander family)인 것은 정확히 $V_j$의 크기가 유계가 아니고, 다음을 만족하는 양의 실수 $D$, $\varepsilon$이 있을 때이다.

- (i) 모든 $j$에서 $G_j$의 모든 꼭짓점의 차수가 $D$ 이하이다.
- (ii) 모든 $j$에서 $\operatorname{h}(V_j, a^{G_j}) \ge \varepsilon$이다.

**확장 회로망족.** 회로망의 열 $((V_j, c_j))_{j \ge 1}$이 **확장 회로망족**인 것은 정확히 $V_j$의 크기가 유계가 아니고, 다음을 만족하는 양의 실수 $D$, $\delta$, $\varepsilon$이 있을 때이다. $c_j$에서 $x$의 전도도의 합을 $(c_j)_x$로 쓴다.

- (i) 모든 $j$와 $x \in V_j$에서 $(c_j)_x \le D$이다.
- (ii) 모든 $j$에서, $x, y \in V_j$이고 $x \ne y$이며 $c_j(x, y) > 0$이면 $c_j(x, y) \ge \delta$이다.
- (iii) 모든 $j$에서 $\operatorname{h}(V_j, c_j) \ge \varepsilon$이다.

$D$와 $\varepsilon$, 또는 $D$와 $\delta$와 $\varepsilon$은 $j$와 무관해야 한다. 이 말들은 그래프 하나나 회로망 하나가 아니라 열에 대한 것이다. 다음이 성립한다.

1. (고윳값으로 바꾸어 말하기) $D$가 양의 실수이고 모든 $j$에서 $G_j$의 차수가 모두 $D$ 이하라 하자. $\mu_j = \lambda^\uparrow_2(\mathrm{L}_{a^{G_j}})$로 쓴다.
   - (i) 모든 $j$에서 $\operatorname{h}(V_j, a^{G_j}) \ge \varepsilon > 0$이면 모든 $j$에서 $\mu_j \ge \frac{\varepsilon^2}{2D}$이고, 모든 $j$에서 $\mu_j \ge \varepsilon' > 0$이면 모든 $j$에서 $\operatorname{h}(V_j, a^{G_j}) \ge \frac{\varepsilon'}{2}$이다. 따라서 확장 그래프족의 (ii)를 "어떤 $\varepsilon' > 0$이 있어 모든 $j$에서 $\mu_j \ge \varepsilon'$이다"로 바꾸어도 같은 정의이다.
   - (ii) $G_j$가 모두 $d$-정칙 그래프이면 $\mu_j = d - \lambda^\downarrow_2(G_j)$이다.
   - (iii) 회로망의 열에서도 $(c_j)_x$가 모두 $D$ 이하이면 $\mathrm{L}_{c_j}$에 대하여 (i)이 그대로 성립한다.
2. (퍼짐) $(G_j)$가 상수 $D$, $\varepsilon$인 확장 그래프족이면 $G_j$는 모두 연결 그래프이고 $\varepsilon \le D$이다. $S \subseteq V_j$이고 $2|S| \le |V_j|$이면, $S$와 $V_j - S$를 잇는 변은 $\varepsilon |S|$개 이상이고 $V_j - S$의 꼭짓점 가운데 $S$의 꼭짓점과 인접한 것은 $\frac{\varepsilon}{D} |S|$개 이상이다.
3. (그래프와 회로망)
   - (i) $(G_j)$가 확장 그래프족인 것은 정확히 모든 $G_j$의 모든 꼭짓점의 차수가 $1$ 이상이고 회로망의 열 $((V_j, c^{G_j}))$이 확장 회로망족일 때이다.
   - (ii) $((V_j, c_j))$가 상수 $D$, $\delta$, $\varepsilon$인 확장 회로망족이면 $G_{c_j}$의 열은 확장 그래프족이고, 그 상수를 $\frac{D}{\delta}$, $\frac{\varepsilon}{D}$로 잡을 수 있다. $t$가 양의 실수이고 모든 $j$와 $x \ne y$에서 $c_j(x, y) \le t$이면 $\frac{\varepsilon}{D}$를 $\frac{\varepsilon}{t}$로 바꾸어도 된다.
4. (지름) $(G_j)$가 상수 $D$, $\varepsilon$인 확장 그래프족이고 $r$이 $0$ 이상인 정수라 하자. $\bigl(1 + \frac{\varepsilon}{D}\bigr)^r > \frac{|V_j|}{2}$이면 $\operatorname{diam}(G_j) \le 2r$이다. $j$마다 이런 $r$이 있다.
5. (정칙 그래프의 한계) $d$가 $0$ 이상인 정수이고 $G_j$가 모두 $d$-정칙 그래프이며 $V_j$의 크기가 유계가 아니라 하자. $\varepsilon' > 0$이고 모든 $j$에서 $\lambda^\downarrow_2(G_j) \le d - \varepsilon'$이면 $d \ge 3$이고 $\varepsilon' \le d - 2\sqrt{d - 1}$이다. 특히 $d \le 2$인 $d$-정칙 그래프의 열은 확장 그래프족이 아니다.
6. (확장 그래프족이 아닌 열)
   - (i) 꼭짓점이 $j + 1$개인 [[graph|완전그래프]]의 열은 확장 그래프족이 아니다. 변 확장 상수는 모두 $1$ 이상이다.
   - (ii) 꼭짓점 $j + 2$개인 [[spanning-tree-count-examples|사이클 그래프]]의 열은 확장 그래프족이 아니다. 차수는 모두 $2$이다.
   - (iii) [[hypercube-graph|초입방체]] $\mathsf{Cu}_j$의 열은 확장 그래프족이 아니다. 변 확장 상수는 모두 $1$이다.
:::

:::english
Let $(V_j)_{j \ge 1}$ be a sequence of finite sets, each with at least $2$ elements. We say that the **sizes are unbounded** if for every natural number $N$ there is $j$ with $|V_j| \ge N$.

**Expander family.** A sequence of graphs $G_j = (V_j, E_j)$ is an **expander family** if the sizes are unbounded and there are positive reals $D$, $\varepsilon$ such that

- (i) for every $j$, every vertex of $G_j$ has degree at most $D$;
- (ii) $\operatorname{h}(V_j, a^{G_j}) \ge \varepsilon$ for every $j$.

**Expander family of networks.** A sequence of networks $(V_j, c_j)$ is an **expander family of networks** if the sizes are unbounded and there are positive reals $D$, $\delta$, $\varepsilon$ such that

- (i) $(c_j)_x \le D$ for all $j$ and $x \in V_j$;
- (ii) for all $j$, if $x \ne y$ and $c_j(x, y) > 0$ then $c_j(x, y) \ge \delta$;
- (iii) $\operatorname{h}(V_j, c_j) \ge \varepsilon$ for all $j$.

The constants must not depend on $j$. These are properties of a sequence, not of a single graph or network. The following hold.

1. (In terms of eigenvalues) Let $D > 0$ and suppose that all degrees in all $G_j$ are at most $D$. Write $\mu_j = \lambda^\uparrow_2(\mathrm{L}_{a^{G_j}})$.
   - (i) If $\operatorname{h}(V_j, a^{G_j}) \ge \varepsilon > 0$ for all $j$, then $\mu_j \ge \frac{\varepsilon^2}{2D}$ for all $j$; if $\mu_j \ge \varepsilon' > 0$ for all $j$, then $\operatorname{h}(V_j, a^{G_j}) \ge \frac{\varepsilon'}{2}$ for all $j$. Hence replacing (ii) in the definition of an expander family by "there is $\varepsilon' > 0$ with $\mu_j \ge \varepsilon'$ for all $j$" gives the same definition.
   - (ii) If every $G_j$ is $d$-regular, then $\mu_j = d - \lambda^\downarrow_2(G_j)$.
   - (iii) For a sequence of networks with all $(c_j)_x \le D$, (i) holds with $\mathrm{L}_{c_j}$.
2. (Expansion) If $(G_j)$ is an expander family with constants $D$, $\varepsilon$, then every $G_j$ is connected and $\varepsilon \le D$. If $S \subseteq V_j$ and $2|S| \le |V_j|$, then at least $\varepsilon|S|$ edges join $S$ to $V_j - S$, and at least $\frac{\varepsilon}{D}|S|$ vertices of $V_j - S$ are adjacent to a vertex of $S$.
3. (Graphs and networks)
   - (i) $(G_j)$ is an expander family if and only if every vertex of every $G_j$ has degree at least $1$ and the networks $(V_j, c^{G_j})$ form an expander family of networks.
   - (ii) If $((V_j, c_j))$ is an expander family of networks with constants $D$, $\delta$, $\varepsilon$, then the graphs $G_{c_j}$ form an expander family, with constants $\frac{D}{\delta}$ and $\frac{\varepsilon}{D}$. If $t > 0$ and $c_j(x, y) \le t$ for all $j$ and all $x \ne y$, then $\frac{\varepsilon}{D}$ may be replaced by $\frac{\varepsilon}{t}$.
4. (Diameter) Let $(G_j)$ be an expander family with constants $D$, $\varepsilon$ and let $r \ge 0$ be an integer. If $\bigl(1 + \frac{\varepsilon}{D}\bigr)^r > \frac{|V_j|}{2}$, then $\operatorname{diam}(G_j) \le 2r$. For each $j$ there is such an $r$.
5. (A limit for regular graphs) Let $d \ge 0$ be an integer, let every $G_j$ be $d$-regular, and let the sizes be unbounded. If $\varepsilon' > 0$ and $\lambda^\downarrow_2(G_j) \le d - \varepsilon'$ for all $j$, then $d \ge 3$ and $\varepsilon' \le d - 2\sqrt{d - 1}$. In particular, a sequence of $d$-regular graphs with $d \le 2$ is not an expander family.
6. (Sequences that are not expander families)
   - (i) The complete graphs on $j + 1$ vertices do not form an expander family; their edge expansion constants are all at least $1$.
   - (ii) The cycle graphs on $j + 2$ vertices do not form an expander family; all their degrees are $2$.
   - (iii) The hypercubes $\mathsf{Cu}_j$ do not form an expander family; their edge expansion constants are all $1$.
:::

## 직관

사람이 아무리 늘어도 한 사람이 거는 전화선은 몇 개를 넘지 않고, 그런데도 어느 무리든 바깥과 이어진 선이 무리의 크기에 비례해 많은 통신망을 만들고 싶습니다. 두 요구는 서로 당깁니다. 선을 마음껏 쓰면 퍼짐은 쉽고, 선을 아끼면 어딘가에 약한 목이 생기기 쉽습니다. 확장 그래프족은 두 요구를 함께 만족하는 그래프의 열입니다.

그래프 하나만 놓고는 이 말을 할 수 없습니다. 꼭짓점이 둘 이상인 연결 그래프는 어느 것이나 가장 큰 차수를 $D$로, 자기의 변 확장 상수를 $\varepsilon$으로 잡으면 (i)과 (ii)를 만족합니다. 뜻이 생기는 것은 꼭짓점이 한없이 많아져도 같은 $D$와 같은 $\varepsilon$이 통할 때입니다.

(6)의 세 열은 요구를 하나씩만 지킵니다. 완전그래프와 초입방체는 잘 퍼지지만 차수가 커지고, 사이클은 차수가 $2$에 머물지만 길어질수록 두 군데만 끊어도 절반이 떨어집니다. 두 요구를 함께 지키는 열이 있는지는 정의만 보아서는 알 수 없고, 실제로 하나를 만들어야 합니다.

(4)는 확장이 주는 이득 하나를 보여 줍니다. 한 점에서 $r$걸음 안에 닿는 점의 수가 절반을 넘기 전까지 걸음마다 일정한 비율 이상으로 늘어납니다. 그래서 절반에 이르는 데 드는 걸음은 많아야 $|V_j|$의 로그에 비례하는 정도이고, 두 점에서 절반 넘게 퍼진 두 영역은 반드시 만납니다. (5)는 거꾸로 차수를 정해 두면 고윳값의 틈을 얼마나 크게 할 수 있는지의 한계를 말합니다.

회로망의 정의에 (ii)가 더 있는 것은 아주 약한 전도도를 많이 주는 길을 막기 위해서입니다. 이 조건이 있어야 이웃의 수가 $\frac{D}{\delta}$ 이하가 됩니다.

## 성질의 증명

:::proof
아래에서 [[edge-expansion-constant|변 확장 상수]]를 (변 확장)이라 줄여 부른다.

**(1).** (i) [[cheeger-inequality-for-networks|유한한 회로망의 치거 부등식]]의 (6)의 (ii)와 (iii)을 $a = a^{G_j}$에 쓴다. $a^{G_j}_x$는 $x$의 차수이므로 $D$ 이하이다. (iii) 같은 두 문장을 $a = c_j$에 쓴다. (ii) 모든 $x$에서 $a^{G_j}_x = d$이므로 [[ordered-eigenvalues|크기순 고윳값]]의 (4)의 (iii)에 의해 $\lambda^\uparrow_2(\mathrm{L}_{a^{G_j}}) = d - \lambda^\downarrow_2(\mathrm{M}_{a^{G_j}})$이다.

**(2).** $\operatorname{h}(V_j, a^{G_j}) \ge \varepsilon > 0$이므로 (변 확장)의 (6)의 (i)에 의해 $G_j$는 연결 그래프이고, (변 확장)의 (3)에 의해 $\varepsilon$은 어느 꼭짓점의 차수보다도 크지 않으므로 $\varepsilon \le D$이다. 변의 개수는 (변 확장)의 (1)과 (5)이고, 인접한 꼭짓점의 개수는 (변 확장)의 (7)이다.

**(3).** (i) $(G_j)$가 상수 $D$, $\varepsilon$인 확장 그래프족이라 하자. (변 확장)의 (3)에 의해 모든 차수는 $\varepsilon > 0$ 이상이고 정수이므로 $1$ 이상이다. 그러므로 [[weighted-network|회로망과 전도도]]의 (5)의 (i)의 회로망 $(V_j, c^{G_j})$가 있고, $c^{G_j} = a^{G_j}$이며 $c^{G_j}_x$는 $x$의 차수이다. 양수인 전도도는 모두 $1$이므로 상수 $D$, $1$, $\varepsilon$으로 확장 회로망족이다. 거꾸로 $((V_j, c^{G_j}))$가 상수 $D$, $\delta$, $\varepsilon$인 확장 회로망족이면 $(G_j)$는 상수 $D$, $\varepsilon$인 확장 그래프족이다.

(ii) $H_j = G_{c_j}$라 하자. 회로망과 전도도의 (5)의 (ii)에 의해 $x \ne y$일 때 $x$와 $y$가 $H_j$에서 인접하는 것은 정확히 $c_j(x, y) > 0$일 때이다. $x$의 $H_j$에서의 차수를 $m$이라 하면, $x$와 인접하는 $m$개의 점 $y$마다 $c_j(x, y) \ge \delta$이므로 $m \delta \le (c_j)_x \le D$이다. 곧 $m \le \frac{D}{\delta}$이다.

모든 $j$와 $x \ne y$에서 $c_j(x, y) \le t$라 하자. $t = D$이면 $c_j(x, y) \le (c_j)_x \le D$이므로 언제나 성립한다. $x \ne y$이면 $c_j(x, y) \le t\, a^{H_j}(x, y)$이다. 인접하지 않으면 양변이 $0$이고 인접하면 오른쪽이 $t$이기 때문이다. (변 확장)의 (4)에 의해 $\varepsilon \le \operatorname{h}(V_j, c_j) \le t \operatorname{h}(V_j, a^{H_j})$이므로 $\operatorname{h}(V_j, a^{H_j}) \ge \frac{\varepsilon}{t}$이다.

**(4).** $G = G_j$, $V = V_j$, $n = |V|$라 하고 $q = 1 + \frac{\varepsilon}{D}$로 둔다. (2)에 의해 $G$는 연결 그래프이다. $x \in V$와 $0$ 이상인 정수 $i$에 대하여 $x$에서의 거리가 $i$ 이하인 꼭짓점 전체의 집합을 $A_i(x)$라 하자.

$2|A_i(x)| \le n$이면 $|A_i(x)| \ge q^i$임을 $i$에 대한 귀납법으로 보인다. $i = 0$이면 $A_0(x) = \{x\}$이고 양변이 $1$이다. $i$에서 성립한다 하고 $2|A_{i+1}(x)| \le n$이라 하자. $A_i(x) \subseteq A_{i+1}(x)$이므로 $2|A_i(x)| \le n$이고 $|A_i(x)| \ge q^i$이다. $A_i(x)$의 꼭짓점과 인접한 꼭짓점은 모두 $A_{i+1}(x)$에 속하므로, (2)를 $S = A_i(x)$에 쓰면
$$
\begin{aligned}
|A_{i+1}(x)| &\ge |A_i(x)| + \frac{\varepsilon}{D} |A_i(x)| \\
&= q\, |A_i(x)| \ge q^{i+1}
\end{aligned}
$$
이다.

이제 $q^r > \frac{n}{2}$이라 하자. $2|A_r(x)| \le n$이면 $\frac{n}{2} \ge |A_r(x)| \ge q^r$이 되어 모순이므로, 모든 $x$에서 $|A_r(x)| > \frac{n}{2}$이다. $x, y \in V$이면 $|A_r(x)| + |A_r(y)| > n$이므로 두 집합은 서로소가 아니다. 공통 원소 $z$를 잡으면 $x$와 $y$의 거리는 $r + r = 2r$ 이하이다([[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]의 (1)의 (i)과 (ii)).

$0 < q^{-1} < 1$이므로 [[geometric-sequence-limit|등비수열의 극한]]의 (1)에 의해 $q^{-r} < \frac{2}{n}$인 자연수 $r$이 있다.

**(5).** (1)의 (i)과 (ii)에 의해 모든 $j$에서 $\operatorname{h}(V_j, a^{G_j}) \ge \frac{\varepsilon'}{2} > 0$이다. 그러므로 (변 확장)의 (6)의 (i)에 의해 $G_j$는 모두 연결 그래프이고, $|V_j| \ge 2$이므로 차수가 $0$인 꼭짓점이 없어 $d \ge 1$이다.

$d = 1$이라 하자. $|V_j| \ge 4$인 $j$를 잡고 $G_j$의 변 $\{x, y\}$를 하나 잡는다. $x$와 $y$의 이웃은 서로뿐이므로 $S = \{x, y\}$와 $V_j - S$를 잇는 변이 없다. $2|S| \le |V_j|$이고 $S \ne \emptyset$이므로 변 확장 상수는 $0$이고, 이것은 모순이다.

그러므로 $d \ge 2$이다. $\eta$를 양의 실수라 하자. [[alon-boppana-bound|알론–보파나 어림]]의 (3)에 의해 자연수 $N$이 있어, 꼭짓점이 $N$개 이상인 모든 $d$-정칙 그래프의 둘째로 큰 고윳값이 $2\sqrt{d - 1} - \eta$보다 크다. $|V_j| \ge N$인 $j$가 있으므로
$$
\begin{aligned}
2\sqrt{d - 1} - \eta &< \lambda^\downarrow_2(G_j) \\
&\le d - \varepsilon'
\end{aligned}
$$
이다. 곧 모든 $\eta > 0$에서 $\varepsilon' < d - 2\sqrt{d - 1} + \eta$이므로 $\varepsilon' \le d - 2\sqrt{d - 1}$이다. $d = 2$이면 오른쪽이 $0$이 되어 $\varepsilon' > 0$에 어긋난다. 따라서 $d \ge 3$이다.

끝으로 $d$-정칙 그래프의 열이 확장 그래프족이면 (1)의 (i)과 (ii)에 의해 이런 $\varepsilon'$이 있으므로 $d \ge 3$이다.

**(6).** (i) 꼭짓점의 차수가 $j$이므로 모든 $j$에서 차수가 $D$ 이하인 $D$는 없다. $n = j + 1 \ge 2$이고 $m = \lfloor n/2 \rfloor$이면 (변 확장)의 (9)의 (i)에 의해 변 확장 상수는 $n - m \ge \frac{n}{2} \ge 1$이다.

(ii) $n = j + 2 \ge 3$이면 (변 확장)의 (9)의 (ii)에 의해 변 확장 상수는 $2/\lfloor n/2 \rfloor$이다. $\varepsilon > 0$이면 $\lfloor n/2 \rfloor > \frac{2}{\varepsilon}$인 $n$이 있으므로 모든 $j$에서 통하는 $\varepsilon$은 없다.

(iii) 초입방체의 (1)에 의해 $\mathsf{Cu}_j$의 꼭짓점의 차수는 모두 $j$이므로 차수가 유계가 아니다. 초입방체의 (5)의 함수 $f_{\{1\}}$은 값이 모두 $1$이거나 $-1$이고 라플라스 사상의 고윳값 $2$에 속한다. 초입방체의 (6)에 의해 $2$는 둘째로 작은 라플라스 고윳값이므로, [[edge-expansion-from-spectral-gap|고윳값이 주는 확장]]의 (3)에 의해 변 확장 상수는 $1$이다.
:::

## 예시와 반례

:::example[꼭짓점이 천 배가 될 때의 지름]
어떤 확장 그래프족의 상수가 $D = 8$, $\varepsilon = 1$이라 합시다. (4)에서 $1 + \frac{\varepsilon}{D} = \frac{9}{8}$입니다. 꼭짓점이 $1000$개인 그래프에서는 거듭제곱이 $500$을 넘으면 되고 $(9/8)^{53} > 514$이므로 지름은 $106$ 이하입니다. 꼭짓점이 백만 개가 되어도 $(9/8)^{112} > 500000$이므로 지름은 $224$ 이하입니다. 꼭짓점이 천 배가 될 때 어림은 두 배 남짓 커졌습니다.
:::

:::example[변을 하나씩 더해도]
$(G_j)$가 상수 $D$, $\varepsilon$인 확장 그래프족이고, 완전그래프가 아닌 $G_j$마다 인접하지 않은 두 꼭짓점을 이은 변을 하나 더해 $G'_j$를 만들고, 완전그래프인 $G_j$는 그대로 둔다고 합시다. 차수는 많아야 $1$ 늘므로 $D + 1$ 이하이고, [[edge-expansion-constant|변 확장 상수]]의 (4)에 의해 변 확장 상수는 줄지 않습니다. 그래서 $(G'_j)$도 상수 $D + 1$, $\varepsilon$인 확장 그래프족입니다.
:::

:::counterexample[약한 전도도를 많이 준 완전한 회로망]
$V_j$의 원소가 $n = j + 1$개이고 $x \ne y$이면 $c_j(x, y) = \frac{1}{n}$, $c_j(x, x) = 0$이라 합시다. 모든 점에서 전도도의 합은 $\frac{n - 1}{n} < 1$이고, 변 확장 상수는 $\frac{1}{n}\bigl(n - \lfloor n/2 \rfloor\bigr) \ge \frac{1}{2}$입니다. 확장 회로망족의 (i)과 (iii)은 $D = 1$, $\varepsilon = \frac{1}{2}$로 성립합니다. 그러나 양수인 전도도 $\frac{1}{n}$이 $0$에 가까워지므로 (ii)의 $\delta$가 없고, $G_{c_j}$는 완전그래프라서 (6)의 (i)에 의해 확장 그래프족이 아닙니다. (3)의 (ii)에서 조건 (ii)를 뺄 수 없습니다.
:::

:::counterexample[모두 연결 그래프이고 차수가 유계인 열]
꼭짓점 $j + 2$개인 사이클 그래프는 모두 연결 그래프이고 차수가 $2$이며, 변 확장 상수는 모두 양수입니다. 그래도 확장 그래프족이 아닙니다. 정의가 요구하는 것은 그래프마다 양수라는 것이 아니라 모든 그래프에 통하는 하나의 $\varepsilon > 0$입니다.
:::

## 확인 질문

:::check[확장 그래프족에서 앞의 백 개를 버리면 어떻게 되는가?]
$G_{101}, G_{102}, \dots$도 확장 그래프족입니다. 같은 $D$와 $\varepsilon$이 통하고, 버린 그래프는 유한 개이므로 남은 것의 크기도 유계가 아닙니다. 정확히는, $N$이 주어지면 $N$과 버린 그래프들의 꼭짓점의 개수보다 모두 큰 $N'$을 잡아 $|V_j| \ge N'$인 $j$를 찾으면 그 $j$는 버린 번호가 아닙니다.
:::

:::check[모든 $G_j$가 $3$-정칙이고 $\lambda^\downarrow_2(G_j) \le 2.8$이며 크기가 유계가 아닌 열이 있을 수 있는가?]
없습니다. $\varepsilon' = 0.2$이면 (5)에 의해 $0.2 \le 3 - 2\sqrt{2}$이어야 합니다. 그런데 $1.4^2 = 1.96 < 2$이므로 $\sqrt{2} > 1.4$이고 $3 - 2\sqrt{2} < 0.2$입니다. 크기가 유계인 열이라면 있을 수 있습니다. 꼭짓점 넷의 완전그래프만 늘어놓으면 둘째로 큰 고윳값이 모두 $-1$입니다.
:::
