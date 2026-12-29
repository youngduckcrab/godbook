---
title: 단체 다포체의 위 한계 정리
title_en: The Upper Bound Theorem for Simplicial Polytopes
aliases: [위 한계 정리, 상한 정리, 맥멀렌의 위 한계 정리, upper bound theorem, McMullen's upper bound theorem, upper bound theorem for simplicial polytopes]
kind: theorem
field: convex-geometry
msc: ["52B05", "52B11"]
level: undergrad
summary: "차원과 꼭짓점의 수가 정해진 단체 다포체 가운데 면이 가장 많은 것은 순환 다포체이고, 이것은 모든 차원의 면에서 한꺼번에 그렇다. h-벡터의 성분을 하나씩 이항계수로 누르는 것이 증명의 중심이고, 등호가 성립하는 단체 다포체도 정한다."
requires: [strong-induction, binomial-coefficient, binomial-coefficient-identities, number-of-subsets-of-given-size, sum-over-a-finite-set, polytope, face-of-a-polytope, simple-and-simplicial-polytopes, cyclic-polytope, euler-relation-for-polytopes, h-vector-of-a-simplicial-polytope, facet-sums-of-h-vectors]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "7.4 절, p.130; Theorem 7.12 와 Proposition 7.13, p.133; Theorem 7.14 와 Corollary 7.15, p.134"
    checked: original
    note: "(2)는 Theorem 7.14 의 부등식이다. 출처는 그 증명을 싣지 않고 껍질 벗기기(shelling)를 쓰는 증명이 다른 책에 있다고 적는다. 이 항목의 증명은 단순 다포체의 패싯의 합을 쓴다. (4)는 Theorem 7.12 를 단체 다포체로 좁힌 것이고, 출처의 정리는 모든 다포체에 대한 것이다. (5)의 (c)에서 (d)로 가는 것은 Theorem 7.12 의 마지막 문장을 단체 다포체로 좁힌 것이다. Theorem 7.14 의 등호에 대한 문장은 (a)와 (d)에 이어진다. (4)의 패싯의 수의 식은 Corollary 7.15 의 패싯의 식에서 접은 합을 편 꼴이다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.2 절의 다섯째 예 (Cyclic polytope), p.86; 5.3 절, Theorem 5.3.1, p.87"
    checked: original
    note: "두 곳 모두 모든 다포체에 대한 정리를 증명 없이 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$m$, $d$는 자연수이고 $P \subseteq \mathbb{R}^m$은 $\dim P = d$이고 꼭짓점이 $n$개인 [[simple-and-simplicial-polytopes|단체 다포체]]이다. [[polytope|다포체]]의 (3)의 (ii)에 의해 $n \ge d + 1$이다. $\operatorname{ext} P$는 꼭짓점 전체의 집합, $\operatorname{conv}$는 볼록 껍질, 면과 패싯은 [[face-of-a-polytope|다포체의 면]]의 것이다. $f_k(P)$는 [[euler-relation-for-polytopes|다포체의 오일러 관계]]의 것으로 $P$의 $k$차원 면의 개수이고 $f_{-1}(P) = 1$이다. $h_i(P)$는 [[h-vector-of-a-simplicial-polytope|단체 다포체의 h-벡터]]의 성분이다. $C(a, b)$는 [[binomial-coefficient|이항계수]]이다.

$d \ge 2$이면 $T$를 $|T| = n$인 $\mathbb{R}$의 유한 부분집합이라 하고(예를 들어 $T = \{1, \dots, n\}$), $C_d(T)$를 [[cyclic-polytope|순환 다포체]]라 하자. $C_d(T)$는 꼭짓점이 $n$개인 $d$차원 단체 다포체이다. $0 \le i \le d$이면 $i$와 $d - i$ 가운데 크지 않은 것을 $i^{\ast}$로 쓴다.

1. (이항계수의 등식) $a$, $q$가 $0$ 이상인 정수이고 $0 \le k \le a$이면
   $$
   \begin{aligned}
   &\sum_{i=0}^{k} C(a - i, k - i)\,C(q + i, i) \\
   &\quad = C(a + q + 1, k)
   \end{aligned}
   $$
   이다.
2. ($h$-벡터의 위 한계) 모든 $i \in \{0, 1, \dots, d\}$에서
   $$
   h_i(P) \le C(n - d - 1 + i, i)
   $$
   이다.
3. (순환 다포체의 $h$-벡터) $d \ge 2$이면 모든 $i \in \{0, 1, \dots, d\}$에서
   $$
   \begin{aligned}
   h_i(P) &\le h_i(C_d(T)) \\
   &= C(n - d - 1 + i^{\ast}, i^{\ast})
   \end{aligned}
   $$
   이다.
4. (**위 한계 정리**) $d \ge 2$이면 모든 $k \in \{0, 1, \dots, d - 1\}$에서
   $$
   f_k(P) \le f_k(C_d(T))
   $$
   이다. 특히 $P$의 패싯은 $\sum_{i=0}^{d} C(n - d - 1 + i^{\ast}, i^{\ast})$개 이하이다.
5. (등호) $d \ge 2$이고 $r$가 $\tfrac{d}{2}$ 이하인 가장 큰 정수라 하자. 다음 넷은 서로 같은 조건이다.
   - (a) $h(P) = h(C_d(T))$이다.
   - (b) 모든 $k \in \{0, 1, \dots, d - 1\}$에서 $f_k(P) = f_k(C_d(T))$이다.
   - (c) $f_{k-1}(P) = f_{k-1}(C_d(T))$이고 $r \le k \le d$인 정수 $k$가 있다.
   - (d) $S \subseteq \operatorname{ext} P$이고 $1 \le |S| \le r$이면 $\operatorname{conv} S$는 $P$의 면이다.
:::

:::english
$m$ and $d$ are natural numbers and $P \subseteq \mathbb{R}^m$ is a simplicial polytope with $\dim P = d$ and $n$ vertices. By (3)(ii) of the entry on polytopes, $n \ge d + 1$. $\operatorname{ext} P$ is the set of all vertices, $\operatorname{conv}$ is the convex hull, and faces and facets are those of the entry on faces of a polytope. $f_k(P)$, from the entry on Euler's relation for polytopes, is the number of $k$-dimensional faces of $P$, and $f_{-1}(P) = 1$. $h_i(P)$ are the entries of the $h$-vector of a simplicial polytope. $C(a, b)$ is a binomial coefficient.

If $d \ge 2$, let $T$ be a finite subset of $\mathbb{R}$ with $|T| = n$ (for example $T = \{1, \dots, n\}$) and let $C_d(T)$ be the cyclic polytope. It is a $d$-dimensional simplicial polytope with $n$ vertices. For $0 \le i \le d$ we write $i^{\ast}$ for the smaller of $i$ and $d - i$ (their common value if they are equal).

1. (A binomial identity) If $a$, $q$ are integers $\ge 0$ and $0 \le k \le a$, then
   $$
   \begin{aligned}
   &\sum_{i=0}^{k} C(a - i, k - i)\,C(q + i, i) \\
   &\quad = C(a + q + 1, k).
   \end{aligned}
   $$
2. (Bound for the $h$-vector) For all $i \in \{0, 1, \dots, d\}$,
   $$
   h_i(P) \le C(n - d - 1 + i, i).
   $$
3. ($h$-vector of a cyclic polytope) If $d \ge 2$, then for all $i \in \{0, 1, \dots, d\}$
   $$
   \begin{aligned}
   h_i(P) &\le h_i(C_d(T)) \\
   &= C(n - d - 1 + i^{\ast}, i^{\ast}).
   \end{aligned}
   $$
4. (**Upper bound theorem**) If $d \ge 2$, then for all $k \in \{0, 1, \dots, d - 1\}$
   $$
   f_k(P) \le f_k(C_d(T)).
   $$
   In particular $P$ has at most $\sum_{i=0}^{d} C(n - d - 1 + i^{\ast}, i^{\ast})$ facets.
5. (Equality) Let $d \ge 2$ and let $r$ be the largest integer with $r \le \tfrac{d}{2}$. The following four conditions are equivalent.
   - (a) $h(P) = h(C_d(T))$.
   - (b) $f_k(P) = f_k(C_d(T))$ for all $k \in \{0, 1, \dots, d - 1\}$.
   - (c) There is an integer $k$ with $r \le k \le d$ and $f_{k-1}(P) = f_{k-1}(C_d(T))$.
   - (d) If $S \subseteq \operatorname{ext} P$ and $1 \le |S| \le r$, then $\operatorname{conv} S$ is a face of $P$.
:::

## 직관

차원과 꼭짓점의 수를 정해 놓고 면을 되도록 많이 만들려고 합니다. 모서리를 많게 하려다 패싯이 줄어들지는 않을까요? 이 정리는 그런 갈등이 없다고 말합니다. 순환 다포체 하나가 모든 차원에서 동시에 가장 많은 면을 가집니다.

면의 수 $f_k$를 직접 누르려고 하면 차원끼리 얽혀서 어렵습니다. $h$-벡터로 바꾸면 얽힘이 풀립니다. 물건값이 부품값의 합이고 부품마다 개수가 음수가 아니라면, 부품값을 하나하나 누르는 것만으로 물건값이 눌립니다. $h_i$가 부품값이고, $f_k$를 $h_i$로 적는 식의 계수가 부품의 개수입니다.

부품값을 누르는 도구는 [[facet-sums-of-h-vectors|패싯의 h-벡터의 합]]의 부등식입니다. $h_0 = 1$에서 시작해 $h_1, h_2, \dots$를 차례로 누르면 이항계수가 나옵니다. $i$가 $\tfrac{d}{2}$를 넘으면 이 한계는 느슨해지지만, 대칭 $h_i = h_{d-i}$가 있으므로 앞쪽 절반의 한계만 쓰면 됩니다. 순환 다포체는 바로 그 앞쪽 절반에서 한계에 닿습니다. 꼭짓점을 $\tfrac{d}{2}$개까지 어떻게 골라도 면이 되기 때문입니다.

이 항목은 단체 다포체만 다룹니다. 단체 다포체가 아닌 다포체에서도 (4)의 부등식이 성립한다는 것이 알려져 있고, 맥멀렌이 1970년에 증명했습니다. 출처 두 곳이 그 정리를 증명 없이 적습니다. 일반적인 다포체에서 단체 다포체로 넘어가는 단계는 여기서 다루지 않고, 아래의 증명도 그 경우에는 쓸 수 없습니다.

## 증명

:::idea
단체 다포체를 뒤집은 단순 다포체는 패싯이 $n$개이고 $h$-벡터가 같다. 거기서 $(i + 1)\,h_{i+1} \le (n - d + i)\,h_i$이고, 이항계수 $C(n - d - 1 + i, i)$는 같은 식을 등호로 만족한다. 순환 다포체는 작은 면의 수가 이항계수라서 (1)로 $h$-벡터를 읽을 수 있다.
:::

:::hint
$g_i = C(n - d - 1 + i, i)$로 두면 $(i + 1)\,g_{i+1}$과 $(n - d + i)\,g_i$는 어떤 관계입니까?
:::

:::hint
(3)에서 $i > \tfrac{d}{2}$이면 (2)를 $i$에 쓰지 말고 $d - i$에 써 봅시다.
:::

:::hint
(5)의 (c)에서 $f_{k-1}(C_d(T)) - f_{k-1}(P)$를 $h$-벡터의 차로 적으면 모든 항이 $0$ 이상입니다. 합이 $0$이면 항은 어떻습니까?
:::

:::proof
합은 [[sum-over-a-finite-set|유한집합 위의 합]]이다.

**(1)의 증명.** $a + q$에 대한 [[strong-induction|강한 귀납법]]을 쓴다. $k = 0$이면 양쪽이 $1$이다. $q = 0$이면 $C(q + i, i) = 1$이고, 이항계수의 (3)에 의해 왼쪽은 $\sum_{i=0}^{k} C(a - i, a - k) = \sum_{j=a-k}^{a} C(j, a - k)$이다. [[binomial-coefficient-identities|이항계수의 항등식]]의 (2)에 의해 이것은 $C(a + 1, a - k + 1) = C(a + 1, k)$이다.

$k \ge 1$이고 $q \ge 1$이라 하자. 그러면 $a \ge 1$이다. 이항계수의 파스칼 규칙에 의해 모든 $i \ge 0$에서
$$
\begin{aligned}
C(q + i, i) &= C(q - 1 + i, i) \\
&\quad + C(q + i - 1, i - 1)
\end{aligned}
$$
이다. 왼쪽 합에 넣으면 두 합으로 갈라진다. 첫째 합은 $a$, $q - 1$, $k$에 대한 귀납 가정에 의해 $C(a + q, k)$이다. 둘째 합은 $i = 0$인 항이 $0$이고, $j = i - 1$로 바꾸면
$$
\sum_{j=0}^{k-1} C(a - 1 - j, k - 1 - j)\,C(q + j, j)
$$
이다. $0 \le k - 1 \le a - 1$이므로 $a - 1$, $q$, $k - 1$에 대한 귀납 가정에 의해 $C(a + q, k - 1)$이다. 파스칼 규칙에 의해 둘의 합은 $C(a + q + 1, k)$이다.

**(2)의 증명.** 단체 다포체의 h-벡터의 (3)에 의해 $d$차원 단순 다포체 $P'$이 있어 모든 $i$에서 $h_i(P) = h_i(P')$이고 $f_{d-1}(P') = f_0(P) = n$이다. 곧 $P'$의 패싯은 $n$개이다. $i$에 대한 귀납법을 쓴다. $i = 0$이면 단체 다포체의 h-벡터의 (4)에 의해 $h_0(P) = 1 = C(n - d - 1, 0)$이다. $0 \le i \le d - 1$이고 $h_i(P) \le C(n - d - 1 + i, i)$라 하자. $n - d + i \ge 1$이므로 패싯의 h-벡터의 합의 (3)과 귀납 가정, 이항계수의 (4)에 의해
$$
\begin{aligned}
&(i + 1)\,h_{i+1}(P) \\
&\quad \le (n - d + i)\,h_i(P) \\
&\quad \le (n - d + i)\,C(n - d - 1 + i, i) \\
&\quad = (i + 1)\,C(n - d + i, i + 1)
\end{aligned}
$$
이다. $i + 1 > 0$으로 나누면 $i + 1$일 때의 부등식이다.

**(3)의 증명.** $Q = C_d(T)$라 하자. 순환 다포체의 (3)에 의해 $Q$는 꼭짓점이 $n$개인 $d$차원 단체 다포체이다. $r$를 $\tfrac{d}{2}$ 이하인 가장 큰 정수라 하고 $g_i = C(n - d - 1 + i, i)$로 두자. $1 \le k \le r$이면 순환 다포체의 (4)에 의해 $f_{k-1}(Q) = C(n, k)$이고, $k = 0$이면 $f_{-1}(Q) = 1 = C(n, 0)$이다. $a = d$, $q = n - d - 1$인 (1)에 의해 모든 $k \in \{0, \dots, r\}$에서
$$
\begin{aligned}
f_{k-1}(Q) &= C(n, k) \\
&= \sum_{i=0}^{k} C(d - i, k - i)\,g_i
\end{aligned}
$$
이다. 단체 다포체의 h-벡터의 (1)의 둘째 문장에 의해 $0 \le i \le r$이면 $h_i(Q) = g_i$이다.

$0 \le i \le d$이면 $i^{\ast}$는 정수이고 $i^{\ast} \le \tfrac{d}{2}$이므로 $i^{\ast} \le r$이다. 단체 다포체의 h-벡터의 (4)의 대칭에 의해 $h_i(Q) = h_{i^{\ast}}(Q) = g_{i^{\ast}}$이고, 같은 대칭과 (2)에 의해 $h_i(P) = h_{i^{\ast}}(P) \le g_{i^{\ast}}$이다.

**(4)의 증명.** $0 \le k \le d$이면 단체 다포체의 h-벡터의 (1)에 의해
$$
\begin{aligned}
&f_{k-1}(Q) - f_{k-1}(P) \\
&\quad = \sum_{i=0}^{k} C(d - i, k - i) \\
&\qquad\qquad \cdot \bigl(h_i(Q) - h_i(P)\bigr) \qquad \text{(가)}
\end{aligned}
$$
이다. $0 \le i \le k \le d$이면 $0 \le k - i \le d - i$이므로 이항계수의 (2)에 의해 계수 $C(d - i, k - i)$는 $1$ 이상이다. (3)에 의해 $h_i(Q) - h_i(P) \ge 0$이므로 (가)의 값은 $0$ 이상이다. $k$를 $1$부터 $d$까지 움직이면 첫 문장이다. 패싯의 수에 대한 문장은 $k = d$인 경우이다. 단체 다포체의 h-벡터의 (4)에 의해 $f_{d-1}(Q) = \sum_{i=0}^{d} h_i(Q)$이고, 여기에 (3)을 넣는다.

**(5)의 증명.** (a)이면 (가)에 의해 (b)이다. $r \le d$이고 $d \ge 1$이므로 $k = d$로 잡으면 (b)에서 (c)가 나온다.

(c)를 가정한다. (가)의 값이 $0$이고 모든 항이 $0$ 이상이므로 모든 항이 $0$이다. 계수가 $1$ 이상이므로 $0 \le i \le k$이면 $h_i(P) = h_i(Q)$이다. $0 \le i \le d$이면 $i^{\ast} \le r \le k$이므로 대칭에 의해 $h_i(P) = h_{i^{\ast}}(P) = h_{i^{\ast}}(Q) = h_i(Q)$이다. 따라서 (a)이다.

(a)를 가정하고 $S \subseteq \operatorname{ext} P$, $|S| = k$, $1 \le k \le r$라 하자. (가)와 순환 다포체의 (4)에 의해 $f_{k-1}(P) = f_{k-1}(Q) = C(n, k)$이다. $k \le r < d$이므로 $P$의 $(k - 1)$차원 면은 진면이고, 단순 다포체와 단체 다포체의 (4)의 (ii)에 의해 그 꼭짓점은 $k$개이다. 면은 그 꼭짓점들의 볼록 껍질이므로, $(k - 1)$차원 면 $F$를 $F \cap \operatorname{ext} P$로 보내는 함수는 $(k - 1)$차원 면 전체에서 원소가 $k$개인 $\operatorname{ext} P$의 부분집합 전체로의 단사이다. [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 두 집합의 원소의 수가 $C(n, k)$로 같으므로 이 함수는 전단사이다. 따라서 $S = F \cap \operatorname{ext} P$인 면 $F$가 있고 $\operatorname{conv} S = F$이다. 이것이 (d)이다.

(d)를 가정한다. $1 \le k \le r$이라 하자. $S \subseteq \operatorname{ext} P$이고 $|S| = k$이면 $F = \operatorname{conv} S$는 면이다. $F$의 꼭짓점은 모두 $S$의 점이고([[polytope|다포체]]의 (1)의 (ii)), $S$의 점은 $F$에 드는 $P$의 꼭짓점이므로 $F$의 꼭짓점이다. 따라서 $F \cap \operatorname{ext} P = S$이다. $k < d + 1 \le n$이므로 $F$는 $P$가 아니고, 단순 다포체와 단체 다포체의 (4)의 (ii)에 의해 $\dim F = k - 1$이다. 서로 다른 $S$는 서로 다른 면을 주므로 $f_{k-1}(P) \ge C(n, k) = f_{k-1}(Q)$이고, (4)에 의해 등호이다. $k = r$인 경우가 (c)이다. $d \ge 2$이므로 $r \ge 1$이다.
:::

## 예시와 반례

:::example[3차원에서는 늘 등호이다]
$d = 3$이면 $r = 1$이고, 꼭짓점 하나는 늘 면이므로 (5)의 (d)가 언제나 성립합니다. 따라서 꼭짓점이 $n$개인 $3$차원 단체 다포체는 모두 면의 수가 순환 다포체와 같습니다. $h$-벡터는 $(1, n - 3, n - 3, 1)$이고 패싯은 $2n - 4$개입니다. $d = 2$일 때도 $r = 1$이고, 꼭짓점이 $n$개인 볼록다각형의 변은 $n$개입니다.
:::

:::example[4차원에서 꼭짓점이 여섯 개일 때]
$d = 4$, $n = 6$이면 $n - d - 1 = 1$이고 (3)의 한계는 차례로 $C(1, 0) = 1$, $C(2, 1) = 2$, $C(3, 2) = 3$, $2$, $1$입니다. 따라서 꼭짓점이 $6$개인 $4$차원 단체 다포체의 패싯은 $1 + 2 + 3 + 2 + 1 = 9$개 이하이고, 순환 다포체에서 $9$개입니다.
:::

:::counterexample[꼭짓점의 수만 같아서는 등호가 되지 않는다]
(5)의 (c)에서 $r \le k$를 뺄 수 없습니다. $4$차원 [[polytope-face-examples|교차다포체]]는 꼭짓점이 $8$개인 단체 다포체이므로 $|T| = 8$인 $C_4(T)$와 견줍니다. $k = 1$이면 $f_0$은 둘 다 $8$로 같지만 $r = 2$보다 작은 $k$입니다. 교차다포체의 모서리는 $4 \cdot C(4, 2) = 24$개이고, $C_4(T)$의 모서리는 $C(8, 2) = 28$개입니다. 교차다포체에서 $e_1$과 $-e_1$은 모서리로 이어지지 않으므로 (d)도 성립하지 않습니다.
:::

## 역사와 맥락

갈리에의 강의록(출처의 7.4절)은 순환 다포체가 면의 수를 가장 크게 한다는 주장을 모츠킨이 1957년에 내놓아 위 한계 추측으로 불렸고, 맥멀렌이 1970년에 껍질 벗기기를 써서 증명했다고 적습니다.

## 확인 질문

:::check[4차원에서 꼭짓점이 아홉 개일 때의 패싯]
$4$차원 단체 다포체의 꼭짓점이 $9$개입니다. 패싯은 많아야 몇 개입니까?

---

$27$개입니다. $n - d - 1 = 4$이므로 (3)의 한계는 $1$, $C(5, 1) = 5$, $C(6, 2) = 15$, $5$, $1$이고 합은 $27$입니다. 순환 다포체가 이 수를 가집니다.
:::

:::check[꼭짓점이 가장 적은 경우]
$n = d + 1$이면 (2)는 무엇을 말합니까? 등호가 성립합니까?

---

$C(i, i) = 1$이므로 모든 $h_i(P) \le 1$이라고 말합니다. 꼭짓점이 $d + 1$개인 $d$차원 다포체는 기하적 단체이고, 기하적 단체의 $h$-벡터의 성분은 모두 $1$이므로 모든 $i$에서 등호가 성립합니다.
:::
