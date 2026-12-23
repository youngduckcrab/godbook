---
title: 열 흐름의 성질
title_en: Properties of Heat Flow
aliases: [열 흐름의 반군 성질, 열방정식의 무한한 전파 속도, 열의 보존, semigroup property of the heat equation, infinite speed of propagation, conservation of heat]
kind: theorem
field: partial-differential-equations
msc: ["35K05", "35B40", "47D06"]
level: undergrad
summary: "실수 전체에서 연속인 초깃값의 열핵 적분에 대하여, 시간 s 만큼 흐르게 한 뒤 다시 t 만큼 흐르게 한 것이 s + t 만큼 흐르게 한 것과 같다는 것, 0 이상이고 영함수가 아닌 초깃값의 온도가 양의 시각에는 모든 점에서 양수라는 것, 알맞게 감소하는 초깃값의 적분이 보존된다는 것, 유계인 초깃값의 기울기가 1/√t 의 상수배 이하라는 것을 보인다."
requires: [euclidean-metric-on-rn, heat-kernel, initial-value-problem-for-the-heat-equation, improper-integral-of-complex-valued-function, function-of-moderate-decrease, linear-change-of-variables-in-pde, tychonoff-uniqueness-theorem, convolution-on-the-line, calculus-of-complex-valued-improper-integrals]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, One Dimensional Heat (Diffusion) Equation 소절의 끝 (heat.tex:230–238); Higher Dimensional Heat Equation 소절의 비고 1 (heat.tex:508–511); Addendum 절 (heat.tex:1793–1800)"
    checked: original
    note: "230–238행은 처음에 원점 가까이에 뜨거운 곳이 있으면 열이 고르게 퍼져 나간다고 적고, 비고 1 은 핵과의 합성곱이 초깃값을 매끄럽게 만든다고 적는다. 둘 다 설명이다. Addendum 은 열방정식이 t 를 −t 로 바꾸는 것에 불변이 아니라며 'We cannot go back in time.' 이라고 적는다. 이 항목의 (2)와 (4)는 이런 설명을 부등식으로 적은 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고 점을 $(x, t)$로 쓴다. $\mathsf{K}_{4\pi t}$는 [[heat-kernel|열핵]]의 것이고, 열핵 적분은 [[initial-value-problem-for-the-heat-equation|실수 전체 위의 열방정식의 초깃값 문제]]의 것이다. 이상적분 $\int_{-\infty}^{\infty}$는 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]], 알맞게 감소한다는 것은 [[function-of-moderate-decrease|알맞게 감소하는 함수]]의 것이다.

$f : \mathbb{R} \to \mathbb{R}$가 연속이고, $0$ 이상인 실수 $A$, $a$가 모든 실수 $y$에서 $|f(y)| \le A\exp(ay^2)$을 만족한다고 하자. $u$를 $f$의 열핵 적분이라 한다. $u$는 $t \ge 0$이고 $4at < 1$인 모든 $(x, t)$에서 정해지고, $a = 0$이면 $\mathbb{R} \times [0, \infty)$에서 정해진다. 다음이 성립한다.

1. (**반군 성질**) $s \ge 0$이고 $4as < 1$이라 하자. 모든 $x$에서 $f_s(x) = u(x, s)$로 두고 $a_s = \frac{a}{1 - 4as}$, $A_s = \frac{A}{\sqrt{1 - 4as}}$라 하면, $f_s$는 연속이고 $|f_s(y)| \le A_s\exp(a_sy^2)$이다. $t \ge 0$일 때 $4a_st < 1$인 것은 정확히 $4a(s + t) < 1$일 때이고, 그런 모든 $t$와 모든 $x$에서 $f_s$의 열핵 적분의 $(x, t)$에서의 값은 $u(x, s + t)$이다.
2. (**양의 시각에는 어디서나 양수이다**) 모든 $y$에서 $f(y) \ge 0$이고 $f$가 영함수가 아니면, $t > 0$이고 $4at < 1$인 모든 $(x, t)$에서 $u(x, t) > 0$이다. $g : \mathbb{R} \to \mathbb{R}$도 연속이고 같은 꼴의 어림 $|g(y)| \le B\exp(ay^2)$을 만족하며 $f \le g$이고 $f \ne g$이면, 그런 모든 $(x, t)$에서 $u(x, t)$는 $g$의 열핵 적분의 값보다 작다.
3. (**적분의 보존**) $f$가 알맞게 감소한다고 하자. 모든 $t > 0$에서 $x$에서의 값이 $u(x, t)$인 함수도 알맞게 감소하고
   $$
   \int_{-\infty}^{\infty} u(x, t)\,dx = \int_{-\infty}^{\infty} f(x)\,dx
   $$
   이다. 또
   $$
   \begin{aligned}
   &\int_{-\infty}^{\infty} |u(x, t)|\,dx \\
   &\quad \le \int_{-\infty}^{\infty} |f(x)|\,dx, \\
   &|u(x, t)| \\
   &\quad \le \frac{1}{\sqrt{4\pi t}}\int_{-\infty}^{\infty} |f(y)|\,dy
   \end{aligned}
   $$
   이다.
4. (기울기의 어림) $B \ge 0$이고 모든 $y$에서 $|f(y)| \le B$이면, 모든 $x$와 $t > 0$에서
   $$
   |\partial_1 u(x, t)| \le \frac{B}{\sqrt{\pi t}}
   $$
   이다.
:::

:::english
Write points of $\mathbb{R}^2$ as $(x, t)$. Let $f : \mathbb{R} \to \mathbb{R}$ be continuous, and let $A, a \ge 0$ be reals with $|f(y)| \le A\exp(ay^2)$ for all real $y$. Let $u$ be the heat kernel integral of $f$. It is defined at all $(x, t)$ with $t \ge 0$ and $4at < 1$, and on $\mathbb{R} \times [0, \infty)$ if $a = 0$. The following hold.

1. (Semigroup property) Let $s \ge 0$ and $4as < 1$. Put $f_s(x) = u(x, s)$, $a_s = a/(1 - 4as)$ and $A_s = A/\sqrt{1 - 4as}$. Then $f_s$ is continuous and $|f_s(y)| \le A_s\exp(a_sy^2)$. For $t \ge 0$ we have $4a_st < 1$ exactly when $4a(s + t) < 1$, and for all such $t$ and all $x$ the heat kernel integral of $f_s$ has the value $u(x, s + t)$ at $(x, t)$.
2. (Positive everywhere at positive times) If $f \ge 0$ and $f$ is not the zero function, then $u(x, t) > 0$ whenever $t > 0$ and $4at < 1$. If $g : \mathbb{R} \to \mathbb{R}$ is also continuous with an estimate $|g(y)| \le B\exp(ay^2)$ of the same form, and $f \le g$, $f \ne g$, then at all such $(x, t)$ the value $u(x, t)$ is less than the value of the heat kernel integral of $g$.
3. (Conservation of the integral) Suppose $f$ is of moderate decrease. For every $t > 0$ the function with value $u(x, t)$ at $x$ is of moderate decrease, and $\int_{-\infty}^{\infty}u(x, t)\,dx = \int_{-\infty}^{\infty}f(x)\,dx$. Moreover $\int_{-\infty}^{\infty}|u(x, t)|\,dx \le \int_{-\infty}^{\infty}|f(x)|\,dx$ and $|u(x, t)| \le (4\pi t)^{-1/2}\int_{-\infty}^{\infty}|f(y)|\,dy$.
4. (Gradient estimate) If $B \ge 0$ and $|f(y)| \le B$ for all $y$, then $|\partial_1 u(x, t)| \le B/\sqrt{\pi t}$ for all $x$ and $t > 0$.
:::

## 직관

(1)은 영화를 중간에 멈추었다가 다시 트는 것과 같습니다. 시각 $s$의 온도를 적어 두고, 그것을 새 처음 온도로 삼아 $t$만큼 더 흐르게 하면 처음부터 $s + t$만큼 흐르게 한 것과 같습니다. 온도가 그 뒤의 온도를 정하는 데는 지금의 온도만 있으면 되고, 어떻게 거기까지 왔는지는 필요 없습니다. "그 뒤의 온도가 하나로 정해진다"는 것이 유일성 정리의 몫입니다.

(2)를 보면 이상한 점이 있습니다. 처음에 원점 가까이에만 열이 있었는데, 아무리 짧은 시간이 지나도 백만 킬로미터 떨어진 곳의 온도가 이미 양수입니다. 문헌에서는 이것을 열방정식의 "무한한 전파 속도"라고 부르기도 합니다. 이름일 뿐이고, 정리가 말하는 것은 (2)의 부등식입니다. 그렇게 먼 곳의 온도는 아래 예에서처럼 잴 수 없을 만큼 작습니다.

(3)에서 막대에 든 열 전체의 양은 적분입니다. 끝이 없으므로 빠져나갈 데가 없고, 따라서 양이 그대로입니다. 전체 양은 그대로인데 열이 퍼지므로 가장 높은 온도는 $\frac{1}{\sqrt{t}}$의 상수배 이하로 내려갑니다. (4)는 온도 그래프의 가파른 곳이 시간이 지나면 무디어진다는 것을 수로 적은 것입니다.

## 증명

:::idea
(1)의 양쪽은 모두 $f_s$를 초깃값으로 하는 해이고, 자람의 어림도 있습니다. 티호노프의 유일성 정리가 둘이 같다고 말합니다. (2)–(4)는 열핵이 양수이고 적분이 $1$이라는 것, 그리고 합성곱의 적분이 적분의 곱이라는 것에서 나옵니다.
:::

:::hint
(2)에서 $f(y_0) > 0$이면 $y_0$ 둘레의 짧은 닫힌구간에서 $\mathsf{K}_{4\pi t}(x - y)f(y)$가 어떤 양수 이상입니다. 적분을 그 구간만으로 아래에서 어림하세요.
:::

:::proof
**1의 증명.** $u$가 연속이므로 $f_s$도 연속이고, 크기의 어림은 [[initial-value-problem-for-the-heat-equation|실수 전체 위의 열방정식의 초깃값 문제]]의 (3)이다. $1 - 4as > 0$이므로 $4a_st < 1$은 $4at < 1 - 4as$와 같은 말이고, 이것은 $4a(s + t) < 1$이다.

$t \ge 0$이고 $4a(s + t) < 1$이라 하자. $t = 0$이면 양쪽이 모두 $f_s(x)$이다. $t > 0$이라 하고, $0 \le \tau \le t$에서 $w(x, \tau) = u(x, s + \tau)$로 두자. 인용한 항목의 (1)과 (2)에 의해 $w$는 $\mathbb{R} \times [0, t]$에서 연속이고, $0 < \tau < t$에서 열방정식의 해이다([[linear-change-of-variables-in-pde|편미분방정식의 일차 변수 바꾸기]]의 (3)의 (ii)와 (iii)). $w(x, 0) = f_s(x)$이다. $4a(s + t) < 1$이므로 (3)의 마지막 주장을 $T = s + t$로 쓰면, $q = 1 - 4a(s + t)$일 때
$$
|w(x, \tau)| \le \frac{A}{\sqrt{q}}\exp\Bigl(\frac{a}{q}x^2\Bigr)
$$
이다. $4a_st < 1$이므로 [[tychonoff-uniqueness-theorem|티호노프의 유일성 정리]]의 (3)의 (i)을 $f_s$와 $t$에 쓸 수 있고, $w$는 $\mathbb{R} \times [0, t]$에서 $f_s$의 열핵 적분이다. $\tau = t$로 두면 결론이다.

**2의 증명.** $f(y_0) > 0$인 $y_0$이 있다. $x$와 $t$를 고정하자. $y$에서의 값이 $\mathsf{K}_{4\pi t}(x - y)f(y)$인 함수는 연속이고 $y_0$에서 양수이다. 그 값을 $2\kappa$라 하면, $c < d$인 실수 $c$, $d$가 있어 $[c, d]$의 모든 $y$에서 함숫값이 $\kappa$ 이상이다. 함숫값은 어디서나 $0$ 이상이므로, [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (6)의 (ii)에 의해
$$
\begin{aligned}
u(x, t) &\ge \int_c^d \mathsf{K}_{4\pi t}(x - y)f(y)\,dy \\
&\ge \kappa(d - c) > 0
\end{aligned}
$$
이다. 둘째 문장은 이것을 $g - f$에 쓴 것이다. $|g - f| \le (A + B)\exp(ay^2)$이고, $g - f$의 열핵 적분은 두 열핵 적분의 차이다(실수 전체 위의 열방정식의 초깃값 문제의 (6)의 (i)).

**3의 증명.** $t > 0$이라 하자. 실수 전체 위의 열방정식의 초깃값 문제의 (5)에 의해 $x$에서의 값이 $u(x, t)$인 함수는 $f * \mathsf{K}_{4\pi t}$이다. [[convolution-on-the-line|ℝ 위의 합성곱]]의 (1)에 의해 알맞게 감소하고, 그 항목의 (3)에 의해 적분은 $\int_{-\infty}^{\infty} f$와 $\int_{-\infty}^{\infty} \mathsf{K}_{4\pi t} = 1$의 곱이다.

$|f|$도 알맞게 감소하므로([[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (2)의 (i)) $|f|$의 열핵 적분 $v$에도 방금 보인 것을 쓸 수 있다. $|u(x, t)| \le v(x, t)$이므로
$$
\begin{aligned}
\int_{-\infty}^{\infty} |u(x, t)|\,dx &\le \int_{-\infty}^{\infty} v(x, t)\,dx \\
&= \int_{-\infty}^{\infty} |f(x)|\,dx
\end{aligned}
$$
이다. 모든 $z$에서 $\mathsf{K}_{4\pi t}(z) \le \frac{1}{\sqrt{4\pi t}}$이므로 마지막 부등식도 나온다.

**4의 증명.** $a = 0$으로 두고 실수 전체 위의 열방정식의 초깃값 문제의 (1)을 $\partial_1$에 쓴다. [[heat-kernel|열핵]]의 (1)의 식에 의해
$$
\begin{aligned}
&|\partial_1 u(x, t)| \\
&\quad \le B\int_{-\infty}^{\infty} \frac{|x - y|}{2t}\,\mathsf{K}_{4\pi t}(x - y)\,dy
\end{aligned}
$$
이다. 오른쪽의 이상적분에서 $z = x - y$로 치환하면([[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (2)) 값은
$$
\begin{aligned}
&\frac{1}{t\sqrt{4\pi t}}\int_0^\infty z\exp\Bigl(-\frac{z^2}{4t}\Bigr)\,dz \\
&\quad = \frac{2t}{t\sqrt{4\pi t}} = \frac{1}{\sqrt{\pi t}}
\end{aligned}
$$
이다. $z\exp(-\frac{z^2}{4t})$가 $-2t\exp(-\frac{z^2}{4t})$의 도함수이고 이 함수가 $z \to \infty$에서 $0$으로 간다는 것을 썼다.
:::

## 예시와 반례

:::example[아주 먼 곳의 온도]
$f(x) = \max\{0, 1 - |x|\}$라 합시다. $|x| \ge 1$이면 $f(x) = 0$이고 $\int_{-\infty}^{\infty} f = 1$입니다. 시각 $t = \frac{1}{100}$에 $x = 10$에서의 온도는 (2)에 의해 양수입니다. $|y| \le 1$이면 $10 - y \ge 9$이므로 $\frac{(10 - y)^2}{4t} \ge \frac{81}{0.04} = 2025$이고
$$
\begin{aligned}
0 &< u\Bigl(10, \tfrac{1}{100}\Bigr) \\
&\le \frac{1}{\sqrt{0.04\pi}}\exp(-2025) \\
&< 2.83\exp(-2025)
\end{aligned}
$$
입니다. 소수점 아래에 $0$이 팔백 개 넘게 이어지는 수입니다. $0$은 아니지만 어떤 온도계로도 잴 수 없습니다.
:::

:::example[열핵을 초깃값으로 하는 열 흐름]
$s > 0$이고 $f = \mathsf{K}_{4\pi s}$이면 $u(x, t) = \mathsf{K}_{4\pi(s + t)}(x)$입니다. 열핵의 반군 성질입니다. 적분은 모든 시각에 $1$이고, 가장 높은 온도 $\frac{1}{\sqrt{4\pi(s + t)}}$은 $\frac{1}{\sqrt{4\pi t}}$보다 작습니다. $s$가 $0$에 가까우면 둘의 비가 $1$에 가까우므로, (3)의 마지막 부등식의 상수 $\frac{1}{\sqrt{4\pi t}}$은 더 줄일 수 없습니다.
:::

:::counterexample[양 끝을 0 으로 둔 막대의 열]
$[0, \pi]$에서 $u(x, t) = \exp(-t)\sin x$는 열방정식의 해이고 양 끝에서 $0$입니다. 이 막대에 든 열 $\int_0^\pi u(x, t)\,dx = 2\exp(-t)$는 줄어듭니다. 양 끝을 온도 $0$으로 두면 그 끝으로 열이 빠져나가기 때문입니다. (3)의 보존은 끝이 없는 막대에서 열핵 적분에 대해 말한 것입니다.
:::

:::counterexample[부호가 바뀌는 초깃값]
$f(x) = x$이면 $u(x, t) = x$입니다. $x$가 열방정식의 해이고 $|x| \le \frac{1}{4a} + ax^2$이므로 유일성 정리를 쓸 수 있습니다. 모든 시각에 $u(0, t) = 0$이고 음수인 곳도 그대로 있습니다. (2)에서 $f \ge 0$이라는 가정을 빼면 $f \ne 0$만으로는 양수라는 결론을 얻을 수 없습니다.
:::

## 확인 질문

:::check[시각 t 의 온도의 그래프가 매끄럽다는 것에서 처음 온도의 그래프도 매끄러웠다고 말할 수 있는가?]
말할 수 없습니다. $f$가 뾰족해도 $t > 0$에서 $u$는 몇 번이든 연속미분가능합니다. $f(x) = \max\{0, 1 - |x|\}$가 그런 예입니다. 거꾸로 $t > 0$의 온도로 받아들일 수 있는 함수는 매우 제한됩니다. 뾰족한 그래프는 양의 시각의 $u(\cdot, t)$가 될 수 없습니다.
:::

:::check[(4)에서 t 가 0 에 가까워질 때 상한이 끝없이 커지는 것은 어쩔 수 없는가?]
그렇습니다. 처음 온도 $f$가 유계라는 것만으로는 그래프가 얼마나 가파른지 알 수 없기 때문입니다. $n$이 자연수일 때 $f(x) = \sin(nx)$이면 유일성 정리에 의해 $u(x, t) = \exp(-n^2t)\sin(nx)$이고 $\partial_1 u(0, t) = n\exp(-n^2t)$입니다. $t = \frac{1}{n^2}$에서 이 값은 $\frac{n}{e} = \frac{1}{e\sqrt{t}}$입니다. 모든 $n$에서 $B = 1$이므로, 상한은 적어도 $\frac{1}{\sqrt{t}}$의 상수배만큼은 커야 합니다.
:::
