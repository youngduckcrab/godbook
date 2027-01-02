---
title: 덩어리 자료를 여러 방법으로 풀기
title_en: Block Data for Burgers' Equation by Several Methods
aliases: [버거스 방정식의 덩어리를 다섯 방법으로 풀기, 한 보존법칙 문제의 여러 풀이, block initial data for Burgers' equation, one problem by several methods]
kind: proposition
field: partial-differential-equations
msc: ["35L65", "35L67", "35Q53", "65M08"]
level: grad
summary: 버거스 방정식에서 길이와 높이가 1 인 덩어리 초깃값을 파의 만남, 랙스–올레이닉 공식, 등면적 조건, 콜–호프 변환, 고두노프 방법으로 푼다. 앞의 셋은 같은 함수를 주고 뒤의 둘은 그 함수로 수렴한다. 충격파 위의 점에서는 점성 해의 극한이 시각에 따라 이분의 일, 삼분의 일, 영으로 달라진다.
requires: [integrable-functions-continuous-in-time, entropy-solution, lax-oleinik-formula, cole-hopf-transformation, godunov-flux, finite-volume-method, wave-interactions, l1-contraction-for-entropy-solutions, vanishing-viscosity-for-burgers-equation, improper-integral, monotone-schemes, total-variation-on-the-line, error-estimate-for-monotone-schemes, gradient-blow-up]
sources:
  - ref: ketcheson-leveque-delrazo-riemann-problems
    loc: "Burgers.ipynb, Three-state data with merging shocks 칸 32, Three-state data with interacting shock and rarefaction 칸 34–37, Shock formation 칸 10–12"
    checked: original
    note: "세 상태의 초깃값을 도약마다 리만 문제로 나누고 파가 만난 뒤를 따라가는 부분과, 여러 값이 된 그래프를 넓이가 같은 자리에서 자르는 부분이다. 방법 (1)과 (3)의 생각이 여기에 있다. 칸 36–37은 세 값 −1, 3, −2 에서 뒤의 희박파가 앞의 충격파를 따라잡는 것을 계산한 그림으로 보인다. 세 값이 0, 1, 0 인 이 항목의 문제와 만나는 차례가 같다. 칸 34–35는 충격파가 희박파를 따라잡는 경우이다. 덩어리 초깃값으로 다섯 방법을 견주는 진술과 증명은 이 사이트에서 썼다."
  - ref: bec-khanin-burgers-turbulence
    loc: "2.1절, 식 (2.2)–(2.5) (p.4), 식 (2.9) (p.5), 3.1.2절 (p.8–9)"
    checked: original
    note: "출처는 여러 차원에서 콜–호프 변환으로 해를 적고, 점성이 사라질 때 지수를 가장 크게 하는 것만 남아 변분 원리가 된다고 말한다. 바깥 힘이 없으면 이것이 (2.9)의 최댓값이다. 퍼텐셜의 부호를 바꾸면 (2)의 최솟값이므로, (2)와 (4)를 잇는 생각이 같다. 3.1.2절은 일차원에서 충격파의 자리를 넓이로 정한다. (4)의 P, Q, R 의 식과 충격파 위의 극한은 이 사이트에서 계산했다."
  - ref: dionne-partial-differential-equations
    loc: "shock_waves.tex, Asymptotic Behaviour 소절의 첫 정리 (1469–1479행)"
    checked: original
    note: "이계도함수가 양수인 유량함수이고 초깃값이 유계 구간 밖에서 0 이면 해의 절댓값의 상한에 시각의 제곱근을 곱한 것이 상수로 수렴한다는 것을 증명 없이 적는다. t > 2 에서 u 의 상한은 √(2/t) 이므로 이 항목에서 그 상수는 √2 이다."
proof: full
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$F(s) = \frac12s^2$이고, $f : \mathbb{R} \to \mathbb{R}$는 $0 \le x < 1$에서 $1$, 나머지에서 $0$이라 하자. $E_\infty$와 거의 같다는 말은 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 것이고 엔트로피 해는 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 것이다. $u(x, 0) = f(x)$이고 $t > 0$에서
$$
\begin{aligned}
&(0 < t \le 2) \\
&\ u(x, t) = \begin{cases} \dfrac xt & (0 \le x < t) \\ 1 & (t \le x < 1 + \tfrac t2) \\ 0 & (\text{나머지}) \end{cases} \\
&(t > 2) \\
&\ u(x, t) = \begin{cases} \dfrac xt & (0 \le x < \sqrt{2t}) \\ 0 & (\text{나머지}) \end{cases}
\end{aligned}
$$
인 함수를 $u$라 하자. $0 < t \le 2$이면 $\gamma(t) = 1 + \frac t2$, $t > 2$이면 $\gamma(t) = \sqrt{2t}$로 둔다. 다음이 성립한다.

1. (**파의 만남**) $u$는 초깃값이 $f$인 $E_\infty$ 위의 $F$의 엔트로피 해이고, 초깃값이 $f$와 거의 같은 $E_\infty$ 위의 엔트로피 해는 모두 $u$와 거의 같다.
2. (**랙스–올레이닉 공식**) $h(y) = \int_0^y f = \min\{\max\{y, 0\}, 1\}$이다. $t > 0$에서 $\frac{(x - y)^2}{2t} + h(y)$의 최솟값을 주는 가장 큰 $y$는
   $$
   \begin{cases} 0 & (0 \le x < \min\{t, \gamma(t)\}) \\ x - t & (t \le x < \gamma(t)) \\ x & (\text{나머지}) \end{cases}
   $$
   이다. 이 $y$를 $y^+(x, t)$로 쓴다. 따라서 $F$와 $f$의 [[lax-oleinik-formula|랙스–올레이닉 함수]]는 $E_\infty$의 모든 점에서 $u$와 같다. 최솟값을 주는 $y$가 둘 이상인 점은 $x = \gamma(t)$인 점뿐이다.
3. (**넓이가 같은 자리**) $t > 0$이라 하자. $y_1 = \max\{\xi - t, 0\} < 1 \le \xi$이고
   $$
   \int_{y_1}^{\xi} \Bigl(f(y) - \frac{\xi - y}{t}\Bigr)dy = 0
   $$
   인 실수 $\xi$는 $\gamma(t)$ 하나뿐이다.
4. (**콜–호프 변환**) $\nu > 0$이고 $\mathsf{e}(z) = \int_z^\infty e^{-s^2}\,ds$라 하자. $t > 0$에서 $\kappa = 2\sqrt{\nu t}$로 쓰고
   $$
   \begin{aligned}
   P &= \mathsf{e}\Bigl(\frac x\kappa\Bigr), \\
   Q &= e^{(t - 2x)/(4\nu)}\Bigl(\mathsf{e}\Bigl(\frac{t - x}{\kappa}\Bigr) \\
   &\qquad - \mathsf{e}\Bigl(\frac{1 + t - x}{\kappa}\Bigr)\Bigr), \\
   R &= e^{-1/(2\nu)}\,\mathsf{e}\Bigl(\frac{1 - x}{\kappa}\Bigr)
   \end{aligned}
   $$
   라 하면, 점성이 $\nu$이고 초깃값이 $f$인 [[cole-hopf-transformation|콜–호프 해]]는
   $$
   u^\nu(x, t) = \frac{Q}{P + Q + R}
   $$
   이다. $t > 0$이고 $x \ne \gamma(t)$이면 $\nu \to 0$일 때 $u^\nu(x, t) \to u(x, t)$이다. 충격파 위에서는
   $$
   \begin{aligned}
   &\lim_{\nu \to 0} u^\nu(\gamma(t), t) \\
   &\ = \begin{cases} \frac12 & (0 < t < 2) \\ \frac13 & (t = 2) \\ 0 & (t > 2) \end{cases}
   \end{aligned}
   $$
   이다.
5. (**고두노프 방법**) $0 < r \le 1$이고 $u_h$가 칸의 너비가 $h$, 격자비가 $r$인 [[godunov-flux|고두노프 유량]]의 방법으로 얻은 초깃값이 $f$인 [[finite-volume-method|수치해]]라 하자. 점화식은
   $$
   \begin{aligned}
   &u_j^{n+1} = u_j^n \\
   &\quad - \frac r2\bigl((u_j^n)^2 - (u_{j-1}^n)^2\bigr)
   \end{aligned}
   $$
   이고, 모든 $t \ge 0$에서
   $$
   \begin{aligned}
   &\int_{\mathbb{R}} |u_h(x, t) - u(x, t)|\,dx \\
   &\quad \le 6h + 18\sqrt{\frac{th}{r}}
   \end{aligned}
   $$
   이다.
:::

:::english
Let $F(s) = \frac12s^2$ and let $f : \mathbb{R} \to \mathbb{R}$ be $1$ for $0 \le x < 1$ and $0$ elsewhere. The domain $E_\infty$, almost equality and entropy solutions are those of their entries. Let $u$ be the function with $u(x, 0) = f(x)$; for $0 < t \le 2$, $u(x, t) = \frac xt$ if $0 \le x < t$, $1$ if $t \le x < 1 + \frac t2$ and $0$ elsewhere; and for $t > 2$, $u(x, t) = \frac xt$ if $0 \le x < \sqrt{2t}$ and $0$ elsewhere. Put $\gamma(t) = 1 + \frac t2$ for $0 < t \le 2$ and $\gamma(t) = \sqrt{2t}$ for $t > 2$. The following hold.

1. (Wave interactions) $u$ is an entropy solution for $F$ on $E_\infty$ with initial value $f$, and every entropy solution on $E_\infty$ whose initial value is almost equal to $f$ is almost equal to $u$.
2. (The Lax–Oleinik formula) $h(y) = \int_0^y f = \min\{\max\{y, 0\}, 1\}$. For $t > 0$ the largest $y$ minimizing $\frac{(x - y)^2}{2t} + h(y)$ is $y^+(x, t) = 0$ if $0 \le x < \min\{t, \gamma(t)\}$, $x - t$ if $t \le x < \gamma(t)$, and $x$ otherwise. Hence the Lax–Oleinik function of $F$ and $f$ equals $u$ at every point of $E_\infty$. The only points with more than one minimizer are those with $x = \gamma(t)$.
3. (The place of equal areas) Let $t > 0$. The only real $\xi$ with $y_1 = \max\{\xi - t, 0\} < 1 \le \xi$ and $\int_{y_1}^{\xi} (f(y) - \frac{\xi - y}{t})\,dy = 0$ is $\gamma(t)$.
4. (The Cole–Hopf transformation) Let $\nu > 0$ and $\mathsf{e}(z) = \int_z^\infty e^{-s^2}\,ds$. For $t > 0$ write $\kappa = 2\sqrt{\nu t}$, $P = \mathsf{e}(\frac x\kappa)$, $Q = e^{(t - 2x)/(4\nu)}\bigl(\mathsf{e}(\frac{t - x}{\kappa}) - \mathsf{e}(\frac{1 + t - x}{\kappa})\bigr)$ and $R = e^{-1/(2\nu)}\,\mathsf{e}(\frac{1 - x}{\kappa})$. Then the Cole–Hopf solution with viscosity $\nu$ and initial value $f$ is $u^\nu(x, t) = Q/(P + Q + R)$. If $t > 0$ and $x \ne \gamma(t)$, then $u^\nu(x, t) \to u(x, t)$ as $\nu \to 0$. On the shock, $\lim_{\nu \to 0} u^\nu(\gamma(t), t)$ is $\frac12$ for $0 < t < 2$, $\frac13$ for $t = 2$ and $0$ for $t > 2$.
5. (Godunov's method) Let $0 < r \le 1$ and let $u_h$ be the numerical solution with initial value $f$ obtained by the method of the Godunov flux with cell width $h$ and mesh ratio $r$. The recursion is $u_j^{n+1} = u_j^n - \frac r2\bigl((u_j^n)^2 - (u_{j-1}^n)^2\bigr)$, and for all $t \ge 0$
   $$
   \begin{aligned}
   &\int_{\mathbb{R}} |u_h(x, t) - u(x, t)|\,dx \\
   &\quad \le 6h + 18\sqrt{\frac{th}{r}}.
   \end{aligned}
   $$
:::

## 직관

같은 덩어리를 보는 눈이 다섯입니다. 파의 만남은 덩어리의 앞면과 뒷면을 따로 따라가다가 둘이 부딪치는 순간을 기다립니다. 랙스–올레이닉 공식은 거꾸로 한 점 $(x, t)$에 서서 "나는 어디서 왔는가"를 묻습니다. 후보는 덩어리의 왼쪽 빈 곳, 덩어리의 안, 덩어리의 오른쪽 빈 곳의 셋이고, 셋의 값을 견주어 가장 작은 것을 고릅니다. 등면적 조건은 앞의 둘이 알려 준 답에서 충격파의 자리 하나만 빨리 알아내는 지름길입니다.

콜–호프 변환에서는 이 세 후보가 세 항 $P$, $Q$, $R$로 나타납니다. 점성이 있으면 후보를 하나만 고르지 않고 무게를 주어 평균합니다. $P$는 왼쪽 빈 곳에서 온 몫, $Q$는 덩어리에서 온 몫, $R$은 오른쪽 빈 곳에서 온 몫입니다. 점성이 작아지면 가장 무거운 항만 남고, 그것이 최솟값을 고르는 일과 같아집니다.

그러면 무게가 비기는 충격파 위에서는 어떻게 될까요? 시각 $2$ 전에는 덩어리 안에서 온 몫과 오른쪽에서 온 몫이 똑같이 남아 극한이 $\frac12$입니다. 시각 $2$ 뒤에는 왼쪽의 최소점이 덩어리의 모서리 $y = 0$입니다. 모서리에서는 지수가 한쪽으로는 더 가파르게 줄어 무게가 거의 없으므로, 매끄러운 최소점을 가진 오른쪽 몫이 모두 가져갑니다. 그래서 극한이 양쪽 값의 평균이 아니라 $0$입니다. 충격파 위의 한 점에서 값이 무엇인지는 엔트로피 해에서도 정해지지 않으므로 이것은 모순이 아닙니다.

## 증명

:::idea
(1)은 이미 확인한 해이고 유일성이 나머지 방법을 하나로 묶습니다. (2)는 $h$가 세 조각의 일차식이므로 조각마다 이차식의 최솟값을 구해 견줍니다. (4)도 같은 세 조각으로 적분을 나누면 조각마다 완전제곱이 됩니다. 충격파 위의 극한은 세 항에 공통으로 들어 있는 $e^{-1/(2\nu)}$을 묶어 내면 보입니다.
:::

:::hint
$0 \le y \le 1$에서 $\frac{(x - y)^2}{2t} + y = \frac{(y - (x - t))^2}{2t} + x - \frac t2$입니다.
:::

:::hint
$\frac{x - y}{t}$에 지수함수를 곱한 적분에서, 지수의 도함수가 되는 부분을 떼어 내십시오. 세 조각의 끝값이 서로 지워집니다.
:::

:::hint
$z > 0$이면 $\mathsf{e}(z) \le \frac{1}{2z}e^{-z^2}$입니다. $x = \gamma(t)$에서 $P$, $Q$, $R$을 $e^{-1/(2\nu)}$으로 나누어 보십시오.
:::

:::proof
**(1)의 증명.** $u$가 엔트로피 해라는 것은 [[wave-interactions|파의 만남을 따라가는 방법]]의 (다)이고, 유일성은 [[l1-contraction-for-entropy-solutions|엔트로피 해의 L¹ 축소와 유일성]]의 (2)이다.

**(2)의 증명.** $F(s) = \frac12s^2$의 켤레함수는 $\frac12k^2$이므로 랙스–올레이닉 공식의 최솟값은 $\Gamma(y) = \frac{(x - y)^2}{2t} + h(y)$의 것이고, $u$의 공식은 $\frac{x - y^+(x, t)}{t}$이다. $\Gamma$의 최솟값을 세 구간에서 구한다.

- $y \le 0$: $h = 0$이다. $x < 0$이면 $y = x$에서 $0$, $x \ge 0$이면 $y = 0$에서 $\frac{x^2}{2t}$이고 각각 그 점에서만 그렇다.
- $0 \le y \le 1$: $\Gamma(y) = \frac{(y - (x - t))^2}{2t} + x - \frac t2$이다. 최소점은 $x < t$이면 $0$, $t \le x \le t + 1$이면 $x - t$, $x > t + 1$이면 $1$ 하나뿐이다.
- $y \ge 1$: $h = 1$이다. $x \ge 1$이면 $y = x$에서 $1$, $x < 1$이면 $y = 1$에서 $1 + \frac{(1 - x)^2}{2t}$이고 각각 그 점에서만 그렇다.

$x < 0$이면 $y = x$에서 $0$이고 다른 두 구간의 값은 양수이므로 $y^+ = x$이다.

$0 \le x < t$이라 하자. 앞의 두 구간의 최소점은 $0$이고 값은 $\frac{x^2}{2t}$이다. $x < 1$이면 셋째 구간의 값은 $1$보다 크고, $\frac{x^2}{2t} \le \frac x2 < 1$이므로 최소점은 $0$뿐이다. $x \ge 1$이면 셋째 구간의 값 $1$과 견준다. $\frac{x^2}{2t} < 1$인 것은 정확히 $x < \sqrt{2t}$일 때이다. $t \le 2$이면 $x < t \le \sqrt{2t}$이므로 언제나 그렇다. $t > 2$이면 $\gamma(t) = \sqrt{2t} < t$이고, $x < \gamma(t)$에서는 최소점이 $0$뿐, $x = \gamma(t)$에서는 $0$과 $x$의 둘, $x > \gamma(t)$에서는 $x$뿐이다.

$x \ge t$라 하자. 둘째 구간의 최소점에서의 값은 $0$에서의 값 $\frac{x^2}{2t}$ 이하이다. $x \le t + 1$이면 둘째 구간의 최솟값은 $x - \frac t2$이고 최소점은 $x - t$이다. $x < 1$이면 $x - \frac t2 < 1$이므로 최소점은 $x - t$뿐이고, 이때 $x < \gamma(t)$이다. $x \ge 1$이면 $1$과 견준다. $x - \frac t2 < 1$인 것은 정확히 $x < 1 + \frac t2$일 때이다. $t \le 2$이면 $1 + \frac t2 = \gamma(t) \ge t$이므로 $x < \gamma(t)$에서 최소점은 $x - t$뿐, $x = \gamma(t)$에서는 $x - t$와 $x$의 둘, $x > \gamma(t)$에서는 $x$뿐이다. $t > 2$이면 $x - \frac t2 \ge \frac t2 > 1$이므로 최소점은 $x$뿐이다. $x > t + 1$이면 둘째 구간의 최솟값은 $y = 1$에서의 값 $1 + \frac{(x - 1)^2}{2t} > 1$이므로 최소점은 $x$뿐이다.

이것을 모으면 $y^+$의 식과 최소점이 둘 이상인 점에 대한 주장을 얻는다. $\frac{x - y^+(x, t)}{t}$는 차례로 $\frac xt$, $1$, $0$이고, $t > 2$이면 $\gamma(t) < t$이므로 가운데 경우가 없다. 이것은 $u$의 식이다.

**(3)의 증명.** $y_1 < 1 \le \xi$이므로 $\int_{y_1}^{\xi} f = 1 - y_1$이고, 식은
$$
1 - y_1 = \frac{(\xi - y_1)^2}{2t}
$$
이다. $\xi \ge t$이면 $y_1 = \xi - t$이고 식은 $1 - \xi + t = \frac t2$, 곧 $\xi = 1 + \frac t2$이다. 이것이 $\xi \ge t$를 만족하는 것은 정확히 $t \le 2$일 때이고, 그때 $y_1 = 1 - \frac t2 < 1$이다. $\xi < t$이면 $y_1 = 0$이고 식은 $\xi = \sqrt{2t}$이다. 이것이 $\xi < t$를 만족하는 것은 정확히 $t > 2$일 때이고, 그때 $\xi > 2$이다. 어느 경우에나 $\xi = \gamma(t)$이다.

**(4)의 증명.** 콜–호프 변환의 절차 4의 식을 쓴다. $\mathsf{G}(y) = \frac{(x - y)^2}{2t} + h(y)$이고 $\omega(y) = e^{-\mathsf{G}(y)/(2\nu)}$이라 하자. 분모는 $\int_{-\infty}^{\infty} \omega$, 분자는 $\int_{-\infty}^{\infty} \frac{x - y}{t}\,\omega(y)\,dy$이다.

분모를 세 구간으로 나눈다. $y \le 0$에서는 $\omega(y) = e^{-(x - y)^2/\kappa^2}$이므로 $s = \frac{x - y}{\kappa}$로 바꾸면 적분은 $\kappa P$이다. $0 \le y \le 1$에서는
$$
\omega(y) = e^{(t - 2x)/(4\nu)}\,e^{-(y - (x - t))^2/\kappa^2}
$$
이므로 $s = \frac{y - (x - t)}{\kappa}$로 바꾸면 적분은 $\kappa Q$이다. $y \ge 1$에서는 $\omega(y) = e^{-1/(2\nu)}e^{-(y - x)^2/\kappa^2}$이므로 적분은 $\kappa R$이다.

분자에서 $\omega'(y) = \frac{1}{2\nu}\bigl(\frac{x - y}{t} - h'(y)\bigr)\omega(y)$($y \ne 0, 1$)이므로
$$
\frac{x - y}{t}\,\omega(y) = 2\nu\,\omega'(y) + h'(y)\,\omega(y)
$$
이다. $\omega$는 연속이고 $y \to \pm\infty$일 때 $0$으로 가므로 세 구간에서 $2\nu\omega'$의 적분을 더하면 $0$이다. $h'$은 $(0, 1)$에서 $1$, $[0, 1]$ 밖에서 $0$이므로 분자는 $\kappa Q$이다. 이로써 $u^\nu$의 식을 얻는다.

$x \ne \gamma(t)$이면 (2)에 의해 최소점이 하나이므로 [[vanishing-viscosity-for-burgers-equation|점성이 사라지는 극한]]의 (3)의 (i)에 의해 $u^\nu(x, t) \to u(x, t)$이다.

$x = \gamma(t)$라 하자. $\mathsf{e}$는 양수 값을 갖고, $z \to \infty$일 때 $0$으로, $z \to -\infty$일 때 [[improper-integral|이상적분]] $I = \int_{-\infty}^{\infty} e^{-s^2}\,ds > 0$으로 간다. $e^{-s^2}$이 짝함수이므로 $\mathsf{e}(0) = \frac I2$이다. $z > 0$이면
$$
\mathsf{e}(z) \le \int_z^\infty \frac sz\,e^{-s^2}\,ds = \frac{e^{-z^2}}{2z}
$$
이다. $P$, $Q$, $R$을 $e^{-1/(2\nu)}$으로 나눈 것을 $P'$, $Q'$, $R'$이라 하면 $u^\nu = \frac{Q'}{P' + Q' + R'}$이다. $\nu \to 0$이면 $\kappa \to 0$이다.

$\gamma(t) > 1$이므로 $R' = \mathsf{e}\bigl(\frac{1 - x}{\kappa}\bigr) \to I$이다. 또 $P = \mathsf{e}(\frac x\kappa) \le \frac{\kappa}{2x}e^{-x^2/(4\nu t)}$이다. $x^2 \ge 2t$이므로($t \le 2$이면 $(1 + \frac t2)^2 - 2t = (1 - \frac t2)^2 \ge 0$, $t > 2$이면 등호) $P' \le \frac{\kappa}{2x} \to 0$이다.

- $0 < t < 2$이면 $x = 1 + \frac t2$이고 $t - 2x = -2$이므로 $Q' = \mathsf{e}\bigl(\frac{t/2 - 1}{\kappa}\bigr) - \mathsf{e}\bigl(\frac{t/2}{\kappa}\bigr) \to I$이다. 극한은 $\frac{I}{I + I} = \frac12$이다.
- $t = 2$이면 $x = 2$이고 $Q' = \mathsf{e}(0) - \mathsf{e}\bigl(\frac1\kappa\bigr) \to \frac I2$이다. 극한은 $\frac{1/2}{1/2 + 1} = \frac13$이다.
- $t > 2$이면 $x = \sqrt{2t} < t$이다. $\frac{t - 2x}{4\nu} - \frac{(t - x)^2}{4\nu t} = -\frac{x^2}{4\nu t} = -\frac{1}{2\nu}$이므로 $0 < Q' \le \frac{\kappa}{2(t - x)} \to 0$이다. 극한은 $0$이다.

**(5)의 증명.** $0 \le f \le 1$이고 $[0, 1]$에서 $F$의 립시츠 상수로 $1$을 잡을 수 있다. $r \le 1$이므로 고두노프 유량의 (1)에 의해 방법은 $[0, 1]$에서 단조이고, [[monotone-schemes|단조 방법의 안정성]]의 (2)에 의해 모든 $u_j^n$은 $[0, 1]$에 든다. $F$는 $[0, 1]$에서 단조증가이므로 $a, b \in [0, 1]$에서 고두노프 유량은 $a \le b$일 때에도 $a > b$일 때에도 $F(a)$이다. 이것을 유한부피법의 식에 넣으면 점화식이다. $f$의 [[total-variation-on-the-line|전변동]]은 $2$이므로 [[error-estimate-for-monotone-schemes|단조 방법의 오차]]의 (2)에 의해 왼쪽은 $2\bigl(3h + 9\sqrt{th/r}\bigr)$ 이하이다.
:::

## 예시와 반례

:::example[시각 4에서 다섯 답을 나란히 놓기]
$t = 4$이면 $\gamma(4) = \sqrt8 \approx 2.828$이고 $u(x, 4) = \frac x4$($0 \le x < \sqrt8$)입니다. 콜–호프 해는 (4)의 식으로, 고두노프 방법은 $r = \frac12$로 계산했습니다. 마지막 줄은 $u$와의 차의 절댓값을 적분한 것입니다.

| $x$ | $u$ | $\nu = 0.1$ | $\nu = 0.01$ | $h = \frac{1}{200}$ |
|---|---|---|---|---|
| $0.5$ | $0.125$ | $0.2203$ | $0.1483$ | $0.1291$ |
| $1.5$ | $0.375$ | $0.3759$ | $0.3798$ | $0.3781$ |
| $2.5$ | $0.625$ | $0.2868$ | $0.6201$ | $0.6265$ |
| $3$ | $0$ | $0.1022$ | $0.0002$ | $0.0000$ |
| 차의 적분 | | $0.541$ | $0.094$ | $0.013$ |

$h = \frac{1}{50}$, $\frac{1}{100}$, $\frac{1}{200}$에서 고두노프 방법의 차의 적분은 $0.0407$, $0.0236$, $0.0133$입니다. (5)의 상한보다 훨씬 작고 $h$의 제곱근보다 빨리 줄어듭니다.
:::

:::example[어느 방법이 무엇을 빨리 주는가]
같은 문제라도 묻는 것에 따라 편한 방법이 다릅니다.

| 물음 | 빠른 방법 | 까닭 |
|---|---|---|
| 충격파가 시각 $t$에 어디 있는가 | (3)의 넓이 | 이차방정식 하나이다 |
| 한 점에서의 값 | (2)의 최솟값 | 후보 셋만 견준다 |
| 그림 전체와 파가 만나는 시각 | (1)의 파의 만남 | 파마다 식이 나온다 |
| 작은 점성이 있을 때의 충격파의 두께 | (4)의 식 | 점성이 남아 있는 해이다 |
| 덩어리를 아무 함수로 바꾸었을 때 | (5)의 방법 | 초깃값의 꼴을 쓰지 않는다 |
:::

:::counterexample[충격파 위의 값은 양쪽의 평균이라는 생각]
시각 $2$ 전의 극한 $\frac12$만 보면 점성 해의 극한이 충격파 위에서 양쪽 값의 평균을 준다고 믿기 쉽습니다. $t = 8$이면 $\gamma(8) = 4$이고 양쪽 값은 $\frac12$과 $0$이지만 극한은 $\frac14$이 아니라 $0$입니다. 평균이 나온 것은 양쪽의 최소점이 모두 $h$가 일차식인 구간의 안쪽에 있었기 때문입니다.
:::

## 확인 질문

:::check[높이를 $1$에서 $2$로 바꾼 덩어리의 해를 새로 풀지 않고 얻을 수 있는가?]
있습니다. $v(x, t) = 2u(x, 2t)$로 둡니다. [[lax-oleinik-formula|랙스–올레이닉 공식]]의 최솟값에서 $\frac{(x - y)^2}{2t} + 2h(y) = 2\bigl(\frac{(x - y)^2}{2(2t)} + h(y)\bigr)$이므로 최소점은 시각 $2t$의 것과 같고, 값은 $\frac{x - y^+(x, 2t)}{t} = 2u(x, 2t)$입니다. 파가 만나는 시각은 $2$에서 $1$로 당겨집니다.
:::

:::check[특성곡선 방법은 왜 다섯 가운데 없는가?]
초깃값이 끊겨 있어 [[gradient-blow-up|매끄러운 해]]가 어느 시각까지도 없기 때문입니다. 특성직선은 여전히 쓸모가 있습니다. $0 \le x < t$인 부채꼴에는 초깃값에서 나온 특성직선이 지나지 않고 $y = 0$ 한 점에서 퍼져 나온 직선만 있습니다. 이 빈 곳을 무엇으로 채울지, 겹친 곳에서 무엇을 고를지를 정하는 것이 위의 다섯 방법입니다.
:::
