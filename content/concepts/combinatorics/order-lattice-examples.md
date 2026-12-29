---
title: 순서격자의 예와 순서격자가 아닌 예
title_en: Examples and Non-Examples of Lattices
aliases: [순서격자의 예, 멱집합의 순서격자, 약수의 순서격자, 다이아몬드와 오각형, examples of lattices, divisor lattice, diamond M3, pentagon N5]
kind: proposition
field: combinatorics
msc: ["06B05", "06A12"]
level: undergrad
summary: 부분집합 전체에서는 합집합과 교집합이, 자연수의 나눔에서는 최소공배수와 최대공약수가 두 원소의 상한과 하한이다. 전체를 품고 교집합으로 닫힌 유한 집합족, 전순서집합, 안정 매칭 전체도 순서격자이다. 원소 다섯 개인 두 순서격자를 정하고, 공통 상계는 있지만 가장 작은 것이 없는 예를 든다.
requires: [set, subset, set-operations, power-set, family-of-sets, finite-set, prime-number, divisibility, greatest-common-divisor, common-divisor-divides-gcd, least-common-multiple, partial-order, bounds-in-a-partially-ordered-set, examples-of-partial-orders, divisor-pairs, stable-matching-lattice, order-lattice]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "4.1 Basic definitions and examples, Example 4.1.1, p. 62–63; 4.2 Lattices, Example 4.2.1, p. 64"
    checked: original
    note: "Example 4.2.1 은 앞에서 든 부분순서집합 가운데 브뤼아 순서만 빼고 모두 lattice 라고 적고, 사슬에서는 최솟값과 최댓값, 부분집합 전체에서는 교집합과 합집합, n 의 약수에서는 최대공약수와 최소공배수가 두 연산이라고 든다. (1), (3), (4)와 같은 내용이며 이 자리에 증명은 없다. lattice 가 아닌 예로는 순열의 브뤼아 순서를 든다. (7)은 원소가 넷인 예이다. 그림 4.1(p.63)의 원소가 3개인 집합의 분할의 순서는 이 항목의 M_3 과 같은 모양이다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 경계 경우(공집합, 원소 하나)와 출처에 적히지 않은 단계를 보완했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
부분순서집합과 전순서집합은 [[partial-order|부분순서와 전순서]]의 것이고, 순서격자, $x \vee y$, $x \wedge y$, $0_L$, $1_L$은 [[order-lattice|순서격자]]의 것이다. 멱집합 $\mathscr{P}(X)$는 [[power-set]], $X$의 집합족과 그 교집합 $\bigcap \mathcal{A}$는 [[family-of-sets|집합족의 합집합과 교집합]]의 것이다. 나누어떨어짐은 [[divisibility|나누어떨어짐]], 최소공배수와 최대공약수는 [[least-common-multiple|최소공배수]]와 [[greatest-common-divisor|최대공약수]], $\operatorname{Div}(n)$은 [[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]]의 것이다. 다음이 성립한다.

1. (부분집합 전체) $X$가 집합이면 $(\mathscr{P}(X), \subseteq)$는 순서격자이고 $A \vee B = A \cup B$, $A \wedge B = A \cap B$이며, 최소 원소는 $\emptyset$, 최대 원소는 $X$이다.
2. (교집합으로 닫힌 집합족) $X$가 집합이고 $\mathcal{F}$가 유한집합인 $X$의 집합족으로서 $X \in \mathcal{F}$이고, $A, B \in \mathcal{F}$이면 $A \cap B \in \mathcal{F}$라 하자. 그러면 $(\mathcal{F}, \subseteq)$는 순서격자이고, $A, B \in \mathcal{F}$에 대하여 $A \wedge B = A \cap B$이고
   $$
   A \vee B = \bigcap \{F \in \mathcal{F} : A \cup B \subseteq F\}
   $$
   이다. $A \cup B \in \mathcal{F}$이면 $A \vee B = A \cup B$이다.
3. (나누어떨어짐) $\mathbb{N}$에 "나눈다"로 순서를 준 $(\mathbb{N}, \mid)$는 순서격자이고 $a \vee b = \operatorname{lcm}(a, b)$, $a \wedge b = \gcd(a, b)$이다. $n$이 자연수이면 $(\operatorname{Div}(n), \mid)$도 순서격자이고 두 원소의 상한과 하한은 같은 식으로 주어지며, 최소 원소는 $1$, 최대 원소는 $n$이다.
4. (전순서집합) 공집합이 아닌 전순서집합은 순서격자이다. $x \preceq y$이면 $x \vee y = y$이고 $x \wedge y = x$이다.
5. (원소가 다섯인 두 순서격자) $\{1, 2, 3\}$의 집합족
   $$
   \begin{aligned}
   M_3 &= \bigl\{\emptyset, \{1\}, \{2\}, \{3\}, \{1, 2, 3\}\bigr\}, \\
   N_5 &= \bigl\{\emptyset, \{1\}, \{1, 2\}, \{3\}, \{1, 2, 3\}\bigr\}
   \end{aligned}
   $$
   에 $\subseteq$로 순서를 준 것은 순서격자이다. $M_3$에서는 $a = \{1\}$, $b = \{2\}$, $c = \{3\}$으로 쓰면 $a$, $b$, $c$의 서로 다른 두 원소의 상한은 $1_{M_3} = \{1, 2, 3\}$, 하한은 $0_{M_3} = \emptyset$이다. $N_5$에서는 $a = \{1\}$, $b = \{1, 2\}$, $c = \{3\}$으로 쓰면 $a \prec b$이고 $c$는 $a$, $b$와 비교 가능하지 않으며, $a \vee c = b \vee c = 1_{N_5}$이고 $a \wedge c = b \wedge c = 0_{N_5}$이다.
6. (안정 매칭) [[stable-matching-lattice|안정 매칭의 격자]]의 $(\mathcal{S}, \preceq)$는 순서격자이고, 그 항목의 $M \vee M'$과 $M \wedge M'$은 순서격자의 뜻의 상한과 하한이다.
7. (순서격자가 아닌 예) $a$, $b$, $c$, $d$가 서로 다른 네 원소이고 $P = \{a, b, c, d\}$ 위의 부분순서에서 $x \prec y$인 쌍이 $a \prec c$, $a \prec d$, $b \prec c$, $b \prec d$뿐이면, $P$는 순서격자가 아니다. $\{a, b\}$의 상계는 $c$와 $d$이지만 상한은 없다.
:::

:::english
Partially ordered sets and totally ordered sets are as in the entry on partial orders, and lattices, $x \vee y$, $x \wedge y$, $0_L$ and $1_L$ are as in the entry on lattices. The power set $\mathscr{P}(X)$ is as in the entry on it, and families of subsets of $X$ with their intersection $\bigcap \mathcal{A}$ are as in the entry on families of sets. Divisibility, least common multiples and greatest common divisors are as in the entries on them, and $\operatorname{Div}(n)$ is as in the entry on divisor pairs. The following hold.

1. (All subsets) If $X$ is a set, then $(\mathscr{P}(X), \subseteq)$ is a lattice with $A \vee B = A \cup B$ and $A \wedge B = A \cap B$; its least element is $\emptyset$ and its greatest element is $X$.
2. (Families closed under intersection) Let $X$ be a set and $\mathcal{F}$ a family of subsets of $X$ which is a finite set, such that $X \in \mathcal{F}$ and $A \cap B \in \mathcal{F}$ whenever $A, B \in \mathcal{F}$. Then $(\mathcal{F}, \subseteq)$ is a lattice, and for $A, B \in \mathcal{F}$ we have $A \wedge B = A \cap B$ and
   $$
   A \vee B = \bigcap \{F \in \mathcal{F} : A \cup B \subseteq F\}.
   $$
   If $A \cup B \in \mathcal{F}$, then $A \vee B = A \cup B$.
3. (Divisibility) $(\mathbb{N}, \mid)$, that is, $\mathbb{N}$ ordered by divisibility, is a lattice with $a \vee b = \operatorname{lcm}(a, b)$ and $a \wedge b = \gcd(a, b)$. If $n$ is a natural number, $(\operatorname{Div}(n), \mid)$ is also a lattice, with suprema and infima of two elements given by the same formulas, least element $1$ and greatest element $n$.
4. (Totally ordered sets) A nonempty totally ordered set is a lattice. If $x \preceq y$, then $x \vee y = y$ and $x \wedge y = x$.
5. (Two lattices with five elements) The families
   $$
   \begin{aligned}
   M_3 &= \bigl\{\emptyset, \{1\}, \{2\}, \{3\}, \{1, 2, 3\}\bigr\}, \\
   N_5 &= \bigl\{\emptyset, \{1\}, \{1, 2\}, \{3\}, \{1, 2, 3\}\bigr\}
   \end{aligned}
   $$
   of subsets of $\{1, 2, 3\}$, ordered by $\subseteq$, are lattices. In $M_3$, writing $a = \{1\}$, $b = \{2\}$, $c = \{3\}$, any two distinct elements among $a$, $b$, $c$ have supremum $1_{M_3} = \{1, 2, 3\}$ and infimum $0_{M_3} = \emptyset$. In $N_5$, writing $a = \{1\}$, $b = \{1, 2\}$, $c = \{3\}$, we have $a \prec b$, $c$ is comparable with neither $a$ nor $b$, and $a \vee c = b \vee c = 1_{N_5}$ and $a \wedge c = b \wedge c = 0_{N_5}$.
6. (Stable matchings) $(\mathcal{S}, \preceq)$ of the entry on the lattice of stable matchings is a lattice, and $M \vee M'$ and $M \wedge M'$ of that entry are the supremum and infimum in the sense of lattices.
7. (A non-example) Let $a$, $b$, $c$, $d$ be four distinct elements, and suppose that the only pairs with $x \prec y$ in a partial order on $P = \{a, b, c, d\}$ are $a \prec c$, $a \prec d$, $b \prec c$, $b \prec d$. Then $P$ is not a lattice. The upper bounds of $\{a, b\}$ are $c$ and $d$, but it has no supremum.
:::

## 직관

순서격자인지를 확인하는 일은 두 물음에 답하는 일입니다. 두 원소를 모두 넘어서는 원소가 있는가, 있다면 그 가운데 가장 작은 것이 있는가. (7)은 첫째 물음에는 "있다"이지만 둘째 물음에 "없다"인 가장 작은 모양입니다. $c$와 $d$가 모두 $a$와 $b$ 위에 있는데 둘 사이에는 우열이 없습니다.

(2)는 수학에서 순서격자가 나타나는 흔한 까닭을 담고 있습니다. "어떤 성질을 갖는 부분집합"의 모임은 교집합으로는 닫혀 있지만 합집합으로는 닫혀 있지 않을 때가 많습니다. 그래도 전체 집합이 그 모임에 들어 있으면 두 부분집합을 품는 것들의 교집합을 잡아 상한을 만들 수 있습니다. 이때 상한은 합집합보다 클 수 있습니다. $M_3$에서 $\{1\}$과 $\{2\}$의 상한이 $\{1, 2\}$가 아니라 $\{1, 2, 3\}$인 것이 그 예입니다.

나누어떨어짐에서 최대공약수와 최소공배수는 수의 크기로 "가장 큰", "가장 작은" 것으로 정의되어 있습니다. 순서격자의 하한은 나눔의 순서로 가장 큰 공약수여야 합니다. 두 뜻이 같다는 것이 "공약수는 최대공약수를 나눈다"는 정리의 내용입니다.

## 증명

:::idea
(1), (3), (4)는 이미 증명된 성질이 상한과 하한의 정의와 같은 말임을 확인한다. (2)는 최대 원소와 두 원소의 하한이 있으면 순서격자라는 판정을 쓰고, (5)는 (2)의 특별한 경우이다.
:::

:::proof
**(1)의 증명.** $\emptyset \in \mathscr{P}(X)$이므로 공집합이 아니다. [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (10)에 의해 $\{A, B\}$의 상한은 $\bigcup \{A, B\}$, 하한은 $\bigcap \{A, B\}$이고, [[family-of-sets|집합족의 합집합과 교집합]]의 3에 의해 이것은 $A \cup B$와 $A \cap B$이다. 최소 원소와 최대 원소도 그 (10)의 (i)이다.

**(2)의 증명.** $X$는 $\mathcal{F}$의 최대 원소이다. $A, B \in \mathcal{F}$이면 (1)에 의해 $A \cap B$는 $(\mathscr{P}(X), \subseteq)$에서 $\{A, B\}$의 하한이고 $\mathcal{F}$에 속하므로, 부분순서집합의 상계와 최대·극대 원소의 (8)의 (iii)에 의해 $(\mathcal{F}, \subseteq)$에서도 하한이다. $\mathcal{F}$가 유한집합이므로 [[order-lattice|순서격자]]의 (5)에 의해 $(\mathcal{F}, \subseteq)$는 순서격자이고, $A \vee B$는 $\mathcal{U} = \{F \in \mathcal{F} : A \subseteq F \text{이고 } B \subseteq F\}$의 $\mathcal{F}$에서의 하한이다. 순서격자의 (3)에 의해 이 하한은 $\mathcal{U}$의 원소를 $\wedge$로 이은 것, 곧 $\mathcal{U}$의 원소들의 교집합 $\bigcap \mathcal{U}$이다. $A \subseteq F$이고 $B \subseteq F$인 것은 정확히 $A \cup B \subseteq F$일 때이므로 식이 나온다. $A \cup B \in \mathcal{F}$이면 $A \cup B$는 $\mathcal{U}$의 최소 원소이므로 $\bigcap \mathcal{U} = A \cup B$이다.

**(3)의 증명.** [[examples-of-partial-orders|부분순서의 예]]의 (1)의 (i)에 의해 $\mid$는 $\mathbb{N}$ 위의 부분순서이다. $a, b \in \mathbb{N}$이라 하자. [[least-common-multiple|최소공배수]]의 (2)에 의해 $\operatorname{lcm}(a, b)$는 $\{a, b\}$의 상계이고, $a \mid u$이고 $b \mid u$인 자연수 $u$는 $\operatorname{lcm}(a, b) \mid u$를 만족하므로 $\operatorname{lcm}(a, b)$는 상한이다. $\gcd(a, b)$는 $1$ 이상인 정수이고 $a$와 $b$의 공약수이므로 $\{a, b\}$의 하계이고, [[common-divisor-divides-gcd|공약수는 최대공약수를 나눈다]]의 1에 의해 $u \mid a$이고 $u \mid b$인 자연수 $u$는 $u \mid \gcd(a, b)$를 만족하므로 하한이다. 따라서 $(\mathbb{N}, \mid)$는 순서격자이다.

$a, b \in \operatorname{Div}(n)$이면 $n$은 $a$와 $b$의 공배수이므로 $\operatorname{lcm}(a, b) \mid n$이고, $\gcd(a, b) \mid a$이고 $a \mid n$이므로 $\gcd(a, b) \mid n$이다. 곧 $\operatorname{Div}(n)$은 $(\mathbb{N}, \mid)$의 $\vee$와 $\wedge$로 닫혀 있고 $1$을 원소로 가지므로 순서격자의 (7)에 의해 순서격자이고 상한과 하한은 같은 식이다. $d \in \operatorname{Div}(n)$이면 $1 \mid d$이고 $d \mid n$이므로 $1$과 $n$이 최소 원소와 최대 원소이다.

**(4)의 증명.** $x$와 $y$가 원소이면 비교 가능하므로 $x \preceq y$이거나 $y \preceq x$이다. $x \preceq y$이면 $y$는 $\{x, y\}$의 최대 원소, $x$는 최소 원소이므로 부분순서집합의 상계와 최대·극대 원소의 (4)에 의해 각각 상한과 하한이다. $y \preceq x$일 때는 역할을 바꾼다.

**(5)의 증명.** 두 집합족은 유한집합이고 $\{1, 2, 3\}$을 원소로 갖는다. $M_3$에서 $\{1\}$, $\{2\}$, $\{3\}$의 서로 다른 두 집합의 교집합은 $\emptyset$이고, $N_5$에서 $\{1\} \cap \{1, 2\} = \{1\}$이며 $\{3\}$과 $\{1\}$, $\{3\}$과 $\{1, 2\}$의 교집합은 $\emptyset$이다. $\emptyset$이나 $\{1, 2, 3\}$과의 교집합도 그 집합족에 속하므로 두 집합족은 교집합으로 닫혀 있고, (2)에 의해 순서격자이며 하한은 위의 교집합이다. $M_3$에서 원소가 $2$개 이상인 집합은 $\{1, 2, 3\}$뿐이므로 $a$, $b$, $c$의 서로 다른 두 원소의 상한은 $\{1, 2, 3\}$이다. $N_5$에서 $\{1, 3\}$을 품는 집합과 $\{1, 2, 3\}$을 품는 집합은 $\{1, 2, 3\}$뿐이므로 $a \vee c = b \vee c = \{1, 2, 3\}$이다. $\{1\} \subseteq \{1, 2\}$이고 $\{3\}$은 $\{1\}$, $\{1, 2\}$와 어느 쪽으로도 포함 관계가 없다.

**(6)의 증명.** [[stable-matching-lattice|안정 매칭의 격자]]의 (3)에 의해 $\preceq$는 $\mathcal{S}$ 위의 부분순서이고, (6)에 의해 $\mathcal{S}$에는 최대 원소가 있으므로 공집합이 아니며, (4)에 의해 $M \vee M'$과 $M \wedge M'$은 $\{M, M'\}$의 상한과 하한이다.

**(7)의 증명.** $a \preceq u$이고 $b \preceq u$인 $u \in P$를 찾는다. $a$와 $b$는 비교 가능하지 않으므로 $u$는 $a$도 $b$도 아니고, $c$와 $d$는 상계이다. 따라서 $\{a, b\}$의 상계는 $c$와 $d$이다. $c$와 $d$는 비교 가능하지 않으므로 어느 쪽도 다른 쪽 이하가 아니고, $\{a, b\}$의 상한은 없다.
:::

## 예시와 반례

:::example[$12$의 약수에서 상한과 하한]
$\operatorname{Div}(12)$에서 $4 \vee 6 = \operatorname{lcm}(4, 6) = 12$이고 $4 \wedge 6 = \gcd(4, 6) = 2$입니다. $4$와 $6$의 공약수는 $1$과 $2$이고 $1 \mid 2$이므로 $2$가 나눔의 순서로 가장 큰 공약수입니다. 또 $2 \vee 3 = 6$이고 $2 \wedge 3 = 1$입니다.
:::

:::counterexample[최소 원소와 최대 원소를 붙여도 순서격자가 되지 않을 수 있다]
(7)의 $P$에 모든 원소보다 작은 $0$과 모든 원소보다 큰 $1$을 더해 원소가 여섯인 부분순서집합을 만들어도 순서격자가 아닙니다. $\{a, b\}$의 상계는 이제 $c$, $d$, $1$이지만 여전히 가장 작은 것이 없습니다. 유한하고 최대 원소가 있다는 것만으로는 모자라고, 두 원소의 하한이 있어야 합니다. 여기서는 $\{c, d\}$의 하한이 없습니다. 그 하계 $0$, $a$, $b$ 가운데 가장 큰 것이 없기 때문입니다.
:::

:::counterexample[교집합으로 닫혀 있어도 전체가 빠지면 안 된다]
$\{1, 2\}$의 집합족 $\{\emptyset, \{1\}, \{2\}\}$는 교집합으로 닫혀 있지만 $\{1\}$과 $\{2\}$를 모두 품는 원소가 없으므로 순서격자가 아닙니다. (2)에서 $X \in \mathcal{F}$라는 가정이 필요합니다.
:::

## 확인 질문

:::check[$M_3$와 $N_5$는 순서동형인가?]
아닙니다. $N_5$에는 $\emptyset \subseteq \{1\} \subseteq \{1, 2\} \subseteq \{1, 2, 3\}$으로 원소가 $4$개인 사슬이 있지만, $M_3$의 사슬은 $\{1\}$, $\{2\}$, $\{3\}$ 가운데 많아야 하나를 가지므로 원소가 $3$개 이하입니다.
:::

:::check[$(\mathbb{N}, \mid)$에는 최소 원소와 최대 원소가 있는가?]
모든 자연수는 $1$의 배수이므로 $1$이 최소 원소입니다. 최대 원소는 모든 자연수의 배수인 자연수여야 하는데, 자연수 $n$은 $n + 1$의 배수가 아니므로 없습니다. 무한한 순서격자에는 $1_L$이 없을 수 있습니다.
:::
