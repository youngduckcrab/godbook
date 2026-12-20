---
title: 준순서
title_en: Preorder
aliases: [준순서집합, 순서를 지키는 함수, preorder, preordered set, quasi-order, order-preserving map]
kind: definition
field: category-theory
msc: ["06A75"]
level: undergrad
summary: 집합 위의 관계가 반사적이고 추이적이면 준순서라 한다. 부분순서와 동치관계는 준순서이고, 정수 위의 나누어떨어짐은 부분순서가 아닌 준순서이다. 서로 아래에 있다는 관계가 동치관계라는 것, 제한과 뒤집기, 준순서집합 사이의 순서를 지키는 함수와 그 합성을 다룬다.
requires: [set, subset, cartesian-product, function, function-composition, inverse-function, relation, properties-of-relations, equivalence-relation, divisibility, well-ordering-principle, integral-domain, partial-order, examples-of-partial-orders, order-preserving-map]
sources:
  - ref: leinster-basic-category-theory
    loc: 1.1절 Categories, Examples 1.1.8(e), pp.15–16. 순서를 지키는 함수는 1.2절 Functors, Example 1.2.9, p.22
    checked: original
    note: "출처 Examples 1.1.8(e)(p.15)는 준순서를 'a reflexive transitive binary relation' 으로, 준순서집합 (S, ≤) 를 집합과 그 위의 준순서의 쌍으로 정의하고, 예로 ℝ 의 보통의 ≤, {1, …, 10} 의 부분집합들의 ⊆, ℤ 위의 나누어떨어짐을 든다. 이어서 order 를 'if A ≤ B and B ≤ A then A = B' 인 준순서라 하고(p.15), 나누어떨어짐이 order 가 아닌 예로 '2 | −2 and −2 | 2 but 2 ≠ −2' 를 든다(p.16). 이 사이트에서 order 는 집합론 기초의 부분순서이고, (1)과 (2)가 출처의 이 두 문장이다. 출처는 준순서를 ≤ 로 쓰고, 이 항목은 집합론 기초의 부분순서와 같은 기호 ≼ 를 쓴다. 출처 Example 1.2.9(p.22)는 (pre)ordered set 사이의 order-preserving map 을 'a function f : A → B such that a ≤ a′ ⟹ f(a) ≤ f(a′)' 으로 적는다. 이 항목의 (6)의 정의가 그것이다. 예시 '제곱으로 비교하는 준순서'의 1 과 −1 은 출처의 나누어떨어짐의 예 2 와 −2 와 같은 구실을 한다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
관계와 반사적·대칭적·추이적은 [[relation]]와 [[properties-of-relations|반사적, 대칭적, 추이적 관계 항목]]의 것이고, 반대칭적, 부분순서, 제한한 순서, 거꾸로 된 순서는 [[partial-order|부분순서와 전순서]]의 것이며, 동치관계는 [[equivalence-relation]]의 것이다.

**준순서.** 집합 $S$ 위의 관계 $\preceq$가 **준순서**(preorder)인 것은 정확히 $\preceq$가 반사적이고 추이적일 때이다. 집합 $S$와 $S$ 위의 준순서 $\preceq$의 쌍 $(S, \preceq)$를 **준순서집합**(preordered set)이라 한다. $x \succeq y$는 $y \preceq x$를 뜻한다.

다음이 성립한다. (3)–(5)에서 $(S, \preceq)$는 준순서집합이다.

1. (부분순서와 동치관계) 집합 $S$ 위의 부분순서와 동치관계는 모두 준순서이다. $S$ 위의 준순서가 부분순서인 것은 정확히 그것이 반대칭적일 때이다.
2. (나누어떨어짐) $\mathbb{Z}$ 위의 관계 $\{(a, b) \in \mathbb{Z} \times \mathbb{Z} : a \mid b\}$는 준순서이고 부분순서가 아니다.
3. (서로 아래에 있는 원소) $S$ 위의 관계
   $$
   \begin{aligned}
   \{(x, y) \in S \times S :\ &x \preceq y \\
   &\text{이고 } y \preceq x\}
   \end{aligned}
   $$
   는 동치관계이다. $\preceq$가 부분순서인 것은 정확히 이 관계가 같음, 곧 $\{(x, x) : x \in S\}$일 때이다.
4. (제한과 뒤집기) $Q \subseteq S$이면 $\{(x, y) \in Q \times Q : x \preceq y\}$는 $Q$ 위의 준순서이다. 역관계 $\{(x, y) \in S \times S : y \preceq x\}$는 $S$ 위의 준순서이고, 이것을 $\succeq$로 쓴다.
5. (작은 경우) 공집합 위의 관계는 공집합 하나뿐이고 그것은 준순서이다. 집합 $S$ 위의 같음 $\{(x, x) : x \in S\}$와 관계 $S \times S$는 준순서이다.
6. (순서를 지키는 함수) $(S, \preceq_1)$, $(T, \preceq_2)$, $(U, \preceq_3)$이 준순서집합이라 하자. [[function|함수]] $f : S \to T$가 $(S, \preceq_1)$에서 $(T, \preceq_2)$로의 **순서를 지키는 함수**(order-preserving map)인 것은 정확히 모든 $x, y \in S$에 대하여 $x \preceq_1 y$이면 $f(x) \preceq_2 f(y)$일 때이다.
   - (i) $\preceq_1$과 $\preceq_2$가 부분순서이면 이 정의는 [[order-preserving-map|순서를 지키는 함수]]의 정의와 같은 조건이다.
   - (ii) [[inverse-function|항등함수]] $i_S$는 $(S, \preceq_1)$에서 $(S, \preceq_1)$로의 순서를 지키는 함수이다. $f : S \to T$와 $g : T \to U$가 순서를 지키는 함수이면 [[function-composition|합성]] $g \circ f$도 $(S, \preceq_1)$에서 $(U, \preceq_3)$로의 순서를 지키는 함수이다.
:::

:::english
Relations and reflexive, symmetric and transitive relations are as in the language-of-mathematics items; antisymmetric relations, partial orders, restricted orders and reversed orders are as in the item on partial orders; equivalence relations are as in the item on equivalence relations.

**Preorder.** A relation $\preceq$ on a set $S$ is a **preorder** exactly when it is reflexive and transitive. The pair $(S, \preceq)$ of a set $S$ and a preorder on it is a **preordered set**. We write $x \succeq y$ for $y \preceq x$.

The following hold, where in (3)–(5) $(S, \preceq)$ is a preordered set.

1. (Partial orders and equivalence relations) Partial orders and equivalence relations on a set $S$ are preorders. A preorder on $S$ is a partial order exactly when it is antisymmetric.
2. (Divisibility) The relation $\{(a, b) \in \mathbb{Z} \times \mathbb{Z} : a \mid b\}$ on $\mathbb{Z}$ is a preorder and not a partial order.
3. (Elements below each other) The relation $\{(x, y) \in S \times S : x \preceq y \text{ and } y \preceq x\}$ on $S$ is an equivalence relation. The preorder $\preceq$ is a partial order exactly when this relation is equality, that is, $\{(x, x) : x \in S\}$.
4. (Restriction and reversal) If $Q \subseteq S$, then $\{(x, y) \in Q \times Q : x \preceq y\}$ is a preorder on $Q$. The converse relation $\{(x, y) \in S \times S : y \preceq x\}$ is a preorder on $S$, written $\succeq$.
5. (Small cases) The only relation on the empty set is the empty set, and it is a preorder. On a set $S$, equality $\{(x, x) : x \in S\}$ and the relation $S \times S$ are preorders.
6. (Order-preserving maps) Let $(S, \preceq_1)$, $(T, \preceq_2)$, $(U, \preceq_3)$ be preordered sets. A function $f : S \to T$ is an **order-preserving map** from $(S, \preceq_1)$ to $(T, \preceq_2)$ exactly when $x \preceq_1 y$ implies $f(x) \preceq_2 f(y)$ for all $x, y \in S$.
   - (i) If $\preceq_1$ and $\preceq_2$ are partial orders, this is the same condition as in the definition of order-preserving maps between partially ordered sets.
   - (ii) The identity function $i_S$ is an order-preserving map from $(S, \preceq_1)$ to itself. If $f : S \to T$ and $g : T \to U$ are order-preserving, so is the composite $g \circ f$ from $(S, \preceq_1)$ to $(U, \preceq_3)$.
:::

## 직관

준순서는 "아래에 있거나 같은 높이에 있다"는 관계입니다. 부분순서는 높이가 같은 두 원소가 같은 원소이기를 요구하지만(반대칭성), 준순서는 그것을 요구하지 않습니다. 정수의 나누어떨어짐에서 $2 \mid -2$이고 $-2 \mid 2$이지만 $2 \ne -2$입니다. 두 수는 "나누어떨어짐으로는 구별되지 않는" 서로 다른 원소입니다.

(3)은 이 "같은 높이"가 동치관계라는 것입니다. 준순서는 같은 높이의 원소들을 한 덩어리로 보면 부분순서처럼 생겼습니다. 부분순서는 덩어리마다 원소가 하나뿐인 준순서입니다.

동치관계도 준순서라는 것((1))은 대칭성을 빼고 반사성과 추이성만 보기 때문입니다. 동치관계에서는 $x \preceq y$이면 $y \preceq x$이므로, 비교되는 두 원소는 늘 같은 높이에 있습니다.

:::remark[(1)–(3)의 증명]
(1) 부분순서와 동치관계는 정의에 의해 반사적이고 추이적이다. 부분순서는 반사적, 반대칭적, 추이적인 관계이므로, 준순서가 부분순서인 것은 정확히 반대칭적일 때이다.

(2) [[examples-of-partial-orders|부분순서의 예]]의 (1)의 (iv)에 의해 이 관계는 반사적이고 추이적이지만 반대칭적이 아니다. 따라서 (1)에 의해 준순서이고 부분순서가 아니다.

(3) 이 관계를 $E$라 하자. 반사성: $x \preceq x$이므로 $(x, x) \in E$이다. 대칭성: $(x, y) \in E$이면 $x \preceq y$이고 $y \preceq x$이므로 $(y, x) \in E$이다. 추이성: $(x, y), (y, z) \in E$이면 $x \preceq y \preceq z$에서 $x \preceq z$이고 $z \preceq y \preceq x$에서 $z \preceq x$이므로 $(x, z) \in E$이다. $\preceq$가 반대칭적이면 $(x, y) \in E$에서 $x = y$이므로 $E \subseteq \{(x, x) : x \in S\}$이고, 반사성에 의해 같다. 거꾸로 $E = \{(x, x) : x \in S\}$이면 $x \preceq y$이고 $y \preceq x$일 때 $(x, y) \in E$이므로 $x = y$, 곧 $\preceq$는 반대칭적이고 (1)에 의해 부분순서이다.
:::

:::remark[(4)–(6)의 증명]
(4) $x, y, z \in Q$이면 $x \preceq x$이고, $x \preceq y$와 $y \preceq z$에서 $x \preceq z$이므로 제한한 관계는 반사적이고 추이적이다. 역관계: $x \succeq x$는 $x \preceq x$이고, $x \succeq y$이고 $y \succeq z$이면 $z \preceq y \preceq x$에서 $z \preceq x$, 곧 $x \succeq z$이다.

(5) $\emptyset \times \emptyset = \emptyset$이므로 공집합 위의 관계는 공집합의 부분집합, 곧 공집합뿐이고, 반사성과 추이성은 원소가 없으므로 성립한다. 같음은 반사적이고, $(x, y)$와 $(y, z)$가 같음에 속하면 $x = y = z$이므로 $(x, z)$도 속한다. $S \times S$는 $S$의 모든 순서쌍을 담으므로 반사적이고 추이적이다.

(6) (i) 두 정의의 조건은 글자 그대로 같다. (ii) $x \preceq_1 y$이면 $i_S(x) = x \preceq_1 y = i_S(y)$이다. $x \preceq_1 y$이면 $f(x) \preceq_2 f(y)$이고, 그러면 $g(f(x)) \preceq_3 g(f(y))$, 곧 $(g \circ f)(x) \preceq_3 (g \circ f)(y)$이다.
:::

## 예시와 반례

:::example[제곱으로 비교하는 준순서]
$\mathbb{Z}$ 위에 $a \preceq b$를 "$a^2 \le b^2$"으로 정합니다. 정수의 $\le$가 반사적이고 추이적이므로([[partial-order|부분순서와 전순서]]의 (6)의 (i)) $\preceq$도 반사적이고 추이적입니다. $a^2 \le a^2$이고, $a^2 \le b^2$이며 $b^2 \le c^2$이면 $a^2 \le c^2$이기 때문입니다. 그러나 $1 \preceq -1$이고 $-1 \preceq 1$이며 $1 \ne -1$이므로 부분순서가 아닙니다. (3)의 동치관계에서 $a$와 같은 높이에 있는 정수는 $a^2 = b^2$인 $b$, 곧 $a$와 $-a$입니다($a^2 = b^2$이면 $(a - b)(a + b) = 0$이고, [[integral-domain|정역]]의 (2)에 의해 $\mathbb{Z}$는 정역이므로 $a - b = 0$이거나 $a + b = 0$, 곧 $b = a$이거나 $b = -a$).
:::

:::example[원소가 둘인 집합 위의 준순서]
$S = \{0, 1\}$ 위의 관계는 $S \times S$의 부분집합이고, 반사적인 관계는 $(0, 0)$과 $(1, 1)$을 담아야 하므로 $(0, 1)$과 $(1, 0)$을 넣을지에 따라 넷입니다. 넷 모두 추이적입니다. 추이성이 문제가 되는 것은 $x \preceq y \preceq z$에서 $x$, $y$, $z$가 모두 다를 때인데, 원소가 둘이면 그런 세 원소가 없고, 나머지 경우는 반사성에서 나오기 때문입니다. 따라서 $S$ 위의 준순서는 넷입니다: 같음, $\{(0,0),(0,1),(1,1)\}$, $\{(0,0),(1,0),(1,1)\}$, $S \times S$. 이 가운데 부분순서가 아닌 것은 $S \times S$ 하나입니다.
:::

:::counterexample[차가 1 이하인 정수의 관계는 준순서가 아니다]
$\mathbb{Z}$ 위에서 $a R b$를 "$-1 \le a - b \le 1$"로 정합니다. $a - a = 0$이므로 반사적이지만, $0 R 1$이고 $1 R 2$인데 $0 - 2 = -2 < -1$이므로 $0 R 2$가 아닙니다. 추이적이 아니므로 준순서가 아닙니다. "가깝다"는 관계는 이어 붙이면 멀어질 수 있습니다.
:::

## 확인 질문

:::check[준순서 ≼ 가 대칭적이기도 하면 무엇인가?]
동치관계입니다. 반사적, 대칭적, 추이적이기 때문입니다. 이때 $x \preceq y$이면 $y \preceq x$이므로 (3)의 동치관계는 $\preceq$ 자신입니다.
:::

:::check[준순서집합 (ℤ, |) 에서 (ℤ, |) 로 가는 함수 f(a) = −a 는 순서를 지키는가?]
지킵니다. $a \mid b$이면 $b = ac$인 정수 $c$가 있고, $-b = (-a)c$이므로 $-a \mid -b$입니다. 이 함수는 $a$를 같은 높이의 원소 $-a$로 보냅니다($a \mid -a$, $-a \mid a$).
:::
