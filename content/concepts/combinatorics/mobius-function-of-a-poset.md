---
title: 부분순서집합의 뫼비우스 함수
title_en: Möbius Function of a Partially Ordered Set
aliases: [부분순서집합의 뫼비우스 함수, 입사대수의 뫼비우스 함수, Möbius function of a poset, Mobius function of a partially ordered set]
kind: definition
field: combinatorics
msc: ["06A07"]
level: undergrad
summary: 유한 부분순서집합의 제타 함수의 역원을 뫼비우스 함수라 한다. 이것은 구간의 한쪽 끝을 고정하고 더하면 0 이 된다는 조건으로 하나로 정해지며, 두 원소 사이의 구간만으로 값이 정해진다. 바로 위에서 덮는 두 원소에서 값은 −1 이고, 사슬에서는 그보다 멀리 떨어지면 0 이다.
requires: [set, subset, set-operations, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, partial-order, chain-and-initial-segment, order-preserving-map, prime-number, well-ordering-principle, strong-induction, ring, ring-examples, field, sum-over-a-finite-set-in-an-abelian-group, covering-relation-and-hasse-diagram, incidence-algebra]
proof: full
sources:
  - ref: godsil-introduction-to-the-moebius-function
    loc: "1 Posets and Matrices 의 뫼비우스 함수의 정의, p.3; 2 Möbius Inversion, Lemma 2.2 와 그다음의 식, 사슬의 값, p.4; 5 Posets and Chains 에서 거꾸로 된 순서의 뫼비우스 함수, p.8"
    checked: original
    note: "뫼비우스 함수를 제타 행렬의 역행렬로 정하고, Lemma 2.2 에서 점화식을, 이어서 사슬의 값을 적는다. Lemma 2.2 의 인쇄된 식은 값이 1 인 줄의 조건을 a = n 으로, 마지막 줄의 합의 범위를 x ≤ b 로 적고, 증명은 a = b 인 경우와 x < b 인 범위의 합으로 끝난다. 이 항목의 (1)의 점화식은 증명의 끝 식처럼 끝점 y 를 뺀 범위로 적었다. 8쪽의 거꾸로 된 순서에 관한 문장은 (3)의 (iii)이다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "4.5.1 의 (19), (20), Theorem 4.5.1 의 1, p.70; 4.5.3 The incidence algebra, p.74"
    checked: original
    note: "(19)와 (20)은 (1)의 두 합의 조건이고, Theorem 4.5.1 의 1 은 사슬의 값으로 (4)에 해당한다. 4.5.3 에서 뫼비우스 함수가 제타 함수의 역원임을 적는다."
  - ref: mathlib4-matroids-and-order
    loc: "Mathlib/Combinatorics/Enumerative/IncidenceAlgebra.lean:374–402 (mu 의 점화식과 구간 위의 합), 472–499 (제타 함수와의 곱), 508 (거꾸로 된 순서)"
    checked: original
    note: "점화식으로 mu 를 정하고 제타 함수와의 곱이 단위원임을 증명한다. 이 항목은 거꾸로 제타 함수의 역원으로 정하고 점화식을 끌어낸다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 작은 경우를 프로그램으로 전수 확인하고 설명 글의 거짓 문장과 출처 메모를 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
[[set|집합]]과 [[subset|부분집합]], [[set-operations|차집합]], [[function|함수]]는 각 항목의 것이고, [[finite-set|유한집합]] $A$의 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 부분순서집합, 엄격한 부분 $\prec$, 비교 가능, 제한한 순서, 거꾸로 된 순서 $(P, \succeq)$는 [[partial-order|부분순서와 전순서]], 사슬은 [[chain-and-initial-segment|사슬과 시작 마디]], 순서동형사상은 [[order-preserving-map|순서를 지키는 함수와 순서동형]], 유한 부분순서집합과 $x \lessdot y$는 [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]]의 것이다. 구간 $[x, y]$, $\operatorname{Inc}(P, R)$, $\delta_P$, $\zeta_P$는 [[incidence-algebra|입사대수]], 가역원과 역원은 [[field|가역원과 체]], 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이고, 여기서 합은 모두 덧셈군 $(\mathbb{Z}, +)$에서의 합이다. 아래에서 $(P, \preceq)$는 공집합이 아닌 유한 부분순서집합이다.

**뫼비우스 함수.** 단위원을 갖는 가환환 $\mathbb{Z}$([[ring-examples|환의 예]]의 (1))에 대하여 $\zeta_P \in \operatorname{Inc}(P, \mathbb{Z})$는 모든 $x \in P$에서 $\zeta_P(x, x) = 1$이므로 입사대수의 (3)의 (i)에 의해 가역원이다. 그 역원을 $\mu_P \in \operatorname{Inc}(P, \mathbb{Z})$로 쓰고 $P$의 **뫼비우스 함수**(Möbius function)라 한다. $\mu_P(x, y)$는 $x \preceq y$인 $x, y \in P$에서 정해지는 정수이다. 자연수 하나에 정수를 대응시키는 정수론의 뫼비우스 함수와 구별하려고 아래 첨자 $P$와 두 인수를 늘 적는다.

다음이 성립한다.

1. (합의 조건)
   - (i) $x \preceq y$인 모든 $x, y \in P$에서
     $$
     \begin{aligned}
     &\sum_{z \in [x, y]} \mu_P(x, z) \\
     &\quad = \sum_{z \in [x, y]} \mu_P(z, y) \\
     &\quad = \begin{cases} 1 & x = y \\ 0 & x \ne y \end{cases}
     \end{aligned}
     $$
     이다. 따라서 $\mu_P(x, x) = 1$이고, $x \prec y$이면 $\mu_P(x, y) = -\sum_{z \in [x, y] - \{y\}} \mu_P(x, z)$이다.
   - (ii) (유일성) $u \in \operatorname{Inc}(P, \mathbb{Z})$라 하자. $x \preceq y$인 모든 $x, y \in P$에서 $\sum_{z \in [x, y]} u(x, z)$가 $x = y$이면 $1$이고 $x \ne y$이면 $0$이면 $u = \mu_P$이다. $\sum_{z \in [x, y]} u(z, y)$에 대해 같은 조건이 성립할 때도 $u = \mu_P$이다.
2. (짧은 구간의 값) $x, y \in P$이고 $x \prec y$라 하자. $[x, y] - \{x, y\}$의 원소가 $k$개이고 그 가운데 서로 다른 어느 두 원소도 비교 가능하지 않으면 $\mu_P(x, y) = k - 1$이다. 특히 $x \lessdot y$이면 $\mu_P(x, y) = -1$이다.
3. (구간만으로 정해진다)
   - (i) $Q \subseteq P$이고 $x, y \in Q$, $x \preceq y$이며 $[x, y] \subseteq Q$이면, 제한한 순서 $(Q, \preceq)$에 대하여 $\mu_Q(x, y) = \mu_P(x, y)$이다.
   - (ii) $\varphi$가 $P$에서 유한 부분순서집합 $P'$으로의 순서동형사상이면 $x \preceq y$인 모든 $x, y \in P$에서 $\mu_{P'}(\varphi(x), \varphi(y)) = \mu_P(x, y)$이다.
   - (iii) 거꾸로 된 순서 $(P, \succeq)$를 $P^{\mathrm{op}}$로 쓰면, $x \preceq y$인 모든 $x, y \in P$에서 $\mu_{P^{\mathrm{op}}}(y, x) = \mu_P(x, y)$이다.
4. (사슬인 구간) $x \preceq y$이고 $[x, y]$가 사슬이면, $\mu_P(x, y)$는 $x = y$일 때 $1$, $x \lessdot y$일 때 $-1$, 그 밖의 경우에 $0$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을 쓴다.
:::

:::english
Sets, subsets, differences and functions are as in their entries, and the number of elements $|A|$ of a finite set $A$ is as in the entry on its uniqueness. Partially ordered sets, the strict part $\prec$, comparability, restricted orders and the reversed order $(P, \succeq)$ are as in the entry on partial and total orders, chains as in the entry on chains and initial segments, order isomorphisms as in the entry on order-preserving maps, and finite partially ordered sets and $x \lessdot y$ as in the entry on the covering relation and Hasse diagrams. The interval $[x, y]$, $\operatorname{Inc}(P, R)$, $\delta_P$ and $\zeta_P$ are as in the entry on incidence algebras, units and inverses as in the entry on units and fields, and sums over a finite set as in the entry on sums over a finite set with values in an abelian group; here all sums are taken in the additive group $(\mathbb{Z}, +)$. Below, $(P, \preceq)$ is a nonempty finite partially ordered set.

**Möbius function.** For the commutative ring $\mathbb{Z}$ with unity (part (1) of the entry on examples of rings), the element $\zeta_P \in \operatorname{Inc}(P, \mathbb{Z})$ satisfies $\zeta_P(x, x) = 1$ for every $x \in P$, so it is a unit by (i) of part (3) of the entry on incidence algebras. Its inverse is written $\mu_P \in \operatorname{Inc}(P, \mathbb{Z})$ and called the **Möbius function** of $P$. The integer $\mu_P(x, y)$ is defined for $x, y \in P$ with $x \preceq y$. To distinguish it from the Möbius function of number theory, which assigns an integer to one natural number, we always write the subscript $P$ and both arguments.

The following hold.

1. (Sum conditions)
   - (i) For all $x, y \in P$ with $x \preceq y$,
     $$
     \begin{aligned}
     &\sum_{z \in [x, y]} \mu_P(x, z) \\
     &\quad = \sum_{z \in [x, y]} \mu_P(z, y) \\
     &\quad = \begin{cases} 1 & x = y \\ 0 & x \ne y. \end{cases}
     \end{aligned}
     $$
     Hence $\mu_P(x, x) = 1$, and if $x \prec y$, then $\mu_P(x, y) = -\sum_{z \in [x, y] - \{y\}} \mu_P(x, z)$.
   - (ii) (Uniqueness) Let $u \in \operatorname{Inc}(P, \mathbb{Z})$. If for all $x, y \in P$ with $x \preceq y$ the sum $\sum_{z \in [x, y]} u(x, z)$ is $1$ when $x = y$ and $0$ when $x \ne y$, then $u = \mu_P$. If the same condition holds for $\sum_{z \in [x, y]} u(z, y)$, then again $u = \mu_P$.
2. (Values on short intervals) Let $x, y \in P$ with $x \prec y$. If $[x, y] - \{x, y\}$ has $k$ elements and no two distinct elements among them are comparable, then $\mu_P(x, y) = k - 1$. In particular $\mu_P(x, y) = -1$ if $x \lessdot y$.
3. (Only the interval matters)
   - (i) If $Q \subseteq P$, $x, y \in Q$, $x \preceq y$ and $[x, y] \subseteq Q$, then for the restricted order $(Q, \preceq)$ we have $\mu_Q(x, y) = \mu_P(x, y)$.
   - (ii) If $\varphi$ is an order isomorphism from $P$ to a finite partially ordered set $P'$, then $\mu_{P'}(\varphi(x), \varphi(y)) = \mu_P(x, y)$ for all $x, y \in P$ with $x \preceq y$.
   - (iii) Writing $P^{\mathrm{op}}$ for the reversed order $(P, \succeq)$, we have $\mu_{P^{\mathrm{op}}}(y, x) = \mu_P(x, y)$ for all $x, y \in P$ with $x \preceq y$.
4. (Intervals that are chains) If $x \preceq y$ and $[x, y]$ is a chain, then $\mu_P(x, y)$ is $1$ if $x = y$, $-1$ if $x \lessdot y$, and $0$ otherwise.

In the proofs, for the arithmetic and order of the integers we use (Z1) from the entry on prime numbers, and from the entry on the well-ordering principle the rules of calculation accepted in its statement, (Z5)–(Z7) and (L1)–(L3).
:::

## 직관

수열의 부분합 $g(n) = f(1) + \cdots + f(n)$에서 $f$를 되찾으려면 $f(n) = g(n) - g(n-1)$로 이웃한 두 값을 빼면 됩니다. 부분순서집합에서도 "아래에 있는 것을 모두 더한 값"에서 처음 값을 되찾고 싶은데, 바로 아래에 여러 원소가 있으면 하나를 빼는 것으로는 모자라고 여러 개를 빼면 겹쳐 뺀 것을 다시 더해야 합니다. 얼마를 더하고 얼마를 빼야 하는지를 적은 표가 뫼비우스 함수입니다.

표를 만드는 방법은 간단합니다. $x$를 고정하고 $x$에 $1$을 적습니다. 그 위의 원소 $y$에는, $y$보다 아래에 있는 $[x, y]$의 원소에 이미 적힌 수를 모두 더하고 부호를 바꾼 수를 적습니다. 그러면 $[x, y]$ 전체의 합이 $0$이 됩니다. $x$ 바로 위의 원소에는 모두 $-1$이 적힙니다. $x$와 $y$ 사이에 서로 나란한 원소가 $k$개 있으면 $1$과 $-1$ $k$개를 더해 부호를 바꾸므로 $k - 1$입니다.

이 과정에서 $[x, y]$ 밖의 원소는 한 번도 보지 않습니다. (3)의 (i)이 이것이고, 그래서 큰 부분순서집합의 값을 작은 구간만 보고 구할 수 있습니다.

## 증명

:::idea
두 합의 조건은 $\mu_P \zeta_P = \delta_P$와 $\zeta_P \mu_P = \delta_P$를 값으로 쓴 것이고, 유일성은 입사대수에서 한쪽 역원이 역원과 같다는 것이다. (3)의 (ii)와 (iii)은 유일성으로, (3)의 (i)은 구간의 크기에 관한 귀납으로 얻는다. (4)는 $y$ 바로 아래의 원소 $w$가 하나뿐이어서 $[x, y] - \{y\} = [x, w]$라는 것이다.
:::

:::hint
(2)에서 가운데 원소 $z$마다 $x \lessdot z$입니다. 값을 하나씩 구해 (1)의 점화식에 넣어 보세요.
:::

:::proof
**(1)의 증명.** (i): $(\mu_P \zeta_P)(x, y) = \sum_{z \in [x, y]} \mu_P(x, z) \cdot 1$이고 $(\zeta_P \mu_P)(x, y) = \sum_{z \in [x, y]} 1 \cdot \mu_P(z, y)$이다. $\mu_P$가 $\zeta_P$의 역원이므로 두 값은 $\delta_P(x, y)$이다. $x = y$이면 $[x, x] = \{x\}$이므로 $\mu_P(x, x) = 1$이고, $x \prec y$이면 첫 합에서 $z = y$인 항을 떼면(합 항목의 (7)의 (ii)) 점화식이 나온다.

(ii): 앞의 조건은 $u \zeta_P = \delta_P$, 뒤의 조건은 $\zeta_P u = \delta_P$라는 것이므로 [[incidence-algebra|입사대수]]의 (3)의 (ii)에 의해 $u = \mu_P$이다.

**(2)의 증명.** $z \in [x, y] - \{x, y\}$라 하자. $x \prec w$이고 $w \prec z$인 $w \in P$가 있으면 $w \in [x, y] - \{x, y\}$이고 $w$와 $z$는 서로 다르고 비교 가능하므로 가정에 어긋난다. 따라서 $x \lessdot z$, 곧 $[x, z] = \{x, z\}$이고 (1)의 점화식에 의해 $\mu_P(x, z) = -\mu_P(x, x) = -1$이다. $[x, y] - \{y\}$는 $x$와 이런 원소 $k$개로 되어 있으므로 $\mu_P(x, y) = -(1 + k \cdot (-1)) = k - 1$이다. $x \lessdot y$이면 $[x, y] - \{x, y\} = \emptyset$이고 $k = 0$이다.

**(3)의 증명.** (i): $Q$에서의 구간 $\{z \in Q : x \preceq z \text{이고 } z \preceq y\}$는 $[x, y] \subseteq Q$이므로 $P$에서의 $[x, y]$와 같다. $|[x, y]|$에 관한 [[strong-induction]]을 쓴다. $|[x, y]| = 1$이면 $x = y$이고 두 값은 $1$이다. $|[x, y]| = n \ge 2$이고 원소의 개수가 $n$보다 작은 구간에서 성립한다고 하자. $x \ne y$이다. $z \in [x, y] - \{y\}$이면 $[x, z] \subseteq [x, y] \subseteq Q$이고 $y \notin [x, z]$이므로 $|[x, z]| < n$([[subset-of-finite-set|유한집합의 부분집합]]의 (2))이고 $\mu_Q(x, z) = \mu_P(x, z)$이다. $Q$와 $P$에서 (1)의 점화식의 오른쪽이 같으므로 $\mu_Q(x, y) = \mu_P(x, y)$이다.

(ii): $u(x, y) = \mu_{P'}(\varphi(x), \varphi(y))$로 $u \in \operatorname{Inc}(P, \mathbb{Z})$를 정한다. $\varphi$는 $[x, y]$에서 $[\varphi(x), \varphi(y)]$로의 전단사를 주므로 합 항목의 (3)에 의해 $\sum_{z \in [x, y]} u(x, z) = \sum_{w \in [\varphi(x), \varphi(y)]} \mu_{P'}(\varphi(x), w)$이고, 이것은 $\varphi(x) = \varphi(y)$, 곧 $x = y$이면 $1$이고 아니면 $0$이다. (1)의 (ii)에 의해 $u = \mu_P$이다.

(iii): $u(x, y) = \mu_{P^{\mathrm{op}}}(y, x)$로 $u \in \operatorname{Inc}(P, \mathbb{Z})$를 정한다. $P^{\mathrm{op}}$에서 $y$에서 $x$까지의 구간은 $P$에서의 $[x, y]$와 같은 집합이다. 따라서 $\sum_{z \in [x, y]} u(x, z) = \sum_{z \in [x, y]} \mu_{P^{\mathrm{op}}}(z, x)$이고, $P^{\mathrm{op}}$에 (1)의 (i)의 둘째 합을 쓰면 이것은 $x = y$이면 $1$이고 아니면 $0$이다. (1)의 (ii)에 의해 $u = \mu_P$이다.

**(4)의 증명.** $x = y$인 경우와 $x \lessdot y$인 경우는 (1)과 (2)이다. $x \prec y$이고 $x \lessdot y$가 아니라 하자. [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]]의 (2)의 (ii)에 의해 $x \preceq w$이고 $w \lessdot y$인 $w \in P$가 있다. $x \lessdot y$가 아니므로 $w \ne x$이다. $z \in [x, y] - \{y\}$이면 $z$와 $w$는 사슬 $[x, y]$의 원소이므로 비교 가능하고, $w \prec z$이면 $w \prec z \prec y$가 되어 $w \lessdot y$에 어긋나므로 $z \preceq w$이다. 거꾸로 $z \in [x, w]$이면 $z \preceq w \prec y$이므로 $z \in [x, y] - \{y\}$이다. 따라서 $[x, y] - \{y\} = [x, w]$이고, $x \ne w$이므로 (1)에 의해 $\mu_P(x, y) = -\sum_{z \in [x, w]} \mu_P(x, z) = 0$이다.
:::

## 예시와 반례

:::example[점화식으로 표 만들기]
$P = \{a, b, c, d, e\}$에서 $a \lessdot b$, $a \lessdot c$, $b \lessdot d$, $c \lessdot d$, $d \lessdot e$이고 그 밖의 $\lessdot$가 없는 순서를 봅시다. $\mu_P(a, a) = 1$, $\mu_P(a, b) = \mu_P(a, c) = -1$입니다. $\mu_P(a, d) = -(1 - 1 - 1) = 1$이고, 이것은 (2)의 $k = 2$인 경우입니다. $\mu_P(a, e) = -(1 - 1 - 1 + 1) = 0$입니다.
:::

:::example[큰 값]
$x$와 $y$ 사이에 서로 비교할 수 없는 원소가 $k$개 있고 다른 원소가 없는 부분순서집합에서 $\mu_P(x, y) = k - 1$입니다. $k$를 키우면 값이 얼마든지 커지므로, 부분순서집합의 뫼비우스 함수의 값은 정수론의 뫼비우스 함수처럼 $-1$, $0$, $1$에 머물지 않습니다.
:::

:::counterexample[구간을 다 품지 않는 부분집합]
$P = \{1, 2, 3\}$에 수의 순서를 주고 $Q = \{1, 3\}$이라 하면 $\mu_P(1, 3) = 0$이고 $\mu_Q(1, 3) = -1$입니다. $[1, 3] = \{1, 2, 3\}$이 $Q$의 부분집합이 아니므로 (3)의 (i)의 가정이 성립하지 않습니다.
:::

## 확인 질문

:::check[값이 $\mu_P(x, y) = 0$이면 구간이 사슬인가?]
아닙니다. 예시의 $[a, e]$는 $b$와 $c$가 비교 가능하지 않아 사슬이 아니지만 $\mu_P(a, e) = 0$입니다.
:::

:::check[$x \prec y$일 때 $x$를 고정한 점화식 대신 $y$를 고정한 점화식을 쓸 수 있는가?]
있습니다. (1)의 (i)의 둘째 합에서 $z = x$인 항을 떼면 $\mu_P(x, y) = -\sum_{z \in [x, y] - \{x\}} \mu_P(z, y)$입니다. $y$에 $1$을 적고 아래로 내려가며 표를 만드는 방법이고, $P^{\mathrm{op}}$에서 $y$를 고정하고 위로 올라가는 것과 같습니다.
:::
