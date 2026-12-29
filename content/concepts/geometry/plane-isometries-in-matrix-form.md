---
title: 행렬로 적은 평면의 강체 운동
title_en: Plane Rigid Motions in Matrix Form
aliases: [평면의 회전행렬과 반사행렬, 평면의 강체 운동의 다섯 종류, 행렬로 적은 미끄럼 반사, plane isometries in matrix form, rotation and reflection matrices]
kind: theorem
field: geometry
msc: ["51N20", "51M04"]
level: undergrad
summary: "평면을 복소수로 보고 분류한 등거리사상을 직교행렬과 벡터의 짝 (A, b)로 옮긴다. 회전행렬 Rt(θ)와 반사행렬 Rf(φ)의 곱셈표를 적고, (A, b)가 항등함수, 평행이동, 회전, 반사, 미끄럼 반사 가운데 어느 것인지를 A 와 b 로 판정한다. A 의 행렬식이 −1 이면 (A, b)의 제곱은 언제나 평행이동이고, (A, b)의 위수가 2 인 것은 정확히 Ab = −b 일 때이다."
requires: [real-function-space, matrix, matrix-vector-product, matrix-product, determinant, invertible-matrix, orthogonal-matrix, standard-inner-product, orthogonal-complement, cosine-and-sine, periodicity-of-trigonometric-functions, addition-law-of-complex-exponential, complex-field, complex-conjugate, function-composition, inverse-function, group, order-of-an-element, groups-of-small-order, group-isomorphism, rotation-group, half-space, plane-and-complex-plane, rigid-motion-of-rn, isometries-of-the-plane, reflection-in-a-line, rotations-and-translations-of-the-plane, classification-of-plane-isometries, plane-geometry-and-other-courses, euclidean-group, fixed-point-decomposition-of-isometries, isometries-as-products-of-reflections]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.1 Matrix Groups, Example 12.10, p.147; 12.2 Symmetry, Lemma 12.13, p.148–149, Theorem 12.14, p.149, Theorem 12.15 의 증명, p.149–150"
    checked: original
    note: "출처는 O(2)의 원소를 회전행렬과 행렬식이 −1 인 행렬로 나누어 뒤의 것이 직선에 대한 반사임을 적고, 평면의 등거리변환이 E(2)의 원소임을 증명한다. 미끄럼 반사는 반사와 평행이동의 합성으로 설명한다. Theorem 12.15 의 증명은 두 꼴의 행렬을 Rθ 와 Tφ 로 적고 Tφ² = I 와, 반사로 켤레한 회전이 역회전이라는 (2)의 관계를 쓴다. (4)의 표와 (5), (6)의 진술과 증명은 여기서 적은 것이다."
  - ref: banica-invitation-to-finite-groups
    loc: "7 Low dimensions, 7a. Rotation groups, Theorem 7.6, p.158; 2 Finite groups, 2c. Dihedral groups, Theorem 2.19, p.50"
    checked: original
    note: "Theorem 7.6 은 SO₂ 의 원소를 각이 t 인 회전 Rt 로, O₂ 의 나머지 원소를 첫째 축을 t/2 만큼 돌린 직선에 대한 대칭 St 로 적는다. 두 행렬은 이 항목의 회전행렬, 반사행렬과 같고, 거울의 각과 반사행렬을 묻는 확인 질문의 답도 그 설명에 있다. Theorem 2.19 는 정N각형의 회전과 대칭의 곱을 첨자의 합과 차로 적는데, (2)의 곱셈표와 같은 규칙이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{R}^2$에 [[standard-inner-product|표준내적]]을 준다. 짝 $(A, b)$, $\operatorname{E}(2)$, 평행이동은 [[euclidean-group|유클리드 군]]의 것, $\operatorname{O}(2)$와 $\operatorname{SO}(2)$는 [[rotation-group|직교군과 회전군]]의 것이고, 고정 방향 성분은 [[fixed-point-decomposition-of-isometries|강체 운동의 고정점과 평행이동 분해]]의 것이다. $\mathbb{R}^2$의 [[half-space|초평면]]을 이 강의에서는 **직선**이라고도 부르고, 직선 $W$에 대한 반사 $\operatorname{Mir}_W$는 [[isometries-as-products-of-reflections|초평면에 대한 반사와 강체 운동]]의 것이다. $\varpi : \mathbb{R}^2 \to \mathbb{C}$, $\varpi(x) = x_1 + x_2 i$는 [[plane-and-complex-plane|ℝ² 를 ℂ 로 옮기는 사상]]이다. 평면 $\mathbb{C}$의 등거리사상과 도는 방향은 [[isometries-of-the-plane|평면의 등거리사상]], $\operatorname{trs}_v$와 $\operatorname{turn}_{P,\theta}$는 [[rotations-and-translations-of-the-plane|회전과 평행이동]], $\operatorname{Ref}_\ell$은 [[reflection-in-a-line|직선에 대한 반사]], 미끄럼 반사는 [[classification-of-plane-isometries|평면의 등거리사상의 분류]]의 것이다.

**회전행렬과 반사행렬.** 실수 $\theta$, $\varphi$에 대하여
$$
\begin{aligned}
\operatorname{Rt}(\theta) &= \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}, \\
\operatorname{Rf}(\varphi) &= \begin{pmatrix} \cos\varphi & \sin\varphi \\ \sin\varphi & -\cos\varphi \end{pmatrix}
\end{aligned}
$$
로 둔다. $\operatorname{Rt}(\theta)$는 각이 $\theta$인 회전행렬이고, $\operatorname{Rf}(\varphi)$를 **반사행렬**이라 한다.

다음이 성립한다. $\theta$, $\varphi$, $\alpha$, $\psi$는 실수이다.

1. (**직교행렬**) $\operatorname{SO}(2) = \{\operatorname{Rt}(\theta) : \theta \in \mathbb{R}\}$이고 $\operatorname{O}(2)$의 원소 가운데 행렬식이 $-1$인 것 전체는 $\{\operatorname{Rf}(\varphi) : \varphi \in \mathbb{R}\}$이다. $\operatorname{Rt}(\theta) = \operatorname{Rt}(\alpha)$인 것은 정확히 $\theta - \alpha \in 2\pi\mathbb{Z}$일 때이고, $\operatorname{Rf}(\varphi) = \operatorname{Rf}(\psi)$인 것은 정확히 $\varphi - \psi \in 2\pi\mathbb{Z}$일 때이다.
2. (**곱셈표**)
   $$
   \begin{aligned}
   \operatorname{Rt}(\theta)\operatorname{Rt}(\alpha) &= \operatorname{Rt}(\theta + \alpha), \\
   \operatorname{Rt}(\theta)\operatorname{Rf}(\varphi) &= \operatorname{Rf}(\varphi + \theta), \\
   \operatorname{Rf}(\varphi)\operatorname{Rt}(\theta) &= \operatorname{Rf}(\varphi - \theta), \\
   \operatorname{Rf}(\varphi)\operatorname{Rf}(\psi) &= \operatorname{Rt}(\varphi - \psi)
   \end{aligned}
   $$
   이다. 따라서 $\operatorname{Rt}(\theta)\operatorname{Rf}(\varphi)\operatorname{Rt}(\theta)^{-1} = \operatorname{Rf}(\varphi + 2\theta)$이고 $\operatorname{Rf}(\varphi)\operatorname{Rt}(\theta)\operatorname{Rf}(\varphi)^{-1} = \operatorname{Rt}(-\theta)$이다.
3. (**고정되는 벡터**) $\theta \notin 2\pi\mathbb{Z}$이면 $\operatorname{Rt}(\theta)$가 고정하는 벡터는 $0$뿐이다. $u = (\cos\tfrac{\varphi}{2}, \sin\tfrac{\varphi}{2})$, $w = (-\sin\tfrac{\varphi}{2}, \cos\tfrac{\varphi}{2})$이면 $u, w$는 정규직교 기저이고 $\operatorname{Rf}(\varphi)u = u$, $\operatorname{Rf}(\varphi)w = -w$이다. $\operatorname{Rf}(\varphi)$가 고정하는 벡터 전체는 $\{tu : t \in \mathbb{R}\}$이다.
4. (**다섯 종류**) $f$에서의 값이 $\varpi \circ f \circ \varpi^{-1}$인 함수는 $\operatorname{E}(2)$에서, 합성을 곱으로 하는 평면 $\mathbb{C}$의 등거리사상 전체의 군으로의 [[group-isomorphism|동형사상]]이다. $f = (A, b)$이고 $b_1$이 그 고정 방향 성분이라 하자. $f$는 다음 다섯 가운데 정확히 하나이고, 오른쪽 칸은 $\varpi \circ f \circ \varpi^{-1}$의 종류이다.

   | | 조건 | 고정점 전체 | 종류 |
   |---|---|---|---|
   | (i) | $A = I$, $b = 0$ | $\mathbb{R}^2$ | 항등함수 |
   | (ii) | $A = I$, $b \ne 0$ | $\emptyset$ | 평행이동 |
   | (iii) | $\det A = 1$, $A \ne I$ | 한 점 | 회전 |
   | (iv) | $\det A = -1$, $b_1 = 0$ | 직선 | 반사 |
   | (v) | $\det A = -1$, $b_1 \ne 0$ | $\emptyset$ | 미끄럼 반사 |

   더 자세히, (ii)는 $\operatorname{trs}_{\varpi(b)}$이다. (iii)에서 $A = \operatorname{Rt}(\theta)$이고 $p = (I - A)^{-1}b$이면 $\operatorname{turn}_{\varpi(p),\theta}$이고, $p$가 고정점이다. (iv)에서 $f$의 고정점 전체를 $W$라 하면 $W$는 직선이고 $f = \operatorname{Mir}_W$이다. (v)에서 $(A, b - b_1) = \operatorname{Mir}_W$인 직선 $W$가 있고 $f = (I, b_1)\operatorname{Mir}_W = \operatorname{Mir}_W(I, b_1)$이다. 이 $W$를 미끄럼 반사 $f$의 **축**, $b_1$을 **미끄럼 벡터**라 한다. $\varpi(W)$는 미끄럼 반사 $\varpi \circ f \circ \varpi^{-1}$의 축이다.
5. (**행렬식이 −1 인 것의 제곱**) $\det A = -1$이고 $f = (A, b)$이면 $f$의 고정 방향 성분은
   $$
   b_1 = \tfrac{1}{2}(b + Ab)
   $$
   이고
   $$
   f^2 = (I,\ b + Ab) = (I,\ 2b_1)
   $$
   이다.
6. (**위수가 2 인 것**) $\det A = -1$이고 $f = (A, b)$이면 다음은 서로 동치이다.
   - (i) $f$의 위수는 $2$이다.
   - (ii) $Ab = -b$이다.
   - (iii) $b_1 = 0$이다.
   - (iv) $f$는 어떤 직선에 대한 반사이다.

   $\det A = 1$이면 $f = (A, b)$의 위수가 $2$인 것은 정확히 $A = -I$일 때이다. $\operatorname{E}(2)$에서 위수가 $2$인 원소는 이 두 종류뿐이다.
:::

:::english
Give $\mathbb{R}^2$ the standard inner product. The pairs $(A, b)$, $\operatorname{E}(2)$ and translations are as in "Euclidean Group", $\operatorname{O}(2)$ and $\operatorname{SO}(2)$ as in "Orthogonal and Rotation Groups", and the fixed-direction component as in "Fixed Points and the Translation Part of a Rigid Motion". In this course a hyperplane of $\mathbb{R}^2$ is also called a **line**, and the reflection $\operatorname{Mir}_W$ in a line $W$ is as in "Reflections in Hyperplanes and Rigid Motions". $\varpi : \mathbb{R}^2 \to \mathbb{C}$, $\varpi(x) = x_1 + x_2 i$, is the map carrying ℝ² to ℂ. Isometries of the plane $\mathbb{C}$ and their being direct or indirect are as in "Isometries of the Plane", $\operatorname{trs}_v$ and $\operatorname{turn}_{P,\theta}$ as in "Rotations and Translations of the Plane", $\operatorname{Ref}_\ell$ as in "Reflection in a Line", and glide reflections as in "Classification of the Isometries of the Plane".

**Rotation and reflection matrices.** For real numbers $\theta$, $\varphi$ put
$$
\begin{aligned}
\operatorname{Rt}(\theta) &= \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}, \\
\operatorname{Rf}(\varphi) &= \begin{pmatrix} \cos\varphi & \sin\varphi \\ \sin\varphi & -\cos\varphi \end{pmatrix}.
\end{aligned}
$$
$\operatorname{Rt}(\theta)$ is the rotation matrix of angle $\theta$, and $\operatorname{Rf}(\varphi)$ is called a **reflection matrix**.

The following hold for real numbers $\theta$, $\varphi$, $\alpha$, $\psi$.

1. (**Orthogonal matrices**) $\operatorname{SO}(2) = \{\operatorname{Rt}(\theta) : \theta \in \mathbb{R}\}$, and the elements of $\operatorname{O}(2)$ with determinant $-1$ are exactly the $\operatorname{Rf}(\varphi)$, $\varphi \in \mathbb{R}$. We have $\operatorname{Rt}(\theta) = \operatorname{Rt}(\alpha)$ exactly when $\theta - \alpha \in 2\pi\mathbb{Z}$, and $\operatorname{Rf}(\varphi) = \operatorname{Rf}(\psi)$ exactly when $\varphi - \psi \in 2\pi\mathbb{Z}$.
2. (**Multiplication table**)
   $$
   \begin{aligned}
   \operatorname{Rt}(\theta)\operatorname{Rt}(\alpha) &= \operatorname{Rt}(\theta + \alpha), \\
   \operatorname{Rt}(\theta)\operatorname{Rf}(\varphi) &= \operatorname{Rf}(\varphi + \theta), \\
   \operatorname{Rf}(\varphi)\operatorname{Rt}(\theta) &= \operatorname{Rf}(\varphi - \theta), \\
   \operatorname{Rf}(\varphi)\operatorname{Rf}(\psi) &= \operatorname{Rt}(\varphi - \psi).
   \end{aligned}
   $$
   Hence $\operatorname{Rt}(\theta)\operatorname{Rf}(\varphi)\operatorname{Rt}(\theta)^{-1} = \operatorname{Rf}(\varphi + 2\theta)$ and $\operatorname{Rf}(\varphi)\operatorname{Rt}(\theta)\operatorname{Rf}(\varphi)^{-1} = \operatorname{Rt}(-\theta)$.
3. (**Fixed vectors**) If $\theta \notin 2\pi\mathbb{Z}$, the only vector fixed by $\operatorname{Rt}(\theta)$ is $0$. If $u = (\cos\tfrac{\varphi}{2}, \sin\tfrac{\varphi}{2})$ and $w = (-\sin\tfrac{\varphi}{2}, \cos\tfrac{\varphi}{2})$, then $u, w$ is an orthonormal basis with $\operatorname{Rf}(\varphi)u = u$ and $\operatorname{Rf}(\varphi)w = -w$. The set of all vectors fixed by $\operatorname{Rf}(\varphi)$ is $\{tu : t \in \mathbb{R}\}$.
4. (**Five kinds**) The function with value $\varpi \circ f \circ \varpi^{-1}$ at $f$ is an isomorphism from $\operatorname{E}(2)$ onto the group of all isometries of the plane $\mathbb{C}$ under composition. Let $f = (A, b)$ with fixed-direction component $b_1$. Then $f$ is exactly one of the following five; the last column gives the kind of $\varpi \circ f \circ \varpi^{-1}$.

   | | condition | all fixed points | kind |
   |---|---|---|---|
   | (i) | $A = I$, $b = 0$ | $\mathbb{R}^2$ | identity |
   | (ii) | $A = I$, $b \ne 0$ | $\emptyset$ | translation |
   | (iii) | $\det A = 1$, $A \ne I$ | one point | rotation |
   | (iv) | $\det A = -1$, $b_1 = 0$ | a line | reflection |
   | (v) | $\det A = -1$, $b_1 \ne 0$ | $\emptyset$ | glide reflection |

   In more detail, (ii) is $\operatorname{trs}_{\varpi(b)}$. In (iii), if $A = \operatorname{Rt}(\theta)$ and $p = (I - A)^{-1}b$, it is $\operatorname{turn}_{\varpi(p),\theta}$, and $p$ is the fixed point. In (iv), let $W$ be the set of all fixed points of $f$; then $W$ is a line and $f = \operatorname{Mir}_W$. In (v) there is a line $W$ with $(A, b - b_1) = \operatorname{Mir}_W$, and $f = (I, b_1)\operatorname{Mir}_W = \operatorname{Mir}_W(I, b_1)$. This $W$ is called the **axis** and $b_1$ the **glide vector** of the glide reflection $f$. The line $\varpi(W)$ is the axis of the glide reflection $\varpi \circ f \circ \varpi^{-1}$.
5. (**Squares in determinant −1**) If $\det A = -1$ and $f = (A, b)$, then the fixed-direction component of $f$ is
   $$
   b_1 = \tfrac{1}{2}(b + Ab)
   $$
   and
   $$
   f^2 = (I,\ b + Ab) = (I,\ 2b_1).
   $$
6. (**Elements of order 2**) If $\det A = -1$ and $f = (A, b)$, the following are equivalent.
   - (i) $f$ has order $2$.
   - (ii) $Ab = -b$.
   - (iii) $b_1 = 0$.
   - (iv) $f$ is the reflection in some line.

   If $\det A = 1$, then $f = (A, b)$ has order $2$ exactly when $A = -I$. These two kinds are the only elements of order $2$ in $\operatorname{E}(2)$.
:::

## 직관

유클리드 평면기하 강의는 평면을 복소수로 보고 등거리사상을 다섯 종류로 나누었습니다. 이 강의는 공간도 함께 다루므로 복소수 대신 행렬과 벡터를 씁니다. 이 항목은 두 말을 이어 주는 사전입니다. 복소수의 $u$를 곱하는 일이 $\operatorname{Rt}(\theta)$이고, 켤레를 취한 뒤 $u$를 곱하는 일이 $\operatorname{Rf}(\varphi)$입니다. $\operatorname{Rf}(\varphi)$의 거울은 각이 $\varphi$인 직선이 아니라 그 절반인 $\varphi/2$인 직선이라는 것만 조심하면 됩니다. $e_1$을 거울에 비추어 각이 $\varphi$인 자리로 보내려면 거울이 그 한가운데에 있어야 하기 때문입니다.

(5)와 (6)은 뒤집는 운동을 다룰 때의 도구입니다. 뒤집기를 두 번 하면 뒤집힌 것은 되돌아오고, 거울을 따라 나아간 만큼만 두 번 쌓여 남습니다. 그래서 제곱을 보면 나아간 양을 알 수 있고, 제곱이 항등함수이면 나아가지 않은 것, 곧 진짜 반사입니다. 거울이 어디에 있는지 찾지 않고 $Ab = -b$라는 식 하나로 반사와 미끄럼 반사를 가릴 수 있습니다.

## 증명

:::idea
$\varpi$로 옮기면 $\operatorname{Rt}(\theta)$는 $\exp(i\theta)$를 곱하는 것, $\operatorname{Rf}(\varphi)$는 켤레를 취한 뒤 $\exp(i\varphi)$를 곱하는 것이다. 곱셈표는 복소수의 계산이고, 다섯 종류는 이미 있는 분류를 옮긴 것이다.
:::

:::hint[(2)]
$\overline{\exp(i\theta)} = \exp(-i\theta)$를 써서 $\exp(i\varphi)\,\overline{\exp(i\theta)Z}$를 계산하라.
:::

:::hint[(5)]
$\det A = -1$이면 $A^2 = I$이다. $A(b + Ab)$와 $A(b - Ab)$는 무엇인가?
:::

:::proof
**1의 증명.** $\operatorname{SO}(2)$에 관한 말은 [[rotation-group|직교군과 회전군]]의 (4)의 (i)이다. $a^2 + c^2 = 1$인 실수 $a$, $c$마다 $a = \cos\varphi$, $c = \sin\varphi$인 $\varphi$가 있으므로([[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (7)) 행렬식이 $-1$인 것에 관한 말은 같은 항목의 (4)의 (ii)이다. 같은 행렬인 것은 정확히 코사인과 사인이 각각 같을 때이고, 이것은 정확히 각의 차가 $2\pi\mathbb{Z}$의 원소일 때이다([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)의 (3′)).

**2의 증명.** $x \in \mathbb{R}^2$이고 $Z = \varpi(x)$라 하자. 행렬과 벡터의 곱을 좌표로 적으면
$$
\begin{aligned}
\varpi(\operatorname{Rt}(\theta)x) &= \exp(i\theta)Z, \\
\varpi(\operatorname{Rf}(\varphi)x) &= \exp(i\varphi)\overline{Z}
\end{aligned}
$$
이다. 둘째 식에서는 $\operatorname{Rf}(\varphi)x = (x_1\cos\varphi + x_2\sin\varphi,\ x_1\sin\varphi - x_2\cos\varphi)$이고, 이것은 $(\cos\varphi + i\sin\varphi)(x_1 - x_2 i)$의 실수부와 허수부이다. $\exp(i\theta)\exp(i\alpha) = \exp(i(\theta + \alpha))$이고 $\overline{\exp(i\theta)} = \exp(-i\theta)$이므로([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1), (5))
$$
\begin{aligned}
&\exp(i\theta)\exp(i\varphi)\overline{Z} \\
&\quad = \exp(i(\varphi + \theta))\overline{Z}, \\
&\exp(i\varphi)\overline{\exp(i\theta)Z} \\
&\quad = \exp(i(\varphi - \theta))\overline{Z}, \\
&\exp(i\varphi)\overline{\exp(i\psi)\overline{Z}} \\
&\quad = \exp(i(\varphi - \psi))Z
\end{aligned}
$$
이다. $\varpi$는 전단사이고 행렬은 모든 벡터에서의 값으로 정해지므로 곱셈표가 나온다. $\operatorname{Rt}(\theta)^{-1} = \operatorname{Rt}(-\theta)$, $\operatorname{Rf}(\varphi)^{-1} = \operatorname{Rf}(\varphi)$이므로 나머지 두 식은 $\operatorname{Rf}(\varphi + \theta)\operatorname{Rt}(-\theta) = \operatorname{Rf}(\varphi + 2\theta)$와 $\operatorname{Rf}(\varphi - \theta)\operatorname{Rf}(\varphi) = \operatorname{Rt}(-\theta)$이다.

**3의 증명.** $\operatorname{Rt}(\theta)x = x$이면 $(\exp(i\theta) - 1)Z = 0$이고, $\theta \notin 2\pi\mathbb{Z}$이면 $\exp(i\theta) \ne 1$이므로 $Z = 0$이다. $\varpi(u) = \exp(i\varphi/2)$이고 $\varpi(w) = i\exp(i\varphi/2)$이다(ℝ² 와 ℂ, 직각 회전의 (7)과 (5)의 (ii)). $u, w$는 정규직교 기저이고(같은 항목의 (6)의 (i))
$$
\begin{aligned}
\exp(i\varphi)\overline{\exp(i\varphi/2)} &= \exp(i\varphi/2), \\
\exp(i\varphi)\overline{i\exp(i\varphi/2)} &= -i\exp(i\varphi/2)
\end{aligned}
$$
이므로 $\operatorname{Rf}(\varphi)u = u$, $\operatorname{Rf}(\varphi)w = -w$이다. $x = tu + sw$이면 $\operatorname{Rf}(\varphi)x = tu - sw$이므로 $x$가 고정되는 것은 정확히 $s = 0$일 때이다.

**4의 증명.** 평면의 등거리사상 전체는 합성과 역함수에 닫혀 있으므로([[isometries-of-the-plane|평면의 등거리사상]]의 (2)) 합성으로 군이다. 함수 $F : \mathbb{C} \to \mathbb{C}$가 등거리사상인 것은 정확히 $\varpi^{-1} \circ F \circ \varpi$가 강체 운동일 때이므로([[plane-geometry-and-other-courses|평면기하의 말과 다른 강의의 말]]의 (5)) $f$에서의 값이 $\varpi \circ f \circ \varpi^{-1}$인 함수는 전단사이고, 가운데의 $\varpi^{-1} \circ \varpi$가 지워지므로 준동형이다.

$F = \varpi \circ f \circ \varpi^{-1}$이라 하자. (2)의 증명의 두 식과 $\varpi$의 덧셈에 관한 성질에 의해, $A = \operatorname{Rt}(\theta)$이면 $F(Z) = \exp(i\theta)Z + \varpi(b)$이고 $A = \operatorname{Rf}(\varphi)$이면 $F(Z) = \exp(i\varphi)\overline{Z} + \varpi(b)$이다. (i)과 (ii)는 분명하고, 이때 고정점은 각각 모든 점과 없음이다. 다섯 조건은 (1)에 의해 모든 $(A, b)$를 빠짐없이, 겹치지 않게 나눈다.

(iii) $A = \operatorname{Rt}(\theta)$, $\theta \notin 2\pi\mathbb{Z}$이면 (3)에 의해 $A$가 고정하는 벡터는 $0$뿐이므로 [[fixed-point-decomposition-of-isometries|강체 운동의 고정점과 평행이동 분해]]의 (4)에 의해 고정점은 $p = (I - A)^{-1}b$ 하나이다. $b = p - Ap$이므로 $F(Z) = \varpi(p) + \exp(i\theta)(Z - \varpi(p))$이고, 이것은 $\operatorname{turn}_{\varpi(p),\theta}$이다.

(iv), (v) $A = \operatorname{Rf}(\varphi)$이고 $u$, $w$가 (3)의 벡터라 하자. $b_2 = b - b_1$로 두면 같은 항목의 (2)와 (4)에 의해 $g = (A, b_2)$의 고정점 전체는 어떤 $q$에 대한 $W = \{q + tu : t \in \mathbb{R}\}$이다. $u, w$가 정규직교 기저이므로 $W = \{x : \langle w, x \rangle = \langle w, q \rangle\}$이고 이것은 직선이다. $g$는 $W$의 모든 점을 고정하고 항등함수가 아니므로 $g = \operatorname{Mir}_W$이다([[isometries-as-products-of-reflections|초평면에 대한 반사와 강체 운동]]의 (4)). 따라서 같은 항목의 (2)에 의해 $f = (I, b_1)\operatorname{Mir}_W = \operatorname{Mir}_W(I, b_1)$이다. $b_1 = 0$이면 $f = \operatorname{Mir}_W$이고, $b_1 \ne 0$이면 $f$에는 고정점이 없다(고정점과 평행이동 분해의 (4)). $F$는 도는 방향을 뒤집으므로 [[classification-of-plane-isometries|평면의 등거리사상의 분류]]의 (2)에 의해 반사이거나 미끄럼 반사이고, 고정점이 있는 것은 반사, 없는 것은 미끄럼 반사이다.

*축.* $\varpi(W)$는 $\varpi(q)$를 지나고 $\varpi(u)$를 방향으로 갖는 $\mathbb{C}$의 직선 $\ell$이다. $\varpi \circ \operatorname{Mir}_W \circ \varpi^{-1}$은 도는 방향을 뒤집고 고정점 전체가 $\ell$이므로 $\operatorname{Ref}_\ell$이다(분류의 (2)). 따라서 $F = \operatorname{trs}_{\varpi(b_1)} \circ \operatorname{Ref}_\ell$이고, $b_1$은 $u$의 $0$이 아닌 실수배이므로 $\varpi(b_1)$은 $\ell$의 방향이다. 분류의 (1)의 유일성에 의해 $\ell$이 $F$의 축이다.

**5의 증명.** $A = \operatorname{Rf}(\varphi)$이면 (2)에 의해 $A^2 = \operatorname{Rt}(0) = I$이다. $b' = \tfrac{1}{2}(b + Ab)$, $b'' = \tfrac{1}{2}(b - Ab)$로 두면 $b = b' + b''$, $Ab' = b'$이고 $b'' = -\tfrac{1}{2}(Ab - b)$이다. 고정점과 평행이동 분해의 (1)에 의해 $b''$은 $A$가 고정하는 벡터 전체에 수직이므로 $b_1 = b'$이다. 유클리드 군의 (7)에 의해 $f^2 = (A^2, b + Ab) = (I, 2b_1)$이다.

**6의 증명.** $\det A = -1$이라 하자. $f$는 항등함수가 아니므로 $f$의 위수가 $2$인 것은 정확히 $f^2 = (I, 0)$일 때이고([[groups-of-small-order|위수가 작은 군의 분류]]의 (1)), (5)에 의해 이것은 $b + Ab = 0$과 같고 $b_1 = 0$과 같다. (iii)과 (iv)가 같은 말이라는 것은 (4)의 표의 (iv)이고, 직선에 대한 반사의 고정 방향 성분은 고정점이 있으므로 $0$이다.

$\det A = 1$이고 $f$의 위수가 $2$이면, 고정점과 평행이동 분해의 (6)에 의해 $A$의 위수도 $2$이다. $A = \operatorname{Rt}(\theta)$로 두면 $2\theta \in 2\pi\mathbb{Z}$이고 $\theta \notin 2\pi\mathbb{Z}$이므로 $\theta - \pi \in 2\pi\mathbb{Z}$, 곧 $A = \operatorname{Rt}(\pi) = -I$이다. 거꾸로 $A = -I$이면 $f^2 = (I, b - b) = (I, 0)$이고 $f \ne (I, 0)$이다. 모든 직교행렬의 행렬식은 $1$이거나 $-1$이므로 이 두 종류뿐이다.
:::

## 예시와 반례

:::example[세로로 접고 비스듬히 민 것]
$f(x) = (x_1 + 3, -x_2 + 4)$라 합시다. $A = \operatorname{Rf}(0)$이고 $b = (3, 4)$입니다. $Ab = (3, -4)$이므로 $b_1 = (3, 0)$이고 $f$는 미끄럼 반사입니다. 나머지 $(0, 4)$는 거울을 높이 $2$로 올리므로, 축은 $x_2 = 2$인 직선이고 미끄럼 벡터는 $(3, 0)$입니다. $f^2(x) = (x_1 + 6, x_2)$입니다.
:::

:::example[두 좌표를 맞바꾸고 민 것]
$f(x) = (x_2 + 1, x_1 - 1)$이면 $A = \operatorname{Rf}(\pi/2)$이고 $b = (1, -1)$입니다. $Ab = (-1, 1) = -b$이므로 (6)에 의해 $f$는 반사입니다. 고정점은 $x_1 = x_2 + 1$인 점 전체이고 이것이 거울입니다. $b$를 $(1, 1)$로 바꾸면 $Ab = b$이므로 미끄럼 반사이고 미끄럼 벡터는 $(1, 1)$입니다.
:::

:::counterexample[제곱이 평행이동인 회전]
(5)에서 $\det A = -1$이라는 조건을 빼면 거짓입니다. $f = (\operatorname{Rt}(\pi/2), 0)$의 제곱은 $(-I, 0)$이고 평행이동이 아닙니다. 행렬식이 $1$이면 제곱의 직교행렬 부분이 $\operatorname{Rt}(2\theta)$이므로, 제곱이 평행이동이거나 항등함수인 것은 $A = I$이거나 $A = -I$일 때뿐입니다.
:::

## 확인 질문

:::check[거울이 각 $\alpha$인 방향의 직선이고 원점을 지나면 반사행렬은?]
$\operatorname{Rf}(2\alpha)$입니다. (3)에서 $\varphi/2 = \alpha$이면 됩니다. $\alpha$를 $\alpha + \pi$로 바꾸어도 같은 직선이고, $\operatorname{Rf}(2\alpha + 2\pi) = \operatorname{Rf}(2\alpha)$이므로 같은 행렬입니다.
:::

:::check[원점을 지나는 두 거울에 차례로 비추면 얼마나 돌아가는가?]
각이 $\beta$인 거울에 먼저, 각이 $\alpha$인 거울에 다음으로 비추면 $\operatorname{Rf}(2\alpha)\operatorname{Rf}(2\beta) = \operatorname{Rt}(2(\alpha - \beta))$입니다. 두 거울이 이루는 각의 두 배만큼 돌아갑니다.
:::
