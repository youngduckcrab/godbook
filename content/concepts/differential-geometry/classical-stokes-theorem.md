---
title: 고전적 스토크스 정리
title_en: The Classical Stokes Theorem
aliases: [컬의 유량과 순환, 켈빈–스토크스 정리, 곡면의 스토크스 정리, Kelvin–Stokes theorem, curl theorem, Stokes theorem for surfaces]
kind: theorem
field: differential-geometry
msc: ["26B20", "58C35"]
level: undergrad
summary: "두 번 연속미분가능한 2-입방체 사슬을 지나는 컬의 유량은 그 경계 위에서 벡터장을 선적분한 것과 같다. 입방체 하나에서는 네 변을 도는 선적분이 되고, 구면과 원환면에서는 컬의 유량이 0 이며, 경계가 같은 두 곡면에서는 컬의 유량이 같다."
requires: [euclidean-metric-on-rn, cube-in-rn, chain-of-cubes, boundary-of-a-cube, vector-fields-and-forms, flux-through-a-surface, vector-field-and-line-integral, open-set-in-metric-space, surface-integral-of-a-function, areas-of-closed-surfaces, stokes-theorem, real-number-arithmetic, chain-of-curves]
proof: full
sources:
  - ref: guichard-calculus-online
    loc: "16.8 Stokes's Theorem, Theorem 16.8.1 과 그 증명, Examples 16.8.2–16.8.5, Example 16.8.3 뒤의 문단, Exercises 16.8.1–16.8.7; 16.9 The Divergence Theorem, Exercise 16.9.10"
    checked: original
    note: "방향을 줄 수 있는 곡면에서 법벡터에 대해 반시계 방향으로 도는 경계를 써서 정리를 진술하고, 곡면이 그래프인 경우를 그린 정리로 증명한다. 이 항목은 입방체와 그 경계 사슬로 진술하고 스토크스 정리의 특별한 경우로 증명한다. Example 16.8.3 뒤의 문단은 경계가 같은 두 곡면에서 컬의 유량이 같다는 (4)와 같은 결론을 적고, Example 16.8.4 가 그것을 반구와 원판에 쓴다. Exercise 16.8.1 은 평면의 조각과 포물면의 조각이 같은 곡선을 테두리로 갖는 경우를 다룬다. Exercises 16.8.6, 16.8.7 은 컬이 0 인 두 벡터장에서 경계 위의 선적분이 0 임을 보이게 하며, (5)를 쓰는 문제이다. Exercise 16.9.10 은 닫힌 곡면을 지나는 컬의 유량이 0 임을 보이게 하며 (3)과 같은 결론이다. 예시 '같은 원을 테두리로 갖는 반구와 원판'은 Example 16.8.4 와 같은 방법을 다른 벡터장에 쓴다."
  - ref: sadun-differential-forms
    loc: "2. Stokes' Theorem, 2절 뒤의 Exercise 5, Exercise 6, Exercise 7 (p.16)"
    checked: original
    note: "Exercise 5 는 경계가 있고 방향이 있는 곡면과 벡터장에 짝지은 1-형식에 스토크스 정리를 써서 고전적 스토크스 정리를 얻게 한다. (1)과 (2)의 증명이 그 길이다. Exercise 6 은 위쪽 반구에서의 2-형식의 적분을 다른 곡면으로 바꾸어 구하라는 힌트를 주는데, 두 곡면이 3차원 다양체의 경계를 이룬다는 것을 쓰므로 (4)와는 다른 길이다. 반례 '축을 도는 벡터장과 축에 막힌 곡면'의 일 형식은 Exercise 7 의 1-형식과 같은 식이다."
  - ref: chen-napkin
    loc: "Integrating differential forms 장, Back to Earth: A comparison to what you learned in vector calculus 절의 Stokes' theorem 문단, tex/diffgeo/stokes.tex:811–830"
    checked: original
    note: "선적분에서 유량으로 가는 경우의 스토크스 정리를 곡면을 지나는 유량이 그 경계에서의 일과 같다는 말로 적는다. (1)의 말로 쓴 꼴이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathbb{R}^3$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. 두 번 연속미분가능한 $2$-입방체는 [[cube-in-rn|k-입방체]], 사슬과 그 위의 적분, "적분이 같다"는 [[chain-of-cubes|입방체 사슬]], 경계 $\partial A$와 네 변의 곡선열은 [[boundary-of-a-cube|입방체의 경계]]의 정의와 (5)의 것이다. 두 형식 ${\operatorname{wk}_F}$, ${\operatorname{fl}_F}$와 $\operatorname{curl} F$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 유량은 [[flux-through-a-surface|벡터장의 유량]], 선적분은 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이다. $U$는 $\mathbb{R}^3$의 열린집합([[open-set-in-metric-space]])이고 $F$는 $U$ 위의 연속미분가능한 벡터장이며, $A$, $B$는 상이 $U$에 포함되는 두 번 연속미분가능한 $2$-입방체 사슬이다.

1. (고전적 스토크스 정리)
   $$
   \int_A {\operatorname{fl}_{\operatorname{curl} F}} = \int_{\partial A} {\operatorname{wk}_F}
   $$
   이다. 곧 $\operatorname{curl} F$가 $A$를 지나는 유량은 $A$의 경계 위의 $F$의 일 형식의 적분이다.
2. (입방체 하나와 네 변) $c : T \to \mathbb{R}^3$이 상이 $U$에 포함되는 두 번 연속미분가능한 $2$-입방체이고 $\Gamma = (\alpha_1, \alpha_2, \alpha_3^-, \alpha_4^-)$이 $c$의 네 변의 곡선열이면
   $$
   \begin{aligned}
   &\int_T \langle (\operatorname{curl} F)(c(t)), \\
   &\qquad \partial_1c(t) \times \partial_2c(t) \rangle\,dt \\
   &\quad = \int_\Gamma F
   \end{aligned}
   $$
   이다. $N : c(T) \to \mathbb{R}^3$이 벡터장의 유량의 (2)의 (ii)의 가정을 만족하면 이 등식은
   $$
   \int_c \langle \operatorname{curl} F(x), N(x) \rangle\,dA = \int_\Gamma F
   $$
   이다. 왼쪽은 [[surface-integral-of-a-function|함수의 면적분]]이다.
3. (경계가 없는 곡면) $\partial A$와 빈 사슬의 적분이 같으면 $\int_A {\operatorname{fl}_{\operatorname{curl} F}} = 0$이다. 특히 구면 입방체 $s_{p,r}$나 원환면 입방체 $w_{R,r}$([[areas-of-closed-surfaces|구면과 원환면의 넓이]])의 상이 $U$에 포함되면, $\operatorname{curl} F$가 그것을 지나는 유량은 $0$이다. $U$가 구면이나 원환면의 안쪽을 포함할 필요는 없다.
4. (경계가 같은 두 곡면) $\partial A$와 $\partial B$의 적분이 같으면
   $$
   \int_A {\operatorname{fl}_{\operatorname{curl} F}} = \int_B {\operatorname{fl}_{\operatorname{curl} F}}
   $$
   이다.
5. (컬이 $0$인 벡터장) $\operatorname{curl} F = 0$이면 $\int_{\partial A} {\operatorname{wk}_F} = 0$이다. 특히 (2)의 $c$와 $\Gamma$에서 $\int_\Gamma F = 0$이다.
:::

:::english
Let $U \subseteq \mathbb{R}^3$ be open, $F$ a continuously differentiable vector field on $U$, and $A$, $B$ twice continuously differentiable chains of $2$-cubes with images in $U$.

1. (Classical Stokes theorem) $\int_A {\operatorname{fl}_{\operatorname{curl} F}} = \int_{\partial A} {\operatorname{wk}_F}$. That is, the flux of $\operatorname{curl} F$ through $A$ is the integral of the work form of $F$ over the boundary of $A$.
2. (One cube and its four sides) If $c : T \to \mathbb{R}^3$ is a twice continuously differentiable $2$-cube with image in $U$ and $\Gamma = (\alpha_1, \alpha_2, \alpha_3^-, \alpha_4^-)$ is the chain of its four sides, then $\int_T \langle (\operatorname{curl} F)(c(t)), \partial_1c(t) \times \partial_2c(t) \rangle\,dt = \int_\Gamma F$. If $N : c(T) \to \mathbb{R}^3$ satisfies the hypothesis of (2)(ii) of the flux of a vector field, this is $\int_c \langle \operatorname{curl} F(x), N(x) \rangle\,dA = \int_\Gamma F$, with a surface integral on the left.
3. (Surfaces without boundary) If $\partial A$ and the empty chain have the same integrals, then $\int_A {\operatorname{fl}_{\operatorname{curl} F}} = 0$. In particular the flux of $\operatorname{curl} F$ through the sphere cube $s_{p,r}$ or the torus cube $w_{R,r}$ is $0$ whenever its image is contained in $U$. The set $U$ need not contain the inside of the sphere or torus.
4. (Two surfaces with the same boundary) If $\partial A$ and $\partial B$ have the same integrals, then $\int_A {\operatorname{fl}_{\operatorname{curl} F}} = \int_B {\operatorname{fl}_{\operatorname{curl} F}}$.
5. (Curl zero) If $\operatorname{curl} F = 0$, then $\int_{\partial A} {\operatorname{wk}_F} = 0$. In particular $\int_\Gamma F = 0$ for $c$ and $\Gamma$ as in (2).
:::

## 직관

곡면 위에 아주 작은 물레방아를 빽빽이 세워 두었다고 생각해 봅시다. 컬의 유량은 물레방아마다 곡면에 수직인 축을 중심으로 도는 세기를 모두 더한 것입니다. 이웃한 두 물레방아가 맞닿은 자리에서는 물이 한쪽에는 도는 방향으로, 다른 쪽에는 거꾸로 닿아 서로 지워집니다. 지워지지 않고 남는 것은 곡면의 가장자리를 따라 흐르는 물뿐입니다.

이 정리는 새로 증명할 것이 없습니다. $1$-형식 ${\operatorname{wk}_F}$를 외미분하면 ${\operatorname{fl}_{\operatorname{curl} F}}$이므로, 일반 스토크스 정리에 이 형식을 넣으면 됩니다. 경계를 도는 방향도 따로 정하지 않습니다. 매개변수 $t_1$, $t_2$의 순서가 외적의 방향과 네 변을 도는 방향을 함께 정하고, 순서를 맞바꾸면 둘이 함께 뒤집힙니다. 외적이 가리키는 쪽에서 내려다보면 정의역의 네 변을 반시계 방향으로 돈 것이 곡면의 가장자리로 옮겨집니다.

(4)는 계산에 쓸모가 있습니다. 컬의 유량은 비눗방울처럼 부풀린 곡면에서도, 같은 테두리에 펴 놓은 평평한 막에서도 같습니다. 그래서 편한 곡면으로 바꾸어 계산할 수 있습니다. 어떤 벡터장의 컬인지 모르는 벡터장의 유량에서는 (4)를 근거로 이렇게 바꿀 수 없습니다.

## 증명

:::idea
${\operatorname{wk}_F}$에 스토크스 정리를 쓴다.
:::

:::hint
- $d({\operatorname{wk}_F})$는 무엇인가?
- 구면 입방체의 네 변 가운데 어느 둘이 같고 어느 둘이 한 점으로 오그라드는가?
:::

:::proof
**1의 증명.** 벡터장과 형식: 그래디언트, 컬, 발산의 (1)의 (ii)와 (4)에 의해 ${\operatorname{wk}_F}$는 $U$ 위의 연속미분가능한 $1$-형식이고 $d({\operatorname{wk}_F}) = {\operatorname{fl}_{\operatorname{curl} F}}$이다. [[stokes-theorem|스토크스 정리]]의 (1)을 쓴다.

**2의 증명.** $A = c$인 (1)에서, 왼쪽은 벡터장의 유량의 (1)에 의해 적힌 적분이고 오른쪽은 입방체의 경계의 (5)에 의해 $\int_\Gamma F$이다. $N$이 있으면 왼쪽을 벡터장의 유량의 (2)의 (ii)로 바꾼다.

**3의 증명.** 첫 문장은 $\omega = {\operatorname{wk}_F}$에 스토크스 정리의 (3)의 (ii)를 쓴 것이다. $s_{p,r}$와 $w_{R,r}$는 두 번 연속미분가능하고(구면과 원환면의 넓이의 (1)의 (i)과 (5)의 (i)), 벡터장의 유량의 (6)의 (i), (ii)에 의해 $(b_{p,r})_1^+$, $(v_{R,r})_1^+$와 같은 입방체이다. 입방체의 경계의 (7)의 (v)에 의해 그 경계와 빈 사슬의 적분이 같다.

**4의 증명.** 스토크스 정리의 (3)의 (iii)을 ${\operatorname{wk}_F}$에 쓴다.

**5의 증명.** (1)의 왼쪽이 $0$이다. $c$ 하나이면 (2)를 쓴다.
:::

## 예시와 반례

:::example[나선면에서 양쪽을 계산하기]
$T = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 1,\ 0 \le t_2 \le 2\pi\}$, $c(t) = (t_1\cos t_2, t_1\sin t_2, t_2)$이고 $F(x) = (-x_2, x_1, x_3)$이라 합시다. $\operatorname{curl} F = (0, 0, 2)$이고
$$
\begin{aligned}
&\partial_1c(t) \times \partial_2c(t) \\
&\quad = (\sin t_2, -\cos t_2, t_1)
\end{aligned}
$$
이므로 왼쪽은 $\int_0^{2\pi}\!\int_0^1 2t_1\,dt_1\,dt_2 = 2\pi$입니다. 네 변은
$$
\begin{aligned}
\alpha_1(t) &= (t, 0, 0), \\
\alpha_2(t) &= (\cos t, \sin t, t), \\
\alpha_3(t) &= (t, 0, 2\pi), \\
\alpha_4(t) &= (0, 0, t)
\end{aligned}
$$
입니다. $F$의 선적분은 차례로 $0$, $\int_0^{2\pi} (1 + t)\,dt = 2\pi + 2\pi^2$, $0$, $\int_0^{2\pi} t\,dt = 2\pi^2$이고, 뒤의 둘에는 빼기가 붙으므로 합은 $2\pi$입니다.
:::

:::example[같은 원을 테두리로 갖는 반구와 원판]
$r > 0$이고 $F(x) = (-x_2, x_1, x_1x_2)$라 합시다. $\operatorname{curl} F = (x_1, -x_2, 2)$입니다. 구면 입방체 $s_{0,r}$를 $0 \le t_2 \le \pi/2$로 제한한 반구 $h$의 네 변에서 $h_1^+ = h_1^-$이고 $h_2^+$는 상수 입방체이므로, $\partial h$는 계수가 $1$인 적도 $h_2^-$와 적분이 같습니다. 수평 원판 $d(t) = (t_1\cos t_2, t_1\sin t_2, 0)$($0 \le t_1 \le r$, $0 \le t_2 \le 2\pi$)에서도 $d_2^+ = d_2^-$이고 $d_1^-$가 상수 입방체이므로, $\partial d$는 같은 원 $d_1^+$와 적분이 같습니다. 그래서 (4)를 쓸 수 있고, 반구를 지나는 컬의 유량은 원판에서 구한
$$
\int_0^{2\pi}\!\int_0^r 2t_1\,dt_1\,dt_2 = 2\pi r^2
$$
입니다. 원판에서 외적은 $(0, 0, t_1)$이라 컬의 셋째 성분만 있으면 됩니다.
:::

:::counterexample[축을 도는 벡터장과 축에 막힌 곡면]
$U = \{x \in \mathbb{R}^3 : x_1^2 + x_2^2 > 0\}$에서 $F(x) = (x_1^2 + x_2^2)^{-1}(-x_2, x_1, 0)$이라 합시다. $\operatorname{curl} F = 0$이지만, $\gamma(t) = (\cos t, \sin t, 0)$($0 \le t \le 2\pi$)에서 $\int_\gamma F = 2\pi$입니다. $\gamma$를 테두리로 갖는 원판은 원점에서 $x_3$축과 만나므로 $U$ 안의 곡면이 아니고 (5)를 쓸 수 없습니다. 원판을 다른 곡면으로 바꾸어도 소용이 없습니다. 상이 $U$에 포함되는 두 번 연속미분가능한 사슬 $A$에서는 (5)에 의해 $\int_{\partial A} {\operatorname{wk}_F} = 0$이므로, $\partial A$의 적분은 이 원의 적분과 같을 수 없습니다.
:::

## 확인 질문

:::check[(3)에서 구면의 안쪽이 U 에 들지 않아도 되는 까닭은 무엇인가?]
스토크스 정리를 구면이라는 $2$-입방체에 쓰고, 공이라는 $3$-입방체에는 쓰지 않기 때문입니다. 필요한 것은 구면 입방체의 상이 $U$ 안에 있는 것과, 그 네 변이 지워지거나 점으로 오그라드는 것입니다. 공의 안쪽에서 $F$가 어떤지는 증명에 나오지 않습니다.
:::

:::check[두 번 연속미분가능하다는 가정은 F 와 c 가운데 어느 쪽에 있는가?]
$c$ 쪽입니다. $F$는 연속미분가능하기만 하면 됩니다. ${\operatorname{wk}_F}$를 $c$로 당기면 $F(c(t))$와 $\partial_jc(t)$의 곱이 나오고, 이것을 외미분하려면 $\partial_jc$를 한 번 더 미분할 수 있어야 합니다.
:::
