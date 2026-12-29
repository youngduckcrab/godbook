---
title: 공간의 강체 운동의 분류
title_en: Classification of the Rigid Motions of Space
aliases: [나사 운동, 회전반사, 샬의 정리, 공간의 강체 운동의 일곱 종류, screw motion, rotoreflection, Chasles theorem, classification of space isometries]
kind: theorem
field: geometry
msc: ["51N20", "51M04", "15B10"]
level: undergrad
summary: "ℝ³ 의 강체 운동은 항등함수, 평행이동, 직선 둘레의 회전, 나사 운동, 평면에 대한 반사, 미끄럼 반사, 회전반사 가운데 정확히 하나이다. 나사 운동은 직선 둘레로 돌면서 그 직선을 따라 미는 것이고, 회전반사는 돌린 뒤 축에 수직인 평면에 비추는 것으로 고정점이 하나뿐이다. 어느 것인지는 직교행렬 부분의 행렬식과 대각합, 그리고 고정 방향 성분이 0 인지로 정해진다."
requires: [real-function-space, matrix, matrix-vector-product, determinant, determinant-of-product, trace, orthogonal-matrix, standard-inner-product, norm-in-inner-product-space, orthogonal-maps-examples, orthogonal-complement, periodicity-of-trigonometric-functions, half-space, cross-product, group, order-of-an-element, rotation-about-an-axis, euler-rotation-theorem, euclidean-group, fixed-point-decomposition-of-isometries, isometries-as-products-of-reflections]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "4.4.2 Isometries of Euclidean space, Proposition 4.4.5, p.130; 4.4.3 Discrete groups, Example 4.4.7, p.130"
    checked: original
    note: "Proposition 4.4.5 는 평행이동으로 켤레하여 벡터 부분을 A 가 고정하는 벡터로 바꾸는 명제이고 (3)이 나오는 근거와 같다. Example 4.4.7 은 축 둘레의 회전과 축 방향의 평행이동을 합성한 것을 rototranslation 이라 부른다. 이 항목의 나사 운동이다. ℝ³ 의 일곱 종류로 나누는 (2)의 표와 증명은 여기서 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{R}^3$에 [[standard-inner-product|표준내적]]을 준다. 짝 $(A, b)$, $\operatorname{E}(3)$, 평행이동은 [[euclidean-group|유클리드 군]], 고정 방향 성분은 [[fixed-point-decomposition-of-isometries|강체 운동의 고정점과 평행이동 분해]], $\operatorname{Rot}(u, \theta)$는 [[rotation-about-an-axis|축과 각으로 정한 회전]], 단위벡터 $u$에 대한 반사의 행렬 $[H_u]$는 [[orthogonal-maps-examples|직교사상의 예와 반례]]의 (1), $\operatorname{Mir}_W$는 [[isometries-as-products-of-reflections|초평면에 대한 반사와 강체 운동]]의 것이다. $\operatorname{tr}$은 [[trace|대각합]]이다. $\mathbb{R}^3$의 [[half-space|초평면]]을 **평면**이라 부르고, $p \in \mathbb{R}^3$과 단위벡터 $u$에 대하여
$$
p + \mathbb{R}u = \{p + tu : t \in \mathbb{R}\}
$$
를 $p$를 지나고 방향이 $u$인 **직선**이라 한다.

**네 종류의 이름.** $p \in \mathbb{R}^3$이고 $u \in \mathbb{R}^3$이 단위벡터라 하자.

- $\theta \notin 2\pi\mathbb{Z}$일 때 $x$에서의 값이 $p + \operatorname{Rot}(u, \theta)(x - p)$인 강체 운동을 직선 $p + \mathbb{R}u$ **둘레의 회전**이라 한다.
- $r$이 직선 $p + \mathbb{R}u$ 둘레의 회전이고 $t \ne 0$이 실수일 때 $(I, tu)\,r$을 **나사 운동**(screw motion)이라 하고 $p + \mathbb{R}u$를 그 **축**이라 한다.
- $W = H(a, \beta)$가 평면이고 $c \ne 0$이 $\langle a, c \rangle = 0$인 벡터일 때 $(I, c)\operatorname{Mir}_W$를 공간의 **미끄럼 반사**(glide reflection)라 한다.
- $\varphi \notin 2\pi\mathbb{Z}$일 때 $x$에서의 값이 $p + [H_u]\operatorname{Rot}(u, \varphi)(x - p)$인 강체 운동을 중심이 $p$인 **회전반사**(rotoreflection)라 한다.

다음이 성립한다. $f = (A, b) \in \operatorname{E}(3)$이고 $b_1$은 $f$의 고정 방향 성분이다.

1. (**행렬식이 −1 인 직교행렬**) $\det A = -1$이면
   $$
   \begin{aligned}
   A &= [H_u]\operatorname{Rot}(u, \varphi) \\
   &= \operatorname{Rot}(u, \varphi)[H_u]
   \end{aligned}
   $$
   인 단위벡터 $u$와 실수 $\varphi$가 있다. 거꾸로 이 꼴의 행렬은 행렬식이 $-1$인 직교행렬이고 두 행렬은 늘 교환된다. 또 다음이 성립한다.
   - (i) $\operatorname{tr} A = -1 + 2\cos\varphi$이다.
   - (ii) $\operatorname{tr} A = 1$인 것, $\varphi \in 2\pi\mathbb{Z}$인 것, $A = [H_u]$인 것은 서로 동치이다. 그렇지 않으면 $A$가 고정하는 벡터는 $0$뿐이다.
   - (iii) $\varphi - \pi \in 2\pi\mathbb{Z}$이면 $A = -I$이다. 곧 모든 단위벡터 $u$에서 $-I = [H_u]\operatorname{Rot}(u, \pi)$이다.
2. (**분류**) $f$는 다음 일곱 가운데 정확히 하나이다.

   | | 조건 | 고정점 전체 | 종류 |
   |---|---|---|---|
   | (i) | $A = I$, $b = 0$ | $\mathbb{R}^3$ | 항등함수 |
   | (ii) | $A = I$, $b \ne 0$ | $\emptyset$ | 평행이동 |
   | (iii) | $\det A = 1$, $A \ne I$, $b_1 = 0$ | 직선 | 직선 둘레의 회전 |
   | (iv) | $\det A = 1$, $A \ne I$, $b_1 \ne 0$ | $\emptyset$ | 나사 운동 |
   | (v) | $\det A = -1$, $\operatorname{tr} A = 1$, $b_1 = 0$ | 평면 | 평면에 대한 반사 |
   | (vi) | $\det A = -1$, $\operatorname{tr} A = 1$, $b_1 \ne 0$ | $\emptyset$ | 미끄럼 반사 |
   | (vii) | $\det A = -1$, $\operatorname{tr} A \ne 1$ | 한 점 | 회전반사 |

3. (**축**) $\det A = 1$이고 $A \ne I$라 하고 $A = \operatorname{Rot}(u, \theta)$로 쓰자. 그러면 $b_1 = \langle b, u \rangle u$이고, $r = (A, b - b_1)$은 어떤 직선 $\ell = p + \mathbb{R}u$ 둘레의 회전이며 $f = (I, b_1)\,r = r\,(I, b_1)$이다. $\ell$은 $r$의 고정점 전체이고 $f$로 하나로 정해진다. $f(\ell) = \ell$이다.
4. (**회전반사의 제곱**) $f$가 중심이 $p$이고 $A = [H_u]\operatorname{Rot}(u, \varphi)$인 회전반사이면, $f^2$은 $x$에서의 값이 $p + \operatorname{Rot}(u, 2\varphi)(x - p)$인 강체 운동이다. 곧 $f^2$은 $\varphi \in \pi\mathbb{Z}$이면 항등함수이고 아니면 직선 $p + \mathbb{R}u$ 둘레의 회전이다.
5. (**위수**) $b \ne 0$인 평행이동 $(I, b)$, 나사 운동, 미끄럼 반사의 위수는 무한하다. 평면에 대한 반사의 위수는 $2$이다. 직선 둘레의 회전과 회전반사는, 위수가 유한한 것이 정확히 $A$의 위수가 유한할 때이고 그때 두 위수는 같다.
:::

:::english
Give $\mathbb{R}^3$ the standard inner product. The pairs $(A, b)$, $\operatorname{E}(3)$ and translations are as in "Euclidean Group", the fixed-direction component as in "Fixed Points and the Translation Part of a Rigid Motion", $\operatorname{Rot}(u, \theta)$ as in "Rotations Given by Axis and Angle", the matrix $[H_u]$ of the reflection with respect to a unit vector $u$ as in (1) of "Examples and Counterexamples of Orthogonal Maps", and $\operatorname{Mir}_W$ as in "Reflections in Hyperplanes and Rigid Motions". $\operatorname{tr}$ is the trace. A hyperplane of $\mathbb{R}^3$ is called a **plane**, and for $p \in \mathbb{R}^3$ and a unit vector $u$ the set
$$
p + \mathbb{R}u = \{p + tu : t \in \mathbb{R}\}
$$
is called the **line** through $p$ with direction $u$.

**Four names.** Let $p \in \mathbb{R}^3$ and let $u \in \mathbb{R}^3$ be a unit vector.

- For $\theta \notin 2\pi\mathbb{Z}$, the rigid motion with value $p + \operatorname{Rot}(u, \theta)(x - p)$ at $x$ is called a **rotation about** the line $p + \mathbb{R}u$.
- If $r$ is a rotation about the line $p + \mathbb{R}u$ and $t \ne 0$ is a real number, then $(I, tu)\,r$ is called a **screw motion** with **axis** $p + \mathbb{R}u$.
- If $W = H(a, \beta)$ is a plane and $c \ne 0$ is a vector with $\langle a, c \rangle = 0$, then $(I, c)\operatorname{Mir}_W$ is called a **glide reflection** of space.
- For $\varphi \notin 2\pi\mathbb{Z}$, the rigid motion with value $p + [H_u]\operatorname{Rot}(u, \varphi)(x - p)$ at $x$ is called a **rotoreflection** with center $p$.

The following hold. Let $f = (A, b) \in \operatorname{E}(3)$ with fixed-direction component $b_1$.

1. (**Orthogonal matrices with determinant −1**) If $\det A = -1$, there are a unit vector $u$ and a real number $\varphi$ with
   $$
   \begin{aligned}
   A &= [H_u]\operatorname{Rot}(u, \varphi) \\
   &= \operatorname{Rot}(u, \varphi)[H_u].
   \end{aligned}
   $$
   Conversely, every matrix of this form is an orthogonal matrix with determinant $-1$, and the two matrices always commute. Moreover:
   - (i) $\operatorname{tr} A = -1 + 2\cos\varphi$.
   - (ii) The conditions $\operatorname{tr} A = 1$, $\varphi \in 2\pi\mathbb{Z}$ and $A = [H_u]$ are equivalent. If they fail, the only vector fixed by $A$ is $0$.
   - (iii) If $\varphi - \pi \in 2\pi\mathbb{Z}$, then $A = -I$. That is, $-I = [H_u]\operatorname{Rot}(u, \pi)$ for every unit vector $u$.
2. (**Classification**) $f$ is exactly one of the following seven.

   | | condition | all fixed points | kind |
   |---|---|---|---|
   | (i) | $A = I$, $b = 0$ | $\mathbb{R}^3$ | identity |
   | (ii) | $A = I$, $b \ne 0$ | $\emptyset$ | translation |
   | (iii) | $\det A = 1$, $A \ne I$, $b_1 = 0$ | a line | rotation about a line |
   | (iv) | $\det A = 1$, $A \ne I$, $b_1 \ne 0$ | $\emptyset$ | screw motion |
   | (v) | $\det A = -1$, $\operatorname{tr} A = 1$, $b_1 = 0$ | a plane | reflection in a plane |
   | (vi) | $\det A = -1$, $\operatorname{tr} A = 1$, $b_1 \ne 0$ | $\emptyset$ | glide reflection |
   | (vii) | $\det A = -1$, $\operatorname{tr} A \ne 1$ | one point | rotoreflection |

3. (**Axis**) Let $\det A = 1$, $A \ne I$ and write $A = \operatorname{Rot}(u, \theta)$. Then $b_1 = \langle b, u \rangle u$, the motion $r = (A, b - b_1)$ is a rotation about some line $\ell = p + \mathbb{R}u$, and $f = (I, b_1)\,r = r\,(I, b_1)$. The line $\ell$ is the set of all fixed points of $r$ and is determined by $f$. We have $f(\ell) = \ell$.
4. (**Squares of rotoreflections**) If $f$ is a rotoreflection with center $p$ and $A = [H_u]\operatorname{Rot}(u, \varphi)$, then $f^2$ is the rigid motion with value $p + \operatorname{Rot}(u, 2\varphi)(x - p)$ at $x$. That is, $f^2$ is the identity function if $\varphi \in \pi\mathbb{Z}$, and otherwise a rotation about the line $p + \mathbb{R}u$.
5. (**Order**) Translations $(I, b)$ with $b \ne 0$, screw motions and glide reflections have infinite order. A reflection in a plane has order $2$. A rotation about a line or a rotoreflection has finite order exactly when $A$ has finite order, and then the two orders are equal.
:::

## 직관

손에 든 상자를 다른 자리로 옮겼다고 합시다. 옮기는 도중에 어떻게 움직였는지는 잊고 처음과 끝만 봅니다. 이 정리는 그 결과를 언제나 나사 하나로 설명할 수 있다고 말합니다. 공간에 직선이 하나 있어서, 상자를 그 직선 둘레로 돌리면서 직선을 따라 밀면 끝자리에 놓입니다. 나아가는 양이 $0$이면 회전이고, 도는 양이 $0$이면 평행이동입니다.

이렇게 되는 까닭은 두 가지입니다. 먼저 공간의 회전행렬에는 언제나 축이 있습니다. 그 다음, 미는 벡터에서 축에 수직인 부분은 축을 옆으로 옮기면 사라집니다. 평면에서 돌리고 민 것이 다른 점을 중심으로 돌린 것과 같다는 사실과 같은 까닭입니다. 축 방향의 부분만 남아 나사의 나아감이 됩니다.

행렬식이 $-1$인 운동은 거울을 하나 더 거친 것입니다. 거울에 비추고 거울 면을 따라 미는 것이 미끄럼 반사이고, 돌리면서 비추는 것이 회전반사입니다. 회전반사에서는 축을 따라 미는 양이 보이지 않습니다. 거울이 축에 수직이어서, 축을 따라 민 것은 거울을 옮긴 것과 같아지기 때문입니다. 남는 방향이 하나도 없으므로 고정점은 정확히 하나입니다.

## 증명

:::idea
행렬식이 $1$이면 오일러의 회전축 정리가 $A$를 알려 주고, 행렬식이 $-1$이면 $-A$에 같은 정리를 쓴다. 벡터 부분은 고정점과 평행이동 분해로 다룬다.
:::

:::hint[(1)]
$\det(-A) = 1$이므로 $-A = \operatorname{Rot}(u, \theta)$이다. $-I$를 $[H_u]$와 $\operatorname{Rot}(u, \pi)$로 써 보라.
:::

:::hint[(2)]
종류마다 $V = \{x : Ax = x\}$가 무엇인지 적어라. 전체, 직선, 평면, $\{0\}$ 가운데 하나이다.
:::

:::proof
아래에서 "축과 각 (3)" 등은 [[rotation-about-an-axis|축과 각으로 정한 회전]], "고정점 (4)" 등은 [[fixed-point-decomposition-of-isometries|강체 운동의 고정점과 평행이동 분해]]의 번호이다.

**1의 증명.** *$-I$ 의 식.* $x \in \mathbb{R}^3$이라 하자. 축과 각 (2)와 $\cos\pi = -1$, $\sin\pi = 0$에서 $\operatorname{Rot}(u, \pi)x = -x + 2\langle u, x \rangle u$이다. 이 벡터와 $u$의 내적은 $\langle u, x \rangle$이므로
$$
\begin{aligned}
&[H_u]\operatorname{Rot}(u, \pi)x \\
&\quad = -x + 2\langle u, x \rangle u - 2\langle u, x \rangle u \\
&\quad = -x
\end{aligned}
$$
이다. 곧 $[H_u]\operatorname{Rot}(u, \pi) = -I$이고, $\operatorname{Rot}(u, \pi)^2 = \operatorname{Rot}(u, 2\pi) = I$이므로 $[H_u] = -\operatorname{Rot}(u, \pi)$이다(축과 각 (5)). 축이 같은 두 회전은 교환되므로 모든 $\varphi$에서
$$
\begin{aligned}
[H_u]\operatorname{Rot}(u, \varphi) &= -\operatorname{Rot}(u, \varphi + \pi) \\
&= \operatorname{Rot}(u, \varphi)[H_u]
\end{aligned}
$$
이다.

*꼴.* $\det A = -1$이면 $\det(-A) = (-1)^3\det A = 1$이고 $-A$는 직교행렬이므로, [[euler-rotation-theorem|오일러의 회전축 정리]]의 (2)에 의해 $-A = \operatorname{Rot}(u, \theta)$인 $u$와 $\theta$가 있다. $\varphi = \theta - \pi$로 두면 위의 식에 의해 $A = -\operatorname{Rot}(u, \varphi + \pi) = [H_u]\operatorname{Rot}(u, \varphi)$이다. 거꾸로 이 꼴의 행렬은 $-\operatorname{Rot}(u, \varphi + \pi)$이므로 직교행렬이고 행렬식은 $-1$이다(축과 각 (4)).

(i) $\operatorname{tr} A = -(1 + 2\cos(\varphi + \pi)) = -1 + 2\cos\varphi$이다(축과 각 (4)). (ii) $\operatorname{tr} A = 1$인 것은 $\cos\varphi = 1$과 같고 $\varphi \in 2\pi\mathbb{Z}$와 같다([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)). 이것은 $\operatorname{Rot}(u, \varphi) = I$와 같고(축과 각 (5)의 (iii)) $[H_u]$가 가역이므로 $A = [H_u]$와 같다. $\varphi \notin 2\pi\mathbb{Z}$이고 $Ax = x$라 하자. $x = tu + y$($t$는 실수, $\langle y, u \rangle = 0$)로 쓰면 $\operatorname{Rot}(u, \varphi)y$도 $u$와 수직이므로(축과 각 (2)와 [[cross-product|외적]]의 (3)) $Ax = -tu + \operatorname{Rot}(u, \varphi)y$이다. 따라서 $t = -t$이고 $\operatorname{Rot}(u, \varphi)y = y$이다. 앞의 것에서 $t = 0$이고, 회전축 정리의 (3)에 의해 $y$는 $u$의 실수배인데 $u$와 수직이므로 $y = 0$이다. (iii) $\varphi - \pi \in 2\pi\mathbb{Z}$이면 $\operatorname{Rot}(u, \varphi) = \operatorname{Rot}(u, \pi)$이므로 처음에 보인 식이다.

**3의 증명.** 회전축 정리의 (3)에 의해 $V = \{x : Ax = x\}$는 $u$의 실수배 전체이다. $b - \langle b, u \rangle u$는 $u$와 수직이므로 $b_1 = \langle b, u \rangle u$이다. 고정점 (2)에 의해 $r = (A, b - b_1)$에는 고정점 $p$가 있고 $f = (I, b_1)r = r(I, b_1)$이다. $b - b_1 = p - Ap$이므로 $r(x) = p + A(x - p)$이고, $r$은 $\ell = p + \mathbb{R}u$ 둘레의 회전이다. 고정점 (4)에 의해 $\ell$은 $r$의 고정점 전체이고, $r$은 $f$로 정해지므로 $\ell$도 그렇다. $x \in \ell$이면 $f(x) = x + b_1 \in \ell$이고, 이 식으로 $f$는 $\ell$을 $\ell$ 위로 보낸다.

**2의 증명.** 표의 일곱 조건은 모든 $(A, b)$를 빠짐없이, 겹치지 않게 나눈다($A = I$이면 $b_1 = b$이다). (i), (ii)는 분명하다. (iii)과 (iv)는 (3)이다. $b_1 = 0$이면 $f = r$이고 고정점 전체는 $\ell$이다. $b_1 \ne 0$이면 $f = (I, b_1)r$은 나사 운동이고 고정점 (4)에 의해 고정점이 없다.

(v), (vi) (1)의 (ii)에 의해 $A = [H_u]$이고, [[orthogonal-maps-examples|직교사상의 예와 반례]]의 (1)의 (iv)에 의해 $V = \operatorname{span}(u)^\perp$이다. $g = (A, b - b_1)$에는 고정점 $p$가 있고 고정점 전체는 $W = \{p + v : \langle u, v \rangle = 0\}$, 곧 평면 $H(u, \langle u, p \rangle)$이다. $g$는 $W$의 모든 점을 고정하고 항등함수가 아니므로 $g = \operatorname{Mir}_W$이다([[isometries-as-products-of-reflections|초평면에 대한 반사와 강체 운동]]의 (4)). $b_1 = 0$이면 $f = \operatorname{Mir}_W$이다. $b_1 \ne 0$이면 $\langle u, b_1 \rangle = 0$이므로 $f = (I, b_1)\operatorname{Mir}_W$는 미끄럼 반사이고 고정점이 없다.

(vii) $A = [H_u]\operatorname{Rot}(u, \varphi)$, $\varphi \notin 2\pi\mathbb{Z}$이고 $V = \{0\}$이므로 고정점 (4)에 의해 고정점은 $p$ 하나이다. $b = p - Ap$이므로 $f(x) = p + A(x - p)$는 중심이 $p$인 회전반사이다.

이제 종류의 이름끼리 겹치지 않음을 본다. 조건 (iii), (v), (vii)에서는 종류의 정의에 맞는 것이 나왔다. 거꾸로 직선 둘레의 회전은 행렬식이 $1$이고 $A \ne I$이며 고정점이 있으므로 (iii)에만 든다. 나사 운동 $(I, tu)r$에서 $A = \operatorname{Rot}(u, \theta) \ne I$이고, $r$의 벡터 부분 $p - Ap$는 $V^\perp$의 원소이고 $tu \in V$이므로(고정점 (1)) $b_1 = tu \ne 0$이다. 따라서 (iv)에만 든다. 평면에 대한 반사는 고정점이 있고 $\operatorname{tr} [H_u] = 1$이므로 (v)에만 든다. 미끄럼 반사 $(I, c)\operatorname{Mir}_W$에서 $W = H(a, \beta)$이면 $V = \operatorname{span}(a)^\perp$이고 $\operatorname{Mir}_W$의 벡터 부분은 $a$의 실수배이므로 $b_1 = c \ne 0$이고 (vi)에만 든다. 회전반사는 (1)의 (ii)에 의해 (vii)에만 든다.

**4의 증명.** $f(x) = p + A(x - p)$이므로 $f^2(x) = p + A^2(x - p)$이다. (1)에 의해 두 행렬이 교환되고 $[H_u]^2 = I$이므로 $A^2 = \operatorname{Rot}(u, \varphi)^2 = \operatorname{Rot}(u, 2\varphi)$이다. 이것이 $I$인 것은 정확히 $2\varphi \in 2\pi\mathbb{Z}$일 때이다.

**5의 증명.** 고정점 (6)에 의해 위수가 유한한 것은 정확히 $A$의 위수가 유한하고 $b_1 = 0$일 때이고, 그때 두 위수는 같다. (ii), (iv), (vi)에서는 $b_1 \ne 0$이고, (iii)과 (vii)에서는 고정점이 있으므로 $b_1 = 0$이다. 평면에 대한 반사는 초평면에 대한 반사와 강체 운동의 (1)이다.
:::

## 예시와 반례

:::example[계단을 도는 나사]
$f(x) = (-x_2, x_1, x_3 + 1)$은 셋째 축 둘레로 90도 돌면서 $1$만큼 올라가는 나사 운동입니다. $A = \operatorname{Rot}(e_3, \pi/2)$이고 $b = (0, 0, 1)$이므로 $b_1 = b$입니다. $b$를 $(2, 0, 1)$로 바꾸어도 여전히 나사 운동이고 $b_1$도 그대로이며, 축만 $(1, 1, 0)$을 지나는 직선으로 옮겨집니다. $(1, 1, 0)$은 $(-1, 1, 0) + (2, 0, 0) = (1, 1, 0)$으로 가기 때문입니다.
:::

:::example[점대칭]
$x$를 $2p - x$로 보내는 운동은 직교행렬 부분이 $-I$이므로 중심이 $p$인 회전반사입니다. (1)의 (iii)에 의해 단위벡터 $u$를 아무렇게나 잡아도 됩니다. 다른 회전반사에서는 $u$가 부호를 빼고 하나로 정해지지만 점대칭에서는 그렇지 않습니다.
:::

:::counterexample[평면에서 익숙한 점대칭과 공간의 점대칭]
평면에서 $-I$는 180도 회전이고 행렬식이 $1$입니다. 공간에서는 $-I$의 행렬식이 $-1$이고 회전이 아닙니다. 오른손 장갑을 점대칭으로 옮기면 왼손 장갑이 됩니다.
:::

## 확인 질문

:::check[평면의 회전 뒤에 평행이동을 하면 다시 회전인데, 공간에서도 그러한가?]
언제나 그렇지는 않습니다. 회전 $(A, b)$에서 $A = \operatorname{Rot}(u, \theta) \ne I$일 때 $c$만큼 밀면 고정 방향 성분이 $\langle c, u \rangle u$만큼 바뀝니다. $c$가 축과 수직이면 다시 회전이고, 아니면 나사 운동입니다.
:::

:::check[공간에서 고정점이 정확히 하나인 강체 운동은 무엇인가?]
(2)의 표에서 회전반사뿐입니다. 행렬식이 $1$인 것은 고정점이 있으면 적어도 직선 하나를 고정합니다.
:::
