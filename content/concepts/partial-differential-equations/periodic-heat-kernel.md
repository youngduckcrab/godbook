---
title: 주기적 열핵
title_en: The Periodic Heat Kernel
aliases: [원 위의 열핵, 열핵의 주기화, periodic heat kernel, heat kernel on the circle]
kind: theorem
field: partial-differential-equations
msc: ["35K05", "35K08", "42A16"]
level: undergrad
summary: "열핵을 2π 씩 옮겨 모두 더한 함수가 코사인 급수 1/(2π) + (1/π)Σe^(−n²t)cos nx와 같다는 것을 푸아송 합 공식으로 보인다. 이 함수는 원 위의 열방정식의 핵이다. 연속인 주기함수를 초깃값으로 하면, 실수 전체에서 열핵으로 만든 해와 원 위에서 푸리에 급수로 만든 해가 같다."
requires: [euclidean-metric-on-rn, heat-kernel, initial-value-problem-for-the-heat-equation, periodic-function, symmetric-finite-sum, periodization, sum-of-a-series, partial-differential-equation, k-times-continuously-differentiable, heat-equation-on-the-circle, poisson-summation-examples, sine-series-solution-of-the-heat-equation, geometric-series, weierstrass-m-test, termwise-continuity-and-integration, trigonometric-addition-formulas]
proof: full
sources:
  - ref: laugesen-harmonic-analysis
    loc: "2장 Fourier series: summability in norm 의 Example 2.5 와 식 (2.10), (2.11) (p.18), 그 뒤의 설명 (p.20), Connection to PDEs, 2 (p.23); 23장 Poisson summation 의 Example 23.7 과 식 (23.4) (pp.139–140)"
    checked: original
    note: "Example 2.5 는 원 위의 가우스 핵을 G_s(t) = Σe^{−j²s}e^{ijt} 와 가우스 함수를 2π 씩 옮긴 합의 두 꼴로 적는다. 합성곱에 1/(2π)를 붙이는 약속을 쓰므로 G_s 는 이 항목의 주기적 열핵의 2π 배이다. p.20 은 G_s ≥ 0 을 둘째 꼴에서 읽고, 원점에서 떨어진 곳에서 G_s 가 s → 0 일 때 0 으로 간다는 것도 둘째 꼴로 어림한다. (2)의 (i)의 양수라는 것과 확인 질문 '(2)의 h_t > 0 을 코사인 급수만 보고 알 수 있는가?'의 답이 같은 이야기이다. 두 꼴이 같다는 것은 Example 23.7 이 푸아송 합 공식으로 보인다. p.23 은 원 위의 f 와 G_s 의 합성곱이 열방정식을 푼다고 적는다. (3)의 적분의 식이 그것이고, 이 항목은 그것이 실수 전체에서 만든 해와 같다는 것을 함께 적는다. pp.139–140 은 식 (23.4)에서 세타 함수의 함수 방정식을 얻는다. (1)에서 x = 0 으로 두면 그 식이다."
  - ref: lebl-diffyqs
    loc: "4.6절 PDEs, separation of variables, and the heat equation 의 Exercise 4.6.10 (p.242)"
    checked: original
    note: "둥글게 만 철사의 온도를 푸는 문제로, 주기 경계 조건의 급수 해를 구하게 한다. (3)이 다루는 해가 이런 철사의 온도이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고 점을 $(x, t)$로 쓴다. $\mathsf{K}_{4\pi t}$는 [[heat-kernel|열핵]], 열핵 적분은 [[initial-value-problem-for-the-heat-equation|실수 전체 위의 열방정식의 초깃값 문제]], $2\pi$-주기는 [[periodic-function|주기함수]]의 것이다. 양쪽 유한 합 $\sum_{n=-N}^{N}$은 [[symmetric-finite-sum|양쪽 유한 합]], 그 극한은 [[periodization|함수의 주기화]], 급수의 합 $\sum_{n=1}^{\infty}$는 [[sum-of-a-series|급수의 합의 기호]]의 것이다. 열방정식 $\partial_2 u = \partial_1\partial_1 u$의 해는 [[partial-differential-equation|편미분방정식과 고전적 해]], $m$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 것이다.

**주기적 열핵.** 실수 $x$와 $t > 0$에 대하여
$$
h_t(x) = \lim_{N \to \infty} \sum_{n=-N}^{N} \mathsf{K}_{4\pi t}(x + 2\pi n)
$$
로 정한 함수 $h_t : \mathbb{R} \to \mathbb{R}$를 **주기적 열핵**(periodic heat kernel)이라 한다. 아래 (1)에 의해 극한이 있다.

다음이 성립한다. $x$는 실수이고 $t > 0$이다.

1. (**두 가지 꼴**) 위의 극한은 있고
   $$
   \begin{aligned}
   &h_t(x) = \frac{1}{2\pi} \\
   &\quad + \frac{1}{\pi}\sum_{n=1}^{\infty} \exp(-n^2t)\cos(nx)
   \end{aligned}
   $$
   이다. 오른쪽의 급수는 절대수렴한다.
2. (핵의 성질)
   - (i) $h_t(x) \ge \mathsf{K}_{4\pi t}(x) > 0$, $h_t(-x) = h_t(x)$, $h_t(x + 2\pi) = h_t(x)$이고 $\int_{-\pi}^{\pi} h_t(x)\,dx = 1$이다.
   - (ii) $(x, t)$에서의 값이 $h_t(x)$인 함수 $\mathbb{R} \times (0, \infty) \to \mathbb{R}$는 $0$ 이상인 모든 정수 $m$에서 $m$번 연속미분가능하고 열방정식의 해이다.
3. (**실수 전체의 해와 원 위의 해가 같다**) $f : \mathbb{R} \to \mathbb{R}$가 연속인 $2\pi$-주기함수라 하자. $f$는 유계이므로 그 열핵 적분 $u$가 $\mathbb{R} \times [0, \infty)$에서 정해진다. $u$는 $f$를 초깃값으로 하는 [[heat-equation-on-the-circle|원 위의 열방정식]]의 해이고, 모든 $x$와 $t > 0$에서
   $$
   \begin{aligned}
   &u(x, t) \\
   &\ = \int_{-\infty}^{\infty} \mathsf{K}_{4\pi t}(x - y)f(y)\,dy \\
   &\ = \int_{-\pi}^{\pi} h_t(x - y)f(y)\,dy
   \end{aligned}
   $$
   이다.
4. ($t$가 클 때와 작을 때)
   $$
   \Bigl|h_t(x) - \frac{1}{2\pi}\Bigr| \le \frac{\exp(-t)}{\pi(1 - \exp(-t))}
   $$
   이다. $|x| \le \pi$이고 $q = \exp\bigl(-\frac{\pi^2}{4t}\bigr)$이면
   $$
   \begin{aligned}
   0 &< h_t(x) - \mathsf{K}_{4\pi t}(x) \\
   &\le \frac{1}{\sqrt{4\pi t}}\cdot\frac{2q}{1 - q}
   \end{aligned}
   $$
   이다.
:::

:::english
Write points of $\mathbb{R}^2$ as $(x, t)$. For real $x$ and $t > 0$ put $h_t(x) = \lim_{N \to \infty}\sum_{n=-N}^{N}\mathsf{K}_{4\pi t}(x + 2\pi n)$. The limit exists by (1), and the function $h_t : \mathbb{R} \to \mathbb{R}$ is called the periodic heat kernel. Let $x$ be real and $t > 0$.

1. (Two forms) The limit above exists and $h_t(x) = \frac{1}{2\pi} + \frac{1}{\pi}\sum_{n=1}^{\infty}\exp(-n^2t)\cos(nx)$, where the series converges absolutely.
2. (Properties of the kernel)
   - (i) $h_t(x) \ge \mathsf{K}_{4\pi t}(x) > 0$, $h_t(-x) = h_t(x)$, $h_t(x + 2\pi) = h_t(x)$, and $\int_{-\pi}^{\pi}h_t(x)\,dx = 1$.
   - (ii) The function on $\mathbb{R} \times (0, \infty)$ with value $h_t(x)$ at $(x, t)$ is $m$ times continuously differentiable for every integer $m \ge 0$ and solves the heat equation.
3. (The solution on the line and the solution on the circle agree) Let $f : \mathbb{R} \to \mathbb{R}$ be a continuous $2\pi$-periodic function. Since $f$ is bounded, its heat kernel integral $u$ is defined on $\mathbb{R} \times [0, \infty)$. It is the solution of the heat equation on the circle with initial value $f$, and for all $x$ and $t > 0$ we have $u(x, t) = \int_{-\infty}^{\infty}\mathsf{K}_{4\pi t}(x - y)f(y)\,dy = \int_{-\pi}^{\pi}h_t(x - y)f(y)\,dy$.
4. (Large and small $t$) We have $|h_t(x) - \frac{1}{2\pi}| \le \exp(-t)/(\pi(1 - \exp(-t)))$. If $|x| \le \pi$ and $q = \exp(-\pi^2/(4t))$, then $0 < h_t(x) - \mathsf{K}_{4\pi t}(x) \le (4\pi t)^{-1/2}\cdot 2q/(1 - q)$.
:::

## 직관

둘레가 $2\pi$인 둥근 철사의 한 점을 순간 달구었다고 합시다. 철사를 실수 직선에 감긴 것으로 펼쳐 보면, 뜨거운 점은 $2\pi$ 간격으로 끝없이 늘어서 있습니다. 점마다 열이 열핵 모양으로 퍼지고, 철사 위의 한 자리의 온도는 그 모든 점에서 온 열의 합입니다. 왼쪽으로 한 바퀴, 오른쪽으로 두 바퀴 돌아서 온 열까지 다 세는 셈입니다. 이것이 $h_t$를 정하는 합입니다.

한편 앞 단원에서는 같은 철사의 온도를 푸리에 급수로 적었습니다. 진동 $\cos(nx)$는 $\exp(-n^2t)$의 빠르기로 줄어듭니다. 한 점에 몰린 열에는 모든 진동이 같은 크기로 들어 있으므로 합은 (1)의 코사인 급수가 됩니다. 두 길이 같은 답을 준다는 것이 (1)이고, 그 다리가 푸아송 합 공식입니다.

두 꼴은 쓸모가 다릅니다. $t$가 크면 $\exp(-n^2t)$가 빨리 줄어들므로 코사인 급수의 첫 항 몇 개로 충분하고, 온도는 평균 $\frac{1}{2\pi}$에 가깝습니다. $t$가 작으면 열이 아직 한 바퀴를 돌지 못했으므로 $\mathsf{K}_{4\pi t}(x)$ 하나로 거의 충분합니다. (4)가 두 경우의 오차입니다.

## 증명

:::idea
(1)은 가우스 함수의 푸아송 합 공식에서 변수 $t$를 $\frac{\pi}{t}$로, $x$를 $\frac{x}{2\pi}$로 바꾼 것입니다. (3)에서는 먼저 열핵 적분이 원 위의 해의 네 조건을 만족하는지 확인합니다. 원 위의 해는 하나뿐이므로 푸리에 급수로 적은 해와 같고, 그 급수를 적분 하나로 모으면 $h_t$가 나옵니다.
:::

:::hint
(3)의 둘째 등식에서는 $\alpha_n\cos(nx) + \beta_n\sin(nx)$를 $\frac{1}{\pi}\int_{-\pi}^{\pi} f(y)\cos(n(x - y))\,dy$로 모으세요. 합과 적분의 순서는 급수가 $y$에 대하여 고르게 수렴하므로 바꿀 수 있습니다.
:::

:::proof
**1의 증명.** [[poisson-summation-examples|푸아송 합 공식의 예]]의 (1)에서 $t$ 자리에 $\frac{\pi}{t}$, $x$ 자리에 $\frac{x}{2\pi}$를 넣는다.
$$
\begin{aligned}
\pi\cdot\frac{\pi}{t}\Bigl(\frac{x}{2\pi} + n\Bigr)^2 &= \frac{(x + 2\pi n)^2}{4t}, \\
\frac{\pi n^2}{\pi/t} &= n^2t
\end{aligned}
$$
이므로
$$
\begin{aligned}
&\sqrt{\frac{\pi}{t}}\,\lim_{N \to \infty} \sum_{n=-N}^{N} \exp\Bigl(-\frac{(x + 2\pi n)^2}{4t}\Bigr) \\
&\quad = 1 + 2\sum_{n=1}^{\infty} \exp(-n^2t)\cos(nx)
\end{aligned}
$$
이고 급수는 절대수렴한다. 양쪽에 $\frac{1}{2\pi}$을 곱한다. $\frac{1}{2\pi}\sqrt{\frac{\pi}{t}} = \frac{1}{\sqrt{4\pi t}}$이므로 왼쪽은 $h_t(x)$를 정하는 극한이다.

**2의 증명.** (ii) (1)의 식은 [[sine-series-solution-of-the-heat-equation|사인 급수와 코사인 급수로 만든 열방정식의 해]]에서 $\alpha_n = \frac{1}{\pi}$($n \ge 0$), $\beta_n = 0$으로 둔 것이다. 그 항목의 (1)이 결론이다.

(i) 정하는 합의 항이 모두 양수이므로 양쪽 유한 합은 $N$이 커질 때 줄지 않고([[symmetric-finite-sum|양쪽 유한 합]]의 (4)의 (ii)), 그 극한은 $N = 0$일 때의 합 $\mathsf{K}_{4\pi t}(x)$ 이상이다. 짝함수이고 $2\pi$-주기라는 것은 (1)의 식에서 나온다. $n \ge 1$이면 $n^2t \ge nt$이므로 $|\exp(-n^2t)\cos(nx)| \le \exp(-nt)$이고, 오른쪽은 공비가 $\exp(-t) < 1$인 [[geometric-series|등비급수]]의 항이다. [[weierstrass-m-test|바이어슈트라스 M 판정법]]의 (2)에 의해 (1)의 급수는 $x$에 대하여 고르게 수렴하므로 $[-\pi, \pi]$에서 항별로 적분할 수 있다([[termwise-continuity-and-integration|고르게 수렴하는 함수항 급수의 연속과 적분]]의 (3)). $n \ge 1$이면 $\int_{-\pi}^{\pi} \cos(nx)\,dx = 0$이므로 적분은 $\frac{1}{2\pi}\cdot 2\pi = 1$이다.

**3의 증명.** 연속인 주기함수는 유계이므로([[periodic-function|주기함수]]의 (6)) $a = 0$으로 열핵 적분이 정해진다. [[initial-value-problem-for-the-heat-equation|실수 전체 위의 열방정식의 초깃값 문제]]의 (2)에 의해 $u$는 $\mathbb{R} \times [0, \infty)$에서 연속이고, (1)에 의해 $t > 0$에서 해이며, $u(x, 0) = f(x)$이다. 그 항목의 (6)의 (ii)를 $h = 2\pi$로 쓰면 $f(y + 2\pi) = f(y)$이므로 $t > 0$에서 $u(x + 2\pi, t) = u(x, t)$이고, $t = 0$에서는 $f$가 $2\pi$-주기이다. 따라서 $u$는 [[heat-equation-on-the-circle|원 위의 열방정식]]의 네 조건을 모두 만족하고, 그 항목의 (1)에 의해 하나뿐인 해이다.

둘째 등식을 보인다. $x$와 $t > 0$을 고정한다. 원 위의 열방정식의 (2)와 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)에 의해
$$
\begin{aligned}
u(x, t) &= \frac{1}{2\pi}\int_{-\pi}^{\pi} f(y)\,dy \\
&\quad + \sum_{n=1}^{\infty} \int_{-\pi}^{\pi} g_n(y)\,dy, \\
g_n(y) &= \frac{1}{\pi}\exp(-n^2t) \\
&\quad \cdot \cos(n(x - y))f(y)
\end{aligned}
$$
이다. $|f| \le B$인 $B$를 잡으면 모든 $y$에서 $|g_n(y)| \le \frac{B}{\pi}\exp(-nt)$이므로, M 판정법에 의해 $(g_n)$의 급수는 $[-\pi, \pi]$에서 고르게 수렴한다. 따라서 합과 적분의 순서를 바꿀 수 있고(인용한 항별 적분), (1)에 의해
$$
\begin{aligned}
u(x, t) &= \int_{-\pi}^{\pi} \Bigl(\frac{f(y)}{2\pi} + \sum_{n=1}^{\infty} g_n(y)\Bigr)dy \\
&= \int_{-\pi}^{\pi} h_t(x - y)f(y)\,dy
\end{aligned}
$$
이다.

**4의 증명.** 첫 부등식은 사인 급수와 코사인 급수로 만든 열방정식의 해의 (2)에서 $N = 0$, $B = \frac{1}{\pi}$로 두고, 모든 $\beta_n$이 $0$인 경우의 상한을 쓴 것이다.

$|x| \le \pi$이고 $k \ge 1$이라 하자. $|x \pm 2\pi k| \ge (2k - 1)\pi$이고 $(2k - 1)^2 \ge k$이므로
$$
\begin{aligned}
&\mathsf{K}_{4\pi t}(x + 2\pi k) + \mathsf{K}_{4\pi t}(x - 2\pi k) \\
&\quad \le \frac{2}{\sqrt{4\pi t}}\,q^k
\end{aligned}
$$
이다. $k = 1, \dots, N$에서 더하면 모든 자연수 $N$에서 $\sum_{n=-N}^{N} \mathsf{K}_{4\pi t}(x + 2\pi n) - \mathsf{K}_{4\pi t}(x)$는 등비급수의 합 $\frac{1}{\sqrt{4\pi t}}\cdot\frac{2q}{1 - q}$ 이하이다. 극한에서도 그렇다. 또 이 차는 $N$이 커질 때 줄지 않고 $N = 1$일 때 양수이므로 극한은 양수이다.
:::

## 예시와 반례

:::example[t = 1 에서 두 꼴로 계산하기]
$x = 0$, $t = 1$일 때 코사인 급수로는
$$
\begin{aligned}
h_1(0) &\approx \frac{1 + 2(e^{-1} + e^{-4} + e^{-9})}{2\pi} \\
&\approx 0.28212
\end{aligned}
$$
이고, 열핵의 합의 가운데 항은 $\mathsf{K}_{4\pi}(0) \approx 0.28209$입니다. 둘의 차 약 $0.00003$은 거의 모두 $n = \pm 1$인 두 항 $2\mathsf{K}_{4\pi}(2\pi) = \frac{2}{\sqrt{4\pi}}\exp(-\pi^2)$에서 옵니다. 평균값 $\frac{1}{2\pi} \approx 0.15915$와는 아직 많이 다릅니다. $t = 4$이면 $h_4(0) \approx 0.16498$이어서 평균에 꽤 가까워집니다.
:::

:::example[코사인을 초깃값으로 하는 해]
$f(x) = \cos x$이면 원 위의 해는 $\exp(-t)\cos x$입니다. (3)에 의해
$$
\begin{aligned}
&\int_{-\infty}^{\infty} \mathsf{K}_{4\pi t}(x - y)\cos y\,dy \\
&\quad = \int_{-\pi}^{\pi} h_t(x - y)\cos y\,dy \\
&\quad = \exp(-t)\cos x
\end{aligned}
$$
입니다. $x = 0$으로 두면 이상적분 $\int_{-\infty}^{\infty} \frac{1}{\sqrt{4\pi t}}\exp\bigl(-\frac{y^2}{4t}\bigr)\cos y\,dy = \exp(-t)$를 얻습니다.
:::

:::counterexample[주기가 아닌 초깃값에 주기적 열핵을 쓰기]
$f(x) = \max\{0, 1 - |x|\}$는 $2\pi$-주기함수가 아닙니다. 그래도 두 적분은 모두 정해집니다. $\int_{-\infty}^{\infty} \mathsf{K}_{4\pi t}(x - y)f(y)\,dy$는 $\frac{1}{\sqrt{4\pi t}}$ 이하이므로 $t$가 커지면 $0$에 가까워집니다. 그러나 $\int_{-\pi}^{\pi} h_t(x - y)f(y)\,dy$는 (4)의 첫 부등식에 의해 $\frac{1}{2\pi}\int_{-\pi}^{\pi} f = \frac{1}{2\pi}$에 가까워집니다. 끝이 없는 막대에서는 열이 멀리 흩어지지만, 원에서는 갈 데가 없어 고르게 퍼진 채 남습니다.
:::

## 확인 질문

:::check[(2)의 h_t > 0 을 코사인 급수만 보고 알 수 있는가?]
바로 보이지는 않습니다. $\cos(nx)$는 음수가 되기도 하므로 항들이 서로 지웁니다. 예컨대 $x = \pi$에서는 $\frac{1}{2\pi}(1 - 2e^{-t} + 2e^{-4t} - \cdots)$이고, $t$가 작으면 처음 두 항의 합이 음수입니다. 열핵의 합으로 보면 모든 항이 양수이므로 곧바로 알 수 있습니다.
:::

:::check[(3)에서 f 가 상수함수 1 이면 무엇을 얻는가?]
열핵 적분은 $1$이고, 둘째 식은 $\int_{-\pi}^{\pi} h_t(x - y)\,dy = 1$이 됩니다. $h_t$가 $2\pi$-주기이므로 $x = 0$일 때와 같고, (2)의 적분이 $1$이라는 것입니다.
:::
