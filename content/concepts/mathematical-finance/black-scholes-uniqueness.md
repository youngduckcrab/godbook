---
title: 블랙–숄스 방정식의 해의 유일성
title_en: Uniqueness for the Black–Scholes Equation
aliases: [블랙–숄스 방정식의 초깃값 문제, 만기 보수로 정해지는 해, Black–Scholes initial value problem]
kind: theorem
field: mathematical-finance
msc: ["91G20", "35K15"]
level: undergrad
summary: 만기의 보수가 연속이고 지나치게 빨리 커지지 않으면, 그 보수에서 시작하는 블랙–숄스 방정식의 해를 표준정규 밀도함수를 쓴 적분으로 적을 수 있고, 커지는 빠르기를 제한한 해 가운데서는 그것이 하나뿐이다. 콜과 풋의 식은 그 보수에서 나오는 하나뿐인 해이다.
requires: [black-scholes-equation, black-scholes-formula, implied-volatility, initial-value-problem-for-the-heat-equation, tychonoff-uniqueness-theorem, heat-kernel, partial-differential-equation, standard-normal-density, change-of-variables-in-improper-integrals, improper-integral-on-open-interval, natural-logarithm, exponential-function, laws-of-exponential-function, homeomorphism, composition-of-continuous-maps, euclidean-metric-on-rn, continuous-map, absolute-value, order-properties-of-reals]
proof: full
sources:
  - ref: lorig-introduction-to-financial-derivatives
    loc: "Section 6.2, 식 (6.13)과 그 뒤의 문장 (p.105), Section 6.3, 식 (6.15)–(6.17) (p.106–107)"
    checked: original
    note: "출처는 기본해와의 적분으로 해를 쓰고, 그것이 하나뿐인 해라고 증명 없이 말하며, 보수나 해가 커지는 빠르기에 대한 조건을 적지 않는다. 이 항목은 열방정식의 초깃값 문제와 티호노프의 유일성 정리로 두 가지를 증명하고 조건을 진술에 넣는다."
  - ref: lorig-introduction-to-financial-derivatives
    loc: "Exercise 6.1 의 (a) (p.111), Exercise 6.6 (p.113), Exercise 6.9 의 (c) (p.114)"
    checked: original
    note: "앞의 두 문제는 만기의 가격의 거듭제곱을 받는 계약의 값을 구하며, 예시 '가격의 거듭제곱을 받는 계약'과 같은 대상이다. Exercise 6.9 의 (c)는 외국 돈의 계좌의 값의 로그를 받는 계약이고, 예시 '로그를 받는 계약'과 같은 꼴의 보수이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\sigma$는 양의 실수, $r$는 실수이고, 블랙–숄스 방정식은 [[black-scholes-equation|블랙–숄스 방정식과 열방정식]]의 것, 해는 [[partial-differential-equation|편미분방정식과 고전적 해]]의 것이다. $\mathbb{R}^2$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $\varphi$는 [[standard-normal-density|표준정규 밀도함수]]이고 $\int_{-\infty}^{\infty}$는 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]이다. $T > 0$이라 하고
$$
\begin{aligned}
Q_T &= \{(s, t) : s > 0,\ 0 < t < T\}, \\
\overline{Q}_T &= \{(s, t) : s > 0,\ 0 \le t \le T\}
\end{aligned}
$$
로 쓴다. 연속함수 $g : (0, \infty) \to \mathbb{R}$와 $0$ 이상인 실수 $A$, $a$가
$$
|g(s)| \le A\exp\bigl(a(\ln s)^2\bigr) \quad (s > 0)
$$
와 $2a\sigma^2T < 1$을 만족한다고 하자.

다음이 성립한다.

1. (**해가 있다**) $v(s, 0) = g(s)$로 두고, $0 < t \le T$이면
   $$
   \begin{aligned}
   &v(s, t) = e^{-rt}\int_{-\infty}^{\infty} \\
   &\quad g\Bigl(s\,e^{(r - \sigma^2/2)t + \sigma\sqrt t\,x}\Bigr)\varphi(x)\,dx
   \end{aligned}
   $$
   로 둔다. 이 이상적분은 절대수렴하고, $v : \overline{Q}_T \to \mathbb{R}$는 연속이며, $v$는 $Q_T$에서 블랙–숄스 방정식의 해이다. 또 $0$ 이상인 실수 $B$, $b$가 있어 $\overline{Q}_T$의 모든 점에서 $|v(s, t)| \le B\exp\bigl(b(\ln s)^2\bigr)$이다.
2. (**하나뿐이다**) $\tilde v : \overline{Q}_T \to \mathbb{R}$가 연속이고 $Q_T$에서 블랙–숄스 방정식의 해이며, 모든 $s > 0$에서 $\tilde v(s, 0) = g(s)$라 하자. $0$ 이상인 실수 $B$, $b$가 있어 $\overline{Q}_T$의 모든 점에서 $|\tilde v(s, t)| \le B\exp\bigl(b(\ln s)^2\bigr)$이면, $\tilde v$는 (1)의 $v$와 같다.
3. (보수의 대소) 모든 $s > 0$에서 $g(s) \ge 0$이면 $\overline{Q}_T$에서 $v \ge 0$이다.
4. (**콜과 풋**) $K > 0$이라 하자. $g(s) = (s - K)^+$이면 $v$는 $t = 0$까지 넓힌 [[black-scholes-equation|블랙–숄스 방정식과 열방정식]]의 (2)의 $C$이고, $g(s) = (K - s)^+$이면 $v$는 같은 곳의 $P$이다. 이것은 모든 $T > 0$에서 성립한다. 따라서 모든 $s, t > 0$에서
   $$
   \begin{aligned}
   &C(s, t) = e^{-rt}\int_{-\infty}^{\infty} \\
   &\quad \Bigl(s\,e^{(r - \sigma^2/2)t + \sigma\sqrt t\,x} - K\Bigr)^+\varphi(x)\,dx
   \end{aligned}
   $$
   이다.
:::

:::english
$\sigma$ is a positive real number and $r$ is a real number; the Black–Scholes equation is as in the entry on the Black–Scholes equation and the heat equation, and solutions are as in the entry on partial differential equations and classical solutions. $\mathbb{R}^2$ carries the Euclidean metric. $\varphi$ is the standard normal density function, and $\int_{-\infty}^{\infty}$ is the integral improper at both ends. Let $T > 0$ and write
$$
\begin{aligned}
Q_T &= \{(s, t) : s > 0,\ 0 < t < T\}, \\
\overline{Q}_T &= \{(s, t) : s > 0,\ 0 \le t \le T\}.
\end{aligned}
$$
Let a continuous function $g : (0, \infty) \to \mathbb{R}$ and nonnegative real numbers $A$, $a$ satisfy
$$
|g(s)| \le A\exp\bigl(a(\ln s)^2\bigr) \quad (s > 0)
$$
and $2a\sigma^2T < 1$.

The following hold.

1. (**Existence**) Put $v(s, 0) = g(s)$, and for $0 < t \le T$ put
   $$
   \begin{aligned}
   &v(s, t) = e^{-rt}\int_{-\infty}^{\infty} \\
   &\quad g\Bigl(s\,e^{(r - \sigma^2/2)t + \sigma\sqrt t\,x}\Bigr)\varphi(x)\,dx.
   \end{aligned}
   $$
   This improper integral converges absolutely, $v : \overline{Q}_T \to \mathbb{R}$ is continuous, and $v$ is a solution of the Black–Scholes equation on $Q_T$. Moreover there are nonnegative real numbers $B$, $b$ with $|v(s, t)| \le B\exp\bigl(b(\ln s)^2\bigr)$ at all points of $\overline{Q}_T$.
2. (**Uniqueness**) Let $\tilde v : \overline{Q}_T \to \mathbb{R}$ be continuous, a solution of the Black–Scholes equation on $Q_T$, and such that $\tilde v(s, 0) = g(s)$ for all $s > 0$. If there are nonnegative real numbers $B$, $b$ with $|\tilde v(s, t)| \le B\exp\bigl(b(\ln s)^2\bigr)$ at all points of $\overline{Q}_T$, then $\tilde v$ equals the $v$ of (1).
3. (Order of payoffs) If $g(s) \ge 0$ for all $s > 0$, then $v \ge 0$ on $\overline{Q}_T$.
4. (**Calls and puts**) Let $K > 0$. If $g(s) = (s - K)^+$, then $v$ is the function $C$ extended to $t = 0$ in (2) of the entry on the Black–Scholes equation and the heat equation, and if $g(s) = (K - s)^+$, then $v$ is the function $P$ there. This holds for all $T > 0$. Hence for all $s, t > 0$,
   $$
   \begin{aligned}
   &C(s, t) = e^{-rt}\int_{-\infty}^{\infty} \\
   &\quad \Bigl(s\,e^{(r - \sigma^2/2)t + \sigma\sqrt t\,x} - K\Bigr)^+\varphi(x)\,dx.
   \end{aligned}
   $$
:::

## 직관

방정식만으로는 해가 하나로 정해지지 않습니다. $s$도 해이고 $e^{-rt}$도 해입니다. 만기의 보수 $g$를 정하면 비로소 어느 해인지 물을 수 있습니다. 변수를 바꾸면 이것은 처음 온도를 주고 나중 온도를 묻는 문제이고, 답은 처음 온도를 정규분포 모양의 무게로 평균한 것입니다.

(1)의 적분은 그 평균을 원래의 변수로 적은 것입니다. $s\,e^{(r - \sigma^2/2)t + \sigma\sqrt t\,x}$를 만기의 가격, $\varphi(x)$를 $x$의 무게로 보면 보수를 평균하고 $e^{-rt}$로 할인한 꼴입니다. 이산 확률공간에서는 이런 무게를 갖는 확률변수가 없으므로, 여기서는 기댓값이라 부르지 않고 적분으로만 씁니다.

커지는 빠르기의 조건은 형식적인 단서가 아닙니다. 실수 전체에서 열방정식을 풀 때 아주 빨리 커지는 해까지 허락하면 하나뿐이라는 것을 이 증명으로 얻을 수 없습니다. 콜의 보수는 $s$보다 빨리 커지지 않으므로 어느 $T$에서나 조건을 만족합니다.

## 증명

:::idea
$\psi$로 옮겨 열방정식의 초깃값 문제로 만들고, 거기서 이미 증명한 존재와 유일성을 되가져옵니다. 할 일은 커지는 빠르기의 조건이 옮겨지는지 확인하는 것입니다.
:::

:::hint
$|y| \le |\ln s| + \gamma$이면 $y^2 \le 2(\ln s)^2 + 2\gamma^2$입니다.
:::

:::proof
[[black-scholes-equation|블랙–숄스 방정식과 열방정식]]의 (3)의 $\psi$를 쓴다. $\kappa = r - \frac{\sigma^2}{2}$, $T' = \frac{\sigma^2T}{2}$로 두면 $\psi(s, t) = (\ln s + \kappa t, \frac{\sigma^2t}{2})$이고, $\psi$는 $\overline{Q}_T$를 $E = \mathbb{R} \times [0, T']$로, $Q_T$를 $G = \mathbb{R} \times (0, T')$로 옮기는 위상동형사상을 준다. $\gamma = |\kappa|T$로 두자.

**대응.** 함수 $v : \overline{Q}_T \to \mathbb{R}$와 $w : E \to \mathbb{R}$가 $v(s, t) = e^{-rt}w(\psi(s, t))$로 대응한다고 하자. 다음이 성립한다.
- $v$가 연속인 것은 정확히 $w$가 연속일 때이고, $v$가 $Q_T$에서 블랙–숄스 방정식의 해인 것은 정확히 $w$가 $G$에서 열방정식의 해일 때이다.
- $v(s, 0) = g(s)$가 모든 $s > 0$에서 성립하는 것은 정확히 $w(x, 0) = g(e^x)$가 모든 실수 $x$에서 성립할 때이다.
- $0$ 이상인 어떤 $B$, $b$로 $|v(s, t)| \le B\exp(b(\ln s)^2)$인 것은 정확히 $0$ 이상인 어떤 $B'$, $b'$으로 $|w(x, \tau)| \le B'\exp(b'x^2)$일 때이다.

셋째만 보이면 된다. $(x, \tau) = \psi(s, t)$이면 $|x - \ln s| \le \gamma$이므로 $x^2 \le 2(\ln s)^2 + 2\gamma^2$이고 $(\ln s)^2 \le 2x^2 + 2\gamma^2$이다. 또 $e^{-rt}$와 $e^{rt}$는 모두 $e^{|r|T}$ 이하이다. 그래서 한쪽의 부등식에서 $B' = Be^{|r|T + 2b\gamma^2}$, $b' = 2b$로 다른 쪽을 얻고, 거꾸로도 같다.

**1의 증명.** $f(x) = g(e^x)$는 연속이고 $|f(x)| \le A\exp(ax^2)$이며 $4aT' = 2a\sigma^2T < 1$이다. $w$를 $f$의 열핵 적분을 $E$로 제한한 것이라 하자. [[initial-value-problem-for-the-heat-equation|실수 전체 위의 열방정식의 초깃값 문제]]의 (1)과 (2)에 의해 $w$는 $E$에서 연속이고 $G$에서 열방정식의 해이며, 그 (3)에 의해 커지는 빠르기의 부등식을 만족한다. 대응하는 $v$는 연속이고 해이며 $v(s, 0) = g(s)$이고 원하는 부등식을 만족한다.

$0 < t \le T$에서 $v$의 식을 구하자. $\tau = \frac{\sigma^2t}{2}$이면 $4\pi\tau = 2\pi\sigma^2t$이고 $4\tau = 2\sigma^2t$이므로, [[heat-kernel|열핵]]의 식에서
$$
\begin{aligned}
\mathsf{K}_{4\pi\tau}(y) &= \frac{1}{\sqrt{2\pi\sigma^2t}}\exp\Bigl(-\frac{y^2}{2\sigma^2t}\Bigr) \\
&= \frac{1}{\sigma\sqrt t}\,\varphi\Bigl(\frac{y}{\sigma\sqrt t}\Bigr)
\end{aligned}
$$
이다. $x_0 = \ln s + \kappa t$로 두면
$$
w(x_0, \tau) = \int_{-\infty}^{\infty} \frac{1}{\sigma\sqrt t}\,\varphi\Bigl(\frac{x_0 - y}{\sigma\sqrt t}\Bigr)f(y)\,dy
$$
이고 이 적분은 절대수렴한다. $y = \sigma\sqrt t\,x + x_0$으로 치환하면([[change-of-variables-in-improper-integrals|이상적분의 치환]]의 (7)) $\varphi(-x) = \varphi(x)$이므로
$$
w(x_0, \tau) = \int_{-\infty}^{\infty} f(x_0 + \sigma\sqrt t\,x)\,\varphi(x)\,dx
$$
이고 오른쪽도 절대수렴한다. $f(x_0 + \sigma\sqrt t\,x) = g\bigl(s\,e^{\kappa t + \sigma\sqrt t\,x}\bigr)$이므로 $e^{-rt}$를 곱하면 진술의 식이다.

**2의 증명.** $\tilde v$에 대응하는 함수를 $\tilde w : E \to \mathbb{R}$라 하자. 대응에 의해 $\tilde w$는 $E$에서 연속이고 $G$에서 열방정식의 해이며 $\tilde w(x, 0) = f(x)$이고, $0$ 이상인 어떤 $B'$, $b'$으로 $|\tilde w(x, \tau)| \le B'\exp(b'x^2)$이다. $4aT' < 1$이므로 [[tychonoff-uniqueness-theorem|티호노프의 유일성 정리]]의 (3)의 (i)에 의해 $\tilde w$는 $E$에서 $f$의 열핵 적분 $w$와 같다. 그 정리에서 $b'$은 $a$보다 커도 된다. 따라서 $\tilde v = v$이다.

**3의 증명.** $f \ge 0$이므로 [[initial-value-problem-for-the-heat-equation|실수 전체 위의 열방정식의 초깃값 문제]]의 (4)에 의해 $w \ge 0$이고 $v \ge 0$이다.

**4의 증명.** $T > 0$을 아무렇게나 잡고 $a = \frac{1}{4\sigma^2T}$로 두면 $2a\sigma^2T = \frac12 < 1$이다. 모든 실수 $x$에서 $ax^2 - x + \frac{1}{4a} = a\bigl(x - \frac{1}{2a}\bigr)^2 \ge 0$이므로
$$
s = e^{\ln s} \le e^{1/(4a)}\exp\bigl(a(\ln s)^2\bigr)
$$
이다. 따라서 $0 \le (s - K)^+ \le s$와 $0 \le (K - s)^+ \le K$는 이 $a$로 가정을 만족한다.

[[black-scholes-equation|블랙–숄스 방정식과 열방정식]]의 (1)과 (2)에 의해 넓힌 $C$와 $P$는 $\overline{Q}_T$에서 연속이고 $Q_T$에서 해이며 $t = 0$에서 각각 $(s - K)^+$, $(K - s)^+$이다. [[implied-volatility|내재변동성]]의 (1)에 의해 $t > 0$에서 $0 < C(s, t) < s$이고 $0 < P(s, t) < Ke^{-rt} \le Ke^{|r|T}$이며, $t = 0$에서는 $0 \le C \le s$, $0 \le P \le K$이므로 둘 다 (2)의 부등식을 만족한다. (2)에 의해 $v$와 같다. 마지막 식은 $t > 0$마다 $T = t$로 두고 (1)의 식을 적은 것이다.
:::

## 예시와 반례

:::example[가격의 거듭제곱을 받는 계약]
$g(s) = s^n$($n$은 자연수)이면 $s^n = e^{n\ln s}$이므로 모든 $T$에서 가정을 만족하는 $A$, $a$를 고를 수 있습니다. 미분해 보면
$$
v(s, t) = s^n\exp\Bigl((n - 1)\Bigl(r + \frac{n\sigma^2}{2}\Bigr)t\Bigr)
$$
가 해이고 $v(s, 0) = s^n$이며 (2)의 부등식을 만족합니다. 따라서 (1)의 적분은 이 값입니다. $n = 1$이면 $v = s$입니다.
:::

:::example[로그를 받는 계약]
$g(s) = \ln s$이면 $v(s, t) = e^{-rt}\bigl(\ln s + (r - \frac{\sigma^2}{2})t\bigr)$입니다. [[black-scholes-equation|블랙–숄스 방정식과 열방정식]]의 (3)으로 옮기면 $w(x, \tau) = x$이고, 이것은 열방정식의 해입니다. $s < 1$이면 보수가 음수이지만 정리에는 상관없습니다.
:::

:::counterexample[너무 빨리 커지는 보수]
$a > 0$이고 $g(s) = \exp(a(\ln s)^2)$이면 (1)의 적분은 $2a\sigma^2t \ge 1$일 때 수렴하지 않습니다. $\ln s + (r - \frac{\sigma^2}{2})t = x_0$로 두면 피적분함수는 $\frac{1}{\sqrt{2\pi}}\exp\bigl(a(x_0 + \sigma\sqrt t\,x)^2 - \frac{x^2}{2}\bigr)$이고 $x^2$의 계수가 $a\sigma^2t - \frac12 \ge 0$이기 때문입니다. 그래서 $2a\sigma^2T < 1$이라는 조건이 필요합니다.
:::

## 확인 질문

:::check[보수가 콜의 것과 풋의 것의 차이면 해는 무엇인가?]
$(s - K)^+ - (K - s)^+ = s - K$입니다. 해는 $s - Ke^{-rt}$입니다. 이 함수는 블랙–숄스 방정식의 해이고 $t = 0$에서 $s - K$이며 (2)의 부등식을 만족하므로 하나뿐인 해입니다. $C - P = s - Ke^{-rt}$와 맞습니다.
:::

:::check[두 보수 가운데 하나가 어디서나 다른 것 이상이면 해의 대소는 어떤가?]
같은 순서입니다. 두 보수의 차에 (3)을 쓰면 됩니다. (1)의 적분은 보수에 대하여 선형이므로 차의 해는 해의 차입니다.
:::
