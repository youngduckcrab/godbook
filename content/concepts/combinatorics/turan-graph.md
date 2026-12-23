---
title: 투란 그래프
title_en: Turán Graphs
aliases: [투란 그래프의 변의 개수, 고르게 나눈 여러 편의 그래프, Turán graph, balanced complete multipartite graph]
kind: definition
field: combinatorics
msc: ["05C35", "05C15"]
level: undergrad
summary: 꼭짓점 1, …, n 을 r 로 나눈 나머지에 따라 r 편으로 나누고 다른 편끼리 모두 이은 그래프를 투란 그래프 T_r(n) 이라 하고 그 변의 개수를 t_r(n) 이라 한다. 편의 크기는 많아야 1 차이가 나고, ω 와 χ 는 둘 다 r 과 n 가운데 작은 수이다. n 을 r 로 나눈 나머지가 s 이면 2r·t_r(n) = (r − 1)n² − s(r − s) 이다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, even-and-odd, divisibility, prime-number, well-ordering-principle, mathematical-induction, finite-set, number-of-elements-is-unique, division-theorem, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, residues-modulo-n, binomial-coefficient, sum-over-a-finite-set, double-counting, number-of-subsets-of-given-size, graph, graph-coloring, bipartite-graph, graph-homogeneous-set]
sources:
  - ref: mathlib4-ramsey-and-extremal
    loc: "turanGraph, Turan.lean:62–66; turanGraph_one, turanGraph_eq_top, turanGraph_cliqueFree, Turan.lean:71–91; turanNumber, Turan.lean:330–331; turanNumber_add, turanNumber_eq, turanNumber_two, Turan.lean:352–410; mul_turanNumber_le, Turan.lean:419–430"
    checked: original
    note: "turanGraph n r 은 꼭짓점이 0, …, n − 1 이고 r 로 나눈 나머지가 다른 두 꼭짓점을 잇는 그래프이다. 이 항목은 꼭짓점을 1, …, n 으로 둔다. 출처는 r = 0 도 허락하고 그때 완전그래프가 된다. turanNumber_add 가 (4)의 (ii)이고, 증명은 차수를 더하는 셈이다. 이 항목은 변을 세 종류로 나누어 센다. turanNumber_eq 는 변의 개수를 나눗셈이 든 식으로 적고, (5)의 등식은 같은 값을 나눗셈 없이 적은 것이다. mul_turanNumber_le 는 (5)의 부등식이다. turanNumber_two 는 (6)의 두 경우를 n² 을 4 로 나눈 몫으로 적는다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "2.4.2 Mantel's theorem, 증명 뒤의 문단, pp. 23–24"
    checked: original
    note: "꼭짓점이 1, …, n 이고 홀짝이 다른 두 수를 이은 그래프, 곧 T_2(n) 을 만텔 정리의 등호를 보이는 그래프로 든다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프, 인접, 변이 없는 그래프, 완전그래프는 [[graph|그래프]]의 것이고, 올바른 색칠과 채색수 $\chi(G)$는 [[graph-coloring|꼭짓점 색칠과 채색수]], 서로 인접한 꼭짓점의 집합과 $\omega(G)$는 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 것이다. 합동은 [[congruence-modulo-n|합동]], 나머지와 몫은 [[division-theorem|나눗셈 정리]], 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이고, 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다.

**투란 그래프.** $r$과 $n$이 자연수일 때 $V = \{1, \dots, n\}$이라 하고
$$
\begin{aligned}
T_r(n) = \Bigl(V,\ \bigl\{&\{x, y\} : x, y \in V, \\
&x \not\equiv y \!\!\pmod r\bigr\}\Bigr)
\end{aligned}
$$
를 **투란 그래프**(Turán graph)라 한다. $T_r(n)$의 변의 개수를 $t_r(n)$으로 쓴다. $T_r(0)$은 정하지 않지만 수 $t_r(0)$은 $0$으로 정한다. 이 기호의 $r$은 편의 개수이고 $n$은 꼭짓점의 개수이다.

다음이 성립한다. 아래에서 $r$과 $n$은 자연수이고, $n$을 $r$로 나눈 몫과 나머지를 $q$, $s$라 한다. 곧 $n = qr + s$이고 $0 \le s < r$이다.

1. (그래프라는 것과 두 끝의 경우) $T_r(n)$은 꼭짓점이 $n$개인 그래프이고, $x, y \in V$가 $T_r(n)$에서 인접하는 것은 정확히 $x \not\equiv y \pmod r$일 때이다. $T_1(n)$은 변이 없는 그래프이다. $T_r(n)$이 완전그래프인 것은 정확히 $n \le r$일 때이다.
2. (편의 크기) $1 \le j \le r$인 정수 $j$에 대하여 $V_j = \{x \in V : x \equiv j \pmod r\}$이라 하자. $V$의 원소는 $V_1, \dots, V_r$ 가운데 꼭 하나에 들고, $T_r(n)$의 두 꼭짓점이 인접하는 것은 정확히 서로 다른 편에 들 때이다. $j \le s$이면 $|V_j| = q + 1$이고 $j > s$이면 $|V_j| = q$이다.
3. (서로 인접한 꼭짓점과 채색수) $n \ge r$이면 $\omega(T_r(n)) = \chi(T_r(n)) = r$이고, $n \le r$이면 $\omega(T_r(n)) = \chi(T_r(n)) = n$이다. 특히 늘 $\omega(T_r(n)) \le r$이다.
4. (변의 개수의 점화식)
   - (i) $n \le r$이면 $t_r(n) = C(n, 2)$이다.
   - (ii) $n \ge r$이면
     $$
     \begin{aligned}
     t_r(n) = {} &C(r, 2) \\
     &+ (r - 1)(n - r) \\
     &+ t_r(n - r)
     \end{aligned}
     $$
     이다.
5. (변의 개수) $2r \cdot t_r(n) = (r - 1)n^2 - s(r - s)$이다. 따라서 $2r \cdot t_r(n) \le (r - 1)n^2$이고, 등호가 성립하는 것은 정확히 $r \mid n$일 때이다.
6. ($r = 2$인 경우) $m$이 $0$ 이상인 정수일 때, $n = 2m$이면 $t_2(n) = m^2$이고 $n = 2m + 1$이면 $t_2(n) = m(m + 1)$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을, 정수끼리의 합·차·곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다. $n^2$은 $n \cdot n$이다.
:::

:::english
Graphs, adjacency, edgeless graphs and complete graphs are as in the entry on graphs; proper colourings and the chromatic number $\chi(G)$ are as in the entry on colourings and the chromatic number, and sets of mutually adjacent vertices and $\omega(G)$ are as in the entry on homogeneous sets and the numbers $\omega(G)$ and $\alpha(G)$. Congruence is as in the entry on it, remainders and quotients as in the division theorem, the binomial coefficient $C(n, k)$ as in the entry on binomial coefficients, and the number of elements $|A|$ as in the entry on its uniqueness.

**Turán graphs.** For natural numbers $r$ and $n$, let $V = \{1, \dots, n\}$ and call
$$
\begin{aligned}
T_r(n) = \Bigl(V,\ \bigl\{&\{x, y\} : x, y \in V, \\
&x \not\equiv y \!\!\pmod r\bigr\}\Bigr)
\end{aligned}
$$
a **Turán graph**. We write $t_r(n)$ for the number of edges of $T_r(n)$. The graph $T_r(0)$ is not defined, but the number $t_r(0)$ is defined to be $0$. In this notation $r$ is the number of parts and $n$ is the number of vertices.

The following hold. Below, $r$ and $n$ are natural numbers, and $q$, $s$ are the quotient and the remainder of $n$ on division by $r$. That is, $n = qr + s$ and $0 \le s < r$.

1. (It is a graph; the two extreme cases) $T_r(n)$ is a graph with $n$ vertices, and $x, y \in V$ are adjacent in $T_r(n)$ if and only if $x \not\equiv y \pmod r$. The graph $T_1(n)$ is edgeless. The graph $T_r(n)$ is complete if and only if $n \le r$.
2. (Sizes of the parts) For an integer $j$ with $1 \le j \le r$ let $V_j = \{x \in V : x \equiv j \pmod r\}$. Every element of $V$ lies in exactly one of $V_1, \dots, V_r$, and two vertices of $T_r(n)$ are adjacent if and only if they lie in different parts. If $j \le s$, then $|V_j| = q + 1$, and if $j > s$, then $|V_j| = q$.
3. (Mutually adjacent vertices and the chromatic number) If $n \ge r$, then $\omega(T_r(n)) = \chi(T_r(n)) = r$, and if $n \le r$, then $\omega(T_r(n)) = \chi(T_r(n)) = n$. In particular $\omega(T_r(n)) \le r$ always.
4. (Recursion for the number of edges)
   - (i) If $n \le r$, then $t_r(n) = C(n, 2)$.
   - (ii) If $n \ge r$, then
     $$
     \begin{aligned}
     t_r(n) = {} &C(r, 2) \\
     &+ (r - 1)(n - r) \\
     &+ t_r(n - r).
     \end{aligned}
     $$
5. (The number of edges) $2r \cdot t_r(n) = (r - 1)n^2 - s(r - s)$. Hence $2r \cdot t_r(n) \le (r - 1)n^2$, and equality holds if and only if $r \mid n$.
6. (The case $r = 2$) Let $m$ be an integer with $m \ge 0$. If $n = 2m$, then $t_2(n) = m^2$, and if $n = 2m + 1$, then $t_2(n) = m(m + 1)$.

In the proofs we use, for the arithmetic and order of integers, (Z1) of the entry on prime numbers and the arithmetic rules, (Z5)–(Z7) and (L1)–(L3) accepted in the statement of the well-ordering principle; that sums, differences and products of integers are integers is the fact accepted in the entry on even and odd numbers. We write $n^2$ for $n \cdot n$.
:::

## 직관

꼭짓점을 $r$편으로 나누고 다른 편끼리만 이으면, 서로 인접한 꼭짓점들은 모두 다른 편에 있으므로 $r$개를 넘지 못합니다. 그러면서 변을 많이 그리려면 다른 편의 두 꼭짓점은 빠짐없이 잇고, 같은 편에 있어서 잇지 못하는 쌍을 줄여야 합니다. 한 편이 크면 그 안의 쌍이 빠르게 늘어나므로 편의 크기를 되도록 같게 합니다. 투란 그래프는 $1, 2, 3, \dots$을 $r$편에 차례로 하나씩 돌려 나누어 이것을 이룬 그래프입니다.

(4)의 점화식은 처음 $r$개의 꼭짓점을 떼어 보는 것입니다. 이 $r$개는 편마다 하나씩이어서 서로 모두 인접하고, 나머지 꼭짓점은 저마다 이 $r$개 가운데 자기와 같은 편인 하나만 빼고 모두와 인접합니다. (5)에서 $s(r - s)$는 편의 크기가 고르지 못해 생기는 차이입니다. $n$이 $r$로 나누어떨어지면 편의 크기가 모두 같고 차이가 없습니다.

## 증명

:::idea
(2)의 크기는 $V_j$의 원소를 $j + ir$로 적어 $i$의 개수를 센다. (3)은 나머지로 색칠하고, 처음 몇 개의 꼭짓점이 서로 인접함을 본다. (4)는 처음 $r$개의 꼭짓점 안의 변, 그것과 나머지를 잇는 변, 나머지 안의 변으로 나누어 센다. (5)는 (4)로 $n$을 $n - r$로 줄여 가는 귀납이다.
:::

:::hint
(5)에서 $f(n) = (r - 1)n^2 - 2r \cdot t_r(n)$으로 두고 (4)를 넣어 보면 $n \ge r$일 때 $f(n) = f(n - r)$입니다.
:::

:::proof
합동이 [[congruence-is-an-equivalence-relation|동치관계]]라는 것을 따로 적지 않고 쓴다. 다음 사실 (가)를 되풀이해 쓴다: 모든 정수 $x$에 대하여 $x \equiv j \pmod r$이고 $1 \le j \le r$인 정수 $j$가 정확히 하나 있다. $x \equiv j$인 것은 $x - 1 \equiv j - 1$인 것과 같으므로([[congruence-arithmetic|합동의 덧셈과 곱셈]]의 (1), (4)), [[residues-modulo-n|법 n에 대한 나머지]]의 (1)을 $x - 1$에 쓰면 된다.

**(1)의 증명.** $x \not\equiv y$이면 $x \ne y$이므로 $\{x, y\}$는 원소를 $2$개 갖고, $V$는 원소를 $n \ge 1$개 갖는 집합이므로 $T_r(n)$은 그래프이다. 합동은 대칭이므로 $\{x, y\}$를 어느 차례로 읽어도 조건이 같고, 인접의 판정은 정의에서 나온다. $r = 1$이면 모든 두 정수가 합동이므로 변이 없다. $n \le r$이면 $V \subseteq \{1, \dots, r\}$이고 (가)의 유일성에 의해 $V$의 서로 다른 두 원소는 합동이 아니므로 $T_r(n)$은 완전그래프이다. $n > r$이면 $1$과 $r + 1$이 $V$의 서로 다른 두 원소이고 합동이므로 완전그래프가 아니다.

**(2)의 증명.** 첫 문장의 앞부분은 (가)이다. $x \in V_i$, $y \in V_j$이면 $x \equiv y$인 것은 $i \equiv j$, 곧 (가)에 의해 $i = j$인 것과 같으므로 뒷부분도 성립한다.

$x$가 $x \equiv j \pmod r$인 정수라 하고 $x = j + ir$($i$는 정수)로 쓰자. $i \ge 0$이면 $x \ge j \ge 1$이고, $i \le -1$이면 $x \le j - r \le 0$이다. $i \le q - 1$이면 $x \le r + (q - 1)r = qr \le n$이고, $i \ge q + 1$이면 $x \ge 1 + qr + r > n$이다. $i = q$이면 $x \le n$인 것은 $j \le s$인 것과 같다. 따라서 $V_j$는 $j \le s$일 때 $\{0, \dots, q\}$와, $j > s$일 때 $\{0, \dots, q - 1\}$과 $i$에 $j + ir$을 대응시키는 전단사로 짝지어지고, [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (4)에 의해 원소의 개수가 $q + 1$과 $q$이다.

**(3)의 증명.** $x \in V$에 (가)의 $j$를 대응시키는 함수 $V \to \{1, \dots, r\}$은 (2)에 의해 $T_r(n)$의 올바른 $r$-색칠이므로 [[graph-coloring|꼭짓점 색칠과 채색수]]의 (2)에 의해 $\chi(T_r(n)) \le r$이고, 같은 항목의 (1)에 의해 $\chi(T_r(n)) \le n$이다. $c$를 $r$과 $n$ 가운데 작은 수라 하면 $\{1, \dots, c\}$는 (가)의 유일성에 의해 서로 인접한 꼭짓점의 집합이므로 $c \le \omega(T_r(n))$이다. [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 (5)에 의해
$$
c \le \omega(T_r(n)) \le \chi(T_r(n)) \le c
$$
이다.

**(4)의 증명.** (i) (1)에 의해 $T_r(n)$은 완전그래프이고 변 집합은 $\mathscr{P}_2(V)$이므로, 원소의 개수가 정해진 부분집합의 개수의 (1)에 의해 변은 $C(n, 2)$개이다.

(ii) $n = r$이면 $t_r(0) = 0$이므로 (i)과 같은 등식이다. $n > r$이라 하고 $A = \{1, \dots, r\}$, $B = \{r + 1, \dots, n\}$이라 하자. $V = A \cup B$이고 $A \cap B = \emptyset$이므로 $T_r(n)$의 변은 $A$의 부분집합인 것, $B$의 부분집합인 것, $A$와 $B$에서 한 원소씩 갖는 것의 서로소인 세 종류로 나뉜다. 세 종류의 개수를 더하면 된다([[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (i)).

첫째 종류는 (가)의 유일성에 의해 $\mathscr{P}_2(A)$ 전체이고 $C(r, 2)$개이다.

둘째 종류를 보자. $x$를 $x + r$로 보내는 함수 $\{1, \dots, n - r\} \to B$는 전단사이고, $x + r \equiv y + r$인 것은 $x \equiv y$인 것과 같다. 따라서 $\{x, y\}$를 $\{x + r, y + r\}$로 보내는 것은 $T_r(n - r)$의 변 집합에서 둘째 종류의 변 전체로의 전단사이고 $t_r(n - r)$개이다.

셋째 종류의 변은 $x \not\equiv y$인 쌍 $(x, y) \in A \times B$와 하나씩 짝지어진다. $y \in B$마다 $y \equiv x$인 $x \in A$는 (가)에 의해 정확히 하나이므로 $x \not\equiv y$인 $x \in A$는 $r - 1$개이고, [[double-counting|두 가지로 세기]]의 (2)에 의해 모두 $(r - 1)(n - r)$개이다($|B| = n - r$이다).

**(5)의 증명.** [[binomial-coefficient|이항계수]]의 (4)와 (2)에 의해 자연수 $a$에 대하여 $2 \cdot C(a, 2) = a \cdot C(a - 1, 1) = a(a - 1)$이다. $0$ 이상인 정수 $a$에 대하여 $f(a) = (r - 1)a^2 - 2r \cdot t_r(a)$로 두자. $0 \le a \le r$이면
$$
\begin{aligned}
f(a) &= (r - 1)a^2 - r a(a - 1) \\
&= a(r - a)
\end{aligned}
$$
이다($a \ge 1$이면 (4)의 (i)에서 나오고, $a = 0$이면 양변이 $0$이다). $a \ge r$이고 $b = a - r$이면 (4)의 (ii)에 의해
$$
\begin{aligned}
&2r \cdot t_r(a) = r^2(r - 1) \\
&\quad + 2r(r - 1)b + 2r \cdot t_r(b)
\end{aligned}
$$
이고 $a^2 = r^2 + 2rb + b^2$이므로 $f(a) = f(b)$이다. 그러므로 $0$ 이상인 정수 $i$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $f(s + ir) = f(s)$이고, $i = q$로 두면 $f(n) = f(s) = s(r - s)$이다. 이것이 등식이다. $0 \le s < r$이므로 $s(r - s) \ge 0$이고, $s(r - s) = 0$인 것은 $s = 0$인 것, 곧 $r \mid n$인 것과 같다.

**(6)의 증명.** (5)에서 $r = 2$로 둔다. $n = 2m$이면 $s = 0$이고 $4 t_2(n) = 4m^2$이다. $n = 2m + 1$이면 $s = 1$이고 $4 t_2(n) = (2m + 1)^2 - 1 = 4m(m + 1)$이다.
:::

## 예시와 반례

:::example[꼭짓점 일곱을 세 편으로 나눈 T₃(7)]
$7 = 2 \cdot 3 + 1$이므로 $q = 2$, $s = 1$입니다. 편은 $\{1, 4, 7\}$, $\{2, 5\}$, $\{3, 6\}$이고 크기는 $3$, $2$, $2$입니다. 변은 $3 \cdot 2 + 3 \cdot 2 + 2 \cdot 2 = 16$개입니다. (5)로 셈하면 $6 \cdot t_3(7) = 2 \cdot 49 - 1 \cdot 2 = 96$이어서 같은 수입니다. (4)로 셈하면 $C(3, 2) + 2 \cdot 4 + t_3(4) = 3 + 8 + 5 = 16$입니다.
:::

:::counterexample[편의 크기가 고르지 않은 완전 이분 그래프]
편의 크기를 고르게 하지 않으면 변이 줄어듭니다. $\{1\}$과 $\{2, 3, 4\}$ 위의 [[bipartite-graph|완전 이분 그래프]]는 꼭짓점이 $4$개이고 두 편으로 나뉘지만 변은 $3$개입니다. $T_2(4)$는 편이 $\{1, 3\}$, $\{2, 4\}$이고 변이 $4$개입니다.
:::

## 확인 질문

:::check[T₅(3) 은 어떤 그래프인가?]
$n = 3 \le 5 = r$이므로 (1)에 의해 $\{1, 2, 3\}$ 위의 완전그래프입니다. $5$편 가운데 $V_4$와 $V_5$는 공집합입니다. 변은 $3$개이고 $\omega = \chi = 3$입니다. (5)로 확인하면 $s = 3$이고 $10 \cdot 3 = 4 \cdot 9 - 3 \cdot 2 = 30$입니다.
:::

:::check[r = 1 이면 (5)는 무엇을 말하는가?]
$T_1(n)$에는 변이 없으므로 $2 \cdot 0 = 0 \cdot n^2 - 0$입니다. $1$은 모든 정수를 나누므로 늘 등호가 성립합니다.
:::
