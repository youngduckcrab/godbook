---
title: 브라우어 차수의 응용
title_en: "Applications of the Brouwer Degree"
aliases: ["대척 사상의 브라우어 차수", "차수로 본 털 공 정리", "차수로 본 대수학의 기본정리", "hairy ball theorem via degree", "fundamental theorem of algebra via degree"]
kind: theorem
field: low-dimensional-topology
msc: ["55M25", "55M20", "57R35"]
level: undergrad
summary: "직교행렬이 구면에 주는 사상의 브라우어 차수는 행렬식이고, 대척 사상의 차수는 구면의 차원이 홀수이면 1, 짝수이면 −1 이다. 이것으로 짝수 차원 구면의 연속 접벡터장이 영점을 갖는다는 것, 대수학의 기본정리, 구면의 자기 사상의 고정점에 관한 정리를 다시 증명한다."
requires: [unit-sphere-in-rn, boundary-orientation, brouwer-degree-properties, orthogonal-matrix, determinant, standard-inner-product, complex-polynomial-function, plane-and-complex-plane, determinant-of-product, homotopy-of-maps, complex-finite-sum, sum-over-a-finite-set]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "§12.5, p. 219; §12.5.1, p. 220; §14.5, p. 241"
    checked: original
    note: "p. 219 는 선형 초평면에 대한 반사의 차수가 −1 이고 대척 사상은 반사 n + 1 개의 합성이라 차수가 (−1)^{n+1} 이라고 적는다. (1)은 직교행렬 하나를 한 번에 계산해 두 경우를 함께 얻는다. §12.5.1 은 대수학의 기본정리를 최고차 계수가 1 인 다항식에서 최고차항과의 호모토피로 증명하고, 근이 없으면 닫힌 원판으로 늘어나 차수가 0 이라는 모순을 쓴다. (3)은 같은 길이고, 최고차 계수를 1 로 가정하지 않으며 원의 반지름의 조건을 계수로 적는다. p. 241 은 짝수 차원 구면에 영점이 없는 접벡터장이 없다는 것을 특성수가 2 라는 것에서 얻고, 이 항목의 (2)는 대척 사상의 차수에서 얻는다. 반례 '홀수 차원의 구면에는 영점이 없는 접벡터장이 있다'의 벡터장은 p. 241 의 것과 같다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$은 자연수이다. [[unit-sphere-in-rn|단위구면]] $\mathbb{S}^n$에는 [[boundary-orientation|경계의 방향]]의 (5)의 표준 방향을 주고, 연속함수 $\mathbb{S}^n \to \mathbb{S}^n$의 브라우어 차수 $\deg$는 [[brouwer-degree-properties|브라우어 차수의 성질과 연속함수]]의 (6)의 것이다. 직교행렬은 [[orthogonal-matrix|직교행렬]], 행렬식 $\det$는 [[determinant|행렬식]], $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]의 것이다. 다음이 성립한다.

1. (직교행렬) $A$가 $(n + 1) \times (n + 1)$ 직교행렬이면, $x$를 $Ax$로 보내는 사상 $\mathbb{S}^n \to \mathbb{S}^n$의 브라우어 차수는 $\det A$이다. 특히 좌표 하나의 부호만 바꾸는 사상의 차수는 $-1$이고, $x$를 $-x$로 보내는 대척 사상의 차수는 $(-1)^{n+1}$이다.
2. (짝수 차원의 접벡터장) $n$이 짝수이고 $V : \mathbb{S}^n \to \mathbb{R}^{n+1}$이 연속이며 모든 $x \in \mathbb{S}^n$에서 $\langle V(x), x \rangle = 0$이면, $V(x) = 0_{\mathbb{R}^{n+1}}$인 $x \in \mathbb{S}^n$이 있다.
3. (큰 원 위의 다항함수) $d \ge 0$이 정수이고 $p(z) = \sum_{k=0}^{d} a_kz^k$가 $a_d \ne 0$인 [[complex-polynomial-function|복소 다항함수]]라 하자. $C = |a_0| + \cdots + |a_{d-1}|$로 두고($d = 0$이면 $C = 0$), $R$가 $R \ge 1$이고 $C < |a_d|R$인 실수라 하자. $\mathbb{R}^2$의 점을 [[plane-and-complex-plane|ℝ² 와 ℂ 의 대응]]으로 복소수로 본다.
   - (i) $|z| = R$이면 $p(z) \ne 0$이고, $z$를 $|p(Rz)|^{-1}p(Rz)$로 보내는 매끄러운 사상 $\mathbb{S}^1 \to \mathbb{S}^1$의 브라우어 차수는 $d$이다.
   - (ii) $d \ge 1$이면 $|z| < R$이고 $p(z) = 0$인 복소수 $z$가 있다. 따라서 상수함수가 아닌 복소 다항함수는 근을 갖는다.
4. (고정점) $f : \mathbb{S}^n \to \mathbb{S}^n$이 연속이라 하자. $\deg f \ne (-1)^{n+1}$이면 $f(x) = x$인 $x \in \mathbb{S}^n$이 있다. $\deg f \ne 1$이면 $f(x) = -x$인 $x \in \mathbb{S}^n$이 있다.
:::

:::english
Let $n \ge 1$. Spheres carry the standard orientation and $\deg$ is the Brouwer degree of continuous maps.

1. If $A$ is an orthogonal $(n+1) \times (n+1)$ matrix, the self-map of $\mathbb{S}^n$ sending $x$ to $Ax$ has degree $\det A$. In particular a reflection in one coordinate has degree $-1$ and the antipodal map has degree $(-1)^{n+1}$.
2. If $n$ is even and $V : \mathbb{S}^n \to \mathbb{R}^{n+1}$ is continuous with $\langle V(x), x \rangle = 0$ for all $x$, then $V$ has a zero.
3. Let $p(z) = \sum_{k=0}^{d} a_kz^k$ be a complex polynomial function with $a_d \ne 0$, $C = |a_0| + \cdots + |a_{d-1}|$, $R \ge 1$ and $C < |a_d|R$. (i) $p(z) \ne 0$ for $|z| = R$, and the smooth self-map of $\mathbb{S}^1$ sending $z$ to $p(Rz)/|p(Rz)|$ has Brouwer degree $d$. (ii) If $d \ge 1$, then $p$ has a root with $|z| < R$. Hence every nonconstant complex polynomial function has a root.
4. Let $f : \mathbb{S}^n \to \mathbb{S}^n$ be continuous. If $\deg f \ne (-1)^{n+1}$, then $f(x) = x$ for some $x$. If $\deg f \ne 1$, then $f(x) = -x$ for some $x$.
:::

## 직관

이 항목은 이 사이트의 다른 강의에서 이미 증명한 정리들을 다른 방법으로 증명합니다. (2)는 [[tangent-vector-fields-on-spheres|구면 위의 접벡터장]]에, (3)의 (ii)는 [[fundamental-theorem-of-algebra-via-winding-numbers|감는 수로 본 대수학의 기본정리]]에 있는 정리입니다. (1)과 (4)는 [[degree-of-reflections-and-antipodal-map|좌표의 부호와 자리를 바꾸는 사상의 사상도]]와 [[sphere-maps-without-fixed-points|고정점이 없는 구면의 자기 사상]]의 진술에서 호몰로지로 정한 사상도의 자리에 브라우어 차수를 놓은 것이고, (1)은 직교행렬 전체로 넓혔습니다. 여기서는 그 항목들을 쓰지 않습니다. 호몰로지도 감는 수도 없이, 부호를 붙여 점을 세는 것 하나로 네 가지가 모두 나온다는 것을 보는 것이 목적입니다.

(2), (3)의 (ii), (4)의 증명은 꼴이 같습니다. 어떤 것이 없다고 가정하면 사상 하나를 다른 사상으로 끊지 않고 옮길 수 있습니다. 두 사상의 차수가 다르면 모순입니다. 영점이 없는 접벡터장은 모든 점을 자기 대척점까지 밀어 가는 길을 알려 줍니다. 근이 없는 다항함수는 큰 원을 한 점까지 줄여 가는 길을 알려 줍니다.

(3)의 "차수"에는 두 가지 뜻이 만납니다. $d$는 다항함수의 가장 높은 거듭제곱의 지수이고, 왼쪽은 원 위의 사상의 브라우어 차수입니다. 두 수가 같다는 것이 (i)의 내용입니다.

## 증명

:::idea
(1)은 구면의 표준 방향이 행렬식으로 정해져 있다는 것에서 바로 나온다. (2)와 (4)는 항등사상이나 $f$를 대척 사상과 잇는 호모토피를 만든다. (3)은 큰 원 위에서 최고차항이 나머지를 이기므로 $p$를 최고차항으로 바꾸어도 차수가 같다는 것을 쓴다.
:::

:::hint
$x$와 직교하는 단위벡터 $h$가 있으면 $\cos(\pi t)x + \sin(\pi t)h$는 늘 단위벡터이다. $t = 0$과 $t = 1$에서 무엇인가?
:::

:::hint
$f$가 고정점을 갖지 않으면 $f(x)$는 대척 사상의 값 $-x$의 반대쪽 점이 아니다.
:::

:::proof
"차수의 성질"은 브라우어 차수의 성질과 연속함수 항목을 가리킨다.

**(1).** $f_A(x) = Ax$라 하자. $\lVert Ax \rVert = \lVert x \rVert$이므로(직교행렬의 (2)의 (아)) $f_A$는 $\mathbb{S}^n$에서 $\mathbb{S}^n$으로의 매끄러운 사상이고, $A^T$가 역사상을 주므로 미분동형이다. $(w_1, \dots, w_n)$이 $T_x\mathbb{S}^n$의 양의 기저이면 $d_xf_A(w_i) = Aw_i$이고, [[determinant-of-product|곱의 행렬식]]의 (1)에 의해
$$
\begin{aligned}
&\det[Ax \; Aw_1 \; \cdots \; Aw_n] \\
&\quad = \det A \cdot \det[x \; w_1 \; \cdots \; w_n]
\end{aligned}
$$
이다. 오른쪽의 둘째 인수는 양수이다. $\det A$는 $1$이나 $-1$이므로(직교행렬의 (5)) $\det A = 1$이면 $f_A$는 방향을 지키고 $\det A = -1$이면 뒤집는다. 차수의 성질의 (2)의 (i)에 의해 $\deg f_A = \det A$이다. 좌표 하나의 부호를 바꾸는 행렬의 행렬식은 $-1$이고, $-I_{n+1}$의 행렬식은 $(-1)^{n+1}$이다.

**(2).** 모든 $x$에서 $V(x) \ne 0$이라 하자. $h(x) = \lVert V(x) \rVert^{-1}V(x)$로 두면 $h : \mathbb{S}^n \to \mathbb{S}^n$은 연속이고 $\langle h(x), x \rangle = 0$이다. 따라서
$$
H(x, t) = \cos(\pi t)\,x + \sin(\pi t)\,h(x)
$$
의 노름의 제곱은 $\cos^2(\pi t) + \sin^2(\pi t) = 1$이고, $H$는 항등사상에서 대척 사상으로의 $\mathbb{S}^n$ 안의 [[homotopy-of-maps|호모토피]]이다. 항등사상의 차수는 $1$이고 $n$이 짝수이면 대척 사상의 차수는 (1)에 의해 $-1$이므로 차수의 성질의 (6)의 (i)에 어긋난다.

**(3).** $\varpi : \mathbb{R}^2 \to \mathbb{C}$를 ℝ² 와 ℂ 의 대응이라 하고, $x \in \mathbb{R}^2$에 대하여
$$
\begin{aligned}
q(x) &= \varpi^{-1}\bigl(p(R\varpi(x))\bigr), \\
\ell(x) &= \varpi^{-1}\bigl(a_dR^d\varpi(x)^d\bigr)
\end{aligned}
$$
로 두자. 두 사상의 성분은 좌표의 다항식이므로 $q$와 $\ell$은 매끄럽다. $\lVert v \rVert^{-1}v$를 $\rho(v)$로 쓴다.

(i) $\lVert x \rVert = 1$이라 하고 $z = \varpi(x)$라 하자. $d \ge 1$이면 $R \ge 1$이므로
$$
\begin{aligned}
&\lVert q(x) - \ell(x) \rVert = \Bigl|\sum_{k=0}^{d-1} a_kR^kz^k\Bigr| \\
&\quad \le C R^{d-1} < |a_d|R^d \\
&\quad = \lVert \ell(x) \rVert
\end{aligned}
$$
이고([[complex-finite-sum|복소수의 유한 합]]의 (7), (8)), $d = 0$이면 $q = \ell$이고 $\ell(x) \ne 0$이다. 따라서 $q(x) \ne 0$이고, 이것이 $p(Rz) \ne 0$이라는 것이다. $\rho(q(x)) = -\rho(\ell(x))$라면 어떤 $c > 0$에 대하여 $q(x) = -c\,\ell(x)$이고 $\lVert q(x) - \ell(x) \rVert = (1 + c)\lVert \ell(x) \rVert$가 되어 위의 부등식에 어긋난다. 차수의 성질의 (6)의 (ii)에 의해 $\mathbb{S}^1$ 위의 두 사상 $\rho \circ q$와 $\rho \circ \ell$의 차수는 같다.

$a = |a_d|^{-1}a_d = \alpha + \beta i$라 하면 $\rho(\ell(x)) = \varpi^{-1}(az^d)$이다. $a$를 곱하는 것은 $\mathbb{R}^2$에서 행렬
$$
\begin{pmatrix} \alpha & -\beta \\ \beta & \alpha \end{pmatrix}
$$
을 곱하는 것이고, 이것은 행렬식이 $\alpha^2 + \beta^2 = 1$인 직교행렬이다. $d \ge 1$이면 $z$를 $z^d$로 보내는 사상의 차수가 $d$이므로(차수의 성질의 (7)) (1)과 차수의 성질의 (1)에 의해 $\rho \circ \ell$의 차수는 $1 \cdot d = d$이다. $d = 0$이면 $\rho \circ \ell$은 상수 사상이고 차수는 $0$이다(차수의 성질의 (4)).

(ii) $|z| \le R$인 모든 $z$에서 $p(z) \ne 0$이라 하자. 그러면 $\rho \circ q$는 닫힌 원판 $C(0, 1) \subseteq \mathbb{R}^2$ 전체에서 정해진 연속함수 $C(0, 1) \to \mathbb{S}^1$이고, $\mathbb{S}^1$의 표준 방향은 $C(0, 1)$이 정하는 경계의 방향이다. 차수의 성질의 (6)의 (v)에 의해 $\mathbb{S}^1$로 제한한 $\rho \circ q$의 차수는 $0$이고, (i)에 의해 그 차수는 $d \ge 1$이므로 모순이다. 따라서 $|z| \le R$인 근이 있고, (i)에 의해 $|z| = R$일 수는 없다. 상수함수가 아닌 복소 다항함수는 $d \ge 1$이고 $a_d \ne 0$인 표현을 갖고, $R = 1 + C|a_d|^{-1}$은 조건을 만족한다.

**(4).** $\alpha(x) = -x$라 하자. $f$가 고정점을 갖지 않으면 모든 $x$에서 $f(x) \ne x = -\alpha(x)$이므로 차수의 성질의 (6)의 (ii)에 의해 $\deg f = \deg \alpha = (-1)^{n+1}$이다. $f(x) = -x$인 $x$가 없으면 $f$와 항등사상에 같은 것을 써서 $\deg f = 1$이다.
:::

## 예시와 반례

:::example[원과 구면의 대척 사상]
$n = 1$이면 대척 사상은 원을 반 바퀴 돌리는 것입니다. 회전하는 각을 $0$에서 $\pi$까지 늘리면 항등사상에서 대척 사상으로 가므로 차수는 $1 = (-1)^2$입니다. $n = 2$이면 대척 사상은 지축 둘레로 반 바퀴 돌린 뒤 북반구와 남반구를 맞바꾸는 것입니다. 앞의 것은 차수가 $1$, 뒤의 것은 좌표 하나의 부호를 바꾸는 것이라 차수가 $-1$이므로, 곱은 $-1 = (-1)^3$입니다.
:::

:::counterexample[홀수 차원의 구면에는 영점이 없는 접벡터장이 있다]
$\mathbb{S}^1$에서 $V(x) = (-x_2, x_1)$은 연속이고 $\langle V(x), x \rangle = 0$이며 노름이 $1$입니다. $\mathbb{S}^3$에서는 $V(x) = (-x_2, x_1, -x_4, x_3)$이 그렇습니다. (2)의 증명에서 만든 호모토피는 이때도 있지만, 대척 사상의 차수가 $1$이라 모순이 생기지 않습니다.
:::

:::counterexample[작은 원에서는 차수가 $d$가 아닐 수 있다]
$p(z) = z^2 + 1$이면 $C = 1$이고 $a_2 = 1$이므로 $R > 1$이면 (3)을 쓸 수 있고 차수는 $2$입니다. $R = \tfrac{1}{2}$로 두면 $|z| \le \tfrac{1}{2}$에서 $p(z) \ne 0$이므로 $z$를 $|p(Rz)|^{-1}p(Rz)$로 보내는 사상은 원판으로 늘어나고 차수가 $0$입니다. 두 근 $i$, $-i$가 반지름이 $\tfrac{1}{2}$인 원 밖에 있습니다.
:::

## 확인 질문

:::check[$n$이 짝수이면 모든 연속함수 $f : \mathbb{S}^n \to \mathbb{S}^n$이 고정점을 갖는가?]
아닙니다. 대척 사상이 고정점을 갖지 않습니다. 대신 $n$이 짝수이면 $(-1)^{n+1} = -1$과 $1$이 다르므로 $\deg f$는 둘 가운데 하나와 다르고, (4)에 의해 $f(x) = x$이거나 $f(x) = -x$인 $x$가 있습니다.
:::

:::check[(3)에서 $R \ge 1$이라는 가정은 어디에 쓰이는가?]
$k \le d - 1$일 때 $R^k \le R^{d-1}$이라는 어림에 쓰입니다. $R < 1$이면 낮은 거듭제곱이 오히려 더 큽니다.
:::
