---
title: 반응확산 방정식
title_en: Reaction–Diffusion Equations
aliases: [반응확산계, 반응확산 연립방정식, 반응항, 반응확산 방정식의 정상해, 반응확산 방정식의 경계 조건, reaction-diffusion equation, reaction-diffusion system, reaction term, steady state, stationary solution]
kind: definition
field: partial-differential-equations
msc: ["35K57", "35K58"]
level: grad
summary: "퍼지면서 그 자리에서 늘거나 줄어드는 양의 방정식 ∂_tu = κ lap u + f(u) 와 그 연립 꼴, 해, 정상해, 경계 조건을 정한다. 픽의 법칙을 가정하면 이 방정식은 상자마다 양의 장부가 맞는다는 말과 같다. 자리에 관계없는 해는 y′ = f(y) 를 따르고, 해가 공간에서 극대인 점에서는 f(u) 보다 빨리 늘지 못한다."
requires: [heat-equation-in-n-variables, heat-conduction-model, divergence-theorem-on-familiar-regions, vector-fields-and-forms, closed-box-in-rn, riemann-integral-on-a-box, euclidean-metric-on-rn, open-set-in-metric-space, continuous-map, composition-of-continuous-maps, partial-derivative, second-partial-derivatives, interval, derivative, derivative-rules, exponential-function, interior-extremum, second-derivative-test, harmonic-function-in-rn, finite-sum-of-reals]
sources:
  - ref: dilao-reaction-diffusion-morphogenesis
    loc: "II장 A절 The mass action law and the Turing hypothesis, 식 (6), (7)과 확산계수에 대한 설명 (p.5)"
    checked: original
    note: "출처의 식 (6)은 질량작용의 반응항에 물질마다의 확산항을 더한 연립방정식이고, 식 (7)은 반응항이 일반의 두 함수 f, g 인 꼴이다. 출처는 확산하지 않는 물질에 확산계수 0 을 준다. 이 항목은 확산계수를 모두 양수로 두고, 물질의 수와 반응항을 일반으로 둔다. (1)의 장부와 방정식의 관계는 열전도의 모형 항목의 정리를 옮긴 것이고, (2)–(4)의 증명은 이 사이트에서 썼다."
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 13, Reaction–diffusion PDEs 와 식 (13.1), 그 뒤의 설명 (pp.68–69), Steady states 와 식 (13.2) (p.69)"
    checked: original
    note: "출처는 구간에서 확산계수가 1 이고 양 끝의 값이 0 인 방정식을 적고, u 를 온도나 농도로 읽으며, 퍼지는 항과 반응항이 서로 겨룬다고 설명한다. 정상해의 뜻은 이 항목과 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\Omega \subseteq \mathbb{R}^n$은 공집합이 아닌 열린집합이다. $\mathbb{R}^{n+1}$의 점을 $(x, t)$로 쓰고 $x \in \mathbb{R}^n$, $t$는 마지막 좌표이다. $\mathbb{R}^n$과 $\mathbb{R}^{n+1}$의 거리는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]], 연속은 [[continuous-map|위상공간 사이의 연속함수]], 편도함수는 [[partial-derivative|편도함수와 방향 미분계수]]와 [[second-partial-derivatives|이계 편도함수]]의 것이다. $\partial_t$는 마지막 변수에 대한 편도함수이고 $\operatorname{lap}$은 $x$만의 라플라시안이다([[heat-equation-in-n-variables|ℝⁿ 의 열방정식]]). $T$는 양수이거나 $\infty$이고, $T = \infty$이면 $(0, T)$는 $(0, \infty)$이다.

**방정식과 해.** $J$가 두 점 이상을 품는 [[interval|구간]]이고 $f : J \to \mathbb{R}$가 연속이며 $\kappa > 0$이라 하자. 함수 $u : \Omega \times (0, T) \to \mathbb{R}$가
$$
\partial_tu = \kappa\operatorname{lap} u + f(u)
$$
의 **해**라는 것은 정확히, $u$의 값이 모두 $J$에 들고, $u$가 연속이며, $1 \le i, j \le n$인 모든 $i$, $j$에서 $\partial_ju$, $\partial_i\partial_ju$와 $\partial_tu$가 $\Omega \times (0, T)$의 모든 점에서 있고 연속이며, 이 등식이 모든 점에서 성립할 때이다. 이 방정식을 **반응확산 방정식**(reaction–diffusion equation)이라 하고, $\kappa$를 확산계수, $f$를 **반응항**(reaction term)이라 한다.

**연립방정식.** $m$이 자연수이고 $K \subseteq \mathbb{R}^m$이 공집합이 아니며 $f = (f_1, \dots, f_m) : K \to \mathbb{R}^m$이 연속이고 $d_1, \dots, d_m$이 양수라 하자. 값이 $K$에 드는 $u = (u_1, \dots, u_m)$이
$$
\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u) \quad (1 \le i \le m)
$$
의 해라는 것도 성분마다 위와 같은 편도함수가 있고 연속이며 등식이 모두 성립한다는 뜻으로 정한다. $m \ge 2$이면 **반응확산 연립방정식**(reaction–diffusion system)이라고도 한다. $d_i$는 서로 같지 않아도 된다.

**처음 조건과 경계 조건.** $u$가 $\overline{\Omega} \times [0, T)$의 연속함수로 늘어날 때, $u(x, 0) = u_0(x)$를 처음 조건, $\partial\Omega$의 점 $p$에서 $u(p, t)$를 정해 주는 조건을 **디리클레 조건**이라 한다. $\Omega$가 열린구간이나 열린 상자이고 [[heat-conduction-model|열전도의 모형]]의 바깥쪽 법선 도함수가 있을 때 $\partial_\nu u(p, t) = 0$을 **노이만 조건**이라 한다. $p$는 구간의 끝점이나 상자의 면의 안쪽 점이다. 연립이면 성분마다 요구한다.

**정상해.** 시각에 따르지 않는 해, 곧 함수 $U$가 있어 모든 $(x, t)$에서 $u(x, t) = U(x)$인 해를 **정상해**(steady state)라 한다. $U$도 정상해라 부른다.

다음이 성립한다.

1. (**장부와 방정식은 같은 말이다**) $u : \Omega \times (0, T) \to \mathbb{R}$의 값이 $J$에 들고, $u$가 연속이며 위의 편도함수를 모두 연속으로 갖는다고 하자. $u$를 밀도로 보고, 흐름이
   $$
   q = -\kappa\operatorname{grad} u
   $$
   라고 가정한다(**픽의 법칙**). $u$가 반응확산 방정식의 해인 것은 정확히, $\Omega$에 포함되는 모든 비퇴화 [[closed-box-in-rn|닫힌 상자]] $R$와 $0 < t_1 < t_2 < T$인 모든 $t_1$, $t_2$에서
   $$
   \begin{aligned}
   &\int_R \bigl(u(x, t_2) - u(x, t_1)\bigr)\,dx \\
   &\ = -\int_{t_1}^{t_2} \Phi_R(t)\,dt \\
   &\quad + \int_{t_1}^{t_2}\Bigl(\int_R f(u(x, t))\,dx\Bigr)\,dt
   \end{aligned}
   $$
   일 때이다. $\Phi_R(t)$는 시각 $t$에 $R$의 겉면을 지나 나가는 $q$의 유량이다([[heat-conduction-model|열전도의 모형]]의 것). 연립방정식에서는 성분마다 $q_i = -d_i\operatorname{grad} u_i$로 두면 같은 말이 성립한다.
2. (**열방정식과의 관계**)
   - (i) $u$의 값이 $J$에 들면, $u$가 반응확산 방정식의 해인 것은 정확히 $u$가 ℝⁿ 의 열방정식의 뜻으로 열원이 $F(x, t) = f(u(x, t))$인 방정식 $\partial_tu = \kappa\operatorname{lap} u + F$의 해일 때이다. $f = 0$이면 확산계수가 $\kappa$인 열방정식이다.
   - (ii) $m = 1$인 연립방정식은 $K$가 두 점 이상을 품는 구간이고 $d_1 = \kappa$이면 위의 방정식 하나와 같다.
3. (**두 극단**) $y : (0, T) \to J$와 $U : \Omega \to J$가 함수라 하자.
   - (i) $u(x, t) = y(t)$가 해인 것은 정확히 $y$가 미분가능하고 $(0, T)$에서 $y' = f(y)$일 때이다. 특히 $c \in J$인 상수함수 $c$가 해인 것은 정확히 $f(c) = 0$일 때이다.
   - (ii) $u(x, t) = U(x)$가 해인 것은 정확히 $U$가 두 번 연속미분가능하고 $\Omega$에서 $\kappa\operatorname{lap} U + f(U) = 0$일 때이다.
4. (**확산은 꼭대기를 낮추고 바닥을 높인다**) $u$가 해이고 $(x_0, t_0) \in \Omega \times (0, T)$라 하자. $x$에서의 값이 $u(x, t_0)$인 함수 $\Omega \to \mathbb{R}$가 $x_0$에서 극대이면
   $$
   \partial_tu(x_0, t_0) \le f(u(x_0, t_0))
   $$
   이고, 극소이면 $\partial_tu(x_0, t_0) \ge f(u(x_0, t_0))$이다. 연립방정식의 해에서도 성분 $u_i$가 그러하면 $f_i(u(x_0, t_0))$에 대해 같은 부등식이 성립한다.
:::

:::english
Let $n$ be a natural number and let $\Omega \subseteq \mathbb{R}^n$ be a nonempty open set. Points of $\mathbb{R}^{n+1}$ are written $(x, t)$ with $x \in \mathbb{R}^n$ and $t$ the last coordinate. The metrics on $\mathbb{R}^n$ and $\mathbb{R}^{n+1}$, continuity and partial derivatives are those of their entries. We write $\partial_t$ for the partial derivative in the last variable and $\operatorname{lap}$ for the Laplacian in $x$ only. Here $T$ is a positive number or $\infty$, and $(0, T)$ means $(0, \infty)$ if $T = \infty$.

**The equation and its solutions.** Let $J$ be an interval with at least two points, $f : J \to \mathbb{R}$ continuous and $\kappa > 0$. A function $u : \Omega \times (0, T) \to \mathbb{R}$ is a **solution** of $\partial_tu = \kappa\operatorname{lap} u + f(u)$ exactly when all values of $u$ lie in $J$, $u$ is continuous, the derivatives $\partial_ju$, $\partial_i\partial_ju$ ($1 \le i, j \le n$) and $\partial_tu$ exist at every point of $\Omega \times (0, T)$ and are continuous, and the equation holds at every point. This is a **reaction–diffusion equation**. We call $\kappa$ the diffusivity and $f$ the **reaction term**.

**Systems.** Let $m$ be a natural number, $K \subseteq \mathbb{R}^m$ nonempty, $f = (f_1, \dots, f_m) : K \to \mathbb{R}^m$ continuous and $d_1, \dots, d_m$ positive. A function $u = (u_1, \dots, u_m)$ with values in $K$ is a solution of $\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u)$ ($1 \le i \le m$) if each component has the same continuous derivatives as above and all the equations hold. For $m \ge 2$ we also speak of a **reaction–diffusion system**. The $d_i$ need not be equal.

**Initial and boundary conditions.** Suppose $u$ extends to a continuous function on $\overline{\Omega} \times [0, T)$. Then $u(x, 0) = u_0(x)$ is an initial condition, and a condition prescribing $u(p, t)$ at points $p$ of $\partial\Omega$ is a **Dirichlet condition**. If $\Omega$ is an open interval or an open box and the outward normal derivative of the entry on heat conduction exists, $\partial_\nu u(p, t) = 0$ is the **Neumann condition**. Here $p$ is an endpoint of the interval or an interior point of a face of the box. For systems the conditions are imposed on each component.

**Steady states.** A solution that does not depend on time, that is, a solution with $u(x, t) = U(x)$ for some function $U$ and all $(x, t)$, is a **steady state**. The function $U$ is also called a steady state.

The following hold.

1. (The balance and the equation say the same) Let $u : \Omega \times (0, T) \to \mathbb{R}$ have values in $J$, be continuous and have all the derivatives above, continuous. Regard $u$ as a density and assume that the flux is $q = -\kappa\operatorname{grad} u$ (**Fick's law**). Then $u$ solves the reaction–diffusion equation exactly when the displayed balance holds for every nondegenerate closed box $R \subseteq \Omega$ and all $0 < t_1 < t_2 < T$. Here $\Phi_R(t)$ is the flux of $q$ out of $R$ through its surface at time $t$, as in the entry on heat conduction. For systems the same holds for each component with $q_i = -d_i\operatorname{grad} u_i$.
2. (Relation to the heat equation)
   - (i) If the values of $u$ lie in $J$, then $u$ solves the reaction–diffusion equation exactly when it solves $\partial_tu = \kappa\operatorname{lap} u + F$ with source $F(x, t) = f(u(x, t))$ in the sense of the entry on the heat equation in $n$ variables. For $f = 0$ this is the heat equation with diffusivity $\kappa$.
   - (ii) A system with $m = 1$ is the single equation above if $K$ is an interval with at least two points and $d_1 = \kappa$.
3. (Two extremes) Let $y : (0, T) \to J$ and $U : \Omega \to J$ be functions.
   - (i) $u(x, t) = y(t)$ is a solution exactly when $y$ is differentiable and $y' = f(y)$ on $(0, T)$. In particular, for $c \in J$ the constant function $c$ is a solution exactly when $f(c) = 0$.
   - (ii) $u(x, t) = U(x)$ is a solution exactly when $U$ is twice continuously differentiable and $\kappa\operatorname{lap} U + f(U) = 0$ on $\Omega$.
4. (Diffusion lowers peaks and raises valleys) Let $u$ be a solution and $(x_0, t_0) \in \Omega \times (0, T)$. If the function $\Omega \to \mathbb{R}$ with value $u(x, t_0)$ at $x$ has a local maximum at $x_0$, then $\partial_tu(x_0, t_0) \le f(u(x_0, t_0))$, and if it has a local minimum there, then $\partial_tu(x_0, t_0) \ge f(u(x_0, t_0))$. For a solution of a system the same inequalities with $f_i(u(x_0, t_0))$ hold if the component $u_i$ has this property.
:::

## 직관

들판에 퍼져 사는 풀을 떠올려 봅시다. 어느 자리의 풀이 늘어나는 까닭은 둘뿐입니다. 옆에서 씨가 날아왔거나, 그 자리의 풀이 스스로 늘었거나입니다. 앞의 것이 확산이고 뒤의 것이 반응입니다. 확산항은 이웃의 값과 견주어 높은 곳을 깎고 낮은 곳을 메우며, 그 자리의 값이 얼마인지 자체는 묻지 않습니다. 반응항은 거꾸로 이웃을 보지 않고 그 자리의 값만 봅니다.

둘 가운데 하나만 있으면 이미 아는 문제입니다. 반응이 없으면 열방정식이고, 확산이 없으면 자리마다 따로 도는 상미분방정식 $y' = f(y)$입니다. 재미있는 일은 둘이 함께 있을 때 생깁니다. 반응이 두 상태를 벌려 놓고 확산이 그 사이를 이으면 움직이는 경계가 생기고, 물질이 둘이면 확산이 오히려 무늬를 만들기도 합니다.

(1)은 이 그림이 장부로 옮겨진다는 말입니다. 상자 안의 양의 변화는 겉면으로 드나든 양과 안에서 생긴 양의 합입니다. 여기에 흐름이 밀도의 기울기에 비례한다는 가정을 넣으면 방정식이 나옵니다. 픽의 법칙은 수학의 정리가 아니라 물질이나 생물에 대한 가정입니다.

## 증명

:::idea
새로운 계산은 거의 없습니다. 반응항 $f(u(x, t))$를 이미 아는 열원 $F(x, t)$로 보면 (1)과 (2)는 열방정식에서 증명한 것입니다. (4)는 극대인 점에서 좌표마다의 이계 도함수가 $0$ 이하라는 것입니다.
:::

:::hint
(4)에서 이계 도함수가 양수인 좌표가 있다고 가정해 보세요. 그 좌표의 방향으로 이계도함수 판정법을 쓰면 어떤 점이 되나요?
:::

:::proof
**1의 증명.** $F(x, t) = f(u(x, t))$로 정한 $F : \Omega \times (0, T) \to \mathbb{R}$는 [[composition-of-continuous-maps|연속함수의 합성]]이므로 연속이다. [[heat-conduction-model|열전도의 모형]]에서 $I = (0, T)$, $c = \rho = 1$, $A(x) = \kappa I_n$으로 둔다. 그 항목의 푸리에 법칙의 $q$는 $-\kappa\operatorname{grad} u$이고, 에너지의 보존은 진술의 등식이다. 그 항목의 (1)과 (2)에 의해 이 등식이 모든 $R$, $t_1$, $t_2$에서 성립하는 것은 정확히 $\partial_tu = \kappa\operatorname{lap} u + F$일 때이다. 연립방정식에서는 $F_i(x, t) = f_i(u(x, t))$와 $\kappa = d_i$로 성분마다 같은 말을 한다.

**2의 증명.** (i) $u$가 연속이고 값이 $J$에 들면 $F$가 정해진다. 두 정의가 요구하는 편도함수는 같고, 등식도 같다. (ii) 정의를 견주면 된다.

**3의 증명.** (i) $u(x, t) = y(t)$이면 $\partial_ju = 0$, $\partial_i\partial_ju = 0$이고, $\partial_tu$가 있는 것은 정확히 $y$가 미분가능할 때이며 그 값은 $y'(t)$이다. 따라서 $u$가 해이면 $y' = f(y)$이다. 거꾸로 $y$가 미분가능하고 $y' = f(y)$이면 $y$는 연속이고 $f(y)$도 연속이므로 $y'$도 연속이다. 상수 $y = c$에서는 $y' = 0$이다. (ii) $u(x, t) = U(x)$이면 $\partial_tu = 0$이고, $u$와 $x$에 대한 편도함수가 있고 연속인 것은 $U$의 것이 그러한 것과 같다.

**4의 증명.** $j \in \{1, \dots, n\}$을 잡고 $e_j$를 $j$번째 표준 단위벡터라 하자. $s$에서의 값이 $u(x_0 + se_j, t_0)$인 함수 $h$는 $0$을 품는 열린구간에서 두 번 미분가능하고 $0$에서 극대이므로 [[interior-extremum|극값에서 미분계수는 0 이라는 정리]]에 의해 $h'(0) = 0$이다. $h''(0) > 0$이면 [[second-derivative-test|이계도함수 판정법]]의 (2)에 의해 $h$는 $0$에서 엄격한 극소인데, 이것은 극대라는 것과 어긋난다. 따라서 $\partial_j\partial_ju(x_0, t_0) = h''(0) \le 0$이다. $j$에 대해 더하면 $\operatorname{lap} u(x_0, t_0) \le 0$이고, $\kappa > 0$이므로 방정식에서 결론이 나온다. 극소이면 $h''(0) < 0$일 때 같은 판정법의 (3)과 어긋나므로 $\operatorname{lap} u(x_0, t_0) \ge 0$이다. 연립방정식에서는 $u_i$의 방정식에 같은 논법을 쓴다.
:::

## 예시와 반례

:::example[한계가 있는 개체군]
$u$가 한 자리의 개체의 밀도를 그 자리가 먹여 살릴 수 있는 밀도로 나눈 값이라 합시다. 드물 때는 $u$에 비례해 늘고, $1$에 가까워지면 멈춘다는 것을 가장 간단히 적은 것이 $f(u) = u(1 - u)$이고, 방정식은
$$
\partial_tu = \kappa\operatorname{lap} u + u(1 - u)
$$
입니다. (3)에 의해 상수인 해는 $0$과 $1$뿐입니다. 아무도 없는 들판과 가득 찬 들판입니다. 공간에서의 꼭대기의 값이 $1$보다 크면 (4)에 의해 $\partial_tu \le u(1 - u) < 0$이므로 그 자리의 값은 줄어드는 중입니다.
:::

:::example[두 상태를 잇는 정상해]
$n = 1$, $\Omega = \mathbb{R}$, $\kappa = 1$이고 $f(u) = u - u^3$이라 합시다. 상수인 해는 $-1$, $0$, $1$입니다. 상수가 아닌 정상해도 있습니다.
$$
U(x) = \frac{e^{\sqrt{2}x} - 1}{e^{\sqrt{2}x} + 1}
$$
로 두고 $E = e^{\sqrt{2}x}$라 하면
$$
\begin{aligned}
U' &= \frac{2\sqrt{2}E}{(E + 1)^2} = \frac{1}{\sqrt{2}}(1 - U^2), \\
U'' &= -\sqrt{2}\,UU' = -U(1 - U^2)
\end{aligned}
$$
이므로 $U'' + U - U^3 = 0$입니다. $U$는 왼쪽 멀리에서 $-1$, 오른쪽 멀리에서 $1$에 가까워집니다. 확산은 이 층을 펴려 하고 반응은 두 상태 쪽으로 벌리려 하는데, 모든 점에서 둘이 꼭 맞비깁니다.
:::

:::counterexample[흐름의 법칙을 바꾸면 이 방정식이 아니다]
장부는 그대로 두고 흐름을 $q = -u\operatorname{grad} u$로 바꾸어 봅시다. 붐빌수록 더 멀리 흩어지는 개체군의 모형입니다. 같은 논법으로 얻는 방정식은
$$
\begin{aligned}
\partial_tu &= \operatorname{div}(u\operatorname{grad} u) + f(u) \\
&= u\operatorname{lap} u + \lVert \operatorname{grad} u \rVert^2 + f(u)
\end{aligned}
$$
입니다. 확산계수가 상수가 아니라 $u$이고 기울기의 제곱이 더 붙으므로 이 항목의 방정식이 아닙니다. 방정식의 꼴을 정한 것은 장부가 아니라 픽의 법칙입니다.
:::

:::counterexample[해의 값은 반응항의 정의역을 벗어날 수 없다]
$J = [0, \infty)$이고 $f(u) = -\sqrt{u}$라 합시다. $y(t) = (1 - t/2)^2$은 $0 < t < 2$에서 $y' = -(1 - t/2) = -\sqrt{y}$이므로 (3)에 의해 $u(x, t) = y(t)$는 $T = 2$일 때 해입니다. 같은 식을 $t > 2$까지 쓰면 $y' > 0$이지만 $-\sqrt{y} < 0$이므로 해가 아닙니다. 식이 계속 정해진다고 해서 방정식이 계속 성립하지는 않습니다. $t \ge 2$에서는 $0$으로 두어야 합니다.
:::

## 확인 질문

:::check[양 끝에서 드나듦이 없는 구간에서 반응항이 0 이면 전체의 양은 어떻게 되는가? 반응항이 −u 이면 어떻게 될 것으로 짐작되는가?]
(1)의 장부에서 겉면의 유량과 반응이 모두 없으면 안의 양은 그대로입니다. 반응항이 $-u$이면 안에서 생기는 양은 전체의 양에 $-1$을 곱한 것이므로, 전체의 양 $Q$는 $Q' = -Q$를 따라 $e^{-t}$로 줄어든다고 짐작할 수 있습니다. 자리에 관계없는 해 $u = ce^{-t}$에서는 (3)으로 바로 확인됩니다.
:::

:::check[해가 공간에서 극대인 점에서 f(u) 가 양수이면 그 점의 값은 반드시 늘어나는가?]
아닙니다. (4)가 주는 것은 위쪽 한계뿐입니다. 뾰족한 꼭대기에서는 $\kappa\operatorname{lap} u$가 크게 음수여서 반응으로 느는 양을 이길 수 있습니다. 이를테면 $f(u) = u$, $\kappa = 1$일 때 $u(x, t) = e^{-3t}\cos 2x$는 $\partial_tu = -3u$, $\operatorname{lap} u = -4u$이므로 해입니다($n = 1$). $x = 0$에서 극대이고 $f(u) > 0$이지만 값은 줄어듭니다.
:::
