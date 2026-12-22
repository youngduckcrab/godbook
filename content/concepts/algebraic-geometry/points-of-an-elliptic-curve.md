---
title: 타원곡선의 점과 무한원점
title_en: Points of an Elliptic Curve and the Point at Infinity
aliases: [타원곡선의 점, 무한원점, 좌표를 갖는 점, points of an elliptic curve, point at infinity, rational points]
kind: definition
field: algebraic-geometry
msc: ["11G05", "14H52"]
level: undergrad
summary: 체 F 위의 타원곡선 y² = x³ + ax + b 의 점의 집합을, 방정식을 만족하는 F 의 원소의 쌍 전체에 무한원점이라는 대상 하나를 더한 것으로 정의하고 점의 부호를 바꾸는 연산을 정한다. x좌표가 같은 점은 부호만 다르다는 것, 부호를 바꾸어도 그대로인 점, 체를 옮길 때 점이 옮겨지는 것, 유한체에서 점이 유한 개라는 것을 보인다.
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, extended-nonnegative-reals, number-of-elements-of-finite-vector-space, ring, ring-basic-properties, ring-homomorphism, integral-domain, field, finite-products-in-a-commutative-ring, extension-field, order-of-a-finite-field, finite-integral-domain-is-a-field, rational-numbers-field, sqrt2-is-irrational, irrationality-of-square-root-of-nonsquare, elliptic-curve]
sources:
  - ref: stein-elementary-number-theory
    loc: "6.1절 The Definition, E(K) 의 정의와 그 뒤의 문단 (p.125); 6.2절 The Group Structure on an Elliptic Curve, Algorithm 6.2.1 의 2단계 (p.126); 6.5.3 소절, Example 6.5.12 (p.144)"
    checked: original
    note: "출처는 E(K) = {(x, y) ∈ K × K : y² = x³ + ax + b} ∪ {O} 라 쓰고 O 는 'at infinity' 에 있는 E 의 점으로 생각할 수 있다고 적는다. O 가 어떤 대상인지는 정하지 않는다. 이 항목은 O 를 𝐨 로 쓰고, F × F 에 들지 않는 대상 하나로 정했다. 출처의 E(K) 에는 계수가 기호에 없고, 이 항목은 계수를 아래첨자로 적는다. 부호를 바꾼 점은 출처의 Algorithm 6.2.1 에서 x₁ = x₂, y₁ = −y₂ 인 두 점의 합을 O 로 두는 단계에 나타난다. 확인 질문 '타원곡선 $y^2 = x^3 - x$의 점 $P$ 가운데 $P = -P$인 것을 $\\mathbb{R}$ 위에서 모두 구하라.' 의 곡선은 Example 6.5.12 의 E₁ 이고, 출처는 거기서 y ≠ 0 인 (유리수)점이 없다고 적는다."
  - ref: zwegers-group-law
    loc: "1절 Introduction and statement of results, 첫 문단, Definition 1.2 와 Theorem 1.3 뒤의 문단 (p.1); 2절 첫 문단 (p.2); 3절 Proof of Theorem 1.4, Lemma 3.1 (a) 와 그 증명 (p.4)"
    checked: original
    note: "출처는 타원곡선을 {(x, y) ∈ K² | y² = x³ + ax + b} ∪ {𝒪} 라는 집합 자체로 두고 𝒪 를 'the point at infinity' 라 부른다. −P := (x, −y), −𝒪 = 𝒪 는 덧셈을 정의한 뒤 역원으로 나온다. 이 항목은 덧셈보다 먼저 이것을 정의로 둔다. (1)의 −(−P) = P 는 Lemma 3.1 (a) 이다. (2)는 출처 2절 첫머리의 'if x₁ = x₂, then we have y₁² = y₂², so y₁ = ±y₂' 와 같은 내용이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$가 표수가 $2$도 $3$도 아닌 [[field|체]]이고 $(a, b)$가 $F$ 위의 [[elliptic-curve|타원곡선]]이라 하자. 원소 앞의 정수는 그 항목의 정수배이다.

**무한원점.** 집합 $X$에 대한 대상 $r(X)$는 [[extended-nonnegative-reals|0 이상인 확장된 실수]]의 것이다. 그 항목의 (1)에 의해 $r(F \times F) \notin F \times F$이다. 이 대상을 $\mathbf{o}$로 쓰고 **무한원점**(point at infinity)이라 한다. $\mathbf{o}$에 대해 쓰는 것은 $\mathbf{o} \notin F \times F$라는 것뿐이다. $\mathbf{o}$는 체 $F$마다 정한 대상이며, 다른 체의 무한원점과 같다고 하지 않는다.

**점의 집합.**
$$
\begin{aligned}
&E_{a,b}(F) \\
&\ = \{(x, y) \in F \times F : \\
&\qquad\quad y^2 = x^3 + ax + b\} \cup \{\mathbf{o}\}
\end{aligned}
$$
로 정하고, 그 원소를 타원곡선 $(a, b)$의 $F$ 위의 **점**(point)이라 한다. $\mathbf{o}$가 아닌 점을 **좌표를 갖는 점**이라 하고, $P = (x, y)$가 좌표를 갖는 점이면 $x$, $y$를 $P$의 **$x$좌표**, **$y$좌표**라 한다.

**점의 부호 바꾸기.** 좌표를 갖는 점 $P = (x, y)$에 대하여 $-P = (x, -y)$로 정하고, $-\mathbf{o} = \mathbf{o}$로 정한다.

다음이 성립한다.

1. (부호를 바꾼 점) $P \in E_{a,b}(F)$이면 $-P \in E_{a,b}(F)$이고 $-(-P) = P$이다. 따라서 $P$에 $-P$를 대응시키는 함수 $E_{a,b}(F) \to E_{a,b}(F)$는 전단사이다.
2. ($x$좌표가 같은 점) $P$와 $Q$가 좌표를 갖는 점이면, $P$와 $Q$의 $x$좌표가 같은 것은 정확히 $Q = P$이거나 $Q = -P$일 때이다.
3. (부호를 바꾸어도 같은 점) $P \in E_{a,b}(F)$에 대하여 $P = -P$인 것은 정확히 $P = \mathbf{o}$이거나 $P$의 $y$좌표가 $0$일 때이다. $c \in F$에 대하여 $(c, 0)$이 점인 것은 정확히 $c^3 + ac + b = 0$일 때이다.
4. (체를 옮기기) $K$가 체이고 $\varphi : F \to K$가 $\varphi(1) = 1$인 [[ring-homomorphism|환 준동형]]이라 하자. 좌표를 갖는 점 $(x, y)$에 $(\varphi(x), \varphi(y))$를, $F$의 무한원점에 $K$의 무한원점을 대응시키는 것은 단사인 함수
   $$
   \varphi_* : E_{a,b}(F) \to E_{\varphi(a),\varphi(b)}(K)
   $$
   이다. 모든 $P \in E_{a,b}(F)$에서 $\varphi_*(-P) = -\varphi_*(P)$이다. 또 $x, y \in F$에 대하여 $(\varphi(x), \varphi(y))$가 $E_{\varphi(a),\varphi(b)}(K)$의 점이면 $(x, y)$는 $E_{a,b}(F)$의 점이다.
5. (유한체) $F$가 [[order-of-a-finite-field|유한체]]이면 $E_{a,b}(F)$는 유한집합이고, 원소의 개수 $|E_{a,b}(F)|$는 좌표를 갖는 점의 개수에 $1$을 더한 것이다.
:::

:::english
Let $F$ be a field whose characteristic is neither $2$ nor $3$, and let $(a, b)$ be an elliptic curve over $F$. Integers in front of elements are integer multiples, as in that entry.

**The point at infinity.** For a set $X$ the object $r(X)$ is that of the entry on extended nonnegative real numbers. By (1) of that entry $r(F \times F) \notin F \times F$. We write $\mathbf{o}$ for this object and call it the **point at infinity**. The only thing used about $\mathbf{o}$ is that $\mathbf{o} \notin F \times F$. It is an object chosen for each field $F$, and we do not claim that it equals the point at infinity of another field.

**The set of points.** We put
$$
\begin{aligned}
&E_{a,b}(F) \\
&\ = \{(x, y) \in F \times F : \\
&\qquad\quad y^2 = x^3 + ax + b\} \cup \{\mathbf{o}\}
\end{aligned}
$$
and call its elements the **points** of the elliptic curve $(a, b)$ over $F$. A point other than $\mathbf{o}$ is called a **point with coordinates**; if $P = (x, y)$ is such a point, $x$ and $y$ are its **$x$-coordinate** and **$y$-coordinate**.

**Changing the sign of a point.** For a point $P = (x, y)$ with coordinates we put $-P = (x, -y)$, and we put $-\mathbf{o} = \mathbf{o}$.

The following hold.

1. (The point with the sign changed) If $P \in E_{a,b}(F)$, then $-P \in E_{a,b}(F)$ and $-(-P) = P$. Hence the function $E_{a,b}(F) \to E_{a,b}(F)$ sending $P$ to $-P$ is a bijection.
2. (Points with the same $x$-coordinate) If $P$ and $Q$ are points with coordinates, then they have the same $x$-coordinate if and only if $Q = P$ or $Q = -P$.
3. (Points unchanged by the sign change) For $P \in E_{a,b}(F)$ we have $P = -P$ if and only if $P = \mathbf{o}$ or the $y$-coordinate of $P$ is $0$. For $c \in F$, $(c, 0)$ is a point if and only if $c^3 + ac + b = 0$.
4. (Change of field) Let $K$ be a field and $\varphi : F \to K$ a ring homomorphism with $\varphi(1) = 1$. Sending a point $(x, y)$ with coordinates to $(\varphi(x), \varphi(y))$ and the point at infinity of $F$ to that of $K$ defines an injective function
   $$
   \varphi_* : E_{a,b}(F) \to E_{\varphi(a),\varphi(b)}(K).
   $$
   We have $\varphi_*(-P) = -\varphi_*(P)$ for all $P \in E_{a,b}(F)$. Moreover, for $x, y \in F$, if $(\varphi(x), \varphi(y))$ is a point of $E_{\varphi(a),\varphi(b)}(K)$, then $(x, y)$ is a point of $E_{a,b}(F)$.
5. (Finite fields) If $F$ is a finite field, then $E_{a,b}(F)$ is a finite set, and the number of its elements $|E_{a,b}(F)|$ is one more than the number of points with coordinates.
:::

## 직관

실수 위의 그래프를 떠올리면 좌표를 갖는 점은 곡선 위의 점이고, $-P$는 $P$를 $x$축에 대해 접은 점입니다. 방정식에 $y$가 $y^2$으로만 나오므로 접어도 곡선 위에 남습니다. 접어서 제자리인 점은 $x$축 위의 점, 곧 $y = 0$인 점입니다.

무한원점은 왜 넣을까요? $P$와 $-P$를 지나는 직선은 세로 직선이고, $y \ne 0$이면 이 직선은 (2)에 의해 곡선과 이 두 점에서만 만납니다. 세로가 아닌 직선은 곡선과 두 번 만나면 겹친 것까지 세어 세 번 만납니다. 이 말을 세로 직선에서도 할 수 있도록, 모든 세로 직선이 지나는 점이 하나 더 있다고 치는 것이 $\mathbf{o}$입니다. 그림에서는 위로도 아래로도 끝없이 먼 곳에 있는 점처럼 그리지만, 정의에서 필요한 것은 "좌표를 갖는 점이 아닌 대상 하나"라는 것뿐입니다. $r(F \times F)$는 그런 대상을 고르지 않고 하나로 정해 주는 표기입니다.

(4)는 같은 방정식의 해를 더 큰 체에서 다시 읽는 것입니다. $F$가 $K$의 부분체이면 좌표를 갖는 점은 그대로 $K$ 위의 점이 됩니다. 그러나 두 체의 무한원점이 같은 대상이라고는 하지 않으므로 $E_{a,b}(F) \subseteq E_{a,b}(K)$라고 쓰지 않고, 언제나 함수 $\varphi_*$로 옮깁니다.

:::remark[(1)–(5)의 증명]
**(1)** $P = \mathbf{o}$이면 정의에서 바로 나온다. $P = (x, y)$이면 $(-y)^2 = y^2 = x^3 + ax + b$이므로([[ring-basic-properties|환의 기본 성질]]의 (3)) $-P = (x, -y)$는 점이고, $-(-y) = y$이므로 $-(-P) = P$이다. $P$에 $-P$를 대응시키는 함수는 두 번 합성하면 항등함수이므로 전단사이다.

**(2)** $P = (x, y)$, $Q = (x', y')$이라 하자. $x = x'$이면 $y^2 = x^3 + ax + b = y'^2$이므로 $(y' - y)(y' + y) = 0$이고, 체는 [[integral-domain|정역]]이므로 $y' = y$이거나 $y' = -y$이다. 앞의 경우 $Q = P$, 뒤의 경우 $Q = -P$이다. 거꾸로 $P$와 $-P$의 $x$좌표는 같다.

**(3)** $-\mathbf{o} = \mathbf{o}$이다. $P = (x, y)$이면 $P = -P$인 것은 정확히 $y = -y$, 곧 $2y = 0$일 때이고, [[elliptic-curve|타원곡선의 방정식]]의 (1)에 의해 이것은 정확히 $y = 0$일 때이다. 둘째 문장은 점의 정의에 $y = 0$을 넣은 것이다.

**(4)** [[extension-field|확대체]]의 (3)에 의해 $\varphi$는 단사이다. 타원곡선의 방정식의 (2)에 의해 $(\varphi(a), \varphi(b))$는 $K$ 위의 타원곡선이므로 오른쪽 집합이 정해진다. $\varphi$는 합과 곱, 거듭제곱을 지키므로([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (9)) $x, y \in F$에 대하여
$$
\begin{aligned}
&\varphi\bigl(y^2 - (x^3 + ax + b)\bigr) \\
&\ = \varphi(y)^2 \\
&\quad - \bigl(\varphi(x)^3 + \varphi(a)\varphi(x) + \varphi(b)\bigr)
\end{aligned}
$$
이다. $\varphi$가 단사이고 $\varphi(0) = 0$이므로, 오른쪽이 $0$인 것은 정확히 $y^2 = x^3 + ax + b$일 때이다. 곧 $(\varphi(x), \varphi(y))$가 점인 것은 정확히 $(x, y)$가 점일 때이고, $\varphi_*$의 값은 오른쪽 집합에 속한다.

$\varphi_*$는 단사이다. 좌표를 갖는 점의 값은 $K \times K$에 속하고 무한원점의 값은 $K \times K$에 속하지 않으므로 둘은 다르다. 좌표를 갖는 두 점 $(x, y)$, $(x', y')$의 값이 같으면 $\varphi(x) = \varphi(x')$이고 $\varphi(y) = \varphi(y')$이므로 $x = x'$, $y = y'$이다. $\varphi(-y) = -\varphi(y)$이므로 좌표를 갖는 점에서 $\varphi_*(-P) = -\varphi_*(P)$이고, $P = \mathbf{o}$이면 양쪽이 모두 $K$의 무한원점이다.

**(5)** $F$가 유한집합이므로 $F \times F$는 유한집합이고([[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (1)), 그 부분집합인 좌표를 갖는 점 전체의 집합 $A$도 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)). $\mathbf{o} \notin A$이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 $E_{a,b}(F) = A \cup \{\mathbf{o}\}$는 유한집합이고 원소의 개수는 $|A| + 1$이다.
:::

## 예시와 반례

:::example[유리수점과 실수점]
$y^2 = x^3 - 4x + 1$은 $4 \cdot (-64) + 27 = -229 \ne 0$이므로 [[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 타원곡선입니다. $E_{-4,1}(\mathbb{Q})$에는 $\mathbf{o}$와 $(0, 1)$, $(2, 1)$, $(-2, 1)$이 들어 있고, (1)에 의해 부호를 바꾼 $(0, -1)$, $(2, -1)$, $(-2, -1)$도 들어 있습니다. $x = 1$이면 $x^3 - 4x + 1 = -2$이므로 $x$좌표가 $1$인 점은 $\mathbb{R}$ 위에도 없습니다. $x = 3$이면 값이 $16$이므로 $(3, 4)$와 $(3, -4)$가 점입니다. $x = 5$이면 값이 $106$이고 $10^2 < 106 < 11^2$이라 $106$은 정수의 제곱이 아니어서 $\sqrt{106}$은 유리수가 아니므로([[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]), $x$좌표가 $5$인 점은 $\mathbb{R}$ 위에는 둘 있지만 $\mathbb{Q}$ 위에는 없습니다.
:::

:::counterexample[x좌표만 유리수인 점]
(4)의 마지막 문장은 두 좌표가 모두 $\varphi(F)$에서 온 점의 이야기입니다. 타원곡선 $y^2 = x^3 + 2$를 $\mathbb{Q}$에서 $\mathbb{R}$로 옮기면 $(0, \sqrt{2})$가 $E_{0,2}(\mathbb{R})$의 점입니다. $x$좌표 $0$은 유리수이지만 $\sqrt{2}$는 유리수가 아니고([[sqrt2-is-irrational|√2는 무리수이다]]), $E_{0,2}(\mathbb{Q})$에는 $x$좌표가 $0$인 점이 없습니다. 있다면 (4)에 의해 그 점이 $\mathbb{R}$ 위에서 (2)의 $(0, \sqrt{2})$나 $(0, -\sqrt{2})$여야 하기 때문입니다.
:::

## 확인 질문

:::check[타원곡선 $y^2 = x^3 - x$의 점 $P$ 가운데 $P = -P$인 것을 $\mathbb{R}$ 위에서 모두 구하라.]
(3)에 의해 $\mathbf{o}$와 $y$좌표가 $0$인 점입니다. $x^3 - x = x(x - 1)(x + 1)$이므로 $(0, 0)$, $(1, 0)$, $(-1, 0)$입니다. 모두 네 점입니다.
:::

:::check[$F$가 유한체이고 삼차식 $X^3 + aX + b$의 $F$ 안의 근이 $k$개이면, $|E_{a,b}(F)|$가 홀수인 것은 정확히 $k$가 짝수일 때임을 설명하라.]
$y$좌표가 $0$이 아닌 점은 (3)에 의해 $P \ne -P$이므로 $P$와 $-P$끼리 두 개씩 짝지어지고, 그 개수는 짝수입니다. 남는 것은 $\mathbf{o}$와 $y$좌표가 $0$인 점 $k$개, 곧 $k + 1$개입니다. 따라서 전체 개수와 $k + 1$은 홀짝이 같습니다.
:::
