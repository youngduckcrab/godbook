---
title: 발산은 단위 부피당 유량
title_en: Divergence as Flux per Unit Volume
aliases: [유량 밀도, 발산의 뜻, 발산이 0 인 벡터장과 구면의 유량, flux density, divergence as a limit of flux]
kind: proposition
field: real-analysis
msc: ["26B12", "26B20"]
level: undergrad
summary: "한 점 가까이의 작은 영역에서 겉면의 유량을 부피로 나눈 값이 그 점의 발산에 얼마든지 가까워진다는 것을 어림과 함께 증명한다. 작은 구면의 유량이 발산을 정하고, 발산이 0 인 것은 작은 구면마다 유량이 0 인 것과 같다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, standard-inner-product, norm-in-inner-product-space, open-ball, open-set-in-metric-space, continuous-map, euclidean-metric-on-rn, jordan-measurable-set, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, definition-of-pi, curl-free-vector-field, vector-fields-and-forms, chain-of-cubes, integrals-over-cubes-and-known-integrals, polar-cylindrical-and-spherical-cubes, areas-of-closed-surfaces, boundary-of-a-cube, parametrized-region, divergence-theorem, divergence-theorem-on-familiar-regions]
proof: full
sources:
  - ref: guichard-calculus-online
    loc: "16.5 Divergence and Curl, 첫 문단, 식 (16.5.2) 와 그 뒤의 설명; 16.9 The Divergence Theorem, Exercise 16.9.5"
    checked: original
    note: "발산을 'tendency of the fluid to collect or disperse at a point' 을 재는 수라고 말로 설명한다. (2), (3)은 이 말을 유량과 부피의 비에 대한 어림으로 적은 것이다. 식 (16.5.2)는 평면의 발산 정리이고, 발산을 안쪽의 점마다 더한 것이 경계를 지나 나가는 양이라고 풀이한다. 예시 '세제곱 벡터장에서 유량을 부피로 나눈 값'의 벡터장은 Exercise 16.9.5 의 것과 같다."
  - ref: chen-napkin
    loc: "Integrating differential forms 장, Back to Earth: A comparison to what you learned in vector calculus 절, tex/diffgeo/stokes.tex:827–829"
    checked: original
    note: "발산 정리를 입체의 발산과 겉면의 유량이 같다는 말로 적는다. 이 항목은 그 등식을 작은 영역에 쓴 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수, $U$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]], $F$는 $U$ 위의 [[curl-free-vector-field|연속미분가능한 벡터장]]이다. $\operatorname{div} F$와 ${\operatorname{fl}_F}$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], "$c$가 $G$를 매개한다"는 [[parametrized-region|입방체가 매개하는 영역]], $\partial c$는 [[boundary-of-a-cube|입방체의 경계]], $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]], $\int_G$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]], 닫힌 공 $C(p, r)$은 [[open-ball]]의 것이다. $s_{p,r}$은 [[areas-of-closed-surfaces|구면과 원환면의 넓이]]의 구면 입방체이고, $\overline{c_{p,r}}$은 원 곡선을 옮긴 $1$-입방체([[integrals-over-cubes-and-known-integrals|입방체 위의 적분과 이미 아는 적분]]의 (1))이다. $\pi$는 [[definition-of-pi|원주율]]이다.

1. (어림) $c$가 $G \subseteq U$를 매개하고, $\alpha$가 실수, $\varepsilon \ge 0$이며 $G$의 모든 점 $x$에서 $|\operatorname{div} F(x) - \alpha| \le \varepsilon$이면
   $$
   \left| \frac{1}{\operatorname{vol}(G)}\int_{\partial c} {\operatorname{fl}_F} - \alpha \right| \le \varepsilon
   $$
   이다.
2. (작은 영역) $p \in U$라 하자. 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $C(p, \delta) \subseteq U$이고, $G \subseteq C(p, \delta)$인 모든 $G$와 $G$를 매개하는 모든 입방체 $c$에서
   $$
   \begin{aligned}
   &\left| \frac{1}{\operatorname{vol}(G)}\int_{\partial c} {\operatorname{fl}_F} \right. \\
   &\qquad \left. {} - \operatorname{div} F(p) \right| \le \varepsilon
   \end{aligned}
   $$
   이다. $p \in G$일 필요는 없다.
3. (작은 구면) $n = 3$이고 $p \in U$라 하자. 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $C(p, \delta) \subseteq U$이고 $0 < r \le \delta$인 모든 $r$에서
   $$
   \begin{aligned}
   &\left| \frac{3}{4\pi r^3}\int_{s_{p,r}} {\operatorname{fl}_F} \right. \\
   &\qquad \left. {} - \operatorname{div} F(p) \right| \le \varepsilon
   \end{aligned}
   $$
   이다.
4. (구면의 유량이 발산을 정한다) $n = 3$이고 $g : U \to \mathbb{R}$가 연속이라 하자. $p \in U$마다 양수 $\delta$가 있어, $C(p, \delta) \subseteq U$이고 $0 < r \le \delta$인 모든 $r$에서 $\int_{s_{p,r}} {\operatorname{fl}_F} = \int_{C(p,r)} g$이면, $U$의 모든 점에서 $\operatorname{div} F = g$이다.
5. (발산이 $0$인 벡터장) $n = 3$이면 다음 셋은 서로 같다.
   - (가) $U$의 모든 점에서 $\operatorname{div} F = 0$이다.
   - (나) $r > 0$이고 $C(p, r) \subseteq U$인 모든 $p$, $r$에서 $\int_{s_{p,r}} {\operatorname{fl}_F} = 0$이다.
   - (다) $p \in U$마다 양수 $\delta$가 있어, $C(p, \delta) \subseteq U$이고 $0 < r \le \delta$인 모든 $r$에서 $\int_{s_{p,r}} {\operatorname{fl}_F} = 0$이다.
6. (평면) $n = 2$이면 (3), (4), (5)는 $s_{p,r}$을 $\overline{c_{p,r}}$로, (3)의 $\frac{3}{4\pi r^3}$을 $\frac{1}{\pi r^2}$로 바꾸어 성립한다.
:::

:::english
Let $U \subseteq \mathbb{R}^n$ be open and $F$ a continuously differentiable vector field on $U$.

1. (Estimate) If $c$ parametrizes $G \subseteq U$, $\alpha$ is real, $\varepsilon \ge 0$ and $|\operatorname{div} F(x) - \alpha| \le \varepsilon$ for all $x \in G$, then $\left| \frac{1}{\operatorname{vol}(G)}\int_{\partial c} {\operatorname{fl}_F} - \alpha \right| \le \varepsilon$.
2. (Small regions) Let $p \in U$. For every $\varepsilon > 0$ there is $\delta > 0$ with $C(p, \delta) \subseteq U$ such that $\left| \frac{1}{\operatorname{vol}(G)}\int_{\partial c} {\operatorname{fl}_F} - \operatorname{div} F(p) \right| \le \varepsilon$ for every $G \subseteq C(p, \delta)$ and every cube $c$ that parametrizes $G$. It is not required that $p \in G$.
3. (Small spheres) Let $n = 3$ and $p \in U$. For every $\varepsilon > 0$ there is $\delta > 0$ with $C(p, \delta) \subseteq U$ such that $\left| \frac{3}{4\pi r^3}\int_{s_{p,r}} {\operatorname{fl}_F} - \operatorname{div} F(p) \right| \le \varepsilon$ for all $0 < r \le \delta$.
4. (Fluxes through spheres determine the divergence) Let $n = 3$ and let $g : U \to \mathbb{R}$ be continuous. If for each $p \in U$ there is $\delta > 0$ with $C(p, \delta) \subseteq U$ and $\int_{s_{p,r}} {\operatorname{fl}_F} = \int_{C(p,r)} g$ for all $0 < r \le \delta$, then $\operatorname{div} F = g$ on $U$.
5. (Divergence zero) For $n = 3$ the following are equivalent. (a) $\operatorname{div} F = 0$ on $U$. (b) $\int_{s_{p,r}} {\operatorname{fl}_F} = 0$ for all $p$ and $r > 0$ with $C(p, r) \subseteq U$. (c) For each $p \in U$ there is $\delta > 0$ with $C(p, \delta) \subseteq U$ and $\int_{s_{p,r}} {\operatorname{fl}_F} = 0$ for all $0 < r \le \delta$.
6. (Plane) For $n = 2$, (3), (4) and (5) hold with $\overline{c_{p,r}}$ in place of $s_{p,r}$ and $\frac{1}{\pi r^2}$ in place of $\frac{3}{4\pi r^3}$.
:::

## 직관

발산은 편도함수의 합으로 정의했기 때문에 좌표축을 어떻게 잡는지에 매인 양처럼 보입니다. 이 항목은 발산에 좌표가 필요 없는 뜻을 줍니다. 한 점을 작은 공으로 감싸고, 겉면으로 나가는 양을 공의 부피로 나눕니다. 공을 줄여 가면 이 비가 그 점의 발산에 다가갑니다.

까닭은 단순합니다. 발산 정리에 의해 유량을 부피로 나눈 것은 발산의 평균이고, 발산이 연속이면 작은 영역에서의 평균은 한 점에서의 값과 비슷합니다. 영역의 모양은 아무래도 좋고, 점이 영역 안에 있을 필요도 없습니다. 영역 전체가 그 점 가까이에 있기만 하면 됩니다.

한 구면의 유량이 $0$이라는 것만으로는 발산에 대해 말할 수 있는 것이 적습니다. 그러나 작은 구면 모두에서 $0$이면 발산은 모든 점에서 $0$입니다. 공기가 새로 생기지도 사라지지도 않는다는 것을 확인하려면 곳곳에 작은 공을 놓아 보면 된다는 말입니다.

## 증명

:::idea
유량을 부피로 나눈 것은 발산 정리에 의해 발산의 평균이고, 평균은 값들이 놓인 구간을 벗어나지 않는다.
:::

:::hint
- (1): $\int_G (\operatorname{div} F - \alpha)$의 절댓값을 부피로 어림한다.
- (4): $\operatorname{div} F(p) \ne g(p)$이면 작은 공에서 두 적분이 같을 수 있는가?
:::

:::proof
**1의 증명.** [[divergence-theorem|발산 정리]]의 (1)과 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (4)에 의해
$$
\begin{aligned}
&\int_{\partial c} {\operatorname{fl}_F} - \alpha\operatorname{vol}(G) \\
&\quad = \int_G (\operatorname{div} F - \alpha)
\end{aligned}
$$
이다. 피적분함수의 값은 $-\varepsilon$과 $\varepsilon$ 사이에 있으므로 [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (2)에 의해 오른쪽의 절댓값은 $\varepsilon\operatorname{vol}(G)$ 이하이다. 입방체가 매개하는 영역의 (1)의 (i)에 의해 $\operatorname{vol}(G) > 0$이므로 나눈다.

**2의 증명.** $U$가 열린집합이고 $\operatorname{div} F$가 $p$에서 연속이므로 $C(p, \delta) \subseteq U$이고 $C(p, \delta)$의 모든 점 $x$에서 $|\operatorname{div} F(x) - \operatorname{div} F(p)| \le \varepsilon$인 양수 $\delta$가 있다. $\alpha = \operatorname{div} F(p)$로 두고 (1)을 쓴다.

**3의 증명.** (2)의 $\delta$를 잡는다. $0 < r \le \delta$이면 $b_{p,r}$은 $C(p, r) \subseteq C(p, \delta)$를 매개하고 $\partial b_{p,r}$과 $s_{p,r}$의 적분이 같다([[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (3)의 (ii)). 두 상은 $U$에 포함되므로 ${\operatorname{fl}_F}$의 적분도 같다([[chain-of-cubes|입방체 사슬]]의 (5)). 공의 부피는 $\frac{4}{3}\pi r^3$이다([[polar-cylindrical-and-spherical-cubes|원판, 원기둥, 공, 원환면의 입방체]]의 (3)).

**4의 증명.** $w = \operatorname{div} F - g$는 $U$에서 연속이다. $w(p) \ne 0$인 $p \in U$가 있다고 하자. $w$나 $-w$를 보면 되므로 $w(p) > 0$이라 해도 된다. 가정의 $\delta$보다 크지 않은 양수 $r$을 $C(p, r)$에서 $w \ge \frac{1}{2}w(p)$가 되게 잡는다. 상자, 공, 원기둥, 원환면의 발산 정리의 (3)의 (ii)와 가정에 의해 $\int_{C(p,r)} \operatorname{div} F = \int_{s_{p,r}} {\operatorname{fl}_F} = \int_{C(p,r)} g$이므로 $\int_{C(p,r)} w = 0$이다. 그런데 조르당 가측 집합 위의 적분의 성질의 (2)에 의해 이 적분은 $\frac{1}{2}w(p) \cdot \frac{4}{3}\pi r^3 > 0$ 이상이므로 모순이다.

**5의 증명.** (가)이면 $C(p, r) \subseteq U$일 때 상자, 공, 원기둥, 원환면의 발산 정리의 (3)의 (ii)에 의해 유량이 $\int_{C(p,r)} 0 = 0$이므로 (나)이다. $U$가 열린집합이므로 $p \in U$마다 $C(p, \delta) \subseteq U$인 양수 $\delta$가 있고, $0 < r \le \delta$이면 $C(p, r) \subseteq U$이므로 (나)이면 (다)이다. (다)이면 $g = 0$으로 (4)를 써서 (가)를 얻는다.

**6의 증명.** (3), (4), (5)의 증명에서 $b_{p,r}$과 $s_{p,r}$을 $q_{p,r}$과 $\overline{c_{p,r}}$로, 상자, 공, 원기둥, 원환면의 발산 정리의 (3)의 (ii)를 (2)의 (ii)로, 공의 부피를 원판의 부피 $\pi r^2$으로 바꾼다.
:::

## 예시와 반례

:::example[세제곱 벡터장에서 유량을 부피로 나눈 값]
$F(x) = (x_1^3, x_2^3, x_3^3)$이면 $\operatorname{div} F = 3\lVert x \rVert^2$이고 $\operatorname{div} F(0) = 0$입니다. [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (3)에 의해 $s_{0,r}$ 위의 유량은 $3 \cdot 4\pi\int_0^r \rho^4\,d\rho = \frac{12}{5}\pi r^5$이고, 부피로 나누면 $\frac{9}{5}r^2$입니다. $r$이 작아지면 $0$에 다가가지만 $r > 0$에서 $0$은 아닙니다. 같은 비를 부피가 아니라 넓이 $4\pi r^2$으로 나누면 $\frac{3}{5}r^3$이 됩니다.
:::

:::counterexample[원점의 구면 하나에서 유량이 0 이지만 발산이 0 이 아닌 벡터장]
$F(x) = (x_1^2, 0, 0)$이면 $\operatorname{div} F = 2x_1$입니다. 원점이 중심인 모든 구면 $s_{0,r}$에서 유량은 $\int_{C(0,r)} 2x_1\,dx = 0$입니다. $x_1$과 $-x_1$의 몫이 지워지기 때문입니다. 그래도 $x_1 \ne 0$인 점에서 발산은 $0$이 아닙니다. (5)의 (다)가 중심을 한 점에 묶어 두지 않고 모든 $p \in U$에서 작은 구면을 요구하는 까닭입니다.
:::

## 확인 질문

:::check[(2)에서 부피가 작은 G 만 모으면 G 가 p 에서 멀어도 되는가?]
안 됩니다. $G$의 부피가 작아도 $G$가 $p$에서 멀리 떨어져 있거나 길게 뻗어 있으면 비는 다른 점의 발산에 가까울 수 있습니다. $F(x) = (x_1^2, 0, 0)$, $p = 0$에서 $x_1$이 $1$과 $1 + r$ 사이인 작은 정육면체를 잡으면 비는 $2 + r$입니다. 조건은 부피가 아니라 $G \subseteq C(p, \delta)$입니다.
:::

:::check[n = 1 일 때 (2)는 무슨 말인가?]
$G$가 $\alpha e_1$과 $\beta e_1$이 정하는 닫힌 상자이고 $f(x) = F_1(xe_1)$이면 비는 $(f(\beta) - f(\alpha))/(\beta - \alpha)$이고 발산은 $f'$입니다. 두 점 $\alpha < \beta$가 함께 $p_1$에 가까우면 차분 몫이 $f'(p_1)$에 가깝다는 말입니다. $f'$이 연속이어야 하고, 한 끝을 $p_1$에 묶지 않아도 된다는 것이 미분계수의 정의보다 강한 점입니다.
:::
