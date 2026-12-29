---
title: 바이스너의 정리
title_en: Weisner's Theorem
aliases: [바이스너의 정리, 와이스너의 정리, Weisner's theorem]
kind: theorem
field: combinatorics
msc: ["06A07", "06B99"]
level: undergrad
summary: 유한 순서격자에서 최소 원소가 아닌 원소 a 를 하나 정하고, a 와의 상한이 주어진 원소 t 가 되는 x 위에서 뫼비우스 함수의 값 μ(0, x) 를 더하면 언제나 0 이다. t 를 최대 원소로 잡으면 최소 원소에서 최대 원소까지의 값을 더 적은 원소의 값으로 구하는 식을 얻는다.
requires: [set, set-operations, function, finite-set, partial-order, bounds-in-a-partially-ordered-set, sum-over-a-finite-set-in-an-abelian-group, order-lattice, covering-relation-and-hasse-diagram, incidence-algebra, mobius-function-of-a-poset, mobius-inversion-on-a-poset]
proof: full
sources:
  - ref: godsil-introduction-to-the-moebius-function
    loc: "10 Retracts, Lemma 10.4, Lemma 10.5 (Weisner) 와 증명, p.16–17"
    checked: original
    note: "Lemma 10.5 는 (2)와 같은 진술이다. 증명은 모든 x 에서 a ∨ x 가 있는 부분순서집합의 뫼비우스 수가 0 이라는 Lemma 10.4 를 쓰고, Lemma 10.4 는 x 를 x ∨ a 로 보내는 함수의 고정점 전체가 retract 라는 데서 얻는다. 이 항목은 그 보조정리를 쓰지 않고 아래쪽 합의 반전으로 증명한다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "4.5.4 Proposition 4.5.5 와 그다음의 예, p.76; 4.5.1 Theorem 4.5.1 의 5, p.71; 4.1 Basic definitions and examples, 그림 4.1, p.63"
    checked: original
    note: "Proposition 4.5.5 는 일반적인 구간 p < a ≤ q 에 대한 진술로, 구간을 순서격자로 보면 이 항목의 (1)에서 t 가 최대 원소인 경우이다. 이어지는 부분공간의 순서격자의 예에서 a 를 가장 작은 비영 부분공간으로 잡아 값을 구한다. 예시 '부분집합의 순서격자에서 원소 하나를 고르기'는 같은 방법을 부분집합의 순서격자에 쓴 것이다. 이 책은 폐포 연산에 관한 앞의 명제에서 끌어내고, 순서를 뒤집은 꼴도 있다고 적는다. 그 꼴이 이 항목의 (3)이다. 예시 '가운데에 나란한 원소가 셋인 순서격자'는 그림 4.1 의 원소가 3개인 집합의 분할의 순서와 같은 모양이고, 값 2 는 Theorem 4.5.1 의 5 에서 n = 3 인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 작은 경우를 프로그램으로 전수 확인하고 설명 글의 거짓 문장과 출처 메모를 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
[[set|집합]], [[set-operations|차집합]], [[function|함수]], [[finite-set|유한집합]]은 각 항목의 것이고, 거꾸로 된 순서는 [[partial-order|부분순서와 전순서]], 최소 원소와 최대 원소는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]], 순서격자와 $x \vee y$, $x \wedge y$, $0_L$, $1_L$은 [[order-lattice|순서격자]]의 것이다. 구간은 [[incidence-algebra|입사대수]], $\mu_L$은 [[mobius-function-of-a-poset|부분순서집합의 뫼비우스 함수]]의 것이고, 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 $(\mathbb{Z}, +)$에서의 합이다. $(L, \preceq)$가 순서격자이고 $L$이 유한집합이라 하자. 순서격자는 공집합이 아니고, 순서격자 항목의 (4)의 (ii)에 의해 $0_L$과 $1_L$이 있다.

1. $a \in L$이고 $a \ne 0_L$이면 모든 $t \in L$에서
   $$
   \sum_{\substack{x \in L \\ x \vee a = t}} \mu_L(0_L, x) = 0
   $$
   이다.
2. $a \in L$이고 $a \ne 0_L$이면
   $$
   \begin{aligned}
   &\mu_L(0_L, 1_L) \\
   &\quad = -\sum_{\substack{x \in L - \{1_L\} \\ x \vee a = 1_L}} \mu_L(0_L, x)
   \end{aligned}
   $$
   이다.
3. (거꾸로 된 순서의 꼴) $a \in L$이고 $a \ne 1_L$이면 모든 $t \in L$에서
   $$
   \sum_{\substack{x \in L \\ x \wedge a = t}} \mu_L(x, 1_L) = 0
   $$
   이다.

각 합은 아래에 적은 조건을 만족하는 $x$ 전체의 집합 위의 합이고, 그런 $x$가 없으면 $0$이다.
:::

:::english
Sets, differences, functions and finite sets are as in their entries, reversed orders as in the entry on partial and total orders, least and greatest elements as in the entry on bounds in a partially ordered set, and lattices with $x \vee y$, $x \wedge y$, $0_L$, $1_L$ as in the entry on lattices in the sense of order theory. Intervals are as in the entry on incidence algebras, $\mu_L$ is as in the entry on the Möbius function of a partially ordered set, and sums are sums in $(\mathbb{Z}, +)$ as in the entry on sums over a finite set with values in an abelian group. Let $(L, \preceq)$ be a lattice such that $L$ is a finite set. A lattice is nonempty, and by (ii) of part (4) of the entry on lattices, $0_L$ and $1_L$ exist.

1. If $a \in L$ and $a \ne 0_L$, then for every $t \in L$
   $$
   \sum_{\substack{x \in L \\ x \vee a = t}} \mu_L(0_L, x) = 0.
   $$
2. If $a \in L$ and $a \ne 0_L$, then
   $$
   \begin{aligned}
   &\mu_L(0_L, 1_L) \\
   &\quad = -\sum_{\substack{x \in L - \{1_L\} \\ x \vee a = 1_L}} \mu_L(0_L, x).
   \end{aligned}
   $$
3. (The form for the reversed order) If $a \in L$ and $a \ne 1_L$, then for every $t \in L$
   $$
   \sum_{\substack{x \in L \\ x \wedge a = t}} \mu_L(x, 1_L) = 0.
   $$

Each sum is over the set of all $x$ satisfying the condition written below it, and it is $0$ if there is no such $x$.
:::

## 직관

뫼비우스 함수의 합의 조건은 "$x \preceq t$인 모든 $x$에서 $\mu_L(0_L, x)$를 더하면 $t \ne 0_L$일 때 $0$"이라는 것입니다. 바이스너의 정리는 이 합이 더 잘게 쪼개진 조각에서도 $0$이라고 말합니다. $0_L$이 아닌 $a$를 하나 정하고, $x$를 $x \vee a$의 값에 따라 묶으면 묶음마다 합이 $0$입니다.

쓸모는 (2)에 있습니다. $\mu_L(0_L, 1_L)$을 점화식으로 구하려면 $1_L$이 아닌 모든 원소의 값을 알아야 합니다. (2)는 그 가운데 $x \vee a = 1_L$인 원소만 보면 된다고 합니다. $a$에 따라 그런 원소가 아주 적을 수 있습니다. $a = 1_L$이면($L$의 원소가 둘 이상일 때) 모든 $x$에서 $x \vee a = 1_L$이므로 처음의 점화식과 같은 식이 되고, $a$를 작게 잡을수록 조건이 까다로워져 그런 $x$가 줄거나 그대로입니다.

증명은 묶음마다의 합을 바로 구하지 않고, "$x \vee a$가 $t$ 이하인 것"을 모두 더한 값을 먼저 봅니다. 이 값은 쉽게 $0$임을 알 수 있고, 아래쪽 합이 모두 $0$이면 처음 값도 모두 $0$이라는 것이 뫼비우스 반전입니다.

## 증명

:::idea
$t$마다 $x \vee a \preceq t$인 $x$ 위의 합 $N(t)$를 본다. $a \preceq t$이면 조건은 $x \preceq t$와 같아지고 합은 뫼비우스 함수의 합의 조건으로 $0$이며, $a \preceq t$가 아니면 그런 $x$가 없다. $N$이 모두 $0$이므로 반전에 의해 $x \vee a = t$인 $x$ 위의 합도 모두 $0$이다.
:::

:::hint
$x \vee a \preceq t$인 것은 정확히 $x \preceq t$이고 $a \preceq t$일 때입니다.
:::

:::proof
**(1)의 증명.** $s \in L$에서 $w(s) = \sum_{x \in L,\ x \vee a = s} \mu_L(0_L, x)$로 함수 $w : L \to \mathbb{Z}$를 정한다. $t \in L$이라 하고 $X_t = \{x \in L : x \vee a \preceq t\}$, $N(t) = \sum_{x \in X_t} \mu_L(0_L, x)$로 둔다. $X_t$의 원소 $x$를 $x \vee a$로 보내는 함수의 값은 $\{s \in L : s \preceq t\}$에 속하고, $s \preceq t$이면 $x \vee a = s$인 $x \in L$은 모두 $X_t$의 원소이다. [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (8)에 의해
$$
N(t) = \sum_{s \preceq t} w(s)
$$
이다.

모든 $t \in L$에서 $N(t) = 0$임을 보인다. [[order-lattice|순서격자]]의 (2)의 (i)에 의해 $x \vee a \preceq t$인 것은 정확히 $x \preceq t$이고 $a \preceq t$일 때이다. $a \preceq t$가 아니면 $X_t = \emptyset$이고 $N(t) = 0$이다. $a \preceq t$이면 $X_t = \{x \in L : x \preceq t\}$이고, $0_L$이 최소 원소이므로 이것은 구간 $[0_L, t]$이다. $t = 0_L$이면 $a \preceq 0_L$이고 $a = 0_L$이 되어 가정에 어긋나므로 $t \ne 0_L$이다. 따라서 [[mobius-function-of-a-poset|부분순서집합의 뫼비우스 함수]]의 (1)의 (i)에 의해 $N(t) = \sum_{x \in [0_L, t]} \mu_L(0_L, x) = 0$이다.

그러므로 모든 $t \in L$에서 $\sum_{s \preceq t} w(s) = 0$이고, [[mobius-inversion-on-a-poset|부분순서집합 위의 뫼비우스 반전]]의 마지막 문장에 의해 $w$의 값은 모두 $0$이다.

**(2)의 증명.** (1)에서 $t = 1_L$로 둔다. 순서격자의 (4)의 (i)에 의해 $1_L \vee a = 1_L$이므로 $x = 1_L$은 합의 조건을 만족한다. 그 항 $\mu_L(0_L, 1_L)$을 떼어 옮기면(합 항목의 (7)의 (ii)) 된다.

**(3)의 증명.** 거꾸로 된 순서 $L^{\mathrm{op}} = (L, \succeq)$는 순서격자의 (6)의 (i)에 의해 순서격자이고, 두 원소 $x$, $a$의 상한은 $x \wedge a$이며, 최소 원소는 $1_L$이다. $a \ne 1_L$이므로 $L^{\mathrm{op}}$에 (1)을 쓸 수 있고, 부분순서집합의 뫼비우스 함수의 (3)의 (iii)에 의해 $\mu_{L^{\mathrm{op}}}(1_L, x) = \mu_L(x, 1_L)$이므로 (3)을 얻는다.
:::

## 예시와 반례

:::example[부분집합의 순서격자에서 원소 하나를 고르기]
$L = \mathscr{P}(\{1, 2, 3\})$에 포함을 순서로 주고 $a = \{1\}$이라 합시다. $\vee$는 합집합입니다. $x \cup \{1\} = \{1, 2, 3\}$인 $x$는 $\{2, 3\}$과 $\{1, 2, 3\}$ 둘뿐이므로 (2)는 $\mu_L(\emptyset, \{1, 2, 3\}) = -\mu_L(\emptyset, \{2, 3\}) = -1$을 줍니다. 원소를 하나 줄일 때마다 부호가 바뀌는 것이 한눈에 보입니다. $t = \{2\}$이면 $x \cup \{1\} = \{2\}$인 $x$가 없어 (1)의 합은 빈 합입니다.
:::

:::example[가운데에 나란한 원소가 셋인 순서격자]
$L = \{0, p, q, r, 1\}$에서 $0$이 최소 원소, $1$이 최대 원소이고 $p$, $q$, $r$은 서로 비교 가능하지 않다고 합시다. $a = p$이면 $x \vee p = 1$이고 $x \ne 1$인 $x$는 $q$와 $r$이므로 $\mu_L(0, 1) = -(-1 - 1) = 2$입니다. $t = p$이면 $x \vee p = p$인 $x$는 $0$과 $p$이고 합은 $1 - 1 = 0$입니다.
:::

:::counterexample[a 가 최소 원소인 경우]
$a = 0_L$이면 $x \vee a = x$이므로 (1)의 합은 $\mu_L(0_L, t)$ 하나입니다. $t = 0_L$에서 이 값은 $1$이어서 (1)이 성립하지 않습니다. $a \ne 0_L$이라는 가정이 필요합니다.
:::

## 확인 질문

:::check[$L$의 원소가 하나이면 이 정리는 무엇을 말하는가?]
아무것도 말하지 않습니다. $L$의 원소는 $0_L = 1_L$ 하나뿐이므로 $a \ne 0_L$인 $a$도 $a \ne 1_L$인 $a$도 없습니다. 이때 $\mu_L(0_L, 1_L) = 1$입니다.
:::

:::check[원소가 셋인 사슬에서 가운데 원소를 $a$로 잡으면 (2)는 어떤 값을 주는가?]
사슬 $0_L \prec m \prec 1_L$에서 $a = m$이면 $x \vee m = 1_L$이고 $x \ne 1_L$인 $x$가 없습니다. 오른쪽은 빈 합이므로 $\mu_L(0_L, 1_L) = 0$입니다. 사슬에서 두 칸 떨어진 값과 맞습니다.
:::
