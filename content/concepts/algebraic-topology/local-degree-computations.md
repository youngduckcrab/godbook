---
title: 국소 차수의 계산과 모든 정수의 사상도
title_en: Computing Local Degrees; Every Integer Is a Degree
aliases: [국소 차수의 계산, 미분으로 구하는 국소 차수, 모든 정수는 사상도이다, 다항식의 사상도, 사상도와 브라우어 차수, computation of local degrees, every integer is a degree, degree of a polynomial map]
kind: proposition
proof: full
field: algebraic-topology
msc: ["55M25"]
level: grad
summary: 미분가능한 점에서 미분이 가역이면 국소 차수는 행렬식의 부호라는 것을 유클리드 공간과 구면에서 증명한다. 이것으로 모든 정수를 사상도로 갖는 구면의 자기 사상을 만들고, 매끄러운 사상의 사상도가 브라우어 차수와 같다는 것과, 구면으로 옮긴 복소 다항함수의 사상도가 차수와 같다는 것을 보인다.
requires: [local-degree, local-homology-and-dimension, singular-homology-of-sphere-maps, degree-of-a-sphere-map, unit-sphere-in-rn, total-derivative, chain-rule-for-total-derivative, determinant, orthogonal-matrix, orthonormal-basis-exists, degree-examples, components-of-real-general-linear-group, brouwer-degree, boundary-orientation, derivative-of-a-map-between-manifolds, smooth-map-on-a-subset, smooth-manifold-examples, complex-polynomial-function, growth-of-complex-polynomial, complex-factor-theorem, complex-derivative-rules, plane-and-complex-plane, stereographic-projection, roots-of-unity, operator-norm, fundamental-theorem-of-algebra, continuously-differentiable-rules, complex-derivative, regular-value-of-a-smooth-map]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "10 Excision and applications, Theorem 10.8, pp. 29–30"
    checked: original
    note: "(4)의 진술이 출처의 것이다. 출처는 n = 1 에서 z 를 z^k 로 보내는 함수로 시작하여, 공으로 넓히고 경계를 한 점으로 모으는 방법으로 차원을 하나씩 올린다. 이 항목은 식 하나로 쓴 함수의 역상과 국소 차수를 센다."
  - ref: chen-napkin
    loc: "Bonus: Cellular homology 장, Degrees 절, tex/homology/cellular.tex:6–75; A few harder problems to think about 절, tex/homology/cellular.tex:668–673"
    checked: original
    note: "출처는 z 를 z^k 로 보내는 함수의 사상도가 k 라는 것과 반사의 사상도가 −1 이라는 것을 예로 든다. 전사가 아니면 사상도가 0 이라는 668–673 행의 문제는 반례 '(6)은 대수학의 기본정리의 증명이 아니다'에서 쓰는 사실이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 1$은 정수이다. 국소 차수 $\deg(f, a)$와 값을 고립시킨다는 말은 [[local-degree|국소 차수]], 표준 국소 생성원 $\tau_x$는 [[local-homology-and-dimension|국소 호몰로지와 차원의 불변성]], $\mathbb{S}^n$과 $\rho$는 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 것이고, 사상도는 [[degree-of-a-sphere-map|구면 사이 사상의 사상도]]의 것이다. 점에서의 미분가능과 전미분 $Df(a)$는 [[total-derivative|전미분]]의 것이고, $\det$는 [[determinant|행렬식]]이며, 벡터 $v_1, \dots, v_n$을 열로 갖는 행렬을 $[v_1 \cdots v_n]$으로 쓴다. 실수 $c \ne 0$의 부호 $\operatorname{sgn} c$는 $c > 0$이면 $1$, $c < 0$이면 $-1$이다. $x \in \mathbb{S}^n$에 대하여 $x^\perp = \{v \in \mathbb{R}^{n+1} : \langle v, x \rangle = 0\}$으로 쓴다. 이것은 $n$차원 부분공간이다.

다음이 성립한다.

1. (선형사상) $A$가 가역인 $n \times n$ 실행렬이면, $x$를 $Ax$로 보내는 함수 $L_A : \mathbb{R}^n \to \mathbb{R}^n$의 $0$에서의 국소 차수는 $\operatorname{sgn} \det A$이다.
2. (유클리드 공간) $U \subseteq \mathbb{R}^n$이 열린집합이고 $f : U \to \mathbb{R}^n$이 연속이며 $a \in U$에서 미분가능하고 $Df(a)$가 가역이면, $f$는 $a$에서 값을 고립시키고 $\deg(f, a) = \operatorname{sgn} \det Df(a)$이다.
3. (구면) $W \subseteq \mathbb{R}^{n+1}$이 열린집합이고 $F : W \to \mathbb{R}^{n+1}$이 함수이며, $f : W \cap \mathbb{S}^n \to \mathbb{S}^n$이 연속이고 $W \cap \mathbb{S}^n$에서 $F$와 값이 같다고 하자. $a \in W \cap \mathbb{S}^n$에서 $F$가 미분가능하고 $DF(a)$가 $a^\perp$에서 단사이면, $f$는 $a$에서 값을 고립시키고, $a^\perp$의 모든 기저 $w_1, \dots, w_n$에 대하여
   $$
   \begin{aligned}
   &\deg(f, a) \\
   &= \operatorname{sgn} \det[a\; w_1 \cdots w_n] \\
   &\quad \cdot \operatorname{sgn} \det[f(a)\; DF(a)w_1 \\
   &\qquad\qquad \cdots DF(a)w_n]
   \end{aligned}
   $$
   이다. 두 행렬식은 $0$이 아니다.
4. (모든 정수) $\mathbb{R}^{n+1}$의 점을 [[plane-and-complex-plane|ℝ² 와 ℂ 의 대응]]으로 $z \in \mathbb{C}$와 $x \in \mathbb{R}^{n-1}$의 쌍 $(z, x)$로 쓴다($n = 1$이면 $x$는 없다). 정수 $k$에 대하여
   $$
   \begin{aligned}
   f_k(z, x) &= \bigl(|z|\,(z/|z|)^k,\ x\bigr) \\
   &\qquad (z \ne 0), \\
   f_k(0, x) &= (0,\ x)
   \end{aligned}
   $$
   로 정한 $f_k$는 $\mathbb{S}^n$에서 $\mathbb{S}^n$으로 가는 연속함수이고 사상도는 $k$이다.
5. (브라우어 차수) $f : \mathbb{S}^n \to \mathbb{S}^n$이 [[smooth-map-on-a-subset|매끄러우면]] $f$의 사상도는, 두 $\mathbb{S}^n$에 [[boundary-orientation|표준 방향]]을 준 $f$의 [[brouwer-degree|브라우어 차수]]와 같다.
6. (다항함수) $p$가 차수 $d \ge 1$인 [[complex-polynomial-function|복소 다항함수]]이고, $S : \mathbb{C} \to \mathbb{S}^2 - \{e_3\}$이 [[stereographic-projection|입체사영]]의 역함수라 하자. $\hat{p}(e_3) = e_3$이고 모든 $z \in \mathbb{C}$에서 $\hat{p}(S(z)) = S(p(z))$인 함수 $\hat{p} : \mathbb{S}^2 \to \mathbb{S}^2$는 연속이고 사상도는 $d$이다.
:::

:::english
Let $n \ge 1$ be an integer. Write $[v_1 \cdots v_n]$ for the matrix with columns $v_1, \dots, v_n$, and $\operatorname{sgn} c$ for the sign $1$ or $-1$ of a real number $c \ne 0$. For $x \in \mathbb{S}^n$ let $x^\perp = \{v \in \mathbb{R}^{n+1} : \langle v, x \rangle = 0\}$, a subspace of dimension $n$.

The following hold.

1. (Linear maps) If $A$ is an invertible real $n \times n$ matrix, the map $L_A : \mathbb{R}^n \to \mathbb{R}^n$ sending $x$ to $Ax$ has local degree $\operatorname{sgn} \det A$ at $0$.
2. (Euclidean space) Let $U \subseteq \mathbb{R}^n$ be open and $f : U \to \mathbb{R}^n$ continuous and differentiable at $a \in U$ with $Df(a)$ invertible. Then $f$ isolates its value at $a$ and $\deg(f, a) = \operatorname{sgn} \det Df(a)$.
3. (The sphere) Let $W \subseteq \mathbb{R}^{n+1}$ be open, $F : W \to \mathbb{R}^{n+1}$ a map, and $f : W \cap \mathbb{S}^n \to \mathbb{S}^n$ continuous and equal to $F$ on $W \cap \mathbb{S}^n$. If $F$ is differentiable at $a \in W \cap \mathbb{S}^n$ and $DF(a)$ is injective on $a^\perp$, then $f$ isolates its value at $a$, and for every basis $w_1, \dots, w_n$ of $a^\perp$ the local degree $\deg(f, a)$ is the product of the signs of $\det[a\; w_1 \cdots w_n]$ and $\det[f(a)\; DF(a)w_1 \cdots DF(a)w_n]$. Both determinants are nonzero.
4. (Every integer) Write the points of $\mathbb{R}^{n+1}$ as pairs $(z, x)$ with $z \in \mathbb{C}$ and $x \in \mathbb{R}^{n-1}$ (there is no $x$ if $n = 1$). For an integer $k$, the map $f_k$ defined by $f_k(z, x) = (|z|(z/|z|)^k, x)$ for $z \ne 0$ and $f_k(0, x) = (0, x)$ is a continuous map from $\mathbb{S}^n$ to $\mathbb{S}^n$ of degree $k$.
5. (Brouwer degree) If $f : \mathbb{S}^n \to \mathbb{S}^n$ is smooth, its degree equals the Brouwer degree of $f$, both spheres being given the standard orientation.
6. (Polynomial functions) Let $p$ be a complex polynomial function of degree $d \ge 1$ and let $S : \mathbb{C} \to \mathbb{S}^2 - \{e_3\}$ be the inverse of stereographic projection. The map $\hat{p} : \mathbb{S}^2 \to \mathbb{S}^2$ with $\hat{p}(e_3) = e_3$ and $\hat{p}(S(z)) = S(p(z))$ for all $z \in \mathbb{C}$ is continuous and has degree $d$.
:::

## 직관

점 $a$ 바로 옆에서 미분가능한 함수는 선형사상과 거의 같습니다. 가역인 선형사상은 $0$ 둘레의 작은 구면을 한 번 감되, 행렬식이 양수이면 같은 방향으로, 음수이면 반대 방향으로 감습니다. 그래서 국소 차수는 행렬식의 부호입니다. 행렬식의 크기는 나타나지 않습니다. 늘리고 줄이는 것은 감는 횟수를 바꾸지 않기 때문입니다.

구면 위에는 점마다 접평면의 기저를 골라야 행렬식을 쓸 수 있습니다. (3)의 첫째 행렬식은 고른 기저가 $a$에서 어느 방향인지를, 둘째 행렬식은 옮긴 기저가 $f(a)$에서 어느 방향인지를 잽니다. 기저를 바꾸면 두 부호가 함께 바뀌므로 곱은 그대로입니다.

(4)의 $f_k$는 $z$의 길이와 $x$는 그대로 두고 $z$의 방향만 $k$배로 돌립니다. 값 $(1, 0)$의 역상은 $c^k = 1$인 점 $(c, 0)$들뿐입니다. $k > 0$이면 그런 점이 $k$개이고 모두 부호가 $1$이며, $k < 0$이면 $|k|$개이고 모두 부호가 $-1$입니다.

## 증명

:::idea
$a$ 둘레에서 $f$를 직선으로 이어 미분이 주는 아핀 사상으로 바꾸는 호모토피는 $f(a)$를 $a$에서만 지난다. 선형사상은 행렬식의 부호를 지키며 항등사상이나 반사로 옮긴다. 구면의 점에서는 반구의 좌표를 거쳐 계산하고, 좌표가 주는 부호는 정의역과 공역에서 한 번씩 나와 지워진다.
:::

:::hint
$\lVert f(x) - f(a) - T(x - a) \rVert \le \frac{c}{2}\lVert x - a \rVert$이고 $\lVert Th \rVert \ge c\lVert h \rVert$이면 $(1 - t)f(x) + t(f(a) + T(x - a))$와 $f(a)$의 거리는 얼마 이상입니까?
:::

:::hint
(6)에서는 $p'$의 근에서의 $p$의 값이 아닌 $w$를 고르고 $S(w)$의 역상을 세십시오.
:::

:::proof
국소 차수의 (1), (3), (4), (5)를 아래에서 (차1), (차3), (차4), (차5)로 쓴다.

**(1).** $x \ne 0$이면 $Ax \ne 0$이므로 $L_A$는 $0$에서 값을 고립시킨다. $\det A > 0$이면 [[components-of-real-general-linear-group|실일반선형군의 두 경로 성분]]의 (2)에 의해 $A$에서 단위행렬로 가는 연속 경로 $A_t$가 $\det A_t > 0$인 행렬 안에 있다. $F(x, t) = A_tx$는 연속이고 $x \ne 0$이면 $0$이 아니므로 (차4)와 (차1)에 의해 $\deg(L_A, 0) = 1$이다.

$D = \operatorname{diag}(-1, 1, \dots, 1)$이라 하자. $L_D$는 $\mathbb{B}^n$을 자신으로 보내고 한 좌표의 부호만 바꾸므로 [[singular-homology-of-sphere-maps|사상도와 특이 호몰로지]]의 (3)의 (ii)에 의해 $(L_D)_*\omega_n = -\omega_n$이다. $\tau_0$은 포함함수 $(\mathbb{B}^n, \mathbb{S}^{n-1}) \to (\mathbb{R}^n, \mathbb{R}^n - \{0\})$에 의한 $\omega_n$의 상이므로 $\deg(L_D, 0) = -1$이다. $\det A < 0$이면 같은 (1)에 의해 $A = DB$, $\det B > 0$이고 (차3)에 의해 $\deg(L_A, 0) = -1$이다.

**(2).** $T = Df(a)$라 하고 $c = \lVert T^{-1} \rVert_{\mathrm{op}}^{-1}$로 두면([[operator-norm|연산자 노름]]) 모든 $h$에서 $\lVert Th \rVert \ge c\lVert h \rVert$이다. 미분가능하므로 $r > 0$이 있어 $B(a, r) \subseteq U$이고 $x \in B(a, r)$이면
$$
\begin{aligned}
&\lVert f(x) - f(a) - T(x - a) \rVert \\
&\le \tfrac{c}{2}\lVert x - a \rVert
\end{aligned}
$$
이다. $x \in B(a, r)$, $t \in [0, 1]$에서
$$
\begin{aligned}
F(x, t) &= (1 - t)f(x) \\
&\quad + t\bigl(f(a) + T(x - a)\bigr)
\end{aligned}
$$
로 두면 $F(x, t) - f(a)$는 $T(x - a)$와 노름이 $\frac{c}{2}\lVert x - a \rVert$ 이하인 벡터의 합이므로 $\lVert F(x, t) - f(a) \rVert \ge \frac{c}{2}\lVert x - a \rVert$이다. $t = 0$에서 $f$가 값을 고립시킨다는 것을 얻고, (차4)에 의해 $\deg(f, a)$는 $x$를 $f(a) + T(x - a)$로 보내는 함수의 $a$에서의 국소 차수이다. 이 함수는 $-a$만큼 옮기는 함수, $T$, $f(a)$만큼 옮기는 함수의 합성이다. $b$만큼 옮기는 함수는 $\tau_x$의 정의에 의해 $\tau_x$를 $\tau_{x+b}$로 보내므로 모든 점에서 국소 차수가 $1$이다. (차3)과 (1)을 쓴다.

**(3).** *반구의 좌표.* $p_0 = e_{n+1}$이라 하고, $u \in B(0, 1) \subseteq \mathbb{R}^n$에서
$$
\psi_0(u) = \bigl(u, \sqrt{1 - \lVert u \rVert^2}\bigr)
$$
으로 둔다. $\psi_0$은 $B(0, 1)$에서 열린집합 $\{x \in \mathbb{S}^n : x_{n+1} > 0\}$으로의 위상동형사상이고, 역함수는 처음 $n$개의 좌표를 내는 선형사상 $\pi : \mathbb{R}^{n+1} \to \mathbb{R}^n$의 제한이다. $\psi_0(0) = p_0$이다. $\epsilon = (-1)^n\deg(\psi_0, 0)$으로 두면 (차5)에 의해 $\epsilon \in \{1, -1\}$이고, $\epsilon$은 $n$에만 따른다.

*보조정리.* $V \subseteq \mathbb{R}^n$이 열린집합이고 $u \in V$이며, $\psi : V \to \mathbb{R}^{n+1}$이 연속이고 값이 모두 $\mathbb{S}^n$에 들며 $u$에서 미분가능하고 $D\psi(u)$가 단사라 하자. $v_j = D\psi(u)e_j$로 쓴다. 그러면 $\psi : V \to \mathbb{S}^n$은 $u$에서 값을 고립시키고
$$
\begin{gathered}
\det[\psi(u)\; v_1 \cdots v_n] \ne 0, \\
\deg(\psi, u) \\
= \epsilon \cdot \operatorname{sgn} \det[\psi(u)\; v_1 \cdots v_n]
\end{gathered}
$$
이다.

증명. $x = \psi(u)$라 하자. $\langle \psi, \psi \rangle = 1$을 $u$에서 미분하면 모든 $j$에서 $\langle x, v_j \rangle = 0$이다. [[orthonormal-basis-exists|정규직교 기저의 존재]]에 의해 $x^\perp$의 정규직교 기저 $q_1, \dots, q_n$이 있다. $q_1$의 부호를 바꾸어 $\det[q_1 \cdots q_n\; x] = 1$이 되게 할 수 있다. 이 행렬의 전치행렬을 $Q$라 하면 $Q$는 [[orthogonal-matrix|직교행렬]]이고 $\det Q = 1$, $Qx = p_0$이다. $\mathbb{S}^n$에서 $y$를 $Qy$로 보내는 위상동형사상을 $R$라 하면, [[degree-examples|사상도의 계산]]의 (1)에 의해 그 사상도는 $1$이고 (차5)에 의해 $\mathbb{S}^n$의 모든 점에서 국소 차수가 $1$이다. $R^{-1}$도 그렇다.

$u$를 품는 열린집합 $V' \subseteq V$가 있어 $V'$에서 $R \circ \psi$의 마지막 좌표는 양수이다. $h = \pi \circ R \circ \psi : V' \to B(0, 1)$로 두면 $V'$에서 $\psi = R^{-1} \circ \psi_0 \circ h$이고 $h(u) = 0$이다. $h$는 $u$에서 미분가능하고 $Dh(u)e_j = \pi Qv_j$이다. $\langle Qv_j, p_0 \rangle = \langle v_j, x \rangle = 0$이므로 $Qv_j = (c_j, 0)$, $c_j = \pi Qv_j$이고, $C = [c_1 \cdots c_n]$은 $Dh(u)$의 행렬이다. $v_1, \dots, v_n$이 일차독립이므로 $C$는 가역이다. 첫 열 $p_0$을 맨 뒤로 옮기면
$$
\begin{aligned}
&\det[x\; v_1 \cdots v_n] \\
&= \det[p_0\; Qv_1 \cdots Qv_n] \\
&= (-1)^n\det C
\end{aligned}
$$
이다. (2)에 의해 $h$는 $u$에서 값을 고립시키고 $\deg(h, u) = \operatorname{sgn} \det C$이다. $R^{-1} \circ \psi_0$은 단사이므로 $\psi$도 그렇고, (차3)에 의해
$$
\deg(\psi, u) = 1 \cdot \deg(\psi_0, 0) \cdot \operatorname{sgn} \det C
$$
이다. 보조정리가 증명되었다.

*(3)의 증명.* $a^\perp$의 기저 $w_1, \dots, w_n$을 잡고 $u \in \mathbb{R}^n$에서 $\psi(u) = \rho(a + \sum_j u_jw_j)$로 둔다. $\langle a + \sum_j u_jw_j, a \rangle = 1$이므로 벡터는 $0$이 아니다. $\psi$는 연속미분가능하고([[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]) $\psi(0) = a$이다. 벡터의 노름의 제곱은 $1 + \lVert \sum_j u_jw_j \rVert^2$이고 이것의 $u = 0$에서의 미분은 $0$이므로 $D\psi(0)e_j = w_j$이다. 또 $\psi$는 $\mathbb{R}^n$에서 열린집합 $\{x \in \mathbb{S}^n : \langle x, a \rangle > 0\}$으로의 위상동형사상이다. 역함수는 $x$를 $\langle x, a \rangle^{-1}x - a$의 이 기저에 대한 좌표로 보낸다.

$V = \{u : \psi(u) \in W\}$에서 $f \circ \psi = F \circ \psi$이다. 이것은 연속이고 값이 $\mathbb{S}^n$에 들며 $0$에서 미분가능하고, 그 미분은 $e_j$를 $DF(a)w_j$로 보내므로 단사이다. 보조정리를 $\psi$와 $f \circ \psi$에 쓰면 두 행렬식은 $0$이 아니고
$$
\begin{aligned}
&\deg(\psi, 0) \\
&= \epsilon \operatorname{sgn} \det[a\; w_1 \cdots w_n], \\
&\deg(f \circ \psi, 0) \\
&= \epsilon \operatorname{sgn} \det[f(a)\; DF(a)w_1 \\
&\qquad\qquad \cdots DF(a)w_n]
\end{aligned}
$$
이다. $f \circ \psi$가 $0$에서 값을 고립시키고 $\psi$는 위상동형사상이므로 $f$는 $a$에서 값을 고립시킨다. (차3)에 의해 $\deg(f \circ \psi, 0) = \deg(f, a) \cdot \deg(\psi, 0)$이고, $\deg(\psi, 0)$은 $1$이나 $-1$이므로 양변에 이것을 곱하면 $\epsilon^2 = 1$이 되어 (3)의 식을 얻는다.

**(4).** $z \ne 0$이면 $|z|(z/|z|)^k$의 절댓값은 $|z|$이므로 $f_k$는 $\mathbb{S}^n$을 $\mathbb{S}^n$으로 보낸다. 같은 까닭으로 $z = 0$인 점에서도 연속이고, 다른 점에서는 분명하다. $y = (1, 0)$이라 하자($n = 1$이면 $y = 1$). $f_k(z, x) = y$이면 $x = 0$이고 $|z| = 1$이며 $z^k = 1$이다.

$k = 0$이면 $f_0$의 첫 성분은 $|z| \ge 0$이므로 $(-1, 0)$은 $f_0$의 값이 아니고, 구면 사이 사상의 사상도의 (3)에 의해 사상도는 $0$이다.

$k \ne 0$이라 하자. $z^k = 1$인 것은 $z^{|k|} = 1$인 것과 같으므로 [[roots-of-unity|1 의 n제곱근]]의 (1)에 의해 $y$의 역상은 $|k|$개의 점 $a = (c, 0)$, $c^k = 1$, $|c| = 1$이다. 이런 $a$에서 (3)을 쓴다. $W = \{(z, x) : z \ne 0\}$에서 $F(z, x) = (|z|^{1-k}z^k, x)$로 두자. 거듭제곱 $z^k$은 [[complex-derivative-rules|복소 미분의 법칙]]의 (4)에 의해 복소 미분가능하므로 실수의 뜻으로도 미분가능하고(아래 (6)의 첫 단락), $|z|^{1-k} = (z_1^2 + z_2^2)^{(1-k)/2}$도 $z \ne 0$에서 미분가능하므로 $F$는 미분가능하다. $a^\perp$의 기저로 $(ic, 0)$, $(0, e_1), \dots, (0, e_{n-1})$을 잡는다. 실수 $t$에서 $F(ce^{it}, 0) = (c^ke^{ikt}, 0) = (e^{ikt}, 0)$이므로 [[chain-rule-for-total-derivative|연쇄법칙]]에 의해 $DF(a)(ic, 0) = (ik, 0)$이고, $DF(a)(0, e_j) = (0, e_j)$이다. $k \ne 0$이므로 $DF(a)$는 $a^\perp$에서 단사이다. $c = c_1 + c_2i$이면 $(c_1, c_2)$와 $(-c_2, c_1)$을 열로 갖는 행렬식은 $1$이므로 첫째 행렬식은 $1$이고, 둘째 행렬식은 $(1, 0)$과 $(0, k)$를 열로 갖는 행렬식 $k$이다. 따라서 $\deg(f_k, a) = \operatorname{sgn} k$이고 국소 차수의 (2)에 의해 사상도는 $|k| \operatorname{sgn} k = k$이다.

**(5).** 브라우어 차수의 (4)에 의해 $f$의 [[regular-value-of-a-smooth-map|정칙값]] $y$가 있다. $a \in f^{-1}(y)$라 하고 $F : W \to \mathbb{R}^{n+1}$을 $f$의 $a$ 근방에서의 매끄러운 연장이라 하자. $T_a\mathbb{S}^n = a^\perp$이고([[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (1)) [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (1)에 의해 $v \in a^\perp$에서 $d_af(v) = DF(a)v$이다. $y$가 정칙값이므로 $d_af$는 전사이고, 두 공간의 차원이 같으므로 단사이다. (3)에 의해 $f$는 $a$에서 값을 고립시킨다. 경계의 방향의 (5)에 의해 $a^\perp$의 기저 $w$가 양의 기저인 것은 $\det[a\; w_1 \cdots w_n] > 0$일 때이고, 공역에서도 같으므로 (3)의 오른쪽은 $\operatorname{sgn} d_af$이다. $f^{-1}(y)$는 유한집합이므로 국소 차수의 (2)에 의해 사상도는 $\sum_{a \in f^{-1}(y)} \operatorname{sgn} d_af$이고, 이것이 브라우어 차수이다.

**(6).** *복소 미분과 국소 차수.* $\mathbb{C}$를 $\mathbb{R}^2$로 본다. $g$가 $z_0$에서 [[complex-derivative|복소 미분가능]]하고 $g'(z_0) = \alpha + \beta i$이면, $g(z_0 + h) - g(z_0) - g'(z_0)h$를 $h$로 나눈 것이 $h \to 0$일 때 $0$으로 가므로 $g$는 $z_0$에서 미분가능하고 전미분은 $h$를 $g'(z_0)h$로 보내는 선형사상이다. 그 행렬은 $\begin{pmatrix} \alpha & -\beta \\ \beta & \alpha \end{pmatrix}$이고 행렬식은 $|g'(z_0)|^2$이다. 따라서 $g'(z_0) \ne 0$이면 (2)에 의해 $\deg(g, z_0) = 1$이다.

*연속.* $\hat{p}$는 $\mathbb{S}^2 - \{e_3\}$에서 $S \circ p \circ S^{-1}$이므로 거기서 연속이다. 입체사영의 (2)에 의해 $S(z)$의 셋째 좌표는 $1 - 2/(|z|^2 + 1)$이고, 구면의 점 $x$와 $e_3$의 거리의 제곱은 $2 - 2x_3$이다. 그러므로 $S(z)$가 $e_3$에 가까운 것은 $|z|$가 큰 것과 같다. [[growth-of-complex-polynomial|복소 다항함수의 증가]]의 (1)의 (iii)에 의해 $|z|$가 충분히 크면 $|p(z)|$는 주어진 실수보다 크므로 $\hat{p}$는 $e_3$에서 연속이다.

*역상.* $p'$은 영함수가 아닌 복소 다항함수이므로 근이 유한 개이다. $w$를 $p'$의 근에서의 $p$의 값이 아닌 복소수라 하자. $p - w$는 차수가 $d$이므로 [[complex-factor-theorem|복소 인수 정리와 인수분해]]의 (4)에 의해 $p(z) - w = b(z - c_1) \cdots (z - c_d)$, $b \ne 0$이다. $j \ne k$이고 $c_j = c_k = c$이면 $p(z) - w$는 $(z - c)^2$과 어떤 다항함수의 곱이므로 곱의 법칙에 의해 $p'(c) = 0$이고 $p(c) = w$가 되어 $w$의 선택에 어긋난다. 그러므로 $c_1, \dots, c_d$는 서로 다르고, $p(z) = w$인 $z$는 이 $d$개이며 $p'(c_j) \ne 0$이다.

*사상도.* $\hat{p}(e_3) = e_3 \ne S(w)$이므로 $S(w)$의 $\hat{p}$에 의한 역상은 $S(c_1), \dots, S(c_d)$이다. $S$는 $\mathbb{R}^2$에서 $\mathbb{S}^2$의 열린집합으로의 위상동형사상이고 $\mathbb{R}^2$는 연결이므로 (차5)에 의해 $\deg(S, z)$는 $z$에 따르지 않는 수 $\eta \in \{1, -1\}$이다. $\hat{p} \circ S = S \circ p$의 $c_j$에서의 국소 차수를 두 가지로 계산하면 (차3)에 의해
$$
\deg(\hat{p}, S(c_j)) \cdot \eta = \eta \cdot \deg(p, c_j) = \eta
$$
이므로 $\deg(\hat{p}, S(c_j)) = 1$이다. 국소 차수의 (2)에 의해 사상도는 $d$이다.
:::

## 예시와 반례

:::example[두 바퀴 도는 함수의 둘레 값]
$n = 2$, $k = 2$이면 $f_2(z, x) = (z^2/|z|, x)$입니다. $(1, 0)$의 역상은 $(1, 0)$과 $(-1, 0)$이고 국소 차수는 모두 $1$입니다. 값을 북극 $(0, 1)$로 바꾸면 역상은 $(0, 1)$ 하나뿐이므로 그 점에서의 국소 차수는 $2$입니다. 이 점에서 $f_2$는 단사인 근방을 갖지 않습니다.
:::

:::example[미분이 가역이 아닌 점]
$\mathbb{R}^1$에서 $f(x) = x^3$과 $g(x) = x^2$은 모두 $0$에서 미분계수가 $0$이므로 (2)를 쓸 수 없습니다. 그런데도 두 함수는 $0$에서 값을 고립시키고, 국소 차수는 $1$과 $0$입니다. $f$는 위상동형사상이고 $x^3$과 $x$를 잇는 선분이 $x \ne 0$에서 $0$을 지나지 않기 때문입니다.
:::

:::counterexample[(6)은 대수학의 기본정리의 증명이 아니다]
사상도가 $d \ne 0$이면 $\hat{p}$는 전사이므로 $p$는 근을 갖습니다. 그러나 위의 증명은 $p - w$를 일차식으로 나눌 때 [[fundamental-theorem-of-algebra|대수학의 기본정리]]를 이미 썼습니다. 이 추론을 대수학의 기본정리의 새 증명이라고 하면 순환입니다. 역상을 세지 않고 $\hat{p}$를 $z^d$의 경우로 호모토피로 옮기면 순환을 피할 수 있습니다.
:::

## 확인 질문

:::check[상수 다항함수]
$p$가 상수함수이면 (6)의 꼴로 정한 $\hat{p}$는 어떻게 됩니까?

---

$p(z) = b$이면 $\hat{p}$는 $\mathbb{S}^2 - \{e_3\}$에서 값이 $S(b)$이고 $e_3$에서 값이 $e_3$입니다. $S(b) \ne e_3$이므로 연속이 아닙니다. $e_3$에서의 값을 $S(b)$로 고치면 상수함수가 되고 사상도는 $0$입니다.
:::

:::check[켤레를 취하면]
$z$를 $\overline{z}^{\,2}$으로 보내는 함수를 (6)처럼 구면으로 옮기면 사상도는 얼마입니까?

---

$-2$입니다. $w \ne 0$의 역상은 두 점이고, 켤레를 취하는 선형사상의 행렬식이 $-1$이므로 각 점에서 전미분의 행렬식은 음수입니다. 좌표가 주는 부호 $\eta$는 (6)의 증명에서처럼 지워집니다.
:::
