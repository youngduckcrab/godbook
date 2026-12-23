---
title: 호프만의 안정집합 한계
title_en: Hoffman's Ratio Bound
aliases: [호프만 한계, 안정집합의 비율 한계, Hoffman bound, ratio bound, Delsarte–Hoffman bound]
kind: theorem
field: combinatorics
msc: ["05C50", "05C69"]
level: undergrad
summary: 줄의 합이 모두 같은 대칭 무게에서, 서로 사이의 무게가 모두 0 인 점들의 개수를 가장 작은 고윳값으로 어림한다. 정칙 그래프의 안정집합의 크기에 관한 호프만의 한계가 그 특수한 경우이다. 등호가 성립하는 조건과, 안정집합이 꼭짓점의 절반을 차지하는 정칙 그래프가 이분 그래프라는 것을 증명한다.
requires: [set-operations, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, square-root-exists, sum-over-a-finite-set, double-counting, inner-product-space, norm-in-inner-product-space, eigenvalue-and-eigenvector, graph, degree-and-handshake-lemma, graph-homogeneous-set, bipartite-graph, symmetric-weight-operators, adjacency-matrix-and-walks, ordered-eigenvalues, spectrum-closed-walks-and-diameter, weighted-network]
proof: full
sources:
  - ref: haemers-hoffman-ratio-bound
    loc: "2절 The bound, Theorem 1 과 그 증명, p.2; 3절 History, pp.2–3; 4절 Interlacing eigenvalues, Theorem 2 아래의 문단들, p.4"
    checked: original
    note: "Theorem 1 이 이 항목의 (3)의 (ii)이다. 출처의 증명은 인접행렬에서 모든 성분이 1 인 행렬의 상수배와 단위행렬의 상수배를 빼서 양의 준정부호인 행렬을 만들고, 안정집합에 해당하는 부분행렬의 모든 성분을 더한다. 이 항목은 같은 셈을 지시함수를 상수함수와 그에 수직인 함수로 나누어 적는다. 무게를 준 인접행렬에서도 모든 행의 합이 k 이면 한계가 성립한다는 것은 p.3 에 있고, 이 항목의 (1)에 해당한다. 등호이면 안정집합 밖의 꼭짓점이 저마다 안정집합에 −λ_n 개의 이웃을 갖는다는 것은 p.4 에 있다. p.4 의 식 (3)은 정칙이 아닌 그래프에서 가장 작은 차수를 써서 고친 한계이고, 반례 '정칙이 아닌 그래프에 같은 식을 쓰면'이 다루는 물음과 닿는다."
  - ref: nica-spectral-graph-theory
    loc: "12절 가운데 Chromatic number and independence number, Theorem 12.4 와 그 증명, p.82, Corollary 12.5 와 Example 12.6, 12절의 Notes, p.83; 2절 가운데 같은 이름의 소절의 표, p.9"
    checked: original
    note: "Theorem 12.4 는 정칙이 아닌 그래프에서도 라플라스 행렬의 가장 큰 고윳값과 가장 작은 차수로 한계를 적고, Corollary 12.5 의 앞의 식이 정칙인 경우로 이 항목의 (3)의 (ii)와 같다. 출처의 증명은 안정집합 위와 밖에서 값이 하나씩인 함수의 레일리 몫을 쓴다. 그 함수는 이 항목의 증명의 g 의 상수배이다. Example 12.6 의 q = 5 인 경우가 예시 '꼭짓점 다섯의 사이클'의 한계이다. Notes 는 Theorem 12.4 도 호프만의 것이고 논문으로 나오지 않았다고 적는다. p.9 의 표에 완전그래프와 페테르센 그래프의 안정집합의 크기 1 과 4 가 있다."
  - ref: sason-strongly-regular-friendship
    loc: "2절 Preliminaries, 식 (6), p.5, Corollary 2.2 의 식 (13), Example 2.1 의 (1), p.7"
    checked: original
    note: "식 (6)은 같은 오른쪽 식이 로바스의 세타 수의 상한이기도 하다는 것이다. 이 항목은 안정집합의 크기만 어림한다. Example 2.1 의 (1)은 페테르센 그래프에서 한계가 4 로 등호라는 것이고, 예시 '등호가 되는 페테르센 그래프'와 같은 사실이다. 식 (13)은 강한 정칙 그래프에서 매개변수로 적은 안정집합의 상한이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대칭 무게 $a$와 $a_x$, 두 사상 $\mathrm{M}_a$, $\mathrm{L}_a$, 지시함수 $e_S$, 그래프의 무게 $a^G$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], $\lambda^\downarrow_k(\mathrm{M}_a)$는 [[ordered-eigenvalues|크기순 고윳값]], $\lambda^\downarrow_k(G)$는 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]의 것이다. 그래프와 이웃 집합 $\Gamma_G(x)$는 [[graph|그래프]], 차수는 [[degree-and-handshake-lemma|차수와 악수 보조정리]], 안정집합과 $\alpha(G)$는 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]], 이분할과 이분 그래프는 [[bipartite-graph|이분 그래프]]의 것이다. $d$-정칙 그래프는 [[adjacency-matrix-and-walks|인접행렬과 걸음의 개수]]의 것이다.

(1)과 (2)에서 $V$는 공집합이 아닌 유한집합이고 $n = |V|$이며, $a$는 $V$ 위의 대칭 무게이고 $d$는 모든 $x \in V$에서 $a_x = d$인 실수이다. $\tau = \lambda^\downarrow_n(\mathrm{M}_a)$는 $\mathrm{M}_a$의 가장 작은 고윳값이다. $S$는 $V$의 공집합이 아닌 부분집합이고 모든 $x, y \in S$에서 $a(x, y) = 0$이다($x = y$일 때도 그렇다).

1. (무게에 대한 꼴) $\tau \le d$이고 $(d - \tau)|S| \le -\tau n$이다. 따라서 $\tau < d$이면
   $$
   |S| \le \frac{-\tau}{d - \tau}\, n
   $$
   이다. 모든 $x \in V$에서 $c_x = d$인 유한한 [[weighted-network|회로망]] $(V, c)$에서는 $a = c$로 두고 쓴다.
2. (등호) $(d - \tau)|S| = -\tau n$인 것은 정확히 모든 $y \in V - S$에서 $\sum_{x \in S} a(y, x) = -\tau$일 때이다.
3. (**호프만의 한계**, Hoffman's ratio bound) $d \ge 1$이 정수이고 $G = (V, E)$가 $d$-정칙 그래프이며 $n = |V|$, $\tau = \lambda^\downarrow_n(G)$라 하자.
   - (i) $-d \le \tau < 0$이다.
   - (ii) 다음이 성립한다.
     $$
     \alpha(G) \le \frac{-\tau}{d - \tau}\, n = \frac{n}{1 - d/\tau}
     $$
   - (iii) $G$의 안정집합 $S$가 $|S| = \frac{-\tau}{d - \tau}\, n$을 만족하는 것은 정확히 $S \ne \emptyset$이고 모든 $y \in V - S$에서 $|\Gamma_G(y) \cap S| = -\tau$일 때이다. 따라서 (ii)에서 등호이면 $\tau$는 정수이다.
4. (절반인 경우) $G$가 (3)과 같으면 $\alpha(G) \le n/2$이다. $\alpha(G) = n/2$인 것은 정확히 $G$가 이분 그래프일 때이고, 이때 $\tau = -d$이다.
:::

:::english
The symmetric weight $a$, the numbers $a_x$, the operators $\mathrm{M}_a$ and $\mathrm{L}_a$, the indicator function $e_S$ and the weight $a^G$ of a graph are those of "Two Operators Defined by a Symmetric Weight"; $\lambda^\downarrow_k(\mathrm{M}_a)$ is that of "Ordered Eigenvalues", and $\lambda^\downarrow_k(G)$ that of "Closed Walks, Diameter, and the Spectrum". Graphs, neighbourhoods $\Gamma_G(x)$, degrees, stable sets and $\alpha(G)$, bipartitions and bipartite graphs are as defined in the corresponding entries. A $d$-regular graph is that of "Adjacency Matrix and the Number of Walks".

In (1) and (2), $V$ is a nonempty finite set, $n = |V|$, $a$ is a symmetric weight on $V$, and $d$ is a real number with $a_x = d$ for all $x \in V$. Let $\tau = \lambda^\downarrow_n(\mathrm{M}_a)$ be the smallest eigenvalue of $\mathrm{M}_a$. Let $S$ be a nonempty subset of $V$ with $a(x, y) = 0$ for all $x, y \in S$ (including $x = y$).

1. (Weighted form) $\tau \le d$ and $(d - \tau)|S| \le -\tau n$. Hence if $\tau < d$, then $|S| \le \frac{-\tau}{d - \tau}\, n$. For a finite network $(V, c)$ with $c_x = d$ for all $x \in V$, use this with $a = c$.
2. (Equality) $(d - \tau)|S| = -\tau n$ if and only if $\sum_{x \in S} a(y, x) = -\tau$ for all $y \in V - S$.
3. (Hoffman's ratio bound) Let $d \ge 1$ be an integer, let $G = (V, E)$ be a $d$-regular graph, and let $n = |V|$ and $\tau = \lambda^\downarrow_n(G)$.
   - (i) $-d \le \tau < 0$.
   - (ii) $\alpha(G) \le \frac{-\tau}{d - \tau}\, n = \frac{n}{1 - d/\tau}$.
   - (iii) A stable set $S$ of $G$ satisfies $|S| = \frac{-\tau}{d - \tau}\, n$ if and only if $S \ne \emptyset$ and $|\Gamma_G(y) \cap S| = -\tau$ for all $y \in V - S$. Hence equality in (ii) forces $\tau$ to be an integer.
4. (The case of one half) If $G$ is as in (3), then $\alpha(G) \le n/2$. Equality $\alpha(G) = n/2$ holds if and only if $G$ is bipartite, and in that case $\tau = -d$.
:::

## 직관

안정집합 $S$의 지시함수 $e_S$를 인접 사상의 이차식에 넣으면 $\langle \mathrm{M} e_S, e_S \rangle$는 $S$ 안의 변을 두 번씩 센 수이므로 $0$입니다. 한편 $e_S$는 두 조각의 합입니다. 하나는 모든 꼭짓점에서 평균값 $|S|/n$을 갖는 상수함수이고, 다른 하나는 거기에 수직인 나머지 $g$입니다. 정칙 그래프에서는 상수함수가 고윳값 $d$에 속하는 고유벡터이므로 앞 조각은 이차식에 양수를 보탭니다. 합이 $0$이 되려면 $g$가 그만큼 음수를 보태야 합니다. 그런데 $g$가 보탤 수 있는 음수는 $\tau \lVert g \rVert^2$보다 아래로 내려가지 않습니다. $S$가 커질수록 앞 조각의 몫이 빨리 커지므로 $S$의 크기에 한계가 생깁니다.

정칙이라는 가정은 상수함수가 고유벡터라는 곳에 쓰입니다. 그래서 이차식의 두 조각 사이에 섞인 항이 없습니다. 무게가 $0$ 이상이라는 것은 (1)과 (2)에 쓰이지 않습니다.

등호는 $g$가 가장 작은 고윳값의 고유벡터일 때, 곧 $\mathrm{M}$이 $e_S$를 $-\tau$ 곱하기 $S$ 밖의 지시함수로 보낼 때입니다. $\mathrm{M} e_S$의 $y$에서의 값은 $y$가 $S$에 갖는 이웃의 수이니, 등호인지는 고윳값 하나와 이웃의 수를 세는 것으로 판정됩니다.

(4)는 $\tau$가 가장 작은 값 $-d$까지 내려가도 한계가 절반이라는 것입니다. 변이 있는 정칙 그래프에서는 어떤 안정집합도 꼭짓점의 절반을 넘지 못합니다.

## 증명

:::idea
$e_S$를 $e_V$의 상수배와 $e_V$에 수직인 함수의 합으로 나누고 $\langle \mathrm{M}_a e_S, e_S \rangle = 0$에 넣는다. 등호는 크기순 고윳값의 (3)의 등호 조건으로 읽는다. (4)는 $x/(d + x)$가 $0 < x \le d$에서 $1/2$ 이하라는 것과 (3)의 (iii)이다.
:::

:::hint
$g = e_S - \frac{|S|}{n} e_V$라 하고 $\langle g, e_V \rangle$와 $\lVert g \rVert^2$을 구해 보십시오.
:::

:::hint
등호이면 $\mathrm{M}_a g = \tau g$입니다. 여기서 $\mathrm{M}_a e_S$를 $e_V$와 $e_S$로 적어 보십시오. 거꾸로일 때는 $\langle \mathrm{M}_a e_S, e_V \rangle$를 두 가지로 셈합니다.
:::

:::proof
$\mathrm{M} = \mathrm{M}_a$로 줄여 쓰고, $s = |S| \ge 1$이라 하자. [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]의 (2)의 (ii)에 의해 $\mathrm{M} e_V = d\, e_V$이다.

**(1).** $e_V \ne 0$이므로 $d$는 $\mathrm{M}$의 고윳값이고, 크기순 고윳값의 (3)에 의해 $\tau \le d$이다. $g = e_S - \frac{s}{n} e_V$라 하자. 같은 항목의 (1)의 (i)에 의해 $\langle e_S, e_V \rangle = \langle e_S, e_S \rangle = s$이고 $\langle e_V, e_V \rangle = n$이므로
$$
\begin{aligned}
\langle g, e_V \rangle &= s - \frac{s}{n}\, n = 0, \\
\lVert g \rVert^2 &= \langle g, e_S \rangle = s - \frac{s^2}{n}
\end{aligned}
$$
이다. $\mathrm{M}$은 자기수반이므로 $\langle \mathrm{M} g, e_V \rangle = \langle g, d\, e_V \rangle = 0$이고 $\langle \mathrm{M} e_V, g \rangle = d \langle e_V, g \rangle = 0$이다. 따라서
$$
\begin{aligned}
\langle \mathrm{M} e_S, e_S \rangle &= \frac{s^2}{n^2} \langle \mathrm{M} e_V, e_V \rangle + \langle \mathrm{M} g, g \rangle \\
&= \frac{d s^2}{n} + \langle \mathrm{M} g, g \rangle
\end{aligned}
$$
이다. 왼쪽은 대칭 무게가 정하는 두 사상의 (3)의 (i)에 의해 $a(S, S)$이고, $S$에 대한 가정에 의해 $0$이다. 크기순 고윳값의 (3)에 의해 $\langle \mathrm{M} g, g \rangle \ge \tau \lVert g \rVert^2$이므로
$$
0 \ge \frac{d s^2}{n} + \tau \Bigl(s - \frac{s^2}{n}\Bigr)
$$
이다. 양변에 $n/s > 0$을 곱하면 $0 \ge ds + \tau(n - s)$, 곧 $(d - \tau)s \le -\tau n$이다. $\tau < d$이면 $d - \tau > 0$으로 나눈다. 회로망의 전도도가 대칭 무게라는 것은 대칭 무게가 정하는 두 사상의 (4)의 (iii)이다.

**(2).** $y \in V$이면 $\mathrm{M} e_S(y) = \sum_{x \in S} a(y, x)$이고, $y \in S$이면 이 값은 $0$이다.

$(d - \tau)s = -\tau n$이라 하자. (1)의 부등식들이 모두 등호이므로 $\langle \mathrm{M} g, g \rangle = \tau \lVert g \rVert^2$이고, 크기순 고윳값의 (3)의 등호 조건에 의해 $\mathrm{M} g = \tau g$이다. 그러므로
$$
\begin{aligned}
\mathrm{M} e_S &= \frac{s}{n}\, d\, e_V + \tau \Bigl(e_S - \frac{s}{n} e_V\Bigr) \\
&= \frac{(d - \tau)s}{n}\, e_V + \tau e_S \\
&= -\tau(e_V - e_S)
\end{aligned}
$$
이고, $y \in V - S$에서의 값은 $-\tau$이다.

거꾸로 모든 $y \in V - S$에서 $\mathrm{M} e_S(y) = -\tau$라 하자. $\langle \mathrm{M} e_S, e_V \rangle$는 $\mathrm{M} e_S$의 값을 모두 더한 것이므로 $-\tau(n - s)$이다. 자기수반이므로 이것은 $\langle e_S, d\, e_V \rangle = ds$와 같다. 따라서 $ds = -\tau(n - s)$, 곧 $(d - \tau)s = -\tau n$이다.

**(3).** $a = a^G$라 하자. 대칭 무게가 정하는 두 사상의 (4)의 (i)에 의해 $a_x = \deg_G(x) = d$이다. (i) $d \ge 1$은 $\mathrm{M}$의 고윳값이므로 $\lambda^\downarrow_1(G) \ge d > 0$이다. 닫힌 걸음, 지름과 스펙트럼의 (2)의 (i)에 의해 $\sum_{k=1}^{n} \lambda^\downarrow_k(G) = 0$이므로 $0$보다 작은 고윳값이 있고 $\tau < 0$이다. 또 $f \in \mathbb{R}^V$이면
$$
\begin{aligned}
&\frac{1}{2} \sum_{x \in V} \sum_{y \in V} a(x, y) \bigl(f(x) + f(y)\bigr)^2 \\
&= \frac{1}{2} \sum_{x \in V} a_x f(x)^2 + \frac{1}{2} \sum_{y \in V} a_y f(y)^2 \\
&\qquad + \langle \mathrm{M} f, f \rangle \\
&= d \lVert f \rVert^2 + \langle \mathrm{M} f, f \rangle
\end{aligned}
$$
이고 첫 줄은 $0$ 이상이다. $f$를 $\mathrm{M} f = \tau f$인 고유벡터로 잡으면 $(d + \tau) \lVert f \rVert^2 \ge 0$이므로 $\tau \ge -d$이다.

(ii) $S$를 원소가 $\alpha(G)$개인 안정집합이라 하자. $\alpha(G) \ge 1$이므로([[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 (1)의 (ii)) $S \ne \emptyset$이고, $a^G(x, x) = 0$이므로 모든 $x, y \in S$에서 $a^G(x, y) = 0$이다. (1)을 쓰면 된다. 둘째 등호는 분자와 분모를 $-\tau > 0$으로 나눈 것이다.

(iii) $\frac{-\tau}{d - \tau}\, n > 0$이므로 등호를 만족하는 $S$는 공집합이 아니다. $S \ne \emptyset$이면 $\sum_{x \in S} a^G(y, x) = |\Gamma_G(y) \cap S|$이므로 (2)가 주장이다. (ii)에서 등호이면 원소가 $\alpha(G)$개인 안정집합 $S$에 이것을 쓴다. $\alpha(G) = n$이면 $E = \emptyset$이어서([[graph-homogeneous-set|같은 항목]]의 (1)의 (iv)) $d \ge 1$에 어긋나므로 $V - S \ne \emptyset$이고, $-\tau$는 어떤 유한집합의 원소의 개수이다.

**(4).** (3)의 (i)에 의해 $-2\tau \le d - \tau$이므로 $\frac{-\tau}{d - \tau} \le \frac{1}{2}$이고, (3)의 (ii)에 의해 $\alpha(G) \le n/2$이다.

$\alpha(G) = n/2$라 하고 $S$를 원소가 $n/2$개인 안정집합이라 하자. $\frac{n}{2} \le \frac{-\tau}{d - \tau}\, n \le \frac{n}{2}$이므로 두 등호가 모두 성립하고, 뒤의 등호에서 $-2\tau = d - \tau$, 곧 $\tau = -d$이다. (3)의 (iii)에 의해 모든 $y \in V - S$에서 $|\Gamma_G(y) \cap S| = d = |\Gamma_G(y)|$이므로 $\Gamma_G(y) \subseteq S$이다. 그러므로 $V - S$에도 $S$에도 두 끝점을 모두 두는 변이 없고, 이분 그래프의 (1)에 의해 $(S, V - S)$는 $G$의 이분할이다.

거꾸로 $(A, B)$가 $G$의 이분할이라 하자. $x \in e$인 $x \in A$와 $e \in E$의 순서쌍을 세면, $x$마다 $d$개이고 $e$마다 하나이므로 [[double-counting|두 가지로 세기]]의 (5)에 의해 $d|A| = |E|$이다. 마찬가지로 $d|B| = |E|$이므로 $|A| = |B| = n/2$이다. $A$는 안정집합이므로 $\alpha(G) \ge n/2$이고, 앞의 부등식과 함께 $\alpha(G) = n/2$이다.
:::

## 예시와 반례

:::example[꼭짓점 다섯의 사이클]
$V = \{0, 1, 2, 3, 4\}$이고 변이 $\{0, 1\}$, $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 0\}$인 그래프는 $2$-정칙입니다. 인접한 두 꼭짓점에는 공통 이웃이 없고, 인접하지 않은 서로 다른 두 꼭짓점에는 하나 있습니다. 그래서 $e_V$에 수직인 $f$에서는 $\mathrm{M}^2 f + \mathrm{M} f - f = 0$이고, $2$ 말고 나올 수 있는 고윳값은 $t^2 + t - 1 = 0$의 두 근 $\frac{-1 + \sqrt{5}}{2}$, $\frac{-1 - \sqrt{5}}{2}$입니다. 고윳값의 합이 $0$이라 둘 다 나와야 하므로 $\tau = -\frac{1 + \sqrt{5}}{2}$입니다. 한계는
$$
\begin{aligned}
\frac{-\tau}{2 - \tau} \cdot 5 &= \frac{5(1 + \sqrt{5})}{5 + \sqrt{5}} \\
&= \sqrt{5}
\end{aligned}
$$
이고 $2 < \sqrt{5} < 3$이므로 $\alpha(G) \le 2$입니다. $\{0, 2\}$가 안정집합이어서 $\alpha(G) = 2$입니다. $\tau$가 정수가 아니므로 (3)의 (iii)대로 등호는 될 수 없습니다.
:::

:::example[등호가 되는 페테르센 그래프]
$\{1, 2, 3, 4, 5\}$의 원소가 둘인 부분집합 열 개를 꼭짓점으로 하고 서로소인 둘을 변으로 이은 그래프는 $3$-정칙입니다. 인접한 두 꼭짓점에는 공통 이웃이 없고, 원소 하나를 나누어 갖는 두 꼭짓점에는 공통 이웃이 하나 있습니다. $e_V$에 수직인 $f$에서 $\mathrm{M}^2 f + \mathrm{M} f - 2f = 0$이므로 $3$ 말고 나올 수 있는 고윳값은 $1$과 $-2$이고, 고윳값의 합이 $0$이라 음수인 $-2$가 나와야 합니다. 한계는 $\frac{2}{3 + 2} \cdot 10 = 4$입니다. $1$을 품는 네 꼭짓점은 둘씩 만나므로 안정집합이고 등호입니다. $1$을 품지 않는 꼭짓점, 이를테면 $\{2, 3\}$의 이웃 가운데 $1$을 품는 것은 $\{1, 4\}$와 $\{1, 5\}$로 꼭 $-\tau = 2$개입니다.
:::

:::example[완전그래프]
꼭짓점이 $n \ge 2$개인 완전그래프는 $(n - 1)$-정칙이고 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]의 (5)에 의해 $\tau = -1$입니다. 한계는 $\frac{1}{n} \cdot n = 1$로 등호이고, 꼭짓점 하나로 된 안정집합 밖의 꼭짓점은 저마다 그 하나와 이웃합니다.
:::

:::counterexample[정칙이 아닌 그래프에 같은 식을 쓰면]
꼭짓점 $1$, $2$, $3$과 변 $\{1, 2\}$, $\{2, 3\}$으로 된 그래프의 고윳값은 $\sqrt{2}, 0, -\sqrt{2}$이고 $\{1, 3\}$이 안정집합이므로 $\alpha(G) = 2$입니다. $d$의 자리에 가장 큰 차수 $2$를 넣으면 $\frac{3\sqrt{2}}{2 + \sqrt{2}} = 3(\sqrt{2} - 1) < 2$이고, 가장 큰 고윳값 $\sqrt{2}$를 넣어도 $\frac{3}{2} < 2$입니다. 두 식 모두 $\alpha(G)$보다 작아서 한계가 되지 못합니다. 상수함수가 고유벡터가 아니라 증명의 섞인 항이 사라지지 않습니다.
:::

:::counterexample[대각의 무게를 빼먹으면]
$V = \{1, 2\}$이고 $a(1, 1) = a(2, 2) = 1$, $a(1, 2) = a(2, 1) = 0$이면 모든 $a_x = 1$이고 $\mathrm{M}_a$는 항등함수라 $\tau = d = 1$입니다. $S = \{1, 2\}$의 서로 다른 두 점 사이의 무게는 $0$이지만 $(d - \tau)|S| = 0$은 $-\tau n = -2$ 이하가 아닙니다. $a(1, 1) = 0$이 아니라서 (1)의 가정에 맞지 않습니다.
:::

## 역사와 맥락

Haemers 의 글에 따르면 호프만은 이 한계를 논문으로 내지 않고 자이델에게 알려 주었습니다. 강한 정칙 그래프에서는 델사르트가 1973년의 학위논문에서 쓴 한계로부터 같은 식이 나온다고 합니다.

## 확인 질문

:::check[꼭짓점이 $9$개인 $4$-정칙 그래프에 원소가 $5$개인 안정집합이 있을 수 있는가?]
없습니다. (4)에 의해 $\alpha(G) \le 9/2$이므로 안정집합의 원소는 $4$개 이하입니다. 고윳값을 몰라도 됩니다.
:::

:::check[(1)에서 $S = V$이면 어떤 경우인가?]
모든 $a(x, y)$가 $0$이므로 $d = 0$이고 $\mathrm{M}_a$는 영사상이라 $\tau = 0$입니다. (1)은 $0 \le 0$으로 참이고, $\tau < d$가 아니라서 나눈 꼴은 쓸 수 없습니다. $d \ge 1$인 정칙 그래프에서는 이런 일이 없습니다.
:::

:::check[$d \ge 1$인 $d$-정칙 그래프의 가장 작은 고윳값이 $-d$이면 (3)과 (4)로 $G$가 이분 그래프라고 할 수 있는가?]
할 수 없습니다. $\tau = -d$이면 (3)의 (ii)는 $\alpha(G) \le n/2$만 말하고 등호인지는 말하지 않습니다. 꼭짓점 넷의 완전그래프와 꼭짓점 여덟의 $3$-정칙 이분 그래프를 나란히 놓은 그래프는 $\tau = -3$이지만, 앞의 조각에서 안정집합이 원소를 하나만 가질 수 있어 $\alpha(G) = 1 + 4 = 5 < 6$입니다.
:::
