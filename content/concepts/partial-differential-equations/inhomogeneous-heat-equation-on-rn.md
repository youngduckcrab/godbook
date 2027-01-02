---
title: ℝⁿ 의 뒤아멜 원리
title_en: Duhamel's Principle on ℝⁿ and Hölder Continuous Sources
aliases: [ℝⁿ 의 비동차 열방정식, 열원이 있는 열방정식, 횔더 연속인 열원, 열 퍼텐셜, 뒤아멜 공식, inhomogeneous heat equation, Duhamel formula, heat potential, Hölder continuous source]
kind: theorem
field: partial-differential-equations
msc: ["35K05", "35K15", "35C15"]
level: grad
summary: "열원이 있는 열방정식의 해는 매 순간 나온 열이 그 뒤로 퍼진 것을 모두 더한 것이다. 열원이 공간 변수에 대해 횔더 연속이기만 해도 이 합은 고전적 해가 된다. 적분할 수 없는 특이함은 열핵의 도함수의 적분이 0 이라는 것으로 없앤다."
requires: [euclidean-metric-on-rn, continuous-map, partial-differential-equation, heat-equation-in-n-variables, heat-kernel-on-rn, initial-value-problem-on-rn, uniqueness-for-the-heat-equation-on-rn, integral-on-an-open-set, change-of-variables-on-open-sets, parameter-integrals-over-open-sets, derivative-of-duhamel-integral, derivative-limit-theorem, uniform-convergence, uniform-convergence-and-derivative, derivative, vector-fields-and-forms, real-power, finite-sum-of-reals, inhomogeneous-heat-equation-on-the-line]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, Non-homogeneous Heat Equation, Diffusion with a Source 소절 (heat.tex:244–313); Fundamental Solution 절의 마지막 정리 (heat.tex:912–917)"
    checked: original
    note: "출처는 n = 1 이고 계수가 c² 일 때 열원이 x 에 대해 연속미분가능하고 적분가능하다고 두고 v 를 적분 기호 아래에서 미분하며, 연속이고 적분가능한 함수는 무한대에서 0 으로 간다고 적고 그것을 쓴다. 이 항목은 적분가능을 가정하지 않고 유계를 가정하며 그 극한을 쓰지 않는다. 마지막 정리는 ℝⁿ × ℝ 에서 적분가능한 열원에 대해 열핵과의 합성곱이 초함수의 뜻으로 해라는 것이다. (2)는 이 사이트의 뒤아멜 적분의 도함수 항목으로 증명했다. 횔더 연속인 열원을 다룬 (3)의 진술과 증명은 이 사이트에서 썼다."
  - ref: jakobsen-introduction-to-pdes
    loc: "10.3절 Inhomogenous equations - Duhamel's principle (pp.141–142); 10.3.2절 The inhomogeneous heat equation, 식 (344)–(353) (pp.144–145)"
    checked: original
    note: "출처는 열원을 그 시각의 처음 값으로 하는 문제의 해를 시각으로 적분한다는 원리를 적고, 양 끝의 온도가 0 인 구간에 쓴다. 이 항목의 v 의 정의와 같은 발상이다. 열원이 sin(πx/l) 인 경우의 식 (350)과 그 극한 (351)은 예시 '한 방향으로 출렁이는 열원'과 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $T > 0$이다. $\mathbb{R}^n$과 $\mathbb{R}^{n+1}$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를, 그 부분집합에는 부분공간 거리를 주고, $\mathbb{R}^{n+1}$의 점을 $(x, t)$로 쓴다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. $\partial_tu = \operatorname{lap} u + F$의 해는 [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]], $\mathsf{K}^n_{4\pi\tau}$는 [[heat-kernel-on-rn|ℝⁿ 의 열핵]], 열핵 적분은 [[initial-value-problem-on-rn|ℝⁿ 의 초깃값 문제와 매끄러워짐]]의 것이다.

$F : \mathbb{R}^n \times [0, T] \to \mathbb{R}$는 연속이고 $|F| \le M$이라 하자. $x \in \mathbb{R}^n$, $s \in [0, T]$에 대하여 $P(x, 0, s) = F(x, s)$로, $0 < \tau \le T$이면
$$
\begin{aligned}
&P(x, \tau, s) \\
&\quad = \int_{\mathbb{R}^n} \mathsf{K}^n_{4\pi\tau}(x - y)\,F(y, s)\,dy
\end{aligned}
$$
로 정한다. 곧 시각 $s$의 열원을 처음 온도로 하여 시간 $\tau$만큼 퍼지게 한 것이다. $0 \le t \le T$에서
$$
v(x, t) = \int_0^t P(x, t - s, s)\,ds
$$
로 둔다. 아래 (1)에 의해 이 적분은 정해진다.

1. (연속과 크기) $P$는 $\mathbb{R}^n \times [0, T] \times [0, T]$에서 연속이고 $v$는 $\mathbb{R}^n \times [0, T]$에서 연속이다. $|v(x, t)| \le Mt$이고 $v(x, 0) = 0$이다. 또 $0 < t \le T$에서 모든 $\partial_jv$가 있고 연속이며 $|\partial_jv(x, t)| \le 2M\sqrt{\dfrac{t}{\pi}}$이다.
2. (**매끄러운 열원**) 모든 $i$, $j$에서 $x$에 대한 편도함수 $\partial_jF$, $\partial_i\partial_jF$가 $\mathbb{R}^n \times [0, T]$의 모든 점에서 있고 연속이며 유계이면, $v$는 $\mathbb{R}^n \times (0, T)$에서 $\partial_tv = \operatorname{lap} v + F$의 해이다.
3. (**횔더 연속인 열원**) $0 < \gamma \le 1$이고 $L \ge 0$이며 모든 $x, y \in \mathbb{R}^n$과 $s \in [0, T]$에서
   $$
   |F(x, s) - F(y, s)| \le L\lVert x - y \rVert^\gamma
   $$
   이라 하자. 그러면 $v$는 $\mathbb{R}^n \times (0, T)$에서 $\partial_tv = \operatorname{lap} v + F$의 해이다. $n$과 $\gamma$만으로 정해지는 실수 $C$가 있어 모든 $i$, $j$에서 $|\partial_i\partial_jv(x, t)| \le CLt^{\gamma/2}$이다. $s$에 대한 횔더 연속은 가정하지 않는다.
4. (**비동차 문제의 해**) $F$가 (2)나 (3)의 가정을 만족하고, $f : \mathbb{R}^n \to \mathbb{R}$가 연속이며 $0$ 이상인 실수 $B$, $b$가 모든 $y$에서 $|f(y)| \le B\exp(b\lVert y \rVert^2)$과 $4bT < 1$을 만족한다고 하자. $w$를 $f$의 열핵 적분을 $t = 0$에서 $f$로 늘인 것이라 하면, $u = w + v$는 $\mathbb{R}^n \times [0, T]$에서 연속이고 $\mathbb{R}^n \times (0, T)$에서 $\partial_tu = \operatorname{lap} u + F$의 해이며 $u(x, 0) = f(x)$이다. 그런 함수 가운데 어떤 $A, a \ge 0$으로 $|u(x, t)| \le A\exp(a\lVert x \rVert^2)$을 만족하는 것은 이것뿐이다.
:::

:::english
Let $T > 0$ and let $F : \mathbb{R}^n \times [0, T] \to \mathbb{R}$ be continuous with $|F| \le M$. Put $P(x, 0, s) = F(x, s)$ and $P(x, \tau, s) = \int \mathsf{K}^n_{4\pi\tau}(x - y)F(y, s)\,dy$ for $0 < \tau \le T$, and $v(x, t) = \int_0^t P(x, t - s, s)\,ds$ for $0 \le t \le T$.

1. (Continuity and size) $P$ and $v$ are continuous, $|v(x, t)| \le Mt$ and $v(x, 0) = 0$. For $0 < t \le T$ every $\partial_jv$ exists, is continuous, and $|\partial_jv(x, t)| \le 2M\sqrt{t/\pi}$.
2. (**Smooth source**) If the $x$-derivatives $\partial_jF$ and $\partial_i\partial_jF$ exist everywhere on $\mathbb{R}^n \times [0, T]$ and are continuous and bounded, then $v$ solves $\partial_tv = \operatorname{lap} v + F$ on $\mathbb{R}^n \times (0, T)$.
3. (**Hölder continuous source**) Let $0 < \gamma \le 1$, $L \ge 0$ and $|F(x, s) - F(y, s)| \le L\lVert x - y \rVert^\gamma$ for all $x, y, s$. Then $v$ solves $\partial_tv = \operatorname{lap} v + F$ on $\mathbb{R}^n \times (0, T)$, and $|\partial_i\partial_jv(x, t)| \le CLt^{\gamma/2}$ with $C$ depending only on $n$ and $\gamma$. No Hölder condition in $s$ is assumed.
4. (**The inhomogeneous problem**) Let $F$ satisfy the hypothesis of (2) or (3), and let $f$ be continuous with $|f(y)| \le B\exp(b\lVert y \rVert^2)$ and $4bT < 1$. Let $w$ be the heat kernel integral of $f$, extended by $f$ at $t = 0$. Then $u = w + v$ is continuous on $\mathbb{R}^n \times [0, T]$, solves $\partial_tu = \operatorname{lap} u + F$ on $\mathbb{R}^n \times (0, T)$, and $u(x, 0) = f(x)$. It is the only such function with $|u(x, t)| \le A\exp(a\lVert x \rVert^2)$ for some $A, a \ge 0$.
:::

## 직관

난로를 켜 두면 매 순간 조금씩 열이 나옵니다. 시각 $s$와 $s + ds$ 사이에 나온 열 $F(y, s)\,ds$는 그 뒤로는 처음 온도와 똑같이 퍼집니다. 시각 $t$에는 그때부터 $t - s$만큼 퍼져 있으므로, 시각 $t$의 온도는 지금까지 나온 몫을 모두 더한 $\int_0^t P(x, t - s, s)\,ds$입니다. 직선에서는 [[inhomogeneous-heat-equation-on-the-line|실수 전체 위의 비동차 열방정식]]에서 두 번 미분할 수 있는 열원으로 이것을 확인했습니다.

열원이 덜 매끄러우면 미분이 문제가 됩니다. $v$를 $x$로 두 번 미분하면 열핵의 이계 도함수가 나오고 그 크기는 $\frac{1}{t - s}$입니다. 이것은 $s = t$ 가까이에서 적분할 수 없습니다. 그러나 열핵의 이계 도함수는 부호가 바뀌고 전체 적분이 $0$입니다. 그래서 $F(y, s)$ 대신 $F(y, s) - F(x, s)$를 넣어도 값이 같습니다. 갓 나온 열은 너비 $\sqrt{t - s}$ 안에 있고, 그 안에서 $F$의 차이는 $(t - s)^{\gamma/2}$ 정도이므로 크기가 $(t - s)^{-1+\gamma/2}$으로 줄어듭니다. 이제 적분할 수 있습니다. 횔더 연속은 이 적분을 살리는 데 필요한 만큼의 매끄러움입니다.

## 증명

:::idea
$y = x - \sqrt{\tau}\,z$로 바꾸면 $P$는 $\tau = 0$까지 이어진 식이 됩니다. (1), (2)는 이 식과 뒤아멜 적분의 도함수에서 나옵니다. (3)에서는 최근의 시간 $\varepsilon$만큼을 잘라 낸 $v_\varepsilon$을 미분하고, $\varepsilon \to 0$에서 도함수가 고르게 수렴하는지를 봅니다.
:::

:::hint
잘라 낸 $v_\varepsilon(x, t) = \int_0^{t - \varepsilon} P(x, t - s, s)\,ds$는 시각 $t - \varepsilon$까지의 뒤아멜 적분으로 볼 수 있습니다. 그러면 특이점을 만나지 않습니다.
:::

:::hint
$v_\varepsilon$의 $t$에 대한 도함수에는 위 끝에서 나온 항 $P(x, \varepsilon, t - \varepsilon)$이 있습니다. 이것이 $\varepsilon \to 0$에서 $F(x, t)$가 됩니다.
:::

:::proof
**준비.** 항이 $1, \dots, n$ 가운데 있는 번호 열 $\alpha$와 $0 < \tau \le T$에 대하여
$$
\begin{aligned}
&J_\alpha(x, \tau, s) \\
&\quad = \int_{\mathbb{R}^n} (\partial_\alpha H)(x - y, \tau)F(y, s)\,dy
\end{aligned}
$$
로 쓴다. $H$는 열핵이다. 초깃값 문제의 (1)에 의해, $s$와 $\tau$를 고정하면 $J_\alpha$는 $P$의 $x$에 대한 편도함수 $\partial_\alpha$이고, $s$를 고정하면 $\tau > 0$에서
$$
\partial_\tau P = \sum_{j=1}^{n} J_{(j,j)}
$$
이다. $y = x - \sqrt{\tau}\,z$로 바꾸고([[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (5)) ℝⁿ 의 열핵의 (2)의 (i)을 쓰면
$$
\begin{aligned}
J_\alpha(x, \tau, s) &= \tau^{-|\alpha|/2}\int_{\mathbb{R}^n} P_\alpha(z)\mathsf{K}^n_{4\pi}(z) \\
&\qquad\quad \cdot F(x - \sqrt{\tau}\,z, s)\,dz
\end{aligned}
$$
이다($\alpha$에 $n + 1$이 없으므로 포물 길이는 길이 $|\alpha|$이다). 피적분함수는 $M|P_\alpha(z)|\mathsf{K}^n_{4\pi}(z)$로 눌리고 이 함수의 적분은 유한하다. [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (1)에 의해 $J_\alpha$는 $\mathbb{R}^n \times (0, T] \times [0, T]$에서 연속이다. $\alpha = \emptyset$이면 $P_\emptyset = 1$이고 오른쪽 식은 $\tau = 0$에서도 정해져 $F(x, s)$가 되므로, 같은 (1)에 의해 $P$는 $\tau = 0$까지 연속이다. 초깃값 문제의 (4), (6)의 증명과 같이 $|P| \le M$이고, ℝⁿ 의 열핵의 (7)에 의해 $|J_{(j)}(x, \tau, s)| \le \frac{M}{\sqrt{\pi\tau}}$이다.

**2의 증명.** $I = [0, T]$로 둔다. 가정과 매개변수 적분의 (2)를 $P(x, \tau, s) = \int \mathsf{K}^n_{4\pi}(z)F(x - \sqrt{\tau}\,z, s)\,dz$에 쓰면, $P$는 $\tau = 0$에서도 $x$에 대한 편도함수
$$
\begin{aligned}
&\partial_i\partial_jP(x, \tau, s) \\
&\ = \int \mathsf{K}^n_{4\pi}(z)(\partial_i\partial_jF)(x - \sqrt{\tau}\,z, s)\,dz
\end{aligned}
$$
를 갖는다. $\partial_jP$도 같은 꼴이며, 모두 $\mathbb{R}^n \times I \times I$에서 연속이다. $\tau > 0$이면 $\partial_\tau P = \operatorname{lap} P$이고, $P$와 $\operatorname{lap} P$가 $\tau = 0$까지 연속이므로 [[derivative-limit-theorem|도함수의 극한]]의 (1)에 의해 $\tau = 0$에서도 그렇다. 그러므로 [[derivative-of-duhamel-integral|뒤아멜 적분의 도함수]]의 (2)를 $X = \mathbb{R}^n$에 쓰면
$$
\begin{aligned}
&\partial_tv(x, t) \\
&\ = F(x, t) \\
&\quad + \int_0^t (\operatorname{lap} P)(x, t - s, s)\,ds
\end{aligned}
$$
이고 이것은 연속이다. 같은 항목의 (3)을 $x_j$만 움직이게 하고 나머지 좌표를 고정해 두 번 쓰면 $\partial_jv$와 $\partial_i\partial_jv$가 있고 각각 $\partial_jP$, $\partial_i\partial_jP$의 뒤아멜 적분이다. 이들은 같은 항목의 (1)에 의해 $(x, t)$에 대해 연속이다. $i = j$로 더하면 $\int_0^t \operatorname{lap} P\,ds = \operatorname{lap} v$이다.

**잘라 낸 적분.** 이제 $F$는 연속이고 유계라고만 하자. $0 < \varepsilon < T$이고 $\varepsilon \le t \le T$일 때
$$
v_\varepsilon(x, t) = \int_0^{t - \varepsilon} P(x, t - s, s)\,ds
$$
로 둔다. $P^\varepsilon(x, \tau, s) = P(x, \tau + \varepsilon, s)$라 하면 $v_\varepsilon(x, t)$는 $P^\varepsilon$의 뒤아멜 적분의 시각 $t - \varepsilon$에서의 값이다. $0 \le \tau, s \le T - \varepsilon$에서 $P^\varepsilon$의 $x$에 대한 편도함수 $J_\alpha(x, \tau + \varepsilon, s)$와 $\tau$에 대한 편도함수 $\sum_j J_{(j,j)}(x, \tau + \varepsilon, s)$는 준비에 의해 연속이다. 뒤아멜 적분의 도함수의 (1)–(3)에 의해 $\varepsilon \le t \le T$에서
$$
\begin{aligned}
\partial_\alpha v_\varepsilon(x, t) &= \int_0^{t - \varepsilon} J_\alpha(x, t - s, s)\,ds, \\
\partial_tv_\varepsilon(x, t) &= P(x, \varepsilon, t - \varepsilon) \\
&\quad + \operatorname{lap} v_\varepsilon(x, t)
\end{aligned}
$$
이고($|\alpha| \le 2$) 모두 연속이다.

**1의 증명.** $P$와 $v$의 연속, $v(x, 0) = 0$은 준비와 뒤아멜 적분의 도함수의 (1)에서, $|v| \le Mt$는 $|P| \le M$에서 나온다. $|v - v_\varepsilon| \le M\varepsilon$이다. $|J_{(j)}| \le \frac{M}{\sqrt{\pi\tau}}$이므로 이상적분
$$
w_j(x, t) = \int_0^t J_{(j)}(x, t - s, s)\,ds
$$
가 절대수렴하고 $|w_j(x, t)| \le \int_0^t \frac{M}{\sqrt{\pi\tau}}\,d\tau = 2M\sqrt{\frac{t}{\pi}}$, $|w_j - \partial_jv_\varepsilon| \le 2M\sqrt{\frac{\varepsilon}{\pi}}$이다. 따라서 $0 < t_0 < T$일 때 $\varepsilon = \frac1m$로 두고 $m$을 키우면 $v_\varepsilon$과 $\partial_jv_\varepsilon$은 $\mathbb{R}^n \times [t_0, T]$에서 각각 $v$와 $w_j$로 고르게 수렴한다. $w_j$는 그곳에서 연속이고([[uniform-convergence|고른 수렴]]), $x_j$만 움직이는 유계 닫힌구간마다 [[uniform-convergence-and-derivative|고른 수렴과 미분]]의 (4)를 쓰면 $\partial_jv = w_j$이다. $t_0$은 아무 양수여도 된다.

**3의 증명.** $|\alpha| = 2$이면 ℝⁿ 의 열핵의 (2)의 (iii)을 $\tau = 1$에서 쓰면 $\int P_\alpha\mathsf{K}^n_{4\pi} = 0$이다. 준비의 식에서 $F(x, s)\int P_\alpha\mathsf{K}^n_{4\pi}$를 빼면
$$
\begin{aligned}
&J_\alpha(x, \tau, s) = \tau^{-1}\int_{\mathbb{R}^n} P_\alpha(z)\mathsf{K}^n_{4\pi}(z) \\
&\quad \cdot \bigl(F(x - \sqrt{\tau}\,z, s) - F(x, s)\bigr)\,dz
\end{aligned}
$$
이고, 가정에 의해
$$
\begin{aligned}
&|J_\alpha(x, \tau, s)| \le c_\alpha L\,\tau^{-1 + \gamma/2}, \\
&c_\alpha = \int_{\mathbb{R}^n} |P_\alpha(z)|\,\lVert z \rVert^\gamma\,\mathsf{K}^n_{4\pi}(z)\,dz
\end{aligned}
$$
이다. $-1 + \frac{\gamma}{2} > -1$이므로 오른쪽은 $0$ 가까이에서 적분할 수 있고 $\int_0^r \tau^{-1+\gamma/2}\,d\tau = \frac{2}{\gamma}r^{\gamma/2}$이다. 그래서
$$
w_\alpha(x, t) = \int_0^t J_\alpha(x, t - s, s)\,ds
$$
가 절대수렴하고 $|w_\alpha| \le \frac{2c_\alpha L}{\gamma}t^{\gamma/2}$, $|w_\alpha - \partial_\alpha v_\varepsilon| \le \frac{2c_\alpha L}{\gamma}\varepsilon^{\gamma/2}$이다. (1)의 증명과 같이 $\mathbb{R}^n \times [t_0, T]$에서 $\partial_\alpha v_\varepsilon$은 $w_\alpha$로 고르게 수렴하고 $w_\alpha$는 연속이다. $\alpha = (i, j)$라 하자. $\partial_jv_\varepsilon \to \partial_jv$가 고르고 그것을 $x_i$로 미분한 것이 $w_\alpha$로 고르게 수렴하므로 $\partial_i\partial_jv = w_\alpha$이다. $C$는 $\frac{2c_\alpha}{\gamma}$ 가운데 가장 큰 것으로 둔다.

$t$에 대한 미분을 본다. 준비의 식과 가정에 의해
$$
\begin{aligned}
&|P(x, \varepsilon, s) - F(x, s)| \\
&\quad \le L\varepsilon^{\gamma/2}\int_{\mathbb{R}^n} \lVert z \rVert^\gamma\mathsf{K}^n_{4\pi}(z)\,dz
\end{aligned}
$$
이다. $x$를 고정하면 $F(x, \cdot)$은 $[0, T]$에서 고르게 연속이므로, $t \in [t_0, T]$에서 고르게 $P(x, \varepsilon, t - \varepsilon) \to F(x, t)$이다. 따라서 $\partial_tv_\varepsilon(x, t)$는 $[t_0, T]$에서 $F(x, t) + \operatorname{lap} v(x, t)$로 고르게 수렴하고, 고른 수렴과 미분의 (4)에 의해 $\partial_tv = \operatorname{lap} v + F$이다. 오른쪽은 $(x, t)$에 대해 연속이다. $t_0$은 아무 양수여도 되므로 $v$는 $\mathbb{R}^n \times (0, T)$에서 해이다.

**4의 증명.** 초깃값 문제의 (1), (2)와 (1)–(3)에 의해 $u$는 연속이고 방정식과 초기조건을 만족한다. 초깃값 문제의 (3)과 $|v| \le MT$에 의해 $|u|$는 $A\exp(a\lVert x \rVert^2)$ 꼴의 함수 이하이다. 그런 것이 하나뿐인 것은 [[uniqueness-for-the-heat-equation-on-rn|증가 조건과 유일성]]의 (2)이다.
:::

## 예시와 반례

:::example[한 방향으로 출렁이는 열원]
$F(x, t) = \cos(kx_1)$이고 $k > 0$이라 합시다. 두 번 미분해도 유계이므로 (2)를 쓸 수 있습니다. $e^{-k^2\tau}\cos(kx_1)$은 $\cos(kx_1)$에서 시작하는 유계인 해이므로 $P(x, \tau, s) = e^{-k^2\tau}\cos(kx_1)$이고
$$
v(x, t) = \frac{1 - e^{-k^2t}}{k^2}\cos(kx_1)
$$
입니다. $t \to \infty$에서 $\frac{1}{k^2}\cos(kx_1)$로 가고, 이 극한은 $-\operatorname{lap} h = \cos(kx_1)$의 해입니다. 촘촘하게 출렁이는 열원($k$가 큰 것)은 온도를 거의 올리지 못합니다. 더운 곳과 찬 곳이 가까워 서로 지우기 때문입니다.
:::

:::example[뾰족한 열원]
$n = 1$이고 $F(x, t) = \max(0, 1 - \sqrt{|x|})$라 합시다. 원점에서 미분할 수 없고, 가까이에서 기울기가 한없이 커지므로 (2)도, 립시츠 연속인 경우의 (3)도 쓸 수 없습니다. 그러나 $\bigl|\sqrt{|x|} - \sqrt{|y|}\bigr| \le \sqrt{|x - y|}$이므로 (3)을 $\gamma = \frac12$, $L = 1$로 쓸 수 있습니다. $v$는 $x$에 대해 두 번 미분할 수 있고 $|\partial_1\partial_1v| \le Ct^{1/4}$입니다.
:::

:::counterexample[식을 그대로 두 번 미분할 수는 없다]
$F = 1$이면 $v = t$이고 $\partial_1\partial_1v = 0$입니다. 그런데 적분 기호 안에서 그대로 두 번 미분한 $\int_0^t\int_{\mathbb{R}^n} (\partial_1\partial_1H)(x - y, t - s)\,dy\,ds$의 안쪽 함수는 $(y, s)$에 대해 절대적분가능하지 않습니다. 절댓값을 $y$로 적분하면 $\frac{c}{t - s}$($c > 0$)이기 때문입니다. $y$로 먼저 적분하면 $0$이지만, 순서를 마음대로 바꿀 수 있는 적분이 아닙니다. (3)의 증명에서 최근의 시간을 잘라 낸 까닭입니다.
:::

:::counterexample[F 가 연속이기만 하면 이 증명은 되지 않는다]
$F$가 연속이고 유계이기만 하면 (1)까지는 성립합니다. (3)의 증명에는 $\int_0^t \frac{1}{\tau}\sup|F(x - \sqrt{\tau}z, s) - F(x, s)|\,d\tau$ 꼴의 적분이 유한해야 합니다. $F$의 흔들림이 $\frac{1}{|\ln\tau|}$ 정도로 천천히 줄어들면 $\int_0 \frac{d\tau}{\tau|\ln\tau|}$이 $\infty$이므로 어림이 끊어집니다. 이 항목은 그런 $F$에서 $v$가 해인지 아닌지를 말하지 않습니다.
:::

## 확인 질문

:::check[F 가 x 에 따르지 않고 t 에만 따르면 v 는 무엇인가? (3)의 어느 가정이 만족되는가?]
$P(x, \tau, s) = F(s)$이므로 $v(x, t) = \int_0^t F(s)\,ds$입니다. $L = 0$으로 (3)의 가정이 만족됩니다. $F$가 $s$에 대해 연속이기만 해도 $\partial_tv = F$인 것은 미적분의 기본정리입니다.
:::

:::check[유계인 열원 |F| ≤ M 아래에서 처음 온도가 0 인 물체의 기울기는 시각 t 에 얼마까지 커질 수 있는가?]
(1)에 의해 좌표 방향마다 $2M\sqrt{\frac{t}{\pi}}$ 이하입니다. 온도 자체의 상한은 $Mt$입니다. 작은 $t$에서는 $\sqrt{t}$가 $t$보다 크므로, 온도는 아직 낮아도 기울기는 먼저 커질 수 있습니다.
:::
