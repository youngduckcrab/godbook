---
title: 열핵
title_en: The Heat Kernel
aliases: [가우스–바이어슈트라스 핵, 열방정식의 기본해, 열핵의 반군 성질, heat kernel, Gauss–Weierstrass kernel, fundamental solution of the heat equation]
kind: proposition
field: partial-differential-equations
msc: ["35K05", "35K08", "42A38"]
level: undergrad
summary: "앞 강의의 가우스 핵에서 변수를 4πt 로 두면 (x, t)의 함수로서 t > 0 에서 열방정식의 해이다. 이것이 열핵이다. 모든 편도함수의 크기를 열핵 자신과 x, 1/t 의 거듭제곱으로 어림하고, 적분이 1 이라는 것, 시각 s 의 핵과 시각 t 의 핵의 합성곱이 시각 s + t 의 핵이라는 것, 크기 바꾸기의 식을 보인다."
requires: [gaussian-kernel, exponential-function, square-root-exists, definition-of-pi, improper-integral-of-complex-valued-function, convolution-on-the-line, euclidean-metric-on-rn, partial-differential-equation, k-times-continuously-differentiable, real-power, derivative-rules, chain-rule, partial-derivative, rapidly-decreasing-function, gaussian-integral, calculus-of-complex-valued-improper-integrals]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, One Dimensional Heat (Diffusion) Equation 소절 (heat.tex:46–243); Higher Dimensional Heat Equation 소절의 열핵 (heat.tex:361–398), 첫 Theorem 의 증명의 (iii) 첫머리 (heat.tex:465–474)"
    checked: original
    note: "출처는 처음 온도가 x > 0 에서 1, x < 0 에서 0 인 문제를 닮음꼴의 해 q(x/(2c√t))로 먼저 풀고, 그것을 x 로 미분해 핵 K(x, t) = (2c√(πt))^{−1}exp(−x²/(4c²t))를 얻는다. c = 1 이면 이 항목의 열핵이다. 이 항목은 이미 있는 가우스 핵에서 출발해 해라는 것을 미분으로 확인한다. 이름 'heat kernel', 'Gaussian kernel', 'Gauss-Weierstrass kernel' 은 394–398행에 있고, 거기서는 t ≤ 0 에서 값을 0 으로 둔다. 적분이 1 이라는 것과 K_t(x) = t^{−n/2}K_1(t^{−1/2}x)는 466–474행에 있다. 뒤의 식은 (5)에서 λ = t^{−1/2} 로 둔 것이다. 74–77행은 해를 (√a x, at)에서 읽은 것도 해라고 적는다. 64–65행은 해의 편도함수도 해라고 적는다. 예시 '자리로 미분한 열핵'이 이것을 열핵에 쓴 것이다. 169–176행은 |x| > δ 에서의 핵의 적분이 t 가 0 으로 갈 때 작아진다는 것을 변수를 바꾸어 보인다. (3)의 꼬리의 어림이 하는 일이다. 계수 c² 이 있는 K 는 확인 질문 '계수 k 가 있는 열방정식의 핵은 무엇인가?'의 핵에서 k = c² 인 것이다."
  - ref: laugesen-harmonic-analysis
    loc: "15장 Fourier integrals: summability in norm 의 Connection to PDEs, 2 (p.94)"
    checked: original
    note: "출처의 가우스 핵 G_ω 에서 ω = 1/√(2t) 로 두면 (4πt)^{−d/2}exp(−|x|²/(4t))이고, 이것과의 합성곱이 열방정식을 푼다고 적는다. d = 1 이면 이 항목의 열핵이다. 증명은 푸리에 변환으로 쓴 식을 적분 안에서 미분한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
가우스 핵 $\mathsf{K}_s$($s > 0$)는 [[gaussian-kernel|가우스 핵]]의 것이고, 지수함수는 [[exponential-function]], 제곱근은 [[square-root-exists|제곱근의 존재]], 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이다. 이상적분 $\int_{-\infty}^{\infty}$는 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]], 합성곱 $*$는 [[convolution-on-the-line|ℝ 위의 합성곱]]의 것이다. $\mathbb{R}^2$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고 점을 $(x, t)$로 쓴다. 번호 열 $\alpha$에 대한 $\partial_\alpha$와 열방정식 $\partial_2 u = \partial_1\partial_1 u$의 해는 [[partial-differential-equation|편미분방정식과 고전적 해]], $m$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 것이다.

**열핵.** $t > 0$일 때 $\mathsf{K}_s$에서 $s = 4\pi t$로 두면, 모든 실수 $x$에서
$$
\mathsf{K}_{4\pi t}(x) = \frac{1}{\sqrt{4\pi t}}\exp\Bigl(-\frac{x^2}{4t}\Bigr)
$$
이다. $(x, t)$에서의 값이 $\mathsf{K}_{4\pi t}(x)$인 함수 $\mathbb{R} \times (0, \infty) \to \mathbb{R}$를 **열핵**(heat kernel)이라 한다. $t \le 0$에서는 정하지 않는다. 이 항목 안에서는 이 함수를 $H$로 쓴다. 곧 $H(x, t) = \mathsf{K}_{4\pi t}(x)$이다.

다음이 성립한다. 아래에서 $x$는 실수이고 $s$, $t$, $\lambda$는 양의 실수이다.

1. (열방정식의 해) $H$는 $0$ 이상인 모든 정수 $m$에서 $m$번 연속미분가능하고 열방정식의 해이다. 편도함수는
   $$
   \begin{aligned}
   \partial_1 H(x, t) &= -\frac{x}{2t}\,H(x, t), \\
   \partial_2 H(x, t) &= \partial_1\partial_1 H(x, t) \\
   &= \Bigl(\frac{x^2}{4t^2} - \frac{1}{2t}\Bigr)H(x, t)
   \end{aligned}
   $$
   이다.
2. (모든 편도함수의 크기) 항이 $1$이나 $2$인 번호 열 $\alpha$마다 $0$ 이상인 정수 $N$과 $0$ 이상인 실수 $C$가 있어, 모든 $x$와 $t$에서
   $$
   \begin{aligned}
   &|\partial_\alpha H(x, t)| \\
   &\quad \le C(1 + |x|)^N\Bigl(1 + \frac{1}{t}\Bigr)^N \\
   &\qquad \cdot H(x, t)
   \end{aligned}
   $$
   이다.
3. (적분과 꼬리) $H(x, t) > 0$이고 $\int_{-\infty}^{\infty} \mathsf{K}_{4\pi t} = 1$이다. $\delta > 0$이면
   $$
   0 \le 1 - \int_{-\delta}^{\delta} \mathsf{K}_{4\pi t} \le \frac{4\sqrt{t}}{\sqrt{\pi}\,\delta}
   $$
   이다.
4. (**반군 성질**) $\mathsf{K}_{4\pi s} * \mathsf{K}_{4\pi t} = \mathsf{K}_{4\pi(s + t)}$이다. 곧
   $$
   \begin{aligned}
   &\int_{-\infty}^{\infty} \mathsf{K}_{4\pi s}(x - y)\,\mathsf{K}_{4\pi t}(y)\,dy \\
   &\quad = \mathsf{K}_{4\pi(s + t)}(x)
   \end{aligned}
   $$
   이다.
5. (크기 바꾸기) $\mathsf{K}_{4\pi\lambda^2t}(\lambda x) = \lambda^{-1}\,\mathsf{K}_{4\pi t}(x)$이다.
:::

:::english
Let $\mathsf{K}_s$ ($s > 0$) be the Gauss kernel, and write points of $\mathbb{R}^2$ as $(x, t)$. For $t > 0$, putting $s = 4\pi t$ gives $\mathsf{K}_{4\pi t}(x) = (4\pi t)^{-1/2}\exp(-x^2/(4t))$ for all real $x$. The function on $\mathbb{R} \times (0, \infty)$ whose value at $(x, t)$ is $\mathsf{K}_{4\pi t}(x)$ is called the heat kernel. It is not defined for $t \le 0$. Within this entry we write $H(x, t) = \mathsf{K}_{4\pi t}(x)$. Let $x$ be real and $s, t, \lambda > 0$.

1. (Solution of the heat equation) $H$ is $m$ times continuously differentiable for every integer $m \ge 0$ and solves the heat equation. Its derivatives are $\partial_1 H = -\frac{x}{2t}H$ and $\partial_2 H = \partial_1\partial_1 H = \bigl(\frac{x^2}{4t^2} - \frac{1}{2t}\bigr)H$.
2. (Size of all partial derivatives) For every sequence of indices $\alpha$ with entries $1$ or $2$ there are an integer $N \ge 0$ and a real $C \ge 0$ with $|\partial_\alpha H(x, t)| \le C(1 + |x|)^N(1 + 1/t)^N H(x, t)$ for all $x$ and $t$.
3. (Integral and tails) $H(x, t) > 0$ and $\int_{-\infty}^{\infty}\mathsf{K}_{4\pi t} = 1$. If $\delta > 0$, then $0 \le 1 - \int_{-\delta}^{\delta}\mathsf{K}_{4\pi t} \le 4\sqrt{t}/(\sqrt{\pi}\,\delta)$.
4. (Semigroup property) $\mathsf{K}_{4\pi s} * \mathsf{K}_{4\pi t} = \mathsf{K}_{4\pi(s+t)}$, that is, $\int_{-\infty}^{\infty}\mathsf{K}_{4\pi s}(x - y)\,\mathsf{K}_{4\pi t}(y)\,dy = \mathsf{K}_{4\pi(s+t)}(x)$.
5. (Scaling) $\mathsf{K}_{4\pi\lambda^2 t}(\lambda x) = \lambda^{-1}\mathsf{K}_{4\pi t}(x)$.
:::

## 직관

양 끝이 없는 아주 긴 막대를 생각합시다. 시각 $0$에 원점 한 곳에만 열이 모여 있었다면, 시각 $t$의 온도는 어떤 모양일까요? 답이 열핵입니다. 그래프는 종 모양이고, 폭은 $\sqrt{t}$에 비례해 넓어지고 높이는 $\frac{1}{\sqrt{t}}$에 비례해 낮아집니다. 넓이는 늘 $1$입니다. 열은 퍼질 뿐 없어지지 않습니다.

앞 강의에서 가우스 핵의 아래첨자는 폭을 조절하는 수였습니다. 여기서는 그 수를 $4\pi t$로 두고 $t$를 시각으로 읽습니다. $4\pi$는 열방정식 $\partial_2 u = \partial_1\partial_1 u$에 다른 상수가 붙지 않게 하려고 넣은 것입니다.

(4)는 이렇게 읽을 수 있습니다. 열을 시간 $t$만큼 퍼지게 두고, 그 결과를 다시 시간 $s$만큼 퍼지게 두면, 처음부터 $s + t$만큼 퍼지게 둔 것과 같습니다. (5)는 자리를 $\lambda$배로 늘려 보는 것과 시간을 $\lambda^2$배로 늘려 보는 것이 짝이라는 말입니다. 열이 두 배 먼 곳까지 퍼지는 데는 네 배의 시간이 듭니다.

(2)는 다음 항목들에서 적분 안에서 미분할 때 쓰는 어림입니다. 몇 번을 미분해도 앞에 $x$와 $\frac{1}{t}$의 다항식이 붙을 뿐이고, 빠르게 줄어드는 지수함수는 그대로 남습니다.

## 증명

:::idea
$x^it^{-j}H$ 꼴의 함수를 한 번 편미분하면 다시 그런 꼴의 합이 됩니다. 그래서 (1)과 (2)는 한꺼번에 나옵니다. (3)은 가우스 핵의 성질에 $4\pi t$를 넣은 것이고, (4)는 지수에서 $y$에 대한 완전제곱을 만들어 가우스 적분으로 계산합니다.
:::

:::hint
(4)에서 $\frac{(x - y)^2}{4s} + \frac{y^2}{4t}$를 $y$의 이차식으로 보고, $y$가 들어 있는 제곱과 $y$가 없는 나머지로 나누세요. 나머지는 $\frac{x^2}{4(s + t)}$가 됩니다.
:::

:::proof
**1과 2의 증명.** $i$, $j$가 $0$ 이상인 정수일 때 $(x, t)$에서의 값이 $x^it^{-j}H(x, t)$인 함수를 $H_{i,j}$라 하자. $H_{0,0} = H$이고 $H_{i,j}$는 모두 연속이다. $t^{-1/2}$의 도함수는 $-\frac{1}{2}t^{-1/2}t^{-1}$이므로([[real-power|양수의 실수 거듭제곱]]의 (7)의 (ii)), 한 변수씩 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]과 [[chain-rule|연쇄 법칙]]으로 미분하면
$$
\begin{aligned}
\partial_1 H_{i,j} &= i\,H_{i-1,j} - \tfrac{1}{2}H_{i+1,j+1}, \\
\partial_2 H_{i,j} &= \tfrac{1}{4}H_{i+2,j+2} \\
&\quad - \bigl(j + \tfrac{1}{2}\bigr)H_{i,j+1}
\end{aligned}
$$
이다. $i = 0$이면 첫 식의 첫 항은 없는 것으로 본다. 따라서 $H_{i,j}$들의 실수 계수의 유한한 일차결합은 $\mathbb{R} \times (0, \infty)$의 모든 점에서 $\partial_1$과 $\partial_2$를 갖고, 그 편도함수도 그런 일차결합이다([[partial-derivative|편도함수와 방향 미분계수]]의 (5)). 번호 열의 길이에 대한 귀납으로, 모든 번호 열 $\alpha$에서 $\partial_\alpha H$가 있고 $H_{i,j}$들의 일차결합이며, 따라서 연속이다. [[partial-differential-equation|편미분방정식과 고전적 해]]의 (1)의 (iii)에 의해 $H$는 모든 $m$에서 $m$번 연속미분가능하다.

위의 식에서 $\partial_1 H = -\frac{1}{2}H_{1,1}$이고
$$
\begin{aligned}
\partial_1\partial_1 H &= -\tfrac{1}{2}\bigl(H_{0,1} - \tfrac{1}{2}H_{2,2}\bigr) \\
&= \tfrac{1}{4}H_{2,2} - \tfrac{1}{2}H_{0,1} = \partial_2 H
\end{aligned}
$$
이다. 이것이 (1)의 식이고, $H$는 열방정식의 해이다.

번호 열 $\alpha$에 대하여 $\partial_\alpha H$를 $H_{i,j}$들의 일차결합으로 적고, 거기에 나오는 모든 $i$, $j$ 이상인 정수 $N \ge 0$을 잡는다. $|x|^i \le (1 + |x|)^N$이고 $t^{-j} \le (1 + \frac{1}{t})^N$이며 $H > 0$이므로, 계수의 절댓값의 합을 $C$로 두면 (2)이다.

**3의 증명.** [[gaussian-kernel|가우스 핵]]의 (1)의 (i)과 (2)에 $4\pi t$를 넣은 것이다. 꼬리의 상한은 $\frac{2\sqrt{4\pi t}}{\pi\delta} = \frac{4\sqrt{t}}{\sqrt{\pi}\,\delta}$이다.

**4의 증명.** 두 핵은 급감소함수이므로(가우스 핵의 (1)의 (i)) 알맞게 감소하고([[rapidly-decreasing-function|급감소함수]]의 (1)의 (ii)) 합성곱이 정해진다. $x$를 고정하고
$$
\begin{gathered}
c = \frac{s + t}{4st}, \qquad y_0 = \frac{tx}{s + t}
\end{gathered}
$$
로 두면
$$
\begin{aligned}
&\frac{(x - y)^2}{4s} + \frac{y^2}{4t} \\
&\quad = \frac{x^2}{4(s + t)} + c(y - y_0)^2
\end{aligned}
$$
이다. 양쪽에서 $y^2$의 계수는 $c$, $y$의 계수는 $-\frac{x}{2s} = -2cy_0$이고, 상수항은 $\frac{x^2}{4s} = \frac{x^2}{4(s+t)} + cy_0^2$이다. 마지막 등식은 $cy_0^2 = \frac{tx^2}{4s(s + t)}$에서 나온다. [[gaussian-integral|가우스 적분]]의 (5)와 평행이동([[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (2)의 (i))에 의해 $\int_{-\infty}^{\infty} \exp(-c(y - y_0)^2)\,dy = \sqrt{\pi/c}$이므로, 합성곱의 $x$에서의 값은
$$
\begin{aligned}
&\frac{1}{4\pi\sqrt{st}}\sqrt{\frac{4\pi st}{s + t}}\,\exp\Bigl(-\frac{x^2}{4(s + t)}\Bigr) \\
&\quad = \frac{1}{\sqrt{4\pi(s + t)}}\exp\Bigl(-\frac{x^2}{4(s + t)}\Bigr)
\end{aligned}
$$
이다.

**5의 증명.** $\sqrt{4\pi\lambda^2t} = \lambda\sqrt{4\pi t}$이고 $\frac{(\lambda x)^2}{4\lambda^2t} = \frac{x^2}{4t}$이다.
:::

## 예시와 반례

:::example[두 시각의 종 모양 견주기]
$t = 1$일 때 $x = 0$에서의 높이는 $\frac{1}{\sqrt{4\pi}} \approx 0.2821$이고, $t = 4$일 때는 그 절반인 $\frac{1}{\sqrt{16\pi}} \approx 0.1410$입니다. (5)에서 $\lambda = 2$, $t = 1$로 두면 $\mathsf{K}_{16\pi}(2x) = \frac{1}{2}\mathsf{K}_{4\pi}(x)$입니다. 시각 $4$의 그래프는 시각 $1$의 그래프를 가로로 두 배 늘리고 세로로 절반으로 줄인 것입니다.
:::

:::example[자리로 미분한 열핵]
$v(x, t) = -2\,\partial_1 H(x, t) = \frac{x}{t}H(x, t)$라 합시다. $H$가 몇 번이든 연속미분가능하고 열방정식의 해이므로, 편미분의 순서를 바꾸면 $v$도 $\mathbb{R} \times (0, \infty)$에서 열방정식의 해입니다. $x$에 대하여 홀함수이고 $\int_{-\infty}^{\infty} v(x, t)\,dx = 0$입니다. $x$가 고정되어 있으면 $t$가 $0$에 가까워질 때 $v(x, t)$는 $0$에 가까워집니다. 그렇지만 $x = \sqrt{t}$를 따라가면 $v(\sqrt{t}, t) = \frac{1}{\sqrt{4\pi}\,t}\exp(-\frac{1}{4})$이어서 얼마든지 커집니다.
:::

:::counterexample[t = 0 에서 값 0 을 준 열핵]
$t > 0$에서는 $H(x, t)$, $t = 0$에서는 $0$인 함수를 $\mathbb{R} \times [0, \infty)$에서 생각합시다. $x_0 \ne 0$이면 $(x_0, 0)$에서 연속입니다. $H(x, t) \le \frac{2\sqrt{t}}{\sqrt{\pi}\,x^2}$이기 때문입니다($\exp(-r) \le \frac{1}{r}$에 $r = \frac{x^2}{4t}$를 넣은 것입니다). 그러나 $(0, 0)$에서는 연속이 아닙니다. $H(0, t) = \frac{1}{\sqrt{4\pi t}}$가 위로 유계가 아니기 때문이고, $(0, 0)$에 다른 값을 주어도 마찬가지입니다. 모든 시각에 넓이가 $1$인데 처음 값은 원점 밖에서 $0$이라는 것이 여기서 어긋납니다.
:::

## 확인 질문

:::check[계수 k 가 있는 열방정식의 핵은 무엇인가?]
$k > 0$일 때 $\mathsf{K}_{4\pi kt}(x) = \frac{1}{\sqrt{4\pi kt}}\exp\bigl(-\frac{x^2}{4kt}\bigr)$입니다. $w(x, t) = H(x, kt)$라 하면 $\partial_2 w(x, t) = k\,\partial_2 H(x, kt)$이고 $\partial_1\partial_1 w(x, t) = \partial_1\partial_1 H(x, kt)$이므로 $\partial_2 w = k\,\partial_1\partial_1 w$입니다. 시각을 $kt$로 읽는 것뿐이고, 반군 성질도 그대로입니다.
:::

:::check[(4)에서 s 를 아주 작게 하면 무엇이 되는가?]
$\mathsf{K}_{4\pi s}$와의 합성곱은 폭이 $\sqrt{s}$ 정도인 좁은 종으로 평균하는 일입니다. (4)에 의해 그 결과는 $\mathsf{K}_{4\pi(s + t)}$이고, $s$가 $0$에 가까워지면 $x$마다 $\mathsf{K}_{4\pi t}(x)$에 가까워집니다. 이것은 가우스 핵의 (3)이 알맞게 감소하는 모든 함수에 대해 말하는 것의 한 예입니다.
:::
