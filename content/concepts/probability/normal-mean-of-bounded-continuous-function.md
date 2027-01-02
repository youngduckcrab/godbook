---
title: 표준정규 밀도로 잰 평균
title_en: Mean of a Bounded Continuous Function against the Normal Density
aliases: [유계 연속함수의 표준정규 평균, "∫h(x)φ(x)dx", Gaussian mean of a bounded continuous function, integral against the standard normal density]
kind: definition
field: probability
msc: ["60E05", "26A42"]
level: undergrad
summary: "h : ℝ → ℝ 가 유계인 연속함수이면 h(x)φ(x) 의 실수 전체 위의 이상적분이 수렴한다. 이 수를 표준정규 밀도로 잰 h 의 평균이라 한다. 이 평균은 h 에 대하여 선형이고 단조이며, |h| ≤ M 이면 크기가 M 이하이다. h 가 0 과 1 사이의 값을 갖고 a 까지 1, b 부터 0 이면 평균은 Φ(a) 와 Φ(b) 사이에 있다. [−A, A] 를 잘게 나누어 만든 합 Σh(s_i)(Φ(s_i) − Φ(s_{i−1})) 로 어림할 수 있다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, interval, unbounded-interval-notation, real-valued-function, bounded-function, continuous-function, continuity-of-sum-and-product, continuous-on-closed-interval-is-uniformly-continuous, partition-of-an-interval, uniform-partition, finite-sum-of-reals, linearity-and-order-of-finite-sums, telescoping-sum, riemann-integral, additivity-of-the-integral, linearity-of-the-integral, monotonicity-of-the-integral, exponential-function, derivative, differentiable-implies-continuous, antiderivative-and-integral-of-power, improper-integral, improper-integral-on-open-interval, properties-of-improper-integrals, comparison-test-for-improper-integrals, standard-normal-density, standard-normal-cumulative-function, gaussian-moments]
proof: full
sources:
  - ref: chin-clt-individual-swapping
    loc: "2. Proof of Theorem 1, Lemma 2 (p.2, 97–103줄)와 그 증명 (p.2–3, 106–124줄)"
    checked: original
    note: "출처는 표준정규확률변수 Z 에 대한 E[f(Z)] 를 쓴다. 이 항목이 놓인 강의의 확률변수는 이산 확률공간 위에만 있으므로 이 항목은 Z 를 두지 않고 적분 ∫h(x)φ(x)dx 를 대신 정의한다. Lemma 2 의 증명은 t ≤ x − η 이면 1, t ≥ x 이면 0 인 f 에서 'E[f(Z)] ≥ P(Z ≤ x − η)', t ≤ x 이면 1, t ≥ x + η 이면 0 인 F 에서 'E[F(Z)] ≤ P(Z ≤ x + η)' 를 까닭을 따로 적지 않고 쓴다(p.3). 이 항목의 (3)이 그 두 부등식이다. (4)의 격자 어림은 이 증명에 나오지 않는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2026-12-22
---

:::statement
표준정규 밀도함수 $\varphi$는 [[standard-normal-density|표준정규 밀도함수]]의 것이고, 표준정규 누적함수 $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이다. 실함수의 유계는 [[bounded-function]]의 것이고, 연속함수는 [[continuous-function]]의 것이다. $\int_{-\infty}^{\infty}$는 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 것이며, 유한 합은 [[finite-sum-of-reals]]의 것이다.

**표준정규 밀도로 잰 평균.** $h : \mathbb{R} \to \mathbb{R}$가 유계인 연속함수라 하자. 아래 (1)에 의해 $x$에서의 값이 $h(x)\varphi(x)$인 함수의 $\mathbb{R}$ 위의 이상적분은 수렴한다. 그 값
$$
\int_{-\infty}^{\infty} h(x)\,\varphi(x)\,dx
$$
를 **표준정규 밀도로 잰 $h$의 평균**(mean of $h$ against the standard normal density)이라 하고, 줄여서 $\int h\varphi$로 쓴다. 이 줄임은 $h$가 유계인 연속함수이고 적분이 $\mathbb{R}$ 전체 위의 것일 때만 쓴다. "평균"은 확률변수의 기댓값이 아니라 이 적분의 이름이다.

다음이 성립한다. 아래에서 $h$, $g : \mathbb{R} \to \mathbb{R}$는 유계인 연속함수이고 $k$, $a$, $b$는 실수이다.

1. (수렴과 크기) 이상적분 $\int_{-\infty}^{\infty} h(x)\varphi(x)\,dx$는 수렴한다. 실수 $M$이 모든 실수 $x$에서 $|h(x)| \le M$을 만족하면 $\bigl|\int h\varphi\bigr| \le M$이다.
2. (선형성과 단조성) $kh$, $h + g$, $h - g$도 유계인 연속함수이고
   $$
   \begin{gathered}
   \int (kh)\varphi = k\int h\varphi, \\
   \int (h + g)\varphi = \int h\varphi + \int g\varphi, \\
   \int (h - g)\varphi = \int h\varphi - \int g\varphi
   \end{gathered}
   $$
   이다. $h$가 값이 $k$인 상수함수이면 $\int h\varphi = k$이다. 모든 실수 $x$에서 $h(x) \le g(x)$이면 $\int h\varphi \le \int g\varphi$이다.
3. (누적함수와의 비교) 모든 실수 $x$에서 $0 \le h(x) \le 1$이라 하자.
   - (i) $x \le a$인 모든 실수 $x$에서 $h(x) = 1$이면 $\Phi(a) \le \int h\varphi$이다.
   - (ii) $b \le x$인 모든 실수 $x$에서 $h(x) = 0$이면 $\int h\varphi \le \Phi(b)$이다.
4. (격자로 어림하기) $A$가 양의 실수이고, 실수 $M$이 모든 실수 $x$에서 $|h(x)| \le M$을 만족한다고 하자.
   - (i) $r$가 자연수, $\varepsilon$이 $0$ 이상인 실수이고, 실수 $s_0, s_1, \dots, s_r$이 $-A = s_0 < s_1 < \cdots < s_r = A$를 만족하며, $1 \le i \le r$인 모든 $i$와 $s_{i-1} \le x \le s_i$인 모든 실수 $x$에서 $|h(x) - h(s_i)| \le \varepsilon$이라 하자. 그러면
     $$
     \begin{aligned}
     &\Bigl| \int h\varphi - \sum_{i=1}^{r} h(s_i) \\
     &\qquad \cdot \bigl(\Phi(s_i) - \Phi(s_{i-1})\bigr) \Bigr| \\
     &\quad \le \varepsilon + 2M\bigl(1 - \Phi(A)\bigr)
     \end{aligned}
     $$
     이다.
   - (ii) 모든 양의 실수 $\varepsilon$에 대하여 (i)의 가정을 만족하는 자연수 $r$와 실수 $s_0, \dots, s_r$이 있다.
:::

:::english
The standard normal density function $\varphi$ is that of the entry on the standard normal density, and the standard normal distribution function $\Phi$ is that of the entry on it. Bounded real functions are those of the entry on bounded functions, and continuous functions those of the entry on continuous functions. $\int_{-\infty}^{\infty}$ is that of the entry on integrals improper at both ends, and finite sums are those of the entry on finite sums of real numbers.

**Mean against the standard normal density.** Let $h : \mathbb{R} \to \mathbb{R}$ be a bounded continuous function. By (1) below the improper integral over $\mathbb{R}$ of the function whose value at $x$ is $h(x)\varphi(x)$ converges. Its value
$$
\int_{-\infty}^{\infty} h(x)\,\varphi(x)\,dx
$$
is called the **mean of $h$ against the standard normal density** and is abbreviated to $\int h\varphi$. The abbreviation is used only when $h$ is a bounded continuous function and the integral is over all of $\mathbb{R}$. The word "mean" is a name for this integral, not the expectation of a random variable.

The following hold, where $h$, $g : \mathbb{R} \to \mathbb{R}$ are bounded continuous functions and $k$, $a$, $b$ are real numbers.

1. (Convergence and size) The improper integral $\int_{-\infty}^{\infty} h(x)\varphi(x)\,dx$ converges. If a real number $M$ satisfies $|h(x)| \le M$ for every real $x$, then $\bigl|\int h\varphi\bigr| \le M$.
2. (Linearity and monotonicity) $kh$, $h + g$, $h - g$ are also bounded continuous functions, and
   $$
   \begin{gathered}
   \int (kh)\varphi = k\int h\varphi, \\
   \int (h + g)\varphi = \int h\varphi + \int g\varphi, \\
   \int (h - g)\varphi = \int h\varphi - \int g\varphi.
   \end{gathered}
   $$
   If $h$ is the constant function with value $k$, then $\int h\varphi = k$. If $h(x) \le g(x)$ for every real $x$, then $\int h\varphi \le \int g\varphi$.
3. (Comparison with the distribution function) Suppose $0 \le h(x) \le 1$ for every real $x$.
   - (i) If $h(x) = 1$ for every real $x$ with $x \le a$, then $\Phi(a) \le \int h\varphi$.
   - (ii) If $h(x) = 0$ for every real $x$ with $b \le x$, then $\int h\varphi \le \Phi(b)$.
4. (Approximation by a grid) Let $A$ be a positive real number, and let a real number $M$ satisfy $|h(x)| \le M$ for every real $x$.
   - (i) Let $r$ be a natural number and $\varepsilon$ a real number $\ge 0$, let real numbers $s_0, s_1, \dots, s_r$ satisfy $-A = s_0 < s_1 < \cdots < s_r = A$, and suppose that $|h(x) - h(s_i)| \le \varepsilon$ for every $i$ with $1 \le i \le r$ and every real $x$ with $s_{i-1} \le x \le s_i$. Then
     $$
     \begin{aligned}
     &\Bigl| \int h\varphi - \sum_{i=1}^{r} h(s_i) \\
     &\qquad \cdot \bigl(\Phi(s_i) - \Phi(s_{i-1})\bigr) \Bigr| \\
     &\quad \le \varepsilon + 2M\bigl(1 - \Phi(A)\bigr).
     \end{aligned}
     $$
   - (ii) For every positive real number $\varepsilon$ there are a natural number $r$ and real numbers $s_0, \dots, s_r$ satisfying the assumptions of (i).
:::

## 직관

표준정규 밀도함수 아래의 넓이는 $1$입니다. 그래서 $\int h\varphi$는 $h$의 값들을 무게 $\varphi(x)$로 섞은 평균처럼 움직입니다. 상수함수의 평균은 그 상수이고, 값이 모두 $-M$과 $M$ 사이에 있으면 평균도 그 사이에 있습니다. $0$ 근처의 값은 크게, $0$에서 먼 값은 작게 셉니다.

(3)은 이 평균이 $\Phi$와 어떻게 이어지는지 말합니다. $h$가 $a$까지 $1$이다가 $b$부터 $0$으로 내려가 있는 함수이면, 그 평균은 "$a$까지의 넓이"보다 작지 않고 "$b$까지의 넓이"보다 크지 않습니다.

(4)는 거꾸로 $\Phi$의 값 몇 개만으로 평균을 어림합니다. $[-A, A]$를 짧은 조각으로 나누고, 조각마다 $h$를 오른쪽 끝에서의 값 하나로 바꾸면, 조각의 넓이 $\Phi(s_i) - \Phi(s_{i-1})$에 그 값을 곱해 더한 것이 됩니다. 오차는 두 곳에서 생깁니다. 조각 안에서 $h$가 달라지는 만큼($\varepsilon$ 이하)과, $[-A, A]$ 바깥을 버린 만큼(바깥의 넓이 $2(1 - \Phi(A))$에 $M$을 곱한 것 이하)입니다.

## 증명

:::idea
$|h(x)\varphi(x)| \le M\varphi(x)$이므로 비교 판정법으로 수렴한다. (3)과 (4)는 적분을 $a$, $b$ 또는 $-A$, $s_1$, …, $A$에서 나누고 조각마다 비교한다.
:::

:::hint
(4)의 조각 $[s_{i-1}, s_i]$에서는 $h(x)\varphi(x)$와 $h(s_i)\varphi(x)$의 차를 $\varepsilon\varphi(x)$로 누르세요.
:::

:::proof
$x$에서의 값이 $h(x)\varphi(x)$인 함수를 $h\varphi$로 쓴다. 표준정규 밀도함수는 미분가능하므로 연속이고([[standard-normal-density|표준정규 밀도함수]]의 (3)과 [[differentiable-implies-continuous|미분가능하면 연속이다]]의 (2)), [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 $h\varphi$는 연속함수이다. 따라서 [[improper-integral|이상적분]]의 (1)의 (iii)에 의해 $h\varphi$는 $\mathbb{R}$과 그 부분집합인 모든 구간에서 국소 적분가능하다.

**1의 증명.** $h$가 유계이므로 모든 $x$에서 $|h(x)| \le M$인 실수 $M$이 있다. 이런 $M$을 아무것이나 잡으면 $0 < \varphi(x)$이므로 모든 $x$에서 $|h(x)\varphi(x)| \le M\varphi(x)$이다. 표준정규 밀도함수의 (2)와 [[properties-of-improper-integrals|이상적분의 성질]]의 (6)의 (i)에 의해 $M\varphi$의 $\mathbb{R}$ 위의 이상적분은 수렴하고 값은 $M$이다. [[comparison-test-for-improper-integrals|이상적분의 비교 판정법]]의 (5)에 의해 $h\varphi$의 이상적분도 수렴하고 그 크기는 $M$ 이하이다.

**2의 증명.** $kh$, $h + g$, $h - g$는 [[bounded-function]]의 (5)와 연속함수의 합·곱·몫의 (3)에 의해 유계인 연속함수이다. $(kh)\varphi = k(h\varphi)$, $(h \pm g)\varphi = h\varphi \pm g\varphi$이므로 세 등식은 이상적분의 성질의 (6)의 (i)이다. $h$가 값이 $k$인 상수함수이면 $h\varphi = k\varphi$이고, 같은 진술과 표준정규 밀도함수의 (2)에 의해 $\int h\varphi = k \cdot 1$이다. $h(x) \le g(x)$이면 $0 < \varphi(x)$이므로 $h(x)\varphi(x) \le g(x)\varphi(x)$이고, 단조성도 같은 진술의 끝 문장이다.

**나누기.** 실수 $d$를 하나 잡으면, [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 정의와 그 항목의 (1)에 의해 $\int_{-\infty}^{d} h(x)\varphi(x)\,dx$와 $\int_{d}^{\infty} h(x)\varphi(x)\,dx$가 수렴하고 그 합이 $\int h\varphi$이다. 실제로 이상적분이 수렴하므로 두 조각이 수렴하는 나누는 점이 있고, 그 항목의 (1)에 의해 나누는 점을 $d$로 바꾸어도 된다. 이것을 (나누기)라 하자.

**3의 증명.** 가정에 의해 모든 $x$에서 $0 \le h(x)\varphi(x) \le \varphi(x)$이다.

(i) $d = a$로 나눈다. $x \le a$이면 $h(x)\varphi(x) = \varphi(x)$이므로 $\int_{-\infty}^{a} h(x)\varphi(x)\,dx = \Phi(a)$이다. $h(x)\varphi(x) \ge 0$이므로 이상적분의 성질의 (3)에 의해 $\int_{a}^{\infty} h(x)\varphi(x)\,dx \ge 0$이다. 더하면 $\int h\varphi \ge \Phi(a)$이다.

(ii) $d = b$로 나눈다. $b \le x$이면 $h(x)\varphi(x) = 0$이므로 $\int_{b}^{\infty} h(x)\varphi(x)\,dx = 0$이다. 이상적분의 성질의 (5)에 의해 단조성 (3)은 $(-\infty, b]$에서도 성립하므로 $\int_{-\infty}^{b} h(x)\varphi(x)\,dx \le \int_{-\infty}^{b} \varphi(x)\,dx = \Phi(b)$이다. 더하면 $\int h\varphi \le \Phi(b)$이다.

**4의 증명.** (i) $d = -A$로 나누고, $\int_{-A}^{\infty}$를 이상적분의 (5)로 $A$에서 다시 나누면
$$
\begin{aligned}
\int h\varphi &= \int_{-\infty}^{-A} h(x)\varphi(x)\,dx \\
&\quad + \int_{-A}^{A} h(x)\varphi(x)\,dx \\
&\quad + \int_{A}^{\infty} h(x)\varphi(x)\,dx
\end{aligned}
$$
이다. $|h(x)\varphi(x)| \le M\varphi(x)$이므로 비교 판정법의 (2)와 (4), 이상적분의 성질의 (1)과 (5)에 의해 첫째 적분의 크기는 $M\Phi(-A)$ 이하이고, 셋째 적분의 크기는 $M\int_A^\infty \varphi(x)\,dx$ 이하이다. [[standard-normal-cumulative-function|표준정규 누적함수]]의 (1)과 (3)에 의해 $\int_A^\infty \varphi(x)\,dx = 1 - \Phi(A) = \Phi(-A)$이므로 두 크기의 합은 $2M(1 - \Phi(A))$ 이하이다.

가운데 적분. $\{s_0, \dots, s_r\}$은 $[-A, A]$의 분할이고 그 $i$번째 점은 $s_i$이다([[partition-of-an-interval]]의 (5)). [[additivity-of-the-integral|적분의 구간 덧셈]]의 (3)에 의해 $\int_{-A}^{A} h(x)\varphi(x)\,dx = \sum_{i=1}^{r} \int_{s_{i-1}}^{s_i} h(x)\varphi(x)\,dx$이다. 표준정규 누적함수의 (2)에 의해 $\Phi(s_i) - \Phi(s_{i-1}) = \int_{s_{i-1}}^{s_i} \varphi(x)\,dx$이므로, [[linearity-of-the-integral|적분의 선형성]]의 (4)와 [[monotonicity-of-the-integral|적분의 단조성]]의 (5), (3)에 의해
$$
\begin{aligned}
&\Bigl| \int_{s_{i-1}}^{s_i} h(x)\varphi(x)\,dx \\
&\qquad - h(s_i)\bigl(\Phi(s_i) - \Phi(s_{i-1})\bigr) \Bigr| \\
&= \Bigl| \int_{s_{i-1}}^{s_i} \bigl(h(x) - h(s_i)\bigr)\varphi(x)\,dx \Bigr| \\
&\le \int_{s_{i-1}}^{s_i} |h(x) - h(s_i)|\,\varphi(x)\,dx \\
&\le \varepsilon\,\bigl(\Phi(s_i) - \Phi(s_{i-1})\bigr)
\end{aligned}
$$
이다. $i$에 대하여 더하고 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (1), (3), (5)와 [[telescoping-sum|망원 합]]의 (1)을 쓰면, 가운데 적분과 진술의 합의 차의 크기는 $\varepsilon(\Phi(A) - \Phi(-A))$ 이하이다. 표준정규 누적함수의 (5)에 의해 $0 < \Phi(-A)$, $\Phi(A) < 1$이므로 이것은 $\varepsilon$ 이하이다. 바깥의 두 적분과 합치면 [[triangle-inequality|삼각부등식]]에 의해 결론을 얻는다.

(ii) 양의 실수 $\varepsilon$이 주어졌다고 하자. $h$를 $[-A, A]$로 제한한 것은 [[continuous-on-closed-interval-is-uniformly-continuous|고르게 연속]]이므로(그 항목의 (2)), 양의 실수 $\delta$가 있어 $x$, $w \in [-A, A]$이고 $|x - w| < \delta$이면 $|h(x) - h(w)| < \varepsilon$이다. [[uniform-partition|균등 분할]]의 (2)에 의해 $2A/r < \delta$인 자연수 $r$가 있다. $s_i = -A + 2Ai/r$($0 \le i \le r$)로 두면 $-A = s_0 < \cdots < s_r = A$이고, $s_{i-1} \le x \le s_i$이면 $|x - s_i| \le 2A/r < \delta$이므로 $|h(x) - h(s_i)| \le \varepsilon$이다.
:::

## 예시와 반례

:::example[1 에서 자른 절댓값의 평균]
$h(x) = \min\{|x|, 1\}$은 연속이고 $0 \le h(x) \le 1$입니다. $\varphi'(x) = -x\varphi(x)$이므로 $\int_0^1 x\varphi(x)\,dx = \varphi(0) - \varphi(1)$이고, $1 \le x$에서는 $h(x) = 1$이므로 $\int_0^\infty h(x)\varphi(x)\,dx = \varphi(0) - \varphi(1) + 1 - \Phi(1)$입니다. 왼쪽 반은 $-\varphi$ 대신 $\varphi$를 원시함수로 써서 $\int_{-1}^0 (-x)\varphi(x)\,dx = \varphi(0) - \varphi(-1)$이고, $x \le -1$에서는 $\Phi(-1) = 1 - \Phi(1)$이므로 오른쪽 반과 같습니다. 따라서
$$
\begin{aligned}
\int h\varphi &= 2\bigl(\varphi(0) - \varphi(1)\bigr) \\
&\quad + 2\bigl(1 - \Phi(1)\bigr)
\end{aligned}
$$
이고, 이 값은 약 $0.6313$입니다. (1)이 말하는 대로 $1$ 이하입니다.
:::

:::counterexample[유계가 아니어서 적분이 발산하는 연속함수]
$h(x) = \exp(x^2/2)$은 연속이지만 유계가 아닙니다. $h(x)\varphi(x) = 1/\sqrt{2\pi}$는 상수이므로 $\int_0^d h(x)\varphi(x)\,dx = d/\sqrt{2\pi}$는 $d$가 커질 때 어떤 실수로도 수렴하지 않습니다. 이 $h$에는 $\int h\varphi$를 정의하지 않습니다. 유계라는 가정은 수렴을 보장하려고 둔 것이고, 유계가 아니어도 적분이 수렴하는 함수는 있습니다. 예를 들어 $x\varphi(x)$의 적분은 $0$으로 수렴합니다([[gaussian-moments|표준정규 밀도함수의 적률]]). 다만 그런 $h$에는 줄임 $\int h\varphi$를 쓰지 않습니다.
:::

:::counterexample[뛰는 함수는 이 정의의 h 가 아니다]
$x \le 0$이면 $1$, $0 < x$이면 $0$인 함수는 $0$에서 연속이 아니므로 위의 정의에 들지 않습니다. 이 함수와 $\varphi$의 곱의 적분은 수렴하고 값은 $\Phi(0) = 1/2$이지만, 이것은 $\Phi$의 값으로 쓰면 되고 새 이름이 필요하지 않습니다. (3)은 이런 뛰는 함수를 연속함수 두 개로 위아래에서 끼울 때 쓸 수 있는 부등식입니다.
:::

## 확인 질문

:::check[상수함수에 (4)를 쓰면 어림의 오차는 정확히 얼마인가?]
$h$의 값이 $k$이면 $\varepsilon = 0$, $M = |k|$로 둘 수 있습니다. $\int h\varphi = k$이고 합은 망원 합으로 $k(\Phi(A) - \Phi(-A)) = k(2\Phi(A) - 1)$이므로, 차의 크기는 $|k|\,(2 - 2\Phi(A)) = 2|k|(1 - \Phi(A))$입니다. (4)의 오른쪽과 같으므로 이 경우에는 등호가 성립합니다. 상수함수의 오차는 모두 $[-A, A]$ 바깥을 버린 데서 나옵니다.
:::

:::check[a 까지 1 이고 a 부터 0 인 연속함수가 있는가?]
없습니다. (3)의 (i)과 (ii)를 같은 수 $a = b$로 함께 쓰려면 $h(a) = 1$이면서 $h(a) = 0$이어야 합니다. 두 가정을 함께 만족하는 $h$가 있으려면 $a < b$여야 하고, 그때 $\int h\varphi$는 $\Phi(a)$와 $\Phi(b)$ 사이에 있습니다. $b$를 $a$에 가깝게 잡으면 $\Phi(b) - \Phi(a) \le (b - a)/\sqrt{2\pi}$이므로 그 사이는 좁아집니다.
:::
