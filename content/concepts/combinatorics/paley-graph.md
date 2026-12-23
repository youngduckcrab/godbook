---
title: 페일리 그래프
title_en: Paley Graphs
aliases: [이차잉여 그래프, 자기여그래프, Paley graph, quadratic residue graph, self-complementary graph]
kind: definition
field: combinatorics
msc: ["05E30", "05C25", "11T24"]
level: undergrad
summary: 원소의 개수가 4로 나누어 1이 남는 유한체에서 차가 0이 아닌 제곱인 두 원소를 이은 페일리 그래프를 정의한다. 이 그래프가 강한 정칙이고 자신의 여그래프와 동형임을 보이며, 매개변수와 고윳값을 구하고 안정집합의 크기를 제곱근으로 어림한다.
requires: [real-number-arithmetic, order-properties-of-reals, order-of-a-finite-field, squares-in-a-finite-field, graph, graph-isomorphism, graph-homogeneous-set, cayley-graph, strongly-regular-graph, integers-modulo-n, legendre-symbol, sum-over-a-finite-set-in-an-abelian-group, eigenvalues-of-strongly-regular-graphs, square-root-exists, hoffman-ratio-bound, existence-and-uniqueness-of-finite-fields]
sources:
  - ref: nica-spectral-graph-theory
    loc: "6절 Corollary 6.2 와 Lemma 6.4, p.29; 6절 가운데 Paley graphs, pp.33–36(정의, Theorem 6.11 과 그 증명, Exercise 6.12, p.34, Proposition 6.13, pp.34–35, Notes, p.36); 9절 Example 9.4, pp.52–53, Example 9.12, p.55; Example 12.6, p.83"
    checked: original
    note: "정의와 이 항목의 (1), (2), (4)의 매개변수가 p.34 에 있고, (4)의 고윳값은 Example 9.4 와 9.12 에 있다. −1 이 제곱인지에 관한 Corollary 6.2 가 (1)의 첫 문장이다. 출처도 원소의 개수가 4로 나누어 1이 남는 일반 유한체에서 정의한다. 제곱이 아닌 원소를 곱해 여그래프와의 동형을 얻는 것도 출처의 방법이다. 공통 이웃의 수를 출처는 두 제곱의 합으로 쓰는 방법의 수로 세고, 이 항목은 (3)의 합으로 센다. (3)은 Lemma 6.4 에서 c 가 0 이 아닌 경우를 고쳐 쓴 것이다. p.34 는 원소 5개의 경우가 꼭짓점 다섯의 사이클, 9개의 경우가 K₃ 두 개의 곱이라고 적고, 예시 '원소가 $5$개, $9$개인 체'가 두 경우를 다룬다. Exercise 6.12 는 램지 수 R(4) 가 18 이상임을 보이라는 문제이고, 그 앞에 원소 17개인 경우의 그림이 있다. 확인 질문 '$\\mathbb{Z}_{17}$의 페일리 그래프에서 $[0]$과 $[2]$의 공통 이웃은 몇 개인가?'의 그래프이다. Example 12.6 이 (5)의 어림이다. Proposition 6.13 은 원소의 개수가 제곱수일 때 (5)에서 등호라는 것이고, 예시는 그 가운데 원소 9개인 경우이다. 이름의 유래는 Notes 의 것이다."
  - ref: lavi-sason-shannon-capacity
    loc: "Definition 2.23 과 Theorem 2.7, p.10"
    checked: original
    note: "페일리 그래프의 정의와, 자신의 여그래프와 동형이고 강한 정칙이라는 것과 그 매개변수가 (2)와 (4)이다."
  - ref: sinkovic-inertia-bound
    loc: "3절 Paley 17, 정의와 Observation 4, p.3"
    checked: original
    note: "정의가 같고, 강한 정칙이고 자신의 여그래프와 동형이라는 것도 적는다. Observation 4 는 원소 17개인 경우에 안정집합의 크기가 3 이라는 것이다. (5)는 이 경우에 4 이하라는 것까지 준다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.1 The Basics, Exercises 5.1 의 1, p.95"
    checked: original
    note: "자신의 여그래프와 동형인 그래프의 꼭짓점의 수가 4k 나 4k + 1 임을 보이라는 문제이다. 확인 질문 '꼭짓점이 $6$개인 그래프가 자신의 여그래프와 동형일 수 있는가?'가 그 한 경우이다."
  - ref: conlon-fox-sudakov-graph-ramsey-theory
    loc: "3.1절 Induced Ramsey numbers, Theorem 3.2 앞의 문단, p. 21"
    checked: original
    note: "원소의 개수가 소수인 경우의 정의를 적고, 두 꼭짓점 집합 사이의 변의 수가 고르게 퍼진 그래프의 예로 든다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
유한체는 [[order-of-a-finite-field|유한체의 원소 개수]], $0$이 아닌 제곱과 정수 $s_F(z) \in \{0, 1, -1\}$은 [[squares-in-a-finite-field|유한체의 제곱인 원소]]의 것이다. 곧 $s_F(0) = 0$이고, $z \ne 0$이면 $z$가 제곱일 때 $s_F(z) = 1$, 아닐 때 $s_F(z) = -1$이다. 그래프는 [[graph|그래프]], 그래프의 동형과 동형사상은 [[graph-isomorphism|그래프의 동형]], 여그래프와 $\omega(G)$, $\alpha(G)$는 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]], 케일리 그래프 $\operatorname{Cay}(H, S)$는 [[cayley-graph|케일리 그래프]], 강한 정칙 그래프는 [[strongly-regular-graph|강한 정칙 그래프]]의 것이다. $\mathbb{Z}_p$는 [[integers-modulo-n|법 n의 정수]]의 것이고, $p$가 소수이면 원소가 $p$개인 체이다.

$F$가 유한체이고 $q = |F|$가 자연수 $h$에 대하여 $q = 4h + 1$ 꼴이라 하자. $q$는 홀수이므로 유한체의 제곱인 원소의 (1)에 의해 $F$의 표수는 $2$가 아니다.

**페일리 그래프.** 꼭짓점 집합이 $F$이고, $x, y \in F$가 인접한 것이 정확히 $y - x$가 $0$이 아닌 제곱일 때, 곧 $s_F(y - x) = 1$일 때인 그래프를 $F$의 **페일리 그래프**(Paley graph)라 한다. 이것이 그래프라는 것은 아래 (1)이다.

$G$가 $F$의 페일리 그래프라 하자. 다음이 성립한다.

1. (그래프와 차수) $-1$은 $F$에서 제곱이다. $S$를 $F$의 $0$이 아닌 제곱 전체의 집합이라 하면 $|S| = 2h$이고 $G = \operatorname{Cay}((F, +), S)$이다. 모든 꼭짓점의 차수는 $2h$이다. $F = \mathbb{Z}_p$이면 $[u]$와 $[v]$가 인접한 것은 정확히 [[legendre-symbol|르장드르 기호]] $\left(\frac{v - u}{p}\right)$가 $1$일 때이다.
2. (여그래프와 동형이다) $r, t \in F$이고 $r \ne 0$이라 하자. $x$를 $rx + t$로 보내는 함수 $F \to F$는, $r$이 제곱이면 $G$에서 $G$로의 동형사상이고, $r$이 제곱이 아니면 $G$에서 $\overline{G}$로의 동형사상이다. 따라서 $G \cong \overline{G}$이다.
3. (제곱의 부호의 합) $u \in F$이고 $u \ne 0$이면
   $$
   \sum_{x \in F} s_F(x)\, s_F(x + u) = -1
   $$
   이다.
4. (매개변수와 고윳값) $G$는 매개변수
   $$
   (4h + 1,\ 2h,\ h - 1,\ h)
   $$
   인 강한 정칙 그래프이고 연결 그래프이다. 고윳값은 $2h$가 한 번, $\frac{-1 + \sqrt{q}}{2}$와 $\frac{-1 - \sqrt{q}}{2}$가 $2h$번씩 나온다.
5. (서로 인접한 꼭짓점과 안정집합) $\omega(G) = \alpha(G) \le \sqrt{q}$이다.
:::

:::english
Finite fields, nonzero squares and the integer $s_F(z) \in \{0, 1, -1\}$ are as in the entries on finite fields and on squares in a finite field. Thus $s_F(0) = 0$, and for $z \ne 0$ we have $s_F(z) = 1$ if $z$ is a square and $s_F(z) = -1$ otherwise. Graphs, isomorphisms, complements, $\omega(G)$, $\alpha(G)$, Cayley graphs $\operatorname{Cay}(H, S)$ and strongly regular graphs are as defined in the corresponding entries. $\mathbb{Z}_p$ is the ring of integers modulo $p$, which is a field with $p$ elements when $p$ is prime.

Let $F$ be a finite field, and suppose that $q = |F|$ has the form $q = 4h + 1$ for a natural number $h$. Since $q$ is odd, the characteristic of $F$ is not $2$ by item (1) of the entry on squares in a finite field.

**Paley graph.** The graph with vertex set $F$ in which $x, y \in F$ are adjacent if and only if $y - x$ is a nonzero square, that is, $s_F(y - x) = 1$, is called the **Paley graph** of $F$. That this is a graph is item (1) below.

Let $G$ be the Paley graph of $F$. The following hold.

1. (Graph and degrees) $-1$ is a square in $F$. If $S$ is the set of all nonzero squares of $F$, then $|S| = 2h$ and $G = \operatorname{Cay}((F, +), S)$. Every vertex has degree $2h$. If $F = \mathbb{Z}_p$, then $[u]$ and $[v]$ are adjacent if and only if the Legendre symbol $\left(\frac{v - u}{p}\right)$ is $1$.
2. (Isomorphic to its complement) Let $r, t \in F$ with $r \ne 0$. The function $F \to F$ sending $x$ to $rx + t$ is an isomorphism from $G$ to $G$ if $r$ is a square, and an isomorphism from $G$ to $\overline{G}$ if $r$ is not a square. Hence $G \cong \overline{G}$.
3. (A sum of signs of squares) If $u \in F$ and $u \ne 0$, then
   $$
   \sum_{x \in F} s_F(x)\, s_F(x + u) = -1.
   $$
4. (Parameters and eigenvalues) $G$ is strongly regular with parameters $(4h + 1,\ 2h,\ h - 1,\ h)$, and it is connected. Its eigenvalues are $2h$, occurring once, and $\frac{-1 + \sqrt{q}}{2}$ and $\frac{-1 - \sqrt{q}}{2}$, each occurring $2h$ times.
5. (Pairwise adjacent vertices and stable sets) $\omega(G) = \alpha(G) \le \sqrt{q}$.
:::

## 직관

$0$이 아닌 원소의 절반은 제곱이고 절반은 아닙니다. 페일리 그래프는 두 원소의 차가 어느 쪽에 드는지로 변을 정합니다. 제곱이 아닌 원소를 모든 꼭짓점에 곱하면 제곱인 차와 제곱이 아닌 차가 통째로 뒤바뀌므로, 변이 있는 곳과 없는 곳이 서로 바뀝니다. 그래서 자신의 여그래프와 동형이 됩니다. 변의 자리에는 식으로 정해진 규칙이 있지만, 공통 이웃의 수를 세어 보면 두 꼭짓점을 어떻게 잡아도 $q$의 4분의 1쯤으로 거의 같습니다.

조건 $q = 4h + 1$은 인접이 대칭이 되게 합니다. $y - x$가 제곱일 때 $x - y$도 제곱이려면 $-1$이 제곱이어야 하고, 원소의 개수가 홀수인 체에서는 그것이 정확히 이 경우입니다.

## 성질의 증명

:::proof
유한체의 제곱인 원소의 (1)을 쓰면 $q = 2m + 1$에서 $m = 2h$이고, $0$이 아닌 제곱은 $2h$개, 제곱이 아닌 원소도 $2h$개이다. $h \ge 1$이므로 둘 다 있다. 합은 정수의 덧셈군에서의 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]이고, 그 항목의 (5)의 (ii)와 (2)의 (ii)에 의해 실수의 합으로 보아도 같다.

**(1).** 유한체의 제곱인 원소의 (2)에 의해 $s_F(-1) \cdot 1 = (-1)^{2h} = 1$이다. $F$에서 $1 \ne -1$이므로 $s_F(-1) = 1$이고 $-1$은 제곱이다. (3)의 곱셈성에 의해 모든 $z \in F$에서 $s_F(-z) = s_F(z)$이므로 $s \in S$이면 $-s \in S$이고, $0 \notin S$이다. 그러므로 케일리 그래프 $\operatorname{Cay}((F, +), S)$가 있고, 그 인접의 조건 $y - x \in S$가 페일리 그래프의 것이다. 차수는 케일리 그래프의 (1)에 의해 $|S| = 2h$이다. $F = \mathbb{Z}_p$이면 유한체의 제곱인 원소의 (6)에 의해 $s_F([v] - [u]) = \left(\frac{v - u}{p}\right)$이다.

**(2).** 적힌 함수를 $f$라 하면 $r \ne 0$이므로 $f$는 전단사이고, $f(y) - f(x) = r(y - x)$이므로 곱셈성에 의해
$$
s_F(f(y) - f(x)) = s_F(r)\, s_F(y - x)
$$
이다. $s_F(r) = 1$이면 $x$, $y$가 $G$에서 인접한 것은 정확히 $f(x)$, $f(y)$가 $G$에서 인접할 때이다. $s_F(r) = -1$이면 $x$, $y$가 $G$에서 인접한 것은 정확히 $s_F(f(y) - f(x)) = -1$일 때이고, 이것은 정확히 $f(x) \ne f(y)$이고 $f(x)$, $f(y)$가 $G$에서 인접하지 않을 때, 곧 $\overline{G}$에서 인접할 때이다. 제곱이 아닌 $r$이 있으므로 $G \cong \overline{G}$이다.

**(3).** $x = 0$인 항은 $0$이다. $x \ne 0$이면 $x + u = x(1 + u x^{-1})$이고 $s_F(x)^2 = 1$이므로
$$
s_F(x)\, s_F(x + u) = s_F(1 + u x^{-1})
$$
이다. $x$를 $1 + u x^{-1}$로 보내는 함수는 $F - \{0\}$에서 $F - \{1\}$로의 전단사이다($z \ne 1$이면 $x = u(z - 1)^{-1}$이 하나뿐인 원상이다). 그러므로 합은 $\sum_{z \in F - \{1\}} s_F(z)$와 같고, 유한체의 제곱인 원소의 (5)에 의해 $0 - s_F(1) = -1$이다.

**(4).** $x, y \in F$가 서로 다르다고 하고 $\varepsilon = s_F(y - x)$, 공통 이웃의 개수를 $N_{x,y}$라 하자. (1)에 의해 $s_F(x - y) = \varepsilon$이다. $x$와 $y$는 공통 이웃이 아니다. $z \ne x, y$이면
$$
(1 + s_F(z - x))(1 + s_F(z - y))
$$
는 $z$가 공통 이웃이면 $4$, 아니면 $0$이다. 이것을 $q - 2$개의 $z$에 대하여 더한다. $\sum_{z \in F} s_F(z - x) = 0$에서 $z = x$의 항 $0$과 $z = y$의 항 $\varepsilon$을 빼면 $-\varepsilon$이고, $\sum_{z \ne x, y} s_F(z - y) = -\varepsilon$도 같다. 곱의 항은 $z = x$와 $z = y$에서 $0$이므로 $F$ 전체의 합과 같고, $z - x$를 새 변수로 쓰면 (3)의 $u = x - y$인 경우이므로 $-1$이다. 따라서
$$
\begin{aligned}
4N_{x,y} &= (q - 2) - 2\varepsilon - 1 \\
&= 4h - 2 - 2\varepsilon
\end{aligned}
$$
이다. 인접하면 $\varepsilon = 1$이고 $N_{x,y} = h - 1$이며, 인접하지 않으면 $\varepsilon = -1$이고 $N_{x,y} = h$이다. $1 \le 2h \le (4h + 1) - 2$이므로 $G$는 적힌 매개변수의 강한 정칙 그래프이다. $h \ge 1$이므로 강한 정칙 그래프의 (4)의 (i)에 의해 연결 그래프이다. [[eigenvalues-of-strongly-regular-graphs|강한 정칙 그래프의 고윳값]]의 $N$은 $2 \cdot 2h + 4h \cdot (-1) = 0$이므로 그 항목의 (4)의 (ii)와 (3)이 고윳값과 나오는 횟수를 준다. 횟수는 $\frac{q - 1}{2} = 2h$이다.

**(5).** 동질 부분집합과 ω(G), α(G)의 (3)과 (4)의 (i), 그리고 (2)에 의해 $\alpha(G) = \omega(\overline{G}) = \omega(G)$이다. 가장 작은 고윳값은 $\tau = -\frac{1 + \sqrt{q}}{2}$이고 $2h = \frac{q - 1}{2} = \frac{(\sqrt{q} - 1)(\sqrt{q} + 1)}{2}$이므로 $\frac{2h}{\tau} = 1 - \sqrt{q}$이다. 여기서 $\sqrt{q}$는 [[square-root-exists|제곱근의 존재]]의 것이다. [[hoffman-ratio-bound|호프만의 안정집합 한계]]의 (3)의 (ii)에 의해
$$
\alpha(G) \le \frac{q}{1 - (1 - \sqrt{q})} = \sqrt{q}
$$
이다.
:::

## 예시와 반례

:::example[원소가 $5$개, $9$개인 체]
$\mathbb{Z}_5$의 $0$이 아닌 제곱은 $[1]$, $[4] = [-1]$이므로 [[cayley-graph|케일리 그래프]]의 (6)의 (ii)에 의해 페일리 그래프는 꼭짓점 $5$개인 사이클 그래프와 동형입니다.

[[existence-and-uniqueness-of-finite-fields|유한체의 존재와 유일성]]의 (2)에 의해 원소가 $9$개인 체 $F$가 있습니다. $h = 2$이므로 매개변수는 $(9, 4, 1, 2)$이고 고윳값은 $4$, $1$, $-2$입니다. 이 체에서는 $3 \cdot 1 = 0$이므로 $2 \cdot 1 = -1$이고, $1$과 $-1$은 (1)에 의해 제곱입니다. $0$, $1$, $-1$의 차는 $1$이나 $-1$이므로 셋은 서로 인접합니다. (5)와 함께 $\omega(G) = \alpha(G) = 3 = \sqrt{9}$로 어림에서 등호가 됩니다.
:::

:::example[원소가 $13$개인 체]
$\mathbb{Z}_{13}$의 $0$이 아닌 제곱은 $[1]$, $[3]$, $[4]$, $[9]$, $[10]$, $[12]$입니다. 매개변수는 $(13, 6, 2, 3)$입니다. (5)에서 $\omega(G) \le \sqrt{13} < 4$이고, $[0]$, $[1]$, $[4]$의 차 $1$, $4$, $3$이 모두 제곱이므로 $\omega(G) = \alpha(G) = 3$입니다. $[2]$는 제곱이 아니므로 $2$를 곱한 $[0]$, $[2]$, $[8]$은 안정집합입니다.
:::

:::counterexample[원소가 $7$개인 체에서 차가 제곱이라는 관계]
$7$은 $4h + 1$ 꼴이 아닙니다. $\mathbb{Z}_7$의 $0$이 아닌 제곱은 $[1]$, $[2]$, $[4]$입니다. $[1] - [0] = [1]$은 제곱이지만 $[0] - [1] = [6]$은 제곱이 아닙니다. 그래서 "차가 $0$이 아닌 제곱이다"가 두 원소의 차례에 달린 관계가 되어 그래프의 변을 정하지 못합니다.
:::

## 역사와 맥락

Nica 의 강의록은 이 그래프의 이름이 레이먼드 페일리(Raymond Paley)에게서 왔다고 적습니다. 페일리는 제곱인지를 나타내는 부호로 성분이 $\pm 1$이고 행이 서로 직교하는 행렬을 만들었고, 같은 생각을 그래프로 옮긴 것은 훨씬 뒤의 일이라고 합니다.

## 확인 질문

:::check[$\mathbb{Z}_{17}$의 페일리 그래프에서 $[0]$과 $[2]$의 공통 이웃은 몇 개인가?]
$h = 4$입니다. $6^2 = 36 = 34 + 2$이므로 $[2]$는 제곱이고 두 꼭짓점은 인접합니다. (4)에 의해 공통 이웃은 $h - 1 = 3$개입니다.
:::

:::check[꼭짓점이 $6$개인 그래프가 자신의 여그래프와 동형일 수 있는가?]
없습니다. 동형인 두 그래프는 변의 개수가 같은데, $G$와 $\overline{G}$의 변을 더하면 $\frac{6 \cdot 5}{2} = 15$개로 홀수입니다. 페일리 그래프의 꼭짓점은 $4h + 1$개라 전체 쌍이 $2h(4h + 1)$개로 늘 짝수입니다.
:::
