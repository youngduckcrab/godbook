---
title: 발산 정리의 예
title_en: Examples of the Divergence Theorem
aliases: [반구의 유량, 역제곱 벡터장과 발산 정리, 방향을 거꾸로 한 경계의 유량, flux through a hemisphere, inverse square field and the divergence theorem]
kind: proposition
field: real-analysis
msc: ["26B20"]
level: undergrad
summary: "상자와 원기둥에서 발산 정리의 양쪽을 따로 계산해 견준다. 반구처럼 닫히지 않은 곡면의 유량을 밑면을 덧대어 구하고, 원점에서 정의되지 않는 역제곱 벡터장은 발산이 0 인데도 구면의 유량이 4π 라는 것과 행렬식이 음수인 입방체에서 부호가 바뀌는 것을 증명한다."
requires: [real-number-arithmetic, standard-inner-product, norm-in-inner-product-space, determinant, open-set-in-metric-space, open-ball, euclidean-metric-on-rn, partial-derivative, closed-box-in-rn, riemann-integral-on-a-box, jordan-measurable-set, integral-over-a-jordan-measurable-set, curl-free-vector-field, cosine-and-sine, definition-of-pi, rules-for-k-times-continuously-differentiable-maps, vector-fields-and-forms, cube-in-rn, integral-of-a-form-over-a-cube, chain-of-cubes, polar-cylindrical-and-spherical-cubes, integral-in-spherical-coordinates, areas-of-closed-surfaces, boundary-of-a-cube, stokes-theorem, parametrized-region, divergence-theorem, divergence-theorem-on-familiar-regions]
proof: full
sources:
  - ref: guichard-calculus-online
    loc: "16.9 The Divergence Theorem, Example 16.9.2, Example 16.9.3, Exercises 16.9.1–16.9.3, 16.9.6, 16.9.7; 16.7 Surface Integrals, Exercises 16.7.8, 16.7.12"
    checked: original
    note: "정육면체와 원기둥에서 겉면의 유량과 안쪽의 적분을 모두 계산하는 두 예가 있고, (1)과 (2)는 상자의 크기와 반지름과 벡터장이 다른 같은 종류의 계산이다. Exercise 16.9.7 의 벡터장은 (2)의 것과 첫 성분이 같은 꼴이다. Exercise 16.9.6 은 반공의 겉면, Exercise 16.7.12 는 중심에서 뻗는 벡터장의 정육면체 위의 유량을 다룬다. Exercises 16.9.2, 16.9.3 은 상자와 단위 정육면체, Exercise 16.9.1 은 원기둥에서 같은 종류의 계산을 시킨다. (1)의 벡터장은 Exercise 16.7.8 이 그래프 곡면 위에서 적분하는 ⟨xy, yz, zx⟩ 와 같다."
  - ref: sadun-differential-forms
    loc: "1. Forms on Rn, 6절 Integration on oriented manifolds, Exercise 11 (p.11); 2. Stokes' Theorem, 2절 뒤의 Exercises 6, 8 (p.16)"
    checked: original
    note: "Exercise 6 의 힌트는 윗반구에 다른 곡면을 덧대어 3차원 도형의 경계로 만들라는 것으로, (3)과 같은 방법이다. Exercise 8 은 (4)의 유량 형식이 닫혔지만 완전하지 않다는 것을 보이게 한다. 1장의 Exercise 11 은 단위 구면 위에서 x dy∧dz + y dz∧dx + z dx∧dy 의 적분을 구하게 하며, r = 1 이면 (4)의 (ii)와 같은 적분이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\operatorname{div}$와 유량 형식 ${\operatorname{fl}_F}$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 사슬과 "적분이 같다"는 [[chain-of-cubes|입방체 사슬]], $\partial c$와 면은 [[boundary-of-a-cube|입방체의 경계]], "$c$가 $G$를 매개한다"는 [[parametrized-region|입방체가 매개하는 영역]]의 것이다. $z_{p,r,h}$와 $b_{p,r}$은 [[polar-cylindrical-and-spherical-cubes|원판, 원기둥, 공, 원환면의 입방체]], 구면 입방체 $s_{p,r}$은 [[areas-of-closed-surfaces|구면과 원환면의 넓이]]의 것이다. 연속미분가능한 벡터장은 [[curl-free-vector-field|회전이 없는 벡터장]]의 것이고, $\lVert \cdot \rVert$는 [[norm-in-inner-product-space|노름]], $\pi$는 [[definition-of-pi|원주율]], 열린집합은 [[open-set-in-metric-space]]의 것이다. $r > 0$이다.

1. (상자) $T = \{x \in \mathbb{R}^3 : 0 \le x_1 \le 1,\ 0 \le x_2 \le 2,\ 0 \le x_3 \le 3\}$이고 $F(x) = (x_1x_2, x_2x_3, x_3x_1)$이면
   $$
   \int_T \operatorname{div} F = \int_{\partial i_T} {\operatorname{fl}_F} = 18
   $$
   이다. 여기서 $i_T$는 포함 입방체이고, 유량은 $x_1 = 1$, $x_2 = 2$, $x_3 = 3$인 세 면에서 차례로 $6$, $9$, $3$이며 나머지 세 면에서 $0$이다.
2. (원기둥) $Z$가 $z = z_{0,2,3}$의 상이고 $F(x) = (x_1x_2^2,\ x_1^2x_2,\ x_3)$이면
   $$
   \int_Z \operatorname{div} F = \int_{\partial z} {\operatorname{fl}_F} = 36\pi
   $$
   이다. 유량은 옆면에서 $24\pi$, 윗면에서 $12\pi$, 아랫면에서 $0$이다.
3. (윗반구에 밑면을 덧대기) $\eta$를 $b_{0,r}$을 $0 \le t_3$인 점의 상자로 제한한 $3$-입방체, $B = C(0, r) \subseteq \mathbb{R}^2$이라 하자. $\eta$는 반공 $K = \{x \in \mathbb{R}^3 : \lVert x \rVert \le r,\ 0 \le x_3\}$을 매개한다. $\eta_1^+$의 상은 윗반구 $\{x \in \mathbb{R}^3 : \lVert x \rVert = r,\ 0 \le x_3\}$이다. $F$가 $K$를 포함하는 열린집합 위의 연속미분가능한 벡터장이면
   $$
   \begin{aligned}
   \int_{\eta_1^+} {\operatorname{fl}_F} &= \int_K \operatorname{div} F \\
   &\quad + \int_B F_3((y_1, y_2, 0))\,dy
   \end{aligned}
   $$
   이다. 특히 $F(x) = (x_2x_3,\ x_1x_3,\ 1 + x_1^2)$이면 이 값은 $\pi r^2 + \frac{1}{4}\pi r^4$이다.
4. (특이점이 있는 벡터장) $U = \mathbb{R}^3 - \{0\}$이고 $x \in U$에서 $F(x) = \lVert x \rVert^{-3}x$라 하자.
   - (i) $F$는 연속미분가능하고 $U$에서 $\operatorname{div} F = 0$이다.
   - (ii) $\int_{s_{0,r}} {\operatorname{fl}_F} = 4\pi$이다. 이 값은 $r$에 따르지 않는다.
   - (iii) $A$가 두 번 연속미분가능한 $3$-입방체 사슬이고 그 상이 $U$에 포함되면 $\int_{\partial A} {\operatorname{fl}_F} = 0$이고, $\partial A$와 $s_{0,r}$의 적분은 같지 않다.
5. (방향을 거꾸로 한 입방체) $c' : T \to \mathbb{R}^n$이 두 번 연속미분가능한 $n$-입방체이고 $\operatorname{Int} T$에서 단사이며 $\operatorname{Int} T$의 모든 점에서 $\det\,[Dc'(t)] < 0$이라 하자. $G = c'(T)$이고 $F$가 $G$를 포함하는 열린집합 위의 연속미분가능한 벡터장이면
   $$
   \int_{\partial c'} {\operatorname{fl}_F} = -\int_G \operatorname{div} F
   $$
   이다.
:::

:::english
Here $r > 0$.

1. (Box) For $T = \{x \in \mathbb{R}^3 : 0 \le x_1 \le 1,\ 0 \le x_2 \le 2,\ 0 \le x_3 \le 3\}$ and $F(x) = (x_1x_2, x_2x_3, x_3x_1)$, $\int_T \operatorname{div} F = \int_{\partial i_T} {\operatorname{fl}_F} = 18$. The fluxes through the faces $x_1 = 1$, $x_2 = 2$, $x_3 = 3$ are $6$, $9$, $3$, and those through the other three faces are $0$.
2. (Cylinder) For the image $Z$ of $z = z_{0,2,3}$ and $F(x) = (x_1x_2^2, x_1^2x_2, x_3)$, $\int_Z \operatorname{div} F = \int_{\partial z} {\operatorname{fl}_F} = 36\pi$. The flux is $24\pi$ through the side, $12\pi$ through the top and $0$ through the bottom.
3. (Closing up a hemisphere) Let $\eta$ be the restriction of $b_{0,r}$ to the box of points with $0 \le t_3$ and $B = C(0, r) \subseteq \mathbb{R}^2$. Then $\eta$ parametrizes the half ball $K = \{x \in \mathbb{R}^3 : \lVert x \rVert \le r,\ 0 \le x_3\}$, and the image of $\eta_1^+$ is the upper hemisphere. For a continuously differentiable vector field $F$ on an open set containing $K$, $\int_{\eta_1^+} {\operatorname{fl}_F} = \int_K \operatorname{div} F + \int_B F_3((y_1, y_2, 0))\,dy$. For $F(x) = (x_2x_3, x_1x_3, 1 + x_1^2)$ this is $\pi r^2 + \frac{1}{4}\pi r^4$.
4. (A field with a singularity) Let $U = \mathbb{R}^3 - \{0\}$ and $F(x) = \lVert x \rVert^{-3}x$ on $U$. (i) $F$ is continuously differentiable and $\operatorname{div} F = 0$ on $U$. (ii) $\int_{s_{0,r}} {\operatorname{fl}_F} = 4\pi$, independently of $r$. (iii) If $A$ is a twice continuously differentiable chain of $3$-cubes with image contained in $U$, then $\int_{\partial A} {\operatorname{fl}_F} = 0$, and $\partial A$ and $s_{0,r}$ do not have the same integrals.
5. (Reversed cube) Let $c' : T \to \mathbb{R}^n$ be a twice continuously differentiable $n$-cube, injective on $\operatorname{Int} T$ with $\det\,[Dc'(t)] < 0$ there, and let $G = c'(T)$. For a continuously differentiable vector field $F$ on an open set containing $G$, $\int_{\partial c'} {\operatorname{fl}_F} = -\int_G \operatorname{div} F$.
:::

## 직관

(1)과 (2)는 정리가 맞는지 눈으로 확인하는 계산입니다. 겉면의 계산은 면마다 따로 해야 하지만 안쪽의 계산은 한 번이면 됩니다.

(3)은 정리를 요령 있게 쓰는 본보기입니다. 윗반구는 속이 있는 도형의 겉면 전체가 아니라서 발산 정리를 바로 쓸 수 없습니다. 밑바닥에 평평한 원판을 대어 그릇을 닫으면 반공의 겉면이 됩니다. 발산이 $0$인 흐름이라면 그릇 밑으로 들어온 것이 모두 둥근 지붕으로 나가므로, 구부러진 지붕의 유량을 평평한 밑바닥에서 구할 수 있습니다.

(4)의 벡터장은 원점에 놓인 수도꼭지에서 물이 사방으로 뿜어 나오는 모습입니다. 수도꼭지가 아닌 곳에서는 물이 새로 생기지 않으므로 발산이 $0$입니다. 그러나 수도꼭지를 감싼 구면으로는 늘 같은 양이 나갑니다. 발산 정리를 공 전체에 쓸 수 없는 것은 원점에서 벡터장이 정의되지 않기 때문입니다.

## 증명

:::idea
(1)–(3)은 알려진 영역의 발산 정리에 식을 넣고 계산한다. (4)의 (iii)은 스토크스 정리로 얻은 $0$과 구면에서 직접 계산한 $4\pi$를 견준다.
:::

:::hint
- (3): 반공의 입방체에서 $t_3 = 0$인 면은 무엇인가? 그 면의 부호는?
- (5): 부호를 고친 입방체에 발산 정리를 쓴다.
:::

:::proof
**1의 증명.** $\operatorname{div} F = x_2 + x_3 + x_1$이다. $T$의 부피는 $6$이고 $x_1$, $x_2$, $x_3$의 적분은 차례로 $6 \cdot \frac{1}{2}$, $6 \cdot 1$, $6 \cdot \frac{3}{2}$이므로 합은 $18$이다. $\partial i_T$ 위의 적분이 이것과 같다는 것은 [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (1)이다. 포함 입방체의 면 벡터는 $N_i = e_i$이므로 입방체가 매개하는 영역의 (4)의 (iii)에 의해 $i$번째 면의 유량은 $F_i$의 적분이다. $x_1 = 1$에서 $\int x_2 = 3 \cdot 2 = 6$, $x_2 = 2$에서 $\int 2x_3 = 2 \cdot \frac{9}{2} = 9$, $x_3 = 3$에서 $\int 3x_1 = 3 \cdot 2 \cdot \frac{1}{2} = 3$이고, $x_i = 0$에서는 $F_i = 0$이다.

**2의 증명.** $\operatorname{div} F = x_2^2 + x_1^2 + 1$이고 $z$의 행렬식은 $t_1$이므로
$$
\begin{aligned}
&\int_Z \operatorname{div} F \\
&\quad = 3 \cdot 2\pi\int_0^2 (\rho^2 + 1)\rho\,d\rho \\
&\quad = 6\pi(4 + 2) = 36\pi
\end{aligned}
$$
이다. 상자, 공, 원기둥, 원환면의 발산 정리의 (4)의 세 항을 계산한다. 옆면에서 $x_1 = 2\cos s_1$, $x_2 = 2\sin s_1$이므로 $F_1\cos s_1 + F_2\sin s_1 = 16\cos^2 s_1\sin^2 s_1 = 2(1 - \cos 4s_1)$이고, $r = 2$를 곱해 적분하면 $2 \cdot 3 \cdot 4\pi = 24\pi$이다. 윗면에서 $F_3 = 3$이므로 $3 \cdot 4\pi = 12\pi$이고, 아랫면에서 $F_3 = 0$이다.

**3의 증명.** $b_{0,r}$은 두 번 연속미분가능하고 안쪽에서 단사이며 행렬식이 안쪽에서 양수이다. $\eta$의 정의역의 내부는 $b_{0,r}$의 정의역의 내부에 포함되므로 $\eta$는 자기의 상을 매개한다. $b_{0,r}(t)$의 셋째 좌표가 $t_1\sin t_3$이므로 $0 \le t_3$인 점의 값은 $K$에 든다. 거꾸로 $K$의 점은 $b_{0,r}(t)$ 꼴이고, $t_3 < 0$이면 $t_1\sin t_3 \ge 0$에서 $t_1 = 0$, 곧 그 점은 $0 = \eta(0, 0, 0)$이다. 그래서 $\eta$의 상은 $K$이고, $t_1 = r$로 두면 $\eta_1^+$의 상이 적힌 것과 같다.

$\eta_1^-$는 상수이고, $\eta_2^+ = \eta_2^-$이며, $\eta_3^+(s) = s_1e_3$은 $s_2$에 따르지 않는다. [[boundary-of-a-cube|입방체의 경계]]의 (6)에 의해 $\partial\eta$와 $\eta_1^+ - \eta_3^-$의 적분이 같다. $\eta_3^-(s) = (s_1\cos s_2, s_1\sin s_2, 0)$은 원기둥의 아랫면과 같은 입방체이므로 그 위의 유량은 $\int_B F_3((y_1, y_2, 0))\,dy$이다([[areas-of-closed-surfaces|구면과 원환면의 넓이]]의 (6)의 (ii), 원판, 원기둥, 공, 원환면의 입방체의 (5)). [[divergence-theorem|발산 정리]]의 (2)를 쓰고 옮긴다. 마지막 벡터장은 $\operatorname{div} F = 0$이고
$$
\begin{aligned}
&\int_B (1 + y_1^2)\,dy \\
&= \pi r^2 + \int_0^r \rho^3\,d\rho \int_0^{2\pi} \cos^2\theta\,d\theta \\
&= \pi r^2 + \frac{1}{4}\pi r^4
\end{aligned}
$$
이다.

**4의 증명.** (i) $\lVert x \rVert^{-3}$은 $U$에서 연속미분가능하고 $\partial_i(\lVert x \rVert^{-3}) = -3x_i\lVert x \rVert^{-5}$이다. 그래서
$$
\begin{aligned}
&\operatorname{div} F(x) \\
&\quad = 3\lVert x \rVert^{-3} - 3\lVert x \rVert^{-5}\sum_{i=1}^{3} x_i^2 \\
&\quad = 0
\end{aligned}
$$
이다. (ii) 구면의 점 $x = r\,y(t)$에서 $\langle F(x), y(t) \rangle = r^{-3} \cdot r = r^{-2}$이므로 상자, 공, 원기둥, 원환면의 발산 정리의 (3)의 (i)과 [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (2)에 의해 유량은 $r^2 \cdot r^{-2} \cdot 4\pi = 4\pi$이다. (iii) $d({\operatorname{fl}_F}) = (\operatorname{div} F)\,dx_1 \wedge dx_2 \wedge dx_3 = 0$이므로 [[stokes-theorem|스토크스 정리]]의 (1)에 의해 $\int_{\partial A} {\operatorname{fl}_F} = 0$이다. $\partial A$와 $s_{0,r}$의 적분이 같다면, $U$가 두 상을 모두 포함하므로 입방체 사슬의 (5)에 의해 $0 = 4\pi$가 되어 모순이다.

**5의 증명.** 입방체가 매개하는 영역의 (3)의 (ii)의 $c = c' \circ \varphi$는 $G$를 매개하고 $\int_{\partial c} {\operatorname{fl}_F} = -\int_{\partial c'} {\operatorname{fl}_F}$이다. $c$에 발산 정리의 (1)을 쓴다.
:::

## 예시와 반례

:::example[원점을 둘러싼 공껍질에서 역제곱 벡터장]
(4)의 $F$는 공껍질 $K = \{x : 1 \le \lVert x \rVert \le 2\}$를 포함하는 $U$에서 연속미분가능합니다. [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (3)의 (iii)에 의해 바깥 구면의 유량에서 안쪽 구면의 유량을 뺀 값이 $\int_K 0 = 0$이어야 합니다. (4)의 (ii)에 의해 $4\pi - 4\pi = 0$이므로 맞습니다. 공껍질의 경계는 원점을 두 번 둘러싸지만 부호가 반대입니다.
:::

:::counterexample[역제곱 벡터장과 원점이 든 공에서 깨지는 가정]
(4)의 $F$에 대해 공 $C(0, r)$에서 발산 정리를 형식적으로 쓰면 왼쪽은 "$0$의 적분"이고 오른쪽은 $4\pi$입니다. 깨진 가정은 $F$가 공을 포함하는 열린집합에서 연속미분가능하다는 것입니다. 원점에서 $F$의 값을 아무렇게나 정해도, 원점 가까이에서 $\lVert F(x) \rVert = \lVert x \rVert^{-2}$이 얼마든지 커지므로 연속으로 만들 수 없습니다.
:::

## 확인 질문

:::check[(3)의 마지막 벡터장에서 밑면을 원판이 아닌 다른 곡면으로 덧대면 답이 달라지는가?]
윗반구의 유량은 밑면을 무엇으로 고르는지와 상관없이 정해진 수입니다. 가장자리가 같은 다른 곡면을 덧댄 것이 어떤 영역을 매개하는 입방체의 겉면이 되고, 발산이 $0$인 $F$에 발산 정리를 쓰면, 그 곡면의 유량도 같은 값이어야 합니다. 원판을 고르는 까닭은 거기서 $F_3$만 적분하면 되기 때문입니다.
:::

:::check[(5)에서 n = 1, c'(te_1) = -te_1, T = {te_1 : 0 ≤ t ≤ 1} 이면 양쪽은 얼마인가?]
$G = \{xe_1 : -1 \le x \le 0\}$이고 $f(x) = F_1(xe_1)$로 쓰면 왼쪽은 $c'$의 끝점의 값에서 시작점의 값을 뺀 $f(-1) - f(0)$입니다. 오른쪽은 $-\int_{-1}^0 f'(x)\,dx = -(f(0) - f(-1))$이라 같습니다.
:::
