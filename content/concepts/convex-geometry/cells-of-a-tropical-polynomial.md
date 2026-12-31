---
title: 열대 다항식이 나누는 칸
title_en: Cells of a Tropical Polynomial
aliases: [열대 다항식의 칸, cells of a tropical polynomial]
kind: theorem
field: convex-geometry
msc: ["52B20", "14T15"]
level: undergrad
summary: 최솟값을 주는 지수의 집합이 정해진 집합을 포함하는 점들을 모으면 다면체가 되고, 이런 칸 유한 개가 공간 전체를 덮는다. 칸의 차원과 그 지수들의 볼록 껍질의 차원을 더하면 공간의 차원이며, 열대 초곡면은 낮은 차원의 칸들의 합집합이다.
requires: [tropical-polynomial-in-several-variables, tropical-hypersurface, polyhedron, polytope, convex-hull-of-a-set, direction-space-of-a-convex-set, orthogonal-complement, standard-inner-product, norm-in-inner-product-space, number-of-subsets-of-given-size]
proof: full
sources:
  - ref: richter-gebert-sturmfels-theobald-first-steps
    loc: "3 절, Proposition 3.5, p.11"
    checked: original
    note: "출처는 평면의 열대 곡선이 정칙 분할과 쌍대이고 대응하는 변이 서로 수직이라고 적는다. 같은 쪽의 계산법은 이 항목의 칸을 정하는 것과 같은 꼴의 일차부등식을 푼다. 이 항목은 그 가운데 공간을 나누는 칸의 쪽을 떼어, 칸을 최솟값을 주는 지수의 집합으로 정하고 변수의 개수에 상관없이 차원의 등식을 보인다."
  - ref: maclagan-introduction-to-tropical-geometry
    loc: "3 절, Definition 3.1, 3.3, p.6 과 Definition 3.4, p.7"
    checked: original
    note: "출처는 다면체로 이루어진 복합체의 말로 적는다. 이 항목은 그 말을 쓰지 않고, 두 칸의 교집합이 공집합이 아니면 칸이라는 것을 (3)에서 보인다."
  - ref: brugalle-et-al-tropical-geometry
    loc: "2.2 절, Example 2.4, p.7–8, Proposition 2.5, p.8"
    checked: original
    note: "출처는 최댓값 규약이고 부호를 바꾸어 읽는다. 출처는 평면의 경우에 칸과 분할의 조각의 차원의 합이 2 이고 둘이 수직이며 포함 관계가 뒤집힌다는 것을 적는다. Example 2.4 는 열대 직선이 나누는 칸을 모두 적은 것으로, 예시 '열대 직선이 나누는 일곱 칸'과 같다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 노름을 준다. $F$는 지수 집합이 $A$, 계수가 $(c_a)_{a \in A}$인 [[tropical-polynomial-in-several-variables|여러 변수의 열대 다항식]]이고 $A(x) = A_F(x)$이다. $\operatorname{conv}$는 [[convex-hull-of-a-set|볼록 껍질]], $\operatorname{Dir}$과 $\dim$은 볼록집합의 [[direction-space-of-a-convex-set|방향공간과 차원]]이다.

**칸.** $x \in \mathbb{R}^n$에 대하여
$$
\sigma(x) = \{y \in \mathbb{R}^n : A(x) \subseteq A(y)\}
$$
를 $x$에서의 $F$의 **칸**(cell)이라 한다. $\sigma(x)$ 꼴의 집합을 $F$의 칸이라 한다. 다음이 성립한다.

1. (다면체)
   - (i) $\sigma(x)$는, 모든 $a \in A(x)$와 $b \in A$에서 $c_a + \langle a, y \rangle \le c_b + \langle b, y \rangle$인 $y \in \mathbb{R}^n$ 전체의 집합이다. 이것은 $x$를 원소로 갖는 [[polyhedron|다면체]]이다.
   - (ii) $y \in \sigma(x)$인 것은 정확히 $\sigma(y) \subseteq \sigma(x)$일 때이고, $\sigma(x) = \sigma(y)$인 것은 정확히 $A(x) = A(y)$일 때이다.
2. (유한 개가 덮는다) $F$의 칸은 유한 개이고 그 합집합은 $\mathbb{R}^n$이다.
3. (교집합) $\sigma(x) \cap \sigma(y) = \{z \in \mathbb{R}^n : A(x) \cup A(y) \subseteq A(z)\}$이다. 이 집합은 공집합이 아니면 $F$의 칸이다.
4. (방향과 차원)
   - (i) $\operatorname{Dir} \sigma(x)$는, 모든 $a, a' \in A(x)$에서 $\langle a - a', w \rangle = 0$인 $w \in \mathbb{R}^n$ 전체의 집합이다.
   - (ii) $\dim \sigma(x) + \dim \operatorname{conv} A(x) = n$이다.
   - (iii) $A(y) = A(x)$인 것은 정확히 $y \in \sigma(x)$이고 모든 $a \in A(x)$와 $b \in A - A(x)$에서 $c_a + \langle a, y \rangle < c_b + \langle b, y \rangle$일 때이다.
   - (iv) $x$마다 실수 $\varepsilon > 0$이 있어, $w \in \operatorname{Dir} \sigma(x)$이고 $\lVert w \rVert < \varepsilon$이면 $A(x + w) = A(x)$이다.
5. (열대 초곡면) [[tropical-hypersurface|열대 초곡면]] $V(F)$는 $\dim \operatorname{conv} A(x) \ge 1$인 $x$에 대한 $\sigma(x)$ 전체의 합집합이다. 곧 $V(F)$는 차원이 $n - 1$ 이하인 칸들의 합집합이다.
:::

:::english
$n$ is a natural number, and $\mathbb{R}^n$ carries the standard inner product $\langle \cdot, \cdot \rangle$ and its norm. $F$ is a tropical polynomial in $n$ variables with exponent set $A$ and coefficients $(c_a)_{a \in A}$, and $A(x) = A_F(x)$. $\operatorname{conv}$ is the convex hull, and $\operatorname{Dir}$ and $\dim$ are the direction space and the dimension of a convex set.

**Cells.** For $x \in \mathbb{R}^n$ the set
$$
\sigma(x) = \{y \in \mathbb{R}^n : A(x) \subseteq A(y)\}
$$
is called the **cell** of $F$ at $x$. The sets of the form $\sigma(x)$ are called the cells of $F$. The following hold.

1. (Polyhedra)
   - (i) $\sigma(x)$ is the set of all $y \in \mathbb{R}^n$ with $c_a + \langle a, y \rangle \le c_b + \langle b, y \rangle$ for all $a \in A(x)$ and $b \in A$. It is a polyhedron that contains $x$.
   - (ii) $y \in \sigma(x)$ exactly when $\sigma(y) \subseteq \sigma(x)$, and $\sigma(x) = \sigma(y)$ exactly when $A(x) = A(y)$.
2. (Finitely many cells cover) $F$ has finitely many cells, and their union is $\mathbb{R}^n$.
3. (Intersections) $\sigma(x) \cap \sigma(y) = \{z \in \mathbb{R}^n : A(x) \cup A(y) \subseteq A(z)\}$. If this set is not empty, it is a cell of $F$.
4. (Directions and dimensions)
   - (i) $\operatorname{Dir} \sigma(x)$ is the set of all $w \in \mathbb{R}^n$ with $\langle a - a', w \rangle = 0$ for all $a, a' \in A(x)$.
   - (ii) $\dim \sigma(x) + \dim \operatorname{conv} A(x) = n$.
   - (iii) $A(y) = A(x)$ exactly when $y \in \sigma(x)$ and $c_a + \langle a, y \rangle < c_b + \langle b, y \rangle$ for all $a \in A(x)$ and $b \in A - A(x)$.
   - (iv) For each $x$ there is a real number $\varepsilon > 0$ such that $A(x + w) = A(x)$ whenever $w \in \operatorname{Dir} \sigma(x)$ and $\lVert w \rVert < \varepsilon$.
5. (The tropical hypersurface) The tropical hypersurface $V(F)$ is the union of all $\sigma(x)$ for $x$ with $\dim \operatorname{conv} A(x) \ge 1$. That is, $V(F)$ is the union of the cells of dimension at most $n - 1$.
:::

## 직관

우체국 여러 곳이 있고, 집마다 비용이 가장 적은 우체국을 이용한다고 합시다. 지도는 우체국마다 하나씩의 구역으로 나뉘고, 경계에 있는 집은 두 곳 이상을 똑같이 싸게 이용할 수 있습니다. 여기서는 지수 $a$가 우체국이고 비용이 $c_a + \langle a, x \rangle$입니다. $A(x)$는 $x$에서 가장 싼 우체국들의 목록이고, 칸 $\sigma(x)$는 그 목록의 우체국이 모두 여전히 가장 싼 곳들입니다.

목록에 우체국을 더하면 조건이 늘어 칸은 커지지 않습니다. $A(x)$가 원소 하나이면 칸은 넓은 구역이고, 두 개이면 두 구역의 경계입니다. 더 많으면 대개 경계끼리 만나는 자리이지만, 지수들이 한 직선 위에 있으면 여전히 경계입니다. (4)의 (ii)는 이 관계를 차원으로 정확히 적습니다. 칸 안에서 움직이려면 목록의 비용이 똑같이 변해야 하므로, 움직일 수 있는 방향은 지수들의 차 $a - a'$ 모두에 수직입니다. 지수들이 펼치는 차원만큼 움직임의 자유가 줄어듭니다.

## 증명

:::idea
칸을 부등식으로 적으면 다면체라는 것이 바로 보입니다. 차원은 방향공간으로 셉니다. 칸의 두 점의 차가 모든 $a - a'$에 수직이라는 것은 등식에서 나오고, 거꾸로 그런 방향으로는 $x$에서 조금 움직여도 최솟값을 주는 지수가 바뀌지 않습니다.
:::

:::hint
$w$가 모든 $a - a'$($a, a' \in A(x)$)에 수직이면 $a \in A(x)$에서 $\langle a, w \rangle$는 모두 같습니다. 이때 여러 변수의 열대 다항식의 (3)은 무엇을 말합니까?
:::

:::proof
여러 변수의 열대 다항식 항목의 항을 "다항식의 (1)"처럼 적는다.

**(1)의 증명.** (i) $a \in A(y)$인 것은 정확히 모든 $b \in A$에서 $c_a + \langle a, y \rangle \le c_b + \langle b, y \rangle$일 때이다. 이것을 모든 $a \in A(x)$에서 요구한 것이 $\sigma(x)$이다. 부등식은 $\langle a - b, y \rangle \le c_b - c_a$이고 유한 개이므로 $\sigma(x)$는 다면체의 (2)의 (i)에 의해 다면체이다. $A(x) \subseteq A(x)$이므로 $x \in \sigma(x)$이다.

(ii) $y \in \sigma(x)$이고 $z \in \sigma(y)$이면 $A(x) \subseteq A(y) \subseteq A(z)$이므로 $z \in \sigma(x)$이다. 거꾸로 $\sigma(y) \subseteq \sigma(x)$이면 $y \in \sigma(y)$이므로 $y \in \sigma(x)$이다. 따라서 $\sigma(x) = \sigma(y)$인 것은 정확히 $y \in \sigma(x)$이고 $x \in \sigma(y)$일 때, 곧 $A(x) = A(y)$일 때이다.

**(2)의 증명.** (1)의 (ii)에 의해 칸은 $A(x)$로 정해지고, $A$의 부분집합은 유한 개이다([[number-of-subsets-of-given-size|원소가 k개인 부분집합의 개수]]의 (3)). $x \in \sigma(x)$이므로 합집합은 $\mathbb{R}^n$이다.

**(3)의 증명.** $A(x) \subseteq A(z)$이고 $A(y) \subseteq A(z)$인 것은 $A(x) \cup A(y) \subseteq A(z)$인 것과 같으므로 등식이 성립한다. 이 집합을 $S$라 하고 $S \ne \emptyset$이라 하자. $z \in S$ 가운데 $A(z)$의 원소의 개수가 가장 작은 것을 잡고, $z' \in S$를 아무것이나 잡아 $q = \dfrac{z + z'}{2}$로 두자. 모든 $a \in A$에서
$$
\begin{aligned}
&c_a + \langle a, q \rangle \\
&\quad = \tfrac{1}{2}(c_a + \langle a, z \rangle) \\
&\qquad + \tfrac{1}{2}(c_a + \langle a, z' \rangle) \\
&\quad \ge \tfrac{1}{2}F(z) + \tfrac{1}{2}F(z')
\end{aligned}
$$
이고, 등호가 성립하는 것은 정확히 $a \in A(z) \cap A(z')$일 때이다. 이 교집합은 $A(x) \cup A(y)$를 포함하므로 공집합이 아니다. 따라서 $A(q) = A(z) \cap A(z')$이고 $q \in S$이다. $A(z)$의 원소의 개수가 가장 작으므로 $A(q) = A(z)$이고 $A(z) \subseteq A(z')$이다. 곧 $S \subseteq \sigma(z)$이다. 거꾸로 $z' \in \sigma(z)$이면 $A(x) \cup A(y) \subseteq A(z) \subseteq A(z')$이므로 $z' \in S$이다. 따라서 $S = \sigma(z)$이다.

**(4)의 증명.** (iii) $A(y) = A(x)$인 것은 정확히 $A(x) \subseteq A(y)$이고 $A - A(x)$의 원소가 $A(y)$에 들지 않을 때이다. $A(x) \subseteq A(y)$이면 $a \in A(x)$의 항은 $y$에서 $F(y)$와 같고, $b \notin A(y)$인 것은 정확히 $F(y) < c_b + \langle b, y \rangle$일 때이다. $A(x) \ne \emptyset$이므로 두 조건은 적은 부등식과 같다.

(i) 오른쪽의 집합을 $L$이라 하자. $L$은 $\mathbb{R}^n$의 부분공간이다. $y \in \sigma(x)$이면 모든 $a, a' \in A(x)$에서 $c_a + \langle a, y \rangle = c_{a'} + \langle a', y \rangle$, 곧 $\langle a - a', y \rangle = c_{a'} - c_a$이다. $x$에서도 같은 식이 성립하므로 $y - x \in L$이다. 따라서 [[direction-space-of-a-convex-set|방향공간]]의 (1)에 의해 $\operatorname{Dir} \sigma(x) \subseteq L$이다.

거꾸로 $w \in L$이라 하고 다항식의 (3)의 $\varepsilon$을 잡자. $\lVert w \rVert < \varepsilon$이면 $a \in A(x)$에서 $\langle a, w \rangle$가 모두 같으므로 $A(x + w) = A(x)$이고 $x + w \in \sigma(x)$이다. 일반의 $w \in L$에서는 $\lVert sw \rVert < \varepsilon$인 실수 $s > 0$을 잡으면 $x + sw \in \sigma(x)$이므로 $w = s^{-1}((x + sw) - x) \in \operatorname{Dir} \sigma(x)$이다. 따라서 $\operatorname{Dir} \sigma(x) = L$이고, 이 과정에서 (iv)도 보였다.

(ii) $A(x) = \{a_0, a_1, \dots, a_k\}$라 하고 $E = \operatorname{Dir} \operatorname{conv} A(x)$라 하자. [[polytope|다포체]]의 (3)의 (i)에 의해 $E = \operatorname{span}(a_1 - a_0, \dots, a_k - a_0)$이다. $a_i - a_j = (a_i - a_0) - (a_j - a_0)$이므로 $L$은 모든 $a_i - a_0$에 수직인 벡터 전체이고, [[orthogonal-complement|직교 여공간]]의 (1)에 의해 $L = E^\perp$이다. 직교 여공간의 (4)에 의해 $\dim E + \dim L = n$이다.

**(5)의 증명.** $\operatorname{conv} A(x)$가 한 점인 것은 정확히 $A(x)$의 원소가 하나일 때이므로, 방향공간의 (2)의 (ii)에 의해 $\dim \operatorname{conv} A(x) \ge 1$인 것은 정확히 $x \in V(F)$일 때이다. $x \in V(F)$이면 $x \in \sigma(x)$이다. 거꾸로 $x \in V(F)$이고 $y \in \sigma(x)$이면 $A(x) \subseteq A(y)$이므로 $y \in V(F)$이다. 마지막 문장은 (4)의 (ii)에서 나온다.
:::

## 예시와 반례

:::example[열대 직선이 나누는 일곱 칸]
$F(x) = \min\{x_1, x_2, 0\}$의 칸은 일곱 개입니다. $A(x)$가 원소 하나인 칸 세 개는 평면의 구역입니다. 예를 들어 지수 $(0, 0)$의 칸은 $\{x : x_1 \ge 0,\ x_2 \ge 0\}$입니다. 원소 둘인 칸 세 개는 반직선이고, 원소 셋인 칸은 원점 하나입니다. 차원은 $2, 1, 0$이고 $\operatorname{conv} A(x)$의 차원은 $0, 1, 2$입니다.
:::

:::example[꼭짓점이 없는 칸]
$n = 2$이고 $F(x) = \min\{0, x_1\}$이면 칸은 세 개입니다. 두 반평면 $x_1 \ge 0$, $x_1 \le 0$과 그 경계인 직선 $x_1 = 0$입니다. 직선의 칸에서 $A(x) = \{(0, 0), (1, 0)\}$이고 $1 + 1 = 2$입니다. 차원이 $0$인 칸은 없습니다.
:::

:::counterexample[일부 지수만으로 정한 집합]
$A(x)$ 꼴이 아닌 부분집합 $B \subseteq A$에 대하여 $B \subseteq A(y)$인 $y$를 모은 집합은 칸이 아닐 수 있습니다. $n = 1$에서 $F(x) = \min\{0,\ -1 + x,\ 2x\}$이고 $B = \{0, 2\}$라 합시다($\mathbb{R}^1$의 원소를 그 성분으로 적습니다). $0 = 2x$이면 $x = 0$인데 그때 $-1 + x = -1$이 더 작습니다. 따라서 그런 $y$가 없고 집합은 공집합입니다. 칸은 $x$를 원소로 가지므로 공집합이 아닙니다.
:::

## 확인 질문

:::check[$n = 2$이고 $A(x)$가 한 직선 위에 놓인 세 점이면 $\sigma(x)$의 차원은 얼마입니까?]
$\dim \operatorname{conv} A(x) = 1$이므로 $2 - 1 = 1$입니다. 원소가 셋이라고 칸이 점이 되는 것은 아닙니다. 세 점이 펼치는 차원을 봅니다.
:::

:::check[$F(x) = \min\{x_1, x_2, 0\}$에서 지수 $(1, 0)$의 칸과 지수 $(0, 0)$의 칸의 교집합은 어떤 칸입니까?]
$A(z)$가 $(1, 0)$과 $(0, 0)$을 모두 갖는 점 $z$의 집합, 곧 $z_1 = 0 \le z_2$인 반직선입니다. (3)이 말하는 대로 칸이고, 이 반직선의 점 $(0, 1)$에서의 칸 $\sigma(0, 1)$입니다.
:::
