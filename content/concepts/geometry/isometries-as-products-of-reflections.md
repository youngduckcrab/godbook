---
title: 초평면에 대한 반사와 강체 운동
title_en: Reflections in Hyperplanes and Rigid Motions
aliases: [초평면에 대한 반사, 반사의 곱, 거울 반사, 카르탕–디외도네 정리의 유클리드 공간판, reflection in a hyperplane, products of reflections, Cartan–Dieudonné theorem]
kind: theorem
field: geometry
msc: ["51N20", "51F15", "15B10"]
level: undergrad
summary: "ℝⁿ 의 초평면마다 그 초평면을 거울로 하는 반사가 있고, 서로 다른 두 점을 맞바꾸는 반사는 정확히 하나이다. 한 초평면에 다 들지 않는 점들에서 같은 값을 갖는 두 강체 운동은 같고, 초평면의 모든 점을 고정하는 강체 운동은 항등함수와 그 초평면에 대한 반사뿐이다. 모든 강체 운동은 반사 n + 1개 이하의 곱이고, 고정점이 있으면 n개 이하의 곱이다."
requires: [real-function-space, matrix, matrix-vector-product, matrix-product, determinant, determinant-of-product, determinant-of-triangular-matrix, standard-basis, standard-inner-product, norm-in-inner-product-space, orthogonal-matrix, orthonormal-list, orthonormal-basis-exists, orthogonal-maps-examples, orthogonal-complement, dimension-of-subspace, half-space, group, order-of-an-element, groups-of-small-order, rigid-motion-of-rn, rotation-group, euclidean-group, fixed-point-decomposition-of-isometries]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.1 Matrix Groups, Example 12.10, p.147; 12.2 Symmetry, p.148"
    checked: original
    note: "출처는 ℝ² 에서 행렬식이 −1 인 직교행렬이 직선에 대한 반사임을 적고, 평면의 등거리변환은 원점에 대한 회전과 반사, 평행이동, 그리고 이들을 이어 붙인 것뿐이라고 적는다. 이 항목은 ℝⁿ 의 초평면에 대한 반사를 다루고 증명은 여기서 적은 것이다."
  - ref: martelli-geometric-topology
    loc: "2.1.4 Reflections, Proposition 2.1.11 과 증명, p.48"
    checked: original
    note: "초평면에 대한 반사가 구면, ℝⁿ, 쌍곡공간의 등거리변환군을 생성한다는 명제이다. ℝⁿ 에서는 원점을 지나는 초평면의 반사가 O(n)을 생성한다는 선형대수의 사실을 받아들이고, 두 점을 잇는 선분을 그 중점에서 수직으로 자르는 초평면의 반사로 한 점을 다른 점에 옮긴다. (2)의 초평면이 이것이다. (6)은 반사의 개수를 함께 적고, O(n)에 관한 사실을 따로 쓰지 않는 귀납법으로 증명한다."
  - ref: petrunin-euclidean-plane
    loc: "5 Perpendicular lines, E Direct and indirect motions, 5.11 Exercise, 5.12 Proposition, p.41, 5.11 의 풀이, p.180–181; 4 Congruent triangles, D Side-side-side, 4.8 Exercise, p.34"
    checked: original
    note: "평면의 motion 이 세 개 이하의 반사의 합성이라는 5.11 Exercise 는 (6)의 (i)에서 n = 2 인 경우이다. 풀이는 삼각형의 꼭짓점을 하나씩 수직이등분선에 대한 반사로 제자리에 옮기고, 세 꼭짓점을 고정하는 motion 이 항등함수라는 4.8 Exercise 로 맺는다. 4.8 은 (3)의 평면판이고, 한 직선 위에 있지 않은 세 점을 고정하는 강체 운동을 묻는 확인 질문과 같은 내용이다. 5.12 Proposition 은 반사의 개수의 홀짝에 따라 motion 을 direct 와 indirect 로 나눈다. (7)의 평면판이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]을 준다. 초평면 $H(a, \beta) = \{x : \langle a, x \rangle = \beta\}$($a \ne 0$)는 [[half-space|초평면과 반공간]], 단위벡터 $u$에 대한 반사 $H_u$와 그 행렬 $[H_u]$는 [[orthogonal-maps-examples|직교사상의 예와 반례]]의 (1), $(A, b)$와 $\operatorname{E}(n)$, $\operatorname{lin}$은 [[euclidean-group|유클리드 군]]의 것이다. $\operatorname{E}(n)$의 원소 $k$개의 곱은 $k = 0$이면 항등함수를 뜻한다.

**초평면에 대한 반사.** $W = H(a, \beta)$가 $\mathbb{R}^n$의 초평면일 때
$$
\begin{aligned}
&\operatorname{Mir}_W(x) \\
&\quad = x - \frac{2(\langle a, x \rangle - \beta)}{\lVert a \rVert^2}\,a
\end{aligned}
$$
로 정한 함수 $\operatorname{Mir}_W : \mathbb{R}^n \to \mathbb{R}^n$을 $W$에 대한 **반사**(reflection)라 한다. 아래 (1)에 의해 이 함수는 집합 $W$만으로 정해지고 $a$, $\beta$를 고르는 방법에 따라 달라지지 않는다.

다음이 성립한다. $W$는 $\mathbb{R}^n$의 초평면이다.

1. (**기본 성질**) $W = H(a, \beta)$이고 $u = \lVert a \rVert^{-1}a$이면
   $$
   \operatorname{Mir}_W = \bigl([H_u],\ 2\beta\lVert a \rVert^{-2}a\bigr)
   $$
   이고, 이 함수는 $W$만으로 정해진다. $\operatorname{Mir}_W$는 $\det \operatorname{lin}(\operatorname{Mir}_W) = -1$인 강체 운동이고 $\operatorname{E}(n)$에서 위수가 $2$이다. $\operatorname{Mir}_W$의 고정점 전체의 집합은 $W$이다. $\operatorname{Mir}_W(0) = 0$인 것은 정확히 $0 \in W$일 때이고, 그때 $\operatorname{Mir}_W = ([H_u], 0)$이다.
2. (**두 점을 맞바꾸는 반사**) $p$, $q \in \mathbb{R}^n$이고 $p \ne q$이면 $\operatorname{Mir}_W(p) = q$인 초평면 $W$가 정확히 하나 있다. 그것은
   $$
   \begin{aligned}
   W = \{x &\in \mathbb{R}^n : \\
   &\lVert x - p \rVert = \lVert x - q \rVert\}
   \end{aligned}
   $$
   이고, $\operatorname{Mir}_W(q) = p$이다.
3. (**강체 운동을 정하는 점들**) $X \subseteq \mathbb{R}^n$이 어떤 초평면에도 포함되지 않고, $f$, $g \in \operatorname{E}(n)$이 모든 $x \in X$에서 $f(x) = g(x)$이면 $f = g$이다. $X = \{0, e_1, \dots, e_n\}$은 이런 집합이다. 여기서 $e_1, \dots, e_n$은 [[standard-basis|표준기저]]이다.
4. (**초평면을 고정하는 강체 운동**) $f \in \operatorname{E}(n)$이 모든 $x \in W$에서 $f(x) = x$이면 $f$는 항등함수이거나 $\operatorname{Mir}_W$이다.
5. (**켤레**) $g \in \operatorname{E}(n)$이면 $g(W)$는 초평면이고
   $$
   g \operatorname{Mir}_W g^{-1} = \operatorname{Mir}_{g(W)}
   $$
   이다.
6. (**반사의 곱**) $f \in \operatorname{E}(n)$이라 하자.
   - (i) $f$는 초평면에 대한 반사 $n + 1$개 이하의 곱이다.
   - (ii) $p$가 $f$의 고정점이면 $f$는 $p$를 지나는 초평면에 대한 반사 $n$개 이하의 곱이다.
7. (**홀짝**) $f \in \operatorname{E}(n)$이 초평면에 대한 반사 $k$개의 곱이면 $\det \operatorname{lin}(f) = (-1)^k$이다. 곧 $f$가 고유 강체 운동인 것은 정확히 $k$가 짝수일 때이다.
:::

:::english
Let $n$ be a positive integer and give $\mathbb{R}^n$ the standard inner product. The hyperplanes $H(a, \beta) = \{x : \langle a, x \rangle = \beta\}$ with $a \ne 0$ are as in "Hyperplanes and Half-Spaces", the reflection $H_u$ with respect to a unit vector $u$ and its matrix $[H_u]$ are as in (1) of "Examples and Counterexamples of Orthogonal Maps", and $(A, b)$, $\operatorname{E}(n)$, $\operatorname{lin}$ are as in "Euclidean Group". A product of $k$ elements of $\operatorname{E}(n)$ means the identity function when $k = 0$.

**Reflections in hyperplanes.** If $W = H(a, \beta)$ is a hyperplane of $\mathbb{R}^n$, the function $\operatorname{Mir}_W : \mathbb{R}^n \to \mathbb{R}^n$ defined by
$$
\begin{aligned}
&\operatorname{Mir}_W(x) \\
&\quad = x - \frac{2(\langle a, x \rangle - \beta)}{\lVert a \rVert^2}\,a
\end{aligned}
$$
is called the **reflection** in $W$. By (1) below this function is determined by the set $W$ and does not depend on the choice of $a$ and $\beta$.

The following hold, where $W$ is a hyperplane of $\mathbb{R}^n$.

1. (**Basic properties**) If $W = H(a, \beta)$ and $u = \lVert a \rVert^{-1}a$, then
   $$
   \operatorname{Mir}_W = \bigl([H_u],\ 2\beta\lVert a \rVert^{-2}a\bigr),
   $$
   and this function is determined by $W$. $\operatorname{Mir}_W$ is a rigid motion with $\det \operatorname{lin}(\operatorname{Mir}_W) = -1$ and has order $2$ in $\operatorname{E}(n)$. The set of all fixed points of $\operatorname{Mir}_W$ is $W$. We have $\operatorname{Mir}_W(0) = 0$ exactly when $0 \in W$, and then $\operatorname{Mir}_W = ([H_u], 0)$.
2. (**The reflection exchanging two points**) If $p, q \in \mathbb{R}^n$ and $p \ne q$, there is exactly one hyperplane $W$ with $\operatorname{Mir}_W(p) = q$. It is
   $$
   \begin{aligned}
   W = \{x &\in \mathbb{R}^n : \\
   &\lVert x - p \rVert = \lVert x - q \rVert\},
   \end{aligned}
   $$
   and $\operatorname{Mir}_W(q) = p$.
3. (**Points that determine a rigid motion**) If $X \subseteq \mathbb{R}^n$ is not contained in any hyperplane and $f, g \in \operatorname{E}(n)$ satisfy $f(x) = g(x)$ for all $x \in X$, then $f = g$. The set $X = \{0, e_1, \dots, e_n\}$ is such a set, where $e_1, \dots, e_n$ is the standard basis.
4. (**Rigid motions fixing a hyperplane**) If $f \in \operatorname{E}(n)$ satisfies $f(x) = x$ for all $x \in W$, then $f$ is the identity function or $\operatorname{Mir}_W$.
5. (**Conjugates**) If $g \in \operatorname{E}(n)$, then $g(W)$ is a hyperplane and
   $$
   g \operatorname{Mir}_W g^{-1} = \operatorname{Mir}_{g(W)}.
   $$
6. (**Products of reflections**) Let $f \in \operatorname{E}(n)$.
   - (i) $f$ is a product of at most $n + 1$ reflections in hyperplanes.
   - (ii) If $p$ is a fixed point of $f$, then $f$ is a product of at most $n$ reflections in hyperplanes through $p$.
7. (**Parity**) If $f \in \operatorname{E}(n)$ is a product of $k$ reflections in hyperplanes, then $\det \operatorname{lin}(f) = (-1)^k$. That is, $f$ is a proper rigid motion exactly when $k$ is even.
:::

## 직관

거울 앞에 서면 거울 속의 나는 거울에서 같은 거리만큼 떨어져 있고, 나와 거울 속의 나를 이은 선은 거울에 수직입니다. 초평면에 대한 반사는 이것을 그대로 식으로 적은 것입니다. $x$에서 $W$에 내린 수선의 발까지 간 만큼을 한 번 더 가면 $\operatorname{Mir}_W(x)$입니다. 직선에서는 거울이 점이고, 평면에서는 직선, 공간에서는 평면입니다.

(6)은 거울만 있으면 모든 강체 운동을 만들 수 있다는 말입니다. 책상 위에 놓인 물체를 다른 자리로 옮긴다고 합시다. 먼저 한 꼭짓점이 제자리에 오도록 거울 하나를 놓습니다. 다음 꼭짓점도 맞추고 싶은데, 두 번째 거울이 첫 꼭짓점을 다시 흩뜨리지 않아야 합니다. 다행히 두 점을 맞바꾸는 거울은 두 점에서 같은 거리에 있는 점들로 이루어져 있고, 이미 맞춘 꼭짓점은 새로 맞출 점의 지금 자리와 갈 자리에서 같은 거리에 있습니다. 거리를 지키는 운동이기 때문입니다. 그래서 이미 맞춘 점은 늘 다음 거울 위에 있고, 점 하나를 맞출 때마다 거울 하나면 됩니다.

반사는 왼손과 오른손을 바꿉니다. 거울 두 개를 거치면 다시 원래 손으로 돌아옵니다. (7)의 홀짝이 이 사실이고, 행렬식의 부호가 그것을 셉니다.

## 증명

:::idea
고정점 전체가 $p + V$ 꼴이라는 앞 항목의 정리를 쓴다. 고정점이 초평면에 다 들지 않으면 $V$가 전체일 수밖에 없다. 반사의 곱은 $0, e_1, \dots, e_n$을 하나씩 제자리로 돌려놓으며 만든다.
:::

:::hint[(2)]
$\lVert x - p \rVert^2 = \lVert x - q \rVert^2$을 전개하면 $x$에 대한 일차식만 남는다.
:::

:::hint[(4)]
$V$의 차원은 $n - 1$ 이상이다. $n - 1$이면 $V^\perp$는 직선이고, $A$는 그 직선의 벡터의 길이를 지킨다.
:::

:::hint[(6)]
$p_0 = 0$, $p_i = e_i$로 두고, 처음 몇 개를 이미 고정하는 운동에 (2)의 반사를 왼쪽에서 곱하라.
:::

:::proof
**1의 증명.** $\beta' = \beta/\lVert a \rVert$로 두면 $W = H(u, \beta')$이고
$$
\begin{aligned}
\operatorname{Mir}_W(x) &= x - 2\langle u, x \rangle u + 2\beta' u \\
&= [H_u]x + 2\beta\lVert a \rVert^{-2}a
\end{aligned}
$$
이다. $[H_u]$는 직교행렬이므로([[orthogonal-maps-examples|직교사상의 예와 반례]]의 (1)의 (v)) $\operatorname{Mir}_W$는 강체 운동이다. $W = H(a', \beta'')$이기도 하면 $a' = ta$, $\beta'' = t\beta$인 실수 $t \ne 0$이 있고([[half-space|초평면과 반공간]]의 (2)), 정의의 식에서 분자와 분모에 $t^2$이 곱해져 값이 같다. 따라서 $\operatorname{Mir}_W$는 $W$만으로 정해진다.

$\operatorname{Mir}_W(x) = x$인 것은 정확히 $\langle a, x \rangle = \beta$일 때이므로 고정점 전체는 $W$이다. $y = \operatorname{Mir}_W(x)$이면 $\langle a, y \rangle - \beta = -(\langle a, x \rangle - \beta)$이므로 $\operatorname{Mir}_W(y) = x$이다. $W \ne \mathbb{R}^n$이므로(초평면과 반공간의 (1)) $\operatorname{Mir}_W$는 항등함수가 아니고, 위수는 $2$이다([[groups-of-small-order|위수가 작은 군의 분류]]의 (1)). $0 \in W$인 것은 정확히 $\beta = 0$일 때이고, 이것은 벡터 부분 $2\beta\lVert a \rVert^{-2}a$가 $0$인 것과 같다.

*행렬식.* $u$를 첫 항으로 하는 $\mathbb{R}^n$의 정규직교 기저 $u, v_2, \dots, v_n$이 있다([[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]의 (2)). 이것을 열로 하는 행렬 $Q$는 직교행렬이고, $H_u u = -u$이며 $j \ge 2$이면 $\langle v_j, u \rangle = 0$이므로 $H_u v_j = v_j$이다. 따라서 $[H_u]Q = Q\operatorname{diag}(-1, 1, \dots, 1)$이고, 대각행렬의 행렬식은 대각성분의 곱이므로([[determinant-of-triangular-matrix|삼각행렬의 행렬식]]) [[determinant-of-product|곱의 행렬식]]의 (3)에 의해 $\det [H_u] = -1$이다.

**2의 증명.** $a = p - q \ne 0$, $\beta = \tfrac{1}{2}(\lVert p \rVert^2 - \lVert q \rVert^2)$으로 두자. $\lVert x - p \rVert^2 - \lVert x - q \rVert^2 = -2\langle x, p - q \rangle + \lVert p \rVert^2 - \lVert q \rVert^2$이므로 $W = \{x : \lVert x - p \rVert = \lVert x - q \rVert\}$는 초평면 $H(a, \beta)$이다. 또
$$
\begin{aligned}
\langle a, p \rangle - \beta &= \tfrac{1}{2}\lVert p \rVert^2 - \langle q, p \rangle + \tfrac{1}{2}\lVert q \rVert^2 \\
&= \tfrac{1}{2}\lVert a \rVert^2
\end{aligned}
$$
이므로 $\operatorname{Mir}_W(p) = p - a = q$이고, (1)에 의해 $\operatorname{Mir}_W(q) = p$이다.

$W'$도 $\operatorname{Mir}_{W'}(p) = q$인 초평면이라 하자. $x \in W'$이면 $\operatorname{Mir}_{W'}$이 $x$를 고정하고 거리를 보존하므로 $\lVert x - p \rVert = \lVert x - q \rVert$이고 $x \in W$이다. 곧 $W' \subseteq W$이다. $W' = H(a', \beta')$이라 하면, 정의의 식에서 $q - p$는 $a'$의 실수배이고 $0$이 아니므로 $a = ta'$인 실수 $t \ne 0$이 있다. $W'$의 원소 $x$를 하나 잡으면(초평면은 공집합이 아니다) $x \in W$이므로 $\beta = \langle a, x \rangle = t\langle a', x \rangle = t\beta'$이다. 따라서 $W = W'$이다.

**3의 증명.** $h = g^{-1}f$는 $X$의 모든 점을 고정한다. $X$는 공집합이 아니다(공집합은 모든 초평면에 포함된다). $p \in X$라 하고 $h = (A, b)$, $V = \{x : Ax = x\}$라 하면 [[fixed-point-decomposition-of-isometries|강체 운동의 고정점과 평행이동 분해]]의 (4)에 의해 $X \subseteq \{p + v : v \in V\}$이다. $V \ne \mathbb{R}^n$이면 $V^\perp$에 $0$이 아닌 벡터 $a$가 있고([[orthogonal-complement|직교 여공간]]의 (4)) 모든 $v \in V$에서 $\langle a, p + v \rangle = \langle a, p \rangle$이므로 $X$가 초평면 $H(a, \langle a, p \rangle)$에 포함되어 가정에 어긋난다. 따라서 $V = \mathbb{R}^n$, 곧 $A = I$이고, $h$는 고정점 $p$가 있는 평행이동이므로 항등함수이다. $f = g$이다.

초평면 $H(a, \beta)$가 $0, e_1, \dots, e_n$을 모두 포함하면 $\beta = 0$이고 모든 $k$에서 $a$의 $k$번째 값 $\langle a, e_k \rangle$가 $0$이므로 $a = 0$이 되어 어긋난다.

**4의 증명.** $W = H(a, \beta)$이고 $p \in W$라 하자. $f = (A, b)$이고 $V = \{x : Ax = x\}$이면 고정점 전체는 $\{p + v : v \in V\}$이고 이것이 $W$를 포함한다. $\langle a, v \rangle = 0$이면 $p + v \in W$이므로 $v \in V$이다. 곧 $\operatorname{span}(a)^\perp \subseteq V$이다. $a \in V$이면 $\mathbb{R}^n = \operatorname{span}(a) + \operatorname{span}(a)^\perp \subseteq V$이므로 $f$는 고정점이 있는 평행이동, 곧 항등함수이다.

$a \notin V$라 하자. $\operatorname{span}(a)^\perp$의 차원은 $n - 1$이고 $V \ne \mathbb{R}^n$이므로 $V = \operatorname{span}(a)^\perp$이고([[dimension-of-subspace|부분공간의 차원]]의 (5)) $V^\perp = \operatorname{span}(a)$이다. 고정점과 평행이동 분해의 (1)에 의해 $Aa - a \in V^\perp$이므로 $Aa = ca$인 실수 $c$가 있고, $\lVert Aa \rVert = \lVert a \rVert$이므로 $c = 1$이거나 $c = -1$이다. $a \notin V$이므로 $c = -1$이다. $u = \lVert a \rVert^{-1}a$로 두면 $A$와 $[H_u]$는 $a$와 $\operatorname{span}(a)^\perp$에서 같으므로 $A = [H_u]$이다. $f$와 $\operatorname{Mir}_W$는 직교행렬 부분이 같고 둘 다 $p$를 고정하므로 벡터 부분도 $p - Ap$로 같다. $f = \operatorname{Mir}_W$이다.

**5의 증명.** $W = H(a, \beta)$이고 $g = (S, s)$라 하자. $y = Sx + s$이면 $\langle Sa, y \rangle = \langle a, x \rangle + \langle Sa, s \rangle$이므로 $g(W) = H(Sa, \beta + \langle Sa, s \rangle)$이고, $Sa \ne 0$이므로 이것은 초평면이다. $g \operatorname{Mir}_W g^{-1}$은 $g(W)$의 모든 점을 고정하고 항등함수가 아니므로 (4)에 의해 $\operatorname{Mir}_{g(W)}$이다.

**6의 증명.** 점 $p_0, p_1, \dots, p_n$이 한 초평면에 다 들지 않는다고 하자. $0 \le i \le n + 1$인 정수 $i$마다 다음을 보인다. 반사 $i$개 이하의 곱 $r_i$로서 $r_i f$가 $p_0, \dots, p_{i-1}$을 고정하는 것이 있다. $i = 0$이면 $r_0$은 항등함수이다. $i \le n$에서 $r_i$가 있다고 하고 $f_i = r_i f$, $q = f_i(p_i)$라 하자. $q = p_i$이면 $r_{i+1} = r_i$로 둔다. $q \ne p_i$이면 (2)의 초평면 $W = \{x : \lVert x - p_i \rVert = \lVert x - q \rVert\}$에 대하여 $r_{i+1} = \operatorname{Mir}_W r_i$로 둔다. 그러면 $r_{i+1}f = \operatorname{Mir}_W f_i$는 $p_i$를 $\operatorname{Mir}_W(q) = p_i$로 보낸다. $j < i$이면 $f_i$가 $p_j$를 고정하므로
$$
\begin{aligned}
\lVert p_j - q \rVert &= \lVert f_i(p_j) - f_i(p_i) \rVert \\
&= \lVert p_j - p_i \rVert
\end{aligned}
$$
이고, $p_j \in W$이므로 $\operatorname{Mir}_W f_i$도 $p_j$를 고정한다. 귀납법이 끝났다. $r_{n+1}f$는 $p_0, \dots, p_n$을 고정하므로 (3)에 의해 항등함수이고, $f = r_{n+1}^{-1}$이다. 반사의 역원은 자신이므로 $r_{n+1}^{-1}$은 같은 반사들을 거꾸로 늘어놓은 곱이다.

(i)은 $p_0 = 0$, $p_k = e_k$로 두면 (3)에 의해 나온다. (ii)는 $p_0 = p$, $p_k = p + e_k$로 둔다. 이 점들이 한 초평면 $H(a, \beta)$에 들면 $0, e_1, \dots, e_n$이 $H(a, \beta - \langle a, p \rangle)$에 들어 어긋난다. $f(p) = p$이므로 $r_1$은 항등함수이고, 그 뒤에 쓰는 반사는 $n$개 이하이다. $i \ge 1$에서 쓰는 초평면은 위에서 보았듯 $p_0 = p$를 포함한다.

**7의 증명.** $\operatorname{lin}$은 준동형이고 (1)에 의해 반사 하나에서 $\det \operatorname{lin}$의 값은 $-1$이므로, 곱의 행렬식에서 나온다.
:::

## 예시와 반례

:::example[공간의 비스듬한 평면에 대한 반사]
$\mathbb{R}^3$에서 $W$를 $x_1 + 2x_2 + 2x_3 = 9$인 점 전체라 합시다. $a = (1, 2, 2)$이고 $\lVert a \rVert^2 = 9$입니다. $\operatorname{Mir}_W(0) = \tfrac{18}{9}(1, 2, 2) = (2, 4, 4)$이고, 두 점의 중점 $(1, 2, 2)$는 $1 + 4 + 4 = 9$이므로 $W$ 위에 있습니다.
:::

:::example[좌표를 차례로 바꾸는 행렬과 거울 두 개]
$\mathbb{R}^3$에서 $(x_1, x_2, x_3)$을 $(x_3, x_1, x_2)$로 보내는 운동 $f$는 $0$을 고정하므로 거울 세 개 이하의 곱입니다. $x_1$과 $x_2$를 맞바꾸는 것은 평면 $x_1 = x_2$에 대한 반사이고, $x_2$와 $x_3$을 맞바꾸는 것은 평면 $x_2 = x_3$에 대한 반사입니다. 뒤의 것을 먼저 하면 $(x_1, x_3, x_2)$이고, 이어서 앞의 것을 하면 $(x_3, x_1, x_2)$입니다. 거울 두 개로 되었습니다.
:::

:::counterexample[거울 하나와 행렬식 −1]
행렬식이 $-1$이라고 해서 반사 하나인 것은 아닙니다. $\mathbb{R}^3$의 $-I$는 행렬식이 $-1$이지만 고정점이 $0$ 하나뿐이어서 평면에 대한 반사가 아닙니다. (6)의 (ii)와 (7)에 의해 거울 세 개의 곱이고, 실제로 세 좌표평면에 대한 반사의 곱입니다. 원점을 고정하는 운동에 거울 $n$개가 정말로 필요한 경우입니다.
:::

## 확인 질문

:::check[$n = 1$이면 반사는 무엇이고 (6)은 무엇을 말하는가?]
초평면은 한 점 $c$이고 반사는 $x$를 $2c - x$로 보냅니다. (6)은 $\mathbb{R}^1$의 강체 운동이 반사 두 개 이하의 곱이라는 말입니다. $c$에 대한 반사 뒤에 $d$에 대한 반사를 하면 $2d - (2c - x) = x + 2(d - c)$, 곧 평행이동입니다.
:::

:::check[평면에서 한 직선 위에 있지 않은 세 점을 고정하는 강체 운동은?]
항등함수뿐입니다. $\mathbb{R}^2$의 초평면은 직선이므로 (3)에 의해 그렇습니다. 서로 다른 두 점만 고정한다면 그 두 점을 지나는 직선을 모두 고정하고, (4)에 의해 그 직선에 대한 반사일 수도 있습니다.
:::
