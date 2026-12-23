---
title: 작은 램지 수
title_en: Small Ramsey Numbers
aliases: ["R(3, 3) = 6", "R(3, 4) = 9", "R(3, 5) = 14", "R(4, 4) = 18", 차로 정한 그래프, small Ramsey numbers, circulant graph]
kind: theorem
field: combinatorics
msc: ["05D10", "05C55"]
level: undergrad
summary: "R(3, 3) = 6, R(3, 4) = 9, R(3, 5) = 14, R(4, 4) = 18 을 증명한다. 상한은 램지 수의 점화식과 그 짝수 경우에서 나온다. 하한은 꼭짓점이 5, 8, 13, 17 개이고 두 꼭짓점의 차를 나눈 나머지로 인접을 정하는 그래프 넷에서 나온다."
requires: [set, subset, even-and-odd, prime-number, well-ordering-principle, congruence-modulo-n, congruence-arithmetic, residues-modulo-n, graph, degree-and-handshake-lemma, graph-isomorphism, graph-homogeneous-set, ramsey-number, ramsey-recurrence-parity]
proof: full
sources:
  - ref: grinberg-introduction-to-graph-theory
    loc: "2.3 A first fact: The Ramsey number R(3, 3) = 6, Example 2.3.3 (c), p.16; Proposition 2.3.5 뒤의 문단과 표, p.18"
    checked: original
    note: "p.18 의 표가 R(3, 4) = 9, R(3, 5) = 14, R(4, 4) = 18 을 증명 없이 적는다. 출처는 이 값들을 컴퓨터의 도움으로 찾은 값이라고 적는다. 이 항목은 손으로 따라갈 수 있는 증명을 싣는다. R(3, 3) = 6 은 Proposition 2.3.1 과, 꼭짓점 다섯인 오각형 모양 그래프에 triangle 도 anti-triangle 도 없다는 Example 2.3.3 (c)에서 나온다. (2)의 n = 5 인 그래프는 그 오각형과 동형이다. R(4, 5) = 25 와 43 ≤ R(5, 5) ≤ 46 도 같은 쪽에 있다."
  - ref: keller-trotter-applied-combinatorics
    loc: "A First Taste of Ramsey Theory, source/ch_probmeth.ptx:22–38; Small Ramsey Numbers, source/s_ramsey_small.ptx:3, 8–114 (표)"
    checked: original
    note: "ch_probmeth.ptx 의 Lemma 와 37–38 이 R(3, 3) = 6 의 두 쪽을 보인다. s_ramsey_small.ptx:3 은 R(3, 3) = 6, R(4, 4) = 18 을 적고, 램지 수의 값을 정하는 것이 아주 어려운 문제로 보인다고 말한다. 같은 문단은 43 ≤ R(5, 5) ≤ 49 라고 적는다. 37–57 의 표의 행에 R(3, 4) = 9, R(3, 5) = 14, R(4, 5) = 25 가 증명 없이 있다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.6 The Pigeonhole Principle, Example 1.6.8 과 Figure 1.6.1, p.33–34; Exercises 1.6 의 8–10번, p.35"
    checked: original
    note: "Example 1.6.8 과 Figure 1.6.1 이 R(3, 3) = 6 의 두 쪽이다. 8번은 단색 삼각형이 없게 두 색으로 칠한 K_5 에서 두 색의 변이 저마다 변 다섯인 사이클을 이룬다는 것을 보이라고 한다. (2)의 n = 5 인 그래프와 그 여그래프가 그런 두 사이클이다. 9번과 10번은 8 < R(3, 4) ≤ 10 과 R(3, 4) = 9 를 보이라고 한다. (2)의 n = 8 인 그래프가 8 < R(3, 4) 를 보이는 그래프이다. 출처에는 풀이가 없다."
  - ref: conlon-fox-sudakov-graph-ramsey-theory
    loc: "3.1 Induced Ramsey numbers, Paley graph 를 정의하는 문단, p.21"
    checked: original
    note: "출처는 법 4 로 1 과 합동인 소수 N 에 대하여, 꼭짓점 집합이 Z_N 이고 x − y 가 quadratic residue 일 때 x 와 y 가 인접하는 그래프를 Paley graph P_N 이라 한다. (2)의 n = 5 와 n = 17 인 그래프가 P_5 와 P_17 이다. 1, 2, 4, 8, 9, 13, 15, 16 은 0 이 아닌 정수의 제곱을 17 로 나눈 나머지 전체이다. 출처는 이 그래프를 다른 정리에 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
램지 수 $\operatorname{R}(s, t)$는 [[ramsey-number|두 색의 램지 수]]의 것이고, $\omega(G)$와 $\alpha(G)$는 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 것이다. 그래프와 동형사상은 [[graph|그래프]]와 [[graph-isomorphism|그래프의 동형]]의 것이고, 나머지는 [[residues-modulo-n|법 n에 대한 나머지]]의 것이다.

**차로 정한 그래프.** $n \ge 2$가 정수이고 $D \subseteq \{1, \dots, n - 1\}$이며, $d \in D$이면 $n - d \in D$라고 하자. 꼭짓점 집합이 $\{0, 1, \dots, n - 1\}$이고, 서로 다른 두 꼭짓점 $x$, $y$가 정확히 $x - y$를 $n$으로 나눈 나머지가 $D$에 속할 때 인접하는 그래프를 $\operatorname{Cyc}(n, D)$로 쓴다($x$와 $y$의 순서와 상관없다는 것은 아래 (1)의 (i)).

다음이 성립한다.

1. (차로 정한 그래프의 성질) $n$과 $D$가 위와 같다고 하자.
   - (i) 서로 다른 $x, y \in \{0, \dots, n - 1\}$에 대하여, $x - y$를 $n$으로 나눈 나머지가 $D$에 속하는 것은 정확히 $y - x$를 $n$으로 나눈 나머지가 $D$에 속할 때이다. $x > y$이면 $x$와 $y$가 인접하는 것은 정확히 $x - y \in D$일 때이다.
   - (ii) $a$가 정수이면 $x$를 $x + a$를 $n$으로 나눈 나머지로 보내는 함수는 $\operatorname{Cyc}(n, D)$에서 자신으로의 동형사상이다.
   - (iii) $u$와 $u'$이 $uu' \equiv 1 \pmod n$인 정수이고 $D'$이 $D$의 원소 $d$마다 $du$를 $n$으로 나눈 나머지를 모은 집합이면, $D'$도 $D$와 같은 가정을 만족하고 $x$를 $ux$를 $n$으로 나눈 나머지로 보내는 함수는 $\operatorname{Cyc}(n, D)$에서 $\operatorname{Cyc}(n, D')$으로의 동형사상이다.
   - (iv) $d + e$를 $n$으로 나눈 나머지가 $D$에 속하는 $d, e \in D$가 없으면 $\omega(\operatorname{Cyc}(n, D)) \le 2$이다.
2. (네 그래프)

   | $n$ | $D$의 원소 | $\omega$ | $\alpha$ |
   |---|---|---|---|
   | $5$ | $1$, $4$ | $2$ | $2$ |
   | $8$ | $1$, $4$, $7$ | $2$ | $3$ |
   | $13$ | $1$, $5$, $8$, $12$ | $2$ | $4$ |
   | $17$ | $1$, $2$, $4$, $8$, $9$, $13$, $15$, $16$ | $3$ | $3$ |

   표의 $\omega$와 $\alpha$는 $G = \operatorname{Cyc}(n, D)$의 $\omega(G)$와 $\alpha(G)$이다.
3. (램지 수의 값)
   $$
   \begin{gathered}
   \operatorname{R}(3, 3) = 6, \quad \operatorname{R}(3, 4) = 9, \\
   \operatorname{R}(3, 5) = 14, \quad \operatorname{R}(4, 4) = 18
   \end{gathered}
   $$

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을, 둘 다 짝수이고 홀수인 정수는 없다는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
The Ramsey number $\operatorname{R}(s, t)$ is as in the entry on Ramsey numbers for two colors, and $\omega(G)$ and $\alpha(G)$ are as in the entry on homogeneous sets. Graphs and isomorphisms are as in the entries on graphs and on isomorphism of graphs, and remainders are as in the entry on residues modulo $n$.

**Graphs defined by differences.** Let $n \ge 2$ be an integer and $D \subseteq \{1, \dots, n - 1\}$ such that $d \in D$ implies $n - d \in D$. We write $\operatorname{Cyc}(n, D)$ for the graph with vertex set $\{0, 1, \dots, n - 1\}$ in which two different vertices $x$, $y$ are adjacent exactly when the remainder of $x - y$ on division by $n$ belongs to $D$ (by (1)(i) below this does not depend on the order of $x$ and $y$).

The following hold.

1. (Properties of graphs defined by differences) Let $n$ and $D$ be as above.
   - (i) For different $x, y \in \{0, \dots, n - 1\}$, the remainder of $x - y$ on division by $n$ belongs to $D$ exactly when the remainder of $y - x$ on division by $n$ does. If $x > y$, then $x$ and $y$ are adjacent exactly when $x - y \in D$.
   - (ii) If $a$ is an integer, then the function sending $x$ to the remainder of $x + a$ on division by $n$ is an isomorphism from $\operatorname{Cyc}(n, D)$ to itself.
   - (iii) If $u$ and $u'$ are integers with $uu' \equiv 1 \pmod n$ and $D'$ is the set of the remainders of $du$ on division by $n$ for $d \in D$, then $D'$ satisfies the same assumptions as $D$, and the function sending $x$ to the remainder of $ux$ on division by $n$ is an isomorphism from $\operatorname{Cyc}(n, D)$ to $\operatorname{Cyc}(n, D')$.
   - (iv) If there are no $d, e \in D$ such that the remainder of $d + e$ on division by $n$ belongs to $D$, then $\omega(\operatorname{Cyc}(n, D)) \le 2$.
2. (Four graphs)

   | $n$ | elements of $D$ | $\omega$ | $\alpha$ |
   |---|---|---|---|
   | $5$ | $1$, $4$ | $2$ | $2$ |
   | $8$ | $1$, $4$, $7$ | $2$ | $3$ |
   | $13$ | $1$, $5$, $8$, $12$ | $2$ | $4$ |
   | $17$ | $1$, $2$, $4$, $8$, $9$, $13$, $15$, $16$ | $3$ | $3$ |

   Here $\omega$ and $\alpha$ in the table are $\omega(G)$ and $\alpha(G)$ for $G = \operatorname{Cyc}(n, D)$.
3. (Values of Ramsey numbers)
   $$
   \begin{gathered}
   \operatorname{R}(3, 3) = 6, \quad \operatorname{R}(3, 4) = 9, \\
   \operatorname{R}(3, 5) = 14, \quad \operatorname{R}(4, 4) = 18
   \end{gathered}
   $$

In the proofs we use, for the arithmetic and the order of integers, (Z1) of the entry on prime numbers and the arithmetic rules, (Z5)–(Z7) and (L1)–(L3) of the statement of the well-ordering principle, and we use the fact accepted in the entry on even and odd numbers that no integer is both even and odd.
:::

## 직관

램지 수의 값을 정하려면 두 가지를 해야 합니다. 꼭짓점이 그만큼 있으면 반드시 무리가 생긴다는 것과, 하나 모자라면 무리가 없는 그래프가 있다는 것입니다. 앞의 것은 [[ramsey-number|점화식]]과 [[ramsey-recurrence-parity|그 짝수 경우]]가 해 줍니다. 뒤의 것은 그래프를 하나 내놓아야 합니다.

아무 그래프나 내놓으면 확인할 것이 너무 많습니다. 꼭짓점 $17$개에서 네 개를 고르는 방법만 $2380$가지입니다. 그래서 꼭짓점을 원 위에 고르게 놓고 "몇 칸 떨어졌는가"만으로 인접을 정합니다. 그러면 돌려도 같은 그래프이므로((1)의 (ii)) 무리 하나를 살필 때 꼭짓점 하나를 $0$으로 옮겨 놓고 시작할 수 있습니다.

안정집합은 원 위의 간격으로 봅니다. 꼭짓점 $k$개를 원 위에 놓으면 이웃한 것 사이의 간격이 $k$개 생기고 그 합은 $n$입니다. $1$이 $D$에 있으면 간격은 모두 $2$ 이상이어야 합니다. $n = 8$에서 네 개를 놓으면 간격이 모두 $2$일 수밖에 없는데, 그러면 두 칸 건너의 꼭짓점과 차가 $4$가 되어 인접합니다.

$n = 17$인 그래프에는 특별한 대칭이 하나 더 있습니다. 모든 꼭짓점에 $3$을 곱하면 인접한 쌍과 인접하지 않은 쌍이 통째로 바뀝니다. 그래서 $\omega$와 $\alpha$가 같고, 한쪽만 확인하면 됩니다.

## 증명

:::idea
(1)은 나머지의 계산이다. (2)에서 $\omega \le 2$는 $D$의 두 원소의 합을 모두 적어 확인하고, 안정집합의 크기는 원 위의 간격의 합이 $n$이라는 것으로 누른다. $n = 17$에서는 평행이동과 $2$를 곱하는 동형사상으로 네 꼭짓점 가운데 둘을 $0$과 $1$로 옮긴다. (3)의 상한은 점화식, 하한은 (2)의 그래프이다.
:::

:::hint
$n = 13$에서 안정집합 다섯의 간격은 모두 $2$ 이상이고 $5$가 아니며 합이 $13$입니다. 간격에서 $2$씩 뺀 다섯 수의 합은 $3$이고, 그 가운데 $1$인 것이 있어야 합니다. 이웃한 두 간격의 합도 $5$일 수 없습니다.
:::

:::proof
정수 $z$를 $n$으로 나눈 나머지를 $\rho(z)$로 쓴다($n$은 문맥에서 정해진다). [[residues-modulo-n|법 n에 대한 나머지]]의 (1)과 (2)에 의해 $\rho(z) \equiv z \pmod n$이고, $\rho(z) = \rho(w)$인 것은 정확히 $z \equiv w \pmod n$일 때이며, $0 \le z \le n - 1$이면 $\rho(z) = z$이다. 합동끼리의 합, 차, 곱은 [[congruence-arithmetic|합동의 산술]]의 1, 4, 2에 의해 합동이다. "동질의 (n)"은 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 (n)이다. 꼭짓점 집합을 $V = \{0, \dots, n - 1\}$로 쓴다.

**(1)의 증명.** (i) $x \ne y$이고 $x, y \in V$이다. $x > y$이면 $1 \le x - y \le n - 1$이므로 $\rho(x - y) = x - y$이고, $y - x \equiv n - (x - y) \pmod n$이며 $1 \le n - (x - y) \le n - 1$이므로 $\rho(y - x) = n - (x - y)$이다. $D$의 가정을 두 번 쓰면 $x - y \in D$인 것은 정확히 $n - (x - y) \in D$일 때이다. $x < y$일 때는 $x$와 $y$를 바꾼다.

(ii) $\tau(x) = \rho(x + a)$라 하자. $\tau(x) = \tau(y)$이면 $x \equiv y \pmod n$이고 $x, y \in V$이므로 $x = \rho(x) = \rho(y) = y$이다. $z \in V$이면 $x = \rho(z - a)$에서 $\tau(x) = \rho(z) = z$이다. 따라서 $\tau$는 $V$에서 $V$로의 전단사이다. $\tau(x) - \tau(y) \equiv x - y \pmod n$이므로 $\rho(\tau(x) - \tau(y)) = \rho(x - y)$이고, 서로 다른 $x$, $y$가 인접하는 것은 정확히 $\tau(x)$, $\tau(y)$가 인접할 때이다.

(iii) $\mu(x) = \rho(ux)$, $\mu'(x) = \rho(u'x)$라 하면 $\mu'(\mu(x)) \equiv u'ux \equiv x \pmod n$이므로 $\mu'(\mu(x)) = x$이고, 같은 방법으로 $\mu(\mu'(x)) = x$이다. 따라서 $\mu : V \to V$는 전단사이고 $\mu(0) = 0$이다. $D' = \{\mu(d) : d \in D\}$이므로 $D' \subseteq \{1, \dots, n - 1\}$이고, $\rho(u(n - d)) = \rho(-ud) = n - \mu(d)$이므로 $D'$도 가정을 만족한다. 서로 다른 $x, y \in V$에 대하여 $\mu(x) - \mu(y) \equiv u \rho(x - y) \pmod n$이므로 $\rho(\mu(x) - \mu(y)) = \mu(\rho(x - y))$이다. $\mu$가 단사이므로 이 수가 $D'$에 속하는 것은 정확히 $\rho(x - y) \in D$일 때이다.

(iv) $\omega(\operatorname{Cyc}(n, D)) \ge 3$이면 동질의 (1)의 (iii)에 의해 서로 인접한 서로 다른 세 꼭짓점 $x$, $y$, $z$가 있다. $d = \rho(x - y)$, $e = \rho(y - z)$는 $D$의 원소이고, $d + e \equiv x - z \pmod n$이므로 $\rho(d + e) = \rho(x - z) \in D$이다. 이것은 가정에 어긋난다.

**안정집합의 간격.** $k \ge 3$이고 $S$가 $\operatorname{Cyc}(n, D)$의 원소가 $k$개인 안정집합이라 하자. 원소를 작은 것부터 $x_1 < x_2 < \cdots < x_k$로 쓰고
$$
\begin{gathered}
g_i = x_{i + 1} - x_i \quad (1 \le i \le k - 1), \\
g_k = n + x_1 - x_k
\end{gathered}
$$
로 둔다. 첨자는 원을 따라 읽어 $g_{k + 1} = g_1$, $g_{k + 2} = g_2$처럼 쓴다. 그러면 다음이 성립한다.

(가) $g_1 + \cdots + g_k = n$이고 모든 $g_i$는 $1$ 이상이다. $g_i \notin D$이고 $g_i + g_{i + 1} \notin D$이다.

첫 문장은 정의에서 나온다($x_k - x_1 \le n - 1$이므로 $g_k \ge 1$이다). $g_i$는 $S$의 서로 다른 두 원소의 차와 법 $n$으로 합동이다. $k \ge 3$이므로 $g_i + g_{i + 1}$도 서로 다른 두 원소의 차와 합동이다. 두 수에 들지 않은 간격이 하나 이상 남으므로 $g_i$와 $g_i + g_{i + 1}$은 $1$ 이상 $n - 1$ 이하이고, 따라서 그 차를 $n$으로 나눈 나머지와 같다. $S$의 서로 다른 두 원소는 인접하지 않으므로 이 나머지들은 $D$에 속하지 않는다.

**(2)의 증명.** 네 경우 모두 $D$가 "$d \in D$이면 $n - d \in D$"를 만족한다는 것은 $1 + 4 = 5$; $1 + 7 = 4 + 4 = 8$; $1 + 12 = 5 + 8 = 13$; $1 + 16 = 2 + 15 = 4 + 13 = 8 + 9 = 17$에서 보인다. $1 \in D$이므로 $0$과 $1$은 인접하고 $\omega \ge 2$이다.

*$n = 5$.* $D$의 두 원소의 합의 나머지는 $1 + 1$에서 $2$, $1 + 4$에서 $0$, $4 + 4$에서 $3$이고 모두 $D$에 없다. (1)의 (iv)에 의해 $\omega = 2$이다. $2 \notin D$이므로 $\{0, 2\}$는 안정집합이다. 원소가 $3$개인 안정집합이 있으면 (가)에 의해 간격 셋이 모두 $2$ 이상이고 합이 $5$인데, $2 + 2 + 2 = 6 > 5$이므로 어긋난다. 동질의 (1)의 (iii)에 의해 $\alpha = 2$이다.

*$n = 8$.* 두 원소의 합의 나머지는 $1 + 1$, $1 + 4$, $1 + 7$, $4 + 4$, $4 + 7$, $7 + 7$에서 차례로 $2, 5, 0, 0, 3, 6$이고 모두 $D$에 없으므로 $\omega = 2$이다. $\{0, 2, 5\}$의 차는 $2, 3, 5$이고 모두 $D$에 없으므로 안정집합이다. 원소가 $4$개인 안정집합이 있으면 간격 넷이 모두 $2$ 이상이고 합이 $8$이므로 모두 $2$이다. 그러면 $g_1 + g_2 = 4 \in D$가 되어 (가)에 어긋난다. 따라서 $\alpha = 3$이다.

*$n = 13$.* 두 원소의 합의 나머지는 다음과 같고 모두 $D = \{1, 5, 8, 12\}$에 없으므로 $\omega = 2$이다.

| $+$ | $1$ | $5$ | $8$ | $12$ |
|---|---|---|---|---|
| $1$ | $2$ | $6$ | $9$ | $0$ |
| $5$ | $6$ | $10$ | $0$ | $4$ |
| $8$ | $9$ | $0$ | $3$ | $7$ |
| $12$ | $0$ | $4$ | $7$ | $11$ |

$\{0, 2, 4, 6\}$의 차는 $2, 4, 6$뿐이고 모두 $D$에 없으므로 안정집합이다. 원소가 $5$개인 안정집합이 있다고 하자. (가)에 의해 간격 $g_1, \dots, g_5$는 모두 $2$ 이상이고 $5$가 아니며 합이 $13$이다. $h_i = g_i - 2$로 두면 $h_i \ge 0$이고 $h_1 + \cdots + h_5 = 3$이며 $h_i \ne 3$이므로 $h_i$는 $0$, $1$, $2$ 가운데 하나이다. 모두 $0$이나 $2$이면 합이 짝수여서 $3$일 수 없으므로 $h_i = 1$, 곧 $g_i = 3$인 $i$가 있다. $g_{i - 1}$이나 $g_{i + 1}$이 $2$이면 이웃한 두 간격의 합이 $5 \in D$가 되어 (가)에 어긋나므로 $h_{i - 1} \ge 1$이고 $h_{i + 1} \ge 1$이다. 간격이 다섯이므로 $i - 1$, $i$, $i + 1$은 서로 다른 자리이고, 합이 $3$이므로 $h_{i - 1} = h_i = h_{i + 1} = 1$이고 나머지 두 자리에서는 $0$이다. 그러면 $g_{i + 1} = 3$이고 $g_{i + 2} = 2$여서 $g_{i + 1} + g_{i + 2} = 5 \in D$가 되어 (가)에 어긋난다. 따라서 $\alpha = 4$이다.

*$n = 17$.* $\{0, 1, 2\}$의 차는 $1$과 $2$뿐이고 둘 다 $D$에 속하므로 $\omega \ge 3$이다. $\omega \ge 4$라고 가정하고 $S$를 원소가 $4$개인 서로 인접한 꼭짓점의 집합이라 하자. (1)의 (ii)의 동형사상은 서로 인접한 꼭짓점의 집합을 그런 집합으로 보내므로, $z \in S$를 하나 잡아 $a = -z$로 쓰면 $0 \in S$라 해도 된다. $S$의 다른 원소는 모두 $0$과 인접하므로 $D$에 속한다.

$2 \cdot 9 = 18 \equiv 1 \pmod{17}$이므로 (1)의 (iii)을 $u = 2$에 쓸 수 있다. $\mu(x) = \rho(2x)$는
$$
\begin{aligned}
1 &\to 2 \to 4 \to 8 \to 16 \\
&\to 15 \to 13 \to 9 \to 1
\end{aligned}
$$
로 옮기므로 $D' = D$이고, $\mu$는 $\operatorname{Cyc}(17, D)$에서 자신으로의 동형사상이며 $\mu(0) = 0$이다. $S$의 $0$이 아닌 원소 $d$를 하나 잡으면 $d \in D$이므로 $\mu$를 되풀이해 $d$를 $1$로 옮길 수 있다. 따라서 $0, 1 \in S$라 해도 된다. 나머지 두 원소를 $a < b$라 하면 $a, b \in D$이고, $1$과 인접하므로 (1)의 (i)에 의해 $a - 1, b - 1 \in D$이다. $1$이 아닌 $D$의 원소 $2, 4, 8, 9, 13, 15, 16$에서 $1$을 뺀 수는 $1, 3, 7, 8, 12, 14, 15$이고, 이 가운데 $D$에 속하는 것은 $1, 8, 15$이다. 곧 $a, b \in \{2, 9, 16\}$이다. 그런데 $9 - 2 = 7$, $16 - 9 = 7$, $16 - 2 = 14$는 모두 $D$에 없으므로 $a$와 $b$가 인접하지 않아 어긋난다. 따라서 $\omega = 3$이다.

$3 \cdot 6 = 18 \equiv 1 \pmod{17}$이므로 (1)의 (iii)을 $u = 3$에 쓸 수 있다. $D$의 원소 $1, 2, 4, 8, 9, 13, 15, 16$에 $3$을 곱해 $17$로 나눈 나머지는 차례로 $3, 6, 12, 7, 10, 5, 11, 14$이므로 $D' = \{3, 5, 6, 7, 10, 11, 12, 14\}$이고, 이것은 $\{1, \dots, 16\} - D$이다. 따라서 $G = \operatorname{Cyc}(17, D)$의 여그래프 $\overline{G}$는 $\operatorname{Cyc}(17, D')$이고 $G \cong \overline{G}$이다. 동질의 (3)과 (4)의 (i)에 의해 $\alpha(G) = \omega(\overline{G}) = \omega(G) = 3$이다.

**(3)의 증명.** [[ramsey-number|두 색의 램지 수]]의 (3)에 의해 $\operatorname{R}(2, t) = \operatorname{R}(t, 2) = t$이다. 그 항목의 (4)의 (ii)에 의해
$$
\begin{aligned}
\operatorname{R}(3, 3) &\le \operatorname{R}(2, 3) + \operatorname{R}(3, 2) \\
&= 3 + 3 = 6
\end{aligned}
$$
이다. (2)의 $n = 5$인 그래프에서 $\omega < 3$, $\alpha < 3$이므로 그 항목의 (2)의 (ii)에 의해 $5 < \operatorname{R}(3, 3)$이고, $\operatorname{R}(3, 3) = 6$이다.

$\operatorname{R}(2, 4) = 4$와 $\operatorname{R}(3, 3) = 6$은 둘 다 짝수이므로 [[ramsey-recurrence-parity|램지 수의 점화식과 짝홀]]에 의해 $\operatorname{R}(3, 4) \le 4 + 6 - 1 = 9$이다. $n = 8$인 그래프에서 $\omega < 3$, $\alpha < 4$이므로 $8 < \operatorname{R}(3, 4)$이고, $\operatorname{R}(3, 4) = 9$이다.

점화식에 의해 $\operatorname{R}(3, 5) \le \operatorname{R}(2, 5) + \operatorname{R}(3, 4) = 5 + 9 = 14$이다. $n = 13$인 그래프에서 $\omega < 3$, $\alpha < 5$이므로 $13 < \operatorname{R}(3, 5)$이고, $\operatorname{R}(3, 5) = 14$이다.

점화식과 대칭성에 의해 $\operatorname{R}(4, 4) \le \operatorname{R}(3, 4) + \operatorname{R}(4, 3) = 9 + 9 = 18$이다. $n = 17$인 그래프에서 $\omega < 4$, $\alpha < 4$이므로 $17 < \operatorname{R}(4, 4)$이고, $\operatorname{R}(4, 4) = 18$이다.
:::

## 예시와 반례

:::example[꼭짓점이 8개인 그래프를 직접 보기]
$\operatorname{Cyc}(8, \{1, 4, 7\})$에서 $0$의 이웃은 $1, 4, 7$이고, $3$의 이웃은 $2, 4, 7$입니다. 꼭짓점 여덟을 원 위에 놓으면 이웃한 것끼리, 그리고 마주 보는 것끼리 이은 그림입니다. 변은 원둘레의 $8$개와 지름 $4$개를 더해 $12$개입니다. $\{0, 2, 5\}$는 안정집합이고, 여기에 넣을 수 있는 꼭짓점은 더 없습니다. $1$, $4$, $7$은 $0$과, $3$은 $2$와, $6$은 $5$와 인접하기 때문입니다.
:::

:::counterexample[D 를 다르게 고른 경우]
$n = 8$이어도 $D$가 다르면 $\operatorname{R}(3, 4) > 8$을 보여 주지 못할 수 있습니다. $D = \{1, 2, 6, 7\}$이면 $1 + 1 = 2 \in D$이고 $\{0, 1, 2\}$의 차 $1, 2, 1$이 모두 $D$에 속하므로 $\omega \ge 3$입니다. $D = \{1, 7\}$이면 $\{0, 2, 4, 6\}$의 차 $2, 4, 6$이 모두 $D$에 없으므로 $\alpha \ge 4$입니다.
:::

:::remark[더 큰 램지 수]
출처 Grinberg 는 $\operatorname{R}(4, 5) = 25$이고 $43 \le \operatorname{R}(5, 5) \le 46$이라는 것이 알려져 있으며 $\operatorname{R}(5, 5)$의 값은 아직 모른다고 적습니다. 이 사이트는 이 사실들을 증명하지 않습니다.
:::

## 확인 질문

:::check[꼭짓점이 9개인 그래프에 서로 인접한 세 꼭짓점이 없으면 무엇이 있는가?]
원소가 $4$개인 안정집합이 있습니다. $\operatorname{R}(3, 4) = 9$이고 $\omega(G) < 3$이므로 $\alpha(G) \ge 4$입니다.
:::

:::check[n = 17 인 그래프에서 꼭짓점의 차수는 얼마인가? 차수의 어림과 견주면 어떤가?]
$0$의 이웃은 $D$의 원소이므로 차수가 $8$이고, (1)의 (ii)의 동형사상이 $0$을 아무 꼭짓점으로나 보내므로 모든 꼭짓점의 차수가 $8$입니다. [[ramsey-number|두 색의 램지 수]]의 (4)의 (i)은 $\deg_G(v) \le \operatorname{R}(3, 4) - 1 = 8$과 $17 - 1 - \deg_G(v) \le \operatorname{R}(4, 3) - 1 = 8$을 말합니다. 두 어림이 모두 등호입니다.
:::

:::check[R(4, 4) 의 상한 18 도 짝수 경우의 정리로 17 로 줄일 수 있는가?]
없습니다. $\operatorname{R}(3, 4) = \operatorname{R}(4, 3) = 9$는 홀수이므로 그 정리의 가정이 성립하지 않습니다. 실제로 (2)의 $n = 17$인 그래프 때문에 $17$은 $(4, 4)$ 성질을 갖지 않습니다.
:::
