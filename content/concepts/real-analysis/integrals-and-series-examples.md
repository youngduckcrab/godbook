---
title: 이상적분과 급수의 비교의 예
title_en: Examples Comparing Improper Integrals and Series
aliases: [로그가 든 급수의 판정, n(ln n)^p 의 급수, n e^(−n) 의 급수]
kind: proposition
field: real-analysis
msc: ["40A05", "26A42"]
level: undergrad
summary: 실수 p 에 대하여 2 부터 무한대까지의 x⁻¹(ln x)^(−p) 의 이상적분과 n ≥ 2 에서의 n⁻¹(ln n)^(−p) 의 급수는 정확히 p > 1 일 때 수렴하고, 그때 급수의 합을 이상적분의 값으로 위아래에서 누른다. 1 부터 무한대까지의 x exp(−x) 의 이상적분이 2 exp(−1) 이고 n exp(−n) 의 급수의 합이 2 exp(−1) 과 3 exp(−1) 사이에 있다는 것도 보인다.
requires: [real-number-arithmetic, order-properties-of-reals, unbounded-interval-notation, linearity-of-series, sum-of-a-series, derivative-and-monotonicity, continuously-differentiable, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, real-power, fundamental-theorem-of-calculus-first-form, limit-at-infinity, function-diverges-to-infinity, limits-of-exponential-logarithm-and-powers, improper-integral, properties-of-improper-integrals, p-integrals, change-of-variables-in-improper-integrals, integral-test-with-improper-integrals]
proof: full
sources:
  - ref: lebl-basic-analysis
    loc: 5.5.1 소절 Integral test for series, Proposition 5.5.13, Example 5.5.14 (p.222–224); 2.5.7 소절 연습문제 2.5.3 e), 2.5.16 b)–d) (p.97, p.99)
    checked: original
    note: "(2)는 출처의 Proposition 5.5.13(p.222, 적분 판정)을 첫 번호 2 에 쓴 것이다. 연습문제 2.5.16(p.99)은 코시 응축 원리로 b) Σ_{n=2}^∞ 1/(n ln n), c) Σ_{n=2}^∞ 1/(n (ln n)²), d) Σ_{n=2}^∞ 1/(n (ln n)(ln ln n)²) 의 수렴을 판정하게 하고, (2)의 p = 1, p = 2 인 급수가 b), c)와 같은 급수이다. 예시 'p = 2 일 때의 어림'의 급수도 c)와 같다. 합을 적분의 값과 첫 항으로 위아래에서 누르는 것은 Example 5.5.14(p.223–224)가 1/n² 에 대해 하는 것과 같은 방법이다. 연습문제 2.5.3 e)(p.97)는 Σ_{n=1}^∞ n e^{−n²} 의 수렴을 묻고, (4)의 급수 Σ n exp(−n) 과 지수가 n² 인 것만 다르다."
  - ref: trench-real-analysis
    loc: "4.3 Infinite Series of Constants, Example 4.3.7, trench_real_analysis.tex:15080–15116; 3.4 Improper Integrals, 연습문제 3.4.5 (a), 3.4.9 (e), tex:12009–12012, 12056–12068; 4.4 Sequences and Series of Functions, Example 4.4.2, tex:17024–17051; 답(Answers to Selected Exercises), tex:39718"
    checked: original
    note: "출처의 Example 4.3.7(tex:15080–15116)은 Σ 1/(n (log n)^p) 가 p > 1 이면 수렴하고 0 < p ≤ 1 이면 발산한다는 것을 ∫_a^∞ dx/(x (log x)^p) 와 적분 판정법으로 보이고, p ≤ 0 이면 발산하는 Σ 1/n 과의 비교로 발산한다고 적는다. (1), (2)는 같은 진술을 첫 번호 2 에서 값의 어림과 함께 쓴 것이고, p < 0 을 비교로 다루는 것도 같은 방법이다. 출처는 이상적분을 'a 가 충분히 크면'이라고만 적고, (1)은 하한 2 에서 치환 u = ln x 로 값을 구한다. 연습문제 3.4.9 (e)(tex:12064)는 ∫_1^∞ dx/(x (log x)^p) 가 수렴하는 p 를 묻고, (1)은 같은 피적분함수를 하한 2 에서 본 것이다. 출처의 답(tex:39718)은 'none' 이다. 하한 1 에서는 log 1 = 0 이어서 1 쪽 끝도 이상이 되기 때문이고, 하한 2 에서 보는 (1)은 p > 1 에서 수렴한다. 연습문제 3.4.5 (a)(tex:12009–12012)는 ∫_0^∞ e^{−x} xⁿ dx 를 구하게 하고, (4)의 이상적분은 그 n = 1 인 피적분함수를 하한 1 에서 본 것이다. Example 4.4.2(tex:17024–17051)는 xⁿ e^{−nx} 의 도함수가 nx^{n−1}e^{−nx}(1 − x) 라는 것에서 [0, ∞) 위의 최댓값이 x = 1 에서의 e^{−n} 이라고 적고, 그 n = 1 인 함수가 (4)의 x exp(−x) 이다. 확인 질문 '0 이상에서 정의된 x exp(−x) 는 단조감소인가?'는 그 예의 n = 1 과 같은 사실을 묻는다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 적분 판정법의 시작점을 자연수로 좁혔고, 감마함수의 정의역을 (0, ∞) 로 두어 x ≤ 0 에서의 발산을 증명했다"
added: 2026-11-29
---

:::statement
$\mathbb{R}_{>0}$과 $\ln$은 [[natural-logarithm]], $\exp$는 [[exponential-function]], 양수의 실수 거듭제곱 $x^r$은 [[real-power]]의 것이다. 유계가 아닌 구간의 기호 $[a, \infty)$는 [[unbounded-interval-notation|유계가 아닌 구간의 기호]]의 것이고, 국소 적분가능, 이상적분과 그 기호, 이상적분이 $\infty$로 발산한다는 것은 [[improper-integral|이상적분]]의 것이다. "$n \ge m$에서 정해진 항 $t_n$의 급수"와 그 합 $\sum_{n=m}^{\infty} t_n$은 [[sum-of-a-series|급수의 합의 기호]]의 것이고, 단조감소는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이다. 아래에서 $p$는 실수이다. $2 \le x$이면 [[natural-logarithm]]의 (3)에 의해 $0 < \ln x$이므로 $(\ln x)^{-p}$가 정해진다.

아래에서 $h(x) = x^{-1} (\ln x)^{-p}$로 정한 $h : [2, \infty) \to \mathbb{R}$를 생각한다. $x(\ln x)^p$로 나눈 것은 $x^{-1}(\ln x)^{-p}$를 곱한 것과 같다.

1. (로그가 든 이상적분) $\int_2^\infty x^{-1} (\ln x)^{-p}\,dx$는 정확히 $1 < p$일 때 수렴하고, 그때
   $$
   \int_2^\infty \frac{dx}{x (\ln x)^p} = \frac{(\ln 2)^{1-p}}{p - 1}
   $$
   이다. $p \le 1$이면 이 이상적분은 $\infty$로 발산한다.
2. (로그가 든 급수) $n \ge 2$에서 정해진 항 $n^{-1} (\ln n)^{-p}$의 급수는 정확히 $1 < p$일 때 수렴하고, 그때
   $$
   \begin{aligned}
   &\frac{(\ln 2)^{1-p}}{p - 1} \\
   &\quad \le \sum_{n=2}^{\infty} \frac{1}{n (\ln n)^p} \\
   &\quad \le \frac{1}{2 (\ln 2)^p} + \frac{(\ln 2)^{1-p}}{p - 1}
   \end{aligned}
   $$
   이다.
3. (단조감소) $0 \le p$이면 $h$는 단조감소이고 값이 양수이다.
4. ($n \exp(-n)$의 급수) $\int_1^\infty x \exp(-x)\,dx$는 수렴하고 그 값은 $2 \exp(-1)$이다. $n$번째 항이 $n \exp(-n)$인 수열의 급수는 수렴하고
   $$
   \begin{aligned}
   2 \exp(-1) &\le \sum_{n=1}^{\infty} n \exp(-n) \\
   &\le 3 \exp(-1)
   \end{aligned}
   $$
   이다. 특히 $\tfrac23 < \sum_{n=1}^{\infty} n \exp(-n) < \tfrac43$이다.
:::

:::english
$\mathbb{R}_{>0}$ and $\ln$ are those of the entry on the natural logarithm, $\exp$ is that of the entry on the exponential function, and the real power $x^r$ of a positive number is that of the corresponding entry. The notation $[a, \infty)$ for an unbounded interval is that of the corresponding entry, and local integrability, the improper integral and its notation, and an improper integral diverging to $\infty$ are those of the entry on improper integrals. "The series of the terms $t_n$ defined for $n \ge m$" and its sum $\sum_{n=m}^{\infty} t_n$ are those of the entry on the notation for the sum of a series, and monotone decreasing is that of the entry on derivatives and monotonicity. Below, $p$ is a real number. If $2 \le x$ then $0 < \ln x$ by item (3) of the entry on the natural logarithm, so $(\ln x)^{-p}$ is defined.

Below, consider $h : [2, \infty) \to \mathbb{R}$ defined by $h(x) = x^{-1} (\ln x)^{-p}$. Dividing by $x(\ln x)^p$ is the same as multiplying by $x^{-1}(\ln x)^{-p}$.

1. (An improper integral with a logarithm) $\int_2^\infty x^{-1} (\ln x)^{-p}\,dx$ converges exactly when $1 < p$, and in that case
   $$
   \int_2^\infty \frac{dx}{x (\ln x)^p} = \frac{(\ln 2)^{1-p}}{p - 1} .
   $$
   If $p \le 1$, this improper integral diverges to $\infty$.
2. (A series with a logarithm) The series of the terms $n^{-1} (\ln n)^{-p}$ defined for $n \ge 2$ converges exactly when $1 < p$, and in that case
   $$
   \begin{aligned}
   &\frac{(\ln 2)^{1-p}}{p - 1} \\
   &\quad \le \sum_{n=2}^{\infty} \frac{1}{n (\ln n)^p} \\
   &\quad \le \frac{1}{2 (\ln 2)^p} + \frac{(\ln 2)^{1-p}}{p - 1} .
   \end{aligned}
   $$
3. (Monotone decreasing) If $0 \le p$, then $h$ is monotone decreasing with positive values.
4. (The series of $n \exp(-n)$) $\int_1^\infty x \exp(-x)\,dx$ converges and its value is $2 \exp(-1)$. The series of the sequence whose $n$th term is $n \exp(-n)$ converges, and
   $$
   \begin{aligned}
   2 \exp(-1) &\le \sum_{n=1}^{\infty} n \exp(-n) \\
   &\le 3 \exp(-1) .
   \end{aligned}
   $$
   In particular $\tfrac23 < \sum_{n=1}^{\infty} n \exp(-n) < \tfrac43$.
:::

## 직관

급수의 항을 식으로 더할 수 없을 때, 같은 식의 함수를 적분하면 값을 얻을 수 있는 경우가 많습니다. $x^{-1}(\ln x)^{-p}$는 $u = \ln x$로 치환하면 $u^{-p}$가 되어 4단원의 p-적분으로 돌아가고, $\int_1^\infty x \exp(-x)\,dx$는 부분적분으로 값을 구할 수 있습니다. 함수가 $0$ 이상이고 단조감소이면, 적분 판정법은 그 이상적분의 값을 급수의 합의 아래쪽 어림으로, 거기에 첫 항을 더한 것을 위쪽 어림으로 줍니다.

$n^{-1}$의 급수는 발산하고, 양수 $\varepsilon$마다 $n^{-1-\varepsilon}$의 급수는 수렴합니다. (1)과 (2)는 $n^{-1}$에 거듭제곱 대신 로그의 거듭제곱 $(\ln n)^{-p}$를 곱한 급수를 봅니다. 치환 $u = \ln x$가 $x^{-1}\,dx$를 $du$로 바꾸므로 판정은 $u^{-p}$의 p-적분과 같아지고, 그래서 경계가 다시 $p = 1$입니다. 비유하자면 같은 길을 눈금이 다른 자로 재는 것과 같아서, 눈금을 바꾸어도 "길에 끝이 있는가"라는 답, 곧 수렴하는지는 바뀌지 않습니다. 비유가 맞지 않는 곳은 값입니다. 자의 눈금을 바꾸면 잰 수가 달라지지만, 치환은 이상적분의 값을 바꾸지 않고 피적분함수와 하한을 $u^{-p}$와 $\ln 2$로 바꿀 뿐입니다.

## 증명

:::idea
(1)은 치환 $u = \ln x$로 p-적분에 옮긴다. (2)는 $0 \le p$이면 피적분함수가 단조감소이므로((3)) 첫 번호 $2$의 적분 판정법을 쓰고, $p < 0$이면 피적분함수가 단조감소가 아닐 수 있으므로 $p = 0$인 경우와 비교한다. (4)는 부분적분으로 이상적분을 구하고 적분 판정법을 쓴다.
:::

:::hint
$\varphi = \ln$을 $[2, \infty)$에 제한하면 순증가이고 오른쪽 끝에서 $\infty$로 발산하며, $\varphi'(x) = x^{-1}$입니다.
:::

:::hint
$x \exp(-x)$가 $1$ 이상에서 단조감소라는 것은 $1 + t \le \exp(t)$와 $1 \le x$로 $y \le x \exp(y - x)$를 보이면 됩니다.
:::

:::proof
"치환 (1)"처럼 쓴 것은 [[change-of-variables-in-improper-integrals|이상적분의 치환]]의 번호이고, "판정법 (3)"은 [[integral-test-with-improper-integrals|이상적분으로 쓴 적분 판정법]]의 번호, "로그 (3)"은 [[natural-logarithm]]의 번호, "거듭제곱 (6)"은 [[real-power]]의 번호, "순서 성질 (6)"은 [[order-properties-of-reals]]의 번호이다.

**1의 증명.** $I = [2, \infty)$, $a = \ln 2$, $J = [\ln 2, \infty)$로 두고 $\varphi = \ln|_I$라 하자. 로그 (2)와 [[continuously-differentiable]]의 (2)에 의해 $\varphi$는 연속미분가능하고 $\varphi'(x) = x^{-1}$이며, 로그 (3)에 의해 순증가이고 $\varphi(2) = \ln 2$이다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (2)에 의해 $\ln$은 $\infty$에서 $\infty$로 발산하고, $I$는 위로 유계가 아니므로([[unbounded-interval-notation|유계가 아닌 구간의 기호]]의 (2)의 (i)) [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (1)의 (vi)에 의해 $\varphi$도 $\infty$에서 $\infty$로 발산하며, [[improper-integral|이상적분]]의 (6)의 (ii)에 의해 $\varphi$는 $I$의 오른쪽 끝에서 $\infty$로 발산한다.

로그 (6)에 의해 $0 < 2^{-1} < \ln 2$이므로 $J \subseteq \mathbb{R}_{>0}$이다. $v(u) = u^{-p}$로 정한 $v : \mathbb{R}_{>0} \to \mathbb{R}$는 거듭제곱 (7)의 (ii)에 의해 연속미분가능하므로, [[continuously-differentiable]]의 (2), (1)에 의해 $g = v|_J$는 연속함수이다. 치환 (1)을 $c = 2$, $d = \infty$, $b = \infty$와 이 $\varphi$, $g$에 쓰면, $\int_{\ln 2}^\infty u^{-p}\,du$가 수렴하는 것은 정확히 $\int_2^\infty g(\varphi(x))\,\varphi'(x)\,dx$가 수렴할 때이고 그때 두 값이 같으며, 한쪽이 $\infty$로 발산하는 것은 정확히 다른 쪽이 그럴 때이다. 여기서 $g(\varphi(x))\,\varphi'(x) = (\ln x)^{-p} x^{-1} = h(x)$이다([[real-number-arithmetic]]의 (K1)). [[p-integrals|p-적분]]의 (1)을 양수 $a = \ln 2$에 쓰면 $\int_{\ln 2}^\infty u^{-p}\,du$는 정확히 $1 < p$일 때 수렴하고 그 값은 $(\ln 2)^{1-p}/(p - 1)$이며, $p \le 1$이면 $\infty$로 발산한다. 따라서 (1)이 성립한다. 진술 첫머리의 "나눈 것은 곱한 것과 같다"는 거듭제곱 (4)의 (ii), (iv)에 의해 $\bigl(x(\ln x)^p\bigr)^{-1} = x^{-1}\bigl((\ln x)^p\bigr)^{-1} = x^{-1}(\ln x)^{-p}$인 것이다.

(2)의 증명이 (3)을 쓰므로 (3)을 먼저 보인다.

**3의 증명.** $0 \le p$이고 $2 \le x < y$라 하자. 로그 (3)에 의해 $0 < \ln x < \ln y$이고, 거듭제곱 (6)의 (ii)에 의해($p = 0$이면 두 값이 모두 $1$) $(\ln x)^p \le (\ln y)^p$이며, 거듭제곱 (4)의 (i)에 의해 이 둘은 양수이다. 순서 성질 (4)의 (i), (iii)에 의해 $0 < x (\ln x)^p \le x (\ln y)^p < y (\ln y)^p$이고, 순서 성질 (6)의 (ii)와 진술 첫머리의 "나눈 것은 곱한 것과 같다"에 의해 $0 < h(y) < h(x)$이다. 곧 $h$는 순감소, 따라서 단조감소이고 값이 양수이다.

**2의 증명.** 먼저 $0 \le p$라 하자. (3)에 의해 $h$는 판정법의 가정을 $k = 2$로 만족하고, $2$ 이상인 정수 $n$에서 $h(n) = n^{-1}(\ln n)^{-p}$이다. 판정법 (3)에 의해 이 급수가 수렴하는 것은 정확히 $\int_2^\infty h$가 수렴할 때, 곧 (1)에 의해 $1 < p$일 때이고, 그때 $h(2) = 2^{-1}(\ln 2)^{-p} = \bigl(2(\ln 2)^p\bigr)^{-1}$과 (1)의 값을 판정법 (3)의 부등식에 넣으면 진술의 부등식이 된다.

이제 $p < 0$이라 하자. 그러면 $1 < p$가 아니므로 급수가 발산한다는 것을 보이면 된다. $C = (\ln 2)^{-p}$로 두면 거듭제곱 (4)의 (i)에 의해 $0 < C$이다. $2 \le n$이면 로그 (3)에 의해 $\ln 2 \le \ln n$이고, $0 < -p$이므로 거듭제곱 (6)의 (ii)에 의해 $C \le (\ln n)^{-p}$이며, $0 < n^{-1}$이므로 순서 성질 (4)의 (i), (iii)에 의해 $0 < C\,n^{-1} \le n^{-1}(\ln n)^{-p}$이다. 앞 문단을 $p = 0$에 쓰면($(\ln n)^0 = 1$, 거듭제곱 (1)) $n \ge 2$에서 정해진 항 $n^{-1}$의 급수는 발산한다. $C\,n^{-1}$의 급수가 수렴한다면, 그 1부터 다시 번호 붙인 수열([[sum-of-a-series|급수의 합의 기호]]의 정의)에 [[linearity-of-series|급수의 선형성]]의 (2)를 상수 $C^{-1}$로 써서 $n^{-1}$의 급수가 수렴하게 되므로, $C\,n^{-1}$의 급수는 발산한다. $n^{-1}(\ln n)^{-p}$의 급수가 수렴한다면 급수의 합의 기호의 (4)의 (iii)에 의해 $C\,n^{-1}$의 급수도 수렴하게 되므로, $n^{-1}(\ln n)^{-p}$의 급수는 발산한다.

**4의 증명.** $J = [1, \infty)$ 위의 $f(x) = x \exp(-x)$를 생각하자.

*단조감소.* $1 \le x < y$라 하자. $t = y - x$로 두면 $0 < t$이고 $1 \le x$이므로 순서 성질 (4)의 (iii)에 의해 $t \le xt$이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $1 + t \le \exp(t)$이므로
$$
\begin{aligned}
y &= x + t \le x + xt \\
&= x(1 + t) \le x \exp(t)
\end{aligned}
$$
이다(순서 성질 (2)의 (i), (4)의 (iii)). [[exponential-function|지수함수]]의 (1)에 의해 $0 < \exp(-y)$이므로 양변에 곱하고 덧셈 법칙의 (1)을 쓰면 $y \exp(-y) \le x \exp(t - y) = x \exp(-x)$이다. 곧 $f$는 단조감소이고, $0 < x$, $0 < \exp(-x)$이므로 값이 양수이다.

*이상적분.* $u(x) = x$, $v(x) = -\exp(-x)$로 정한 $u$, $v : J \to \mathbb{R}$를 생각하자. [[continuously-differentiable]]의 (4)에 의해 $u$는 연속미분가능하고 $u' = 1$이다. 같은 항목의 (4)(일차함수 $-x$), (5)(합성), (3)(상수배 $-1$)과 지수함수의 (3)에 의해 $v$는 연속미분가능하고 $v'(x) = -\exp(-x) \cdot (-1) = \exp(-x)$이다. 그러면 $u v' = f$이고 $u' v(x) = -\exp(-x)$이다.

$u v(x) = -x\exp(-x)$이다. 지수·로그·거듭제곱의 극한의 (6)을 $p = 1$로 쓰면 $\mathbb{R}_{>0}$ 위의 $x^1 \exp(-x) = x \exp(-x)$(거듭제곱 (1))는 $\infty$에서 $0$으로 수렴하고, [[limit-at-infinity|무한대에서의 극한]]의 (6)의 (ii)로 $J$에 제한한 뒤 무한대로 발산하는 함수의 (12)의 (ii)를 $-1$배에 쓰면 $uv$는 $\infty$에서 $0$으로 수렴한다. 이상적분 (2)의 (ii)에 의해 $uv$는 $J$의 오른쪽 끝에서 $0$으로 수렴한다.

[[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)를 $v$에 쓰면 $\int_1^x \exp(-t)\,dt = v(x) - v(1) = \exp(-1) - \exp(-x)$이다. 같은 극한 항목의 (6)을 $a = 1$로 쓰면 $\exp(-x)$는 $\infty$에서 $0$으로 수렴하고, 무한대에서의 극한의 (6)의 (ii)와 무한대로 발산하는 함수의 (12)의 (i), (ii)에 의해 $\exp(-1) - \exp(-x)$는 $J$ 위에서 $\infty$에서 $\exp(-1)$로 수렴한다. 이상적분 (2)의 (ii)에 의해 $\int_1^\infty \exp(-x)\,dx = \exp(-1)$이고, [[properties-of-improper-integrals|이상적분의 성질]]의 (1)에 의해 $\int_1^\infty u' v = -\exp(-1)$이다. 이상적분의 성질의 (4)를 $K = 0$으로 쓰면 $\int_1^\infty u v'$은 수렴하고
$$
\begin{aligned}
&\int_1^\infty x \exp(-x)\,dx \\
&\quad = 0 - u(1)\,v(1) - \bigl(-\exp(-1)\bigr) \\
&\quad = \exp(-1) + \exp(-1) \\
&\quad = 2 \exp(-1)
\end{aligned}
$$
이다.

*급수.* $f$는 판정법의 가정을 $k = 1$로 만족하고 $f(n) = n \exp(-n)$, $f(1) = \exp(-1)$이다. 판정법 (3)에 의해 급수는 수렴하고 $2\exp(-1) \le \sum_{n=1}^{\infty} n\exp(-n) \le \exp(-1) + 2\exp(-1) = 3\exp(-1)$이다. 마지막으로 $e = \exp(1)$이라 하면 거듭제곱 (5)에 의해 $\exp(-1) = e^{-1}$이고, 거듭제곱 (2)에 의해 이것은 $e$의 역수이며, 거듭제곱 (8)에 의해 $9/4 < e < 3$이므로 순서 성질 (6)의 (ii)에 의해 $1/3 < \exp(-1) < 4/9$이다. 따라서 $2/3 < 2\exp(-1)$이고 $3\exp(-1) < 4/3$이다. $\blacksquare$
:::

## 예시와 반례

:::example[p = 2 일 때의 어림]
(2)를 $p = 2$에 쓰면 $(\ln 2)^{1-2} = (\ln 2)^{-1}$이고 $p - 1 = 1$이므로
$$
\begin{aligned}
(\ln 2)^{-1} &\le \sum_{n=2}^{\infty} \frac{1}{n (\ln n)^2} \\
&\le \frac{1}{2 (\ln 2)^2} + (\ln 2)^{-1}
\end{aligned}
$$
입니다. [[natural-logarithm|자연로그]]의 (6)에 의해 $\tfrac12 < \ln 2 < 1$이므로, [[order-properties-of-reals]]의 (6)의 (ii)와 (7)의 (i)에 의해 $1 < (\ln 2)^{-1} < 2$이고 $\tfrac14 < (\ln 2)^2 < 1$, 곧 $\tfrac12 < \bigl(2(\ln 2)^2\bigr)^{-1} < 2$입니다([[real-power]]의 (1)로 $(\ln 2)^2$는 곱 $\ln 2 \cdot \ln 2$). 따라서 이 합은 $1$보다 크고 $4$보다 작습니다.
:::

:::counterexample[p = −1 일 때 단조감소가 아닌 피적분함수]
$p = -1$이면 $h$는 $h(x) = x^{-1} \ln x$입니다([[real-power]]의 (1)로 $(\ln x)^1 = \ln x$). $h(3) - h(2) = \tfrac{\ln 3}{3} - \tfrac{\ln 2}{2} = \tfrac{2\ln 3 - 3\ln 2}{6}$이고, [[laws-of-logarithm|로그의 성질]]의 (3)에 의해 $2\ln 3 = \ln 9$, $3 \ln 2 = \ln 8$이며 [[natural-logarithm|자연로그]]의 (3)에 의해 $\ln 8 < \ln 9$이므로 $h(2) < h(3)$입니다. 곧 $h$는 $[2, \infty)$에서 단조감소가 아니고, [[integral-test-with-improper-integrals|이상적분으로 쓴 적분 판정법]]을 $k = 2$로 바로 쓸 수 없습니다. (2)의 증명이 $p < 0$인 경우를 $p = 0$인 급수와의 비교로 따로 다루는 것은 이 때문입니다.
:::

## 확인 질문

:::check[n ≥ 3 에서 정해진 항 (n (ln n)²)⁻¹ 의 급수의 합은 (ln 3)⁻¹ 이상인가?]
그렇습니다. (3)을 $p = 2$에 쓰면 $h$는 $[2, \infty)$에서 단조감소이고 양수이므로 $[3, \infty)$로 제한한 것도 그렇습니다. [[change-of-variables-in-improper-integrals|이상적분의 치환]]의 (1)을 $[3, \infty)$로 제한한 $\ln$과 $c = 3$, $a = \ln 3$에 쓰고 [[p-integrals|p-적분]]의 (1)을 $a = \ln 3$, $p = 2$에 쓰면 $\int_3^\infty h = (\ln 3)^{1-2}/(2 - 1) = (\ln 3)^{-1}$이고, [[integral-test-with-improper-integrals|이상적분으로 쓴 적분 판정법]]의 (3)을 $k = 3$에 쓰면 $(\ln 3)^{-1} \le \sum_{n=3}^{\infty} \bigl(n(\ln n)^2\bigr)^{-1}$입니다.
:::

:::check[0 이상에서 정의된 x exp(−x) 는 단조감소인가?]
아닙니다. $f(x) = x\exp(-x)$를 $0$ 이상의 실수 위에서 보면 $f(0) = 0$이고 $f(1) = \exp(-1) > 0$([[exponential-function|지수함수]]의 (1))이므로 $0 < 1$인데 $f(0) < f(1)$입니다. 그래서 (4)는 $1$부터의 적분과 $n = 1$부터의 급수로 적분 판정법을 씁니다.
:::
