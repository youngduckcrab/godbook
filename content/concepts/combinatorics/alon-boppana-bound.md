---
title: 알론–보파나 어림
title_en: The Alon–Boppana Bound
aliases: [알론–보파나 정리, 알론-보파나 정리, 정칙 그래프의 둘째 고윳값의 아래 어림, Alon–Boppana theorem, lower bound for the second eigenvalue of a regular graph]
kind: theorem
field: combinatorics
msc: ["05C50", "05C48"]
level: undergrad
summary: 차수가 d 로 고른 그래프에 서로 먼 두 변이 있으면 둘째로 큰 고윳값이 2√(d−1) 에서 많이 모자라지 않음을 증명한다. 차수를 고정하고 꼭짓점을 늘리면 둘째 고윳값을 2√(d−1) 보다 일정한 만큼 작게 유지할 수 없다.
requires: [set-operations, number-of-elements-is-unique, order-properties-of-reals, archimedean-property, power-of-a-real-number, square-root-exists, sum-over-a-finite-set, norm-in-inner-product-space, orthogonal-vectors, linear-combination-and-span, dimension, graph, degree-and-handshake-lemma, walk-and-path-in-a-graph, components-of-a-graph, symmetric-weight-operators, adjacency-matrix-and-walks, ordered-eigenvalues, courant-fischer-theorem, spectrum-closed-walks-and-diameter, expander-mixing-lemma, convergence-rate-of-walks-from-eigenvalues]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "11절 More eigenvalues 의 A bound for the laplacian eigenvalues 의 Theorem 11.3 과 증명, pp.75–76; Corollary 11.4, p.76; Corollary 11.5 와 Notes, p.77; 12절 Spectral bounds 의 Isoperimetric constant 의 Notes, p.88; Eigenvalues of symmetric matrices: Courant - Fischer 의 Exercise 11.2, p.75; 8절 Eigenvalues of graphs 의 First examples 의 Example 8.7, Example 8.8, Example 8.10, p.50, Example 8.15, pp.51–52"
    checked: original
    note: "Corollary 11.5 의 앞 문장이 이 항목의 (3)이다. 출처는 2√(d−1) 보다 작은 t 마다 유한 개의 d-정칙 그래프를 빼면 α₂ > t 라고 적는다. 출처의 길은 점을 중심으로 한 공 위에 유한 나무의 양의 고유함수를 옮겨 쓰는 것이고, Corollary 11.4 의 어림은 지름 δ 로 2√(d−1)cos(2πk/δ) 이다. 이 항목은 변에서 시작해 거리가 1 늘 때마다 √(d−1) 로 나누는 함수를 쓰며, 어림은 2√(d−1) − (2√(d−1) − 1)/(R + 1) 이다. 두 함수가 만드는 2차원 부분공간에 쿠란트–피셔 정리를 쓰는 것은 출처의 Step 3 과 같다. 출처의 관례는 연결 그래프이고 이 항목은 (1)과 (3)에서 연결이 아닌 그래프도 다룬다. '역사와 맥락'은 p.77 과 p.88 의 Notes 의 말이다. 완전그래프가 아닌 그래프에서 α₂ ≥ 0 이라는 것이 Exercise 11.2 이다. 예시 '꼭짓점 여섯을 한 바퀴 이은 그래프'의 고윳값은 Example 8.8 의 n = 6 인 경우이고, 정육면체의 고윳값 3, 1, −1, −3 은 Example 8.10, 완전그래프와 K_{d,d} 의 고윳값은 Example 8.7 과 Example 8.15 에 있다."
  - ref: richey-shutty-stover-alon-boppana
    loc: "1절 Introduction 의 Theorem 1.2, p.2; Theorem 1.3 뒤의 문단과 Theorem 1.5, p.4"
    checked: original
    note: "Theorem 1.2 는 k ≥ 3 이고 z < 2√(k−1) 이면 둘째로 큰 고윳값이 z 인 k-정칙 그래프가 유한 개라는 것이다. 바로 뒤의 문단이 둘째로 큰 고윳값이 z 이하인 그래프의 꼭짓점의 개수의 최댓값 v(k, z) 가 유한하다고 적으며, 이것이 (3)의 내용이다. Theorem 1.5 는 둘째로 큰 고윳값이 1 이하인 연결 3-정칙 그래프의 목록이고, 예시 '정육면체의 꼭짓점과 모서리'의 그래프와 반례 '먼 두 변이 없는 그래프'의 완전 이분 그래프, 꼭짓점 넷의 완전그래프가 그 목록에 있다. p.4 의 첫 문단은 완전그래프의 둘째로 큰 고윳값이 −1, K_{k,k} 의 것이 0 이라고 적으며, 이것이 그 반례의 두 값이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프는 [[graph|그래프]]의 것이고, 이어져 있다는 것과 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]], 거리 $\operatorname{dist}_G$, 지름 $\operatorname{diam}(G)$, $\lambda^\downarrow_2(G)$는 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]], $d$-정칙 그래프는 [[adjacency-matrix-and-walks|인접행렬과 걸음의 개수]], $\sigma(G)$는 [[expander-mixing-lemma|섞임 보조정리]]의 것이다.

$d \ge 2$가 정수이고 $G = (V, E)$가 $d$-정칙 그래프라 하자. $R$은 $0$ 이상인 정수이다. 다음이 성립한다.

1. (먼 두 변) $e, e' \in E$이고, $x \in e$와 $y \in e'$이 $G$에서 이어져 있으면 언제나 $\operatorname{dist}_G(x, y) \ge 2R + 2$라 하자($e$의 끝점과 $e'$의 끝점이 이어져 있지 않아도 된다). 그러면
   $$
   \begin{aligned}
   \lambda^\downarrow_2(G) \ge{} & 2\sqrt{d - 1} \\
   & - \frac{2\sqrt{d - 1} - 1}{R + 1}
   \end{aligned}
   $$
   이다.
2. (지름과 꼭짓점의 개수) $G$가 연결 그래프라 하자.
   - (i) $\operatorname{diam}(G) \ge 2R + 4$이면 (1)의 가정을 만족하는 $e$, $e'$이 있고, 따라서 (1)의 부등식이 성립한다.
   - (ii) $|V| > \sum_{i=0}^{2R+3} d^i$이면 $\operatorname{diam}(G) \ge 2R + 4$이다.
3. (**알론–보파나 정리**, Alon–Boppana theorem) 정수 $d \ge 2$와 실수 $\varepsilon > 0$마다 자연수 $N$이 있어, 꼭짓점이 $N$개 이상인 모든 $d$-정칙 그래프 $G$에서
   $$
   \lambda^\downarrow_2(G) > 2\sqrt{d - 1} - \varepsilon
   $$
   이다. $\sigma(G) \ge \lambda^\downarrow_2(G)$이므로 $\sigma(G)$도 같은 부등식을 만족한다.
:::

:::english
Graphs are as in the entry on graphs; being joined and connected graphs are as in the entry on connected graphs and components, the distance $\operatorname{dist}_G$, the diameter $\operatorname{diam}(G)$ and $\lambda^\downarrow_2(G)$ are as in the entry on closed walks, diameter and spectrum, $d$-regular graphs are as in the entry on the adjacency matrix and the number of walks, and $\sigma(G)$ is as in the entry on the expander mixing lemma.

Let $d \ge 2$ be an integer and let $G = (V, E)$ be a $d$-regular graph. Let $R \ge 0$ be an integer. The following hold.

1. (Two distant edges) Let $e, e' \in E$ be such that $\operatorname{dist}_G(x, y) \ge 2R + 2$ whenever $x \in e$ and $y \in e'$ are joined in $G$ (the endpoints of $e$ and those of $e'$ need not be joined). Then
   $$
   \begin{aligned}
   \lambda^\downarrow_2(G) \ge{} & 2\sqrt{d - 1} \\
   & - \frac{2\sqrt{d - 1} - 1}{R + 1}.
   \end{aligned}
   $$
2. (Diameter and number of vertices) Let $G$ be a connected graph.
   - (i) If $\operatorname{diam}(G) \ge 2R + 4$, then there are $e$, $e'$ satisfying the hypothesis of (1), and hence the inequality in (1) holds.
   - (ii) If $|V| > \sum_{i=0}^{2R+3} d^i$, then $\operatorname{diam}(G) \ge 2R + 4$.
3. (**Alon–Boppana theorem**) For every integer $d \ge 2$ and every real $\varepsilon > 0$ there is a natural number $N$ such that every $d$-regular graph $G$ with at least $N$ vertices satisfies
   $$
   \lambda^\downarrow_2(G) > 2\sqrt{d - 1} - \varepsilon.
   $$
   Since $\sigma(G) \ge \lambda^\downarrow_2(G)$, the same inequality holds for $\sigma(G)$.
:::

## 직관

$\frac{\sigma(G)}{d}$가 작을수록 변은 고르게 퍼지고 걷기는 빨리 섞입니다. 차수 $d$를 정해 두고 꼭짓점만 늘리면서 $\sigma(G)$를 얼마나 작게 유지할 수 있을까요? 이 정리의 답은 $2\sqrt{d - 1}$보다 일정한 만큼 작게는 안 된다는 것입니다.

둘째로 큰 고윳값이 크다는 것을 보이려면, 쿠란트–피셔 정리에 따라 $2$차원 부분공간 하나에서 이차식이 크면 됩니다. 꼭짓점이 많으면 서로 멀리 떨어진 두 변이 있습니다. 두 변의 둘레에서만 $0$이 아닌 함수를 하나씩 만들면 두 함수는 서로 간섭하지 않으므로, 하나의 이차식만 어림하면 됩니다.

변 $e$에서 멀어질 때 꼭짓점의 개수는 한 걸음마다 많아야 $d - 1$배가 됩니다. 함수값을 한 걸음마다 $\sqrt{d - 1}$로 나누면 값의 제곱의 합이 거리마다 늘어나지 않습니다. 이 함수의 값은 천천히 줄어들어서, 라플라스 이차식이 거리마다 $(\sqrt{d - 1} - 1)^2$배쯤밖에 되지 않습니다. 여기서 $d - (\sqrt{d - 1} - 1)^2 = 2\sqrt{d - 1}$이 나옵니다. 함수를 거리 $R$에서 갑자기 $0$으로 끊은 값이 오차이고, 거리마다의 몫이 늘어나지 않으므로 마지막 몫은 전체의 $\frac{1}{R + 1}$ 이하입니다.

## 증명

:::idea
$e$에서 거리가 $i$인 꼭짓점에서 값이 $(d - 1)^{-i/2}$이고 거리가 $R$보다 크면 $0$인 함수 $f$를 쓴다. $e'$에서도 같은 함수 $f'$을 만들고, 두 함수가 만드는 부분공간에 쿠란트–피셔 정리의 (2)를 쓴다.
:::

:::hint
$e$에서 거리가 $i$인 꼭짓점의 이웃 가운데 거리가 $i + 1$인 것은 많아야 몇 개입니까? $i = 0$일 때도 따져 보십시오.
:::

:::hint
$e$에서 거리가 $R$ 이하인 꼭짓점과 $e'$에서 거리가 $R$ 이하인 꼭짓점이 인접하거나 같으면, 두 변의 끝점 사이의 거리는 얼마 이하가 됩니까?
:::

:::proof
$q = d - 1 \ge 1$, $w = \sqrt{q} \ge 1$이라 하고 $\mathrm{M} = \mathrm{M}_{a^G}$, $\mathrm{L} = \mathrm{L}_{a^G}$라 하자.

**(1).** **변 하나의 둘레.** $e = \{u, v\} \in E$라 하자. $u$와 이어져 있는 꼭짓점 $z$는 $v$와도 이어져 있다. 그런 $z$에서 $\operatorname{dist}_G(z, u)$와 $\operatorname{dist}_G(z, v)$ 가운데 크지 않은 것을 $D(z)$라 하고, $D(z) = i$인 $z$ 전체의 집합을 $V_i$, $s_i = |V_i|$라 하자. $V_0 = e$이고 $s_0 = 2$이다. 닫힌 걸음, 지름과 스펙트럼의 (1)의 (ii)에 의해, $V_i$의 꼭짓점의 이웃은 $V_{i-1}$, $V_i$, $V_{i+1}$ 가운데 하나에 있다($i = 0$이면 $V_0$이나 $V_1$).

$z \in V_i$이면 $V_{i+1}$에 있지 않은 $z$의 이웃이 하나 이상 있다. $i = 0$이면 $e$의 다른 끝점이 그렇다. $i \ge 1$이면 같은 항목의 (1)의 (iii)에 의해 $e$의 한 끝점까지의 거리가 $i - 1$인 이웃이 있고 이것은 $V_{i-1}$에 있다. 따라서 $z$의 이웃 가운데 $V_{i+1}$에 있는 것은 $q$개 이하이고, $V_i$와 $V_{i+1}$ 사이의 변의 개수를 $m_i$라 하면 $m_i \le q s_i$이다. 또 방금 본 것에 의해 $V_{i+1}$의 꼭짓점마다 $V_i$에 있는 이웃이 있으므로 $s_{i+1} \le m_i \le q s_i$이다. 그러므로 $s_{i+1} q^{-(i+1)} \le s_i q^{-i}$이고, 수 $s_i q^{-i}$은 $i$가 커질 때 늘어나지 않는다.

**함수와 이차식.** $0 \le i \le R$이고 $z \in V_i$이면 $f(z) = w^{-i}$, 다른 $z$에서는 $f(z) = 0$이라 하자. $F = \lVert f \rVert^2 = \sum_{i=0}^{R} s_i q^{-i}$이고 $F \ge s_0 > 0$이다. [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]의 (4)의 (i)에 의해 $\langle \mathrm{L} f, f \rangle$는 변마다 양 끝의 값의 차의 제곱을 더한 것이다. $0$이 아닌 항을 주는 변은 $0 \le i \le R$인 어떤 $i$에서 $V_i$와 $V_{i+1}$ 사이의 변뿐이다. $i < R$이면 그 항은 $(w^{-i} - w^{-i-1})^2 = q^{-i-1}(w - 1)^2$이고, $i = R$이면 $q^{-R}$이다. $m_i \le q s_i$이고 $q = (w - 1)^2 + (2w - 1)$이므로
$$
\begin{aligned}
&\langle \mathrm{L} f, f \rangle \\
&\le \sum_{i=0}^{R-1} s_i q^{-i} (w - 1)^2 + s_R q^{-R} q \\
&= (w - 1)^2 F + (2w - 1) s_R q^{-R}
\end{aligned}
$$
이다($R = 0$이면 첫 합은 빈 합이다). $s_R q^{-R}$은 $F$의 $R + 1$개의 항 가운데 가장 작으므로 $\frac{F}{R + 1}$ 이하이고, $2w - 1 > 0$이다. $\mathrm{M} f = d f - \mathrm{L} f$이고 $d - (w - 1)^2 = q + 1 - (q - 2w + 1) = 2w$이므로
$$
\begin{aligned}
&\langle \mathrm{M} f, f \rangle \ge C \lVert f \rVert^2, \\
&C = 2w - \frac{2w - 1}{R + 1}
\end{aligned}
$$
이다.

**두 함수.** $e'$에서 같은 방법으로 만든 함수를 $f'$이라 하자. $f(x) \ne 0$, $f'(y) \ne 0$이면 $x$에서 $e$의 어떤 끝점까지의 거리와 $y$에서 $e'$의 어떤 끝점까지의 거리가 모두 $R$ 이하이다. 이때 $x = y$이거나 $\{x, y\} \in E$이면 그 두 끝점을 잇는 길이 $2R + 1$ 이하인 걸음이 있어 가정과 어긋난다. 따라서 $\langle f, f' \rangle = 0$이고 $\langle \mathrm{M} f, f' \rangle = \sum_{x \in V} \sum_{y \in V} a^G(x, y) f(x) f'(y) = 0$이다. $f$와 $f'$은 서로 직교하는 영벡터가 아닌 벡터이므로 $U = \operatorname{span}(f, f')$은 $2$차원이고, 실수 $\alpha$, $\beta$에 대하여
$$
\begin{aligned}
&\langle \mathrm{M}(\alpha f + \beta f'), \alpha f + \beta f' \rangle \\
&= \alpha^2 \langle \mathrm{M} f, f \rangle + \beta^2 \langle \mathrm{M} f', f' \rangle \\
&\ge C \bigl(\alpha^2 \lVert f \rVert^2 + \beta^2 \lVert f' \rVert^2\bigr) \\
&= C \lVert \alpha f + \beta f' \rVert^2
\end{aligned}
$$
이다. [[courant-fischer-theorem|쿠란트–피셔 정리]]의 (2)를 $k = 2$에 쓰면 $\lambda^\downarrow_2(G) \ge C$이다.

**(2).** (i) $m = \operatorname{diam}(G) \ge 2R + 4$라 하고, $\operatorname{dist}_G(x, y) = m$인 $x$, $y$와 $x$에서 $y$로 가는 길이 $m$인 걸음 $p$를 잡는다. $e = \{p(0), p(1)\}$, $e' = \{p(m - 1), p(m)\}$이라 하면, 닫힌 걸음, 지름과 스펙트럼의 (1)의 (iii)에 의해 $e$의 끝점과 $e'$의 끝점 사이의 거리는 모두 $m - 2 \ge 2R + 2$ 이상이다.

(ii) $x \in V$를 하나 잡는다. $\mathrm{M} e_V = d\, e_V$이므로 [[adjacency-matrix-and-walks|인접행렬과 걸음의 개수]]의 (1)에 의해 $x$에서 시작하는 길이 $i$인 걸음은 $d^i$개이고, 그 끝점은 $d^i$개 이하이다. $\operatorname{diam}(G) \le 2R + 3$이면 모든 꼭짓점이 길이 $0, 1, \dots, 2R + 3$ 가운데 하나인 걸음의 끝점이므로 $|V| \le \sum_{i=0}^{2R+3} d^i$이다.

**(3).** [[archimedean-property|아르키메데스 성질]]에 의해 $\frac{2w - 1}{R + 1} < \varepsilon$인 $0$ 이상의 정수 $R$이 있다. $N = 1 + \sum_{i=0}^{2R+3} d^i$이라 하고 $G$를 꼭짓점이 $N$개 이상인 $d$-정칙 그래프라 하자. $G$가 연결 그래프이면 (2)에 의해 $\lambda^\downarrow_2(G) \ge 2w - \frac{2w - 1}{R + 1} > 2w - \varepsilon$이다. 연결 그래프가 아니면 [[convergence-rate-of-walks-from-eigenvalues|고윳값과 무작위 걷기의 빠르기]]의 (4)의 (i)에 의해 $\lambda^\downarrow_2(G) = d = (w - 1)^2 + 2w \ge 2w$이다.
:::

## 예시와 반례

:::example[꼭짓점 여섯을 한 바퀴 이은 그래프]
$V = \{1, \dots, 6\}$이고 $i$와 $i + 1$, 그리고 $6$과 $1$을 이은 그래프는 $2$-정칙입니다. $e = \{1, 2\}$와 $e' = \{4, 5\}$의 끝점 사이의 거리는 $2$나 $3$이므로 $R = 0$에서 (1)을 쓸 수 있고, $\lambda^\downarrow_2 \ge 2 - 1 = 1$입니다. 이 값은 정확합니다. $(1, 1, 0, -1, -1, 0)$과 $(0, 1, 1, 0, -1, -1)$은 고윳값 $1$의 고유벡터이고, 여기에 $1$과 $-1$을 번갈아 곱하면 고윳값 $-1$의 고유벡터 둘이 됩니다. 상수함수와 번갈아 $1$, $-1$인 함수의 고윳값은 $2$와 $-2$입니다. 여섯 고윳값이 $2, 1, 1, -1, -1, -2$이므로 $\lambda^\downarrow_2 = 1$입니다.
:::

:::example[정육면체의 꼭짓점과 모서리]
$0$과 $1$의 길이 $3$인 열 여덟 개를 꼭짓점으로 하고 한 자리만 다른 둘을 이은 그래프는 $3$-정칙입니다. $e = \{000, 001\}$과 $e' = \{110, 111\}$의 끝점은 앞의 두 자리가 모두 다르므로 거리가 $2$ 이상입니다. $R = 0$에서 (1)은 $\lambda^\downarrow_2 \ge 2\sqrt{2} - (2\sqrt{2} - 1) = 1$입니다. $R = 0$이면 $d$가 무엇이든 (1)의 오른쪽은 $1$입니다.
:::

:::example[꼭짓점이 많은 $3$-정칙 그래프]
$d = 3$이고 $R = 1$이면 $\sum_{i=0}^{5} 3^i = 364$입니다. 따라서 꼭짓점이 $364$개보다 많은 연결 $3$-정칙 그래프는 모두
$$
\begin{aligned}
\lambda^\downarrow_2(G) &\ge 2\sqrt{2} - \frac{2\sqrt{2} - 1}{2} \\
&= \sqrt{2} + \frac{1}{2} > 1.91
\end{aligned}
$$
을 만족합니다. $R$을 키우면 오른쪽이 $2\sqrt{2} = 2.828\ldots$에 가까워지지만, 필요한 꼭짓점의 개수는 $R$이 $1$ 늘 때마다 $9$배쯤이 됩니다.
:::

:::counterexample[먼 두 변이 없는 그래프]
꼭짓점이 $d + 1$개인 완전그래프는 $d$-정칙이고, 평균이 $0$인 함수에서 $\mathrm{M} f = -f$이므로 $\lambda^\downarrow_2 = -1$입니다. [[bipartite-graph|완전 이분 그래프]] $K_{d,d}$는 $d$-정칙이고, 두 쪽에서 각각 합이 $0$인 함수를 $\mathrm{M}$이 $0$으로 보냅니다. 나머지 고윳값은 $d$와 $-d$이므로 $\lambda^\downarrow_2 = 0$입니다. 두 그래프에서는 어느 두 변의 끝점을 하나씩 골라도 거리가 $1$ 이하인 쌍이 있어 (1)의 가정이 $R = 0$에서도 성립하지 않고, (1)의 결론 $\lambda^\downarrow_2 \ge 1$도 성립하지 않습니다.
:::

## 역사와 맥락

Nica 의 강의록은 둘째 고윳값에 관한 이 결과가 Alon 의 1986년 논문에 Alon 과 Boppana 의 결과로 적혀 있고, 처음 발표된 증명은 어림의 양을 밝힌 꼴로 Nilli 의 1991년 논문에 실렸다고 적습니다. 같은 강의록은 $\pm d$가 아닌 고윳값이 모두 $-2\sqrt{d - 1}$ 이상 $2\sqrt{d - 1}$ 이하인 $d$-정칙 그래프들을 처음 만든 사람으로 Lubotzky, Phillips, Sarnak 과 Margulis 를 들고, 이런 그래프들에 라마누잔의 이름이 붙어 있다고 적습니다. 이 강의에서는 그 구성을 다루지 않습니다.

## 확인 질문

:::check[증명에서 $d \ge 2$는 어디에 쓰이는가? $d = 1$이면 $\lambda^\downarrow_2(G)$는 얼마인가?]
$q = d - 1 \ge 1$이어야 $w^{-i}$으로 함수를 정할 수 있고 $2w - 1 > 0$입니다. $d = 1$이면 꼭짓점마다 이웃이 하나라 $\mathrm{M}$을 두 번 작용하면 제자리로 돌아옵니다. 그래서 고윳값은 $1$이나 $-1$이고 합이 $0$이므로 절반씩 있습니다. 꼭짓점이 $2$개이면 $\lambda^\downarrow_2 = -1$, $4$개 이상이면 $\lambda^\downarrow_2 = 1$입니다. $2\sqrt{d - 1} = 0$이니 (3)의 부등식은 $N = 4$로 성립합니다.
:::

:::check[$f$ 하나만으로는 $\lambda^\downarrow_2(G)$에 관하여 왜 아무것도 말할 수 없는가?]
영벡터가 아닌 함수 하나에서 $\langle \mathrm{M} f, f \rangle \ge C \lVert f \rVert^2$이면 $1$차원 부분공간에서의 어림이므로 $\lambda^\downarrow_1(G) \ge C$만 나옵니다. $\lambda^\downarrow_1(G) = d$이므로 새로운 것이 없습니다. 둘째 고윳값에는 $2$차원 부분공간이 필요하고, 서로 간섭하지 않는 두 함수를 얻으려고 먼 두 변을 가정합니다.
:::
