---
title: 무작위 걷기의 극한과 확산
title_en: Random Walks and the Diffusion Limit
aliases: [무작위 걷기와 열방정식, 확산 극한, 걷기의 연속 극한, diffusion limit, random walk and the heat equation, continuum limit of a random walk]
kind: theorem
field: partial-differential-equations
msc: ["35K05", "60F05", "65M06"]
level: grad
summary: 보폭 h 로 좌우에 같은 확률로 m 걸음 간 자리에서의 함수의 평균은, 시각 t = mh²/2 의 열방정식의 해와 h² 의 상수배만큼만 다르다. 걷기에서 확산방정식을 얻는 형식적인 계산을 오차의 어림이 있는 정리로 바꾼다. 처음 자료가 유계이고 고르게 연속이면 수렴한다.
requires: [initial-value-problem-for-the-heat-equation, properties-of-heat-flow, heat-kernel, heat-equation-on-the-line-examples, simple-walk-on-integers, explicit-scheme-for-the-heat-equation, taylor-theorem, higher-derivative, uniform-continuity, mathematical-induction, finite-sum-of-reals, continuous-function, upper-bound-and-supremum, improper-integral-of-complex-valued-function, heat-equation-in-n-variables, separated-solutions-of-the-heat-equation]
proof: full
sources:
  - ref: jakobsen-introduction-to-pdes
    loc: "3.4절 A random walk, 식 (37)과 그 아래의 계산 (pp.15–16)"
    checked: original
    note: "출처는 좌우로 같은 확률로 δ 씩 움직이는 입자의 확률의 식 P(x, t + τ) = ½P(x − δ, t) + ½P(x + δ, t) 를 테일러 전개하고 높은 차수의 항을 버려 D = δ²/(2τ) 인 확산방정식을 얻는다. 형식적인 계산이다. 이 항목은 그 계산을 '직관'에 옮기고, 오차의 어림과 수렴의 진술과 증명은 이 사이트에서 썼다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "3.7.2절 Statistical considerations (pp.343–344); 3.7.4절 Equivalence with diffusion, 식 (3.113)–(3.116) (pp.348–349); 3.7.8절, 식 (3.117)과 그 뒤의 글 (pp.361–362)"
    checked: original
    note: "출처는 걷기의 확률의 점화식을 확산방정식의 전진 오일러 차분식으로 읽어 D = Δx²/(2Δt) 를 얻는다. 이 항목의 (3)이 같은 관찰이다. 출처는 원점에서 출발한 걷기의 분포로 가우스 함수 (3.116)을 적고, 중심극한정리로 자리가 평균 0, 분산 k 인 정규분포를 따르게 된다고 적는다. 예시 '많이 걸은 뒤의 자리의 분포'와 같은 대상이다. 3.7.2절은 왼쪽으로 갈 확률이 p 일 때 자리의 평균 k(1 − 2p) 를 계산하며, 좌우의 확률이 다른 경우를 묻는 확인 질문과 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
실수 $h > 0$과 함수 $v : \mathbb{R} \to \mathbb{R}$에 대하여 함수 $A_hv : \mathbb{R} \to \mathbb{R}$를
$$
(A_hv)(x) = \tfrac{1}{2}\bigl(v(x + h) + v(x - h)\bigr)
$$
로 정한다. $A_h$를 $m$번 거듭한 것을 $A_h^m$으로 쓰고 $A_h^0v = v$이다. 이 기호는 이 항목에서만 쓴다. 아래 (4)에 의해 $A_h^mf(x)$는 $x$에서 출발해 좌우로 같은 확률로 $h$씩 $m$걸음 간 자리에서의 $f$의 값의 평균이다.

$f : \mathbb{R} \to \mathbb{R}$는 연속이고 유계인 함수이며, $u$는 $f$의 열핵 적분([[initial-value-problem-for-the-heat-equation|실수 전체 위의 열방정식의 초깃값 문제]])이다. $f$가 유계이므로 $u$는 모든 $x$와 $t \ge 0$에서 정해진다. $m$은 $0$ 이상인 정수이다. 다음이 성립한다.

1. (**오차의 어림**) $f$가 네 번 미분가능하고([[higher-derivative|고계 도함수]]) 실수 $M_4$가 모든 $x$에서 $|f^{(4)}(x)| \le M_4$를 만족한다고 하자. $t = mh^2/2$이면 모든 실수 $x$에서
   $$
   |A_h^mf(x) - u(x, t)| \le \frac{t\,h^2M_4}{3}
   $$
   이다.
2. (**수렴**) $f$가 $\mathbb{R}$에서 [[uniform-continuity|고르게 연속]]이고 $t \ge 0$이라 하자. 모든 $\varepsilon > 0$에 대하여 $\eta > 0$이 있어, $0 < h < \eta$이고 $|mh^2/2 - t| < \eta$인 모든 실수 $h$와 정수 $m \ge 0$, 그리고 모든 실수 $x$에서
   $$
   |A_h^mf(x) - u(x, t)| \le \varepsilon
   $$
   이다.
3. (차분법으로 읽기) $x_0$이 실수이고 정수 $j$와 $m \ge 0$에서 $U_{j,m} = A_h^mf(x_0 + jh)$로 두면
   $$
   U_{j,m+1} = \tfrac{1}{2}\bigl(U_{j+1,m} + U_{j-1,m}\bigr)
   $$
   이다. 이것은 [[explicit-scheme-for-the-heat-equation|열방정식의 양함수 차분법]]의 안쪽 격자점의 점화식에서 격자비가 $\frac{1}{2}$인 것이고, 시각의 간격은 $h^2/2$이다.
4. (**걷기의 평균**) $\mathsf{W}_m$과 위치 $s_m(\omega)$는 [[simple-walk-on-integers|정수 위의 단순 걷기]]의 것이다. 모든 실수 $x$에서
   $$
   \begin{aligned}
   &A_h^mf(x) \\
   &\ = \frac{1}{2^m}\sum_{\omega \in \mathsf{W}_m} f\bigl(x + h\,s_m(\omega)\bigr)
   \end{aligned}
   $$
   이다. 이 식은 $f$가 아무 함수여도 성립한다.
:::

:::english
For a real $h > 0$ and a function $v : \mathbb{R} \to \mathbb{R}$ define $A_hv : \mathbb{R} \to \mathbb{R}$ by $(A_hv)(x) = \frac{1}{2}\bigl(v(x + h) + v(x - h)\bigr)$. Write $A_h^m$ for the $m$-fold iterate, with $A_h^0v = v$. This notation is used only in this entry. By (4) below, $A_h^mf(x)$ is the mean of the values of $f$ at the position reached from $x$ after $m$ steps of length $h$, each to the left or right with equal probability.

Let $f : \mathbb{R} \to \mathbb{R}$ be continuous and bounded, and let $u$ be its heat kernel integral (see the entry on the initial value problem for the heat equation on the line). Since $f$ is bounded, $u$ is defined for all $x$ and $t \ge 0$. Let $m \ge 0$ be an integer. The following hold.

1. (Error estimate) Suppose $f$ is four times differentiable and $|f^{(4)}(x)| \le M_4$ for all $x$. If $t = mh^2/2$, then $|A_h^mf(x) - u(x, t)| \le \frac{t\,h^2M_4}{3}$ for every real $x$.
2. (Convergence) Suppose $f$ is uniformly continuous on $\mathbb{R}$ and $t \ge 0$. For every $\varepsilon > 0$ there is $\eta > 0$ such that $|A_h^mf(x) - u(x, t)| \le \varepsilon$ for all real $h$ and integers $m \ge 0$ with $0 < h < \eta$ and $|mh^2/2 - t| < \eta$, and for all real $x$.
3. (Reading it as a difference scheme) Let $x_0$ be real and put $U_{j,m} = A_h^mf(x_0 + jh)$ for integers $j$ and $m \ge 0$. Then $U_{j,m+1} = \frac{1}{2}\bigl(U_{j+1,m} + U_{j-1,m}\bigr)$. This is the recursion at interior grid points of the explicit difference scheme for the heat equation with mesh ratio $\frac{1}{2}$, and the time step is $h^2/2$.
4. (Mean over walks) Let $\mathsf{W}_m$ and the position $s_m(\omega)$ be those of the entry on the simple walk on the integers. For every real $x$, $A_h^mf(x) = \frac{1}{2^m}\sum_{\omega \in \mathsf{W}_m} f\bigl(x + h\,s_m(\omega)\bigr)$. This formula holds for an arbitrary function $f$.
:::

## 직관

책에서 흔히 보는 계산은 이렇습니다. 시각 $t$에 자리 $x$에 있을 확률을 $P(x, t)$라 하고, 시간 $\tau$마다 좌우로 $h$씩 움직인다고 하면
$$
\begin{aligned}
&P(x, t + \tau) \\
&\ = \tfrac{1}{2}P(x - h, t) + \tfrac{1}{2}P(x + h, t)
\end{aligned}
$$
입니다. 양쪽을 테일러 전개하고 높은 차수의 항을 버리면 $\tau\,\partial_tP = \frac{1}{2}h^2\,\partial_1\partial_1P$, 곧 확산계수가 $h^2/(2\tau)$인 확산방정식을 얻습니다.

이것은 **형식 계산**이고 증명이 아닙니다. 걷기의 확률은 격자점에서만 정해지는데 그것을 두 번 미분할 수 있는 함수처럼 다루었고, 버린 항이 걸음마다 쌓여 얼마가 되는지를 묻지 않았습니다. 걸음의 수는 $t/\tau$로 한없이 커지므로 두 번째 물음은 그냥 넘길 수 없습니다.

정리는 확률 대신 평균 $A_h^mf$를 봅니다. 이것은 모든 실수 $x$에서 정해지는 함수입니다. 한 걸음에 생기는 차는 $h^4$의 상수배이고 걸음의 수는 $2t/h^2$이므로 모두 더해도 $h^2$의 상수배입니다((1)). 걸음마다 생긴 차가 뒤의 걸음에서 불어나지 않는 것은 평균이 최댓값을 키우지 않기 때문입니다.

보폭 $h$와 걸음 수 $m$은 $mh^2$이 일정하도록 함께 움직여야 합니다. 열방정식에서 공간을 $\lambda$배 할 때 시간을 $\lambda^2$배 하는 것과 같은 까닭입니다.

## 증명

:::idea
시각 $\delta = h^2/2$만큼 열을 흘리는 것과 한 번 평균하는 것을 견준다. 둘 다 $f + \delta f''$까지 같고 차는 $h^4$의 상수배이다. 두 조작은 서로 바꾸어도 되고 어느 것도 최댓값을 키우지 않으므로 $m$번 거듭한 차는 많아야 $m$배이다. 매끄럽지 않은 $f$는 잠깐 열을 흘려 매끄럽게 만든 뒤에 견준다.
:::

:::hint
열핵의 둘째 적률은 $2t$, 넷째 적률은 $12t^2$이다.
:::

:::proof
유계 연속함수 $g$와 $t \ge 0$에 대하여 $x$에서의 값이 $g$의 열핵 적분의 $(x, t)$에서의 값인 함수를 $H_tg$로 쓴다. $H_0g = g$이고 $u(x, t) = H_tf(x)$이다. [[initial-value-problem-for-the-heat-equation|실수 전체 위의 열방정식의 초깃값 문제]]와 [[properties-of-heat-flow|열 흐름의 성질]]에서 다음을 쓴다.

- (ㄱ) 모든 $x$에서 $|g(x)| \le B$이면 $|H_tg| \le B$이고 $H_tg$는 연속이다(초깃값 문제의 (2)와 (4)). $|A_hg| \le B$인 것은 정의에서 바로 나온다.
- (ㄴ) $H_t$는 선형이고 $H_tA_hg = A_hH_tg$이다(초깃값 문제의 (6)의 (i)과 (ii)).
- (ㄷ) $H_sH_tg = H_{s+t}g$이다(열 흐름의 성질의 (1)).

**4의 증명.** $m$에 대한 귀납이다. $m = 0$이면 $\mathsf{W}_0$의 원소는 빈 열 하나이고 위치는 $0$이므로 두 변은 $f(x)$이다. $m$에서 성립하면
$$
\begin{aligned}
&A_h^{m+1}f(x) \\
&\ = \tfrac{1}{2}\bigl(A_h^mf(x + h) + A_h^mf(x - h)\bigr) \\
&\ = \frac{1}{2^{m+1}}\sum_{\omega \in \mathsf{W}_m}\bigl(f(x + h(s_m(\omega) + 1)) \\
&\qquad\qquad + f(x + h(s_m(\omega) - 1))\bigr)
\end{aligned}
$$
이다. $\mathsf{W}_{m+1}$의 원소는 $\mathsf{W}_m$의 원소의 끝에 $1$이나 $-1$을 붙인 것이고 그 위치는 $s_m(\omega) + 1$이나 $s_m(\omega) - 1$이므로([[simple-walk-on-integers|정수 위의 단순 걷기]]의 (4)의 (i)) 오른쪽은 $m + 1$에서의 식이다.

**3의 증명.** $U_{j,m+1} = A_h(A_h^mf)(x_0 + jh)$를 정의대로 쓴 것이다. 양함수 차분법의 점화식은 $U_{j,m+1} = (1 - 2r)U_{j,m} + r(U_{j+1,m} + U_{j-1,m})$이고 $r = \frac{1}{2}$이면 첫 항이 없어진다. 격자비 $r$은 시각의 간격을 $h^2$으로 나눈 것이다.

**1의 증명.** $\delta = h^2/2$로 두고 먼저 모든 $x$에서
$$
|H_\delta f(x) - A_hf(x)| \le \frac{h^4M_4}{6}
$$
임을 보인다. 이것을 한 걸음의 어림이라 부르자. [[taylor-theorem|테일러 정리]]에 의해 모든 실수 $x$, $y$에서
$$
\begin{aligned}
f(y) &= \sum_{k=0}^{3} \frac{f^{(k)}(x)}{k!}(y - x)^k \\
&\quad + R(x, y), \\
|R(x, y)| &\le \frac{M_4}{24}(y - x)^4
\end{aligned}
$$
이다. $y = x + h$와 $y = x - h$에서 쓰고 평균하면 홀수 차수의 항이 없어져
$$
\begin{aligned}
&\Bigl|A_hf(x) - f(x) - \frac{h^2}{2}f''(x)\Bigr| \\
&\quad \le \frac{M_4h^4}{24}
\end{aligned}
$$
이다. 이번에는 $\mathsf{K}_{4\pi\delta}(x - y)$를 곱해 $y$에 대해 적분한다. [[heat-equation-on-the-line-examples|실수 전체 위의 열방정식의 예]]의 (1)의 (iii)에 의해 $\mathsf{K}_{4\pi\delta}$의 적분은 $1$, 둘째 적률은 $2\delta$, 넷째 적률은 $12\delta^2$이고, $\mathsf{K}_{4\pi\delta}$가 짝함수이므로 첫째와 셋째 적률은 $0$이다. 따라서
$$
\begin{aligned}
&\bigl|H_\delta f(x) - f(x) - \delta f''(x)\bigr| \\
&\quad \le \frac{M_4}{24}\cdot 12\delta^2 = \frac{M_4h^4}{8}
\end{aligned}
$$
이다. $\delta = h^2/2$이므로 두 식을 빼면 차는 $M_4h^4\bigl(\frac{1}{24} + \frac{1}{8}\bigr) = \frac{1}{6}M_4h^4$ 이하이다. 이것이 한 걸음의 어림이다.

이제 $m$에 대한 귀납으로 $|H_{m\delta}f - A_h^mf| \le \frac{1}{6}m\,h^4M_4$임을 보인다. $m = 0$이면 두 함수가 같다. $m$에서 성립하면 (ㄴ)과 (ㄷ)에 의해
$$
\begin{aligned}
&H_{(m+1)\delta}f - A_h^{m+1}f \\
&\ = H_{m\delta}(H_\delta f - A_hf) \\
&\quad + A_h(H_{m\delta}f - A_h^mf)
\end{aligned}
$$
이다. (ㄱ)에 의해 첫 항의 크기는 한 걸음의 어림의 오른쪽 이하이고 둘째 항의 크기는 귀납 가정의 한계 이하이므로 $m + 1$에서도 성립한다. $mh^2 = 2t$이므로
$$
\frac{m\,h^4M_4}{6} = \frac{2t\,h^2M_4}{6} = \frac{t\,h^2M_4}{3}
$$
이다.

**2의 증명.** 모든 $x$에서 $|f(x)| \le B$라 하고 $\varepsilon > 0$이라 하자.

*짧은 시각.* $\sigma > 0$이 있어 $0 \le s \le \sigma$인 모든 $s$와 모든 $x$에서 $|H_sf(x) - f(x)| \le \varepsilon/4$임을 보인다. $f$가 고르게 연속이므로 $|x - y| \le \theta$이면 $|f(x) - f(y)| \le \varepsilon/8$인 $\theta > 0$이 있다. $s > 0$이면 [[heat-kernel|열핵]]의 (3)에 의해
$$
\begin{aligned}
&|H_sf(x) - f(x)| \\
&\ \le \int_{-\infty}^{\infty} \mathsf{K}_{4\pi s}(x - y) \\
&\qquad\quad \cdot |f(y) - f(x)|\,dy \\
&\ \le \frac{\varepsilon}{8} + 2B\cdot\frac{4\sqrt{s}}{\sqrt{\pi}\,\theta}
\end{aligned}
$$
이고, $s$가 충분히 작으면 둘째 항은 $\varepsilon/8$ 이하이다.

*매끄러운 함수로 바꾸기.* $g = H_\sigma f$로 두면 $|g - f| \le \varepsilon/4$이고 $|g| \le B$이다. 초깃값 문제의 (1)에 의해 $g$는 네 번 미분가능하고, 열핵을 $H(x, t)$로 쓰면
$$
\begin{aligned}
&|g^{(4)}(x)| \\
&\ \le B\int_{-\infty}^{\infty} |\partial_1^4H(x - y, \sigma)|\,dy
\end{aligned}
$$
이다. $\partial_1^4$은 $\partial_1$을 네 번 거듭한 것이고, 오른쪽은 초깃값 문제의 (1)을 값이 $1$인 상수함수에 쓰면 수렴한다. 그 값은 $x$에 따르지 않으므로 이것을 $C$라 하자.

*견주기.* $\tau = mh^2/2$라 하자. (ㄱ), (ㄴ)과 (1)에 의해
$$
\begin{aligned}
&|A_h^mf - H_tf| \\
&\ \le |A_h^m(f - g)| + |A_h^mg - H_\tau g| \\
&\quad + |H_\tau(g - f)| + |H_\tau f - H_tf| \\
&\ \le \frac{\varepsilon}{4} + \frac{\tau h^2C}{3} + \frac{\varepsilon}{4} \\
&\quad + |H_\tau f - H_tf|
\end{aligned}
$$
이다. $s$를 $\tau$와 $t$ 가운데 크지 않은 것이라 하면 (ㄷ)에 의해 마지막 항은 $|H_s(H_{|\tau - t|}f - f)|$이고, $|\tau - t| \le \sigma$이면 $\varepsilon/4$ 이하이다. 그래서 $\eta \le \sigma$, $\eta \le 1$이고 $(t + 1)\eta^2C/3 \le \varepsilon/4$인 $\eta > 0$을 고르면 된다.
:::

## 예시와 반례

:::example[코사인에서 오차를 정확히 재기]
$f(x) = \cos x$이면 $\cos(x + h) + \cos(x - h) = 2\cos h\cos x$이므로
$$
A_h^mf(x) = (\cos h)^m\cos x
$$
이고 $u(x, t) = e^{-t}\cos x$입니다. $t = 1$에서 $x = 0$의 값을 견주면 다음과 같습니다. $M_4 = 1$입니다.

| $h$ | $m$ | 차 | (1)의 한계 |
|---|---|---|---|
| $0.2$ | $50$ | $2.5 \times 10^{-3}$ | $1.3 \times 10^{-2}$ |
| $0.1$ | $200$ | $6.1 \times 10^{-4}$ | $3.3 \times 10^{-3}$ |
| $0.05$ | $800$ | $1.5 \times 10^{-4}$ | $8.3 \times 10^{-4}$ |

보폭을 반으로 줄이면 차가 약 $\frac{1}{4}$이 됩니다. 한계가 말하는 $h^2$의 빠르기가 그대로 나타나고, 상수는 다섯 배 남짓 넉넉합니다.
:::

:::example[많이 걸은 뒤의 자리의 분포]
$t > 0$을 고정하고 $h = \sqrt{2t/m}$으로 두면 (4)와 (2)에서, 유계이고 고르게 연속인 모든 $f$에 대하여 $m \to \infty$일 때
$$
\begin{aligned}
&\frac{1}{2^m}\sum_{\omega \in \mathsf{W}_m} f\Bigl(\sqrt{2t}\,\frac{s_m(\omega)}{\sqrt{m}}\Bigr) \\
&\quad \to \int_{-\infty}^{\infty} \mathsf{K}_{4\pi t}(y)f(y)\,dy
\end{aligned}
$$
입니다. $2t = 1$이면 $\mathsf{K}_{4\pi t}$는 표준정규 밀도함수이므로, 걷기의 자리를 $\sqrt{m}$으로 나눈 것이 표준정규분포에 가까워진다는 말입니다. 확산의 시각 $t$의 자리가 퍼진 너비가 $\sqrt{2t}$인 까닭이 여기에 있습니다.
:::

:::counterexample[보폭과 시간 간격을 같은 빠르기로 줄이면 아무 일도 일어나지 않는다]
보폭이 $h$일 때 걸음 수를 $1/h$에 가까운 정수 $m$으로 잡으면 $mh^2/2$은 $0$으로 갑니다. (2)를 $t = 0$에서 쓰면 $A_h^mf$는 $f$로 수렴합니다. 거리 $1$을 갈 만큼 걸었는데도 좌우가 지워져 처음 자료가 그대로 남습니다. 공간과 시간을 같은 비율로 줄이는 것은 한 방향으로 나아가는 운동에 맞는 크기이고, 확산에는 맞지 않습니다.
:::

:::counterexample[격자점 하나의 확률은 매끄러운 함수로 다가가지 않는다]
$0$에서 출발한 걷기의 $m$걸음 뒤의 확률은 $m$과 홀짝이 다른 자리에서 $0$입니다. 이웃한 격자점에서 확률이 $0$과 양수를 오가므로, 확률을 보폭으로 나눈 것을 $x$의 함수로 보아도 연속함수로 수렴하지 않습니다. 형식 계산에서 $P$를 두 번 미분한 것은 이 점에서 문자 그대로는 옳지 않습니다. 정리가 말하는 것은 연속함수 $f$로 평균한 값의 수렴입니다.
:::

## 확인 질문

:::check[한 걸음의 오차의 크기가 h³ 이었다면 같은 증명에서 무엇을 얻는가?]
걸음의 수가 $2t/h^2$이므로 더한 오차는 $h$의 상수배입니다. 여전히 $0$으로 가지만 느립니다. 한 걸음의 오차가 $h^2$의 크기이면 더한 오차가 $0$으로 간다는 결론을 얻지 못합니다. $h^2$의 항이 정확히 맞아야 하는 까닭입니다.
:::

:::check[좌우로 갈 확률이 p 와 1 − p 이고 p 가 1/2 이 아니면 형식 계산의 어느 항이 달라지는가?]
$h$의 일차항 $(1 - 2p)h\,\partial_1P$가 남습니다. 걸음의 수가 $h^{-2}$의 크기이면 이 항이 쌓여 한없이 커지므로, $p - \frac{1}{2}$이 $h$의 상수배로 함께 줄어들 때에만 확산과 이동이 함께 있는 방정식을 얻습니다.
:::
