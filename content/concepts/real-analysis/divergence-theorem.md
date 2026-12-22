---
title: 발산 정리
title_en: The Divergence Theorem
aliases: [가우스 정리, 가우스의 발산 정리, 부분적분의 다변수 꼴, divergence theorem, Gauss's theorem, integration by parts in several variables]
kind: theorem
field: real-analysis
msc: ["26B20", "58C35"]
level: undergrad
summary: "입방체가 매개하는 영역에서 발산을 적분한 값은 그 입방체의 경계 위의 유량과 같다. 경계를 적분이 같은 다른 사슬로 바꿀 수 있고, 부분적분의 여러 꼴이 따라 나온다. 1차원에서는 미적분의 기본정리, 2차원에서는 그린 정리의 식과 같다는 것을 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, derivative, continuous-function, continuously-differentiable, riemann-integral, fundamental-theorem-of-calculus-first-form, derivative-and-monotonicity, standard-basis, standard-inner-product, cross-product, open-set-in-metric-space, euclidean-metric-on-rn, rn-identifications-and-concatenation, partial-derivative, continuously-differentiable-map, closed-box-in-rn, jordan-measurable-set, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, change-of-variables-with-degenerate-boundary, chain-of-curves, vector-field-and-line-integral, curl-free-vector-field, simple-regions-in-the-plane, green-theorem, cosine-and-sine, definition-of-pi, differential-form, forms-on-r3-and-cross-product, vector-fields-and-forms, cube-in-rn, integral-of-a-form-over-a-cube, chain-of-cubes, integrals-over-cubes-and-known-integrals, polar-cylindrical-and-spherical-cubes, boundary-of-a-cube, boundary-of-a-boundary, stokes-theorem, parametrized-region]
proof: full
sources:
  - ref: guichard-calculus-online
    loc: "16.9 The Divergence Theorem, 첫머리, Theorem 16.9.1 과 그 증명, Exercises 16.9.9–16.9.11"
    checked: original
    note: "정리의 가정을 'Under suitable conditions' 라고만 적고, 세 좌표의 어느 순서로도 반복 적분할 수 있는 공간의 영역에서 증명한다. 이 항목은 ℝⁿ 에서 입방체가 매개하는 영역으로 진술하고 스토크스 정리에서 얻으므로 가정과 증명이 다르다. (4)의 (ii)는 Exercise 16.9.10, 확인 질문의 상수 벡터장은 Exercise 16.9.11 과 같은 사실이다. 절의 첫머리는 그린 정리를 평면의 발산으로 쓴 식 (16.5.2)를 되짚고 거기서 이 정리로 넘어간다. (1)의 n = 2 인 등식이 그 식에 해당한다."
  - ref: liu-zhang-change-of-variables
    loc: "2. Integral over hypersurface, Theorem 2.1 (p.2–3)"
    checked: original
    note: "조각마다 연속미분가능한 경계를 갖는 유계 열린집합과 바깥 단위 법벡터로 정리를 진술하고, 증명은 모든 좌표 방향에서 두 그래프 사이의 영역인 경우에 한다."
  - ref: sadun-differential-forms
    loc: "2. Stokes' Theorem, 2절 뒤의 Exercises 2–4 (p.16)"
    checked: original
    note: "형식의 스토크스 정리에서 유량, 미적분의 기본정리, 그린 정리를 읽어 내게 하는 연습문제이다. (1)과 (5)의 길이 이것이다."
  - ref: chen-napkin
    loc: "Integrating differential forms 장, Back to Earth: A comparison to what you learned in vector calculus 절, tex/diffgeo/stokes.tex:801–809, 811–830"
    checked: original
    note: "스토크스 정리의 특별한 경우 여섯을 늘어놓으며 n = 3 의 마지막 것을 발산 정리라 부른다. 그 앞에서 외미분을 두 번 하면 0 이라는 것의 한 경우로 컬의 유량이 0 이라고 적는데, (4)의 (ii)가 그것을 경계 사슬에서 말한 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $c : T \to \mathbb{R}^n$은 $G$를 매개하는 입방체([[parametrized-region|입방체가 매개하는 영역]])이고 $U$는 $G$를 포함하는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이다. 연속미분가능한 벡터장은 [[curl-free-vector-field|회전이 없는 벡터장]], 유량 형식 ${\operatorname{fl}_F}$와 $\operatorname{div}$, $\operatorname{grad}$, $\operatorname{curl}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다. 사슬 위의 적분과 "적분이 같다"는 [[chain-of-cubes|입방체 사슬]], 사슬 $\partial c$는 [[boundary-of-a-cube|입방체의 경계]], $\int_G$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 것이다. $e_i$는 [[standard-basis|표준기저]]의 원소이고, 함수와 사상의 합, 곱, 내적, [[cross-product|외적]]은 점마다 한다.

1. (발산 정리) $F$가 $U$ 위의 연속미분가능한 벡터장이면
   $$
   \int_G \operatorname{div} F = \int_{\partial c} {\operatorname{fl}_F}
   $$
   이다.
2. (경계를 다른 사슬로) $A$가 $\partial c$와 적분이 같은 $(n - 1)$-입방체 사슬이고 $A$의 상이 $U$에 포함되면, (1)의 $F$에 대하여
   $$
   \int_G \operatorname{div} F = \int_A {\operatorname{fl}_F}
   $$
   이다. $A$의 상이 $G$의 부분집합일 필요는 없다.
3. (부분적분) $u, v : U \to \mathbb{R}$가 연속미분가능한 함수, $F$가 $U$ 위의 연속미분가능한 벡터장, $i \in \{1, \dots, n\}$이라 하자.
   - (i) $\int_G \partial_iu = \int_{\partial c} u\,{\operatorname{fl}_{e_i}}$이다.
   - (ii)
     $$
     \begin{aligned}
     &\int_G u\,\partial_iv \\
     &\ = \int_{\partial c} uv\,{\operatorname{fl}_{e_i}} - \int_G v\,\partial_iu
     \end{aligned}
     $$
     이다.
   - (iii)
     $$
     \begin{aligned}
     &\int_G u\operatorname{div} F \\
     &\ = \int_{\partial c} u\,{\operatorname{fl}_F} \\
     &\qquad - \int_G \langle \operatorname{grad} u, F \rangle
     \end{aligned}
     $$
     이다.
4. (컬) $n = 3$이고 $F$, $H$가 $U$ 위의 연속미분가능한 벡터장이라 하자.
   - (i)
     $$
     \begin{aligned}
     &\int_G \bigl(\langle \operatorname{curl} F, H \rangle \\
     &\qquad - \langle F, \operatorname{curl} H \rangle\bigr) \\
     &\quad = \int_{\partial c} {\operatorname{fl}_{F \times H}}
     \end{aligned}
     $$
     이다. 특히 $i \in \{1, 2, 3\}$에서 $\operatorname{curl} F$의 $i$번째 성분을 $G$에서 적분한 값은 $\int_{\partial c} {\operatorname{fl}_{F \times e_i}}$이다.
   - (ii) $\int_{\partial c} {\operatorname{fl}_{\operatorname{curl} F}} = 0$이다.
5. (낮은 차원에서 이미 아는 정리)
   - (i) $n = 1$이고 $T = \{te_1 : a \le t \le b\}$라 하자. $\alpha$, $\beta$를 $c(ae_1) = \alpha e_1$, $c(be_1) = \beta e_1$인 실수라 하면 $\alpha < \beta$이고 $G = \{xe_1 : \alpha \le x \le \beta\}$이다. $f(x) = F_1(xe_1)$로 두면 (1)의 등식은
     $$
     \int_\alpha^\beta f'(x)\,dx = f(\beta) - f(\alpha)
     $$
     이다.
   - (ii) $n = 2$이고 $\Gamma$가 입방체의 경계의 (5)에서 $c$로 만든 닫힌 곡선열이라 하자. $H = (-F_2, F_1)$로 두면 (1)의 등식은
     $$
     \int_\Gamma H = \int_G (\partial_1H_2 - \partial_2H_1)
     $$
     이고, 이것은 [[green-theorem|그린 정리]]의 (3)과 같은 꼴의 식이다. 여기에 더해 $G$가 어떤 자료의 [[simple-regions-in-the-plane|세로 단순 영역]]이거나 가로 단순 영역이고 $\Gamma'$이 그 자료의 경계 곡선열이면, $U$ 위의 연속미분가능한 모든 벡터장 $H$에서 $\int_\Gamma H = \int_{\Gamma'} H$이다.
:::

:::english
Let $c : T \to \mathbb{R}^n$ be a cube that parametrizes $G$, and let $U \subseteq \mathbb{R}^n$ be an open set containing $G$.

1. (Divergence theorem) If $F$ is a continuously differentiable vector field on $U$, then $\int_G \operatorname{div} F = \int_{\partial c} {\operatorname{fl}_F}$.
2. (Replacing the boundary) If $A$ is a chain of $(n-1)$-cubes with the same integrals as $\partial c$ and its image is contained in $U$, then $\int_G \operatorname{div} F = \int_A {\operatorname{fl}_F}$ for $F$ as in (1). The image of $A$ need not be contained in $G$.
3. (Integration by parts) Let $u, v : U \to \mathbb{R}$ and the vector field $F$ on $U$ be continuously differentiable and $i \in \{1, \dots, n\}$. (i) $\int_G \partial_iu = \int_{\partial c} u\,{\operatorname{fl}_{e_i}}$. (ii) $\int_G u\,\partial_iv = \int_{\partial c} uv\,{\operatorname{fl}_{e_i}} - \int_G v\,\partial_iu$. (iii) $\int_G u\operatorname{div} F = \int_{\partial c} u\,{\operatorname{fl}_F} - \int_G \langle \operatorname{grad} u, F \rangle$.
4. (Curl) Let $n = 3$ and let $F$, $H$ be continuously differentiable vector fields on $U$. (i) $\int_G (\langle \operatorname{curl} F, H \rangle - \langle F, \operatorname{curl} H \rangle) = \int_{\partial c} {\operatorname{fl}_{F \times H}}$; in particular the integral over $G$ of the $i$-th component of $\operatorname{curl} F$ is $\int_{\partial c} {\operatorname{fl}_{F \times e_i}}$. (ii) $\int_{\partial c} {\operatorname{fl}_{\operatorname{curl} F}} = 0$.
5. (Low dimensions) (i) Let $n = 1$ and $T = \{te_1 : a \le t \le b\}$, and write $c(ae_1) = \alpha e_1$, $c(be_1) = \beta e_1$. Then $\alpha < \beta$, $G = \{xe_1 : \alpha \le x \le \beta\}$, and with $f(x) = F_1(xe_1)$ the equation in (1) is $\int_\alpha^\beta f'(x)\,dx = f(\beta) - f(\alpha)$. (ii) Let $n = 2$, let $\Gamma$ be the closed chain of curves made from $c$ in (5) of the boundary of a cube, and put $H = (-F_2, F_1)$. The equation in (1) is $\int_\Gamma H = \int_G (\partial_1H_2 - \partial_2H_1)$, the same formula as in (3) of Green's theorem. If moreover $G$ is a vertically or horizontally simple region given by some data and $\Gamma'$ is the boundary chain of those data, then $\int_\Gamma H = \int_{\Gamma'} H$ for every continuously differentiable vector field $H$ on $U$.
:::

## 직관

방 안의 공기를 생각해 봅시다. 방의 곳곳에서 공기가 얼마나 불어나는지를 모두 더하면, 벽을 뚫고 나간 공기의 양과 같아야 합니다. 발산은 한 점에서 불어나는 정도이고 유량은 벽을 지나 나가는 양입니다. 발산 정리는 이 두 셈이 같다고 말합니다.

증명은 짧습니다. 발산과 유량은 유량 형식 ${\operatorname{fl}_F}$라는 하나의 형식에 들어 있습니다. ${\operatorname{fl}_F}$를 외미분하면 발산이 나오고, 경계에서 적분하면 유량이 나옵니다. 그래서 [[stokes-theorem|스토크스 정리]]를 그대로 읽으면 됩니다. $G$를 매개하는 입방체의 조건 가운데 단사와 양수인 행렬식은 형식의 적분 $\int_c$를 집합 $G$ 위의 보통의 적분으로 바꾸는 데 쓰이고, 두 번 연속미분가능하다는 것은 스토크스 정리에 쓰입니다.

(2)는 실제로 계산할 때 쓰는 꼴입니다. 공을 매개하는 입방체의 경계에는 면이 여섯 개 있지만 적분에는 구면 하나만 남습니다. (3)은 곱의 미분법에 발산 정리를 쓴 것으로, 구간에서 부분적분할 때 양 끝점의 값이 나오던 자리에 경계 위의 적분이 나옵니다.

## 증명

:::idea
${\operatorname{fl}_F}$의 외미분은 발산에 $dx_1 \wedge \cdots \wedge dx_n$을 붙인 것이다. 스토크스 정리를 $c$와 ${\operatorname{fl}_F}$에 쓰고, $c$ 위의 적분을 $G$ 위의 적분으로 읽는다.
:::

:::hint
- (3)의 (i)은 어떤 벡터장에 (1)을 쓴 것인가?
- (4)의 (ii)에서 $F$는 한 번만 미분할 수 있어서 $\operatorname{curl} F$의 발산을 말할 수 없다. ${\operatorname{fl}_{\operatorname{curl} F}}$가 어떤 형식의 외미분인지 본다.
:::

:::proof
**1의 증명.** ${\operatorname{fl}_F}$는 $U$ 위의 연속미분가능한 $(n - 1)$-형식이고 그 외미분은 $(\operatorname{div} F)\,dx_1 \wedge \cdots \wedge dx_n$이며 $\operatorname{div} F$는 연속이다([[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 (1)의 (ii), (3)). $c$는 두 번 연속미분가능하므로 [[parametrized-region|입방체가 매개하는 영역]]의 (2)와 [[stokes-theorem|스토크스 정리]]의 (1)에 의해
$$
\begin{aligned}
&\int_G \operatorname{div} F \\
&\quad = \int_c (\operatorname{div} F)\,dx_1 \wedge \cdots \wedge dx_n \\
&\quad = \int_c d({\operatorname{fl}_F}) = \int_{\partial c} {\operatorname{fl}_F}
\end{aligned}
$$
이다.

**2의 증명.** $\partial c$의 상은 $G$에 포함되므로([[boundary-of-a-cube|입방체의 경계]]의 (3)) $U$는 두 사슬의 상을 모두 포함한다. ${\operatorname{fl}_F}$는 $U$ 위의 연속인 형식이므로 [[chain-of-cubes|입방체 사슬]]의 (5)에 의해 $\int_{\partial c} {\operatorname{fl}_F} = \int_A {\operatorname{fl}_F}$이고, (1)을 쓴다.

**3의 증명.** $w : U \to \mathbb{R}$가 연속미분가능하면 $we_i$는 연속미분가능한 벡터장이고 $\operatorname{div}(we_i) = \partial_iw$이며 ${\operatorname{fl}_{we_i}} = w\,{\operatorname{fl}_{e_i}}$이다(벡터장과 형식: 그래디언트, 컬, 발산의 (1)의 (iii)). $w = u$로 두고 (1)을 쓰면 (i)이다. $w = uv$로 두면 $\partial_i(uv) = u\,\partial_iv + v\,\partial_iu$이고, 두 항은 $G$에서 연속이므로 따로 적분할 수 있어([[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (5), [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (1)) (ii)가 나온다. $uF$에 (1)을 쓰고 $\operatorname{div}(uF) = u\operatorname{div} F + \langle \operatorname{grad} u, F \rangle$(같은 항목의 (7)의 (ii))와 ${\operatorname{fl}_{uF}} = u\,{\operatorname{fl}_F}$를 넣으면 (iii)이다.

**4의 증명.** (i) $F \times H$는 연속미분가능한 벡터장이고 그 발산은 $\langle \operatorname{curl} F, H \rangle - \langle F, \operatorname{curl} H \rangle$이므로(같은 항목의 (7)의 (iv)) (1)을 쓴다. $H$가 상수 $e_i$이면 $\operatorname{curl} H = 0$이다. (ii) 같은 항목의 (4)에 의해 ${\operatorname{fl}_{\operatorname{curl} F}} = d({\operatorname{wk}_F})$이고 ${\operatorname{wk}_F}$는 연속미분가능하다. $\partial c$는 두 번 연속미분가능한 $2$-입방체 사슬이므로(입방체의 경계의 (1)) 스토크스 정리의 (1)과 [[boundary-of-a-boundary|경계의 경계]]의 (3)에 의해
$$
\int_{\partial c} d({\operatorname{wk}_F}) = \int_{\partial(\partial c)} {\operatorname{wk}_F} = 0
$$
이다.

**5의 증명.** (i) $c$의 확장을 $te_1$에서 $u(t)e_1$로 쓰면 $u$는 $[a, b]$를 포함하는 어떤 열린구간에서 연속미분가능하고, $a < t < b$에서 $u'(t) = \det\,[Dc(te_1)] > 0$이다. [[change-of-variables-with-degenerate-boundary|안쪽에서만 단사인 변수 바꾸기]]의 (5)에 의해 $u$는 $[a, b]$에서 순증가이거나 순감소인데 $u' > 0$인 점이 있으므로 순증가이고, $\alpha = u(a) < u(b) = \beta$이며 $G = \{xe_1 : \alpha \le x \le \beta\}$이다. $\operatorname{div} F(xe_1) = \partial_1F_1(xe_1) = f'(x)$이므로 왼쪽은 [[integrals-over-cubes-and-known-integrals|입방체 위의 적분과 이미 아는 적분]]의 (4)에 의해 $\int_\alpha^\beta f'(x)\,dx$이다. $\partial c = c(be_1) - c(ae_1)$이고 ${\operatorname{fl}_F} = F_1$이므로 오른쪽은 $f(\beta) - f(\alpha)$이다. 이 등식은 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)이기도 하다.

(ii) 벡터장과 형식: 그래디언트, 컬, 발산의 (1)의 (iv)에 의해 ${\operatorname{fl}_F} = {\operatorname{wk}_H}$이므로 입방체의 경계의 (5)에 의해 $\int_{\partial c} {\operatorname{fl}_F} = \int_\Gamma H$이다. 또 $\operatorname{div} F = \partial_1F_1 + \partial_2F_2 = \partial_1H_2 - \partial_2H_1$이다. $U$ 위의 연속미분가능한 벡터장 $H$는 모두 $F = (H_2, -H_1)$에서 이렇게 나온다. $G$가 단순 영역이면 그린 정리의 (3)에 의해 $\int_{\Gamma'} H$도 같은 이중적분과 같다.
:::

## 예시와 반례

:::example[삼각형을 정사각형으로 매개해 양쪽을 계산하기]
$T = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 1,\ 0 \le t_2 \le 1\}$, $c(t) = (t_1, t_1t_2)$는 삼각형 $G = \{x : 0 \le x_2 \le x_1 \le 1\}$을 매개합니다. 행렬식은 $t_1$입니다. $F(x) = (x_1x_2, x_2^2)$이면 $\operatorname{div} F = 3x_2$이고
$$
\begin{aligned}
\int_G \operatorname{div} F &= \int_0^1 \Bigl( \int_0^1 3st \cdot s\,dt \Bigr)\,ds \\
&= \frac{1}{2}
\end{aligned}
$$
입니다. 경계에서는 $t_1 = 0$인 면이 원점으로 오그라들어 몫이 없습니다. $t_1 = 1$인 면에서 면 벡터는 $(1, 0)$이고 $F = (t_2, t_2^2)$이므로 몫은 $\int_0^1 t\,dt = \frac{1}{2}$입니다. $t_2 = 1$인 빗변에서 면 벡터는 $N^c_2 = (-t_2, 1) = (-1, 1)$이고 $F = (t_1^2, t_1^2)$이므로 몫은 $0$입니다. $t_2 = 0$인 밑변에서는 $F = 0$입니다. 합은 $\frac{1}{2}$입니다.
:::

:::counterexample[원점에서 정의되지 않는 벡터장과 원판]
$x \ne 0$에서 $F(x) = \lVert x \rVert^{-2}x$인 평면의 벡터장은 $\partial_1F_1 = (x_2^2 - x_1^2)/\lVert x \rVert^4$, $\partial_2F_2 = (x_1^2 - x_2^2)/\lVert x \rVert^4$이므로 발산이 $0$입니다. 그런데 단위원판을 매개하는 $q_{0,1}$의 경계와 적분이 같은 단위원에서 유량은
$$
\begin{aligned}
&\int_0^{2\pi} (\cos t \cdot \cos t + \sin t \cdot \sin t)\,dt \\
&\quad = 2\pi
\end{aligned}
$$
입니다. $F$의 정의역 $U = \mathbb{R}^2 - \{0\}$이 원판 전체를 포함하지 않으므로 정리의 가정이 깨집니다.
:::

:::counterexample[안쪽에서 단사가 아니어서 원판을 두 번 덮는 입방체]
$c(t) = t_1(\cos t_2, \sin t_2)$를 $0 \le t_1 \le 1$, $0 \le t_2 \le 4\pi$에서 생각합시다. 상은 단위원판 $G$이고 행렬식 $t_1$은 안쪽에서 양수이지만 $c$는 안쪽에서 단사가 아닙니다. $F(x) = x$이면 $\int_G \operatorname{div} F = 2\pi$인데, 경계 위의 유량은 원을 두 바퀴 돌아 $4\pi$입니다. 스토크스 정리의 등식 $\int_c d({\operatorname{fl}_F}) = \int_{\partial c} {\operatorname{fl}_F}$는 그대로 성립하고, $\int_c$를 $\int_G$로 바꾸는 단계가 깨집니다.
:::

## 확인 질문

:::check[상수 벡터장의 ∂c 위의 유량은 얼마인가?]
$0$입니다. 상수 벡터장 $F$는 $\mathbb{R}^n$ 전체에서 연속미분가능하고 $\operatorname{div} F = 0$이므로 (1)의 왼쪽이 $0$입니다. $n = 1$이면 ${\operatorname{fl}_F}$는 상수함수이고, 두 끝점의 값의 차가 $0$이라는 말입니다. 바람이 어디서나 같은 방향과 세기로 불면 도형 안으로 들어간 만큼 나옵니다.
:::

:::check[유량이 0 이면 G 의 모든 점에서 div F = 0 인가?]
아닙니다. 왼쪽은 발산의 적분이라 양수인 곳과 음수인 곳이 지워질 수 있습니다. $G = \{xe_1 : -1 \le x \le 1\}$에서 $F_1(xe_1) = x^2$이면 유량은 $1 - 1 = 0$이지만 발산은 $2x$입니다. 한 영역이 아니라 작은 공 모두에서 유량이 $0$이어야 발산이 $0$이라고 말할 수 있습니다.
:::
