---
title: 공간의 강체 운동의 예
title_en: Examples of Rigid Motions of Space
aliases: [두 반바퀴 회전의 곱, 반바퀴 회전, 정육면체의 회전반사, 나사 운동의 축 구하기, product of two half-turns, rotoreflections of the cube]
kind: proposition
field: geometry
msc: ["51N20", "51M04"]
level: undergrad
summary: "직선 둘레의 반바퀴 회전 두 개를 이어서 하면, 두 직선이 평행하면 평행이동, 만나면 회전, 꼬인 위치에 있으면 나사 운동이다. 정육면체를 자기 자신으로 옮기는 회전반사 가운데 위수가 4 인 것과 6 인 것을 식으로 적고, 좌표로 주어진 두 강체 운동에서 나사 운동의 축과 미끄럼 반사의 평면을 찾는다."
requires: [real-function-space, matrix, matrix-vector-product, standard-basis, standard-inner-product, norm-in-inner-product-space, linear-independence, cosine-and-sine, periodicity-of-trigonometric-functions, inverse-cosine, addition-law-of-complex-exponential, polar-form-examples, half-space, order-of-an-element, cross-product, positively-oriented-orthonormal-basis, orthogonal-maps-examples, rotation-about-an-axis, euclidean-group, fixed-point-decomposition-of-isometries, isometries-as-products-of-reflections, classification-of-space-isometries]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "4.4.3 Discrete groups, Example 4.4.7, p.130"
    checked: original
    note: "축 둘레의 회전과 축 방향의 평행이동을 합성한 것의 예이다. (1)의 (iii)에서 두 반바퀴 회전의 곱으로 이런 운동을 얻고, (3)에서 식으로 주어진 것의 축을 구한다. 두 반바퀴 회전의 곱, 정육면체, 수치에 관한 진술의 증명은 여기서 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{R}^3$에 [[standard-inner-product|표준내적]]을 준다. $(A, b)$, $\operatorname{E}(3)$은 [[euclidean-group|유클리드 군]], $\operatorname{Rot}(u, \theta)$는 [[rotation-about-an-axis|축과 각으로 정한 회전]], $[H_u]$는 [[orthogonal-maps-examples|직교사상의 예와 반례]]의 (1), $\operatorname{Mir}_W$는 [[isometries-as-products-of-reflections|초평면에 대한 반사와 강체 운동]], 직선 $p + \mathbb{R}u$와 그 둘레의 회전, 나사 운동, 회전반사, 미끄럼 반사는 [[classification-of-space-isometries|공간의 강체 운동의 분류]]의 것이다. $u \times v$는 [[cross-product|외적]]이다.

직선 $\ell = p + \mathbb{R}u$에 대하여
$$
h_\ell(x) = p + \operatorname{Rot}(u, \pi)(x - p)
$$
를 $\ell$ 둘레의 **반바퀴 회전**(half-turn)이라 한다. $h_\ell$은 직선 $\ell$만으로 정해지고 $h_\ell^2$은 항등함수이다.

1. (**두 반바퀴 회전의 곱**) $\ell = p + \mathbb{R}u$이고 $\ell' = q + \mathbb{R}v$라 하자.
   - (i) $v = u$이거나 $v = -u$이면, $c = (q - p) - \langle q - p, u \rangle u$에 대하여 $h_{\ell'}h_\ell = (I, 2c)$이다. $\ell \ne \ell'$이면 $c \ne 0$이고 이것은 $0$이 아닌 벡터만큼의 평행이동이다.
   - (ii) $v \ne u$이고 $v \ne -u$이면 $\langle u, v \rangle = \cos\alpha$이고 $0 < \alpha < \pi$인 실수 $\alpha$가 하나 있다. $w = \lVert u \times v \rVert^{-1}(u \times v)$라 하자. $q_0 - p_0 = dw$인 $p_0 \in \ell$, $q_0 \in \ell'$과 실수 $d$가 정확히 한 벌 있고, 모든 $x$에서
     $$
     \begin{aligned}
     &h_{\ell'}h_\ell(x) - 2dw \\
     &= p_0 + \operatorname{Rot}(w, 2\alpha)(x - p_0)
     \end{aligned}
     $$
     이다.
   - (iii) (ii)에서 두 직선이 만나는 것은 정확히 $d = 0$일 때이고, 그때 $h_{\ell'}h_\ell$은 직선 $p_0 + \mathbb{R}w$ 둘레의 회전이다. 만나지 않으면(이때 두 직선이 **꼬인 위치**에 있다고 한다) $h_{\ell'}h_\ell$은 축이 $p_0 + \mathbb{R}w$인 나사 운동이다.
2. (**정육면체의 회전반사**) $X$가 세 좌표가 모두 $1$이거나 $-1$인 점 여덟 개의 집합이라 하자. 다음 두 강체 운동은 $X$를 $X$로 옮기는 회전반사이고 중심은 $0$이다.
   - (i) $x$에서의 값이 $(-x_2, x_1, -x_3)$인 것. 직교행렬 부분은 $[H_{e_3}]\operatorname{Rot}(e_3, \pi/2)$이고 위수는 $4$이다.
   - (ii) $x$에서의 값이 $(-x_3, -x_1, -x_2)$인 것. $u = \tfrac{1}{\sqrt{3}}(1, 1, 1)$일 때 직교행렬 부분은 $[H_u]\operatorname{Rot}(u, -\pi/3)$이고 위수는 $6$이다.
3. (**축 찾기**) $x$에서의 값이 $(x_3 + 1, x_1 + 2, x_2 + 3)$인 강체 운동 $f$는 나사 운동이다. 축은 $(0, 0, 1)$을 지나고 방향이 $\tfrac{1}{\sqrt{3}}(1, 1, 1)$인 직선이고, 회전각은 이 방향에 대하여 $2\pi/3$이며, 고정 방향 성분은 $(2, 2, 2)$이다. $f^3 = (I, (6, 6, 6))$이다.
4. (**평면 찾기**) $x$에서의 값이 $(x_2 + 1, x_1 + 3, x_3 + 2)$인 강체 운동은 미끄럼 반사이다. $W = \{x : x_1 - x_2 = -1\}$이라 하면 이 운동은 $(I, (2, 2, 2))\operatorname{Mir}_W$이다.
:::

:::english
Give $\mathbb{R}^3$ the standard inner product. $(A, b)$ and $\operatorname{E}(3)$ are as in "Euclidean Group", $\operatorname{Rot}(u, \theta)$ as in "Rotations Given by Axis and Angle", $[H_u]$ as in (1) of "Examples and Counterexamples of Orthogonal Maps", $\operatorname{Mir}_W$ as in "Reflections in Hyperplanes and Rigid Motions", and lines $p + \mathbb{R}u$, rotations about them, screw motions, rotoreflections and glide reflections as in "Classification of the Rigid Motions of Space". $u \times v$ is the cross product.

For a line $\ell = p + \mathbb{R}u$, the motion
$$
h_\ell(x) = p + \operatorname{Rot}(u, \pi)(x - p)
$$
is called the **half-turn** about $\ell$. It is determined by the line $\ell$, and $h_\ell^2$ is the identity function.

1. (**Products of two half-turns**) Let $\ell = p + \mathbb{R}u$ and $\ell' = q + \mathbb{R}v$.
   - (i) If $v = u$ or $v = -u$, put $c = (q - p) - \langle q - p, u \rangle u$. Then $h_{\ell'}h_\ell = (I, 2c)$. If $\ell \ne \ell'$, then $c \ne 0$ and this is a translation by a nonzero vector.
   - (ii) If $v \ne u$ and $v \ne -u$, there is one real number $\alpha$ with $\langle u, v \rangle = \cos\alpha$ and $0 < \alpha < \pi$. Put $w = \lVert u \times v \rVert^{-1}(u \times v)$. There is exactly one choice of $p_0 \in \ell$, $q_0 \in \ell'$ and a real number $d$ with $q_0 - p_0 = dw$, and for every $x$
     $$
     \begin{aligned}
     &h_{\ell'}h_\ell(x) - 2dw \\
     &= p_0 + \operatorname{Rot}(w, 2\alpha)(x - p_0).
     \end{aligned}
     $$
   - (iii) In (ii) the two lines meet exactly when $d = 0$, and then $h_{\ell'}h_\ell$ is a rotation about the line $p_0 + \mathbb{R}w$. If they do not meet (the lines are then called **skew**), $h_{\ell'}h_\ell$ is a screw motion with axis $p_0 + \mathbb{R}w$.
2. (**Rotoreflections of the cube**) Let $X$ be the set of the eight points all of whose three coordinates are $1$ or $-1$. The following two rigid motions are rotoreflections with center $0$ carrying $X$ to $X$.
   - (i) The one with value $(-x_2, x_1, -x_3)$ at $x$. Its orthogonal part is $[H_{e_3}]\operatorname{Rot}(e_3, \pi/2)$ and its order is $4$.
   - (ii) The one with value $(-x_3, -x_1, -x_2)$ at $x$. With $u = \tfrac{1}{\sqrt{3}}(1, 1, 1)$, its orthogonal part is $[H_u]\operatorname{Rot}(u, -\pi/3)$ and its order is $6$.
3. (**Finding an axis**) The rigid motion $f$ with value $(x_3 + 1, x_1 + 2, x_2 + 3)$ at $x$ is a screw motion. Its axis is the line through $(0, 0, 1)$ with direction $\tfrac{1}{\sqrt{3}}(1, 1, 1)$, its rotation angle with respect to this direction is $2\pi/3$, and its fixed-direction component is $(2, 2, 2)$. We have $f^3 = (I, (6, 6, 6))$.
4. (**Finding a plane**) The rigid motion with value $(x_2 + 1, x_1 + 3, x_3 + 2)$ at $x$ is a glide reflection. With $W = \{x : x_1 - x_2 = -1\}$ it equals $(I, (2, 2, 2))\operatorname{Mir}_W$.
:::

## 직관

평면에서 거울 두 개에 차례로 비추면 회전이나 평행이동이 됩니다. 공간의 반바퀴 회전은 거울과 비슷한 구실을 합니다. 두 번 하면 제자리이고, 두 개를 이으면 다른 운동이 나옵니다. (1)은 무엇이 나오는지를 두 직선의 자리로 읽어 냅니다. 두 직선에 함께 수직인 직선을 하나 찾으면 그것이 나사의 축입니다. 도는 각은 두 직선이 이루는 각의 두 배이고, 나아가는 거리는 두 직선 사이의 거리의 두 배입니다. 평면의 두 거울에서 각과 거리가 두 배가 되는 것과 같은 모양입니다.

(3)과 (4)는 식만 보고 운동의 종류를 알아내는 계산입니다. 순서는 늘 같습니다. 먼저 직교행렬 부분이 고정하는 방향을 찾고, 미는 벡터에서 그 방향의 부분을 떼어 내고, 남은 부분만 있는 운동의 고정점을 구합니다.

## 증명

:::idea
(1)은 두 직선에 함께 수직인 선분의 끝점 $p_0$이 어디로 가는지와 직교행렬 부분을 따로 계산한다. (2)–(4)는 직교행렬 부분의 축을 찾고 분류 정리의 조건을 확인한다.
:::

:::hint[(1)의 (ii)]
$u, v, w$는 일차독립이므로 $q - p$를 세 벡터로 나타낼 수 있다. $\operatorname{Rot}(v, \pi)$는 $v$와 수직인 벡터의 부호를 바꾼다.
:::

:::hint[(2)의 (ii)]
부호를 모두 바꾸면 좌표를 차례로 바꾸는 행렬이다. $-I = [H_u]\operatorname{Rot}(u, \pi)$를 써라.
:::

:::proof
아래에서 "축과 각 (3)" 등은 [[rotation-about-an-axis|축과 각으로 정한 회전]], "분류 (2)" 등은 [[classification-of-space-isometries|공간의 강체 운동의 분류]]의 번호이다. 축과 각 (2)에서 $\cos\pi = -1$, $\sin\pi = 0$으로 두면
$$
\operatorname{Rot}(u, \pi)x = -x + 2\langle u, x \rangle u
$$
이다. $u$를 $-u$로 바꾸어도 같고, $p$를 $p + tu$로 바꾸어도 $h_\ell(x) = 2p - x + 2\langle u, x - p \rangle u$의 값은 같다($2tu$와 $-2tu$가 지워진다). 따라서 $h_\ell$은 $\ell$만으로 정해진다. $\operatorname{Rot}(u, \pi)^2 = \operatorname{Rot}(u, 2\pi) = I$이므로 $h_\ell^2$은 항등함수이다.

**1의 증명.** (i) 두 직교행렬 부분이 같으므로 $h_{\ell'}h_\ell$의 직교행렬 부분은 $I$이다. $p$에서의 값은
$$
\begin{aligned}
h_{\ell'}(p) &= 2q - p + 2\langle u, p - q \rangle u \\
&= p + 2c
\end{aligned}
$$
이므로 $h_{\ell'}h_\ell = (I, 2c)$이다. $c = 0$이면 $q - p$가 $u$의 실수배이므로 $\ell = \ell'$이다.

(ii) *각.* $\langle u, v \rangle^2 \le 1$이고 등호는 $u, v$가 일차종속일 때, 곧 $v = u$이거나 $v = -u$일 때뿐이다(외적의 (4), (5)). 따라서 $-1 < \langle u, v \rangle < 1$이고 $\alpha = \arccos\langle u, v \rangle$는 $0 < \alpha < \pi$이고 $\cos\alpha = \langle u, v \rangle$인 하나뿐인 실수이다. 또 $\sin\alpha = \lVert u \times v \rVert$이다([[inverse-cosine|아크코사인]]의 (4)와 외적의 (4)).

*공통수선.* $w$는 $u$, $v$와 수직인 단위벡터이고 $u, v, w$는 일차독립이므로(외적의 (3), (5)) $q - p = su - tv + dw$인 실수 $s$, $t$, $d$가 정확히 한 벌 있다. $p_0 = p + su$, $q_0 = q + tv$로 두면 $q_0 - p_0 = dw$이고, 거꾸로 이런 $p_0$, $q_0$, $d$는 이 표현을 준다.

*직교행렬 부분.* $u' = w \times u$로 두면 축과 각 (3)에 의해 $w, u, u'$은 양의 방향 정규직교 기저이다. $v$는 $w$와 수직이므로 $v = \langle u, v \rangle u + \langle u', v \rangle u'$이고, $\langle w \times u, v \rangle = \langle u \times v, w \rangle = \lVert u \times v \rVert$이므로(외적의 (2)) $v = (\cos\alpha)u + (\sin\alpha)u'$이다. $B = \operatorname{Rot}(v, \pi)\operatorname{Rot}(u, \pi)$라 하자. $\operatorname{Rot}(u, \pi)$는 $u$를 고정하고 $u'$과 $w$의 부호를 바꾸며, $\operatorname{Rot}(v, \pi)$는 $w$의 부호를 바꾸므로 $Bw = w$이다. $\exp(2i\alpha) = \exp(i\alpha)^2$의 실수부와 허수부에서 $\cos(2\alpha) = 2(\cos\alpha)^2 - 1 = 1 - 2(\sin\alpha)^2$이고 $\sin(2\alpha) = 2\sin\alpha\cos\alpha$이다([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1)). 따라서
$$
\begin{aligned}
Bu &= -u + 2(\cos\alpha)v \\
&= (2(\cos\alpha)^2 - 1)u \\
&\qquad + (2\cos\alpha\sin\alpha)u' \\
&= \cos(2\alpha)\,u + \sin(2\alpha)\,u'
\end{aligned}
$$
이고
$$
\begin{aligned}
Bu' &= u' - 2(\sin\alpha)v \\
&= -(2\sin\alpha\cos\alpha)u \\
&\qquad + (1 - 2(\sin\alpha)^2)u' \\
&= -\sin(2\alpha)\,u + \cos(2\alpha)\,u'
\end{aligned}
$$
이다. 축과 각 (3)의 거꾸로에 의해 $B = \operatorname{Rot}(w, 2\alpha)$이다.

*$p_0$ 의 상.* $h_\ell(p_0) = p_0$이고 $p_0 = q_0 - dw$이며 $w$는 $v$와 수직이므로 $h_{\ell'}(p_0) = q_0 + dw = p_0 + 2dw$이다. 직교행렬 부분이 $B$이고 $p_0$을 $p_0 + 2dw$로 보내는 강체 운동은 진술의 식이다.

(iii) $d = 0$이면 $p_0 = q_0$이 두 직선의 공통점이다. 거꾸로 공통점 $y$가 있으면 $p_0 = q_0 = y$, $d = 0$이 (ii)의 조건을 만족하므로 유일성에 의해 $d = 0$이다. $0 < 2\alpha < 2\pi$이므로 $2\alpha \notin 2\pi\mathbb{Z}$이고, 나머지는 회전과 나사 운동의 정의이다.

**2의 증명.** 두 식은 좌표의 자리와 부호만 바꾸므로 $X$를 $X$로 단사로 보내고, $X$가 유한하므로 $X$ 위로 보낸다. (i) $\operatorname{Rot}(e_3, \pi/2)x = (-x_2, x_1, x_3)$이고(축과 각 (7)) $H_{e_3}$은 셋째 좌표의 부호를 바꾸므로 직교행렬 부분은 적은 것과 같다. $\pi/2 \notin 2\pi\mathbb{Z}$이므로 회전반사이다. 제곱은 $(-x_1, -x_2, x_3)$이고 네제곱은 항등함수이므로 위수는 $4$이다(위수는 $4$의 약수이고 $1$도 $2$도 아니다).

(ii) $C$가 $Cx = (x_3, x_1, x_2)$인 행렬이라 하자. $Cu = u$이다. $v = \tfrac{1}{\sqrt{2}}(1, -1, 0)$은 $u$와 수직인 단위벡터이고 $u \times v = \tfrac{1}{\sqrt{6}}(1, 1, -2)$이다. 이것을 $v'$으로 쓰면
$$
\begin{aligned}
Cv &= \tfrac{1}{\sqrt{2}}(0, 1, -1) \\
&= -\tfrac{1}{2}v + \tfrac{\sqrt{3}}{2}v', \\
Cv' &= \tfrac{1}{\sqrt{6}}(-2, 1, 1) \\
&= -\tfrac{\sqrt{3}}{2}v - \tfrac{1}{2}v'
\end{aligned}
$$
이다. $\cos(2\pi/3) = -\tfrac{1}{2}$, $\sin(2\pi/3) = \tfrac{\sqrt{3}}{2}$이므로([[polar-form-examples|극형식의 계산 예]]의 (2)) 축과 각 (3)에 의해 $C = \operatorname{Rot}(u, 2\pi/3)$이다. 분류 (1)의 (iii)에 의해 $-C = [H_u]\operatorname{Rot}(u, \pi)\operatorname{Rot}(u, 2\pi/3) = [H_u]\operatorname{Rot}(u, 5\pi/3)$이고, $5\pi/3$과 $-\pi/3$은 $2\pi$만큼 다르다. 이 각은 $2\pi\mathbb{Z}$에 들지 않으므로 $-C$는 회전반사이다. $C^3 = I$이므로 $(-C)^6 = I$이고, $(-C)^2 = C^2 \ne I$, $(-C)^3 = -I \ne I$이므로 위수는 $6$이다.

**3의 증명.** $f = (C, b)$, $b = (1, 2, 3)$이다. $C = \operatorname{Rot}(u, 2\pi/3)$이므로 분류 (3)에 의해 고정 방향 성분은 $\langle b, u \rangle u = \tfrac{6}{3}(1, 1, 1) = (2, 2, 2)$이다. 나머지는 $(-1, 0, 1)$이고 $C(0, 0, 1) + (-1, 0, 1) = (1, 0, 0) + (-1, 0, 1) = (0, 0, 1)$이므로 $(0, 0, 1)$이 축 위의 점이다. $C^3 = I$이므로 [[fixed-point-decomposition-of-isometries|강체 운동의 고정점과 평행이동 분해]]의 (6)에 의해 $f^3 = (I, (6, 6, 6))$이다.

**4의 증명.** 직교행렬 부분을 $A$라 하자. $Ax = (x_2, x_1, x_3)$이고, 이것은 단위벡터 $a = \tfrac{1}{\sqrt{2}}(1, -1, 0)$에 대한 반사 $H_a$이다. $A$가 고정하는 벡터는 $x_1 = x_2$인 것 전체이고 그 직교 여공간은 $a$의 실수배 전체이다. $b = (1, 3, 2) = (2, 2, 2) + (-1, 1, 0)$이므로 고정 방향 성분은 $(2, 2, 2)$이다. $x$에서의 값이 $(x_2 - 1, x_1 + 1, x_3)$인 운동은 정확히 $x_1 - x_2 = -1$인 점을 고정하므로 분류 (2)의 (v)에 의해 $\operatorname{Mir}_W$이다. 고정 방향 성분이 $0$이 아니므로 전체는 미끄럼 반사이다.
:::

## 예시와 반례

:::example[꼬인 위치의 두 좌표축]
$\ell$이 첫째 축이고 $\ell'$이 $(0, 0, 1)$을 지나고 방향이 $e_2$인 직선이라 합시다. $u = e_1$, $v = e_2$이므로 $\alpha = \pi/2$, $w = e_3$이고 $p_0 = 0$, $q_0 = (0, 0, 1)$, $d = 1$입니다. (1)에 의해 $h_{\ell'}h_\ell(x) = \operatorname{Rot}(e_3, \pi)x + 2e_3 = (-x_1, -x_2, x_3 + 2)$입니다. 직접 해 보면 $h_\ell(x) = (x_1, -x_2, -x_3)$이고 $h_{\ell'}(x) = (-x_1, x_2, 2 - x_3)$이므로 합성은 $(-x_1, -x_2, 2 + x_3)$으로 같습니다.
:::

:::example[서로 수직으로 만나는 두 축]
첫째 축과 둘째 축 둘레의 반바퀴 회전을 이으면 $(-x_1, -x_2, x_3)$, 곧 셋째 축 둘레의 반바퀴 회전입니다. 세 반바퀴 회전과 항등함수는 곱에 닫혀 있고, 어느 둘을 이어도 나머지 하나가 나옵니다.
:::

:::counterexample[회전 두 개의 곱]
공간에서 직선 둘레의 회전 두 개를 이은 것이 늘 회전인 것은 아닙니다. 꼬인 위치에 있는 두 직선이 반례이고, 그래서 공간에서 회전만 모은 집합은 합성에 닫혀 있지 않습니다. 원점을 지나는 직선만 쓴다면 $\operatorname{SO}(3)$ 안의 일이므로 곱은 회전이거나 항등함수입니다.
:::

## 확인 질문

:::check[(2)의 (ii)의 세제곱은 어떤 운동인가?]
$(-C)^3 = -I$이므로 원점에 대한 점대칭입니다. 이것도 회전반사이고, 정육면체는 점대칭으로 자기 자신에게 옮겨집니다.
:::

:::check[(1)의 차례를 바꾸어 $h_\ell h_{\ell'}$을 하면?]
$h_{\ell'}h_\ell$의 역원입니다. 두 반바퀴 회전이 저마다 자기 역원이기 때문입니다. 두 직선이 꼬인 위치에 있으면 축은 같고, 반대로 돌며 반대로 나아갑니다.
:::
