---
title: 부분순서집합 위의 뫼비우스 반전
title_en: Möbius Inversion on a Partially Ordered Set
aliases: [부분순서집합 위의 뫼비우스 반전, 부분순서집합의 뫼비우스 반전 공식, Möbius inversion on a poset, Möbius inversion formula for posets]
kind: theorem
field: combinatorics
msc: ["06A07", "05A19"]
level: undergrad
summary: 유한 부분순서집합에서 아벨군 값을 갖는 함수 f 를 아래쪽 원소 위에서 모두 더한 것이 g 이면, f 는 뫼비우스 함수를 곱해 더한 식으로 g 에서 되찾아진다. 위쪽 원소 위에서 더할 때도 같은 꼴의 식이 성립한다.
requires: [set, subset, function, finite-set, partial-order, power-in-a-group, laws-of-exponents, group, sum-over-a-finite-set-in-an-abelian-group, covering-relation-and-hasse-diagram, incidence-algebra, mobius-function-of-a-poset]
proof: full
sources:
  - ref: godsil-introduction-to-the-moebius-function
    loc: "2 Möbius Inversion, Theorem 2.1 과 증명, p.3–4"
    checked: original
    note: "Theorem 2.1 의 (a)는 위쪽 원소 위의 합, (b)는 아래쪽 원소 위의 합으로, 차례로 이 항목의 (2)와 (1)이다. 증명은 제타 행렬과 벡터의 곱으로 한다. 이 항목은 값을 아벨군에서 잡고 이중 합의 순서를 바꾸는 계산으로 적었다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "4.4 Theorem 4.4.2 의 2, p.69; 4.5.2 Theorem 4.5.2, p.72; Example 4.5.3, p.73; 4.5.3 의 증명, p.74"
    checked: original
    note: "Theorem 4.5.2 가 두 방향의 반전 공식이고, 증명은 입사대수가 함수의 공간에 작용하는 것으로 74쪽에 있다. Example 4.5.3 은 사슬, 부분집합, 약수의 경우를 적는다. 예시 '사슬에서는 이웃한 값의 차'는 그 사슬의 경우와 같은 내용이다. 예시 '부분집합 네 개의 순서'는 Theorem 4.4.2 의 2 에서 집합의 원소가 둘인 경우이다."
  - ref: mathlib4-matroids-and-order
    loc: "Mathlib/Combinatorics/Enumerative/IncidenceAlgebra.lean:542 (moebius_inversion_top), 578 (moebius_inversion_bot)"
    checked: original
    note: "위쪽 합과 아래쪽 합의 반전 공식이다. 값을 환에서 잡고, 합에서 되찾는 방향을 진술한다. 이 항목은 두 조건이 서로 같다는 꼴로 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 작은 경우를 프로그램으로 전수 확인하고 설명 글의 거짓 문장과 출처 메모를 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
[[set|집합]], [[subset|부분집합]], [[function|함수]], [[finite-set|유한집합]]은 각 항목의 것이고, 부분순서집합과 거꾸로 된 순서는 [[partial-order|부분순서와 전순서]], 유한 부분순서집합은 [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]], 구간 $[x, y]$는 [[incidence-algebra|입사대수]], $\mu_P$는 [[mobius-function-of-a-poset|부분순서집합의 뫼비우스 함수]]의 것이다. 정수배 $n \cdot a$는 [[power-in-a-group|군의 거듭제곱]]의 (4)의 것이고, 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다.

$(P, \preceq)$가 공집합이 아닌 유한 부분순서집합이고 $G$가 덧셈 표기로 쓰는 [[group|아벨군]]이며 $f, g : P \to G$가 함수라 하자. 아래에서 $\sum_{y \preceq x}$는 $\{y \in P : y \preceq x\}$ 위의 합이고 $\sum_{y \succeq x}$는 $\{y \in P : x \preceq y\}$ 위의 합이다.

1. (아래쪽 합의 반전) 다음 두 조건은 서로 같다.
   - (i) 모든 $x \in P$에서 $g(x) = \sum_{y \preceq x} f(y)$이다.
   - (ii) 모든 $x \in P$에서 $f(x) = \sum_{y \preceq x} \mu_P(y, x) \cdot g(y)$이다.
2. (위쪽 합의 반전) 다음 두 조건은 서로 같다.
   - (i) 모든 $x \in P$에서 $g(x) = \sum_{y \succeq x} f(y)$이다.
   - (ii) 모든 $x \in P$에서 $f(x) = \sum_{y \succeq x} \mu_P(x, y) \cdot g(y)$이다.

따라서 $g$를 주면 (1)의 (i)을 만족하는 $f$가 정확히 하나 있고, (2)의 (i)을 만족하는 $f$도 정확히 하나 있다. 특히 모든 $x \in P$에서 $\sum_{y \preceq x} f(y) = 0$이면 $f$의 값은 모두 $0$이다.
:::

:::english
Sets, subsets, functions and finite sets are as in their entries, partially ordered sets and reversed orders as in the entry on partial and total orders, finite partially ordered sets as in the entry on the covering relation and Hasse diagrams, the interval $[x, y]$ as in the entry on incidence algebras, and $\mu_P$ as in the entry on the Möbius function of a partially ordered set. Integer multiples $n \cdot a$ are as in part (4) of the entry on powers in a group, and sums over a finite set are as in the entry on sums over a finite set with values in an abelian group.

Let $(P, \preceq)$ be a nonempty finite partially ordered set, let $G$ be an abelian group written additively, and let $f, g : P \to G$ be functions. Below, $\sum_{y \preceq x}$ is the sum over $\{y \in P : y \preceq x\}$ and $\sum_{y \succeq x}$ is the sum over $\{y \in P : x \preceq y\}$.

1. (Inversion of sums from below) The following two conditions are equivalent.
   - (i) $g(x) = \sum_{y \preceq x} f(y)$ for every $x \in P$.
   - (ii) $f(x) = \sum_{y \preceq x} \mu_P(y, x) \cdot g(y)$ for every $x \in P$.
2. (Inversion of sums from above) The following two conditions are equivalent.
   - (i) $g(x) = \sum_{y \succeq x} f(y)$ for every $x \in P$.
   - (ii) $f(x) = \sum_{y \succeq x} \mu_P(x, y) \cdot g(y)$ for every $x \in P$.

Hence, given $g$, there is exactly one $f$ satisfying (i) of (1), and exactly one $f$ satisfying (i) of (2). In particular, if $\sum_{y \preceq x} f(y) = 0$ for every $x \in P$, then all values of $f$ are $0$.
:::

## 직관

원소마다 상자가 있고 상자 $y$에 $f(y)$가 들어 있다고 합시다. 우리가 아는 것은 $x$마다 $x$와 그 아래의 상자를 모두 합친 값 $g(x)$뿐입니다. 상자 하나의 값을 알아내려면 합친 값들을 적당히 더하고 빼야 합니다. 이 정리는 얼마씩 더하고 빼는지가 $f$와 $g$에 상관없이 순서만으로 정해지고, 그 수가 뫼비우스 함수의 값이라는 것입니다.

왜 맞는지는 상자 $z$의 내용물이 몇 번 세어지는지를 보면 됩니다. $\sum_{y \preceq x} \mu_P(y, x) \cdot g(y)$에서 $f(z)$는 $z \preceq y \preceq x$인 $y$마다 $\mu_P(y, x)$번씩 나옵니다. 이 횟수를 모두 더하면 뫼비우스 함수의 합의 조건에 의해 $z = x$일 때만 $1$이고 나머지는 $0$입니다. 상자 $x$의 내용물만 정확히 한 번 남습니다.

값을 아벨군에서 잡은 것은 더하기와 빼기만 쓰기 때문입니다. 수뿐 아니라 벡터나 다항식을 값으로 갖는 함수에도 그대로 쓸 수 있습니다.

## 증명

:::idea
한쪽 조건을 다른 쪽 식의 오른쪽에 넣고 이중 합의 순서를 바꾼다. 안쪽 합은 구간 위의 뫼비우스 함수의 합이어서 두 끝이 같을 때만 남는다. 위쪽 합은 거꾸로 된 순서에 (1)을 쓴다.
:::

:::hint
$z \preceq y \preceq x$인 쌍 $(y, z)$ 전체의 합을 $z$에 따라 먼저 나누어 보세요. $z$를 고정하면 $y$는 구간 $[z, x]$를 움직입니다.
:::

:::proof
$x \in P$를 하나 정하고 $T = \{(y, z) \in P \times P : z \preceq y \text{이고 } y \preceq x\}$로 둔다. 함수 $t : T \to G$에 대하여, $T$를 $y$에 따라 나누는 것과 $z$에 따라 나누는 것에 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (8)과 (3)을 쓰면
$$
\begin{aligned}
\sum_{y \preceq x} \sum_{z \preceq y} t(y, z) &= \sum_{(y, z) \in T} t(y, z) \\
&= \sum_{z \preceq x} \sum_{y \in [z, x]} t(y, z)
\end{aligned}
$$
이다. ($*$)

**(1)의 증명.** (i)이 성립한다고 하자. ($*$)와 [[laws-of-exponents|지수법칙]]의 (6), 합 항목의 (4)의 (ii)에 의해
$$
\begin{aligned}
&\sum_{y \preceq x} \mu_P(y, x) \cdot g(y) \\
&\quad = \sum_{y \preceq x} \sum_{z \preceq y} \mu_P(y, x) \cdot f(z) \\
&\quad = \sum_{z \preceq x} \Bigl( \sum_{y \in [z, x]} \mu_P(y, x) \Bigr) \cdot f(z)
\end{aligned}
$$
이다. 마지막 등식에서 정수 $n$을 $n \cdot f(z)$로 보내는 함수가 $(\mathbb{Z}, +)$에서 $G$로의 군 준동형이라는 것과 합 항목의 (5)의 (i)을 썼다. [[mobius-function-of-a-poset|부분순서집합의 뫼비우스 함수]]의 (1)의 (i)에 의해 괄호 안의 정수는 $z = x$이면 $1$이고 $z \ne x$이면 $0$이므로, 합 항목의 (4)의 (iv)에 의해 오른쪽은 $f(x)$이다. $x$는 임의이므로 (ii)가 성립한다.

(ii)가 성립한다고 하자. 모든 $y \in P$에서 $f(y) = \sum_{z \preceq y} \mu_P(z, y) \cdot g(z)$이므로 같은 방법으로
$$
\begin{aligned}
&\sum_{y \preceq x} f(y) = \sum_{y \preceq x} \sum_{z \preceq y} \mu_P(z, y) \cdot g(z) \\
&\quad = \sum_{z \preceq x} \Bigl( \sum_{y \in [z, x]} \mu_P(z, y) \Bigr) \cdot g(z)
\end{aligned}
$$
이다. 괄호 안의 정수는 같은 (i)의 첫째 합의 조건에 의해 $z = x$이면 $1$이고 아니면 $0$이므로 오른쪽은 $g(x)$이고 (i)이 성립한다.

**(2)의 증명.** 거꾸로 된 순서 $P^{\mathrm{op}} = (P, \succeq)$에 (1)을 쓴다. $P^{\mathrm{op}}$에서 $x$의 아래쪽 원소는 $x \preceq y$인 $y$이고, 부분순서집합의 뫼비우스 함수의 (3)의 (iii)에 의해 $\mu_{P^{\mathrm{op}}}(y, x) = \mu_P(x, y)$이므로 (1)의 두 조건은 (2)의 두 조건이 된다.

**마지막 문장들.** $g$를 주면 (ii)의 식이 $f$를 하나로 정하고, 그렇게 정한 $f$는 두 조건이 같으므로 (i)을 만족한다. $g$의 값이 모두 $0$이면 (ii)에 의해 $f$의 값이 모두 $0$이다.
:::

## 예시와 반례

:::example[사슬에서는 이웃한 값의 차]
$P = \{1, \dots, n\}$에 수의 순서를 주면 (1)의 (i)은 $g(x) = f(1) + \cdots + f(x)$입니다. $\mu_P(x, x) = 1$, $\mu_P(x - 1, x) = -1$이고 나머지는 $0$이므로 (ii)는 $f(1) = g(1)$과 $x \ge 2$에서의 $f(x) = g(x) - g(x - 1)$입니다. 부분합에서 항을 되찾는 식입니다.
:::

:::example[부분집합 네 개의 순서]
$P = \mathscr{P}(\{1, 2\})$에 포함을 순서로 줍시다. $\mu_P(\emptyset, \{1, 2\}) = 1$, $\mu_P(\{1\}, \{1, 2\}) = \mu_P(\{2\}, \{1, 2\}) = -1$이므로 (1)은 $f(\{1, 2\}) = g(\{1, 2\}) - g(\{1\}) - g(\{2\}) + g(\emptyset)$을 줍니다. $f$의 값이 차례로 $f(\emptyset) = 1$, $f(\{1\}) = 2$, $f(\{2\}) = 3$, $f(\{1, 2\}) = 4$이면 $g$의 값은 $1$, $3$, $4$, $10$이고, 실제로 $10 - 3 - 4 + 1 = 4$입니다.
:::

:::counterexample[한 점에서만 성립하는 합]
(1)의 (i)을 한 원소 $x$에서만 가정하면 그 $x$에서 (ii)가 나오지 않습니다. $P = \{1, 2\}$에 수의 순서를 주고 $G = \mathbb{Z}$, $f(1) = 0$, $f(2) = 1$, $g(1) = 1$, $g(2) = 1$이라 합시다. $x = 2$에서 $g(2) = f(1) + f(2)$이지만 (ii)의 오른쪽은 $g(2) - g(1) = 0$이고 $f(2) = 1$입니다. $x$의 아래쪽 원소 모두에서 합의 조건이 있어야 합니다.
:::

## 확인 질문

:::check[(1)의 (ii)에서 $\mu_P(y, x)$를 $\mu_P(x, y)$로 바꾸어 쓰면 어떻게 되는가?]
뜻이 없는 식이 됩니다. $\mu_P$의 값은 앞의 인수가 뒤의 인수 이하일 때만 정해지는데 $y \preceq x$이고 $y \ne x$이면 $x \preceq y$가 아닙니다. 아래쪽 합에서는 더하는 원소 $y$가 앞 인수, 위쪽 합에서는 뒤 인수입니다.
:::

:::check[모든 $x$에서 $g(x) = 1$일 때 (1)의 (i)을 만족하는 $f$는 무엇인가? $G = \mathbb{Z}$이고 $P$에 최소 원소 $m$이 있다고 하자.]
$f(m) = 1$이고 나머지에서 $f(x) = 0$인 함수입니다. 모든 $x$에서 $m \preceq x$이므로 $\sum_{y \preceq x} f(y) = 1$이고, 이런 $f$는 하나뿐입니다. (ii)로 계산하면 $f(x) = \sum_{y \in [m, x]} \mu_P(y, x)$여서 뫼비우스 함수의 합의 조건과 같은 말이 됩니다.
:::
