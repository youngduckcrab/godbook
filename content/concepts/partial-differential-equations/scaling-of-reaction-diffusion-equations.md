---
title: 척도 바꿈으로 매개변수 줄이기
title_en: Reducing Parameters by Scaling in Reaction–Diffusion Equations
aliases: [반응확산 방정식의 척도 바꿈, 무차원화, 단위 바꾸기로 상수 없애기, 거듭제곱 반응항의 크기 바꾸기, 후지타 지수와 크기 바꾸기, nondimensionalization, dimensionless variables, scaling, critical exponent from scaling]
kind: method
field: partial-differential-equations
msc: ["35K57", "35B06", "00A73"]
level: grad
summary: "길이, 시간, 양의 단위를 방정식에 맞게 골라 상수를 줄인다. 확산계수, 성장률, 한계가 있는 로지스틱 반응항은 전체 공간에서는 상수가 하나도 없는 방정식이 되고, 길이가 있는 구간에서는 수 하나만 남는다. 거듭제곱 반응항은 크기 바꾸기로 해가 해로 가며, 전체의 양이 그대로인 지수는 1 + 2/n 이다."
requires: [reaction-diffusion-equation, linear-change-of-variables-in-pde, heat-equation-in-n-variables, heat-conduction-model, interval, derivative-rules, real-power, square-root-exists, exponential-function, integral-on-an-open-set, change-of-variables-on-open-sets, logistic-growth-equation]
sources:
  - ref: langtangen-linge-finite-difference-computing
    loc: "1.2.3절 Scaled model (pp.11–12), 2.3.7절 Working with a scaled PDE model (p.135부터), 5.1.2절 A simple model problem, 식 (5.1) (p.421)"
    checked: original
    note: "1.2.3절은 시간과 양의 단위를 골라 진동의 방정식에서 상수를 없애고, 2.3.7절은 줄의 길이와 처음 모양의 크기를 단위로 삼아 파동방정식을 단위 없는 변수로 적는다. 이 항목의 단계와 같은 발상이다. 식 (5.1)은 상수를 이미 없앤 로지스틱 방정식이다. 반응확산 방정식에 쓴 (1)–(5)의 식과 증명은 이 사이트에서 썼다."
  - ref: gambino-lupo-sammartino-schnakenberg
    loc: "1절 식 (1.1)과 그 뒤의 d, γ 의 설명 (p.1)"
    checked: original
    note: "출처의 방정식에서 교차확산의 항을 빼면 두 확산계수의 비 d 와 양수 γ 가 남는 (4)의 꼴이다."
  - ref: castillo-freire-loayza-abstract-semilinear-heat
    loc: "1절 식 (2)와 그 뒤의 지수 q⋆ 의 설명 (pp.2–3)"
    checked: original
    note: "출처는 방정식 (2)에서 모든 양의 해가 폭발하는 지수와 그렇지 않은 지수를 가르는 수로 후지타 지수 1 + 2/N 을 소개한다. (5)에서 전체의 양이 그대로인 지수 1 + 2/n 과 같은 수이다. 출처의 이 자리는 크기 바꾸기를 쓰지 않는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 [[reaction-diffusion-equation|반응확산 방정식]]
$$
\partial_tu = \kappa\operatorname{lap} u + f(u)
$$
의 해와 점 $(x, t)$의 표기는 그 항목의 것이다. $\kappa > 0$이고 $f : J \to \mathbb{R}$는 연속이며 $J$는 두 점 이상을 품는 구간이다. 새 변수에서는 자리를 $z \in \mathbb{R}^n$, 시각을 $s$로 쓰고, $\operatorname{lap} w$는 $z$에 대한 라플라시안이다.

**쓸 수 있는 때.** 방정식과 자료에 단위가 있는 상수가 들어 있을 때이다. 상수마다 문제를 따로 풀 필요가 있는지, 몇 가지 경우만 풀면 되는지를 풀기 전에 알려 준다. 해의 식을 몰라도 쓸 수 있고 계산 실험을 줄이는 데에도 쓴다.

**절차.**

- (단계 1) 양수 $X_0$, $T_0$, $U_0$을 길이, 시간, 양의 단위로 두고 $u(x, t) = U_0\,w(x/X_0,\ t/T_0)$으로 쓴다.
- (단계 2) 방정식에 넣어 $w$의 방정식 (1)을 얻는다.
- (단계 3) 남은 계수가 되도록 많이 $1$이 되게 $X_0$, $T_0$, $U_0$을 고른다. 고를 수 있는 수는 셋뿐이다.
- (단계 4) 영역, 처음 값, 경계 조건도 새 단위로 옮긴다. 여기에서 남는 수가 문제의 진짜 매개변수이다.
- (단계 5) $w$의 답을 단계 1의 식으로 되돌린다.

**안 되는 때.** 방정식과 자료의 독립인 상수가 셋보다 많으면 대개 다 없앨 수 없다. 영역의 크기, 처음 값의 크기와 너비, 반응항의 문턱이 그런 상수이다. 계수가 자리에 따라 변하면 그 변하는 모양은 남는다. 또 이 방법은 해가 있다는 것도 하나뿐이라는 것도 말해 주지 않는다.

이 방법은 다음 사실에 기댄다.

1. (**기본식**) $X_0, T_0, U_0 > 0$이고 $\Omega \subseteq \mathbb{R}^n$이 공집합이 아닌 열린집합이라 하자. $\Omega' = \{z : X_0z \in \Omega\}$, $T' = T/T_0$($T = \infty$이면 $T' = \infty$), $J' = \{r : U_0r \in J\}$라 하고 $w(z, s) = U_0^{-1}u(X_0z, T_0s)$로 둔다. $u$가 $\Omega \times (0, T)$에서 위의 방정식의 해인 것은 정확히 $w$가 $\Omega' \times (0, T')$에서
   $$
   \partial_sw = \frac{\kappa T_0}{X_0^2}\operatorname{lap} w + \frac{T_0}{U_0}f(U_0w)
   $$
   의 해일 때이다. 이 방정식의 반응항의 정의역은 $J'$이다.
2. (**로지스틱 반응항**) $r, N > 0$이고 $f(u) = ru(1 - u/N)$이면
   $$
   T_0 = \frac{1}{r}, \quad X_0 = \sqrt{\frac{\kappa}{r}}, \quad U_0 = N
   $$
   일 때 (1)의 방정식은 $\partial_sw = \operatorname{lap} w + w(1 - w)$이다. 속력의 단위 $X_0/T_0$은 $\sqrt{\kappa r}$이다.
3. (**구간의 길이**) (2)에서 $n = 1$이고 $\Omega = (0, L)$이면 $\Omega' = (0, L')$이고
   $$
   L' = L\sqrt{\frac{r}{\kappa}}
   $$
   이다. 양 끝의 값이 $0$이라는 조건과 기울기가 $0$이라는 조건은 같은 꼴로 옮겨진다.
4. (**물질이 둘일 때**) $d_1, d_2, L > 0$이고 $u = (u_1, u_2)$가 $\Omega \times (0, T)$에서 $\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u)$의 해라 하자. $X_0 = L$, $T_0 = L^2/d_1$, $U_0 = 1$로 두고 $w_i(z, s) = u_i(X_0z, T_0s)$라 하면
   $$
   \begin{aligned}
   \partial_sw_1 &= \operatorname{lap} w_1 + \gamma f_1(w), \\
   \partial_sw_2 &= d\operatorname{lap} w_2 + \gamma f_2(w), \\
   d &= \frac{d_2}{d_1}, \quad \gamma = \frac{L^2}{d_1}
   \end{aligned}
   $$
   이다.
5. (**거듭제곱 반응항**) $p > 1$인 실수이고 $0$ 이상인 $u$가 $\mathbb{R}^n \times (0, T)$에서 $\partial_tu = \operatorname{lap} u + u^p$의 해라 하자($0^p = 0$으로 둔다). $\lambda > 0$이면
   $$
   u_\lambda(x, t) = \lambda^{2/(p - 1)}u(\lambda x, \lambda^2t)
   $$
   는 $\mathbb{R}^n \times (0, \lambda^{-2}T)$에서 같은 방정식의 해이고, $0 < t < \lambda^{-2}T$에서
   $$
   \begin{aligned}
   &\int_{\mathbb{R}^n} u_\lambda(x, t)\,dx \\
   &\ = \lambda^{\frac{2}{p - 1} - n}\int_{\mathbb{R}^n} u(x, \lambda^2t)\,dx
   \end{aligned}
   $$
   이다(두 쪽이 모두 $\infty$일 수 있다). 지수 $\frac{2}{p - 1} - n$은 정확히 $p = 1 + \frac{2}{n}$일 때 $0$이고, $p < 1 + \frac{2}{n}$이면 양수, $p > 1 + \frac{2}{n}$이면 음수이다.
:::

:::english
Let $n$ be a natural number. Solutions of the reaction–diffusion equation $\partial_tu = \kappa\operatorname{lap} u + f(u)$ and the notation $(x, t)$ are those of its entry. Here $\kappa > 0$, $f : J \to \mathbb{R}$ is continuous and $J$ is an interval with at least two points. In the new variables we write $z \in \mathbb{R}^n$ for position and $s$ for time, and $\operatorname{lap} w$ is the Laplacian in $z$.

**When it applies.** When the equation and the data contain constants that carry units. Before solving anything it tells us whether every choice of constants is a separate problem or whether a few cases suffice. It needs no formula for the solution and also reduces the number of numerical experiments.

**Procedure.**

- (Step 1) Take positive numbers $X_0$, $T_0$, $U_0$ as units of length, time and amount and write $u(x, t) = U_0\,w(x/X_0,\ t/T_0)$.
- (Step 2) Insert this into the equation to get equation (1) for $w$.
- (Step 3) Choose $X_0$, $T_0$, $U_0$ so that as many of the remaining coefficients as possible equal $1$. Only three numbers can be chosen.
- (Step 4) Express the domain, the initial values and the boundary conditions in the new units. The numbers that remain here are the real parameters of the problem.
- (Step 5) Carry the answer for $w$ back with the formula of step 1.

**When it fails.** If the equation and the data contain more than three independent constants, they usually cannot all be removed. The size of the domain, the height and width of the initial values and a threshold in the reaction term are such constants. If the coefficients vary in space, the shape of the variation remains. The method also says nothing about the existence or the uniqueness of solutions.

The method rests on the following facts.

1. (Basic formula) Let $X_0, T_0, U_0 > 0$ and let $\Omega \subseteq \mathbb{R}^n$ be a nonempty open set. Put $\Omega' = \{z : X_0z \in \Omega\}$, $T' = T/T_0$ ($T' = \infty$ if $T = \infty$), $J' = \{r : U_0r \in J\}$ and $w(z, s) = U_0^{-1}u(X_0z, T_0s)$. Then $u$ solves the equation above on $\Omega \times (0, T)$ exactly when $w$ solves $\partial_sw = \frac{\kappa T_0}{X_0^2}\operatorname{lap} w + \frac{T_0}{U_0}f(U_0w)$ on $\Omega' \times (0, T')$. The domain of the reaction term of this equation is $J'$.
2. (Logistic term) Let $r, N > 0$ and $f(u) = ru(1 - u/N)$. With $T_0 = 1/r$, $X_0 = \sqrt{\kappa/r}$ and $U_0 = N$ the equation in (1) is $\partial_sw = \operatorname{lap} w + w(1 - w)$. The unit of speed $X_0/T_0$ is $\sqrt{\kappa r}$.
3. (Length of an interval) If $n = 1$ and $\Omega = (0, L)$ in (2), then $\Omega' = (0, L')$ with $L' = L\sqrt{r/\kappa}$. The condition that the values at the ends are $0$ and the condition that the slopes there are $0$ keep their form.
4. (Two substances) Let $d_1, d_2, L > 0$ and let $u = (u_1, u_2)$ solve $\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u)$ on $\Omega \times (0, T)$. Put $X_0 = L$, $T_0 = L^2/d_1$, $U_0 = 1$ and $w_i(z, s) = u_i(X_0z, T_0s)$. Then $\partial_sw_1 = \operatorname{lap} w_1 + \gamma f_1(w)$ and $\partial_sw_2 = d\operatorname{lap} w_2 + \gamma f_2(w)$ with $d = d_2/d_1$ and $\gamma = L^2/d_1$.
5. (Power terms) Let $p > 1$ be real and let $u \ge 0$ solve $\partial_tu = \operatorname{lap} u + u^p$ on $\mathbb{R}^n \times (0, T)$ (with $0^p = 0$). For $\lambda > 0$ the function $u_\lambda(x, t) = \lambda^{2/(p - 1)}u(\lambda x, \lambda^2t)$ solves the same equation on $\mathbb{R}^n \times (0, \lambda^{-2}T)$, and for $0 < t < \lambda^{-2}T$ we have $\int_{\mathbb{R}^n} u_\lambda(x, t)\,dx = \lambda^{\frac{2}{p - 1} - n}\int_{\mathbb{R}^n} u(x, \lambda^2t)\,dx$ (both sides may be $\infty$). The exponent $\frac{2}{p - 1} - n$ is $0$ exactly for $p = 1 + \frac{2}{n}$, positive for $p < 1 + \frac{2}{n}$ and negative for $p > 1 + \frac{2}{n}$.
:::

## 직관

같은 산을 미터로 재든 피트로 재든 산은 같습니다. 방정식의 상수 가운데에는 이렇게 단위를 고른 탓에 들어온 것이 섞여 있습니다. 확산계수 $\kappa$의 단위는 길이의 제곱을 시간으로 나눈 것이고, 성장률 $r$의 단위는 시간의 역수입니다. 이 둘로 길이를 하나 만들 수 있습니다. 바로 $\sqrt{\kappa/r}$이고, 한 세대쯤의 시간 $1/r$ 동안 개체가 흩어지는 거리의 크기입니다. 이 길이를 자로 쓰면 $\kappa$와 $r$가 방정식에서 사라집니다.

길이 $L$인 서식지가 있으면 그것도 이 자로 잽니다. 그래서 중요한 것은 $L$이 몇 킬로미터인지가 아니라 흩어지는 거리의 몇 배인지입니다. 멀리 흩어지는 생물의 넓은 서식지와 가까이 흩어지는 생물의 좁은 서식지가, 이 배수만 같으면 같은 문제가 됩니다.

(5)는 쓰임이 조금 다릅니다. 반응항이 거듭제곱 하나뿐이면 잣대가 될 상수가 없어서, 단위를 바꾸어도 방정식이 똑같습니다. 대신 해가 해로 옮겨집니다. 이때 전체의 양이 변하지 않는 지수가 꼭 하나 있는데, 좁게 모으는 일과 높이 키우는 일이 그 지수에서 서로 비깁니다.

## 왜 올바른가

**(1) 기본식.** $u(x, t) = U_0w(x/X_0, t/T_0)$입니다. 좌표마다 크기를 바꾸는 것이므로 [[linear-change-of-variables-in-pde|편미분방정식의 일차 변수 바꾸기]]의 (2)에 의해 편도함수가 있고 연속이라는 것은 서로 옮겨지고, $z = x/X_0$, $s = t/T_0$에서
$$
\begin{aligned}
\partial_tu &= \frac{U_0}{T_0}\,\partial_sw, \\
\operatorname{lap} u &= \frac{U_0}{X_0^2}\operatorname{lap} w
\end{aligned}
$$
입니다. 방정식에 넣고 $T_0/U_0$을 곱하면 됩니다. 곱한 수가 양수이므로 거꾸로도 갈 수 있습니다. $u$의 값이 $J$에 든다는 것은 $w$의 값이 $J'$에 든다는 것과 같습니다.

**(2)와 (3).** $\kappa T_0/X_0^2 = \kappa \cdot \frac{1}{r} \cdot \frac{r}{\kappa} = 1$이고
$$
\begin{aligned}
\frac{T_0}{U_0}f(U_0w) &= \frac{1}{rN}\,rNw(1 - w) \\
&= w(1 - w)
\end{aligned}
$$
입니다. $X_0/T_0 = r\sqrt{\kappa/r} = \sqrt{\kappa r}$입니다. (3)에서 $0 < X_0z < L$은 $0 < z < L/X_0$과 같고, 끝에서 $u$의 값과 기울기는 $w$의 것에 양수 $U_0$과 $U_0/X_0$을 곱한 것이므로 $0$인지 아닌지가 그대로입니다.

**(4).** 성분마다 (1)의 계산을 합니다. 확산의 계수는 $d_iT_0/X_0^2 = d_i/d_1$이고 반응의 계수는 $T_0 = L^2/d_1$입니다.

**(5) 거듭제곱 반응항.** $w = u_\lambda$는 (1)에서 $X_0 = \lambda$, $T_0 = \lambda^2$, $U_0 = \lambda^{-2/(p - 1)}$로 둔 것입니다. $T_0/X_0^2 = 1$이고
$$
\begin{aligned}
\frac{T_0}{U_0}(U_0w)^p &= \lambda^2U_0^{p - 1}w^p \\
&= \lambda^2\lambda^{-2}w^p = w^p
\end{aligned}
$$
이므로 $w$는 같은 방정식의 해입니다. 적분은 $y = \lambda x$로 바꾸면 [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (3)과 (5)에 의해
$$
\begin{aligned}
&\int_{\mathbb{R}^n} u(\lambda x, \lambda^2t)\,dx \\
&\quad = \lambda^{-n}\int_{\mathbb{R}^n} u(y, \lambda^2t)\,dy
\end{aligned}
$$
입니다. $p > 1$이므로 $\frac{2}{p - 1} > n$은 $p - 1 < \frac{2}{n}$과 같습니다.

## 예시와 반례

:::example[들판을 번져 가는 동물의 길이와 빠르기]
확산계수가 $\kappa = 0.1\ \mathrm{km^2}$/년이고 성장률이 $r = 0.4$/년인 개체군을 생각합시다. 수는 계산을 보이려고 고른 것입니다. 길이의 단위는
$$
X_0 = \sqrt{\frac{0.1}{0.4}} = 0.5\ \mathrm{km},
$$
시간의 단위는 $T_0 = 2.5$년, 속력의 단위는 $\sqrt{0.1 \cdot 0.4} = 0.2$ km/년입니다. 폭이 $5$ km인 띠 모양 서식지는 새 단위로 $L' = 10$입니다. 상수를 없앤 방정식에서 어떤 모양이 속력 $2$로 움직인다면, 원래의 단위로는 $2\sqrt{\kappa r} = 0.4$ km/년으로 움직이는 것입니다.
:::

:::example[두 배 넓은 상자는 반응이 네 배 센 상자와 같다]
(4)에서 상자의 한 변 $L$을 두 배로 하면 $d$는 그대로이고 $\gamma$가 네 배가 됩니다. 그래서 물질이 둘인 모형을 계산할 때 상자의 크기를 바꾸는 대신 길이가 $1$인 상자에서 $\gamma$만 바꾸면 됩니다. 확산계수 두 개는 그 비 $d$로만 나타납니다. 절대적인 빠르기가 아니라 둘 가운데 어느 쪽이 얼마나 더 빨리 퍼지는지가 모양을 정한다는 말입니다.
:::

:::counterexample[문턱은 없앨 수 없다]
$f(u) = ru(N - u)(u - \theta)$이고 $0 < \theta < N$이라 합시다. $U_0 = N$, $T_0 = 1/(rN^2)$, $X_0 = \sqrt{\kappa T_0}$으로 두면 남는 방정식은
$$
\begin{aligned}
\partial_sw &= \operatorname{lap} w \\
&\quad + w(1 - w)\Bigl(w - \frac{\theta}{N}\Bigr)
\end{aligned}
$$
입니다. 비 $a = \theta/N$은 단위가 없는 수여서 어떤 단위를 골라도 그대로 남습니다. 상수 넷 $\kappa$, $r$, $N$, $\theta$에서 셋을 없앴고 하나가 남았습니다.
:::

:::counterexample[지수 1 에서는 (5)의 크기 바꾸기가 없다]
$p = 1$이면 $\frac{2}{p - 1}$이 정해지지 않습니다. 식만의 문제가 아닙니다. $\partial_tu = \operatorname{lap} u + u$에는 시간의 잣대 $1$이 이미 들어 있습니다. $u(x, t) = e^t$은 해이고, $\lambda > 0$과 실수 $c$에 대해 $\lambda^cu(\lambda x, \lambda^2t) = \lambda^ce^{\lambda^2t}$은 $\partial_tv = \operatorname{lap} v + \lambda^2v$의 해이므로 $\lambda \ne 1$이면 원래 방정식의 해가 아닙니다.
:::

## 확인 질문

:::check[로지스틱 방정식에서 양 끝의 값이 0 인 구간 문제의 상수는 κ, r, N, L 넷이다. 새 단위에서는 몇 개가 남는가? 처음 값은 어떻게 되는가?]
방정식에서는 모두 사라지고 영역에 $L' = L\sqrt{r/\kappa}$ 하나가 남습니다. 처음 값 $u_0$은 $w_0(z) = u_0(X_0z)/N$으로 옮겨집니다. 모양이 정해진 처음 값이라면 그 높이를 $N$으로 나눈 수와 너비를 $X_0$으로 나눈 수가 더 남을 수 있습니다.
:::

:::check[n = 1, p = 2 일 때 λ 가 큰 u_λ 는 u 보다 전체의 양이 큰가 작은가?]
지수는 $\frac{2}{2 - 1} - 1 = 1$이므로 같은 비율의 시각에서 전체의 양은 $\lambda$배입니다. $\lambda > 1$이고 $u$의 양이 양수이면 큽니다. $p = 2$는 $1 + \frac{2}{1} = 3$보다 작습니다. $n = 2$이면 $p = 2$가 바로 $1 + \frac{2}{n}$이므로 양이 그대로입니다.
:::
