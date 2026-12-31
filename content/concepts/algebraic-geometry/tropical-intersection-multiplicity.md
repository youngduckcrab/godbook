---
title: 열대 교점의 중복도
title_en: Tropical Intersection Multiplicity
aliases: [열대 교차 중복도, 횡단 교점, tropical intersection multiplicity, transversal intersection of tropical curves]
kind: definition
field: algebraic-geometry
msc: ["14T10", "52A39"]
level: undergrad
summary: 두 평면 열대 곡선이 한 점에서 만나는 정도를, 그 점에 짝지어진 두 다포체의 혼합 넓이로 정한다. 두 변이 가로질러 만나는 점에서는 곱의 쌍대 분할에 평행사변형이 나타나고, 중복도는 두 무게와 두 방향의 행렬식의 절댓값을 곱한 자연수이다.
requires: [tropical-polynomial-in-several-variables, tropical-hypersurface, tropical-plane-curve, mixed-area, polytope, polytopes-in-the-plane, face-of-a-polytope, convex-hull-of-a-set, direction-space-of-a-convex-set, lattice-points-on-a-segment, determinant, standard-inner-product, norm-in-inner-product-space, sumset, jordan-measurable-set]
sources:
  - ref: gathmann-tropical-algebraic-geometry
    loc: "2.3절 Bézout's theorem (pp.11–13)"
    checked: original
    note: "출처는 최댓값 규약을 쓰고, 매끄러운 두 곡선이 마디가 아닌 점에서 만날 때 두 곡선의 합집합의 분할에 나타나는 평행사변형의 넓이로 중복도를 정한 뒤, 무게와 원시 벡터로 적은 식을 증명 없이 적는다. 이 항목은 마디에서 만나는 경우까지 한 정의로 다루려고 혼합 넓이를 쓰고, 평행사변형이 나타난다는 것을 증명한다. p.13 은 직선 $x_2 = 0$과 $x_2 = nx_1$의 중복도가 $n$임을 두 방법으로 확인한다. 예시 '방향의 행렬식이 2 인 교점'과 같은 생각이다."
  - ref: richter-gebert-sturmfels-theobald-first-steps
    loc: "4절 Bézout's Theorem, Theorem 4.2 앞의 정의 (pp.13–14), 횡단이 아닌 경우 (p.15)"
    checked: original
    note: "출처는 평행하지 않은 두 선분의 교점에서 중복도를 두 무게와 방향의 행렬식으로 정한다. 사영평면의 세 좌표로 적은 $3 \\times 3$ 행렬식이 (3)의 (ii)의 $2 \\times 2$ 행렬식에 해당한다. 횡단이 아닌 교점의 중복도는 곡선을 조금 흔들어 횡단으로 만든 뒤의 합으로 정한다."
  - ref: brugalle-et-al-tropical-geometry
    loc: "Proposition 2.13과 그 뒤의 정의 (pp.11–12), 6.2절 Example 6.6 (p.53)"
    checked: original
    note: "출처는 최댓값 규약을 쓰고, 마디가 아닌 점에서 평행하지 않게 만날 때 중복도를 그 점으로 모이는 복소 곡선의 교점의 수로 정하며, Proposition 2.13은 그 수가 그 점에 쌍대인 다각형의 넓이와 같다는 것이다. Example 6.6은 한 점에서 나가는 반직선들로 된 두 곡선의 원점에서의 중복도가 두 뉴턴 다각형의 mixed volume 이라고 적는다. 이 항목의 정의와 같은 꼴이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$F$, $G$는 변수가 둘인 [[tropical-polynomial-in-several-variables|열대 다항식]]이고 지수 집합은 $A, B \subseteq \mathbb{Z}^2$이다. $\odot$은 열대 연산의 곱이고 $A_F(x)$와 곱 $F \odot G$는 그 항목의 것이며, $V(F)$는 [[tropical-hypersurface|열대 초곡면]]이다. 마디, 변, 무게, 방향, 격자 길이, 원시 벡터는 [[tropical-plane-curve|평면 열대 곡선의 마디와 변]]의 것이고, $\operatorname{conv}$는 [[convex-hull-of-a-set|볼록 껍질]], $\operatorname{Dir}$와 $\dim$은 볼록집합의 [[direction-space-of-a-convex-set|방향공간과 차원]], $\operatorname{vol}$은 [[jordan-measurable-set|넓이]]이다. $\mathbb{R}^2$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]]을 준다.

**중복도.** $x \in \mathbb{R}^2$에 대하여
$$
\begin{aligned}
&m_x(F, G) \\
&\quad = M\bigl(\operatorname{conv} A_F(x),\ \operatorname{conv} A_G(x)\bigr)
\end{aligned}
$$
를 $x$에서 $F$와 $G$의 **교점의 중복도**(intersection multiplicity)라 한다. $M$은 [[mixed-area|두 볼록다각형의 혼합 넓이]]이다.

**횡단 교점.** $\operatorname{conv} A_F(x)$와 $\operatorname{conv} A_G(x)$의 차원이 모두 $1$이고 방향공간이 서로 다를 때 $x$를 $F$와 $G$의 **횡단 교점**(transversal intersection)이라 한다.

$m_x(F, G) = m_x(G, F)$이다. 다음이 성립한다. $x \in \mathbb{R}^2$이고 $Q = \operatorname{conv} A_F(x)$, $R = \operatorname{conv} A_G(x)$로 쓴다.

1. (곱에서 읽기) $\operatorname{conv} A_{F \odot G}(x) = Q + R$이다. 따라서
   $$
   \begin{aligned}
   &\operatorname{vol}(\operatorname{conv} A_{F \odot G}(x)) \\
   &\quad = \operatorname{vol}(Q) + \operatorname{vol}(R) \\
   &\qquad + m_x(F, G)
   \end{aligned}
   $$
   이다.
2. (언제 $0$인가) $m_x(F, G) \ge 0$이다. $m_x(F, G) = 0$인 것은 정확히 다음 가운데 하나가 성립할 때이다.
   - (i) $x \notin V(F)$이거나 $x \notin V(G)$이다.
   - (ii) $\dim Q = \dim R = 1$이고 $\operatorname{Dir} Q = \operatorname{Dir} R$이다.

   $m_x(F, G) > 0$이면 $\dim \operatorname{conv}(A + B) = 2$이고 $x$는 $F \odot G$의 마디이다. 따라서 $m_x(F, G) > 0$인 $x$는 유한 개이고 모두 $V(F) \cap V(G)$의 점이다.
3. (횡단 교점) $x$가 $F$와 $G$의 횡단 교점이고 $Q = \operatorname{conv}\{p, q\}$, $R = \operatorname{conv}\{p', q'\}$이라 하자. $Q$, $R$의 격자 길이를 $w$, $w'$이라 하고, $u$, $v$를 각각 $q - p$, $q' - p'$에 수직인 원시 벡터라 하자.
   - (i) $\operatorname{conv} A_{F \odot G}(x)$는 꼭짓점이 $p + p'$, $q + p'$, $q + q'$, $p + q'$ 넷인 평행사변형이고 그 넓이가 $m_x(F, G)$이다.
   - (ii) $x$는 $F \odot G$의 마디이다. $x$에 붙은 $F \odot G$의 변은 정확히 넷이고, $x$에서 나가는 방향은 $u$, $-u$, $v$, $-v$이며 무게는 차례로 $w$, $w$, $w'$, $w'$이다. 또
     $$
     m_x(F, G) = w\,w'\,|\det(u, v)|
     $$
     이고 이 수는 자연수이다. $\det(u, v)$는 $u$, $v$를 열로 하는 행렬의 [[determinant|행렬식]]이다.
   - (iii) 실수 $\varepsilon > 0$이 있어 $V(F) \cap V(G)$의 점 가운데 $x$와의 거리가 $\varepsilon$보다 작은 것은 $x$뿐이다.
:::

:::english
Let $F$, $G$ be tropical polynomials in two variables with exponent sets $A, B \subseteq \mathbb{Z}^2$. Vertices, edges, weights, directions, lattice length and primitive vectors are those of plane tropical curves.

**Multiplicity.** For $x \in \mathbb{R}^2$ the number $m_x(F, G) = M(\operatorname{conv} A_F(x), \operatorname{conv} A_G(x))$ is called the **intersection multiplicity** of $F$ and $G$ at $x$, where $M$ is the mixed area.

**Transversal intersections.** If $\operatorname{conv} A_F(x)$ and $\operatorname{conv} A_G(x)$ both have dimension $1$ and have different direction spaces, then $x$ is called a **transversal intersection** of $F$ and $G$.

We have $m_x(F, G) = m_x(G, F)$. Let $x \in \mathbb{R}^2$ and write $Q = \operatorname{conv} A_F(x)$, $R = \operatorname{conv} A_G(x)$.

1. (Reading it from the product) $\operatorname{conv} A_{F \odot G}(x) = Q + R$. Hence $\operatorname{vol}(\operatorname{conv} A_{F \odot G}(x)) = \operatorname{vol}(Q) + \operatorname{vol}(R) + m_x(F, G)$.
2. (When it vanishes) $m_x(F, G) \ge 0$, and $m_x(F, G) = 0$ exactly when one of the following holds.
   - (i) $x \notin V(F)$ or $x \notin V(G)$.
   - (ii) $\dim Q = \dim R = 1$ and $\operatorname{Dir} Q = \operatorname{Dir} R$.

   If $m_x(F, G) > 0$, then $\dim \operatorname{conv}(A + B) = 2$ and $x$ is a vertex of $F \odot G$. Hence there are only finitely many $x$ with $m_x(F, G) > 0$, and all of them lie in $V(F) \cap V(G)$.
3. (Transversal intersections) Let $x$ be a transversal intersection, $Q = \operatorname{conv}\{p, q\}$ and $R = \operatorname{conv}\{p', q'\}$. Let $w$, $w'$ be the lattice lengths of $Q$, $R$, and let $u$, $v$ be primitive vectors orthogonal to $q - p$ and $q' - p'$.
   - (i) $\operatorname{conv} A_{F \odot G}(x)$ is the parallelogram with the four vertices $p + p'$, $q + p'$, $q + q'$, $p + q'$, and its area is $m_x(F, G)$.
   - (ii) $x$ is a vertex of $F \odot G$. Exactly four edges of $F \odot G$ are attached to $x$; their directions from $x$ are $u$, $-u$, $v$, $-v$ and their weights are $w$, $w$, $w'$, $w'$. Moreover $m_x(F, G) = w\,w'\,|\det(u, v)|$, and this is a natural number.
   - (iii) There is a real number $\varepsilon > 0$ such that $x$ is the only point of $V(F) \cap V(G)$ at distance less than $\varepsilon$ from $x$.
:::

## 직관

직선 둘이 만나는 점은 하나로 세지만, 포물선과 접선이 만나는 점은 둘로 세야 셈이 맞습니다. 열대 곡선에서도 점마다 몇 개로 셀지를 정해야 합니다. 여기서는 그 수를 넓이로 정합니다.

두 다항식을 곱하면 그림은 두 곡선을 겹쳐 그린 것이 됩니다. 겹친 그림에서 두 변이 가로질러 만나는 자리는 새로운 마디이고, 쌍대 분할에서는 평행사변형이 됩니다. 평행사변형의 두 변은 각각 첫째 곡선의 변과 둘째 곡선의 변에 수직인 선분입니다. 두 무늬의 천을 겹쳐 놓을 때 실이 엇갈리는 자리마다 작은 마름모가 보이는 것과 비슷합니다.

무게가 크거나 두 방향이 만드는 $|\det(u, v)|$가 크면 평행사변형도 커집니다. $|\det(u, v)|$는 두 변이 이루는 각만으로 정해지는 수가 아닙니다. 방향의 좌표가 커도 커집니다. 한쪽이 마디인 점에서 만나면 평행사변형 대신 더 복잡한 다각형이 나오지만, 두 곡선이 혼자서 차지하는 넓이를 빼는 방법은 그대로 통합니다. 그래서 정의를 혼합 넓이로 적었습니다.

## 성질의 증명

:::idea
곱에서 최솟값을 주는 지수의 집합은 덧셈집합이라는 것에서 (1)이 나오고, (2)는 혼합 넓이가 $0$이 되는 경우를 옮긴 것이다. (3)은 선분 둘의 덧셈집합의 모서리를 방향마다 찾는다.
:::

:::proof
**(1)** [[tropical-polynomial-in-several-variables|여러 변수의 열대 다항식]]의 (2)에 의해 $A_{F \odot G}(x) = A_F(x) + A_G(x)$이고 오른쪽은 [[sumset|덧셈집합]]이다. 공집합이 아닌 유한집합 $S, T \subseteq \mathbb{R}^2$에 대하여 $\operatorname{conv}(S + T) = \operatorname{conv} S + \operatorname{conv} T$임을 보이면 된다. 오른쪽은 $S + T$를 품는 볼록집합이므로 왼쪽을 품는다. 거꾸로 $\lambda$가 $S$ 위의, $\mu$가 $T$ 위의 볼록 계수이면
$$
\begin{aligned}
&\sum_{s \in S} \lambda(s)s + \sum_{t \in T} \mu(t)t \\
&\quad = \sum_{(s,t) \in S \times T} \lambda(s)\mu(t)(s + t)
\end{aligned}
$$
이고 $\lambda(s)\mu(t)$는 $S \times T$ 위의 볼록 계수이므로, 이 점은 $\operatorname{conv}(S + T)$에 속한다([[convex-hull-of-a-set|볼록 껍질]]의 (3)의 (i)). 넓이의 식은 혼합 넓이의 정의이다. 중복도의 대칭은 [[mixed-area|혼합 넓이]]의 (1)이다.

**(2)** $Q$가 한 점 집합인 것은 $A_F(x)$의 원소가 하나인 것, 곧 $x \notin V(F)$인 것과 같다. $R$도 마찬가지이다. 따라서 앞의 두 문장은 혼합 넓이의 (2)이다. $m_x(F, G) > 0$이면 (1)에 의해 $\operatorname{conv} A_{F \odot G}(x)$의 넓이가 양수이므로 그 차원은 $2$이다. 이것은 $\operatorname{conv}(A + B)$에 포함되므로 $\dim \operatorname{conv}(A + B) = 2$이고, $x$는 $F \odot G$의 마디이다. 마디는 유한 개이다([[tropical-plane-curve|평면 열대 곡선의 마디와 변]]의 (1)).

**(3)** (i)과 (ii). $S = Q + R$라 하자. (1)에 의해 $S = \operatorname{conv} A_{F \odot G}(x)$이다. (2)에 의해 $m_x(F, G) > 0$이고 $x$는 $F \odot G$의 마디이며 $S$는 볼록다각형이다. $Q$와 $R$의 넓이는 $0$이므로 $\operatorname{vol}(S) = m_x(F, G)$이다.

[[face-of-a-polytope|다포체의 면]]의 $\operatorname{Fc}$를 쓴다. $c \in \mathbb{R}^2$이면 $\operatorname{Fc}_S(c) = \operatorname{Fc}_Q(c) + \operatorname{Fc}_R(c)$이다. $y \in Q$, $z \in R$에 대하여 $\langle c, y + z \rangle$가 $S$에서 가장 큰 것은 정확히 $\langle c, y \rangle$가 $Q$에서, $\langle c, z \rangle$가 $R$에서 가장 클 때이기 때문이다. $c \ne 0$이라 하자.

- $c$가 $q - p$에 수직이면 $\operatorname{Fc}_Q(c) = Q$이다. $q' - p'$은 $q - p$와 평행하지 않으므로 $c$는 $q' - p'$에 수직이 아니고 $\operatorname{Fc}_R(c)$는 $p'$이나 $q'$ 하나로 된 집합이다. 따라서 $\operatorname{Fc}_S(c)$는 $Q$를 격자점만큼 평행이동한 선분이고 격자 길이는 $w$이다. $c$를 $-c$로 바꾸면 $R$의 다른 끝점이 나온다.
- $c$가 $q' - p'$에 수직이면 같은 방법으로 $\operatorname{Fc}_S(c)$는 $R$를 격자점만큼 평행이동한 선분이고 격자 길이는 $w'$이다.
- 그 밖에는 두 면이 모두 한 점이고 $\operatorname{Fc}_S(c)$도 한 점이다.

따라서 $S$의 모서리는 $Q + p'$, $Q + q'$, $p + R$, $q + R$ 넷이다. 이 넷은 서로 다르다. 앞의 둘은 $q' - p'$만큼 옮긴 관계이고 그 방향이 $Q$와 평행하지 않으며, 뒤의 둘도 마찬가지이고, 앞의 둘과 뒤의 둘은 방향이 다르다. $S$의 꼭짓점은 모서리와 개수가 같으므로 넷이고([[polytopes-in-the-plane|볼록다각형]]의 (1)의 (ii)), $S = \operatorname{conv}\{p + p', q + p', q + q', p + q'\}$이므로 꼭짓점은 이 네 점이다. 이것이 (i)이다.

평면 열대 곡선의 (3)에 의해 $x$에 붙은 $F \odot G$의 변은 $S$의 모서리와 하나씩 짝지어지고, 모서리 $\operatorname{Fc}_S(-n)$($n$은 원시 벡터)에 짝지어진 변은 방향이 $n$이고 무게가 그 모서리의 격자 길이이다. $q - p$에 수직인 원시 벡터는 $u$와 $-u$뿐이고 $q' - p'$에 수직인 것은 $v$와 $-v$뿐이므로 변은 (ii)에 적은 넷이다.

$J(s, t) = (-t, s)$라 하자. $q - p = wa$, $q' - p' = w'b$이고 $a$, $b$는 원시 벡터이다. $Ja$는 $a$에 수직인 원시 벡터이므로 $u$는 $Ja$나 $-Ja$이고, $v$는 $Jb$나 $-Jb$이다. $\det(Ja, Jb) = \det(a, b)$이므로 혼합 넓이의 (3)에 의해
$$
\begin{aligned}
m_x(F, G) &= |\det(wa, w'b)| \\
&= w\,w'\,|\det(u, v)|
\end{aligned}
$$
이다. 오른쪽은 정수이고 양수이므로 자연수이다.

(iii) 여러 변수의 열대 다항식의 (3)을 $F$와 $G$에 써서 두 다항식에 함께 맞는 $\varepsilon > 0$을 잡는다. $\lVert y \rVert < \varepsilon$이면 $A_F(x + y)$는 $A_F(x)$의 원소 $a$ 가운데 $\langle a, y \rangle$가 가장 작은 것 전체이다. $A_F(x) \subseteq Q$이고 $p, q \in A_F(x)$이므로, $x + y \in V(F)$인 것은 정확히 $\langle q - p, y \rangle = 0$일 때이다. 마찬가지로 $x + y \in V(G)$인 것은 정확히 $\langle q' - p', y \rangle = 0$일 때이다. $q - p$와 $q' - p'$은 평행하지 않으므로 둘을 함께 만족하는 $y$는 $0$뿐이다.
:::

## 예시와 반례

:::example[방향의 행렬식이 2 인 교점]
$x = (s, t)$로 쓰고 $F = \min\{s, t, 0\}$, $G = \min\{2s, t + 1\}$이라 합시다. $V(G)$는 직선 $t = 2s - 1$이고 원시 벡터 $(1, 2)$의 방향입니다. $V(F)$의 가로 반직선 $t = 0$, $s \ge 0$과 $(\frac{1}{2}, 0)$에서 만납니다. 두 무게는 $1$이고 $|\det((1, 0), (1, 2))| = 2$이므로 중복도는 $2$입니다. 쌍대 쪽에서는 $Q = \operatorname{conv}\{(0, 1), (0, 0)\}$, $R = \operatorname{conv}\{(2, 0), (0, 1)\}$이고 $Q + R$는 넓이가 $2$인 평행사변형입니다.
:::

:::example[마디에서 만나는 교점]
위에서 $G$를 $\min\{2s, t\}$로 바꾸면 직선 $t = 2s$가 $F$의 마디 $(0, 0)$을 지납니다. $Q$는 넓이가 $\frac{1}{2}$인 삼각형 $\operatorname{conv}\{(1, 0), (0, 1), (0, 0)\}$이고 $Q + R$는 꼭짓점이 $(2, 0)$, $(3, 0)$, $(2, 1)$, $(0, 2)$, $(0, 1)$인 오각형이며 넓이는 $\frac{5}{2}$입니다. 따라서 중복도는 $\frac{5}{2} - \frac{1}{2} - 0 = 2$입니다. 횡단 교점이 아니어도 중복도가 정해집니다.
:::

:::counterexample[함께 지나는 점인데 중복도가 0 인 예]
$F = \min\{s, t, 0\}$과 $G = \min\{s - 2, t, 0\}$은 점 $(3, 0)$을 함께 지납니다. 이 점에서 $Q$와 $R$는 모두 $\operatorname{conv}\{(0, 1), (0, 0)\}$이므로 (2)의 (ii)에 의해 중복도는 $0$입니다. 두 곡선은 이 점 둘레에서 같은 반직선을 따라 겹칩니다.
:::

## 확인 질문

:::check[무게가 2 와 3 인 두 변이 가로와 세로로 만나면 중복도는 얼마일까요?]
$2 \cdot 3 \cdot |\det((1, 0), (0, 1))| = 6$입니다. 쌍대 다각형은 변의 길이가 $2$와 $3$인 직사각형입니다.
:::

:::check[두 마디가 겹치면 그 점의 중복도는 0 일 수 있을까요?]
없습니다. $\dim Q = \dim R = 2$이면 (2)의 (i)도 (ii)도 성립하지 않으므로 중복도는 양수입니다.
:::
