---
title: 매끄럽게 한 반직선의 지시함수
title_en: Smoothed Indicator Function of a Half-Line
aliases: [시험함수, 매끄러운 시험함수, test function, smoothed indicator, "h_{a,δ}"]
kind: definition
field: probability
msc: ["60F05", "26A24"]
level: undergrad
summary: "유계이고 세 번 미분가능하며 처음 세 도함수가 유계이고 셋째 도함수가 연속인 함수 ℝ → ℝ 를 시험함수라 한다. h_{a,δ} 는 a 까지 1 이고 a + δ 부터 0 이며 그 사이에서 매끄럽게 내려오는 시험함수이다. 도함수의 상한은 δ, δ², δ³ 에 반비례한다. 확률변수의 누적분포함수의 a 에서의 값은 h_{a−δ,δ} 와 h_{a,δ} 의 기댓값 사이에 있고, 표준정규 밀도로 잰 평균은 Φ(a) 와 δ/(2√(2π)) 이상 다르지 않다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, bounded-function, continuous-function, composition-of-continuous-functions, continuity-of-sum-and-product, derivative, derivative-rules, chain-rule, differentiable-implies-continuous, derivative-and-monotonicity, higher-derivative, riemann-integral, linearity-of-the-integral, monotonicity-of-the-integral, change-of-variables, improper-integral, improper-integral-on-open-interval, discrete-probability-space, random-variable-and-its-distribution, expectation, linearity-of-expectation, standard-normal-density, standard-normal-cumulative-function, cumulative-distribution-function, normal-mean-of-bounded-continuous-function, smooth-transition-polynomial]
proof: full
sources:
  - ref: chin-clt-individual-swapping
    loc: "2. Proof of Theorem 1, Lemma 2 와 그 증명 (p.2–3)"
    checked: original
    note: "출처는 Lemma 2 의 증명에서, 세 번 미분가능하고 처음 세 도함수가 유계이며 x − η 까지 1 이고 x 부터 0 인 함수 f 와, x 까지 1 이고 x + η 부터 0 인 함수 F 를 잡고 이런 함수를 때로 'smooth transition functions' 라 부른다고 적는다. 식은 적지 않는다. 이 항목의 h_{a−δ,δ} 와 h_{a,δ} 가 그 f 와 F 의 구실을 하고, 식과 도함수의 상한은 매끄러운 이음 다항식에서 가져왔다. (2)의 두 부등식은 같은 증명이 쓰는 'E[f(Sₙ)] ≤ P(Sₙ ≤ x) ≤ E[F(Sₙ)]' 이다. Lemma 2 의 가정은 f 와 처음 세 도함수의 유계이고 셋째 도함수의 연속은 말하지 않는다. 이 항목의 시험함수는 셋째 도함수의 연속까지 요구한다."
  - ref: vershynin-berry-esseen
    loc: "6.1. Smoothing, 식 (6.2) (p.10); 7. Smoothing, Lemma 7.1 과 그 증명 (p.12)"
    checked: original
    note: "출처의 h_a 는 a 까지 1, a + ε 부터 0 이고 그 사이가 직선인 함수이고 'ε-smoothing function' 이라 부른다. 식 (7.1)은 지시함수 둘 사이에 h_a 가 있다는 것으로, (2)의 증명이 쓰는 것과 같은 부등식이다. 출처의 함수는 꺾이는 점에서 미분가능하지 않다. 반례 '직선으로 이은 비탈'의 함수가 이 h_a 와 같은 꼴이다."
  - ref: ross-fundamentals-stein-method
    loc: "1.1.1 Probability Metrics, Proposition 1.2 의 2 (p.5, 201–213줄)와 그 증명 (p.6, 219–229줄)"
    checked: original
    note: "증명이 직선으로 이은 함수 h_{x,ε} 를 쓰고, 밀도가 C 이하이면 평균의 차가 Cε/2 이하임을 쓴다. (3)의 δ/(2√(2π)) 는 이 어림에서 C = 1/√(2π), ε = δ 로 둔 값과 같다. 반례 '직선으로 이은 비탈'의 함수가 h_{x,ε} 와 같은 꼴이다."
  - ref: chatterjee-survey-stein-method
    loc: "1. Introduction, Proposition 1.1 의 증명 (p.2–3)"
    checked: original
    note: "같은 모양의 직선으로 이은 함수 g 를 쓰고, 표준정규 밀도가 1/√(2π) 이하라는 것으로 평균의 차를 ε/√(2π) 이하로 누른다. g 도 반례 '직선으로 이은 비탈'의 함수와 같은 꼴이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
실함수의 유계는 [[bounded-function]]의 것이고, 연속함수는 [[continuous-function]]의 것이며, 세 번 미분가능과 $k$계 도함수는 [[higher-derivative|고계 도함수]]의 것이다. $h^{(1)}$, $h^{(2)}$, $h^{(3)}$을 $h'$, $h''$, $h'''$으로 쓴다. 이음 함수 $p$는 [[smooth-transition-polynomial|매끄러운 이음 다항식]]의 것이고, $\int h\varphi$는 [[normal-mean-of-bounded-continuous-function|표준정규 밀도로 잰 평균]]의 것이다. 누적분포함수 $F_X$와 $P(X < t)$는 [[cumulative-distribution-function|누적분포함수]]의 것, $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이고, 합성 $h(X)$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다.

**시험함수.** 함수 $h : \mathbb{R} \to \mathbb{R}$가 **시험함수**(test function)인 것은 정확히 $h$가 유계이고, 세 번 미분가능하며, $h'$, $h''$, $h'''$이 모두 유계이고, $h'''$이 연속함수일 때이다. 시험함수 $h$에 대하여 "$|h''| \le B_2$"는 모든 실수 $x$에서 $|h''(x)| \le B_2$라는 뜻이고, $|h'''| \le B_3$ 따위도 같은 방법으로 읽는다. 이런 $B_2$, $B_3$은 $0$ 이상이다.

**매끄럽게 한 지시함수.** $a$를 실수, $\delta$를 양의 실수라 하자. 실수 $x$에서의 값이
$$
h_{a,\delta}(x) = 1 - p\Bigl(\frac{x - a}{\delta}\Bigr)
$$
인 함수를 $h_{a,\delta} : \mathbb{R} \to \mathbb{R}$라 한다.

다음이 성립한다. 아래에서 $a$는 실수이고 $\delta$는 양의 실수이다.

1. (값과 도함수) $h_{a,\delta}$는 시험함수이고 단조감소이며, 모든 실수 $x$에서 $0 \le h_{a,\delta}(x) \le 1$이다. $x \le a$이면 $h_{a,\delta}(x) = 1$이고, $a + \delta \le x$이면 $h_{a,\delta}(x) = 0$이다. 또
   $$
   \begin{gathered}
   |h_{a,\delta}'| \le \frac{35}{16\,\delta}, \\
   |h_{a,\delta}''| \le \frac{84}{5\sqrt{5}\,\delta^2}, \\
   |h_{a,\delta}'''| \le \frac{105}{2\,\delta^3}
   \end{gathered}
   $$
   이다.
2. (확률과의 비교) $X$가 이산 확률공간 위의 확률변수이면 $h(X)$의 기댓값은 모든 시험함수 $h$에서 있고
   $$
   \begin{aligned}
   &\mathbb{E}\bigl(h_{a-\delta,\delta}(X)\bigr) \\
   &\quad \le P(X < a) \le F_X(a) \\
   &\quad \le \mathbb{E}\bigl(h_{a,\delta}(X)\bigr) \\
   &\quad \le P(X < a + \delta)
   \end{aligned}
   $$
   이다.
3. (표준정규 밀도로 잰 평균)
   $$
   \begin{aligned}
   &\Phi(a) \le \int h_{a,\delta}\,\varphi \\
   &\quad \le \Phi(a) + \frac{\delta}{2\sqrt{2\pi}}, \\
   &\Phi(a) - \frac{\delta}{2\sqrt{2\pi}} \\
   &\quad \le \int h_{a-\delta,\delta}\,\varphi \le \Phi(a)
   \end{aligned}
   $$
   이다.
:::

:::english
Boundedness of real functions, continuous functions, and three times differentiable functions with their $k$th derivatives are those of the corresponding entries, and we write $h'$, $h''$, $h'''$ for $h^{(1)}$, $h^{(2)}$, $h^{(3)}$. The transition function $p$ is that of the entry on the smooth transition polynomial, and $\int h\varphi$ is the mean of $h$ against the standard normal density. The distribution function $F_X$, the probability $P(X < t)$, the function $\Phi$, and the composite $h(X)$ are those of the corresponding entries.

**Test function.** A function $h : \mathbb{R} \to \mathbb{R}$ is a **test function** exactly when $h$ is bounded and three times differentiable, $h'$, $h''$, $h'''$ are all bounded, and $h'''$ is continuous. For a test function $h$, "$|h''| \le B_2$" means $|h''(x)| \le B_2$ for every real $x$, and $|h'''| \le B_3$ and the like are read in the same way. Such $B_2$, $B_3$ are $\ge 0$.

**Smoothed indicator.** Let $a$ be a real number and $\delta$ a positive real number. The function $h_{a,\delta} : \mathbb{R} \to \mathbb{R}$ has the value
$$
h_{a,\delta}(x) = 1 - p\Bigl(\frac{x - a}{\delta}\Bigr)
$$
at a real number $x$.

The following hold for every real $a$ and every positive real $\delta$.

1. (Values and derivatives) $h_{a,\delta}$ is a test function, it is decreasing, and $0 \le h_{a,\delta}(x) \le 1$ for every real $x$. If $x \le a$ then $h_{a,\delta}(x) = 1$, and if $a + \delta \le x$ then $h_{a,\delta}(x) = 0$. Moreover
   $$
   \begin{gathered}
   |h_{a,\delta}'| \le \frac{35}{16\,\delta}, \\
   |h_{a,\delta}''| \le \frac{84}{5\sqrt{5}\,\delta^2}, \\
   |h_{a,\delta}'''| \le \frac{105}{2\,\delta^3}.
   \end{gathered}
   $$
2. (Comparison with probabilities) If $X$ is a random variable on a discrete probability space, then $h(X)$ has an expectation for every test function $h$, and
   $$
   \begin{aligned}
   &\mathbb{E}\bigl(h_{a-\delta,\delta}(X)\bigr) \\
   &\quad \le P(X < a) \le F_X(a) \\
   &\quad \le \mathbb{E}\bigl(h_{a,\delta}(X)\bigr) \\
   &\quad \le P(X < a + \delta).
   \end{aligned}
   $$
3. (Mean against the standard normal density)
   $$
   \begin{aligned}
   &\Phi(a) \le \int h_{a,\delta}\,\varphi \\
   &\quad \le \Phi(a) + \frac{\delta}{2\sqrt{2\pi}}, \\
   &\Phi(a) - \frac{\delta}{2\sqrt{2\pi}} \\
   &\quad \le \int h_{a-\delta,\delta}\,\varphi \le \Phi(a).
   \end{aligned}
   $$
:::

## 직관

$F_X(a)$는 $a$까지 $1$이고 그 뒤로 $0$인 함수에 $X$를 넣은 것의 기댓값입니다. 이 함수는 $a$에서 뚝 떨어져서 도함수로 다룰 수 없습니다. 그래서 떨어지는 자리를 폭 $\delta$의 비탈로 바꿉니다. $h_{a,\delta}$는 $a$에서 내려오기 시작해 $a + \delta$에서 바닥에 닿고, $h_{a-\delta,\delta}$는 그보다 $\delta$만큼 일찍 시작해 $a$에서 바닥에 닿습니다. 앞의 것은 뛰는 함수 위에, 뒤의 것은 아래에 있으므로 (2)처럼 $F_X(a)$가 두 기댓값 사이에 끼입니다.

바꾼 값은 두 가지입니다. 비탈이 좁을수록 도함수가 커집니다. 폭을 반으로 줄이면 셋째 도함수의 상한은 여덟 배가 됩니다. 비탈이 넓을수록 (3)의 어긋남 $\delta/(2\sqrt{2\pi})$가 커집니다. 표준정규 밀도는 어디서나 $1/\sqrt{2\pi}$ 이하이고, 비탈의 아래쪽 넓이는 대칭 때문에 폭의 절반 $\delta/2$입니다. 두 수를 곱한 것이 어긋남의 상한입니다. $\delta$를 어떻게 고를지는 쓰는 곳에서 두 값을 견주어 정합니다.

(3)의 어긋남이 작은 것은 $\Phi$가 완만하기 때문입니다. $X$의 누적분포함수는 뛸 수 있어서 (2)의 양 끝은 $\delta$가 아무리 작아도 서로 멀 수 있습니다.

## 증명

:::idea
(1)은 $p$의 성질을 일차식과의 합성으로 옮긴다. (2)는 함숫값의 부등식에 기댓값을 취한다. (3)은 적분을 $a$에서 나누고, 비탈 위의 적분을 $\varphi \le 1/\sqrt{2\pi}$로 누른다.
:::

:::hint
(3)의 둘째 줄에서는 $h_{a-\delta,\delta}$ 대신 $1 - h_{a-\delta,\delta}$를 $a - \delta$에서 $a$까지 적분해 보세요. 이것은 $p$를 옮겨 놓은 함수입니다.
:::

:::proof
[[smooth-transition-polynomial|매끄러운 이음 다항식]]의 번호를 "이음의 (1)"처럼 쓰고, $h = h_{a,\delta}$로 둔다. 시험함수의 정의에서 $B_2$, $B_3$이 $0$ 이상인 것은 $0 \le |h''(0)| \le B_2$, $0 \le |h'''(0)| \le B_3$이기 때문이다.

**1의 증명.** $x$에서의 값이 $u(x) = (x - a)/\delta$인 함수의 도함수는 값이 $1/\delta$인 상수함수이다. 이음의 (1)과 [[chain-rule|연쇄 법칙]]의 (2), [[derivative-rules|미분법칙]]에 의해 $h$는 미분가능하고 $h'(x) = -\frac{1}{\delta}\,p'(u(x))$이다. 같은 것을 $p'$과 $p''$에 다시 쓰고 [[higher-derivative|고계 도함수]]의 (1)을 쓰면 $h$는 세 번 미분가능하고
$$
\begin{aligned}
h''(x) &= -\frac{1}{\delta^2}\,p''(u(x)), \\
h'''(x) &= -\frac{1}{\delta^3}\,p'''(u(x))
\end{aligned}
$$
이다. $p'''$과 $u$가 연속이므로 [[composition-of-continuous-functions|연속함수의 합성]]의 (2)와 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 $h'''$은 연속이다. 이음의 (3)이 세 도함수의 상한을 준다. 이음의 (2)에 의해 $0 \le h(x) \le 1$이고, $x \le y$이면 $u(x) \le u(y)$이므로 $h(y) \le h(x)$이다. $x \le a$이면 $u(x) \le 0$이어서 $p(u(x)) = 0$이고, $a + \delta \le x$이면 $1 \le u(x)$여서 $p(u(x)) = 1$이다. 따라서 $h$는 시험함수이고 (1)의 나머지도 성립한다.

**2의 증명.** 시험함수 $g$는 유계이므로 $g(X)$는 유계인 확률변수이고, [[linearity-of-expectation|기댓값의 선형성]]의 (4)에 의해 기댓값이 있다. $x$가 실수일 때 (1)에 의해 다음이 성립한다. $x < a$이면 $h_{a-\delta,\delta}(x) \le 1$이고, $a \le x$이면 $h_{a-\delta,\delta}(x) = 0$이다. $x \le a$이면 $h_{a,\delta}(x) = 1$이고, $a < x$이면 $0 \le h_{a,\delta}(x)$이다. $x < a + \delta$이면 $h_{a,\delta}(x) \le 1$이고, $a + \delta \le x$이면 $h_{a,\delta}(x) = 0$이다. 곧 모든 결과에서
$$
\begin{aligned}
h_{a-\delta,\delta}(X) &\le \chi_{\{X < a\}} \\
&\le \chi_{\{X \le a\}} \\
&\le h_{a,\delta}(X) \\
&\le \chi_{\{X < a + \delta\}}
\end{aligned}
$$
이다. [[expectation|기댓값]]의 (4)에 의해 지시확률변수의 기댓값은 그 사건의 확률이므로, 기댓값의 선형성의 (3)의 (ii)를 쓰면 된다.

**3의 증명.** $h$는 (1)에 의해 유계인 연속함수이므로([[differentiable-implies-continuous|미분가능하면 연속이다]]의 (2)) $\int h\varphi$가 정해진다. 표준정규 밀도로 잰 평균의 (3)의 (i)에 의해 $\Phi(a) \le \int h_{a,\delta}\varphi$이고, $h_{a-\delta,\delta}$는 $a$부터 $0$이므로 같은 (3)의 (ii)에 의해 $\int h_{a-\delta,\delta}\varphi \le \Phi(a)$이다. 남은 두 부등식을 보인다.

$\int h\varphi$는 수렴하므로 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 (1)에 의해 $a$에서 나눌 수 있고, 오른쪽 조각은 [[improper-integral|이상적분]]의 (5)에 의해 $a + \delta$에서 다시 나눌 수 있다. $(-\infty, a]$에서 $h = 1$이고 $[a + \delta, \infty)$에서 $h = 0$이므로
$$
\begin{aligned}
\int h\varphi &= \Phi(a) \\
&\quad + \int_a^{a+\delta} h(x)\varphi(x)\,dx
\end{aligned}
$$
이다. 이것을 (가)라 하자. [[standard-normal-density|표준정규 밀도함수]]의 (5)에 의해 $0 < \varphi(x) \le \varphi(0) = 1/\sqrt{2\pi}$이다. 또 [[change-of-variables|치환적분]]의 (3)을 $m = 1/\delta$, $k = -a/\delta$와 $p$에 쓰면 이음의 (4)에 의해
$$
\begin{aligned}
&\int_a^{a+\delta} p\Bigl(\frac{x - a}{\delta}\Bigr)dx \\
&\quad = \delta\int_0^1 p(u)\,du = \frac{\delta}{2}
\end{aligned}
$$
이다. 이것을 (나)라 하자. [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 $\int_a^{a+\delta} h(x)\,dx = \delta - \delta/2 = \delta/2$이다. $0 \le h(x)$이므로 [[monotonicity-of-the-integral|적분의 단조성]]의 (3)에 의해
$$
\begin{aligned}
&\int_a^{a+\delta} h(x)\varphi(x)\,dx \\
&\quad \le \frac{1}{\sqrt{2\pi}}\cdot\frac{\delta}{2}
\end{aligned}
$$
이고, (가)에 넣으면 첫째 줄의 오른쪽 부등식을 얻는다.

둘째 줄. $c = a - \delta$로 두고 (가)를 $h_{c,\delta}$에 쓴다. $c + \delta = a$이고, [[standard-normal-cumulative-function|표준정규 누적함수]]의 (2)에 의해 $\Phi(a) - \Phi(c) = \int_c^a \varphi(x)\,dx$이므로
$$
\begin{aligned}
&\Phi(a) - \int h_{c,\delta}\,\varphi \\
&= \int_c^a \bigl(1 - h_{c,\delta}(x)\bigr)\varphi(x)\,dx \\
&= \int_c^a p\Bigl(\frac{x - c}{\delta}\Bigr)\varphi(x)\,dx \\
&\le \frac{1}{\sqrt{2\pi}}\cdot\frac{\delta}{2}
\end{aligned}
$$
이다. 마지막은 $0 \le p$와 $\varphi \le 1/\sqrt{2\pi}$, (나)를 $a$ 대신 $c$에 쓴 것이다.
:::

## 예시와 반례

:::example[값이 하나뿐인 확률변수에서 세 값]
$X$가 값이 $0$인 상수 확률변수이고 $a = 0$이라 합시다. $h_{-\delta,\delta}(0) = 0$이고 $h_{0,\delta}(0) = 1$이므로 (2)는
$$
0 \le P(X < 0) \le F_X(0) \le 1
$$
이라고 말합니다. 실제로 $P(X < 0) = 0$이고 $F_X(0) = 1$입니다. 두 기댓값의 차는 $\delta$를 아무리 줄여도 $1$입니다. $a$에서 $F_X$가 뛰기 때문입니다. 반대로 $a = 1$이고 $\delta < 1$이면 두 기댓값이 모두 $1$이 되어 $F_X(1) = 1$을 정확히 줍니다.
:::

:::example[a = 0, δ = 1 일 때의 평균]
(3)에 의해 $\int h_{0,1}\varphi$는 $\Phi(0) = 1/2$ 이상이고 $1/2 + 1/(2\sqrt{2\pi})$, 약 $0.6995$ 이하입니다. 적분을 수치로 구하면 약 $0.6891$입니다. 상한보다 조금 작은 것은 $0$과 $1$ 사이에서 $\varphi(x)$가 $\varphi(0)$보다 작아지기 때문입니다.
:::

:::counterexample[직선으로 이은 비탈]
$a$까지 $1$이고 $a + \delta$부터 $0$이며 그 사이에서 $1 - (x - a)/\delta$인 함수도 (2)의 부등식을 모두 만족하고, 비탈 아래의 넓이도 $\delta/2$입니다. 그러나 $a$에서 왼쪽 기울기는 $0$이고 오른쪽 기울기는 $-1/\delta$여서 미분가능하지 않으므로 시험함수가 아닙니다. 둘째, 셋째 도함수의 상한을 쓰는 논법에는 이 함수를 넣을 수 없습니다.
:::

:::counterexample[유계가 아닌 h(x) = x]
$h(x) = x$는 세 번 미분가능하고 $h' = 1$, $h'' = h''' = 0$이어서 도함수는 모두 유계이고 연속입니다. 그러나 $h$ 자신이 유계가 아니므로 시험함수가 아닙니다. 기댓값이 없는 확률변수 $X$를 넣으면 $\mathbb{E}(h(X))$가 정해지지 않습니다. (2)에서 "모든 시험함수에서 기댓값이 있다"고 한 것은 $h$의 유계 덕분입니다.
:::

## 확인 질문

:::check[X 가 값이 a + δ/2 인 상수이면 𝔼(h_{a,δ}(X)) 는 얼마이고, F_X(a) 와 얼마나 다른가?]
$h_{a,\delta}(a + \delta/2) = 1 - p(1/2) = 1/2$이므로 기댓값은 $1/2$입니다. $X$는 $a$보다 크므로 $F_X(a) = 0$이고, 둘은 $1/2$만큼 다릅니다. $P(X < a + \delta) = 1$이므로 (2)의 부등식은 $0 \le 1/2 \le 1$로 맞습니다.
:::

:::check[상수함수는 시험함수인가?]
그렇습니다. 값이 $k$인 상수함수는 유계이고 도함수가 모두 값이 $0$인 상수함수입니다. $B_2 = B_3 = 0$으로 잡을 수 있고, 어느 확률변수 $X$를 넣어도 기댓값은 $k$입니다.
:::
