---
title: 준순서의 범주에서의 곱과 하한
title_en: Products in Preordered Sets
aliases: [순서집합의 곱, 최대하계, meet, greatest lower bound, products in a preorder]
kind: proposition
field: category-theory
msc: ["18A30", "06A06"]
level: undergrad
summary: 준순서집합을 범주로 보면 두 원소 x, y 의 곱은 x, y 둘 다의 아래에 있는 원소 가운데 그런 원소가 모두 그 아래에 있는 원소이다. 부분순서이면 곱은 하한 inf{x, y} 이고, 실수에서는 min, 멱집합에서는 교집합, 자연수의 나누어떨어짐에서는 최대공약수이다. 정수의 나누어떨어짐에서는 최대공약수와 그 부호를 바꾼 수가 둘 다 곱이다.
requires: [set, subset, set-operations, power-set, function, real-order-axioms, divisibility, divisibility-is-transitive, greatest-common-divisor, common-divisor-divides-gcd, category, isomorphism-in-a-category, preorder, small-categories-as-structures, partial-order, bounds-in-a-partially-ordered-set, initial-and-terminal-objects, product-in-a-category]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: "5.1절 Limits: definition and examples, 소제목 Products, Examples 5.1.6, pp.110–111, Example 5.1.8 과 Example 5.1.9, pp.111–112. 1.1절 Categories, Examples 1.1.8(e), p.15. 5.2절 Colimits: definition and examples, Example 5.2.6, p.128"
    checked: original
    note: "(1)의 판정은 출처 Examples 5.1.6 의 끝 문단(순서집합을 범주로 보면 최대하계(meet)가 정확히 곱이고, 늘 있지는 않지만 있으면 하나뿐이다)을 준순서로 넓혀 진술한 것이고, (2)가 부분순서일 때 그 문단과 같은 내용이다. 출처는 같은 곳에서 곱의 정의가 순서집합에서는 모든 그림이 가환이어서 단순해진다고 적고, 출처의 순서집합은 부분순서이다(Examples 5.1.6 의 'poset'). 족의 곱이 하한이라는 것은 출처 Example 5.1.8 의 것이다. (3)의 (i), (ii), (iv)는 출처 Examples 5.1.6 의 (a) min{x, y}, (b) X ∩ Y, (c) (N, |) 에서의 gcd(x, y) 와 같은 예이다. 출처의 N 은 0 을 품지만(Example 5.2.6 의 '0 is greatest'), 이 사이트의 ℕ 은 1 부터이므로 (3)의 (iv)는 ℕ 에서 진술하고, 0 을 품는 정수 전체의 나누어떨어짐은 (3)의 (iii)에서 준순서로 따로 진술했다. 이 준순서는 출처 1.1절 Example 1.1.8(e)(p.15)의 준순서의 예 'S = Z and a ≤ b means that a divides b' 와 같다. 출처 Example 5.1.8 은 ℝ 에서 족의 곱이 inf{x_i} 이고 한쪽이 있는 것은 정확히 다른 쪽이 있을 때라고 적는다. 확인 질문 '(ℝ, ≤) 의 범주에서 빈 족의 곱이 있는가?' 와 '(𝒫(X), ⊆) 의 범주에서 빈 족의 곱은 무엇인가?' 는 출처 Example 5.1.9(빈 족의 곱은 끝 대상이다)를 쓴 것이고, 출처 Example 5.2.6 의 (R, ≤) 에 대한 'there is no least element' 와 (P(S), ⊆) 에 대한 'the least element is ∅' 를 순서를 거꾸로 하여 본 것이다. 예시 '정수의 나누어떨어짐에서 4 와 6 의 곱'은 출처 Examples 5.1.6(c) 의 gcd 와 같은 예를 (3)의 (iii)의 준순서에서 계산한 것이다. 반례 '원소 넷의 순서에서 곱이 없는 두 원소'는 출처 Examples 5.1.6 의 '(meets) do not always exist' 의 한 예이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 곱 $(P, p_1, p_2)$, 족의 곱 $(P, p)$, 사영, $\langle f_1, f_2 \rangle$은 [[category|범주]]와 [[product-in-a-category|범주의 곱]]의 것이고, 준순서집합 $(S, \preceq)$와 그것이 정하는 범주 $\mathscr{C}_{\preceq}$는 [[preorder|준순서]]와 [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 것이다. 하계와 하한 $\inf E$, 최대 원소는 부분순서집합에 대하여 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이다. 나누어떨어짐 $a \mid b$와 최대공약수 $\gcd(a, b)$는 [[divisibility|나누어떨어짐]]과 [[greatest-common-divisor|최대공약수]]의 것이다.

$(S, \preceq)$를 준순서집합이라 하자. $X : I \to S$가 함수이면 $X$는 $\mathscr{C}_{\preceq}$의 대상의 족이고, $i$에서의 값을 $x_i$로 쓴다. $\{x_i : i \in I\}$는 $s = x_i$인 $i \in I$가 있는 $s \in S$ 전체의 집합이다.

1. (곱의 판정) $x, y, z \in S$라 하자. $z$를 대상으로 하는 $x$와 $y$의 곱이 있는 것은 정확히 다음 두 조건이 성립할 때이다.
   - (a) $z \preceq x$이고 $z \preceq y$이다.
   - (b) $a \preceq x$이고 $a \preceq y$인 모든 $a \in S$에서 $a \preceq z$이다.

   이때 곱은 $(z, (z, x), (z, y))$ 하나이고, $a \preceq x$, $a \preceq y$이면 $\langle (a, x), (a, y) \rangle = (a, z)$이다. 대상의 족 $X : I \to S$와 $z \in S$에 대해서도, $z$를 대상으로 하는 $X$의 곱이 있는 것은 정확히 모든 $i \in I$에서 $z \preceq x_i$이고, 모든 $i \in I$에서 $a \preceq x_i$인 모든 $a \in S$에서 $a \preceq z$일 때이며, 이때 곱은 사영 $p_i = (z, x_i)$로 된 것 하나이다.
2. (부분순서) $\preceq$가 부분순서이면, $z$를 대상으로 하는 $x$와 $y$의 곱이 있는 것은 정확히 $\{x, y\}$의 하한이 있고 $z = \inf\{x, y\}$일 때이다. 대상의 족 $X$에 대해서도 $z$를 대상으로 하는 $X$의 곱이 있는 것은 정확히 $z = \inf\{x_i : i \in I\}$일 때이다. 따라서 부분순서집합의 범주에서 곱의 대상은 있으면 하나뿐이다. $I = \emptyset$이면 이것은 $z$가 $S$의 최대 원소라는 것이다.
3. (예)
   - (i) $(\mathbb{R}, \le)$의 범주에서 실수 $x$, $y$의 곱의 대상은 $x$와 $y$ 가운데 작은 것 $\min\{x, y\}$뿐이다.
   - (ii) $X$가 집합이면 $(\mathscr{P}(X), \subseteq)$의 범주에서 $A, B \in \mathscr{P}(X)$의 곱의 대상은 $A \cap B$뿐이다.
   - (iii) [[preorder|준순서]]의 (2)의 준순서 $\mid$가 정하는 $\mathbb{Z}$ 위의 범주를 $\mathscr{C}_{\mid}$라 하자. 정수 $a$, $b$가 둘 다 $0$은 아니면, 정수 $z$를 대상으로 하는 $a$와 $b$의 곱이 있는 것은 정확히 $z \mid \gcd(a, b)$이고 $\gcd(a, b) \mid z$일 때이다. 특히 $\gcd(a, b)$와 $-\gcd(a, b)$는 둘 다 $a$와 $b$의 곱의 대상이다. $a = b = 0$이면 $0$과 $0$의 곱의 대상은 $0$뿐이다.
   - (iv) $\mid$를 $\mathbb{N}$으로 제한한 준순서([[preorder|준순서]]의 (4))가 정하는 범주에서 자연수 $a$, $b$의 곱의 대상은 $\gcd(a, b)$뿐이다.
:::

:::english
Categories, products, families and pairings are those of the item on products in a category; the category $\mathscr{C}_{\preceq}$ of a preordered set is that of the item on categories given by preorders and monoids; lower bounds, infima and greatest elements are those of the item on bounds in partially ordered sets; divisibility and $\gcd$ are those of the number theory items. Let $(S, \preceq)$ be a preordered set; a function $X : I \to S$ is a family of objects of $\mathscr{C}_{\preceq}$ with values $x_i$.

1. (Criterion) For $x, y, z \in S$, there is a product of $x$ and $y$ with object $z$ if and only if (a) $z \preceq x$ and $z \preceq y$, and (b) every $a \in S$ with $a \preceq x$ and $a \preceq y$ satisfies $a \preceq z$. The product is then $(z, (z, x), (z, y))$, and $\langle (a, x), (a, y) \rangle = (a, z)$. The same holds for families: there is a product of $X$ with object $z$ if and only if $z \preceq x_i$ for all $i$ and every $a$ with $a \preceq x_i$ for all $i$ satisfies $a \preceq z$.
2. (Partial orders) If $\preceq$ is a partial order, there is a product of $x$ and $y$ with object $z$ if and only if $z = \inf\{x, y\}$, and for a family, if and only if $z = \inf\{x_i : i \in I\}$. Hence the object of a product is unique when it exists. For $I = \emptyset$ this says that $z$ is the greatest element of $S$.
3. (Examples)
   - (i) In $(\mathbb{R}, \le)$ the only object of a product of $x$ and $y$ is $\min\{x, y\}$.
   - (ii) In $(\mathscr{P}(X), \subseteq)$ the only object of a product of $A$ and $B$ is $A \cap B$.
   - (iii) In the category $\mathscr{C}_{\mid}$ of the divisibility preorder on $\mathbb{Z}$, if $a$, $b$ are not both $0$, an integer $z$ is the object of a product of $a$ and $b$ if and only if $z \mid \gcd(a, b)$ and $\gcd(a, b) \mid z$; in particular both $\gcd(a, b)$ and $-\gcd(a, b)$ are. If $a = b = 0$, the only object of a product is $0$.
   - (iv) For the divisibility preorder restricted to $\mathbb{N}$, the only object of a product of $a$ and $b$ is $\gcd(a, b)$.
:::

## 직관

준순서집합을 범주로 보면 $x$에서 $y$로 가는 사상은 "$x \preceq y$"라는 사실 하나이고, 사상 집합은 비어 있거나 원소가 하나입니다. 그래서 곱의 정의에서 "사상이 정확히 하나"의 "하나뿐"은 저절로 성립하고, 남는 것은 "있다"뿐입니다. $A$에서 $x$와 $y$로 가는 사상의 쌍이 있다는 것은 $a$가 $x$와 $y$ 둘 다의 아래에 있다는 것이고, 그때 $a$에서 $z$로 가는 사상이 있어야 한다는 것이 (1)의 (b)입니다. 곧 곱은 "$x$와 $y$ 둘 다의 아래에 있는 원소 가운데 가장 위에 있는 것"입니다.

준순서에서는 서로 아래에 있는 다른 원소가 있을 수 있어서 곱의 대상이 하나로 정해지지 않습니다. 정수의 나누어떨어짐에서 $2$와 $-2$는 서로를 나누므로, $4$와 $6$의 곱의 대상은 $2$와 $-2$의 둘입니다. 둘은 $\mathscr{C}_{\mid}$에서 동형이고, 이것이 [[product-in-a-category|범주의 곱]]의 (4)가 말하는 "동형인 것을 빼고 하나"입니다. 부분순서에서는 동형인 두 원소가 같으므로 곱의 대상이 하나뿐입니다((2)).

곱은 늘 있지는 않습니다. 부분순서에서 곱이 있는 것은 정확히 하한이 있을 때이므로, 하계가 없거나 하계 가운데 가장 큰 것이 없으면 곱이 없습니다.

## 증명

:::idea
$\mathscr{C}_{\preceq}$의 사상 집합은 원소가 많아야 하나이므로, 곱의 정의의 "정확히 하나"는 "있다"로 줄어든다. "$a$에서 $x$, $y$로의 사상이 있다"는 $a$가 둘의 아래에 있다는 것이다.
:::

:::hint
$\mathscr{C}_{\preceq}(a, z)$는 $a \preceq z$일 때 $\{(a, z)\}$이고 아니면 비어 있다. $(z, p_1, p_2)$가 곱이면 $p_1 \in \mathscr{C}_{\preceq}(z, x)$이다.
:::

:::proof
(1) [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (1)에 의해 $\mathscr{C}_{\preceq}(u, v)$는 $u \preceq v$일 때 $\{(u, v)\}$이고 그렇지 않을 때 $\emptyset$이다.

$(z, p_1, p_2)$가 $x$와 $y$의 곱이라 하자. $p_1 \in \mathscr{C}_{\preceq}(z, x)$이므로 이 집합은 비어 있지 않고, $z \preceq x$이며 $p_1 = (z, x)$이다. 같은 길로 $z \preceq y$이고 $p_2 = (z, y)$이다. 따라서 (a)가 성립하고 곱은 $(z, (z, x), (z, y))$이다. $a \preceq x$이고 $a \preceq y$이면 $(a, x) \in \mathscr{C}_{\preceq}(a, x)$, $(a, y) \in \mathscr{C}_{\preceq}(a, y)$이므로 곱의 정의에 의해 $\mathscr{C}_{\preceq}(a, z)$에 원소가 있고, $a \preceq z$이다. 따라서 (b)가 성립한다.

거꾸로 (a)와 (b)가 성립한다고 하자. (a)에 의해 $(z, x)$, $(z, y)$는 사상이다. $a$가 대상이고 $f_1 \in \mathscr{C}_{\preceq}(a, x)$, $f_2 \in \mathscr{C}_{\preceq}(a, y)$라 하면 두 집합이 비어 있지 않으므로 $a \preceq x$, $a \preceq y$이고, (b)에 의해 $a \preceq z$이다. 따라서 $h = (a, z)$는 $\mathscr{C}_{\preceq}(a, z)$의 원소이다. $(z, x) \circ h$와 $f_1$은 둘 다 $\mathscr{C}_{\preceq}(a, x)$의 원소이고 이 집합의 원소는 하나뿐이므로 같다. 마찬가지로 $(z, y) \circ h = f_2$이다. $\mathscr{C}_{\preceq}(a, z)$의 원소는 $h$뿐이므로 이런 사상은 하나뿐이다. 따라서 $(z, (z, x), (z, y))$는 곱이고, $\langle (a, x), (a, y) \rangle = (a, z)$이다.

족의 경우도 같다. $(z, p)$가 곱이면 모든 $i \in I$에서 $p_i \in \mathscr{C}_{\preceq}(z, x_i)$이므로 $z \preceq x_i$이고 $p_i = (z, x_i)$이다. 모든 $i$에서 $a \preceq x_i$이면 $i$에서의 값이 $(a, x_i)$인 함수는 $a$에서 $X$로의 사상족이므로 $\mathscr{C}_{\preceq}(a, z) \ne \emptyset$이고 $a \preceq z$이다. 거꾸로 두 조건이 성립하면 $a$에서 $X$로의 사상족 $f$가 주어질 때 모든 $i$에서 $a \preceq x_i$이므로 $a \preceq z$이고, $h = (a, z)$에 대해 $p_i \circ h$와 $f_i$는 둘 다 $\mathscr{C}_{\preceq}(a, x_i)$의 원소이므로 같다. $h$가 하나뿐인 것도 위와 같다.

(2) 부분순서에서 $E = \{x, y\}$의 하계는 $a \preceq x$이고 $a \preceq y$인 원소 $a$이다. 따라서 (1)의 (a)는 "$z$가 $E$의 하계이다"이고 (b)는 "$E$의 모든 하계 $a$에서 $a \preceq z$이다"이며, 둘을 합한 것이 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 정의의 "$z$가 $E$의 하한이다"이다. 족에 대해서는 $E = \{x_i : i \in I\}$로 두면, $a$가 $E$의 하계인 것은 정확히 모든 $i \in I$에서 $a \preceq x_i$일 때이므로 같은 말이다. 같은 항목의 (2)에 의해 하한은 있으면 하나뿐이다. $I = \emptyset$이면 $E = \emptyset$이고, 같은 항목의 (7)에 의해 $\emptyset$의 하한이 있는 것은 정확히 $S$의 최대 원소가 있을 때이며 $\inf \emptyset = \max S$이다.

(3) (i) [[partial-order|부분순서와 전순서]]의 (6)의 (ii)에 의해 $\le$는 $\mathbb{R}$ 위의 전순서이다. $x \le y$이면 $x$는 $\{x, y\}$의 원소이자 하계이므로 최소 원소이고, 그렇지 않으면 $y \le x$이므로 $y$가 최소 원소이다. 이 최소 원소를 $\min\{x, y\}$로 쓴다. [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (4)에 의해 $\inf\{x, y\} = \min\{x, y\}$이고, (2)에 의해 이것이 곱의 대상의 전부이다.

(ii) $(\mathscr{P}(X), \subseteq)$는 [[partial-order|부분순서와 전순서]]의 (6)의 (iii)의 부분순서집합이다. $A \cap B \in \mathscr{P}(X)$이고 $A \cap B \subseteq A$, $A \cap B \subseteq B$이다. $C \in \mathscr{P}(X)$가 $C \subseteq A$, $C \subseteq B$를 만족하면 $C$의 모든 원소는 $A$와 $B$에 둘 다 속하므로 $C \subseteq A \cap B$이다([[set-operations|집합 연산]]). 따라서 $A \cap B = \inf\{A, B\}$이고, (2)에 의해 이것이 곱의 대상의 전부이다.

(iii) $g = \gcd(a, b)$라 하자. [[greatest-common-divisor|최대공약수]]의 정의에 의해 $g \mid a$, $g \mid b$이고, [[common-divisor-divides-gcd|공약수는 최대공약수를 나눈다]]에 의해 모든 정수 $c$에서 "$c \mid a$이고 $c \mid b$"인 것은 정확히 $c \mid g$일 때이다. 따라서 (1)의 (a)는 $z \mid g$이다. $z \mid g$이면 (b)는 "$c \mid g$인 모든 $c$에서 $c \mid z$"이다. 이것이 성립하면 $c = g$로 두어 $g \mid z$이고, 거꾸로 $g \mid z$이면 $c \mid g$인 $c$에서 [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $c \mid z$이다. 따라서 $z$가 곱의 대상인 것은 정확히 $z \mid g$이고 $g \mid z$일 때이다. $g = g \cdot 1$이므로 $g \mid g$이다. $g = (-g)(-1)$이고 $-g = g(-1)$이므로 $-g \mid g$이고 $g \mid -g$이다. 따라서 $g$와 $-g$는 둘 다 곱의 대상이다.

$a = b = 0$이면 모든 정수 $c$에서 $0 = c \cdot 0$이므로 $c \mid 0$이다. 따라서 (a)는 늘 성립하고, (b)는 "모든 정수 $c$에서 $c \mid z$"이다. 이것이 성립하면 $c = 0$으로 두어 $z = 0 \cdot k$인 정수 $k$가 있으므로 $z = 0$이다. 거꾸로 $z = 0$이면 모든 $c$에서 $c \mid 0$이다.

(iv) $g = \gcd(a, b)$라 하자. 같은 항목의 성질 (i)에 의해 $g \ge 1$이므로 $g \in \mathbb{N}$이다. $\mathbb{N}$으로 제한한 준순서에서도 (1)의 조건은 (iii)의 증명의 첫 문단과 같은 길로 확인된다. $g \mid a$, $g \mid b$이고, $c \in \mathbb{N}$이 $c \mid a$, $c \mid b$를 만족하면 $c \mid g$이다. 따라서 $g$는 곱의 대상이다. $z \in \mathbb{N}$도 곱의 대상이라 하자. (1)의 (a)에 의해 $z$는 $a$와 $b$의 공약수이므로 최대공약수의 정의의 조건 2에 의해 $z \le g$이다. (1)의 (b)를 $g$에 쓰면 $g \mid z$이므로 $z = gk$인 정수 $k$가 있다. $k \le 0$이면 $g \ge 1$이므로 $z = gk \le 0$이 되어 $z \ge 1$에 어긋나므로 $k \ge 1$이고, $z - g = g(k - 1) \ge 0$이다. 곧 $g \le z$이다. [[partial-order|부분순서와 전순서]]의 (6)의 (i)에 의해 $\le$는 반대칭적이므로 $z = g$이다.
:::

## 예시와 반례

:::example[정수의 나누어떨어짐에서 4 와 6 의 곱]
$\gcd(4, 6) = 2$입니다. (3)의 (iii)에 의해 정수 $z$가 $4$와 $6$의 곱의 대상인 것은 정확히 $z \mid 2$이고 $2 \mid z$일 때입니다. $2$의 약수는 $\pm 1$, $\pm 2$이고, 그 가운데 $2$로 나누어떨어지는 것은 $2$와 $-2$입니다. 따라서 곱의 대상은 $2$와 $-2$의 둘입니다. 사영은 $(2, 4)$, $(2, 6)$과 $(-2, 4)$, $(-2, 6)$이고, 두 곱 사이의 동형사상은 $(2, -2)$와 $(-2, 2)$입니다. $\mathbb{N}$으로 제한하면 곱의 대상은 $2$ 하나입니다((3)의 (iv)).
:::

:::counterexample[원소 넷의 순서에서 곱이 없는 두 원소]
$S = \{a, b, x, y\}$가 서로 다른 네 원소의 집합이고, $\preceq$가 같음 $\{(s, s) : s \in S\}$에 $(a, x)$, $(a, y)$, $(b, x)$, $(b, y)$의 네 쌍을 더한 관계라 합시다. 이 관계는 반사적이고, 같지 않은 두 원소 $u \preceq v$에서 $u$는 늘 $a$나 $b$이고 $v$는 늘 $x$나 $y$이므로 $u \preceq v \preceq w$이고 $u \ne v \ne w$인 경우가 없어 추이적이며, 반대칭적입니다. $x$와 $y$의 둘 다의 아래에 있는 원소는 $a$와 $b$이고, $a \preceq b$도 $b \preceq a$도 아니므로 (1)의 (a)와 (b)를 함께 만족하는 $z$가 없습니다. 따라서 $x$와 $y$의 곱은 없습니다. $a$와 $b$는 둘 다의 아래에 있는 원소가 하나도 없어서 곱이 없습니다.
:::

## 확인 질문

:::check[(ℝ, ≤) 의 범주에서 빈 족의 곱이 있는가?]
없습니다. (2)에 의해 빈 족의 곱의 대상은 $\mathbb{R}$의 최대 원소여야 합니다. 그러나 어떤 실수 $z$에서도 $z < z + 1$이므로 $z + 1 \le z$가 아니고, $z$는 최대 원소가 아닙니다. 이것은 [[initial-and-terminal-objects|시작 대상과 끝 대상]]의 (4)의 (ii)로 보아도 같습니다. 이 범주에는 끝 대상이 없습니다.
:::

:::check[(𝒫(X), ⊆) 의 범주에서 빈 족의 곱은 무엇인가?]
$X$입니다. (2)에 의해 빈 족의 곱의 대상은 $\mathscr{P}(X)$의 최대 원소이고, [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (10)의 (i)에 의해 그것은 $X$입니다. $X$의 집합족의 교집합에서 빈 집합족의 교집합을 $X$로 정하는 것과 같은 값입니다.
:::
