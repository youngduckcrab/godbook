---
title: 정상해의 선형화 안정성
title_en: Linearized Stability of Steady States
aliases: [선형화 안정성, 정상해의 안정성, 선형화 원리, linearized stability, principle of linearized stability for reaction-diffusion equations]
kind: theorem
field: partial-differential-equations
msc: ["35B35", "35K57", "35B40", "34B24"]
level: grad
summary: "정상해의 안정, 점근 안정, 지수적 안정을 최댓값의 크기로 정의한다. 상수 정상해, 유계 영역의 0, 구간 위의 상수가 아닌 정상해에서 선형화한 방정식의 가장 작은 고윳값이 양수이면 지수적으로 안정하고 음수이면 불안정하다는 것을 비교 원리로 증명하며, 0 이면 아무것도 정해지지 않는다는 것을 예로 보인다."
requires: [reaction-diffusion-equation, monotone-flow-to-steady-states, comparison-on-space-time-regions, reaction-diffusion-on-bounded-domains, reflection-method-for-reaction-diffusion, maximal-solutions-of-reaction-diffusion-equations, spatially-homogeneous-solutions, dirichlet-eigenvalues-of-a-bounded-open-set, first-dirichlet-eigenfunction, bounds-for-dirichlet-eigenfunctions, dirichlet-heat-kernel-of-a-domain, heat-kernel-on-rn, sturm-liouville-eigenfunction-expansion, sturm-liouville-heat-equation, sturm-comparison-theorem, equilibrium-and-stability, uniform-continuity, square-integrable-functions-on-an-open-set, time-map-for-steady-states, diffusive-logistic-equation, bistable-steady-states-on-an-interval, continuously-differentiable, connected-space]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 13, Linearized PDE (pp.69–70), Stability of the zero steady state (p.71), Theorem 13.1 (pp.71–72)"
    checked: original
    note: "출처는 구간의 디리클레 문제에서 선형화한 방정식의 가장 작은 고윳값 τ₁ 이 음수이면 선형적으로 불안정, 0 이상이면 선형적으로 안정하다고 이름 붙이고(p.70), 그 부호를 정하는 판정을 준다. 여기서는 원래의 비선형 방정식의 해에 대한 안정성을 정의하고 (3)과 (4)에서 τ₁(여기서는 μ₁)의 부호와 잇는다. 정상해 0 의 고윳값이 (jπ/X)² − f′(0) 이고 (π/X)² < f′(0) 일 때 선형적으로 불안정하다는 p.71 의 계산은 (2)에서 Ω 가 구간인 경우에 해당한다. 예시 '세제곱 반응항의 높은 정상해'의 반응항 s³ 은 출처가 정리 13.1 바로 뒤에 드는 예와 같다. 출처는 U″ 을, 예시는 U 를 시험함수로 쓴다. 출처의 정의에서 τ₁ = 0 은 선형적으로 안정한 쪽에 들지만, (5)와 반례 '고윳값이 0 이면 나머지 항이 정한다'가 보이듯 비선형 방정식에서는 정해지지 않는다. 진술 (1)–(5)와 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$f : \mathbb{R} \to \mathbb{R}$는 [[continuously-differentiable|연속미분가능]]하다. [[reaction-diffusion-equation|반응확산 방정식]] $\partial_tu = \operatorname{lap} u + f(u)$를 다음 셋 가운데 하나로 푼다. 처음 값과 해는 저마다의 항목의 것이고 최대 존재 시각은 $T^*(u_0)$이다.

- **(R)** 공간은 $\mathbb{R}^n$이고 처음 값은 유계인 연속함수이다([[maximal-solutions-of-reaction-diffusion-equations|최대 존재 시각과 폭발의 양자택일]]).
- **(D)** 유계 열린집합 $\Omega$에서 경계값이 $0$이다([[monotone-flow-to-steady-states|아랫해에서 출발한 해는 단조롭게 정상해로 간다]]의 (D)).
- **(N)** 열린 상자에서 모든 면이 노이만 면이다(같은 항목의 (N)).

**안정성.** $U$가 정상해라 하자. (R)에서는 유계이고 두 번 연속미분가능하며 $\operatorname{lap} U + f(U) = 0$인 함수이고, (D)와 (N)에서는 위 항목의 것이다. 공간 위의 유계 함수 $z$에 대하여 $\lVert z \rVert_\infty$는 $|z|$의 상한이다. $u$는 처음 값이 $u_0$인 해이다.

- 모든 $\varepsilon > 0$에 대하여 $\delta > 0$이 있어, $\lVert u_0 - U \rVert_\infty \le \delta$인 모든 처음 값에서 $T^*(u_0) = \infty$이고 모든 $t \ge 0$에서 $\lVert u(t) - U \rVert_\infty \le \varepsilon$일 때 $U$가 **안정하다**(stable)고 한다. 안정하지 않으면 **불안정하다**고 한다.
- $U$가 안정하고, 어떤 $\delta > 0$이 있어 $\lVert u_0 - U \rVert_\infty \le \delta$이면 $t \to \infty$일 때 $\lVert u(t) - U \rVert_\infty \to 0$이면 $U$가 **점근 안정하다**고 한다.
- $\eta > 0$이라 하자. $\delta > 0$과 $C$가 있어, $\lVert u_0 - U \rVert_\infty \le \delta$이면 $T^*(u_0) = \infty$이고 모든 $t \ge 0$에서
  $$
  \begin{aligned}
  &\lVert u(t) - U \rVert_\infty \\
  &\quad \le Ce^{-\eta t}\lVert u_0 - U \rVert_\infty
  \end{aligned}
  $$
  일 때 $U$가 **비율 $\eta$로 지수적으로 안정하다**고 한다. 그러면 점근 안정하다.

다음이 성립한다.

1. (**상수 정상해**) (R)이나 (N)에서 $f(p) = 0$이라 하자. $f'(p) < 0$이면 상수 $p$는 $0 < \eta < -f'(p)$인 모든 비율 $\eta$로 지수적으로 안정하고, $f'(p) > 0$이면 불안정하다.
2. (**유계 영역의 $0$**) (D)에서 $\Omega$가 [[connected-space|연결]]이고 $f(0) = 0$이라 하자. $\lambda_1$은 $\Omega$의 [[dirichlet-eigenvalues-of-a-bounded-open-set|첫째 디리클레 고윳값]]이다.
   - (i) $f'(0) < \lambda_1$이면 $0$은 $0 < \eta < \lambda_1 - f'(0)$인 모든 비율 $\eta$로 지수적으로 안정하다.
   - (ii) $f'(0) > \lambda_1$이면 $0$은 불안정하다.

(3)과 (4)에서는 $\Omega = (0, L)$의 (D)에서 정상해 $U$를 생각한다. $f(0) = 0$은 가정하지 않는다. 구간 $[0, L]$과 $q = -f'(U)$에 대한 [[sturm-liouville-eigenfunction-expansion|스투름–리우빌 문제]]의 가장 작은 고윳값을 $\mu_1$, 그 고유함수 $e_1$을 $\varphi_1$이라 한다. 곧
$$
\begin{gathered}
-\varphi_1'' - f'(U)\varphi_1 = \mu_1\varphi_1, \\
\varphi_1(0) = \varphi_1(L) = 0
\end{gathered}
$$
이고 $(0, L)$에서 $\varphi_1 > 0$이다.

3. ($\mu_1 > 0$) $U$는 $0 < \eta < \mu_1$인 모든 비율 $\eta$로 지수적으로 안정하다.
4. ($\mu_1 < 0$) $U$는 불안정하다. 더 자세히, $\rho_0 > 0$이 있어 $0 < \varepsilon \le \rho_0$이면 처음 값이 $U + \varepsilon\varphi_1$인 해 $u$는 $t$에 대하여 단조증가이고, 해가 있는 동안
   $$
   \begin{aligned}
   &u(\cdot, t) \ge U \\
   &\quad + \min\{\varepsilon e^{|\mu_1|t/2},\ \rho_0\}\,\varphi_1
   \end{aligned}
   $$
   이다. 이 해는 위로 유계가 아니거나, $U + \rho_0\varphi_1$ 이상인 정상해로 고르게 수렴한다. $U - \varepsilon\varphi_1$에서 출발한 해에는 부등호와 방향을 뒤집은 말이 성립한다.
5. (**경계의 경우**) (1)에서 $f'(p) = 0$이면 안정성이 정해지지 않는다. (R)과 (N)에서 세 반응항 $f(s) = -s^3$, $f(s) = 0$, $f(s) = s^3$은 모두 $f(0) = f'(0) = 0$이지만, 상수 $0$은 차례로 점근 안정하고, 안정하지만 점근 안정하지 않고, 불안정하다.
:::

:::english
Let $f : \mathbb{R} \to \mathbb{R}$ be continuously differentiable. We solve $\partial_tu = \operatorname{lap} u + f(u)$ in one of three settings, with initial data, solutions and maximal existence time $T^*(u_0)$ as in the respective items. **(R)**: the space is $\mathbb{R}^n$ and initial data are bounded and continuous. **(D)**: a bounded open set $\Omega$ with boundary values $0$, as in (D) of the item on monotone flow. **(N)**: an open box all of whose faces are Neumann faces, as in (N) of the same item.

Let $U$ be a steady state: in (R) a bounded, twice continuously differentiable function with $\operatorname{lap} U + f(U) = 0$, in (D) and (N) as in that item. Let $\lVert z \rVert_\infty$ be the supremum of $|z|$ over the space, and let $u$ be the solution with initial datum $u_0$.

- $U$ is **stable** if for every $\varepsilon > 0$ there is $\delta > 0$ such that $\lVert u_0 - U \rVert_\infty \le \delta$ implies $T^*(u_0) = \infty$ and $\lVert u(t) - U \rVert_\infty \le \varepsilon$ for all $t \ge 0$. Otherwise it is **unstable**.
- $U$ is **asymptotically stable** if it is stable and there is $\delta > 0$ such that $\lVert u_0 - U \rVert_\infty \le \delta$ implies $\lVert u(t) - U \rVert_\infty \to 0$ as $t \to \infty$.
- For $\eta > 0$, $U$ is **exponentially stable with rate $\eta$** if there are $\delta > 0$ and $C$ such that $\lVert u_0 - U \rVert_\infty \le \delta$ implies $T^*(u_0) = \infty$ and $\lVert u(t) - U \rVert_\infty \le Ce^{-\eta t}\lVert u_0 - U \rVert_\infty$ for all $t \ge 0$. Then it is asymptotically stable.

The following hold.

1. (**Constant steady states**) In (R) or (N) let $f(p) = 0$. If $f'(p) < 0$, the constant $p$ is exponentially stable with every rate $0 < \eta < -f'(p)$; if $f'(p) > 0$, it is unstable.
2. (**Zero on a bounded domain**) In (D) let $\Omega$ be connected and $f(0) = 0$, and let $\lambda_1$ be the first Dirichlet eigenvalue of $\Omega$.
   - (i) If $f'(0) < \lambda_1$, then $0$ is exponentially stable with every rate $0 < \eta < \lambda_1 - f'(0)$.
   - (ii) If $f'(0) > \lambda_1$, then $0$ is unstable.

In (3) and (4), $U$ is a steady state of (D) on $\Omega = (0, L)$; $f(0) = 0$ is not assumed. Let $\mu_1$ be the smallest eigenvalue of the Sturm–Liouville problem on $[0, L]$ with $q = -f'(U)$ and $\varphi_1$ its eigenfunction $e_1$, so that $-\varphi_1'' - f'(U)\varphi_1 = \mu_1\varphi_1$, $\varphi_1(0) = \varphi_1(L) = 0$ and $\varphi_1 > 0$ in $(0, L)$.

3. ($\mu_1 > 0$) $U$ is exponentially stable with every rate $0 < \eta < \mu_1$.
4. ($\mu_1 < 0$) $U$ is unstable. More precisely, there is $\rho_0 > 0$ such that for $0 < \varepsilon \le \rho_0$ the solution $u$ with initial datum $U + \varepsilon\varphi_1$ is nondecreasing in $t$ and satisfies $u(\cdot, t) \ge U + \min\{\varepsilon e^{|\mu_1|t/2}, \rho_0\}\,\varphi_1$ as long as it exists. This solution is either not bounded above or converges uniformly to a steady state $\ge U + \rho_0\varphi_1$. For the solution starting from $U - \varepsilon\varphi_1$ the same holds with inequalities and directions reversed.
5. (**The borderline case**) If $f'(p) = 0$ in (1), stability is not determined. In (R) and (N) the three reaction terms $f(s) = -s^3$, $f(s) = 0$, $f(s) = s^3$ all satisfy $f(0) = f'(0) = 0$, but the constant $0$ is, respectively, asymptotically stable, stable but not asymptotically stable, and unstable.
:::

## 직관

정상해를 살짝 건드렸을 때 어떻게 될까요? 벗어난 양을 $z = u - U$라 하면
$$
\partial_tz = \operatorname{lap} z + f(U + z) - f(U)
$$
입니다. $z$가 작으면 반응의 차는 거의 $f'(U)z$입니다. 이렇게 바꾼 선형방정식에서는 고유함수마다 따로 움직입니다. 고윳값이 $\mu$인 고유함수의 성분은 $e^{-\mu t}$배가 되므로, 가장 늦게 줄거나 가장 빨리 자라는 것은 가장 작은 고윳값 $\mu_1$의 성분입니다. $\mu_1 > 0$이면 모든 성분이 줄고, $\mu_1 < 0$이면 적어도 하나가 자랍니다.

이것은 아직 선형방정식의 말입니다. 버린 나머지가 작다고 해서 오랜 시간 뒤에도 작다는 보장은 없습니다. 이 항목의 일은 그 사이를 메우는 것입니다. 도구는 비교 원리입니다. 첫째 고유함수 $\varphi_1$은 안쪽에서 양수이므로, $U$의 위아래에 $\varphi_1$ 모양의 담을 세울 수 있습니다. $\mu_1 > 0$이면 담을 $U$ 쪽으로 천천히 좁혀도 해가 담을 넘지 못하고, $\mu_1 < 0$이면 담을 $U$에서 천천히 밀어내도 해가 담보다 더 밖에 있습니다. "천천히"라는 여유가 버린 나머지를 삼킵니다.

담의 모양이 경계에서 $0$이라는 데 어려움이 하나 있습니다. 처음에 벗어난 양은 경계 가까이에서도 $\delta$만큼일 수 있어 담 안에 들어가지 않습니다. 그러나 경계값이 $0$인 확산이 잠깐만 지나면 벗어난 양은 경계에서 거리만큼 작아집니다. 그때부터 담을 세우면 됩니다.

상미분방정식의 [[equilibrium-and-stability|평형점과 점근 안정]]과 견주면 말은 같고 거리만 다릅니다. 여기서는 두 함수의 거리를 가장 많이 벌어진 자리에서 잽니다.

## 증명

:::idea
$U$에 작은 양의 함수를 더하고 뺀 것을 아랫해와 윗해로 쓴다. (1)에서는 상수에 $e^{-\eta t}$를 곱한 것, (2)에서는 상수 $1$의 열흐름에 지수함수를 곱한 것, (3)과 (4)에서는 첫째 고유함수에 지수함수를 곱한 것이다.
:::

:::hint
$\omega(\rho)$를 $|z| \le \rho$일 때 $|f'(U(x) + z) - f'(U(x))|$의 상한으로 두면 $\rho \to 0$일 때 $\omega(\rho) \to 0$이고 $|f(U + z) - f(U) - f'(U)z| \le \omega(|z|)|z|$이다.
:::

:::hint
(3)에서는 먼저 짧은 시각 $t_1$까지 $\lVert u - U \rVert_\infty$가 두 배를 넘지 않음을 보이고, 경계까지의 기울기 추정으로 시각 $t_1$에 $|u - U| \le B\delta\varphi_1$을 얻는다.
:::

:::proof
아래에서 "비교"는 [[comparison-on-space-time-regions|아랫해와 윗해, 시공간 영역 위의 비교 원리]], "디리클레"는 [[reaction-diffusion-on-bounded-domains|반응확산 방정식의 디리클레 문제]], "반사"는 [[reflection-method-for-reaction-diffusion|반사법]]을 가리킨다. 해가 있는 동안 유계이면 모든 시각에서 있다는 것(최대 존재 시각과 폭발의 양자택일의 (2), 디리클레의 (3), 반사의 (1))을 거듭 쓴다.

**1의 증명.** $f'(p) < 0$이고 $0 < \eta < -f'(p)$라 하자. $\delta_0 > 0$이 있어 $0 < |z| \le \delta_0$이면 $f(p + z)/z \le -\eta$이다. $\delta = \lVert u_0 - p \rVert_\infty$가 $0 < \delta \le \delta_0$을 만족한다고 하고 $w(x, t) = p + \delta e^{-\eta t}$로 두면
$$
\begin{aligned}
\partial_tw &= -\eta\,\delta e^{-\eta t} \ge f(w) \\
&= \operatorname{lap} w + f(w)
\end{aligned}
$$
이다. $w$는 고전적인 윗해이고 처음에 $u_0 \le w$이므로 (R)에서는 비교의 (5), (N)에서는 반사의 (5)의 (i)에 의해 $u \le w$이다. 마찬가지로 $u \ge p - \delta e^{-\eta t}$이다. 그래서 해는 모든 시각에서 있고 $C = 1$로 부등식이 성립한다. $\delta = 0$이면 $u = p$이다.

$f'(p) > 0$이면 $\delta_0 > 0$이 있어 $0 < z \le \delta_0$에서 $f(p + z) \ge \frac{1}{2}f'(p)z$이다. 처음 값이 상수 $p + \delta$($0 < \delta < \delta_0$)이면 해는 $y' = f(y)$의 해 $y$이다([[spatially-homogeneous-solutions|자리에 관계없는 해와 그것이 만드는 장벽]]의 (1). (N)에서는 반사의 (1)에 의해 그 제한이다). $y - p \le \delta_0$인 동안 $y - p \ge \delta e^{f'(p)t/2}$이므로 유한한 시각에 $y - p = \delta_0$이 되거나 그 전에 해가 끝난다. $\delta$가 아무리 작아도 그러므로 $p$는 불안정하다.

**2의 증명.** (i) $0 < \eta < \lambda_1 - f'(0)$이라 하고 $\beta = \lambda_1 - \eta$로 두면 $\beta > f'(0)$이다. $\delta_0 > 0$이 있어 $0 < |s| \le \delta_0$이면 $f(s)/s \le \beta$이다.

*열흐름의 크기.* $\Omega$의 [[dirichlet-heat-kernel-of-a-domain|디리클레 열핵]]을 $p_\Omega$라 하자. $t \ge 1$이면 [[square-integrable-functions-on-an-open-set|코시–슈바르츠 부등식]]과 그 항목의 (3)에 의해
$$
\begin{aligned}
&(\mathsf{H}^\Omega_t1)(x)^2 \le \operatorname{vol}(\Omega)\,p_\Omega(x, x, 2t) \\
&\ = \operatorname{vol}(\Omega)\sum_{k=1}^{\infty} e^{-2\lambda_kt}U_k(x)^2 \\
&\ \le \operatorname{vol}(\Omega)\,e^{-2\lambda_1(t - 1)}p_\Omega(x, x, 2)
\end{aligned}
$$
이다. 그 항목의 (4)와 [[heat-kernel-on-rn|ℝⁿ 의 열핵]]의 식에 의해 $p_\Omega(x, x, 2) \le (8\pi)^{-n/2}$이다. $t \le 1$이면 $\mathsf{H}^\Omega_t1 \le 1$이다. 따라서
$$
C_1 = e^{\lambda_1}\max\Bigl\{1,\ \frac{\operatorname{vol}(\Omega)^{1/2}}{(8\pi)^{n/4}}\Bigr\}
$$
로 두면 모든 $t \ge 0$에서 $0 \le \mathsf{H}^\Omega_t1 \le C_1e^{-\lambda_1t}$이다.

*윗해.* $\delta = \sup|u_0|$이 $0 < \delta \le \delta_0/C_1$을 만족한다고 하고 $w(x, t) = \delta e^{\beta t}(\mathsf{H}^\Omega_t1)(x)$로 두자. $0 \le w \le C_1\delta e^{-\eta t} \le \delta_0$이므로 $\Omega \times (0, \infty)$에서
$$
\partial_tw = \operatorname{lap} w + \beta w \ge \operatorname{lap} w + f(w)
$$
이다. $|u| \le w$를 보이면 된다. 처음 시각에 경계에서 $u$와 $w$가 연속이 아닐 수 있으므로 조금 뒤의 시각에서 시작한다. $0 < T < T^*(u_0)$이라 하자. $[0, T]$에서 $u$는 유계이다. 거기서 $|f(u)|$의 한 상계를 $A$라 하고, $0 < \tau < T$라 하자. 적분방정식에서
$$
\begin{aligned}
u(x, \tau) &\le \delta(\mathsf{H}^\Omega_\tau1)(x) + A\tau \\
&\le w(x, \tau) + \xi_\tau, \\
\xi_\tau &= (e^{|\beta|\tau} - 1)C_1\delta + A\tau
\end{aligned}
$$
이다. 둘째 부등식은 $\delta\mathsf{H}^\Omega_\tau1 = e^{-\beta\tau}w(\cdot, \tau)$에서 나온다. $|s| \le \delta_0 + 1$에서의 $f$의 립시츠 상수를 $\mathcal{L}$이라 하고 $z = w + \xi_\tau e^{\mathcal{L}(t - \tau)}$로 두자. $\tau$가 작으면 $[\tau, T]$에서 $0 \le z \le \delta_0 + 1$이고
$$
\begin{aligned}
&\partial_tz - \operatorname{lap} z \ge f(w) + \mathcal{L}(z - w) \\
&\qquad \ge f(z)
\end{aligned}
$$
이다. $\overline{\Omega} \times [\tau, T]$에서 $u$와 $z$는 연속이고, $t = \tau$와 $\partial\Omega$에서 $u \le z$이므로 비교의 (4)에 의해 $u \le z$이다. $\tau \to 0$으로 보내면 $\xi_\tau \to 0$이고 $u \le w$이다. $|s| \le \delta_0$에서 $s < 0$이면 $f(s) \ge \beta s$이므로 $-w$는 아랫해이고, 같은 논증으로 $u \ge -w$이다. $T$는 임의이므로 $u$는 유계이고 모든 시각에서 있으며 $|u| \le C_1\delta e^{-\eta t}$이다.

(ii) $0 < \eta < f'(0) - \lambda_1$이라 하면 $\delta_0 > 0$이 있어 $0 \le s \le \delta_0$에서 $f(s) \ge (\lambda_1 + \eta)s$이다. 최댓값이 $1$인 양의 [[first-dirichlet-eigenfunction|첫째 고유함수]]를 $E$라 하면 [[bounds-for-dirichlet-eigenfunctions|디리클레 고유함수의 크기와 경계]]의 (2)에 의해 $E$는 경계에서 $0$인 연속함수로 늘어난다. $0 < \varepsilon < \delta_0$이고 $v = \varepsilon e^{\eta t}E$이면 $\varepsilon e^{\eta t} \le \delta_0$인 동안
$$
\begin{aligned}
&\partial_tv - \operatorname{lap} v - f(v) \\
&\quad = (\eta + \lambda_1)v - f(v) \le 0
\end{aligned}
$$
이다. 처음 값이 $\varepsilon E$인 해 $u$는 디리클레의 (2)의 (iii)에 의해 $t = 0$까지 연속이므로 비교의 (4)에 의해 $u \ge v$이다. 그래서 해가 먼저 끝나지 않는 한 $\varepsilon e^{\eta t} = \delta_0$인 시각에 $\sup u \ge \delta_0$이다. $\varepsilon$이 아무리 작아도 그러므로 $0$은 불안정하다.

**3과 4의 준비.** $U$는 $[0, L]$에서 연속이고 $U'' = -f(U)$이므로 $[0, L]$에서 두 번 연속미분가능하다. $q = -f'(U)$는 연속이다. [[sturm-liouville-heat-equation|스투름–리우빌 전개로 푸는 열방정식]]의 (7)에 의해 $(0, L)$에서 $\varphi_1 > 0$이고, [[sturm-comparison-theorem|스투름 비교 정리]]의 (1)의 (i)에 의해 $\varphi_1'(0) \ne 0$, $\varphi_1'(L) \ne 0$이므로 $\varphi_1'(0) > 0 > \varphi_1'(L)$이다. 그래서 $\varphi_1(x)/\min\{x, L - x\}$는 $[0, L]$에서 양수인 연속함수로 늘어나고, 어떤 $c_0 > 0$이 있어 $0 \le x \le L$에서
$$
\varphi_1(x) \ge c_0\min\{x, L - x\}
$$
이다. $0 \le \rho \le 1$에서
$$
\begin{aligned}
\omega(\rho) = \sup\{&|f'(U(x) + z) \\
&\ - f'(U(x))| : \\
& 0 \le x \le L,\ |z| \le \rho\}
\end{aligned}
$$
라 하자. $f'$은 유계 닫힌구간에서 [[uniform-continuity|고르게 연속]]이므로 $\rho \to 0$일 때 $\omega(\rho) \to 0$이다. 평균값 정리에 의해 $|z| \le 1$이면 $|f(U + z) - f(U) - f'(U)z| \le \omega(|z|)|z|$이다. $\theta$가 $t$의 함수이고 $\zeta = \theta(t)\varphi_1(x)$, $|\zeta| \le 1$이면 $\zeta_{xx} = -f'(U)\zeta - \mu_1\zeta$이므로
$$
\begin{aligned}
&\partial_t(U + \zeta) - \partial_x\partial_x(U + \zeta) \\
&\qquad - f(U + \zeta) \\
&\ = \theta'\varphi_1 + \mu_1\zeta - \bigl(f(U + \zeta) \\
&\qquad - f(U) - f'(U)\zeta\bigr)
\end{aligned} \ \ (\mathrm{K})
$$
이다.

**3의 증명.** $0 < \eta < \mu_1$이라 하고 $\delta = \lVert u_0 - U \rVert_\infty$라 하자. $\delta = 0$이면 $u = U$이므로 $0 < \delta \le \frac{1}{2}$이라 한다.

*짧은 시각.* $M = \lVert U \rVert_\infty + 1$이라 하고 $[-M, M]$에서 $f$의 립시츠 상수 가운데 $1$ 이상인 것을 $\mathcal{L}$이라 하자. $|s| \le M$이면 $\hat{f}(s) = f(s)$, $s > M$이면 $f(M)$, $s < -M$이면 $f(-M)$으로 두면 $\hat{f}$는 립시츠 상수가 $\mathcal{L}$인 유계 함수이다. 반응항이 $\hat{f}$이고 처음 값이 $u_0$인 해를 $\hat{u}$라 하자. $U$는 이 방정식의 정상해이기도 하다. $t_1 = \frac{1}{2\mathcal{L}}$로 두고, $T \le t_1$이며 $\hat{u}$가 $[0, T]$에서 있다고 하자. 두 적분방정식을 빼면 $Z = \sup|\hat{u} - U|$(상한은 $[0, T]$에서 잡는다)는 유한하고
$$
Z \le \delta + \mathcal{L}t_1Z = \delta + \tfrac{1}{2}Z
$$
이므로 $Z \le 2\delta \le 1$이다. 그래서 $\hat{u}$는 유계이고 $[0, t_1]$에서 있으며 $|\hat{u}| \le M$이다. 거기서 $\hat{f}(\hat{u}) = f(\hat{u})$이므로 해의 유일성(디리클레의 (2)의 (i))에 의해 $u = \hat{u}$이다. 곧 $0 \le t \le t_1$에서 $\lVert u(t) - U \rVert_\infty \le 2\delta$이다.

*경계까지.* $z = u - U$는 $[0, L] \times [\frac{t_1}{2}, t_1]$에서 연속이고, 안쪽에서 $\partial_tz = \partial_x\partial_xz + g$, $g = f(u) - f(U)$이다. 양 끝에서 $u = U = 0$이므로 $z = 0$이고 $g = 0$이다. $|z| \le 2\delta$, $|g| \le 2\mathcal{L}\delta$이다. 아래의 추정은 $z$와 $g$만의 말이므로 $f(0) = 0$은 쓰지 않는다. 반사의 (3)의 (ii)를 처음 시각을 $\frac{t_1}{2}$로 옮기고 $R^2 = \frac{t_1}{8}$로 하여 시각 $t_1$에서 쓰면, $u_0$에 따르지 않는 $B_0$이 있어 $|\partial_xz(x, t_1)| \le B_0\delta$이다. 양 끝에서 $z = 0$이므로 $B = B_0/c_0$으로 두면
$$
\begin{aligned}
|z(x, t_1)| &\le B_0\delta\min\{x, L - x\} \\
&\le B\delta\,\varphi_1(x)
\end{aligned}
$$
이다.

*담.* $m = \max\varphi_1$이라 하고, $\delta$가 $B\delta m \le 1$과 $\omega(B\delta m) \le \mu_1 - \eta$를 만족할 만큼 작다고 하자. $t \ge t_1$에서 $\theta(t) = B\delta e^{-\eta(t - t_1)}$, $\zeta = \theta\varphi_1$로 두면 $(\mathrm{K})$의 오른쪽은 $(\mu_1 - \eta - \omega(\zeta))\zeta$ 이상이므로 $0$ 이상이다. 곧 $U + \zeta$는 윗해이고, 같은 계산으로 $U - \zeta$는 아랫해이다. $t = t_1$에서 $U - \zeta \le u \le U + \zeta$이고 양 끝에서 셋이 모두 $0$이므로 비교의 (4)에 의해 해가 있는 동안 $|u - U| \le \zeta$이다. 따라서 해는 모든 시각에서 있고
$$
\lVert u(t) - U \rVert_\infty \le Bm\delta\,e^{-\eta(t - t_1)}
$$
이다. $t \le t_1$의 부등식과 합쳐 $C = e^{\eta t_1}\max\{2, Bm\}$으로 두면 된다.

**4의 증명.** $\nu = \frac{|\mu_1|}{2}$라 하고 $\rho_0m \le 1$, $\omega(\rho_0m) \le \nu$인 $\rho_0 > 0$을 잡는다. $0 < \varepsilon \le \rho_0$이고 $\theta = \varepsilon e^{\nu t} \le \rho_0$인 동안 $\zeta = \theta\varphi_1$로 두면 $(\mathrm{K})$의 오른쪽은
$$
\bigl(\nu - |\mu_1| + \omega(\zeta)\bigr)\zeta
$$
이하이고, 이것은 $0$ 이하이다. 그래서 $U + \zeta$는 아랫해이고, 처음 값이 $U + \varepsilon\varphi_1$인 해 $u$는 (처음 값이 양 끝에서 $0$이므로 디리클레의 (2)의 (iii)에 의해 $t = 0$까지 연속이고) 비교의 (4)에 의해 $\varepsilon e^{\nu t} \le \rho_0$인 동안 $u \ge U + \varepsilon e^{\nu t}\varphi_1$이다. $\theta$가 상수 $\varepsilon$일 때에도 $(\mathrm{K})$의 오른쪽은 $(-|\mu_1| + \omega(\zeta))\zeta \le 0$이므로 $U + \varepsilon\varphi_1$은 경계조건에 맞는 정상 아랫해이다. 단조 흐름의 (1)의 (i)에 의해 $u$는 $t$에 대하여 단조증가이고, 위로 유계이면 정상해로 고르게 수렴한다. 단조증가이므로 $\varepsilon e^{\nu t} = \rho_0$이 된 뒤에도 $u \ge U + \rho_0\varphi_1$이고, 극한도 그렇다. 해가 먼저 끝나면 위로 유계가 아니다. 어느 경우에도 $\lVert u(t) - U \rVert_\infty$는 $\rho_0m$ 이상이 되거나 해가 유한한 시각에 끝나며, $\varepsilon$은 얼마든지 작게 잡을 수 있으므로 $U$는 불안정하다. 아래쪽은 $-u$가 만족하는, 반응항이 $-f(-s)$인 방정식에 이것을 쓴 것이다.

**5의 증명.** $|u_0| \le \delta$라 하자. $f(s) = -s^3$이면 $y' = -y^3$, $y(0) = \delta$의 해 $y = \delta(1 + 2\delta^2t)^{-1/2}$은 윗해이고 $-y$는 아랫해이므로 (1)에서처럼 $|u| \le y$이다. 그래서 점근 안정하다. $f = 0$이면 $|u| \le \delta$이므로 안정하고, 상수 $\delta$는 움직이지 않으므로 점근 안정하지 않다. $f(s) = s^3$이면 처음 값이 상수 $\delta > 0$인 해는 자리에 관계없는 해와 그것이 만드는 장벽의 (2)의 (iii)에 의해 시각 $\frac{1}{2\delta^2}$에 폭발하므로 불안정하다.
:::

## 예시와 반례

:::example[문턱이 있는 동물의 두 정상해]
$f(s) = s(1 - s)(s - 0.2)$이고 $L = 10$이면 양의 정상해가 둘 있고 높이는 $0.4450$과 $0.9159$입니다([[bistable-steady-states-on-an-interval|쌍안정 반응항의 구간 위의 정상해]]의 예와 같은 수입니다). 선형화한 문제의 가장 작은 고윳값을 격자로 계산하면 낮은 쪽은 $\mu_1 \approx -0.157$, 높은 쪽은 $\mu_1 \approx 0.277$입니다. (4)와 (3)에 의해 낮은 쪽은 불안정하고 높은 쪽은 안정합니다.

수에는 시간의 뜻이 있습니다. 높은 쪽에서는 벗어난 양이 시각 $1/0.277 \approx 3.6$마다 $e$분의 $1$로 줄고, 낮은 쪽에서는 시각 $1/0.157 \approx 6.4$마다 $e$배로 자랍니다. 낮은 쪽의 $0.01$만 한 어긋남이 $0.1$이 되는 데는 $6.4\ln 10 \approx 15$가 걸립니다. 불안정한 상태도 한동안은 멈춘 듯이 보일 수 있습니다.
:::

:::example[세제곱 반응항의 높은 정상해]
$f(s) = s^3$이고 $L = 1$이면 양의 정상해 $U$가 정확히 하나 있고 높이는 약 $3.708$입니다([[time-map-for-steady-states|길이 함수로 정상해 세기]]의 (6)). $-U'' = U^3$에 $U$를 곱하여 적분하면 $\int U'^2 = \int U^4$이므로
$$
\begin{aligned}
&\int_0^1 \bigl(U'^2 - f'(U)U^2\bigr) \\
&\quad = \int_0^1 (U^4 - 3U^4) < 0
\end{aligned}
$$
이고, 스투름–리우빌 문제의 고유함수 전개의 (6)에 의해 $\mu_1 < 0$입니다. 수치로는 $\mu_1 \approx -20.63$입니다. $U$는 불안정합니다.

한편 $0$은 $f'(0) = 0 < \pi^2$이므로 (2)에 의해 지수적으로 안정합니다. 그런데 $U + \varepsilon\varphi_1$에서 출발한 해는 $U$보다 큰 정상해가 없으므로 (4)에 의해 위로 유계가 아닙니다. 안정하다는 것은 가까이에서 출발한 해에 대한 말이고, 멀리서 출발한 해에 대해서는 아무 말도 하지 않습니다.
:::

:::example[로지스틱 방정식의 0 과 양의 정상해]
$f(s) = s(1 - s)$이고 $L = 5$이면 $\lambda_1 = \pi^2/25 \approx 0.395 < 1 = f'(0)$이므로 $0$은 불안정합니다. 양의 정상해에서는 $\mu_1 \approx 0.597$이 나와 안정합니다. [[diffusive-logistic-equation|확산이 있는 로지스틱 방정식]]의 (2)는 더 센 말을 합니다. $0$이 아닌 $0$ 이상의 모든 처음 값이 이 정상해로 갑니다. 선형화가 더해 주는 것은 빠르기입니다. 마지막에는 적어도 $e^{-0.59t}$의 빠르기로 다가갑니다.
:::

:::counterexample[고윳값이 0 이면 나머지 항이 정한다]
$(0, \pi)$의 (D)에서도 같은 일이 일어납니다. $\lambda_1 = 1$이므로 $f(s) = s$이면 $0$에서의 고윳값은 $\lambda_1 - f'(0) = 0$입니다. $\varepsilon\sin x$는 모든 $\varepsilon$에서 정상해이므로 $0$은 점근 안정하지 않습니다. $f(s) = s - s^3$이면 $f'(0)$은 그대로인데, 확산이 있는 로지스틱 방정식의 (1)에 의해 $0$ 이상인 모든 처음 값의 해가 $0$으로 갑니다. 선형화한 방정식은 둘이 똑같아서 이 차이를 볼 수 없습니다.
:::

## 확인 질문

:::check[길이 4 인 구간의 (D)에서 f(s) = s(1 − s)/2 입니다. 0 은 안정합니까? 안정하다면 어떤 비율로 다가갑니까?]
$\lambda_1 = \pi^2/16 \approx 0.617$이고 $f'(0) = 0.5$이므로 (2)의 (i)에 의해 지수적으로 안정합니다. 비율은 $0.617 - 0.5 = 0.117$보다 작은 모든 양수입니다. 반응이 없을 때의 비율 $0.617$에 견주어 다섯 배쯤 느립니다. 문턱에 가까울수록 회복이 느려집니다.
:::

:::check[(3)에서 μ₁ > 0 을 μ₁ ≥ 0 으로 바꾸면 U 가 안정하다는 결론만이라도 남습니까?]
남지 않습니다. $(0, \pi)$의 (D)에서 $f(s) = s + s^3$이고 $U = 0$이면 $\mu_1 = 1 - 1 = 0$입니다. $\varepsilon > 0$이고 $v = \varepsilon\sin x$이면 $v'' + f(v) = v^3 \ge 0$이므로 $v$는 경계조건에 맞는 정상 아랫해이고, 거기서 출발한 해는 늘어납니다. 이 방정식에는 양의 정상해가 없으므로($\sin x$를 곱하여 적분하면 $\int U^3\sin x\,dx = 0$이 됩니다) 해는 위로 유계가 아니고, $0$은 불안정합니다.
:::
