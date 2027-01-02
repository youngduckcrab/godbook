---
title: 일차 반응항과 서식지의 임계 크기
title_en: Linear Reaction and the Critical Patch Size
aliases: [임계 크기, 서식지의 임계 크기, 임계 길이, 일차 반응항이 있는 열방정식, 점에서 퍼지는 개체군, critical patch size, critical domain size, KISS model, linear growth with diffusion, Skellam's model]
kind: theorem
field: partial-differential-equations
msc: ["35K57", "35P05", "92D25"]
level: grad
summary: "늘어나는 빠르기가 양에 비례하는 방정식은 지수함수를 곱해 열방정식으로 바꾼다. 경계에서 죽는 유계 영역에서는 성장률이 첫째 디리클레 고윳값보다 작으면 사라지고 크면 한없이 늘어나며, 여기에서 살아남을 수 있는 구간, 상자, 원판, 공의 가장 작은 크기가 나온다. 한 점에서 퍼진 개체군의 경계는 일정한 빠르기 2√r 에 가까워진다."
requires: [reaction-diffusion-equation, comparison-for-semilinear-heat-equations, scaling-of-reaction-diffusion-equations, heat-equation-in-n-variables, dirichlet-heat-problem-on-a-domain, dirichlet-eigenvalues-of-a-bounded-open-set, first-dirichlet-eigenfunction, bounds-for-dirichlet-eigenfunctions, min-max-and-domain-monotonicity, separation-on-boxes-discs-and-balls, zeros-of-bessel-functions, boundary-continuity-by-barriers, classical-solvability-of-the-poisson-problem, convex-set, connected-space, open-set-in-metric-space, integral-on-an-open-set, l2-space-of-an-open-set, heat-kernel-on-rn, open-ball, exponential-function, natural-logarithm, limits-of-exponential-logarithm-and-powers, square-root-exists, derivative-rules, finite-sum-of-reals, logistic-growth-equation]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 13, Stability of the zero steady state (p.71)"
    checked: original
    note: "출처는 구간 (0, X) 에서 0 인 정상해의 둘레로 선형화한 작용소의 디리클레 고윳값이 (jπ/X)² − f′(0) 이므로 (π/X)² < f′(0) 일 때 정확히 불안정하다고 적고, 짧은 구간에서는 경계 조건이 정상해를 안정하게 한다고 설명한다. (3)의 (i)의 길이는 이 조건에서 등호를 둔 것과 같다. 이 항목은 선형 방정식의 해의 극한을 일반의 유계 영역에서 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $r$는 실수이다. [[reaction-diffusion-equation|반응확산 방정식]]
$$
\partial_tu = \operatorname{lap} u + ru
$$
의 반응항은 $u$에 비례하고, $r$는 한 개체당 늘어나는 빠르기이다. $r \le 0$이어도 된다. $\lambda_1(\Omega)$는 유계 열린집합의 첫째 [[dirichlet-eigenvalues-of-a-bounded-open-set|디리클레 고윳값]]이다.

(2)와 (5)에서 $\Omega \subseteq \mathbb{R}^n$은 공집합이 아니고 유계이고 [[connected-space|연결]]인 [[open-set-in-metric-space|열린집합]]이며 $\partial\Omega$의 모든 점에서 [[boundary-continuity-by-barriers|바깥 공 조건]]을 만족한다. $u_0 : \overline{\Omega} \to \mathbb{R}$는 연속이고 $u_0 \ge 0$이며 $\partial\Omega$에서 $0$이고 영함수가 아니다. $\lambda_1 = \lambda_1(\Omega)$이고, $U_1$은 $\lambda_1$의 고유함수 가운데 $\Omega$에서 양수이고 $\int_\Omega U_1^2 = 1$인 것이며([[first-dirichlet-eigenfunction|첫째 고유함수의 부호]]의 (1)) $\partial\Omega$에서 $U_1 = 0$으로 둔다. $c_1 = \int_\Omega u_0U_1$이라 하자.

1. (**열방정식으로 바꾸기**) $\Omega$가 공집합이 아닌 아무 열린집합이고 $0 < T \le \infty$라 하자. $u$가 $\Omega \times (0, T)$에서 위의 방정식의 해인 것은 정확히 $v(x, t) = e^{-rt}u(x, t)$가 그곳에서 열방정식의 해일 때이다.
2. (**경계에서 죽는 영역**) $\overline{\Omega} \times [0, \infty)$에서 연속이고 $\Omega \times (0, \infty)$에서 위의 방정식의 해이며, $\partial\Omega \times [0, \infty)$에서 $0$이고 $u(x, 0) = u_0(x)$인 함수 $u$가 정확히 하나 있다. $u \ge 0$이고 $c_1 > 0$이며, $t$가 $\infty$로 갈 때 다음이 성립한다.
   - (i) $r < \lambda_1$이면 $u(x, t)$는 $\overline{\Omega}$에서 고르게 $0$으로 간다.
   - (ii) $r = \lambda_1$이면 $u(x, t)$는 $\overline{\Omega}$에서 고르게 $c_1U_1(x)$로 간다.
   - (iii) $r > \lambda_1$이면 $\Omega$의 모든 점 $x$에서 $u(x, t)$는 $\infty$로 발산한다.
3. (**임계 크기**) $\kappa > 0$, $r > 0$이고 방정식이 $\partial_tu = \kappa\operatorname{lap} u + ru$라 하자. (2)는 $\lambda_1$을 $\kappa\lambda_1$로 바꾸어 성립한다. 곧 처음 값과 관계없이 $r < \kappa\lambda_1(\Omega)$이면 사라지고, $r > \kappa\lambda_1(\Omega)$이면 안쪽의 모든 점에서 한없이 커진다. 아래의 영역은 모두 (2)의 가정을 만족한다.
   - (i) (구간) 길이가 $L$인 구간에서 $r < \kappa\lambda_1$인 것은 정확히 $L < \pi\sqrt{\kappa/r}$일 때이다.
   - (ii) (상자) 변의 길이가 $\ell_1, \dots, \ell_n$인 열린 상자에서는 정확히
     $$
     \pi^2\sum_{j=1}^{n}\frac{1}{\ell_j^2} > \frac{r}{\kappa}
     $$
     일 때이다.
   - (iii) (원판과 공) $\mathbb{R}^2$의 반지름이 $R$인 원판에서는 정확히 $R < j_{0,1}\sqrt{\kappa/r}$일 때, $\mathbb{R}^3$의 반지름이 $R$인 공에서는 정확히 $R < \pi\sqrt{\kappa/r}$일 때이다. $j_{0,1}$은 [[zeros-of-bessel-functions|베셀 함수의 영점]]의 것이고 $2.40 < j_{0,1} < 2.41$이다.
   - (iv) (큰 영역이 유리하다) $\Omega$와 $\Omega'$이 (2)의 가정을 만족하고 $\Omega \subseteq \Omega'$이며 $r < \kappa\lambda_1(\Omega')$이면 $r < \kappa\lambda_1(\Omega)$이다.
4. (**한 점에서 퍼지는 개체군**) $r > 0$이고 $H$가 [[heat-kernel-on-rn|ℝⁿ 의 열핵]]이라 하자.
   $$
   \begin{aligned}
   u(x, t) &= e^{rt}H(x, t) \\
   &= \frac{1}{(4\pi t)^{n/2}} \\
   &\quad \cdot \exp\Bigl(rt - \frac{\lVert x \rVert^2}{4t}\Bigr)
   \end{aligned}
   $$
   는 $\mathbb{R}^n \times (0, \infty)$에서 위의 방정식의 해이다. $\varrho(t) = 4rt^2 - 2nt\ln(4\pi t)$라 하면, $t > 0$에서 $u(x, t) = 1$인 것은 정확히 $\lVert x \rVert^2 = \varrho(t)$일 때이고 $u(x, t) > 1$인 것은 정확히 $\lVert x \rVert^2 < \varrho(t)$일 때이다. $t$가 충분히 크면 $\varrho(t) > 0$이고, $t$가 $\infty$로 갈 때
   $$
   \frac{\sqrt{\varrho(t)}}{t} \to 2\sqrt{r}
   $$
   이다.
5. (**일차식 아래의 반응항**) $f : \mathbb{R} \to \mathbb{R}$가 [[comparison-for-semilinear-heat-equations|반응항이 있는 방정식의 비교 원리]]의 뜻으로 국소 립시츠이고 $s \ge 0$에서 $f(s) \le rs$라 하자. $w \ge 0$이 $\overline{\Omega} \times [0, \infty)$에서 연속이고 $\Omega \times (0, \infty)$에서 $\partial_tw = \operatorname{lap} w + f(w)$의 해이며 $\partial\Omega \times [0, \infty)$에서 $0$이고 $w(x, 0) \le u_0(x)$이면, $w$는 (2)의 $u$를 넘지 않는다. 따라서 $r < \lambda_1$이면 $w$는 고르게 $0$으로 간다.
:::

:::english
Let $n$ be a natural number and $r$ a real number. The reaction term of $\partial_tu = \operatorname{lap} u + ru$ is proportional to $u$, and $r$ is the growth rate per individual. We allow $r \le 0$. For a bounded open set, $\lambda_1(\Omega)$ is its first Dirichlet eigenvalue.

In (2) and (5), $\Omega \subseteq \mathbb{R}^n$ is a nonempty bounded connected open set satisfying the exterior ball condition at every point of $\partial\Omega$. The function $u_0 : \overline{\Omega} \to \mathbb{R}$ is continuous, $u_0 \ge 0$, $u_0 = 0$ on $\partial\Omega$, and $u_0$ is not the zero function. Put $\lambda_1 = \lambda_1(\Omega)$, and let $U_1$ be the eigenfunction of $\lambda_1$ that is positive on $\Omega$ with $\int_\Omega U_1^2 = 1$. We set $U_1 = 0$ on $\partial\Omega$. Let $c_1 = \int_\Omega u_0U_1$.

1. (Reduction to the heat equation) Let $\Omega$ be any nonempty open set and $0 < T \le \infty$. Then $u$ solves the equation above on $\Omega \times (0, T)$ exactly when $v(x, t) = e^{-rt}u(x, t)$ solves the heat equation there.
2. (Domains with a deadly boundary) There is exactly one function $u$ that is continuous on $\overline{\Omega} \times [0, \infty)$, solves the equation above on $\Omega \times (0, \infty)$, vanishes on $\partial\Omega \times [0, \infty)$ and satisfies $u(x, 0) = u_0(x)$. We have $u \ge 0$ and $c_1 > 0$, and as $t$ tends to $\infty$ the following hold.
   - (i) If $r < \lambda_1$, then $u(x, t)$ tends to $0$ uniformly on $\overline{\Omega}$.
   - (ii) If $r = \lambda_1$, then $u(x, t)$ tends to $c_1U_1(x)$ uniformly on $\overline{\Omega}$.
   - (iii) If $r > \lambda_1$, then $u(x, t)$ diverges to $\infty$ at every point $x$ of $\Omega$.
3. (Critical size) Let $\kappa > 0$, $r > 0$ and consider $\partial_tu = \kappa\operatorname{lap} u + ru$. Then (2) holds with $\lambda_1$ replaced by $\kappa\lambda_1$. That is, whatever the initial value, the solution dies out if $r < \kappa\lambda_1(\Omega)$ and grows without bound at every interior point if $r > \kappa\lambda_1(\Omega)$. All domains below satisfy the assumptions of (2).
   - (i) (Intervals) For an interval of length $L$ we have $r < \kappa\lambda_1$ exactly when $L < \pi\sqrt{\kappa/r}$.
   - (ii) (Boxes) For an open box with side lengths $\ell_1, \dots, \ell_n$ this holds exactly when $\pi^2\sum_{j=1}^{n}\ell_j^{-2} > r/\kappa$.
   - (iii) (Discs and balls) For a disc of radius $R$ in $\mathbb{R}^2$ it holds exactly when $R < j_{0,1}\sqrt{\kappa/r}$, and for a ball of radius $R$ in $\mathbb{R}^3$ exactly when $R < \pi\sqrt{\kappa/r}$. Here $j_{0,1}$ is the first positive zero of the Bessel function $\operatorname{J}_0$, and $2.40 < j_{0,1} < 2.41$.
   - (iv) (Larger domains are better) If $\Omega$ and $\Omega'$ satisfy the assumptions of (2), $\Omega \subseteq \Omega'$ and $r < \kappa\lambda_1(\Omega')$, then $r < \kappa\lambda_1(\Omega)$.
4. (A population spreading from a point) Let $r > 0$ and let $H$ be the heat kernel on $\mathbb{R}^n$. Then $u(x, t) = e^{rt}H(x, t)$ solves the equation above on $\mathbb{R}^n \times (0, \infty)$. Put $\varrho(t) = 4rt^2 - 2nt\ln(4\pi t)$. For $t > 0$ we have $u(x, t) = 1$ exactly when $\lVert x \rVert^2 = \varrho(t)$, and $u(x, t) > 1$ exactly when $\lVert x \rVert^2 < \varrho(t)$. For all sufficiently large $t$ we have $\varrho(t) > 0$, and $\sqrt{\varrho(t)}/t$ tends to $2\sqrt{r}$ as $t$ tends to $\infty$.
5. (Reaction terms below a linear one) Let $f : \mathbb{R} \to \mathbb{R}$ be locally Lipschitz in the sense of the entry on comparison for semilinear heat equations, with $f(s) \le rs$ for $s \ge 0$. Let $w \ge 0$ be continuous on $\overline{\Omega} \times [0, \infty)$, solve $\partial_tw = \operatorname{lap} w + f(w)$ on $\Omega \times (0, \infty)$, vanish on $\partial\Omega \times [0, \infty)$ and satisfy $w(x, 0) \le u_0(x)$. Then $w$ does not exceed the $u$ of (2). Hence $w$ tends to $0$ uniformly if $r < \lambda_1$.
:::

## 직관

숲 한 조각에 사는 벌레를 생각해 봅시다. 숲 안에서는 한 마리당 $r$의 빠르기로 늘어나지만, 숲 밖으로 나가면 죽습니다. 늘어나는 양은 숲의 넓이에 비례하고 나가서 죽는 양은 가장자리에서 정해지므로, 숲이 작으면 죽는 쪽이 이깁니다. 살아남으려면 얼마나 커야 할까요?

열방정식에서는 이미 답을 압니다. 찬 벽에 둘러싸인 방의 온도는 오래 지나면 $e^{-\lambda_1t}$으로 줄어듭니다. 여기에 $e^{rt}$으로 늘어나는 효과를 곱하면 $e^{(r - \lambda_1)t}$이고, 남는 일은 $r$와 $\lambda_1$을 견주는 것뿐입니다. $\lambda_1$은 벽으로 새는 빠르기이고 영역이 클수록 작습니다. 그래서 크기의 문턱이 생깁니다.

벽이 없으면 새는 곳도 없습니다. 한 점에서 출발한 개체군은 늘 늘어나고, 이번에는 얼마나 빨리 넓어지는지가 물음입니다. 늘어나기만 하면 $e^{rt}$이고 멀리까지 간 몫은 $e^{-\lVert x \rVert^2/(4t)}$인데, 둘이 비기는 곳이 $\lVert x \rVert = 2\sqrt{r}\,t$입니다. 확산만 있으면 거리가 $\sqrt{t}$로 늘지만, 번식이 더해지면 $t$에 비례해 늘어납니다.

:::figure{name="linear-reaction-and-critical-patch-size" alt="위 그림은 길이가 1.4π인 구간에서 처음 값과 시각 1.6의 해이다. 해는 처음 값보다 높고 가운데가 부푼 모양이며 첫째 고유함수의 몫을 나타내는 점선과 거의 겹친다. 아래 그림은 길이와 성장률의 평면이고, 점이 문턱 곡선의 위쪽에 있다."}
$\kappa = 1$이고 처음 값이 $\sin\frac{\pi x}{L} + \frac{1}{2}\sin\frac{2\pi x}{L}$일 때의 해입니다. 점선은 첫째 고유함수의 몫 $e^{(r - \lambda_1)t}c_1U_1$입니다. $L$이나 $r$를 바꾸어 아래 그림의 점을 문턱 아래로 내리고 시각을 늘리면 해가 사라지고, 위로 올리면 끝없이 커집니다. $L = \pi$, $r = 1$로 두면 정확히 문턱이고 해는 $c_1U_1$로 다가갑니다.
:::

## 증명

:::idea
$e^{-rt}$을 곱해 열방정식으로 바꾸고, 열흐름이 긴 시간 뒤에 첫째 고유함수 하나로 모인다는 어림을 씁니다.
:::

:::hint
(2)의 (iii)에서는 $c_1 > 0$과 $U_1(x) > 0$이 모두 필요합니다. 어느 가정이 그것을 주나요?
:::

:::proof
**1의 증명.** $e^{-rt}$은 매끄럽고 양수이므로 $u$와 $v$의 편도함수는 함께 있고 함께 연속이다. $\partial_tv = e^{-rt}(\partial_tu - ru)$이고 $\operatorname{lap} v = e^{-rt}\operatorname{lap} u$이므로
$$
\begin{aligned}
&\partial_tv - \operatorname{lap} v \\
&\quad = e^{-rt}(\partial_tu - ru - \operatorname{lap} u)
\end{aligned}
$$
이다.

**2의 증명.** (1)에 의해 구하는 $u$는 정확히 [[dirichlet-heat-problem-on-a-domain|유계 영역의 디리클레 문제]]의 (1)의 $u_0$의 열흐름 $v$에 $e^{rt}$을 곱한 것이므로 하나 있고 하나뿐이다. 그 항목의 (3)에서 영함수의 열흐름과 견주면 $v \ge 0$이다. $u_0U_1$은 $\Omega$에서 연속이고 $0$ 이상이다. $u_0$은 $\partial\Omega$에서 $0$이고 영함수가 아니므로 $u_0(x_1) > 0$인 $x_1 \in \Omega$가 있고 $u_0(x_1)U_1(x_1) > 0$이다. 따라서 [[integral-on-an-open-set|열린집합 위의 적분]]의 (7)의 (i)에 의해 $c_1 > 0$이다.

$\Omega$가 연결이므로 $\lambda_1$의 중복도는 $1$이고 $\lambda_1 < \lambda_2$이다. 같은 항목의 (4)에 의해 실수 $C \ge 0$이 있어 $t \ge 1$, $x \in \overline{\Omega}$에서
$$
\begin{aligned}
&\bigl|u(x, t) - e^{(r - \lambda_1)t}c_1U_1(x)\bigr| \\
&\quad \le Ce^{(r - \lambda_2)t}
\end{aligned}
$$
이다($C = C_\Omega\lVert J_\Omega u_0 \rVert$). [[bounds-for-dirichlet-eigenfunctions|디리클레 고유함수의 크기와 경계]]의 (1)에 의해 $U_1$은 유계이다.

(i) $r < \lambda_1 < \lambda_2$이면 $e^{(r - \lambda_1)t}c_1U_1$과 오른쪽이 모두 고르게 $0$으로 간다. (ii) $r = \lambda_1$이면 오른쪽은 $Ce^{-(\lambda_2 - \lambda_1)t}$이고 $0$으로 간다. (iii) $x \in \Omega$이면 $c_1U_1(x) > 0$이고
$$
\begin{aligned}
&u(x, t) \ge e^{(r - \lambda_1)t} \\
&\quad \cdot \bigl(c_1U_1(x) - Ce^{-(\lambda_2 - \lambda_1)t}\bigr)
\end{aligned}
$$
이다. 괄호는 양수 $c_1U_1(x)$로 가고 앞의 인수는 $\infty$로 발산한다.

**3의 증명.** $w(x, s) = u(x, s/\kappa)$로 두면 [[scaling-of-reaction-diffusion-equations|척도 바꿈으로 매개변수 줄이기]]의 (1)에서 $X_0 = U_0 = 1$, $T_0 = 1/\kappa$인 경우이므로 $w$는 $\partial_sw = \operatorname{lap} w + (r/\kappa)w$의 해이다. (2)를 $r/\kappa$로 쓰고 $r/\kappa$와 $\lambda_1$을 견주면 된다.

구간, 열린 상자, 열린 공은 볼록하므로 [[convex-set|볼록집합]]의 (5)에 의해 연결이고, [[classical-solvability-of-the-poisson-problem|푸아송 방정식의 고전적 해의 존재]]의 (1)의 (i)에 의해 바깥 공 조건을 만족한다. 유계 열린집합의 디리클레 고윳값의 (5)의 (iii)과 (6)에 의해 $\lambda_1$은 상자에서 $\pi^2\sum_{j=1}^{n}\ell_j^{-2}$, 원판에서 $j_{0,1}^2/R^2$이다. 구간은 $n = 1$인 상자이고 옮겨도 $\lambda_1$은 같다(그 항목의 (2)). $\mathbb{R}^3$의 공에서는 [[separation-on-boxes-discs-and-balls|상자·원판·공의 변수분리]]의 (4)의 $\Phi_1(x) = \sin(\pi\lVert x \rVert/R)/\lVert x \rVert$, $\Phi_1(0) = \pi/R$가 고윳값 $\pi^2/R^2$의 고유함수이다. $0 < \lVert x \rVert < R$에서 사인이 양수이므로 $\Phi_1 > 0$이고, 첫째 고유함수의 부호의 (3)에 의해 $\lambda_1 = \pi^2/R^2$이다. 저마다 $r/\kappa < \lambda_1$을 풀면 (i)–(iii)이다. 마지막 어림은 베셀 함수의 영점의 (4)이다. (iv)는 [[min-max-and-domain-monotonicity|최소최대 원리와 영역의 단조성]]의 (3)의 (i)의 $\lambda_1(\Omega') \le \lambda_1(\Omega)$이다.

**4의 증명.** ℝⁿ 의 열핵의 (1)과 이 항목의 (1)에 의해 $u$는 해이다. 로그를 취하면
$$
\begin{aligned}
&\ln u(x, t) \\
&\ = rt - \frac{\lVert x \rVert^2}{4t} - \frac{n}{2}\ln(4\pi t)
\end{aligned}
$$
이고 $4t > 0$을 곱하면 $4t\ln u(x, t) = \varrho(t) - \lVert x \rVert^2$이다. 여기에서 두 동치가 나온다. 또
$$
\frac{\varrho(t)}{t^2} = 4r - \frac{2n\ln(4\pi t)}{t}
$$
이고 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 둘째 항은 $0$으로 가므로 이 값은 $4r > 0$으로 간다. 제곱근은 연속이다.

**5의 증명.** $T > 0$이라 하자. 비교 원리의 (가)의 경우를 $g(s) = rs$로 쓴다. $\mathsf{N}w = f(w) - rw \le 0$이고 $\mathsf{N}u = 0$이며, 포물 경계에서 $w \le u$이다. 따라서 그 항목의 (1)에 의해 $\overline{\Omega} \times [0, T]$에서 $0 \le w \le u$이다. $T$는 아무 양수이고, 마지막 문장은 (2)의 (i)이다.
:::

## 예시와 반례

:::example[살아남을 수 있는 띠와 정사각형과 원]
$\kappa = 0.1\ \mathrm{km^2}$/년, $r = 0.4$/년이면 $\sqrt{\kappa/r} = 0.5$ km입니다. 밖이 치명적일 때 임계 크기는 다음과 같습니다.

- 구간: 길이 $0.5\pi$, 약 $1.57$ km
- 정사각형: $2\pi^2/\ell^2 = r/\kappa = 4$에서 한 변 $\pi/\sqrt{2}$, 약 $2.22$ km이고 넓이는 약 $4.93\ \mathrm{km^2}$
- 원판: 반지름 $0.5j_{0,1}$, 약 $1.20$ km이고 넓이는 약 $4.54\ \mathrm{km^2}$

원판이 정사각형보다 좁은 땅으로 살아남습니다. 가장자리가 짧아 새는 것이 적기 때문입니다.
:::

:::example[점에서 퍼진 개체군의 빠르기는 아래에서 다가간다]
(4)에서 $n = 1$, $r = 1$이라 합시다. $u = 1$인 자리까지의 거리 $\sqrt{\varrho(t)}$를 $t$로 나눈 값은 $t = 10$에서 약 $1.742$, $t = 100$에서 약 $1.964$, $t = 1000$에서 약 $1.995$입니다. $2$로 가지만 로그 항 때문에 천천히 갑니다. 단위를 되돌리면 확산계수가 $\kappa$일 때의 빠르기는 $2\sqrt{\kappa r}$이고, 위의 예의 수로는 $0.4$ km/년입니다.
:::

:::example[한계가 있는 개체군도 작은 서식지에서는 사라진다]
로지스틱 반응항 $f(w) = rw(1 - w/N)$은 $w \ge 0$에서 $f(w) \le rw$입니다. 그래서 (5)에 의해, 경계에서 $0$인 해는 서식지가 임계 크기보다 작으면 사라집니다. 자리가 모자라 덜 늘어나는 것은 사정을 나쁘게 할 뿐입니다. 반대로 서식지가 크면 선형 방정식의 해는 한없이 커지지만, 이 결론은 로지스틱 방정식에 옮길 수 없습니다. 비교는 위쪽으로만 되고, 처음 값이 $N$ 이하인 로지스틱 방정식의 해는 늘 $N$ 이하입니다.
:::

:::counterexample[벽이 막혀 있으면 임계 크기가 없다]
구간 $(0, L)$의 양 끝에서 기울기가 $0$이라고 하면, $u(x, t) = e^{rt}$은 $L$이 아무리 작아도 $\partial_tu = \operatorname{lap} u + ru$의 해이고 $r > 0$이면 한없이 커집니다. 나가서 죽는 개체가 없기 때문입니다. 임계 크기는 확산만의 결과가 아니라 확산과 치명적인 경계가 함께 만드는 것입니다.
:::

## 확인 질문

:::check[r 가 0 이하이면 (2)는 무엇을 말하는가?]
$\lambda_1 > 0$이므로 $r \le 0 < \lambda_1$이고 언제나 (i)입니다. 안에서 늘지 않거나 줄어드는 개체군은 영역이 아무리 커도 사라집니다. $r = 0$이면 찬 벽에 둘러싸인 방의 온도가 $0$으로 간다는 것입니다.
:::

:::check[r = λ₁ 일 때 처음 값을 두 배로 하면 오래 지난 뒤의 분포는 어떻게 되는가? 실제의 개체군에서 이 경우를 기대할 수 있는가?]
$c_1$이 두 배가 되므로 극한 $c_1U_1$도 두 배가 됩니다. 모양은 처음 값과 관계없이 $U_1$이고 크기만 처음 값을 기억합니다. $r$가 조금만 달라져도 (i)이나 (iii)으로 바뀌므로, 이 경우는 두 경우를 가르는 경계일 뿐입니다.
:::
