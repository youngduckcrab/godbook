---
title: 정렬할 수 있는 집합의 선택함수
title_en: Choice Functions from Well-Orders
aliases: [정렬이 주는 선택함수, 최소 원소를 주는 선택함수, 정렬에서 선택함수로, choice function from a well-ordering, well-orderable sets have choice functions]
kind: theorem
field: logic-foundations
msc: ["03E25"]
level: intro
proof: full
summary: "정렬집합에서 공집합이 아닌 부분집합마다 최소 원소를 주는 함수가 선택함수임을 보여, 정렬할 수 있는 집합과 그것으로 단사가 있는 집합에는 선택함수가 있다는 것을 증명한다. 이 선택함수의 원소 둘인 집합에서의 값으로 정렬 순서를 되찾을 수 있다는 것도 보인다."
requires: [set, subset, power-set, function, injective-surjective-bijective, comparing-cardinalities, recursion-theorem, family-of-sets, partial-order, bounds-in-a-partially-ordered-set, well-ordering-principle, well-ordered-set, well-orders-of-products-and-sums, choice-function]
sources:
  - ref: open-logic-project-text
    loc: "The Well-Ordering Problem 절, Theorem thmwochoice 의 증명의 왼쪽에서 오른쪽 방향, content/set-theory/choice/wellorderingproblem.tex:38–46; The General Idea of an Ordinal 절, content/set-theory/ordinals/idea.tex:41–43; The Strength of Replacement 절, content/set-theory/replacement/strength.tex:28–33"
    checked: original
    note: "출처는 ZF 에서 정렬 공리와 선택 공리가 같다는 정리(38–40)의 한 방향을, 집합들의 집합 A 에 대해 합집합 ⋃A 를 정렬 공리로 정렬하고 'f(x) = x 의 가장 작은 원소'로 두면 이것이 A 의 선택함수라는 것으로 증명한다(43–46). 이 항목의 (1)은 같은 발상을 정렬집합 W 하나에 대해 적은 것이다. 출처는 ⋃A 를 합집합 공리로 만들지만, 이 사이트의 집합족은 집합 X 의 부분집합들의 집합이므로 합집합을 새로 만들지 않고 X 의 정렬을 쓴다((1)의 셋째 문장). 정렬 공리 'Every set can be well-ordered.' 는 content/set-theory/cardinals/cardsasords.tex:36–38 에 있다. 예 '짝수 뒤에 홀수를 둔 정렬의 선택함수'의 정렬 순서는 출처가 짝수를 크기순으로 늘어놓은 뒤 홀수를 크기순으로 두는 순서로 드는 것(The General Idea of an Ordinal 절, content/set-theory/ordinals/idea.tex:41–43; The Strength of Replacement 절, content/set-theory/replacement/strength.tex:28–33)과 같은 순서이다. 출처의 자연수는 0 부터이고 이 사이트의 ℕ 은 1 부터이다."
  - ref: sep-axiom-of-choice
    loc: "1. Origins and Chronology of the Axiom of Choice, sep-ac.txt:71–78, 102–108; 4. Mathematical Applications of the Axiom of Choice, sep-ac.txt:577–581"
    checked: original
    note: "출처는 실수의 두 원소 집합들의 모임에서 작은 원소를 주는 함수와 큰 원소를 주는 함수를 선택함수의 예로 든다(102–108). 예 '원소 셋인 집합의 정렬과 선택함수'에서 보통의 순서와 거꾸로 된 순서가 주는, 늘 가장 작은 수와 늘 가장 큰 수를 주는 두 선택함수는 같은 발상이다. 출처는 체르멜로가 1904년에 선택 공리에서 정렬 정리를 증명한 뒤 둘이 같다는 것이 곧 알려졌다고 적는다(577–581). 이 항목의 (1)은 그 가운데 정렬에서 선택함수로 가는 쪽이다. 같은 예에서 선택함수의 개수 24 를 부분집합마다의 가짓수의 곱으로 세는 것은 출처가 인용하는 체르멜로의 'covering 의 개수는 부분집합 M′ 들의 크기의 곱과 같다'(71–78)와 같은 발상이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. 선택함수의 개수(3원소 24, 4원소 20736)와 정렬에서 온 것의 개수 재계산, OL·SEP 위치 대조."
added: 2026-12-15
---

:::statement
정렬집합, 정렬할 수 있다는 것, 최소 원소 $\min E$는 [[well-ordered-set|정렬집합]]과 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이고, $X$의 선택함수와 집합족의 선택함수는 [[choice-function|선택함수]]의 것이다. $|X| \le |W|$는 [[comparing-cardinalities|크기의 비교]]의 표기이다.

$(W, \preceq)$가 정렬집합이면 공집합이 아닌 모든 $A \subseteq W$가 최소 원소를 가지므로, 공집합이 아닌 $A \subseteq W$마다 $c_{\preceq}(A) = \min A$로 정한 함수

$$c_{\preceq} : \mathscr{P}(W) - \{\emptyset\} \to W$$

를 둘 수 있다. 이것을 $\preceq$**가 주는 선택함수**라 한다. 다음이 성립한다.

1. (정렬이 주는 선택함수) $(W, \preceq)$가 정렬집합이면 $c_{\preceq}$는 $W$의 선택함수이다. 따라서 정렬할 수 있는 집합에는 선택함수가 있다. 특히 $X$를 정렬할 수 있으면 $\emptyset$을 원소로 갖지 않는 $X$의 모든 집합족이 선택함수를 갖는다.
2. (선택함수에서 순서를 되찾기) $(W, \preceq)$가 정렬집합이면 모든 $x, y \in W$에 대하여 $x \preceq y$인 것은 정확히 $c_{\preceq}(\{x, y\}) = x$일 때이다. 따라서 $\preceq$와 $\preceq'$이 같은 집합 $W$ 위의 정렬 순서이고 $c_{\preceq} = c_{\preceq'}$이면 $\preceq = \preceq'$이다.
3. (단사로 들어가는 집합) $X$가 집합이고 $W$를 정렬할 수 있으며 $|X| \le |W|$이면 $X$에 선택함수가 있다.
4. (자연수에서) $(\mathbb{N}, \le)$가 주는 선택함수 $c_{\le}$는 [[choice-function|선택함수]]의 (4)의 $c_{\mathbb{N}}$과 같다.
:::

:::english
If $(W, \preceq)$ is a well-ordered set, let $c_{\preceq}(A) = \min A$ for every nonempty $A \subseteq W$; this $c_{\preceq} : \mathscr{P}(W) - \{\emptyset\} \to W$ is called the choice function given by $\preceq$.

1. $c_{\preceq}$ is a choice function of $W$. Hence every well-orderable set has a choice function, and if $X$ is well-orderable, every family of nonempty subsets of $X$ has a choice function.
2. For $x, y \in W$, $x \preceq y$ if and only if $c_{\preceq}(\{x, y\}) = x$. Hence two well-orders on the same set that give the same choice function are equal.
3. If $W$ is well-orderable and $|X| \le |W|$, then $X$ has a choice function.
4. The choice function given by $(\mathbb{N}, \le)$ is the function $c_{\mathbb{N}}$ of the entry on choice functions.
:::

## 직관

정렬 순서가 있으면 "가장 작은 원소"라는 조건 하나로 모든 공집합이 아닌 부분집합에서 원소를 하나씩 정할 수 있습니다. 선택함수가 하는 일이 바로 이것이고, [[choice-function|선택함수]]의 (4)가 $\mathbb{N}$에서 한 일을 정렬집합 전체로 넓힌 것이 (1)입니다. 정렬 순서가 아닌 전순서에서는 가장 작은 원소를 주는 규칙이 선택함수를 정하지 못합니다. $(\mathbb{Z}, \le)$에서는 $\mathbb{Z}$ 자신이 가장 작은 원소를 갖지 않습니다.

(2)는 이 선택함수가 순서를 잃지 않는다는 뜻입니다. 원소 둘인 집합 $\{x, y\}$에서 고른 원소가 둘 가운데 작은 쪽이므로, 선택함수의 값만 보고 어느 쪽이 작은지를 알 수 있습니다. 그래서 같은 집합 위의 서로 다른 정렬 순서는 서로 다른 선택함수를 줍니다. 거꾸로, 원소가 셋 이상인 집합에는 어느 정렬 순서에서도 오지 않는 선택함수가 있습니다. 아래 반례가 원소 셋인 집합에서 그런 선택함수입니다.

## 증명

:::idea
최소 원소는 있으면 하나뿐이므로 $c_{\preceq}$는 함수이고, 최소 원소는 그 집합의 원소이므로 선택함수입니다. (2)는 원소 둘인 집합의 최소 원소를 정의대로 읽은 것입니다.
:::

:::proof
아래에서 "정렬 (n)"은 [[well-ordered-set|정렬집합]]의 번호이고, "선택 (n)"은 [[choice-function|선택함수]]의 번호이다.

**정의에 대하여.** 공집합이 아닌 $A \subseteq W$는 정렬집합의 정의에 의해 최소 원소를 갖고, 정렬 (3)의 (i)에 의해 그것은 하나뿐이다. 그래서 [[recursion-theorem|재귀 정리]]의 (1)에 의해 순서쌍 $(A, \min A)$ 전체의 집합 $c_{\preceq}$는 $\mathscr{P}(W) - \{\emptyset\}$에서 $W$로의 함수이다.

**(1)** 최소 원소의 정의에 의해 $\min A \in A$이므로 공집합이 아닌 모든 $A \subseteq W$에서 $c_{\preceq}(A) \in A$이다. 곧 $c_{\preceq}$는 $W$의 선택함수이다. 집합 $X$를 정렬할 수 있으면 $X$ 위의 정렬 순서 $\preceq$가 있고 $c_{\preceq}$가 $X$의 선택함수이다. 그러면 선택 (2)에 의해 $\emptyset$을 원소로 갖지 않는 $X$의 모든 집합족 $\mathcal{A}$에서 제한 $c_{\preceq}|_{\mathcal{A}}$가 $\mathcal{A}$의 선택함수이다.

**(2)** $x \preceq y$라 하자. $x \in \{x, y\}$이고 $x \preceq x$, $x \preceq y$이므로 $x$는 $\{x, y\}$의 하계이고 그 원소이다. 곧 $x$는 $\{x, y\}$의 최소 원소이고, 최소 원소는 하나뿐이므로 $c_{\preceq}(\{x, y\}) = x$이다. 거꾸로 $c_{\preceq}(\{x, y\}) = x$이면 $x$는 $\{x, y\}$의 최소 원소이므로 $\{x, y\}$의 하계이고, 따라서 $x \preceq y$이다.

$\preceq$와 $\preceq'$이 $W$ 위의 정렬 순서이고 $c_{\preceq} = c_{\preceq'}$이라 하자. $x, y \in W$이면 앞 문단에 의해 $x \preceq y$인 것은 정확히 $c_{\preceq}(\{x, y\}) = x$일 때이고, 이것은 $c_{\preceq'}(\{x, y\}) = x$와 같으며, 앞 문단을 $\preceq'$에 쓰면 이것은 정확히 $x \preceq' y$일 때이다. 두 관계는 $W \times W$의 부분집합으로서 같은 순서쌍을 가지므로 $\preceq = \preceq'$이다.

**(3)** $W$ 위의 정렬 순서 $\preceq$를 하나 잡으면 (1)에 의해 $c_{\preceq}$는 $W$의 선택함수이다. $|X| \le |W|$이므로 선택 (3)에 의해 $X$에 선택함수가 있다.

**(4)** $(\mathbb{N}, \le)$는 정렬 (7)의 (i)에 의해 정렬집합이므로 $c_{\le}$가 정해진다. $c_{\le}$와 $c_{\mathbb{N}}$은 둘 다 정의역이 $\mathscr{P}(\mathbb{N}) - \{\emptyset\}$이다. 공집합이 아닌 $A \subseteq \mathbb{N}$에서 $c_{\le}(A)$는 $(\mathbb{N}, \le)$에서 정한 $A$의 최소 원소이고, $c_{\mathbb{N}}(A)$는 [[well-ordering-principle|정렬 원리]]의 뜻으로 $A$의 최소 원소이다. [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (9)의 (i)에 의해 둘은 같다. 따라서 $c_{\le} = c_{\mathbb{N}}$이다.
:::

## 예시와 반례

:::example[원소 셋인 집합의 정렬과 선택함수]
$X = \{1, 2, 3\}$ 위의 정렬 순서는 세 원소를 한 줄로 세우는 방법 수만큼, 곧 $6$개 있습니다([[well-ordered-set|정렬집합]]의 (7)의 (iii)에 의해 유한집합 위의 전순서는 모두 정렬 순서입니다). 각 정렬 순서는 (1)에 의해 선택함수를 하나씩 주고, (2)에 의해 서로 다른 정렬 순서는 서로 다른 선택함수를 줍니다. $X$의 선택함수는 원소 하나인 부분집합 셋에서 값이 정해지고, 원소 둘인 부분집합 셋에서 두 가지씩, $X$ 자신에서 세 가지 값을 줄 수 있으므로 $2 \cdot 2 \cdot 2 \cdot 3 = 24$개입니다. 그 가운데 $6$개가 정렬 순서에서 온 것입니다. 보통의 순서 $1 \le 2 \le 3$이 주는 선택함수는 언제나 가장 작은 수를 주고, 거꾸로 된 순서 $3, 2, 1$이 주는 선택함수는 언제나 가장 큰 수를 줍니다.
:::

:::counterexample[어느 정렬 순서에서도 오지 않는 선택함수]
$X = \{1, 2, 3\}$의 선택함수 $c$를 $c(\{1, 2\}) = 1$, $c(\{2, 3\}) = 2$, $c(\{1, 3\}) = 3$, $c(X) = 1$, 원소 하나인 집합에서는 그 원소로 정합시다. 어떤 정렬 순서 $\preceq$에 대해 $c = c_{\preceq}$라면, (2)에 의해 $1 \preceq 2$, $2 \preceq 3$, $3 \preceq 1$이고 추이성으로 $1 \preceq 3$이 되어, 반대칭성에 의해 $1 = 3$이 됩니다. 이것은 거짓이므로 $c$는 어느 정렬 순서가 주는 선택함수도 아닙니다. 원소 둘인 집합에서의 값이 한 바퀴 도는 것이 걸림돌이고, 이런 선택함수는 $24$개 가운데 $24 - 6 = 18$개입니다.
:::

:::example[짝수 뒤에 홀수를 둔 정렬의 선택함수]
[[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (4)의 (iii)의 정렬 순서 $\preceq_2$는 $\mathbb{N}$의 짝수를 크기순으로 모두 늘어놓은 뒤에 홀수를 크기순으로 둡니다. 그래서 $\preceq_2$가 주는 선택함수는 공집합이 아닌 $A \subseteq \mathbb{N}$이 짝수를 가지면 $A$의 가장 작은 짝수를, 짝수를 갖지 않으면 $A$의 가장 작은 홀수를 줍니다. 예를 들어 $c_{\preceq_2}(\{1, 2\}) = 2$, $c_{\preceq_2}(\{3, 5, 7\}) = 3$입니다. $c_{\le}(\{1, 2\}) = 1$이므로 $c_{\preceq_2} \ne c_{\le}$이고, (2)대로 $\preceq_2$와 $\le$가 다른 순서라는 것이 원소 둘인 집합 $\{1, 2\}$에서 드러납니다.
:::

## 확인 질문

:::check[전순서만 있고 정렬 순서가 아니면 최소 원소를 주는 함수가 선택함수가 되는가?]
되지 않습니다. 정렬 순서가 아닌 전순서에는 최소 원소가 없는 공집합이 아닌 부분집합이 있으므로, 그 부분집합에서 값을 정하지 못해 $\mathscr{P}(W) - \{\emptyset\}$ 전체 위의 함수가 생기지 않습니다. $(\mathbb{Z}, \le)$에서는 $\mathbb{Z}$ 자신이 그런 부분집합입니다([[well-ordered-set|정렬집합]]의 (7)의 (ii)).
:::

:::check[(2)로 $c_{\preceq}$에서 순서를 되찾을 때 쓰는 값은 어느 것인가?]
원소가 둘 이하인 부분집합에서의 값뿐입니다. $x = y$이면 $\{x, y\} = \{x\}$이고 $c_{\preceq}(\{x\}) = x$이므로 $x \preceq x$와 맞고, $x \ne y$이면 원소 둘인 집합 $\{x, y\}$에서의 값이 둘 가운데 작은 쪽을 알려 줍니다. 원소가 셋 이상인 부분집합에서의 값도 최소 원소이므로 순서로 정해지고, 순서는 원소가 둘 이하인 부분집합에서의 값으로 정해집니다.
:::
