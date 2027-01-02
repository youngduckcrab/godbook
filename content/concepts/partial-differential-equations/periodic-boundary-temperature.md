---
title: 온도파
title_en: Thermal Waves from a Periodic Boundary Temperature
aliases: [주기적인 끝 온도, 땅속 온도, 지중 온도, 감쇠 깊이, thermal wave, periodic boundary temperature, underground temperature oscillations, penetration depth]
kind: proposition
field: partial-differential-equations
msc: ["35K05", "35B10"]
level: grad
summary: "끝의 온도가 사인 모양으로 오르내리는 긴 막대의 온도를 구한다. 깊이 들어갈수록 흔들림이 지수함수로 줄고 늦어지며, 어떤 깊이에서는 끝과 반대로 움직인다. 처음 온도를 잊는 속도와, 모든 시각에서 유계인 해가 하나뿐인 것을 증명하고 땅속의 계절을 계산한다."
requires: [heat-equation-in-n-variables, heat-equation-on-a-half-line, error-function-and-step-data, heat-kernel, trigonometric-addition-formulas, derivatives-of-cosine-and-sine, boundary-temperature-on-a-half-line, heat-conduction-model]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "5.3.2소절 Underground temperature oscillations (pp.289–291), Exercise 5.3.7, 5.3.8, 5.3.102 (p.292)"
    checked: original
    note: "끝 온도가 A₀cos ωt 인 반직선에서 복소지수함수로 주기적인 해를 구하고, 땅속에서 계절이 반대로 되는 깊이를 k = 0.005 cm²/s 로 계산한다. (1), (3), (5)와 예가 이것이다. 출처는 이 해를 처음 조건과 무관한 주기적인 해라고 부르고(p.289), x → ∞ 에서 유계라는 조건으로 한 항을 버린다(p.291). 반례 '유계가 아닌 주기적인 해'는 그 버린 항과 같은 대상이다. (2)의 어림과 증명은 이 사이트에서 썼다. 쪽수는 version 6.12 의 PDF 로 확인했다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "Problem 3.9 Oscillating surface temperature of the earth (pp.380–381)"
    checked: original
    note: "출처는 표면의 온도가 사인으로 변하는 땅의 문제를 길이 √(2α/ω) 와 시간 1/ω 로 재어 해 e^{−x}sin(x − t) 를 적고, 시각과 깊이의 한계를 크게 할 때 보게 되는 해라고 적는다. 그 길이가 (5)의 감쇠 깊이 d 이다. 출처의 식은 x = 0 에서 sin(−t) 이고, 문제에 적힌 끝의 조건은 sin t 이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
열방정식 $\partial_tu = \partial_1\partial_1u$의 해는 [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]]의 $n = 1$인 경우의 것이고 $\operatorname{erf}$는 [[error-function-and-step-data|오차함수와 계단 자료]]의 것이다. $x = 0$에서의 미분계수는 오른쪽 미분계수이다. $\omega > 0$, $a = \sqrt{\omega/2}$이고 $x \ge 0$과 실수 $t$에서
$$
w(x, t) = e^{-ax}\sin(\omega t - ax)
$$
로 정한다. 이 함수를 **온도파**(thermal wave)라 한다.

1. (**주기적인 해**) $w$는 $[0, \infty) \times \mathbb{R}$에서 연속이고 $x > 0$에서 열방정식의 해이며, $w(0, t) = \sin\omega t$, $|w(x, t)| \le e^{-ax}$이다. $t$에 대하여 주기 $\frac{2\pi}{\omega}$를 갖는다.
2. (**처음을 잊는다**)
   - (i) $z : [0, \infty) \times [0, \infty) \to \mathbb{R}$가 연속이고 유계이며 $x > 0$, $t > 0$에서 열방정식의 해이고 $z(0, t) = 0$이라 하자. 모든 $x \ge 0$에서 $|z(x, 0)| \le M$이면 $t > 0$에서
     $$
     \begin{aligned}
     |z(x, t)| &\le M\operatorname{erf}\Bigl(\frac{x}{2\sqrt{t}}\Bigr) \\
     &\le \frac{Mx}{\sqrt{\pi t}}
     \end{aligned}
     $$
     이다.
   - (ii) 따라서 $u : [0, \infty) \times [0, \infty) \to \mathbb{R}$가 연속이고 유계인 해이며 $u(0, t) = \sin\omega t$, 모든 $x$에서 $|u(x, 0)| \le M$이면
     $$
     \begin{aligned}
     &|u(x, t) - w(x, t)| \\
     &\quad \le \frac{(M + 1)x}{\sqrt{\pi t}}
     \end{aligned}
     $$
     이다.
   - (iii) $[0, \infty) \times \mathbb{R}$에서 연속이고 유계이며 $x > 0$에서 열방정식의 해이고 모든 실수 $t$에서 $u(0, t) = \sin\omega t$인 함수는 $w$뿐이다.
3. (**계절이 뒤집히는 깊이**) $x = \frac{\pi}{a}$이면 $w(x, t) = -e^{-\pi}\sin\omega t$이다. 이 깊이의 온도는 끝이 가장 따뜻할 때 가장 차고, 흔들림의 크기는 끝의 $e^{-\pi}$배이다.
4. (표면의 열류와 여러 진동수)
   - (i) 모든 $t$에서
     $$
     \begin{aligned}
     &-\partial_1w(0, t) \\
     &\quad = \sqrt{\omega}\,\sin\Bigl(\omega t + \frac{\pi}{4}\Bigr)
     \end{aligned}
     $$
     이다. 안으로 드는 열류는 표면의 온도보다 한 주기의 $\frac{1}{8}$만큼 앞선다.
   - (ii) $N$이 자연수이고 $b_0, \dots, b_N$, $c_1, \dots, c_N$이 실수이며 $a_k = \sqrt{k\omega/2}$라 하자. 끝의 온도가 $b_0 + \sum_{k=1}^{N}(b_k\cos k\omega t + c_k\sin k\omega t)$이고 (iii)의 다른 조건을 만족하는 함수는
     $$
     \begin{aligned}
     &b_0 + \sum_{k=1}^{N} e^{-a_kx} \\
     &\quad \cdot \bigl(b_k\cos(k\omega t - a_kx) \\
     &\qquad + c_k\sin(k\omega t - a_kx)\bigr)
     \end{aligned}
     $$
     뿐이다.
5. (확산계수가 $\kappa$인 물질) $\kappa > 0$이고 $d = \sqrt{2\kappa/\omega}$이면 $e^{-x/d}\sin\bigl(\omega t - \frac{x}{d}\bigr)$는 $x > 0$에서 $\partial_tu = \kappa\,\partial_1\partial_1u$의 해이고 끝의 온도는 $\sin\omega t$이다. $d$를 **감쇠 깊이**라 한다.
:::

:::english
Solutions of the heat equation $\partial_tu = \partial_1\partial_1u$ are those of the entry on the heat equation in $n$ space variables with $n = 1$, and $\operatorname{erf}$ is the error function. Derivatives at $x = 0$ are right-hand derivatives. Let $\omega > 0$, $a = \sqrt{\omega/2}$, and for $x \ge 0$ and real $t$ put $w(x, t) = e^{-ax}\sin(\omega t - ax)$. This function is called a **thermal wave**.

1. (Periodic solution) $w$ is continuous on $[0, \infty) \times \mathbb{R}$ and solves the heat equation for $x > 0$, with $w(0, t) = \sin\omega t$ and $|w(x, t)| \le e^{-ax}$. It has period $\frac{2\pi}{\omega}$ in $t$.
2. (Forgetting the beginning)
   - (i) Let $z : [0, \infty) \times [0, \infty) \to \mathbb{R}$ be continuous and bounded, a solution of the heat equation for $x > 0$, $t > 0$, with $z(0, t) = 0$. If $|z(x, 0)| \le M$ for all $x \ge 0$, then $|z(x, t)| \le M\operatorname{erf}\bigl(\frac{x}{2\sqrt{t}}\bigr) \le \frac{Mx}{\sqrt{\pi t}}$ for $t > 0$.
   - (ii) Hence if $u : [0, \infty) \times [0, \infty) \to \mathbb{R}$ is a continuous bounded solution with $u(0, t) = \sin\omega t$ and $|u(x, 0)| \le M$ for all $x$, then $|u(x, t) - w(x, t)| \le \frac{(M + 1)x}{\sqrt{\pi t}}$.
   - (iii) The only function that is continuous and bounded on $[0, \infty) \times \mathbb{R}$, solves the heat equation for $x > 0$, and satisfies $u(0, t) = \sin\omega t$ for all real $t$ is $w$.
3. (Depth at which the seasons are reversed) If $x = \frac{\pi}{a}$, then $w(x, t) = -e^{-\pi}\sin\omega t$. At this depth it is coldest when the end is warmest, and the oscillation is $e^{-\pi}$ times that of the end.
4. (Surface flux, and several frequencies)
   - (i) For all $t$, $-\partial_1w(0, t) = \sqrt{\omega}\,\sin\bigl(\omega t + \frac{\pi}{4}\bigr)$. The inward flux is ahead of the surface temperature by $\frac{1}{8}$ of a period.
   - (ii) Let $N$ be a positive integer, let $b_0, \dots, b_N$, $c_1, \dots, c_N$ be real and $a_k = \sqrt{k\omega/2}$. The only function with end temperature $b_0 + \sum_{k=1}^{N}(b_k\cos k\omega t + c_k\sin k\omega t)$ that satisfies the other conditions of (iii) is $b_0 + \sum_{k=1}^{N} e^{-a_kx}\bigl(b_k\cos(k\omega t - a_kx) + c_k\sin(k\omega t - a_kx)\bigr)$.
5. (Material with diffusivity $\kappa$) If $\kappa > 0$ and $d = \sqrt{2\kappa/\omega}$, then $e^{-x/d}\sin\bigl(\omega t - \frac{x}{d}\bigr)$ solves $\partial_tu = \kappa\,\partial_1\partial_1u$ for $x > 0$ and has end temperature $\sin\omega t$. The number $d$ is called the **damping depth**.
:::

## 직관

땅 위가 한 해 동안 더워졌다 추워졌다 하면 그 소식이 땅속으로 내려갑니다. 내려가는 동안 이웃한 층의 더위와 추위가 서로 섞여 지워지므로 흔들림은 깊이 갈수록 작아집니다. 또 소식이 가는 데 시간이 들므로 깊은 곳의 여름은 땅 위의 여름보다 늦습니다.

한 가지 수 $a$가 두 일을 함께 정합니다. 깊이 $\frac{1}{a}$마다 크기가 $e^{-1}$배가 되고, 같은 깊이마다 위상이 $1$ 늦어집니다. 그래서 늦어짐이 눈에 띌 만큼 깊은 곳에서는 흔들림도 이미 아주 작습니다. 파동이라는 이름이 붙었지만, 소리처럼 모양을 지키며 멀리 가지는 않습니다.

$a = \sqrt{\omega/2}$이므로 빠른 흔들림일수록 얕은 곳에서 사라집니다. 하루의 더위와 추위는 땅속 몇십 센티미터에서 잊히고, 한 해의 것은 몇 미터까지 내려갑니다.

:::figure{name="periodic-boundary-temperature" alt="위는 끝이 가장 따뜻한 순간 깊이에 따른 온도가 지수함수 포락선 사이에서 줄어드는 모양. 아래는 한 주기 동안 끝의 온도와, 크기를 되키운 한 깊이의 온도로, 깊은 쪽이 4분의 1 주기 늦다."}
위상 $\omega t$를 키우면 온도파가 작아지면서 깊은 쪽으로 나아갑니다. 아래는 고른 깊이의 온도를 $e^{ax}$배로 키워 끝의 온도와 견준 것입니다. 깊이를 $ax = \pi$로 하면 둘이 정반대가 됩니다((3)). 진동수 $\omega$를 키우면 흔들림이 얕은 곳에서 사라집니다.
:::

## 증명

:::idea
해라는 것은 미분해서 확인한다. 처음을 잊는 것은 끝의 온도가 같은 두 해의 차가 끝에서 $0$인 해라는 것에서 나온다. 그런 해는 반직선의 디리클레 핵으로 적히고, 핵의 적분이 오차함수이다. 모든 시각에서 정해진 해는 얼마든지 오래전에서 시작했다고 볼 수 있으므로 차가 $0$이다.
:::

:::hint[1단계: 해인지 확인하기]
$\theta = \omega t - ax$로 두고 $\partial_1\partial_1w$를 계산하라. $2a^2$은 얼마인가?
:::

:::hint[2단계: 끝에서 0 인 해]
$z$를 $z(\cdot, 0)$의 디리클레 문제의 해의 식으로 적고 절댓값을 안에 넣어라. 핵은 양수이고 그 적분은 $\operatorname{erf}$이다.
:::

:::hint[3단계: 오래전에서 시작하기]
모든 시각에서 정해진 두 해의 차를 시각 $-N$에서 시작한 것으로 보고 2단계를 써라. $N$을 크게 하면 어떻게 되는가?
:::

:::proof
**1의 증명.** $\theta = \omega t - ax$로 쓴다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]에 의해
$$
\begin{aligned}
\partial_1w &= -ae^{-ax}(\sin\theta + \cos\theta), \\
\partial_1\partial_1w &= a^2e^{-ax}(\sin\theta + \cos\theta) \\
&\quad + a^2e^{-ax}(\cos\theta - \sin\theta) \\
&= 2a^2e^{-ax}\cos\theta, \\
\partial_tw &= \omega e^{-ax}\cos\theta
\end{aligned}
$$
이고 $2a^2 = \omega$이다. 나머지는 식에서 바로 보인다.

**2의 증명.** (i) $z(\cdot, 0)$은 연속이고 유계이며, $z$가 연속이고 $t > 0$에서 $z(0, t) = 0$이므로 $z(0, 0) = 0$이다. [[heat-equation-on-a-half-line|반직선 위의 열방정식]]의 (4)의 (iv)와 (2)에 의해 $x \ge 0$, $t > 0$에서
$$
\begin{aligned}
z(x, t) &= \int_0^\infty \bigl(\mathsf{K}_{4\pi t}(x - y) \\
&\qquad - \mathsf{K}_{4\pi t}(x + y)\bigr)z(y, 0)\,dy
\end{aligned}
$$
이다. $\mathsf{K}_{4\pi t}$는 [[heat-kernel|열핵]]이다. $x, y \ge 0$이면 $(x - y)^2 \le (x + y)^2$이므로 괄호 안은 $0$ 이상이고, 그 적분은 $\int_{-x}^x \mathsf{K}_{4\pi t} = \operatorname{erf}(x/(2\sqrt{t}))$이다. 이것으로 첫 부등식을 얻고, 둘째는 $\operatorname{erf}z \le 2z/\sqrt{\pi}$($z \ge 0$)이다(오차함수와 계단 자료의 (2)).

(ii) $z = u - w$는 (i)의 가정을 만족하고 $|z(x, 0)| \le M + e^{-ax} \le M + 1$이다.

(iii) $w$는 (1)에 의해 조건을 만족한다. $u$도 그렇다고 하고 $z = u - w$의 크기가 $B$ 이하라 하자. $x \ge 0$과 실수 $t$를 고정하고 $N > -t$인 자연수 $N$을 잡는다. $(y, \tau)$에서의 값이 $z(y, \tau - N)$인 함수에 (i)을 쓰고 $\tau = t + N$을 넣으면
$$
|z(x, t)| \le \frac{Bx}{\sqrt{\pi(t + N)}}
$$
이다. $N \to \infty$이면 오른쪽은 $0$으로 가므로 $z(x, t) = 0$이다.

**3의 증명.** $ax = \pi$이면 $\sin(\omega t - \pi) = -\sin\omega t$이다.

**4의 증명.** (i) (1)의 계산에서 $x = 0$으로 두면 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]에 의해
$$
\begin{aligned}
-\partial_1w(0, t) &= a(\sin\omega t + \cos\omega t) \\
&= a\sqrt{2}\,\sin\Bigl(\omega t + \frac{\pi}{4}\Bigr)
\end{aligned}
$$
이고 $a\sqrt{2} = \sqrt{\omega}$이다.

(ii) $\omega$를 $k\omega$로 바꾼 (1)에 의해 $e^{-a_kx}\sin(k\omega t - a_kx)$는 해이고, $t$를 $t + \frac{\pi}{2k\omega}$로 옮기면 $e^{-a_kx}\cos(k\omega t - a_kx)$도 해이다. 상수함수도 해이므로 적은 함수는 조건을 만족한다. 그런 함수 둘의 차는 연속이고 유계이며 끝의 온도가 $0$인 해이므로, (2)의 (iii)의 증명에서처럼 $0$이다.

**5의 증명.** $\frac{1}{d} = \sqrt{\omega/(2\kappa)}$이다. (1)의 계산에서 $a$를 $\frac{1}{d}$로 바꾸면 $\kappa\,\partial_1\partial_1u = \frac{2\kappa}{d^2}e^{-x/d}\cos\theta = \omega e^{-x/d}\cos\theta = \partial_tu$이다.
:::

## 예시와 반례

:::example[땅속의 계절]
흙의 확산계수를 $\kappa = 0.005\ \mathrm{cm^2/s}$라 합시다. 한 해는 약 $3.156 \times 10^7$초이므로 $\omega = 1.991 \times 10^{-7}\ \mathrm{s^{-1}}$이고
$$
\begin{aligned}
d &= \sqrt{\frac{2\kappa}{\omega}} \approx 224\ \mathrm{cm}, \\
\pi d &\approx 704\ \mathrm{cm}
\end{aligned}
$$
입니다. 7미터 깊이에서는 땅 위가 한여름일 때 가장 춥습니다. 그러나 땅 위의 온도가 평균에서 위아래로 $15$도씩 움직여도 이 깊이에서는 $15e^{-\pi} \approx 0.65$도만 움직입니다. 깊은 움막의 온도가 한 해 내내 거의 같은 까닭입니다.

같은 흙에서 하루의 흔들림은 $d \approx 11.7\ \mathrm{cm}$이고, $37\ \mathrm{cm}$쯤에서 밤낮이 뒤집히며 크기는 역시 $e^{-\pi}$배입니다. 두 깊이의 비는 한 해의 날수의 제곱근 $\sqrt{365.25} \approx 19.1$입니다. 여기서 땅의 물질이 고르고 땅 밑에서 올라오는 열이 없다고 본 것은 모형의 가정입니다([[heat-conduction-model|열전도의 모형]]).
:::

:::example[처음 온도가 0 인 막대가 온도파에 가까워지기까지]
$\omega = 2$이면 $a = 1$이고 깊이 $x = 1$에서 온도파의 크기는 $e^{-1} \approx 0.368$입니다. 처음 온도가 $0$이면 차의 처음값은 $-w(x, 0) = e^{-x}\sin x$로 크기가 $1$ 이하이므로 (2)의 (i)에서 $M = 1$로 잡을 수 있고, 차는 $\operatorname{erf}\bigl(\frac{1}{2\sqrt{t}}\bigr)$ 이하입니다. $t = 100$이면 이 상한은 $0.0564$입니다. 상한은 $t^{-1/2}$로 줄지만, 이 자료에서는 차의 처음값이 먼 곳에서 빨리 줄어들므로 실제의 차는 더 빨리 작아집니다.
:::

:::example[하루와 한 해가 섞인 온도]
끝의 온도가 $\sin\omega t + \sin 4\omega t$라 합시다. $a_4 = 2a_1$이므로 깊이 $x$에서는 $e^{-a_1x}$과 $e^{-2a_1x}$이 크기가 됩니다. $x = \frac{2}{a_1}$이면 느린 것은 $0.135$배, 빠른 것은 $0.018$배입니다. 깊은 곳의 온도는 거의 느린 흔들림만 남아 매끈한 사인 곡선에 가깝습니다. 땅은 빠른 흔들림을 걸러 냅니다.
:::

:::counterexample[유계가 아닌 주기적인 해]
$e^{ax}\sin(\omega t + ax)$도 열방정식의 해이고 끝의 온도는 $\sin\omega t$입니다. $a$를 $-a$로 바꾸어도 $2a^2 = \omega$이기 때문입니다. 깊이 들어갈수록 커지므로 (2)의 (iii)의 유계라는 조건에서만 어긋납니다. 이 조건을 빼면 유일성이 깨집니다.
:::

:::counterexample[모든 깊이에서 고르게 가까워지지는 않는다]
$u(x, 0) = 1 - e^{-x}$이고 $u(0, t) = \sin\omega t$인 유계 해를 봅시다. 먼 깊이에서는 $u$가 오래도록 $1$에 가깝고 $w$는 $0$에 가깝습니다. 실제로 (2)의 (i)의 증명에서 쓴 식에 $z(y, 0) = 1 - e^{-y} - w(y, 0)$을 넣으면 $t$를 고정하고 $x \to \infty$로 보낼 때 차는 $1$로 갑니다. 그래서 차의 상한을 $x$에 무관하게 $0$으로 보낼 수는 없고, (2)의 어림에 $x$가 들어 있습니다.
:::

## 확인 질문

:::check[땅 위의 온도가 평균 10 도를 중심으로 흔들리면 깊은 곳의 온도는 얼마로 가는가?]
$10$도입니다. (4)의 (ii)에서 $b_0 = 10$인 경우이고, 흔들리는 항은 깊이에 따라 $0$으로 줄지만 $b_0$은 줄지 않습니다. 깊은 땅의 온도가 땅 위의 한 해 평균에 가까운 까닭입니다.
:::

:::check[진동수를 네 배로 하면 감쇠 깊이와 표면의 열류의 크기는 어떻게 되는가?]
$a = \sqrt{\omega/2}$가 두 배가 되므로 감쇠 깊이는 반이 됩니다. 표면의 열류의 크기 $\sqrt{\omega}$는 두 배가 됩니다. 빨리 흔들면 얕은 층만 데웠다 식히지만, 그 층의 온도 기울기는 더 가파릅니다.
:::

:::check[(2)의 (iii)에서 모든 실수 t 대신 t 가 0 이상인 것만 생각하면 해가 여전히 하나인가?]
아닙니다. 처음 온도를 아무 유계 연속함수로($x = 0$에서만 $0$이 되게) 잡아도 해가 하나씩 생깁니다. 유일한 것은 과거가 끝없이 길어서 처음의 영향이 다 사라진 뒤의 해입니다. 식의 존재는 [[boundary-temperature-on-a-half-line|끝 온도가 변하는 반직선]]의 (3)에 있습니다.
:::
