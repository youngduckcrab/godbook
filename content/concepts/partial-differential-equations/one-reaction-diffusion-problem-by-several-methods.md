---
title: "한 문제를 여러 방법으로: 구간 위의 로지스틱 방정식"
title_en: "One Reaction–Diffusion Problem by Several Methods: the Logistic Equation on an Interval"
aliases: [로지스틱 방정식 한 문제를 여러 방법으로 풀기, 구간 위의 로지스틱 방정식, 로지스틱 정상해의 분기와 높이, one reaction-diffusion problem by several methods, diffusive logistic equation on an interval]
kind: proposition
field: partial-differential-equations
msc: ["35K57", "35B32", "35B35", "65M06"]
level: grad
summary: "양 끝의 값이 0 인 구간에서 로지스틱 반응항의 방정식을 여덟 가지 방법으로 푼다. 선형 어림, 길이 함수, 단조로운 흐름, 선형화, 단조 반복, 분기, 차분법, 분할이 같은 정상해에 대해 저마다 무엇을 알려 주고 무엇은 알려 주지 않는지를 증명하고 계산으로 견준다."
requires: [reaction-diffusion-equation, reaction-diffusion-on-bounded-domains, monotone-flow-to-steady-states, time-map-for-steady-states, linearized-stability-of-steady-states, implicit-explicit-scheme-for-reaction-diffusion, lie-splitting-for-reaction-diffusion, convex-set, classical-solvability-of-the-poisson-problem, diffusive-logistic-equation, comparison-on-space-time-regions, integration-by-parts, monotone-iteration-for-steady-states, bifurcation-of-steady-states-by-shooting]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 13, Steady states (p.69), Stability of the zero steady state (p.71), Time maps and linearized stability, Theorem 13.3 과 그 증명 (pp.74–77)"
    checked: original
    note: "출처는 구간 (0, X) 에서 0 인 정상해가 (π/X)² < f′(0) 일 때 정확히 선형으로 불안정하다고 적는다. (1)과 (2)의 길이 π 가 f′(0) = 1 일 때의 이 문턱이다. 출처의 길이 함수는 왼쪽 끝의 기울기로 정상해를 나타내고, 이 항목은 최댓값으로 나타낸다. 출처의 Theorem 13.3 은 길이 함수가 기울기에 대하여 늘어나면 첫째 고윳값이 0 이상이라는 것이다. (4)는 길이 함수를 거치지 않고 고윳값이 양수임을 적분의 비로 보인다. p.69 에 X = π, f(y) = y 일 때의 정상해 sin x 가 있고, 반례 '길이가 꼭 문턱이면'의 선형 방정식에서 줄지 않는 해와 같은 대상이다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "5.4.2절 Picard iteration 문단 (p.454), 5.6.3절 pp.464–467"
    checked: original
    note: "출처는 공간이 없는 로지스틱 방정식을 u′ = u 와 u′ = −u² 으로 나누어 풀고, 오래 지난 뒤의 값이 큰 간격에서 20–30% 어긋난다고 적는다. (8)도 분할이 오래 지난 뒤의 값을 어긋나게 한다는 것이지만, 나누는 것은 확산과 반응이고 두 부분을 모두 정확히 푼다. 5.4.2절은 차분한 비선형 경계값 문제에서 앞 단계의 값을 넣고 선형 연립방정식을 되풀이해 푼다. (5)는 차분하기 전의 미분방정식에서 같은 생각을 쓰며, 양변에 V 를 더해 순서가 지켜지게 한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$L > 0$이고 $f(s) = s(1 - s)$이다. 구간 $(0, L)$에서 [[reaction-diffusion-equation|반응확산 방정식]]의 [[reaction-diffusion-on-bounded-domains|디리클레 문제]]
$$
\begin{aligned}
&\partial_tu = \partial_x^2u + u(1 - u), \\
&u(0, t) = u(L, t) = 0
\end{aligned}
$$
을 본다. 정상해는 [[monotone-flow-to-steady-states|아랫해에서 출발한 해는 단조롭게 정상해로 간다]]의 (D)의 것이고, $(0, L)$에서 양수인 것을 양의 정상해라 한다. $\lambda_1 = \dfrac{\pi^2}{L^2}$, $\vartheta = 1 - \lambda_1$, $S(x) = \sin\dfrac{\pi x}{L}$로 쓴다. $\vartheta > 0$인 것은 $L > \pi$인 것과 같다. 다음이 성립한다.

1. (**선형 방정식으로 위아래를 막기**) $\varepsilon > 0$이고 $u$가 처음 값이 $\varepsilon S$인 해라 하자. $y$를 $y' = \vartheta y - y^2$, $y(0) = \varepsilon$의 해라 하면 모든 $x \in [0, L]$과 $t \ge 0$에서
   $$
   y(t)S(x) \le u(x, t) \le \varepsilon e^{\vartheta t}S(x)
   $$
   이다. $\vartheta \ne 0$이면 $y(t) = \dfrac{\vartheta}{1 + (\vartheta/\varepsilon - 1)e^{-\vartheta t}}$이다. 따라서 $L < \pi$이면 $u$는 지수적으로 사라지고, $L > \pi$이면 $y(t) \to \vartheta$이므로 사라지지 않는다.
2. (**길이 함수**) 양의 정상해가 있는 것은 정확히 $L > \pi$일 때이고, 그때 하나뿐이다. 이것을 $U$라 하고 $m = \max U$라 하면, $m$은 $f$의 [[time-map-for-steady-states|길이 함수]] $\Lambda$에 대하여 $\Lambda(m) = L$인 하나뿐인 수이고 $\vartheta \le m < 1$이다.

   (3)–(8)에서는 $L > \pi$이고 $U$와 $m$은 (2)의 것이다.
3. (**단조로운 흐름**) 처음 값이 $0$ 이상이고 영함수가 아닌 유계 연속함수이면 해는 고르게 $U$로 간다. 처음 값이 상수 $1$이면 해는 $t$에 대하여 단조감소하고, $0 < \varepsilon \le \vartheta$이고 처음 값이 $\varepsilon S$이면 단조증가한다.
4. (**선형화**) $U$에서의 [[linearized-stability-of-steady-states|선형화]]의 가장 작은 고윳값을 $\mu_1$, 그 양의 고유함수를 $\varphi_1$이라 하면
   $$
   \mu_1 = \frac{\int_0^L U^2\varphi_1}{\int_0^L U\varphi_1}
   $$
   이고 $0 < \mu_1 < m$이다. 그래서 $U$는 $0 < \eta < \mu_1$인 모든 비율 $\eta$로 지수적으로 안정하다.
5. (**단조 반복**) $V_0$에서 시작하여
   $$
   \begin{aligned}
   &-V_{j+1}'' + V_{j+1} = 2V_j - V_j^2, \\
   &V_{j+1}(0) = V_{j+1}(L) = 0
   \end{aligned}
   $$
   을 되풀이해 푼다. $V_0 = 1$이면 $(V_j)$는 단조감소하며, $V_0 = \vartheta S$이면 단조증가하며 $U$로 고르게 수렴한다.
6. (**분기**) $L$이 $\pi$로 내려가면
   $$
   \begin{aligned}
   &\frac{m}{\vartheta} \to \frac{3\pi}{8}, \\
   &\sup_{0 \le x \le L}\Bigl| \frac{U(x)}{m} - S(x) \Bigr| \to 0
   \end{aligned}
   $$
   이다.
7. (**차분법**) $J \ge 2$, $h = \dfrac{L}{J}$, $0 < k \le 1$이라 하고, 끝값이 $0$인 $\theta = 1$의 [[implicit-explicit-scheme-for-reaction-diffusion|음함수–양함수 차분법]]을 모든 성분이 $1$인 $U^0$에서 시작한다. $U^m$의 성분은 $m$에 대하여 모두 단조감소하고, 모든 성분이 양수인 차분 정상해 $U_h$로 수렴한다. 그런 차분 정상해는 $U_h$ 하나뿐이므로 극한은 $k$에 따르지 않는다. 또 $\mu_h = \dfrac{4}{h^2}\sin^2\dfrac{\pi}{2J}$로 두면 $0 < \mu_h < \lambda_1$이고 $U_h$의 $j$번째 성분은 $(1 - \mu_h)\sin\dfrac{\pi j}{J}$ 이상이다.
8. (**분할**) $k > 0$이면 $U$에서 시작한 [[lie-splitting-for-reaction-diffusion|리 분할]]의 값은 점마다 단조증가하고, $V_k \ge U$이면서 $V_k \ne U$인, 한 걸음에 바뀌지 않는 연속함수 $V_k$로 고르게 수렴한다.
:::

:::english
Let $L > 0$ and $f(s) = s(1 - s)$. On the interval $(0, L)$ consider the Dirichlet problem for the reaction–diffusion equation
$$
\begin{aligned}
&\partial_tu = \partial_x^2u + u(1 - u), \\
&u(0, t) = u(L, t) = 0.
\end{aligned}
$$
Steady states are those of problem (D) in the entry on monotone flow to steady states; those positive on $(0, L)$ are called positive steady states. Write $\lambda_1 = \dfrac{\pi^2}{L^2}$, $\vartheta = 1 - \lambda_1$, $S(x) = \sin\dfrac{\pi x}{L}$. Then $\vartheta > 0$ if and only if $L > \pi$. The following hold.

1. (Bounds from above and below by linear equations) Let $\varepsilon > 0$ and let $u$ be the solution with initial data $\varepsilon S$. If $y$ solves $y' = \vartheta y - y^2$, $y(0) = \varepsilon$, then for all $x \in [0, L]$ and $t \ge 0$
   $$
   y(t)S(x) \le u(x, t) \le \varepsilon e^{\vartheta t}S(x).
   $$
   If $\vartheta \ne 0$, then $y(t) = \dfrac{\vartheta}{1 + (\vartheta/\varepsilon - 1)e^{-\vartheta t}}$. Hence $u$ dies out exponentially if $L < \pi$, and it does not die out if $L > \pi$, since then $y(t) \to \vartheta$.
2. (Time map) A positive steady state exists if and only if $L > \pi$, and then there is only one. Call it $U$ and let $m = \max U$. Then $m$ is the unique number with $\Lambda(m) = L$, where $\Lambda$ is the time map of $f$, and $\vartheta \le m < 1$.

   In (3)–(8) let $L > \pi$ and let $U$ and $m$ be those of (2).
3. (Monotone flow) If the initial data are bounded, continuous, nonnegative and not identically zero, the solution tends uniformly to $U$. With initial data the constant $1$ the solution is decreasing in $t$; with initial data $\varepsilon S$, $0 < \varepsilon \le \vartheta$, it is increasing.
4. (Linearization) Let $\mu_1$ be the smallest eigenvalue of the linearization at $U$ and $\varphi_1$ its positive eigenfunction. Then
   $$
   \mu_1 = \frac{\int_0^L U^2\varphi_1}{\int_0^L U\varphi_1}
   $$
   and $0 < \mu_1 < m$. Hence $U$ is exponentially stable with every rate $\eta$ such that $0 < \eta < \mu_1$.
5. (Monotone iteration) Starting from $V_0$, solve repeatedly
   $$
   \begin{aligned}
   &-V_{j+1}'' + V_{j+1} = 2V_j - V_j^2, \\
   &V_{j+1}(0) = V_{j+1}(L) = 0.
   \end{aligned}
   $$
   If $V_0 = 1$, then $(V_j)$ decreases, and if $V_0 = \vartheta S$, it increases, and in both cases it converges uniformly to $U$.
6. (Bifurcation) As $L$ decreases to $\pi$,
   $$
   \begin{aligned}
   &\frac{m}{\vartheta} \to \frac{3\pi}{8}, \\
   &\sup_{0 \le x \le L}\Bigl| \frac{U(x)}{m} - S(x) \Bigr| \to 0.
   \end{aligned}
   $$
7. (Finite differences) Let $J \ge 2$, $h = \dfrac{L}{J}$, $0 < k \le 1$, and start the implicit–explicit scheme with $\theta = 1$ and end values $0$ from the vector $U^0$ with all components $1$. The components of $U^m$ all decrease in $m$ and converge to a discrete steady state $U_h$ with all components positive. It is the only such discrete steady state, so the limit does not depend on $k$. Moreover, with $\mu_h = \dfrac{4}{h^2}\sin^2\dfrac{\pi}{2J}$, one has $0 < \mu_h < \lambda_1$, and the $j$th component of $U_h$ is at least $(1 - \mu_h)\sin\dfrac{\pi j}{J}$.
8. (Splitting) For $k > 0$ the values of Lie splitting started from $U$ increase monotonically at every point and converge uniformly to a continuous function $V_k$ that is unchanged by one step and satisfies $V_k \ge U$, $V_k \ne U$.
:::

## 직관

길이 $L$인 숲에 밀도가 $1$까지 차는 동물이 살고 숲 밖에서는 죽습니다. 이 한 문제에 지금까지 배운 방법을 차례로 대어 봅니다. 답은 하나이지만 방법마다 보여 주는 면이 다릅니다.

| 방법 | 알려 주는 것 | 알려 주지 않는 것 |
|---|---|---|
| 선형 어림 (1) | 살아남는 길이의 문턱, 처음에 자라는 빠르기 | 끝의 높이. 위쪽 어림은 한없이 커진다 |
| 길이 함수 (2) | 정상해의 수와 높이 | 해가 그리로 가는지 |
| 단조로운 흐름 (3) | 모든 해가 가는 곳 | 얼마나 빨리 가는지 |
| 선형화 (4) | 마지막에 다가가는 빠르기 | 멀리서 시작한 해의 처음 |
| 단조 반복 (5) | 정상해를 양쪽에서 끼는 계산 | 시간에 따른 움직임 |
| 분기 (6) | 문턱 바로 위의 높이와 모양을 적는 식 | 문턱에서 먼 길이 |
| 차분법 (7) | 어느 시각의 값이든 | 간격을 줄이기 전에는 오차의 크기 |
| 분할 (8) | 정해진 시각의 값 | 정확한 정상해 |

문턱 위에서는 높이가 $\vartheta$에 비례하여 $0$에서부터 자랍니다. 벽이 빼앗는 만큼을 빼고 남은 성장률 $\vartheta$와, 붐벼서 잃는 양 $u^2$이 맞서는 곳에서 멈추기 때문입니다. 모양이 $mS$라면 둘의 균형은 $S$를 곱해 적분한 식 $\vartheta m\int S^2 = m^2\int S^3$이고, 두 적분의 비 $\frac{L/2}{4L/(3\pi)} = \frac{3\pi}{8}$가 (6)의 수입니다.

차분법과 분할의 차이는 눈여겨볼 만합니다. 차분법에서는 멈춘 값이 시각의 간격에 따르지 않습니다. 걸음마다 확산과 반응이 같은 식 안에서 맞서기 때문입니다. 분할에서는 확산이 깎아 놓은 것을 반응이 되돌려 놓는 일을 번갈아 하고, 반응을 마친 순간에 재면 늘 조금 높습니다.

## 증명

:::idea
(1)은 $S$에 시각의 함수를 곱한 것을 아랫해와 윗해로 쓴다. (2)와 (3)은 확산 로지스틱 방정식의 정리를 $r = 1$, $\Omega = (0, L)$에 쓴 것이다. (4)는 $U$가 $-\varphi'' - (1 - U)\varphi = 0$의 해라는 것을 쓴다. (6)은 길이를 $\pi$로 맞추어 반응의 세기를 매개변수로 만들고 분기 정리를 쓴다. (7)은 차분법의 순서와, 두 정상해를 서로 곱해 더하는 계산으로 얻는다.
:::

:::hint[1단계: 아랫해와 윗해]
$yS$를 방정식에 넣으면 무엇이 남는가? $S^2 \le S$를 써라.
:::

:::hint[2단계: 고윳값의 식]
$\varphi_1$의 방정식에 $U$를, $U$의 방정식에 $\varphi_1$을 곱해 적분하라.
:::

:::hint[3단계: 차분 정상해가 하나인 까닭]
두 정상해 $V \le W$에 대하여 $\sum_j W_j(AV)_j = \sum_j V_j(AW)_j$를 써라.
:::

:::proof
$\Omega = (0, L)$은 유계 연결 열린집합이고 [[convex-set|볼록]]하므로 바깥 공 조건을 만족하며([[classical-solvability-of-the-poisson-problem|푸아송 방정식의 고전적 해의 존재]]의 (1)), 첫째 디리클레 고윳값은 $\lambda_1$이다. $f$는 [[diffusive-logistic-equation|확산 로지스틱 방정식]]의 가정을 $r = f'(0) = 1$로 만족한다. 아래에서 "로지스틱 항목"은 이 항목을 가리킨다.

**1의 증명.** 로지스틱 항목의 (1)과 (2)에 의해 해는 모든 시각에 있고, 디리클레 문제의 (2)의 (iii)에 의해 $[0, L] \times [0, \infty)$에서 연속이다. $S'' = -\lambda_1S$이고 $0 \le S \le 1$이다. $\overline{w} = \varepsilon e^{\vartheta t}S$는 $\partial_t\overline{w} - \partial_x^2\overline{w} = \overline{w} \ge f(\overline{w})$이므로 윗해이다. $y$는 $y > 0$인 동안 $y' \le \vartheta y$이므로 유한한 시각에 커지지 않고, 상수해 $0$과 만나지 않으므로 늘 양수이며, 모든 $t \ge 0$에서 정해진다. $\underline{w} = yS$에 대하여
$$
\begin{aligned}
&\partial_t\underline{w} - \partial_x^2\underline{w} - f(\underline{w}) \\
&\quad = (y' + \lambda_1y - y)S + y^2S^2 \\
&\quad = -y^2S(1 - S) \le 0
\end{aligned}
$$
이므로 $\underline{w}$는 아랫해이다. 처음 값과 경계값은 셋이 같으므로 [[comparison-on-space-time-regions|비교 원리]]의 (1)과 (4)에 의해 적은 부등식이 성립한다. $y$의 식은 미분하여 확인한다. $\vartheta < 0$이면 분모는 $1 + \bigl(\frac{|\vartheta|}{\varepsilon} + 1\bigr)(-e^{|\vartheta|t})$이므로 $0$이 되지 않는다. $L < \pi$이면 $\vartheta < 0$이고 오른쪽 어림이 지수적으로 $0$으로 간다. $L > \pi$이면 $y(t) \to \vartheta > 0$이다.

**2의 증명.** 있을 조건과 유일성은 로지스틱 항목의 (1)과 (2), 높이는 (4)이고, $m < 1$은 (2), $\vartheta \le m$은 (5)이다.

**3의 증명.** 수렴은 로지스틱 항목의 (2)이다. 상수 $1$은 $f(1) = 0$이고 경계에서 $0$ 이상이므로 경계조건에 맞는 정상 윗해이다. $0 < \varepsilon \le \vartheta$이면
$$
\begin{aligned}
&(\varepsilon S)'' + f(\varepsilon S) \\
&\quad = \varepsilon S(\vartheta - \varepsilon S) \ge 0
\end{aligned}
$$
이므로 $\varepsilon S$는 경계조건에 맞는 정상 아랫해이다. 단조로운 흐름의 항목의 (1)의 (i)을 쓴다.

**4의 증명.** $f'(U) = 1 - 2U$이므로 $-\varphi_1'' - (1 - 2U)\varphi_1 = \mu_1\varphi_1$이고, $-U'' - (1 - U)U = 0$이다. 두 함수는 $[0, L]$에서 두 번 연속미분가능하고 양 끝에서 $0$이므로 [[integration-by-parts|부분적분]]을 두 번 하면 $\int_0^L U\varphi_1'' = \int_0^L U''\varphi_1$이다. 따라서
$$
\begin{aligned}
&\mu_1\int_0^L U\varphi_1 \\
&\quad = \int_0^L \bigl( -U'' - (1 - 2U)U \bigr)\varphi_1 \\
&\quad = \int_0^L U^2\varphi_1
\end{aligned}
$$
이다. $(0, L)$에서 $U, \varphi_1 > 0$이므로 $\mu_1 > 0$이고, $U \le m$이며 $U$가 상수가 아니므로 $\mu_1 < m$이다. 안정성은 정상해의 선형화 안정성의 (3)이다.

**5의 증명.** [[monotone-iteration-for-steady-states|단조 반복법]]을 $\ell = L$, $\kappa_0 = 1$로 쓴다. $g(s) = f(s) + s = 2s - s^2$은 $[0, 1]$에서 단조증가한다. 3의 증명의 계산에 의해 $\underline{V} = \vartheta S$는 아랫해, $\overline{V} = 1$은 윗해이고 $\underline{V} \le \overline{V}$이다. 그 항목의 (2)에 의해 두 열은 적은 대로 단조로우며, $\underline{V}$ 이상 $1$ 이하인 해로 고르게 수렴한다. 그런 해는 $(0, L)$에서 양수이고 $u'' = -f(u)$가 연속이므로 양의 정상해이며, (2)에 의해 $U$이다.

**6의 증명.** $z = \frac{\pi x}{L}$, $w(z) = U(x)$, $\lambda = \frac{L^2}{\pi^2} = \frac{1}{\lambda_1}$로 두면 $w$는
$$
\begin{aligned}
&w'' + \lambda(w - w^2) = 0, \\
&w(0) = w(\pi) = 0
\end{aligned}
$$
의 해이고 $(0, \pi)$에서 양수이며, $L \to \pi$는 $\lambda \to 1$과 같다. [[bifurcation-of-steady-states-by-shooting|쏘기로 얻는 분기]]의 (5)를 $G(w, \lambda) = \lambda(w - w^2)$, 길이 $\pi$, $\lambda_0 = 1$, $N = 1$에 쓴다. $B(\lambda) = \lambda$이므로 $B_0 - j^2 = 1 - j^2$은 $j \ge 1$ 가운데 $j = 1$에서만 $0$이고, $v_0 = W_0 = 1$, $B'(1) = 1 \ne 0$, $Q(a, b) = -ab$이다. 그러므로 작은 $|s|$마다 $w_s'(0) = s$인 해 $(w_s, \lambda(s))$가 있고, $(0, 1)$ 가까이의 영이 아닌 해는 이것뿐이며, 고르게 $w_s(z) = s(\sin z + o(1))$이다. 그 항목의 (5)의 (i)에서
$$
\frac{3\pi}{8}\lambda'(0) = 1, \quad \lambda'(0) = \frac{8}{3\pi}
$$
이다.

$L$이 $\pi$로 내려가면 $\vartheta \to 0$이므로 로지스틱 항목의 (5)에 의해 $m \to 0$이다. 따라서 $L$이 $\pi$에 가까우면 $(w, \lambda)$는 $(0, 1)$ 가까이의 영이 아닌 해이고, 어떤 $s \ne 0$에서 $(w_s, \lambda(s))$이다. $F(m) = \int_0^m f$라 하면 길이 함수의 (1)의 (i)에 의해 $s = w'(0) = \frac{L}{\pi}\sqrt{2F(m)}$이므로 $s > 0$이고 $s \to 0$이다. 이제 $m = \max w_s = s(1 + o(1))$이고
$$
\vartheta = 1 - \frac{1}{\lambda(s)} = \frac{8}{3\pi}s\,(1 + o(1))
$$
이므로 $\frac{m}{\vartheta} \to \frac{3\pi}{8}$이다. $\frac{w_s(z)}{m} = (\sin z + o(1))(1 + o(1))$은 고르게 $\sin z$로 가므로 둘째 식도 성립한다.

**7의 증명.** $[0, 1]$에서 $f' \ge -1$이므로 $k \le 1$이면 차분법의 항목의 (2)의 (iii)에 의해 $[0, 1]$에서 순서 조건이 성립한다. 한 걸음을 $\Phi$로 쓴다. 모든 성분이 $1$인 벡터를 $\mathbf{1}$이라 하면 (3)에 의해 $\Phi(\mathbf{1}) \le \mathbf{1}$이고, (2)의 (i)을 되풀이하면 $U^{m+1} \le U^m$이다. 성분은 $0$ 이상이므로 $U^m$은 수렴하고, $\Phi$는 연속이므로 극한 $U_h$는 $\Phi(U_h) = U_h$, 곧 차분 정상해이다((5)).

$E_j = \sin\frac{\pi j}{J}$라 하자. 사인의 덧셈정리에서 $2E_j - E_{j-1} - E_{j+1} = \bigl(2 - 2\cos\frac{\pi}{J}\bigr)E_j$이고 $E_0 = E_J = 0$이므로 $AE = h^2\mu_hE$이다. $0 < \sin s < s$($0 < s \le \frac{\pi}{4}$)에서 $0 < \mu_h < \frac{\pi^2}{h^2J^2} = \lambda_1 < 1$이다. $W = (1 - \mu_h)E$라 하면 $0 < W_j \le 1 - \mu_h$이므로 성분마다
$$
\begin{aligned}
&\Bigl( \Bigl( I + \frac{k}{h^2}A \Bigr)W \Bigr)_j = (1 + k\mu_h)W_j \\
&\quad \le W_j + kW_j(1 - W_j)
\end{aligned}
$$
이다. 차분법의 항목의 (2)의 (ii)에서 부등호를 뒤집은 것을 쓰면, $U^m \ge W$일 때 $U^{m+1} \ge W$이다. $U^0 = \mathbf{1} \ge W$이므로 모든 $m$에서 $U^m \ge W$이고 $U_h \ge W$이다. 특히 $U_h$의 성분은 모두 양수이다.

$V$가 모든 성분이 양수인 차분 정상해라 하자. $V_j$가 가장 큰 성분이면 $h^2f(V_j) = (AV)_j \ge 0$이므로 $V_j \le 1$이다. 따라서 $V \le \mathbf{1}$이고, $V = \Phi(V) \le \Phi(\mathbf{1})$을 되풀이하면 $V \le U_h$이다. $A$는 대칭이므로
$$
\begin{aligned}
0 &= \sum_j \bigl( (U_h)_j(AV)_j - V_j(AU_h)_j \bigr) \\
&= h^2\sum_j V_j(U_h)_j\bigl( (U_h)_j - V_j \bigr)
\end{aligned}
$$
이다. 더하는 항은 모두 $0$ 이상이므로 모두 $0$이고 $V = U_h$이다.

**8의 증명.** $[0, 1]$에서 $f(0) = f(1) = 0$이고 $f'' = -2 < 0$이며, $U$는 $[0, 1]$에 값을 갖고 상수가 아니다. 리 분할의 항목의 (6)이다.
:::

## 예시와 반례

:::example[길이 3 과 길이 5]
길이가 $3$이면 $\lambda_1 \approx 1.0966$이고 $\vartheta \approx -0.0966$입니다. 처음 값이 $\varepsilon S$인 해는 $\varepsilon e^{-0.0966t}S$ 이하이므로 사라지지만, 십분의 일로 줄어드는 데 걸리는 시간의 상계가 약 $24$나 됩니다.

길이가 $5$이면 $\vartheta \approx 0.60522$입니다. 처음 값이 $0.01S$일 때 가운데의 값을 차분법으로 계산해 (1)의 두 어림과 견주면 다음과 같습니다.

| $t$ | 아래 어림 | 계산한 값 | 위 어림 |
|---|---|---|---|
| $2.5$ | $0.0429$ | $0.0431$ | $0.0454$ |
| $5$ | $0.156$ | $0.160$ | $0.206$ |
| $7.5$ | $0.370$ | $0.401$ | $0.936$ |
| $10$ | $0.531$ | $0.599$ | $4.25$ |
| $20$ | $0.605$ | $0.699$ | $1806$ |

밀도가 낮은 동안에는 세 값이 비슷합니다. 밀도가 오르면 위 어림은 쓸모가 없어지고, 아래 어림은 $\vartheta$에서 멈춥니다. 실제 높이 $m \approx 0.69897$은 아래 어림보다 $15\%$쯤 높습니다.
:::

:::example[정상해의 높이를 다섯 가지로]
$L = 5$에서 $m$을 구한 결과입니다.

- 길이 함수: $\Lambda(m) = 5$를 풀면 $m \approx 0.698967$입니다. 적분 하나를 되풀이해 셈하면 됩니다.
- 단조 반복: 위와 아래에서 시작한 열의 최댓값은 $j = 5$에서 $0.7135$와 $0.6897$, $j = 10$에서 $0.69992$와 $0.69834$, $j = 20$에서 $0.69897$과 $0.69897$입니다. 참값은 늘 둘 사이에 있으므로 언제 멈출지를 스스로 알려 줍니다.
- 분기의 식: $\frac{3\pi}{8}\vartheta \approx 0.713$입니다. 문턱에서 꽤 먼데도 $2\%$만 어긋납니다.
- 차분법: $J = 10, 20, 40, 80$에서 가운데의 값은 차례로 $0.701641$, $0.699662$, $0.699142$, $0.699011$입니다. 간격을 반으로 줄일 때마다 오차가 4분의 1쯤으로 줄어듭니다.
- 리 분할: $k = 0.5, 0.25, 0.125$에서 $\max V_k$는 $0.7483$, $0.7245$, $0.7119$입니다. 오차가 $k$에 비례하는 듯합니다.

차분법과 분할에서 오차가 줄어드는 차수는 계산에서 본 것이고 이 항목에서 증명한 것이 아닙니다.
:::

:::example[문턱 가까이에서 분기의 식]
(6)의 극한을 식 $m \approx \frac{3\pi}{8}\vartheta$로 읽고 길이 함수로 구한 값과 견줍니다.

| $L$ | $\vartheta$ | $\frac{3\pi}{8}\vartheta$ | $m$ |
|---|---|---|---|
| $3.2$ | $0.0362$ | $0.04261$ | $0.04259$ |
| $3.5$ | $0.1943$ | $0.2289$ | $0.2282$ |
| $4$ | $0.3831$ | $0.4514$ | $0.4476$ |
| $8$ | $0.8458$ | $0.9964$ | $0.9397$ |

$L$이 커지면 $\vartheta \to 1$이고 식의 값은 $\frac{3\pi}{8} \approx 1.178$로 가는데 $m$은 늘 $1$보다 작으므로, 이 식은 긴 구간에서는 쓸 수 없습니다.
:::

:::counterexample[단조 반복이 수렴해도 빠르기의 정리는 쓸 수 없다]
단조 반복법의 (3)은 비율 $\theta = \frac{q_0}{\kappa_0 + \lambda_1}$이 $1$보다 작으면 수렴의 빠르기를 줍니다. $I_* = [0, 1]$에서 $g' = 1 + \kappa_0 - 2s$이므로 단조증가하려면 $\kappa_0 \ge 1$이어야 하고, 그때 $q_0 \ge 1 + \kappa_0$입니다. $\lambda_1 < 1$이므로 $\theta > 1$입니다. 어떤 $\kappa_0$을 골라도 가정이 깨집니다. 까닭은 분명합니다. 아랫해를 $0$으로 바꾸어도 $I_*$는 그대로인데, 그 정리가 통한다면 $0$과 $1$ 사이의 해가 하나뿐이어야 합니다. 실제로는 $0$과 $U$ 둘이 있습니다. 그래도 (5)에 의해 열은 수렴하고, 계산해 보면 $L = 5$에서 오차는 한 번에 $0.58$배쯤으로 줄어듭니다.
:::

:::counterexample[길이가 꼭 문턱이면]
$L = \pi$이면 $\vartheta = 0$이고 (1)의 위쪽 어림은 $\varepsilon S$로 줄지 않습니다. 선형 방정식만 보면 해가 남을 것 같습니다. 그러나 확산 로지스틱 방정식의 (1)에 의해 모든 해가 사라집니다. 아래 어림은 $y' = -y^2$의 해 $\frac{\varepsilon}{1 + \varepsilon t}$이므로, 사라지되 지수적으로는 아닙니다.
:::

## 확인 질문

:::check[확산계수가 2, 성장률이 0.5 이고 밀도가 100 까지 차는 동물이 길이 7 인 띠에 삽니다. 살아남습니까? 가장 높은 밀도를 어림하십시오.]
길이의 단위는 $\sqrt{2/0.5} = 2$이므로 띠의 길이는 $3.5$입니다. $3.5 > \pi$이므로 살아남습니다. $\vartheta = 1 - \frac{\pi^2}{12.25} \approx 0.194$이고 (6)의 식은 $0.229$를 주므로 가장 높은 밀도는 약 $23$입니다. 길이 함수로 구한 값은 $0.2282$입니다.
:::

:::check[(7)에서 k = 3 으로 계산하면 무엇이 보장되지 않습니까? 멈춘 값이 있다면 그 값은 달라집니까?]
$k > 1$이면 $[0, 1]$에서 순서 조건이 깨져서 단조감소와 수렴이 보장되지 않습니다. 그러나 한 걸음에 바뀌지 않는 벡터는 $k$와 상관없이 차분 정상해이므로(차분법의 항목의 (5)), 모든 성분이 양수인 채로 멈춘다면 그 값은 여전히 $U_h$입니다.
:::
