---
title: 부분 재귀 함수의 가장 작은 번호 전체
title_en: The Set of Least Numbers of Partial Recursive Functions
aliases: [가장 작은 번호의 집합, 최소 번호의 집합, minimal programs, set of minimal indices, least indices]
kind: proposition
field: logic-foundations
msc: ["03D25"]
level: undergrad
proof: full
summary: 1자리 부분 재귀 함수마다 그것을 정하는 수 가운데 가장 작은 것만 모은 집합은 무한집합이지만, 그 무한 부분집합 가운데 계산 가능 열거 집합은 없다. 그런 부분집합이 있으면 x 마다 x 보다 큰 원소를 찾아 주는 재귀 함수가 있고, 그 표기 고정점 e 는 e 보다 큰 가장 작은 번호와 같은 부분함수를 정하게 되어 모순이다.
requires: [kleene-normal-form-theorem, computably-enumerable-set, finite-set, partial-recursive-function, adding-or-removing-an-element, subset-of-finite-set, well-ordering-principle, basic-primitive-recursive-functions, pairing-on-nonnegative-integers, primitive-recursive-relation, decidable-set-and-relation, kleene-fixed-point-theorem, notation-for-partial-recursive-functions, code-of-finite-sequence, ce-sets-equivalent-definitions]
sources:
  - ref: open-logic-project-text
    loc: "The Fixed-Point Theorem 절, content/computability/computability-theory/fixed-point-thm.tex:60–149"
    checked: original
    note: "증명에 쓰는 고정점 정리의 근거이다. 증명은 이 정리의 둘째 꼴을 x 보다 큰 원소를 내는 함수에 쓴 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\llbracket e \rrbracket_1$은 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 것이고, 계산 가능 열거 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이며, 무한집합은 [[finite-set|유한집합과 원소의 개수]]의 것이다. 부분 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이다.
$$
\begin{aligned}
&M = \{e \in \mathbb{Z}_{\ge 0} : {} \\
&\quad i < e \text{인 모든 수 } i\text{에서} \\
&\quad \llbracket i \rrbracket_1 \ne \llbracket e \rrbracket_1\}
\end{aligned}
$$
로 둔다. $M$의 원소는 자기가 정하는 $1$자리 부분함수를 정하는 수 가운데 가장 작은 것이다.

다음이 성립한다.

1. (하나씩) $1$자리 부분 재귀 함수 $h$마다 $h = \llbracket e \rrbracket_1$인 $e \in M$이 정확히 하나 있다. $M$은 무한집합이다.
2. (무한 부분집합) $B \subseteq M$이 무한집합이면 $B$는 계산 가능 열거 집합이 아니다.
3. ($M$ 자신) $M$은 계산 가능 열거 집합이 아니고, 결정가능 집합도 아니다.
:::

:::english
$\llbracket e \rrbracket_1$ is as in "Kleene's normal form theorem", computably enumerable sets are as in "computably enumerable set", and infinite sets are as in "finite sets and the number of elements". Partial recursive functions are as in "partial recursive functions and recursive functions". Let $M$ be the set of numbers $e$ such that $\llbracket i \rrbracket_1 \ne \llbracket e \rrbracket_1$ for all numbers $i < e$. An element of $M$ is the least number determining the $1$-place partial function that it determines.

The following hold.

1. (One for each) For each $1$-place partial recursive function $h$ there is exactly one $e \in M$ with $h = \llbracket e \rrbracket_1$. The set $M$ is infinite.
2. (Infinite subsets) If $B \subseteq M$ is infinite, then $B$ is not computably enumerable.
3. ($M$ itself) $M$ is not computably enumerable, and it is not decidable.
:::

## 직관

같은 일을 하는 프로그램은 끝없이 많습니다. 그 가운데 번호가 가장 작은 것만 남기고 나머지를 버리면, 일마다 대표 하나씩만 있는 깔끔한 목록이 됩니다. 이 명제는 그런 목록을 계산으로 만들 수 없다고 말합니다. 전부는커녕, 가장 작은 번호를 끝없이 많이 찾아 주는 방법조차 없습니다.

까닭은 고정점 정리입니다. 가장 작은 번호를 끝없이 많이 내놓는 방법이 있다면, 프로그램 $x$를 받아 "$x$보다 큰 가장 작은 번호 하나를 찾아 그것이 하는 일을 하라"로 바꿀 수 있습니다. 이 바꾸기에도 하는 일이 그대로인 프로그램 $e$가 있습니다. 그러면 찾아낸 번호 $f(e)$는 $e$와 같은 일을 하면서 $e$보다 큽니다. 더 작은 $e$가 같은 일을 하므로 $f(e)$는 가장 작은 번호일 수 없습니다.

## 증명

:::idea
$B$가 계산 가능 열거 집합이고 무한집합이면, $x$마다 $x$보다 큰 $B$의 원소를 내는 재귀 함수 $f$를 만들 수 있다. $f$의 표기 고정점을 본다.
:::

:::hint
$B = \{b : \exists y\, R(b, y)\}$일 때, 원소와 증인을 짝지은 수 $z$를 찾는다.
:::

:::proof
먼저 다음을 보인다. $B \subseteq \mathbb{Z}_{\ge 0}$이 무한집합이면 모든 수 $x$에서 $b > x$인 $b \in B$가 있다. 그런 $b$가 없으면 $B \subseteq \{0\} \cup \{1, \dots, x\}$이고, 오른쪽은 [[finite-set|유한집합과 원소의 개수]]의 (F2)와 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 유한집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $B$가 유한집합이 되기 때문이다.

**(1)** $h$가 $1$자리 부분 재귀 함수이면 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (3)에 의해 $h = \llbracket e \rrbracket_1$인 수 $e$가 있고, [[well-ordering-principle|정렬 원리]]의 (3)에 의해 그런 가장 작은 $e$가 있다. 이 $e$는 $M$에 든다. $e, e' \in M$이고 $\llbracket e \rrbracket_1 = \llbracket e' \rrbracket_1$이면, $M$의 정의에 의해 $e < e'$도 $e' < e$도 아니므로 $e = e'$이다.

$M$이 유한집합이라 하자. $e \in M$이고 $\llbracket e \rrbracket_1$이 $\langle 0 \rangle$에서 정의되는 $e$의 값 $\llbracket e \rrbracket_1(0)$은 유한 개이므로, 그 값들을 모두 더하고 $1$을 더한 수 $a$는 그 값들 모두보다 크다. 값이 늘 $a$인 $\operatorname{Const}^1_a$는 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1)과 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (4)에 의해 부분 재귀 함수이므로, 위에서 보인 것에 의해 $\llbracket e \rrbracket_1 = \operatorname{Const}^1_a$인 $e \in M$이 있다. 그런데 $\llbracket e \rrbracket_1(0) = a$는 $a$보다 작아야 하므로 모순이다. 따라서 $M$은 무한집합이다.

**(2)** $B \subseteq M$이 무한집합이고 계산 가능 열거 집합이라 하자. $B = \{b : \exists y\, R(b, y)\}$인 $2$자리 재귀 관계 $R$이 있다. $\operatorname{left}$, $\operatorname{right}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것이고 그 (4)에 의해 원시 재귀 함수이다. $S(x, z)$를 "$R(\operatorname{left}(z), \operatorname{right}(z))$이고 $x < \operatorname{left}(z)$"로 두면 [[primitive-recursive-relation|원시 재귀 관계]]의 (1)과 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1), (3), (2)에 의해 $S$는 재귀 관계이다. 수 $x$마다 $b > x$인 $b \in B$와 $R(b, y)$인 $y$가 있고, 짝짓기의 (2)에 의해 $z = \operatorname{pair}(b, y)$에서 $S(x, z)$이다. 따라서 재귀 관계와 결정가능 집합의 (5)에 의해 $\langle x \rangle$에서 값이 $\mu z\, [S(x, z)]$인 함수는 재귀 함수이고,
$$
f(x) = \operatorname{left}(\mu z\, [S(x, z)])
$$
인 $1$자리 함수 $f$는 부분 재귀 함수와 재귀 함수의 (5)에 의해 재귀 함수이다. $S$의 정의에 의해 모든 $x$에서 $f(x) \in B$이고 $x < f(x)$이다.

[[kleene-fixed-point-theorem|클리니의 고정점 정리]]의 (2)에 의해 $\llbracket e \rrbracket_1 = \llbracket f(e) \rrbracket_1$인 $e$가 있다. $e < f(e)$이므로 $M$의 정의에 의해 $f(e) \notin M$이다. 그런데 $f(e) \in B \subseteq M$이므로 모순이다.

**(3)** (1)에 의해 $M$은 $M$의 무한 부분집합이므로 (2)에 의해 계산 가능 열거 집합이 아니다. 결정가능 집합은 계산 가능 열거 집합이므로([[computably-enumerable-set|계산 가능 열거 집합]]의 (1)) $M$은 결정가능 집합도 아니다.
:::

## 예시와 반례

:::example[가장 작은 두 원소]
$0 \in M$입니다. $0$보다 작은 수가 없기 때문입니다. $0$은 표기가 아니므로 $\llbracket 0 \rrbracket_1 = \emptyset$입니다. $1 \le e \le 23$인 $e$는 $1$자리 표기가 아니라는 것을 확인해 봅시다. $1$자리 표기는 둘째 성분이 $1$인 길이 $2$ 이상의 열의 부호입니다([[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (1), (3)). 첫 성분이 $a$이면 처음 두 성분의 부호는
$$
\begin{aligned}
\operatorname{code}(a, 1) &= \operatorname{pair}(2a + 1, 1) + 1 \\
&= 2^{2a+1} \cdot 3
\end{aligned}
$$
이고, [[code-of-finite-sequence|유한열의 부호]]의 (2)에 의해 전체의 부호는 이보다 작지 않습니다. 첫 성분이 $1$ 이상이면 이 값이 $24$ 이상입니다. 첫 성분이 $0$인 표기는 $\operatorname{code}(0, 0) = 2$뿐이고 이것은 $0$자리 표기입니다. 따라서 $1 \le e \le 23$이면 $\llbracket e \rrbracket_1 = \emptyset = \llbracket 0 \rrbracket_1$이어서 $e \notin M$입니다. $\llbracket 24 \rrbracket_1 = \operatorname{Succ}$는 공집합이 아니므로 $24 \in M$입니다. $M$의 원소는 작은 것부터 $0, 24, \dots$입니다.
:::

:::counterexample[유한 부분집합과 M 밖의 집합]
(2)의 두 가정은 모두 필요합니다. $\{0, 24\}$는 $M$의 부분집합이고 [[primitive-recursive-relation|원시 재귀 관계]]의 (1)–(3)에 의해 결정가능 집합이므로 계산 가능 열거 집합이지만 유한집합입니다. 또 $1$자리 표기 전체의 집합은 부분 재귀 함수의 표기의 (2)에 의해 결정가능 집합이고, 모든 $a$에서 $\operatorname{Const}^1_a$의 표기를 품으므로 무한집합이지만 $M$의 부분집합이 아닙니다. 공집합을 정하는 $1$자리 표기가 있고(같은 항목의 (4)) 그것은 $0$보다 크므로 $M$에 들지 않습니다.
:::

## 확인 질문

:::check[1자리 재귀 함수의 값 전체가 M 이 될 수 있는가?]
될 수 없습니다. [[ce-sets-equivalent-definitions|계산 가능 열거 집합의 동치인 정의]]의 (1)에 의해 재귀 함수의 값 전체는 계산 가능 열거 집합인데 (3)에 의해 $M$은 그렇지 않습니다. 더구나 $M$의 원소만 내놓는 재귀 함수의 값 전체는 (2)에 의해 유한집합입니다.
:::

:::check[x 가 주어졌을 때 ⟦x⟧₁ 을 정하는 가장 작은 번호를 내는 함수는 재귀 함수인가?]
아닙니다. 그 함수를 $p$라 하면 $p(x) = x$인 것이 정확히 $x \in M$일 때입니다. $p$가 재귀 함수이면 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (3)과 (7)에 의해 $M$이 결정가능 집합이 되어 (3)과 어긋납니다.
:::
