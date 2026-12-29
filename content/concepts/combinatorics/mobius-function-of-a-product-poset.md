---
title: 곱의 뫼비우스 함수와 부분집합의 뫼비우스 함수
title_en: Möbius Function of a Product and of the Subsets of a Set
aliases: [곱의 뫼비우스 함수, 부분순서집합의 곱, 곱의 순서, 멱집합의 뫼비우스 함수, 성분별 순서의 부분순서집합, product of posets, product order, Möbius function of the Boolean lattice]
kind: theorem
field: combinatorics
msc: ["06A07"]
level: undergrad
summary: 두 유한 부분순서집합의 곱집합에 성분마다 견주는 순서를 주면 그 뫼비우스 함수는 두 뫼비우스 함수의 값의 곱이다. 유한집합의 부분집합 전체에 포함을 순서로 주면 S ⊆ T 에서의 값은 T − S 의 원소가 짝수 개이면 1, 홀수 개이면 −1 이다.
requires: [set, subset, set-operations, power-set, cartesian-product, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, number-of-functions, partial-order, prime-power-divisors, sum-over-a-finite-set-in-an-abelian-group, covering-relation-and-hasse-diagram, incidence-algebra, mobius-function-of-a-poset]
proof: full
sources:
  - ref: godsil-introduction-to-the-moebius-function
    loc: "3 Products, 곱의 순서의 정의, Lemma 3.1 과 그다음의 부분집합의 값, p.5"
    checked: original
    note: "Lemma 3.1 은 (1)의 (ii)이고, 이어서 부분집합의 순서를 원소가 둘인 사슬의 곱으로 보아 (2)의 값을 얻는다. 이 항목은 (2)를 원소 하나를 넣고 빼는 짝으로 바로 증명한다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "4.5.1 Theorem 4.5.1 의 2, p.70; 4.5.4 Computing Möbius functions 의 곱에 관한 문단, p.74–75"
    checked: original
    note: "Theorem 4.5.1 의 2 가 (2)와 같은 진술이고, 곱의 뫼비우스 함수가 값의 곱이라는 것과 그것으로 부분집합의 경우를 얻는 것은 74–75쪽에 있다."
  - ref: mathlib4-matroids-and-order
    loc: "Mathlib/Combinatorics/Enumerative/IncidenceAlgebra.lean:652 (mu_prod_mu)"
    checked: original
    note: "두 뫼비우스 함수의 곱이 곱의 순서의 뫼비우스 함수라는 (1)의 (ii)의 형식 증명이다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 작은 경우를 프로그램으로 전수 확인하고 설명 글의 거짓 문장과 출처 메모를 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
집합, 부분집합, 차집합, 멱집합, 곱집합, 함수는 [[set]], [[subset]], [[set-operations|집합의 연산]], [[power-set]], [[cartesian-product|곱집합]], [[function|함수]]의 것이고, [[finite-set|유한집합]] $A$의 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 부분순서집합은 [[partial-order|부분순서와 전순서]], 유한 부분순서집합은 [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]], 구간 $[x, y]$는 [[incidence-algebra|입사대수]], $\mu_P$는 [[mobius-function-of-a-poset|부분순서집합의 뫼비우스 함수]]의 것이다. 정수의 거듭제곱 $(-1)^k$는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이고, 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다.

**곱의 순서.** $(P, \preceq_1)$과 $(Q, \preceq_2)$가 부분순서집합이라 하자. $(x, y), (x', y') \in P \times Q$에 대하여 $(x, y) \preceq (x', y')$인 것을 정확히 $x \preceq_1 x'$이고 $y \preceq_2 y'$일 때로 정한다. 이 관계를 $P \times Q$ 위의 **곱의 순서**(product order)라 한다.

다음이 성립한다.

1. (곱) $(P, \preceq_1)$과 $(Q, \preceq_2)$가 공집합이 아닌 유한 부분순서집합이라 하자.
   - (i) 곱의 순서로 $P \times Q$는 공집합이 아닌 유한 부분순서집합이고, $(x, y) \preceq (x', y')$이면 $[(x, y), (x', y')] = [x, x'] \times [y, y']$이다.
   - (ii) $(x, y) \preceq (x', y')$이면
     $$
     \begin{aligned}
     &\mu_{P \times Q}\bigl((x, y), (x', y')\bigr) \\
     &\quad = \mu_P(x, x')\, \mu_Q(y, y')
     \end{aligned}
     $$
     이다.
2. (부분집합) $X$가 유한집합이고 $\mathscr{P}(X)$에 포함 $\subseteq$를 순서로 주면, $S \subseteq T \subseteq X$인 모든 $S$, $T$에서 $\mu_{\mathscr{P}(X)}(S, T) = (-1)^{|T - S|}$이다.
:::

:::english
Sets, subsets, differences, power sets, products and functions are as in their entries, and the number of elements $|A|$ of a finite set $A$ is as in the entry on its uniqueness. Partially ordered sets are as in the entry on partial and total orders, finite partially ordered sets as in the entry on the covering relation and Hasse diagrams, the interval $[x, y]$ as in the entry on incidence algebras, and $\mu_P$ as in the entry on the Möbius function of a partially ordered set. The integer powers $(-1)^k$ are as in the entry on divisors of prime powers, and sums over a finite set are as in the entry on sums over a finite set with values in an abelian group.

**Product order.** Let $(P, \preceq_1)$ and $(Q, \preceq_2)$ be partially ordered sets. For $(x, y), (x', y') \in P \times Q$, define $(x, y) \preceq (x', y')$ to hold exactly when $x \preceq_1 x'$ and $y \preceq_2 y'$. This relation is called the **product order** on $P \times Q$.

The following hold.

1. (Products) Let $(P, \preceq_1)$ and $(Q, \preceq_2)$ be nonempty finite partially ordered sets.
   - (i) With the product order, $P \times Q$ is a nonempty finite partially ordered set, and if $(x, y) \preceq (x', y')$, then $[(x, y), (x', y')] = [x, x'] \times [y, y']$.
   - (ii) If $(x, y) \preceq (x', y')$, then
     $$
     \begin{aligned}
     &\mu_{P \times Q}\bigl((x, y), (x', y')\bigr) \\
     &\quad = \mu_P(x, x')\, \mu_Q(y, y').
     \end{aligned}
     $$
2. (Subsets) If $X$ is a finite set and $\mathscr{P}(X)$ is ordered by inclusion $\subseteq$, then $\mu_{\mathscr{P}(X)}(S, T) = (-1)^{|T - S|}$ for all $S$, $T$ with $S \subseteq T \subseteq X$.
:::

## 직관

뫼비우스 함수는 "합이 $0$이 되도록" 정해지는 수입니다. 직사각형 모양의 표에서 가로의 합이나 세로의 합 가운데 하나가 $0$이면, 가로의 수와 세로의 수를 곱해 채운 표의 전체 합도 $0$입니다. 곱의 순서의 구간은 두 구간의 곱인 직사각형이므로, 두 뫼비우스 함수의 값을 곱해 채우면 곱의 뫼비우스 함수가 지켜야 할 조건이 저절로 맞습니다. 조건을 만족하는 함수는 하나뿐이므로 그것이 답입니다.

부분집합의 경우는 넣고 빼는 것을 되풀이하는 셈의 부호입니다. 한 원소 $t$를 넣은 것과 뺀 것을 짝지으면 부호가 반대라 모두 지워집니다. 부분집합 하나를 원소마다 "들었다, 안 들었다"의 두 값으로 적으면 이 순서는 원소가 둘인 사슬 $|X|$개의 곱과 같고, 원소가 둘인 사슬의 값은 $1$과 $-1$이므로 $T - S$의 원소마다 $-1$이 하나씩 곱해집니다.

## 증명

:::idea
오른쪽의 값으로 정한 함수가 뫼비우스 함수의 합의 조건을 만족하는지 보고 유일성을 쓴다. 곱에서는 두 합의 곱으로 나누어지고, 부분집합에서는 $T - S$의 원소 하나를 넣고 빼는 짝끼리 지워진다.
:::

:::hint
$S \ne T$이면 $t \in T - S$를 하나 정하세요. $S \subseteq U \subseteq T$인 $U$를 $t \notin U$인 것과 $t \in U$인 것으로 나누면 두 묶음이 짝지어집니다.
:::

:::proof
**(1)의 증명.** (i): 두 순서가 각각 반사적이고 추이적이므로 곱의 순서도 그렇다. $(x, y) \preceq (x', y')$이고 $(x', y') \preceq (x, y)$이면 $x = x'$이고 $y = y'$이므로 반대칭적이다. $P \times Q$는 유한집합이고([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (9)) 공집합이 아니다. $(z, w)$가 구간 $[(x, y), (x', y')]$에 속하는 것은 $x \preceq_1 z \preceq_1 x'$이고 $y \preceq_2 w \preceq_2 y'$인 것과 같으므로 마지막 등식이 성립한다.

(ii): $(x, y) \preceq (x', y')$에서 $u\bigl((x, y), (x', y')\bigr) = \mu_P(x, x')\, \mu_Q(y, y')$로 $u \in \operatorname{Inc}(P \times Q, \mathbb{Z})$를 정한다. (i)과 합 항목의 (10)에 의해
$$
\begin{aligned}
&\sum_{(z, w) \in [x, x'] \times [y, y']} \mu_P(x, z)\, \mu_Q(y, w) \\
&\quad = \Bigl( \sum_{z \in [x, x']} \mu_P(x, z) \Bigr) \\
&\qquad \cdot \Bigl( \sum_{w \in [y, y']} \mu_Q(y, w) \Bigr)
\end{aligned}
$$
이다. [[mobius-function-of-a-poset|부분순서집합의 뫼비우스 함수]]의 (1)의 (i)에 의해 오른쪽은 $x = x'$이고 $y = y'$이면 $1$이고, 그렇지 않으면 두 인수 가운데 하나가 $0$이므로 $0$이다. 같은 항목의 (1)의 (ii)에 의해 $u = \mu_{P \times Q}$이다.

**(2)의 증명.** $\mathscr{P}(X)$는 포함으로 부분순서집합이고([[partial-order|부분순서와 전순서]]의 (6)의 (iii)), $\emptyset$을 원소로 갖고, 유한집합이다([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)). $S \subseteq T$에서 $u(S, T) = (-1)^{|T - S|}$로 $u \in \operatorname{Inc}(\mathscr{P}(X), \mathbb{Z})$를 정한다. $S = T$이면 $[S, S] = \{S\}$이고 $\sum_{U \in [S, S]} u(S, U) = (-1)^0 = 1$이다.

$S \subseteq T$이고 $S \ne T$라 하자. $t \in T - S$를 하나 정하고, $S \subseteq U \subseteq T$인 $U$ 가운데 $t \notin U$인 것 전체의 집합을 $\mathcal{U}$, $t \in U$인 것 전체의 집합을 $\mathcal{V}$라 하자. $U$를 $U \cup \{t\}$로 보내는 함수는 $\mathcal{U}$에서 $\mathcal{V}$로의 전단사이고, 그 역함수는 $V$를 $V - \{t\}$로 보낸다($t \notin S$이므로 $S \subseteq V - \{t\}$이다). $U \in \mathcal{U}$이면 $(U \cup \{t\}) - S = (U - S) \cup \{t\}$이고 $t \notin U - S$이므로 $|(U \cup \{t\}) - S| = |U - S| + 1$이다([[adding-or-removing-an-element]]의 (a)). 따라서 합 항목의 (7)의 (i), (3), (4)의 (i)에 의해
$$
\begin{aligned}
&\sum_{U \in [S, T]} (-1)^{|U - S|} \\
&\quad = \sum_{U \in \mathcal{U}} \bigl( (-1)^{|U - S|} \\
&\qquad\qquad + (-1)^{|U - S| + 1} \bigr) = 0
\end{aligned}
$$
이다. 부분순서집합의 뫼비우스 함수의 (1)의 (ii)에 의해 $u = \mu_{\mathscr{P}(X)}$이다.
:::

## 예시와 반례

:::example[가로세로로 놓인 여섯 점]
$P = \{1, 2\}$와 $Q = \{1, 2, 3\}$에 수의 순서를 주면 $P \times Q$에서 $\mu\bigl((1, 1), (2, 2)\bigr) = (-1)(-1) = 1$이고 $\mu\bigl((1, 1), (2, 3)\bigr) = (-1) \cdot 0 = 0$입니다. $(1, 1)$에서 시작하는 값 여섯을 더하면 $(1 - 1) \cdot (1 - 1 + 0) = 0$입니다.
:::

:::example[원소가 셋인 집합의 부분집합]
$X = \{1, 2, 3\}$이면 $\mu(\emptyset, X) = (-1)^3 = -1$입니다. $\emptyset$에서 시작하는 값은 $\emptyset$에서 $1$, 한 원소 집합 셋에서 $-1$, 두 원소 집합 셋에서 $1$, $X$에서 $-1$이고 $1 - 3 + 3 - 1 = 0$입니다.
:::

:::counterexample[사전식 순서에서는 곱이 아니다]
$\{1, 2\} \times \{1, 2\}$에 첫째 성분을 먼저 견주고 같으면 둘째 성분을 견주는 순서를 주면 원소가 넷인 사슬이 됩니다. $(1, 1)$에서 $(2, 2)$까지의 값은 사슬에서 세 칸 떨어진 값이므로 $0$입니다. 곱의 순서에서의 값은 $(-1)(-1) = 1$입니다. (1)의 (ii)는 성분마다 견주는 순서에 대한 것입니다.
:::

## 확인 질문

:::check[$X = \emptyset$이면 (2)는 무엇을 말하는가?]
$\mathscr{P}(\emptyset) = \{\emptyset\}$이고 $S = T = \emptyset$인 경우뿐이므로 $\mu(\emptyset, \emptyset) = (-1)^0 = 1$이라는 말입니다.
:::

:::check[$P$의 원소가 하나이면 (1)의 (ii)는 무엇이 되는가?]
$P = \{p\}$이면 $\mu_P(p, p) = 1$이므로 $\mu_{P \times Q}\bigl((p, y), (p, y')\bigr) = \mu_Q(y, y')$입니다. $y$를 $(p, y)$로 보내는 함수가 $Q$에서 $P \times Q$로의 순서동형사상이라는 것에서도 같은 결론이 나옵니다.
:::
