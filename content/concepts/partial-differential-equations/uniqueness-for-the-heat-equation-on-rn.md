---
title: 증가 조건과 유일성
title_en: Growth Conditions and Uniqueness for the Heat Equation on ℝⁿ
aliases: [ℝⁿ 의 티호노프 유일성 정리, ℝⁿ 의 열방정식의 유일성, 전체 공간의 최대 원리, 뺄 수 있는 처음 점, Tychonoff uniqueness in n dimensions, maximum principle on the whole space, uniqueness under a growth condition, removable initial points]
kind: theorem
field: partial-differential-equations
msc: ["35A02", "35B50", "35K15"]
level: grad
summary: "exp(a‖x‖²) 이하로만 커지는 해 가운데에서는 처음 온도가 해를 하나로 정한다. 전체 공간에서도 최대 원리가 성립하기 때문이다. 해가 유계이면 처음 시각의 유한 개의 점에서 값을 몰라도 해는 하나이다."
requires: [euclidean-metric-on-rn, continuous-map, continuous-on-compact-is-uniformly-continuous, heine-borel-in-rn, heat-equation-in-n-variables, heat-kernel-on-rn, initial-value-problem-on-rn, maximum-principle-for-parabolic-equations, integral-on-an-open-set, vector-fields-and-forms, limits-of-exponential-logarithm-and-powers, second-partial-derivatives, tychonoff-uniqueness-theorem, finite-sum-of-reals]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, Higher Dimensional Heat Equation 소절의 Remarks 의 둘째, 셋째 항목 (heat.tex:513–548) 과 뒤이은 유일성 Proposition (heat.tex:555–568), 그 증명 (heat.tex:570–752)"
    checked: original
    note: "출처의 Proposition 은 모든 ε > 0 에서 처음 값이 0 인 해와 그 그래디언트가 C_εe^{ε‖x‖²} 이하라고 가정하고, 해와 시각을 거꾸로 돌린 열핵 K(x − x₀, t₀ − t)로 만든 벡터장에 발산 정리를 써서 증명한다. 이 항목은 해만의 어림 Ae^{a‖x‖²} 을 a 하나에서 가정하고 비교함수와 최대 원리로 증명한다. 직선에서의 같은 증명은 티호노프의 유일성 정리 항목에 있다. (4)는 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$과 $\mathbb{R}^{n+1}$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를, 그 부분집합에는 부분공간 거리를 주고, $\mathbb{R}^{n+1}$의 점을 $(x, t)$로 쓴다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. $\partial_tu = \operatorname{lap} u + F$의 해는 [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]], 상자마다 적분가능은 [[integral-on-an-open-set|열린집합 위의 적분]], 열핵 적분은 [[initial-value-problem-on-rn|ℝⁿ 의 초깃값 문제와 매끄러워짐]]의 것이다. $T > 0$이고 $A$, $a$는 $0$ 이상인 실수이다. $t = T$에서는 방정식을 요구하지 않는다.

1. (**전체 공간의 최대 원리**) $u : \mathbb{R}^n \times [0, T] \to \mathbb{R}$가 연속이고, $0 < t < T$인 점마다 $\partial_tu$가 있으며 $u$가 $x$에 대하여 두 번 [[second-partial-derivatives|연속미분가능]]하고 $\partial_tu \le \operatorname{lap} u$라 하자. 모든 점에서 $u(x, t) \le A\exp(a\lVert x \rVert^2)$이고 실수 $M$이 모든 $x$에서 $u(x, 0) \le M$을 만족하면, $\mathbb{R}^n \times [0, T]$에서 $u \le M$이다.
2. (**유일성과 안정성**) $F : \mathbb{R}^n \times (0, T) \to \mathbb{R}$가 함수이고, $u, v : \mathbb{R}^n \times [0, T] \to \mathbb{R}$가 연속이며 $\mathbb{R}^n \times (0, T)$에서 둘 다 $\partial_tu = \operatorname{lap} u + F$의 해이고, 모든 점에서 $|u|, |v| \le A\exp(a\lVert x \rVert^2)$이라 하자. 실수 $\eta$가 모든 $x$에서 $|u(x, 0) - v(x, 0)| \le \eta$를 만족하면 $\mathbb{R}^n \times [0, T]$에서 $|u - v| \le \eta$이다. 특히 $u(x, 0) = v(x, 0)$이 모든 $x$에서 성립하면 $u = v$이다.
3. (**열핵 적분이 하나뿐인 해이다**) $f : \mathbb{R}^n \to \mathbb{R}$가 연속이고, $0$ 이상인 실수 $B$, $b$가 모든 $y$에서 $|f(y)| \le B\exp(b\lVert y \rVert^2)$과 $4bT < 1$을 만족한다고 하자. $u : \mathbb{R}^n \times [0, T] \to \mathbb{R}$가 연속이고 $\mathbb{R}^n \times (0, T)$에서 열방정식의 해이며 $u(x, 0) = f(x)$이고 모든 점에서 $|u(x, t)| \le A\exp(a\lVert x \rVert^2)$이면, $0 < t \le T$에서 $u$는 $f$의 열핵 적분이다. $a$는 $b$보다 커도 된다.
4. (**뺄 수 있는 처음 점**) $P \subseteq \mathbb{R}^n$가 유한집합이라 하자(공집합이어도 된다).
   - (i) $w : (\mathbb{R}^n \times [0, T]) - (P \times \{0\}) \to \mathbb{R}$가 연속이고 유계이며, $\mathbb{R}^n \times (0, T)$에서 열방정식의 해이고, $x \notin P$인 모든 $x$에서 $w(x, 0) = 0$이면, $w$는 영함수이다.
   - (ii) $f : \mathbb{R}^n \to \mathbb{R}$가 유계이고 $\mathbb{R}^n - P$의 모든 점에서 연속이라 하자. (i)의 집합에서 연속이고 유계이며 $\mathbb{R}^n \times (0, T)$에서 열방정식의 해이고 $x \notin P$인 모든 $x$에서 $(x, 0)$에서의 값이 $f(x)$인 함수는 정확히 하나이고, $0 < t \le T$에서 $f$의 열핵 적분이다.
:::

:::english
Let $T > 0$ and $A, a \ge 0$. The equation is not required at $t = T$.

1. (**Maximum principle on the whole space**) Let $u : \mathbb{R}^n \times [0, T] \to \mathbb{R}$ be continuous, and for $0 < t < T$ let $\partial_tu$ exist, let $u$ be twice continuously differentiable in $x$, and let $\partial_tu \le \operatorname{lap} u$. If $u(x, t) \le A\exp(a\lVert x \rVert^2)$ everywhere and $u(x, 0) \le M$ for all $x$, then $u \le M$ everywhere.
2. (**Uniqueness and stability**) Let $u, v : \mathbb{R}^n \times [0, T] \to \mathbb{R}$ be continuous, let both solve $\partial_tu = \operatorname{lap} u + F$ on $\mathbb{R}^n \times (0, T)$ with the same function $F$, and let $|u|, |v| \le A\exp(a\lVert x \rVert^2)$. If $|u(x, 0) - v(x, 0)| \le \eta$ for all $x$, then $|u - v| \le \eta$ everywhere. In particular $u(\cdot, 0) = v(\cdot, 0)$ implies $u = v$.
3. (**The heat kernel integral is the only solution**) Let $f$ be continuous with $|f(y)| \le B\exp(b\lVert y \rVert^2)$ and $4bT < 1$. If $u : \mathbb{R}^n \times [0, T] \to \mathbb{R}$ is continuous, solves the heat equation on $\mathbb{R}^n \times (0, T)$, equals $f$ at $t = 0$, and $|u| \le A\exp(a\lVert x \rVert^2)$, then $u$ is the heat kernel integral of $f$ for $0 < t \le T$. Here $a$ may exceed $b$.
4. (**Removable initial points**) Let $P \subseteq \mathbb{R}^n$ be finite, possibly empty.
   - (i) If $w$ is continuous and bounded on $(\mathbb{R}^n \times [0, T]) - (P \times \{0\})$, solves the heat equation on $\mathbb{R}^n \times (0, T)$, and $w(x, 0) = 0$ for all $x \notin P$, then $w = 0$.
   - (ii) Let $f$ be bounded and continuous at every point of $\mathbb{R}^n - P$. There is exactly one function that is continuous and bounded on the set in (i), solves the heat equation on $\mathbb{R}^n \times (0, T)$, and takes the value $f(x)$ at $(x, 0)$ for $x \notin P$. For $0 < t \le T$ it is the heat kernel integral of $f$.
:::

## 직관

유계 영역에서는 처음 온도와 겉면의 온도가 해를 정했습니다. 전체 공간에는 겉면이 없습니다. 그래서 겉면을 아주 멀리 두고 그곳의 값이 안쪽에 미치는 영향이 사라지는지를 물어야 합니다. 거리 $R$에서 $e^{aR^2}$만큼 뜨거워도, 그 열이 짧은 시각 $t$ 안에 원점까지 오는 몫은 $e^{-R^2/(4t)}$ 정도입니다. $\frac{1}{4t} > a$이면 곱이 $0$으로 가므로 영향이 없습니다. 시각이 길면 짧은 걸음으로 나누어 되풀이합니다.

증명에서는 이 셈을 비교함수 하나가 대신합니다. $(T_1 - t)^{-n/2}e^{\lVert x \rVert^2/(4(T_1 - t))}$은 열핵에서 시각을 거꾸로 돌린 꼴의 해이고, 멀리서 $e^{\lVert x \rVert^2/(4T_1)}$ 이상으로 큽니다. 여기에 아주 작은 수를 곱한 것만 더해도 먼 겉면에서는 $u$를 이깁니다. 직선에서 쓴 [[tychonoff-uniqueness-theorem|티호노프의 유일성 정리]]의 방법이 차원에 상관없이 됩니다.

(4)는 처음 온도가 몇 개의 점에서 끊어져 있어도 된다는 말입니다. 계단 모양의 처음 온도를 떠올리면 됩니다. 점 하나는 열을 담을 수 없을 만큼 작으므로, 그 점 가까이에서 온도가 유계이기만 하면 거기에 숨은 열이 없습니다. 유계라는 조건을 빼면 이야기가 달라집니다. 한 점에 양 $1$의 열을 모아 두는 것이 바로 열핵이기 때문입니다.

## 증명

:::idea
(1)은 큰 공 위에서 비교함수를 조금 뺀 것에 포물형 방정식의 최대 원리를 쓰고, 공을 키운 뒤 뺀 것을 없앱니다. (4)는 처음 시각보다 조금 뒤의 시각 $\tau$에서 시작합니다. 그때 $w$가 작지 않은 곳은 $P$의 둘레와 아주 먼 곳뿐이고, 그곳에서 오는 몫을 열핵으로 잽니다.
:::

:::hint
비교함수가 필요한 시각의 길이는 $a$로 정해집니다. 그 길이로 $[0, T]$를 유한 개로 나누면, 한 조각의 끝에서 얻은 $u \le M$이 다음 조각의 처음 조건이 됩니다.
:::

:::hint
(4)에서 $\tau$를 정하고 나면 $w(\cdot, \tau)$는 연속이고 유계인 처음 온도입니다. 이제 (3)으로 시각 $\tau$ 뒤의 $w$를 적분으로 쓸 수 있습니다.
:::

:::proof
**1의 증명.** $T_1 > 0$을 $\frac{1}{4T_1} > a$가 되게 잡고, 자연수 $N$을 $T' = \frac{T}{N} < T_1$이 되게 잡는다. $0 \le t \le T'$에서
$$
\begin{aligned}
\psi(x, t) &= (T_1 - t)^{-n/2} \\
&\quad \cdot \exp\Bigl(\frac{\lVert x \rVert^2}{4(T_1 - t)}\Bigr)
\end{aligned}
$$
라 하자. $s = T_1 - t$로 쓰면 $\partial_j\psi = \frac{x_j}{2s}\psi$이고
$$
\begin{aligned}
\operatorname{lap}\psi &= \Bigl(\frac{n}{2s} + \frac{\lVert x \rVert^2}{4s^2}\Bigr)\psi = \partial_t\psi
\end{aligned}
$$
이다. 또 $s \le T_1$이므로 $\psi(x, t) \ge T_1^{-n/2}\exp\bigl(\frac{\lVert x \rVert^2}{4T_1}\bigr) > 0$이다.

$\varepsilon > 0$이라 하자. $\lVert x \rVert = R$이면
$$
\begin{aligned}
&u(x, t) - \varepsilon\psi(x, t) \\
&\quad \le Ae^{aR^2} - \varepsilon T_1^{-n/2}e^{R^2/(4T_1)}
\end{aligned}
$$
이고, $\frac{1}{4T_1} > a$이므로 $R$이 충분히 크면 오른쪽은 $M$ 이하이다([[limits-of-exponential-logarithm-and-powers|지수함수·로그·거듭제곱의 극한]]의 (1)). 그런 $R$에서 $u - \varepsilon\psi$는 원기둥 $\{\lVert x \rVert \le R\} \times [0, T']$의 포물 경계에서 $M$ 이하이다($t = 0$에서는 $u \le M$이고 $\psi > 0$이다). $0 < t < T'$에서 $(\partial_t - \operatorname{lap})(u - \varepsilon\psi) \le 0$이므로 [[maximum-principle-for-parabolic-equations|포물형 방정식의 약한 최대 원리]]의 (1)에 의해 이 원기둥에서 $u - \varepsilon\psi \le M$이다. 점 $(x, t)$를 정하고 이 점을 담는 큰 $R$을 잡으면 $u(x, t) \le M + \varepsilon\psi(x, t)$이고, $\varepsilon$은 아무 양수이므로 $0 \le t \le T'$에서 $u \le M$이다.

$u(x, T') \le M$이므로 같은 논법을 $u(x, T' + t)$에 쓰면 $T' \le t \le 2T'$에서 $u \le M$이다. $N$번 되풀이하면 $[0, T]$ 전체에서 성립한다.

**2의 증명.** $w = u - v$는 연속이고 $\mathbb{R}^n \times (0, T)$에서 열방정식의 해이며 $|w| \le 2A\exp(a\lVert x \rVert^2)$이다. $w$와 $-w$에 (1)을 $M = \eta$로 쓴다.

**3의 증명.** $f$의 열핵 적분을 $t = 0$에서 $f$로 늘인 함수를 $v$라 하자. 초깃값 문제의 (1), (2)에 의해 $v$는 $\mathbb{R}^n \times [0, T]$에서 연속이고 $\mathbb{R}^n \times (0, T)$에서 해이다. 같은 항목의 (3)에 의해 $|v|$는 $B(1 - 4bT)^{-n/2}\exp\bigl(\frac{b\lVert x \rVert^2}{1 - 4bT}\bigr)$ 이하이다. $u$와 $v$를 함께 누르는 $A'$, $a'$을 잡아 (2)를 $F = 0$, $\eta = 0$으로 쓴다.

**4의 증명.** (i) $|w| \le M_0$이라 하고 $x_1 \in \mathbb{R}^n$, $0 < t_1 \le T$라 하자. $\varepsilon > 0$, $\delta > 0$, $R \ge 4\lVert x_1 \rVert$, $R > 0$을 잡는다. $P$의 모든 점에서 거리가 $\delta$ 이상이고 $\lVert x \rVert \le R$인 $x$ 전체의 집합 $D$는 콤팩트이고([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]), $w$는 콤팩트 집합 $D \times [0, T]$에서 고르게 연속이며([[continuous-on-compact-is-uniformly-continuous|콤팩트 집합 위의 연속 사상의 고른 연속]]의 (2)) $D \times \{0\}$에서 $0$이다. 따라서 $0 < \tau \le \frac{t_1}{2}$인 $\tau$가 있어 $D$의 모든 점 $x$에서 $|w(x, \tau)| \le \varepsilon$이다($D$가 공집합이면 $\tau = \frac{t_1}{2}$로 둔다).

$p \in P$마다 $g_p(x) = \min\bigl(1, \max(0, 2 - \frac{1}{\delta}\lVert x - p \rVert)\bigr)$, 또 $g_0(x) = \min\bigl(1, \max(0, \frac{2}{R}\lVert x \rVert - 1)\bigr)$라 하자. 모두 연속이고 값은 $[0, 1]$에 있다. $x \notin D$이면 $\lVert x - p \rVert < \delta$인 $p \in P$가 있거나 $\lVert x \rVert > R$이므로 이 가운데 하나의 값이 $1$이다. 그러므로 모든 $x$에서
$$
\begin{aligned}
|w(x, \tau)| &\le g(x), \\
g(x) &= \varepsilon + M_0g_0(x) \\
&\quad + M_0\sum_{p \in P} g_p(x)
\end{aligned}
$$
이다. $w(x, \tau + t)$는 $0 \le t \le T - \tau$에서 연속이고 유계이며 $0 < t < T - \tau$에서 해이므로, (3)에 의해($b = 0$) $s = t_1 - \tau$로 두면
$$
\begin{aligned}
&|w(x_1, t_1)| \\
&\quad \le \int_{\mathbb{R}^n} \mathsf{K}^n_{4\pi s}(x_1 - y)g(y)\,dy
\end{aligned}
$$
이다. $\frac{t_1}{2} \le s \le t_1$이다. 세 몫을 따로 본다.

- $\varepsilon$의 몫은 $\varepsilon$이다.
- $g_p$는 $p$를 중심으로 하고 한 변의 길이가 $4\delta$인 정육면체 밖에서 $0$이므로 그 몫은 $(4\pi s)^{-n/2}(4\delta)^n \le (2\pi t_1)^{-n/2}(4\delta)^n$ 이하이다.
- $g_0(y) > 0$이면 $\lVert y \rVert > \frac{R}{2}$이고 $\lVert x_1 - y \rVert \ge \frac{R}{4}$이다. [[heat-kernel-on-rn|ℝⁿ 의 열핵]]의 (3)에 의해 그 몫은 $2^{n/2}e^{-R^2/(128s)} \le 2^{n/2}e^{-R^2/(128t_1)}$ 이하이다.

따라서
$$
\begin{aligned}
|w(x_1, t_1)| &\le \varepsilon + M_0|P|\frac{(4\delta)^n}{(2\pi t_1)^{n/2}} \\
&\quad + M_0\,2^{n/2}e^{-R^2/(128t_1)}
\end{aligned}
$$
이다($|P|$는 원소의 개수이다). $\tau$는 식에 남지 않고 $\varepsilon$, $\delta$, $R$은 마음대로 고를 수 있으므로 $w(x_1, t_1) = 0$이다.

(ii) $P$는 $\mathbb{R}^n$에서 뺄 수 있는 집합이고 $f$는 유계이며 $\mathbb{R}^n - P$에서 연속이므로 상자마다 적분가능하다([[integral-on-an-open-set|열린집합 위의 적분]]의 (6)의 (i), (iii)). 초깃값 문제의 (1), (2), (4)에 의해 $f$의 열핵 적분을 $x \notin P$에서 $u(x, 0) = f(x)$로 늘인 것은 조건을 모두 만족한다. 두 함수가 조건을 만족하면 그 차에 (i)을 쓴다.
:::

## 예시와 반례

:::example[적분하지 않고 해를 확인하기]
처음 온도가 $f(x) = \lVert x \rVert^2$일 때 $u(x, t) = \lVert x \rVert^2 + 2nt$는 $\partial_tu = 2n = \operatorname{lap} u$를 만족합니다. $0 \le t \le T$에서 $u \le (1 + 2nT)e^{\lVert x \rVert^2}$이므로 증가 조건도 만족합니다. 그러면 (2)에 의해 이것이 그런 해 가운데 하나뿐인 것이고, (3)에 의해
$$
\begin{aligned}
&\int_{\mathbb{R}^n} \mathsf{K}^n_{4\pi t}(x - y)\lVert y \rVert^2\,dy \\
&\quad = \lVert x \rVert^2 + 2nt
\end{aligned}
$$
입니다($f$의 어림에서 $b$를 얼마든지 작게 잡을 수 있으므로 모든 $t > 0$에서 됩니다). 유일성 정리가 적분을 계산해 줍니다.
:::

:::example[계단 모양의 처음 온도]
$n = 1$이고 $f$가 $x < 0$에서 $0$, $x > 0$에서 $1$이라 합시다. $f$의 열핵 적분 $u(x, t) = \int_{-\infty}^{x} \mathsf{K}_{4\pi t}(q)\,dq$는 $(0, 0)$까지 연속으로 늘어나지 않으므로 (3)은 쓸 수 없습니다. (4)의 (ii)를 $P = \{0\}$으로 쓰면, 유계이고 원점 밖에서 처음 온도를 이어 받는 해는 이것뿐입니다. $f(0)$을 얼마로 정했는지는 상관이 없습니다.
:::

:::counterexample[(4)에서 유계를 뺄 수 없다]
열핵 $H$를 $\mathbb{R}^n \times [0, T]$에서 원점을 뺀 집합으로 제한한 것을 봅시다. 연속이고, $t > 0$에서 해이며, $x \ne 0$이면 $H(x, 0) = 0$입니다. 그런데 영함수가 아닙니다. $P = \{0\}$으로 둔 (4)의 가정 가운데 유계만 어깁니다. $H(0, t) = (4\pi t)^{-n/2}$은 $t \to 0+$에서 한없이 커집니다.
:::

:::counterexample[방정식이 부등식일 때 아래쪽은 막지 못한다]
(1)은 $\partial_tu \le \operatorname{lap} u$인 함수를 위에서만 막습니다. $u(x, t) = -t$는 $\partial_tu = -1 \le 0 = \operatorname{lap} u$이고 처음 값이 $0$이지만 $u \ge 0$이 아닙니다. 아래에서 막으려면 $\partial_tu \ge \operatorname{lap} u$가 필요합니다.
:::

## 확인 질문

:::check[(1)의 증명에서 [0, T] 를 짧은 조각으로 나누어야 하는 까닭은 무엇인가?]
비교함수는 시각 $T_1$에서 정해지지 않으므로 $T_1$보다 짧은 동안만 쓸 수 있고, 멀리서 $Ae^{a\lVert x \rVert^2}$을 이기려면 $T_1 < \frac{1}{4a}$이어야 합니다. $T$가 $\frac{1}{4a}$보다 크면 한 번에 되지 않습니다. 한 조각의 길이는 $a$만으로 정해지고 어느 조각에서나 같으므로 유한 번이면 끝납니다.
:::

:::check[0 이 아닌 상수함수는 (4)의 (i)의 결론에 어긋나지 않는가?]
어긋나지 않습니다. 상수 $c \ne 0$은 연속이고 유계인 해이지만 $x \notin P$에서 $w(x, 0) = 0$이라는 가정을 만족하지 않습니다. 유한집합 $P$ 밖에는 언제나 점이 있습니다.
:::
