---
title: 바이어슈트라스 근사 정리의 예
title_en: Examples for the Weierstrass Approximation Theorem
aliases: [바이어슈트라스 근사의 예, 절댓값 함수의 다항함수 어림, 지수함수를 자른 다항함수, 한 점에서 값이 같은 다항함수 어림, 짝함수의 짝인 다항함수 어림, examples of Weierstrass approximation, polynomial approximation of the absolute value, truncated exponential series]
kind: proposition
field: harmonic-analysis
msc: ["41A10"]
level: undergrad
summary: "닫힌구간 위에서 지수함수는 지수급수를 자른 다항함수로 고르게 어림되고, 오차는 구간의 끝의 절댓값 R 에서의 꼬리 exp(R) − E_K(R) 이하이다. [−1, 1] 위의 |x| 는 점화식 p_1 = t²/2, p_{n+1} = p_n + (t² − p_n²)/2 로 정한 짝인 다항함수로 어림되고 오차는 2/n 보다 작다. 바이어슈트라스 근사 정리에서 한 점의 값을 맞춘 어림과 짝함수를 짝인 다항함수로 하는 어림을 얻고, 짝이 아닌 x 는 짝인 다항함수로 오차 1 안에 어림되지 않는다."
requires: [mathematical-induction, real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, power-of-a-real-number, bernoulli-inequality, archimedean-property, recursion-theorem, interval, real-valued-function, real-function-space, sequence, limit-of-sequence, series-and-partial-sums, series-indexed-from-zero, geometric-series, factorial-from-zero, exponential-function, exponential-power-series, polynomial-function, product-of-polynomial-functions, continuous-function, even-and-odd-functions, weierstrass-approximation-theorem]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.2절 Swapping limits, 11.2.1소절 Continuity, Example 11.2.6 (p.147); 11.7절 The Stone–Weierstrass theorem, 11.7.1소절 Weierstrass approximation, Remark 11.7.3 뒤의 Warning 문단 (pp.182–183), Corollary 11.7.4 와 그 뒤의 문단 (p.183); 11.7.3소절 Exercises, Exercise 11.7.2, Exercise 11.7.6 (p.189), Exercise 11.7.13, Exercise 11.7.14 (p.191)"
    checked: original
    note: "Example 11.2.6(p.147)은 Σ xⁿ/n! 이 모든 유계 구간에서 고르게 수렴함을 [−r, r] 위의 |xⁿ/n!| ≤ rⁿ/n! 과 Σ rⁿ/n! 의 수렴으로 보인다. (1)의 (i)이 같은 비교로 오차를 꼬리 exp(R) − E_K(R) 로 누른 것이다. Exercise 11.7.2(p.189)는 ℝ 전체에서는 e^t 를 다항식으로 고르게 어림할 수 없음을 보이게 한다. (1)이 닫힌구간 [a, b] 에서만 진술되는 까닭이다. Corollary 11.7.4(p.183)는 [−a, a] 위의 |x| 가 p_n(0) = 0 인 실계수 다항식의 열의 고른 극한임을 바이어슈트라스 정리로 얻은 다항식에서 p̃_n(0) 을 빼서 보인다. 그 뒤의 문단(p.183)은 같은 방법으로 바이어슈트라스 정리의 다항식을 한 점에서 목표 함수와 같게 할 수 있다고 적고, 유한 개의 점에서 같게 하는 것을 Exercise 11.7.14(p.191)로 둔다. (3)의 (i)이 한 점의 경우이고, 상수를 빼는 방법도 같다. (3)의 (i)을 f(x) = |x|, c = 0 에 쓴 것이 Corollary 11.7.4 의 진술이다. (2)는 |x| 의 어림을 바이어슈트라스 정리를 쓰지 않고 점화식으로 정한 다항함수로 오차와 함께 준다. Warning 문단(pp.182–183)은 |x| 가 다항식으로 어림되지만 멱급수와 같지 않은 연속함수의 예라고 적고, 바이어슈트라스 정리의 다항식은 계수가 다항식마다 다를 수 있다고 적는다. 예시 '$p_2$와 $x = 1/2$' 의 p_1 = ½t², p_2 = t² − ⅛t⁴ 에서 t² 의 계수가 바뀌는 것이 그 점과 같다. Exercise 11.7.13 a)(p.191)는 [−1, 1] 위의 짝함수가 짝수 차수 항만 있는 다항식의 고른 극한임을 보이게 하고, (3)의 (ii)는 같은 결론을 [−a, a] 위에서 짝인 다항함수로 진술한 것이다. Exercise 11.7.6(p.189)은 x² 의 다항식 전체가 C([0, 1], ℝ) 에서는 조밀하지만 C([−1, 1], ℝ) 에는 그 고른 극한이 아닌 함수가 있음을 보이게 한다(b). 반례 '$[-1, 1]$ 위의 $x$와 짝인 다항함수' 는 이 b)의 답이 될 수 있는 함수이고, 같은 장의 Exercise 11.7.13 b)는 홀함수를 홀수 차수 항만 있는 다항식으로 어림하게 한다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 |x| 를 어림하는 점화식의 오차 등식 d_{n+1} = d_n(1 − |x| + d_n/2) 와 어림 2/n 을 다시 유도해 표본 확인했다."
added: 2026-12-03
---

:::statement
실수의 순서와 절댓값은 [[order-properties-of-reals]], [[absolute-value]], [[triangle-inequality|삼각부등식]], 실수의 거듭제곱은 [[power-of-a-real-number]], 닫힌구간은 [[interval]], 실함수의 연속함수는 [[continuous-function|연속함수]]의 것이다. $t^k$, 상수함수, 다항함수와 그 값은 [[polynomial-function|다항함수]]의 것이고, 함수의 곱과 거듭제곱 $f^2$는 [[product-of-polynomial-functions|다항함수의 곱]]의 것이며, 함수 $\mathbb{R} \to \mathbb{R}$ 전체의 집합 $\mathbb{R}^{\mathbb{R}}$와 함수의 합, 스칼라배는 [[real-function-space|실숫값 함수의 공간]]의 것이다. 계승 $n!$은 [[factorial-from-zero]], 0부터 번호가 붙은 수열의 유한 합 $\sum_{n=0}^{K}$와 급수의 합 $\sum_{n=0}^{\infty}$는 [[series-indexed-from-zero]]의 것이다. 이 항목의 $\exp$는 실수에서 실수로의 지수함수 [[exponential-function|지수함수]]이다. 짝함수는 [[even-and-odd-functions|짝함수와 홀함수]]의 것이다.

다음이 성립한다.

1. (지수함수를 자른 다항함수) $0$ 이상인 정수 $K$에 대하여, $0 \le n \le K$에서 $t^n$의 계수가 $(n!)^{-1}$인 다항함수 $(0!)^{-1} t^0 + (1!)^{-1} t^1 + \cdots + (K!)^{-1} t^K$를 $E_K$로 쓴다. 곧 모든 실수 $x$에서 $E_K(x) = \sum_{n=0}^{K} x^n/n!$이다. 실수 $a$, $b$가 $a < b$이고 $R = \max\{|a|, |b|\}$라 하자.
   - (i) $[a, b]$의 모든 $x$와 $0$ 이상인 모든 정수 $K$에서
     $$
     \begin{aligned}
     &|\exp(x) - E_K(x)| \\
     &\quad \le \exp(R) - E_K(R)
     \end{aligned}
     $$
     이다.
   - (ii) 모든 양의 실수 $\varepsilon$에 대하여 $0$ 이상인 정수 $K_0$이 있어, $K \ge K_0$인 모든 정수 $K$와 $[a, b]$의 모든 $x$에서 $|\exp(x) - E_K(x)| < \varepsilon$이다.
2. ($|x|$의 어림) [[recursion-theorem|재귀 정리]]로 $p_1 = \tfrac{1}{2} t^2$이고 모든 자연수 $n$에서
   $$
   p_{n+1} = p_n + \tfrac{1}{2}\bigl(t^2 - p_n^{\,2}\bigr)
   $$
   인 함수 $\mathbb{N} \to \mathbb{R}^{\mathbb{R}}$를 정하고, 그 $n$에서의 값을 $p_n$으로 쓴다. 곧 모든 실수 $x$에서 $p_1(x) = \tfrac{1}{2}x^2$이고 $p_{n+1}(x) = p_n(x) + \tfrac{1}{2}\bigl(x^2 - p_n(x)^2\bigr)$이다.
   - (i) 모든 자연수 $n$에서 $p_n$은 다항함수이고 짝함수이며 $p_n(0) = 0$이다. 실수 $x$에 대하여 $d_n = |x| - p_n(x)$로 두면
     $$
     d_{n+1} = d_n\Bigl(1 - |x| + \tfrac{1}{2} d_n\Bigr)
     $$
     이다.
   - (ii) $|x| \le 1$이면 모든 자연수 $n$에서
     $$
     \begin{aligned}
     0 &\le |x| - p_n(x) \\
     &\le |x|\Bigl(1 - \tfrac{1}{2}|x|\Bigr)^n \\
     &\le \frac{2|x|}{2 + n|x|} < \frac{2}{n}
     \end{aligned}
     $$
     이다.
   - (iii) 모든 양의 실수 $\varepsilon$에 대하여 자연수 $K$가 있어, $n \ge K$인 모든 자연수 $n$과 $[-1, 1]$의 모든 $x$에서 $\bigl||x| - p_n(x)\bigr| < \varepsilon$이다.
3. (바이어슈트라스 근사 정리에서 얻는 꼴) 실수 $a$, $b$가 $a < b$라 하자.
   - (i) (한 점의 값 맞추기) $f : [a, b] \to \mathbb{R}$가 연속함수이고 $c \in [a, b]$이면, 모든 양의 실수 $\varepsilon$에 대하여 $q(c) = f(c)$이고 $[a, b]$의 모든 $x$에서 $|f(x) - q(x)| < \varepsilon$인 다항함수 $q : \mathbb{R} \to \mathbb{R}$가 있다.
   - (ii) (짝함수) $a$가 양수이고 $f : [-a, a] \to \mathbb{R}$가 짝인 연속함수이면, 모든 양의 실수 $\varepsilon$에 대하여 $[-a, a]$의 모든 $x$에서 $|f(x) - q(x)| < \varepsilon$인 짝인 다항함수 $q : \mathbb{R} \to \mathbb{R}$가 있다.
:::

:::english
The order and absolute value of real numbers are as in their entries and the triangle inequality, real powers are as in the entry on powers of a real number, closed intervals are as in the interval entry, and continuous real functions are as in the continuous function entry. $t^k$, constant functions, polynomial functions and their values are as in the polynomial function entry; products of functions and powers $f^2$ are as in the entry on products of polynomial functions; the set $\mathbb{R}^{\mathbb{R}}$ of all functions $\mathbb{R} \to \mathbb{R}$ with sums and scalar multiples of functions is as in the entry on spaces of real-valued functions. The factorial $n!$ is as in its entry, and finite sums $\sum_{n=0}^{K}$ and sums of series $\sum_{n=0}^{\infty}$ of sequences indexed from zero are as in that entry. In this entry $\exp$ is the real exponential function from the exponential function entry. Even functions are as in the entry on even and odd functions.

The following hold.

1. (Truncating the exponential) For an integer $K \ge 0$, write $E_K$ for the polynomial function $(0!)^{-1} t^0 + (1!)^{-1} t^1 + \cdots + (K!)^{-1} t^K$ in which the coefficient of $t^n$ is $(n!)^{-1}$ for $0 \le n \le K$; that is, $E_K(x) = \sum_{n=0}^{K} x^n/n!$ for every real $x$. Let $a$, $b$ be real numbers with $a < b$, and let $R = \max\{|a|, |b|\}$.
   - (i) For every $x \in [a, b]$ and every integer $K \ge 0$,
     $$
     \begin{aligned}
     &|\exp(x) - E_K(x)| \\
     &\quad \le \exp(R) - E_K(R).
     \end{aligned}
     $$
   - (ii) For every positive real $\varepsilon$ there is an integer $K_0 \ge 0$ such that $|\exp(x) - E_K(x)| < \varepsilon$ for every integer $K \ge K_0$ and every $x \in [a, b]$.
2. (Approximating $|x|$) By the recursion theorem, define the function $\mathbb{N} \to \mathbb{R}^{\mathbb{R}}$ with $p_1 = \tfrac{1}{2} t^2$ and, for every natural number $n$,
   $$
   p_{n+1} = p_n + \tfrac{1}{2}\bigl(t^2 - p_n^{\,2}\bigr),
   $$
   and write $p_n$ for its value at $n$. That is, $p_1(x) = \tfrac{1}{2}x^2$ and $p_{n+1}(x) = p_n(x) + \tfrac{1}{2}\bigl(x^2 - p_n(x)^2\bigr)$ for every real $x$.
   - (i) For every natural number $n$, $p_n$ is a polynomial function, an even function, and $p_n(0) = 0$. For a real number $x$, putting $d_n = |x| - p_n(x)$, we have
     $$
     d_{n+1} = d_n\Bigl(1 - |x| + \tfrac{1}{2} d_n\Bigr).
     $$
   - (ii) If $|x| \le 1$, then for every natural number $n$
     $$
     \begin{aligned}
     0 &\le |x| - p_n(x) \\
     &\le |x|\Bigl(1 - \tfrac{1}{2}|x|\Bigr)^n \\
     &\le \frac{2|x|}{2 + n|x|} < \frac{2}{n}.
     \end{aligned}
     $$
   - (iii) For every positive real $\varepsilon$ there is a natural number $K$ such that $\bigl||x| - p_n(x)\bigr| < \varepsilon$ for every natural number $n \ge K$ and every $x \in [-1, 1]$.
3. (Forms obtained from the Weierstrass approximation theorem) Let $a$, $b$ be real numbers with $a < b$.
   - (i) (Matching the value at one point) If $f : [a, b] \to \mathbb{R}$ is continuous and $c \in [a, b]$, then for every positive real $\varepsilon$ there is a polynomial function $q : \mathbb{R} \to \mathbb{R}$ with $q(c) = f(c)$ and $|f(x) - q(x)| < \varepsilon$ for all $x \in [a, b]$.
   - (ii) (Even functions) If $a$ is positive and $f : [-a, a] \to \mathbb{R}$ is an even continuous function, then for every positive real $\varepsilon$ there is an even polynomial function $q : \mathbb{R} \to \mathbb{R}$ with $|f(x) - q(x)| < \varepsilon$ for all $x \in [-a, a]$.
:::

## 직관

[[weierstrass-approximation-theorem|바이어슈트라스 근사 정리]]는 어림하는 다항함수가 있다는 것만 말하고, 그 증명을 따라가도 다항함수를 손으로 적기는 어렵습니다. 이 항목의 (1)과 (2)는 다항함수를 직접 적고 오차까지 셉니다.

지수함수는 지수급수의 앞부분 $E_K$가 바로 어림하는 다항함수입니다. $[a, b]$ 위의 $x$는 절댓값이 $R$ 이하이므로, 버린 항들의 크기는 $x = R$에서 버린 항들로 눌립니다.

$|x|$는 $0$에서 미분가능하지 않아서 $0$에서의 테일러 다항식을 쓸 수 없습니다. 대신 $x^2$의 제곱근을 찾는 반복을 씁니다. $[-1, 1]$에서 $p_n(x)$가 $0$ 이상이고 $|x|$보다 작으면 $x^2 - p_n(x)^2$이 양수라서 그 절반을 더하면 $|x|$에 더 가까워지고, 그 차 $d_n$은 한 번에 $1 - |x| + \tfrac{1}{2}d_n$배가 됩니다. 이 배율은 $1 - \tfrac{1}{2}|x|$ 이하라서 $|x|$가 클수록 오차가 빨리 줄고, $|x|$가 $0$에 가까운 곳에서 가장 느리게 줄지만 그래도 오차는 $2/n$보다 작습니다. 각 $p_n$은 $x^2$만 쓰므로 짝함수이고 $0$에서 값이 $0$입니다.

(3)은 정리가 주는 다항함수를 조금 고쳐 쓰는 두 방법입니다. 상수를 더해 한 점의 값을 맞추면 오차가 많아야 두 배가 되고, 짝함수에 대해서는 $p(x)$와 $p(-x)$의 평균이 짝이면서 오차가 늘지 않습니다.

## 증명

:::idea
(1)은 지수급수를 꼬리로 나누고, 항마다 $|x^n/n!| \le R^n/n!$로 비교합니다. (2)는 점화식을 $d_n$에 대한 식으로 바꾸어 귀납으로 누르고, $(1 - u)^n$을 [[bernoulli-inequality|베르누이 부등식]]으로 $1/(1 + nu)$ 아래로 누릅니다. (3)은 바이어슈트라스 근사 정리의 다항함수에 상수를 더하거나 뒤집은 것과 평균을 냅니다.
:::

:::hint
(2)의 $d_n$에 대한 식은 $x^2 - p_n(x)^2 = (|x| - p_n(x))(|x| + p_n(x))$와 $|x| + p_n(x) = 2|x| - d_n$에서 나옵니다.
:::

:::hint
$0 \le u \le 1$이면 $(1 - u)^n (1 + u)^n = (1 - u^2)^n \le 1$이고, 베르누이 부등식에 의해 $(1 + u)^n \ge 1 + nu$입니다.
:::

:::proof
**1의 증명.** [[polynomial-function|다항함수]]의 (3)에 의해 $E_K(x)$는 $i$번째 항이 $x^{i-1}/(i-1)!$인 열의 합이고, 이것은 [[series-indexed-from-zero]]의 범위에서만 정해진 항의 합의 정의에 의해 $\sum_{n=0}^{K} x^n/n!$이다. [[exponential-power-series]]의 (1)에 의해 모든 실수 $x$에서 $n$에서의 값이 $x^n/n!$인 0부터 번호가 붙은 수열의 급수는 수렴하고 그 합은 $\exp(x)$이다.

(i) $x \in [a, b]$라 하자. $a \le x \le b$이므로 $x \ge 0$이면 $|x| = x \le b \le |b| \le R$이고, $x < 0$이면 $|x| = -x \le -a \le |a| \le R$이다([[absolute-value]]의 (1), (6), (10)). 특히 $0 \le R$이다. $0 \le n \le K$에서 $0$이고 $n \ge K + 1$에서 $x^n/n!$인 0부터 번호가 붙은 수열을 $(y_n)_{n \ge 0}$, 같은 꼴로 $x$를 $R$로 바꾼 것을 $(z_n)_{n \ge 0}$이라 하자. [[series-indexed-from-zero]]의 (8)을 $x^n/n!$의 수열에 쓰면 $n \ge K + 1$에서 정해진 항 $x^n/n!$의 급수가 수렴하고
$$
\exp(x) = E_K(x) + \sum_{n=K+1}^{\infty} \frac{x^n}{n!}
$$
이다. 같은 (8)을 $(y_n)$에 쓰면 $n \ge K + 1$에서 $(y_n)$의 항은 $x^n/n!$이므로 $(y_n)$의 급수가 수렴하고 $\sum_{n=0}^{\infty} y_n = \sum_{n=0}^{K} 0 + \sum_{n=K+1}^{\infty} x^n/n! = \exp(x) - E_K(x)$이다. 같은 이유로 $\sum_{n=0}^{\infty} z_n = \exp(R) - E_K(R)$이다. $n \ge K + 1$에서 [[power-of-a-real-number]]의 (4)와 (6)의 (ii)에 의해 $|x^n| = |x|^n \le R^n$이고 [[factorial-from-zero]]의 (3)에 의해 $n! > 0$이므로 $|y_n| = |x^n|/n! \le R^n/n! = z_n$이고, $n \le K$에서는 $|y_n| = 0 = z_n$이다. [[series-indexed-from-zero]]의 (10)의 (iii)에 의해 $|y_n|$의 급수는 수렴하고 $\sum_{n=0}^{\infty} |y_n| \le \sum_{n=0}^{\infty} z_n$이며, 같은 항목의 (11)에 의해 $\bigl|\sum_{n=0}^{\infty} y_n\bigr| \le \sum_{n=0}^{\infty} |y_n|$이다. 둘을 이으면 진술의 부등식이다.

(ii) $j$번째 항이 $R^{j-1}/(j-1)!$인 수열의 급수는 [[series-indexed-from-zero]]의 급수의 정의에 의해 수렴하고 합이 $\exp(R)$이며, 그 $j$번째 부분합은 $\sum_{n=0}^{j-1} R^n/n! = E_{j-1}(R)$이다. 부분합 수열이 $\exp(R)$로 수렴하므로([[series-and-partial-sums]], [[limit-of-sequence|수열의 극한]]) 양의 실수 $\varepsilon$에 대하여 자연수 $J$가 있어 $j \ge J$이면 $|E_{j-1}(R) - \exp(R)| < \varepsilon$이다. $K_0 = J - 1$로 두면 $K \ge K_0$인 정수 $K$에서 $j = K + 1 \ge J$이므로 $\exp(R) - E_K(R) \le |E_K(R) - \exp(R)| < \varepsilon$이고, (i)에 의해 $[a, b]$의 모든 $x$에서 $|\exp(x) - E_K(x)| < \varepsilon$이다.

**2의 증명.** 재귀 정리를 $X = \mathbb{R}^{\mathbb{R}}$, $a = \tfrac{1}{2}t^2$에 쓴다. $\mathbb{N} \times \mathbb{R}^{\mathbb{R}}$의 원소 $(n, f)$마다 함수 $f + \tfrac{1}{2}(t^2 - f^2) \in \mathbb{R}^{\mathbb{R}}$가 식으로 정해지므로, 재귀 정리의 (1)에 의해 그 값을 갖는 함수 $g : \mathbb{N} \times \mathbb{R}^{\mathbb{R}} \to \mathbb{R}^{\mathbb{R}}$가 있고, 재귀 정리에 의해 진술의 $p$가 정확히 하나 있다. 함숫값의 식은 함수의 합, 스칼라배, 곱의 정의([[real-function-space|실숫값 함수의 공간]], [[product-of-polynomial-functions|다항함수의 곱]])와 [[polynomial-function|다항함수]]의 (3)에 의한 $t^2(x) = x^2$이다.

(i) $n$에 대한 귀납법([[mathematical-induction]])으로 보인다. $p_1 = \tfrac{1}{2}t^2$은 [[polynomial-function|다항함수]]의 (1)에 의해 다항함수이다. $p_n$이 다항함수이면 [[product-of-polynomial-functions|다항함수의 곱]]의 (4)에 의해 $p_n^{\,2}$이 다항함수이고, [[polynomial-function|다항함수]]의 (5)에 의해 $t^2 - p_n^{\,2}$, 그 스칼라배와 $p_{n+1}$이 다항함수이다. 실수 $x$에서 [[power-of-a-real-number]]의 (2)의 (iii)과 (5)에 의해 $(-x)^2 = (-1)^2 x^2 = x^2$이다. 따라서 $p_1(-x) = \tfrac{1}{2}x^2 = p_1(x)$이고, $p_n(-x) = p_n(x)$이면 $p_{n+1}(-x) = p_n(x) + \tfrac{1}{2}(x^2 - p_n(x)^2) = p_{n+1}(x)$이다. 또 $p_1(0) = 0$이고, $p_n(0) = 0$이면 $p_{n+1}(0) = 0 + \tfrac{1}{2}(0 - 0) = 0$이다.

$s = |x|$로 두면 [[absolute-value]]의 (5)와 [[power-of-a-real-number]]의 (1)에 의해 $s^2 = s s = x x = x^2$이다. 따라서
$$
\begin{aligned}
d_{n+1} &= s - p_n(x) - \tfrac{1}{2}\bigl(s^2 - p_n(x)^2\bigr) \\
&= d_n - \tfrac{1}{2} d_n\bigl(s + p_n(x)\bigr)
\end{aligned}
$$
이고, $s + p_n(x) = 2s - d_n$이므로 $d_{n+1} = d_n\bigl(1 - s + \tfrac{1}{2}d_n\bigr)$이다([[real-number-arithmetic]]).

(ii) $s = |x| \le 1$이라 하고 $u = \tfrac{1}{2}s$로 두면 $0 \le u \le \tfrac{1}{2}$이고 $0 < 1 - u \le 1$이다. 먼저 모든 자연수 $n$에서 $0 \le d_n \le s(1 - u)^n$임을 $n$에 대한 귀납법으로 보인다. $d_1 = s - \tfrac{1}{2}s^2 = s(1 - u)$이고 $s \ge 0$, $1 - u > 0$이므로 성립한다. $n$에서 성립한다고 하자. [[power-of-a-real-number]]의 (6)의 (ii)와 (2)의 (iv)에 의해 $(1 - u)^n \le 1^n = 1$이므로 $d_n \le s$이고, 따라서
$$
\begin{aligned}
0 \le 1 - s &\le 1 - s + \tfrac{1}{2}d_n \\
&\le 1 - s + \tfrac{1}{2}s = 1 - u
\end{aligned}
$$
이다. $d_n \ge 0$을 곱하면 (i)에 의해 $0 \le d_{n+1} \le d_n(1 - u) \le s(1 - u)^{n+1}$이다([[power-of-a-real-number]]의 (1)).

다음으로 $u > -1$이므로 [[bernoulli-inequality|베르누이 부등식]]에 의해 $(1 + u)^n \ge 1 + nu > 0$이다. [[power-of-a-real-number]]의 (2)의 (iii)에 의해 $(1 - u)^n (1 + u)^n = (1 - u^2)^n$이고, $0 \le 1 - u^2 \le 1$이므로 같은 항목의 (6)의 (ii)와 (2)의 (iv)에 의해 $(1 - u^2)^n \le 1$이다. 따라서
$$
(1 - u)^n \le \frac{1}{(1 + u)^n} \le \frac{1}{1 + nu}
$$
이고, $s \ge 0$을 곱하고 $u = \tfrac{1}{2}s$를 넣으면 $s(1 - u)^n \le s/(1 + \tfrac{1}{2}ns) = 2s/(2 + ns)$이다. 끝으로 $2 + ns > 0$이고 $2sn < 4 + 2sn = 2(2 + ns)$이므로 양변을 $n(2 + ns) > 0$으로 나누면 $2s/(2 + ns) < 2/n$이다.

(iii) 양의 실수 $\varepsilon$에 대하여 [[archimedean-property|아르키메데스 성질]]의 (3)을 $\tfrac{1}{2}\varepsilon$에 쓰면 자연수 $K$가 있어 $n \ge K$인 모든 자연수 $n$에서 $1/n < \tfrac{1}{2}\varepsilon$이다. 그런 $n$과 $|x| \le 1$인 $x$에서 (ii)에 의해 $\bigl||x| - p_n(x)\bigr| = |x| - p_n(x) < 2/n < \varepsilon$이다.

**3의 증명.** (i) [[weierstrass-approximation-theorem|바이어슈트라스 근사 정리]]의 (1)을 $\tfrac{1}{2}\varepsilon$에 쓰면 $[a, b]$의 모든 $x$에서 $|f(x) - p(x)| < \tfrac{1}{2}\varepsilon$인 다항함수 $p$가 있다. 값이 $f(c) - p(c)$인 상수함수는 [[polynomial-function|다항함수]]의 (4)에 의해 다항함수이므로, 그것과 $p$의 합 $q$는 같은 항목의 (5)에 의해 다항함수이고 $q(c) = p(c) + f(c) - p(c) = f(c)$이다. $[a, b]$의 모든 $x$에서 [[triangle-inequality|삼각부등식]]에 의해
$$
\begin{aligned}
&|f(x) - q(x)| \\
&\le |f(x) - p(x)| + |f(c) - p(c)| \\
&< \tfrac{1}{2}\varepsilon + \tfrac{1}{2}\varepsilon = \varepsilon
\end{aligned}
$$
이다($c \in [a, b]$이므로 $|f(c) - p(c)| < \tfrac{1}{2}\varepsilon$).

(ii) 바이어슈트라스 근사 정리의 (1)을 $[-a, a]$와 $\varepsilon$에 쓰면 $[-a, a]$의 모든 $x$에서 $|f(x) - p(x)| < \varepsilon$인 다항함수 $p$가 있다. $p = a_0 t^0 + \cdots + a_m t^m$으로 쓰고, $0 \le k \le m$에서 $t^k$의 계수가 $a_k(-1)^k$인 다항함수 $a_0 t^0 + \cdots + a_m(-1)^m t^m$를 $r$이라 하자. [[polynomial-function|다항함수]]의 (3)과 [[power-of-a-real-number]]의 (2)의 (iii)에 의해 모든 실수 $x$에서 $r(x) = \sum_{k=0}^{m} a_k (-1)^k x^k = \sum_{k=0}^{m} a_k (-x)^k = p(-x)$이다. $q = \tfrac{1}{2}(p + r)$로 두면 같은 항목의 (1)에 의해 $q$는 다항함수이고, 모든 실수 $x$에서 $q(-x) = \tfrac{1}{2}(p(-x) + p(x)) = q(x)$이므로 $q$는 짝함수이다. $x \in [-a, a]$이면 $-x \in [-a, a]$이고 $f(-x) = f(x)$이므로
$$
\begin{aligned}
&|f(x) - q(x)| \\
&= \tfrac{1}{2}\bigl|(f(x) - p(x)) \\
&\qquad + (f(-x) - p(-x))\bigr| \\
&\le \tfrac{1}{2}\bigl(|f(x) - p(x)| \\
&\qquad + |f(-x) - p(-x)|\bigr) < \varepsilon
\end{aligned}
$$
이다. $\blacksquare$
:::

## 예시와 반례

:::example[$[0, 1]$ 위의 $E_5$]
$[0, 1]$에서 $R = 1$이고 $E_5(x) = 1 + x + \tfrac{1}{2}x^2 + \tfrac{1}{6}x^3 + \tfrac{1}{24}x^4 + \tfrac{1}{120}x^5$입니다. (1)의 (i)에 의해 $[0, 1]$의 모든 $x$에서 $|\exp(x) - E_5(x)| \le \exp(1) - E_5(1) = \sum_{n=6}^{\infty} 1/n!$입니다. $n \ge 6$에서 $n! \ge 720 \cdot 7^{n-6}$이므로($6! = 720$이고, $n \ge 6$에서 $(n+1)! = n!\,(n+1) \ge n! \cdot 7$) 이 꼬리는 첫 항이 $1/720$이고 공비가 $1/7$인 등비급수의 합 이하이고([[geometric-series|등비급수]])
$$
\begin{aligned}
\sum_{n=6}^{\infty} \frac{1}{n!} &\le \frac{1}{720} \cdot \frac{1}{1 - \frac{1}{7}} \\
&= \frac{7}{4320} < \frac{1}{500}
\end{aligned}
$$
입니다. 곧 $E_5$는 $[0, 1]$ 위에서 $\exp$를 $0.002$보다 작은 오차로 어림합니다. 실제로 $\exp(1) - E_5(1)$은 약 $0.00162$입니다.
:::

:::example[$p_2$와 $x = 1/2$]
$p_1 = \tfrac{1}{2}t^2$이므로 $p_2(x) = \tfrac{1}{2}x^2 + \tfrac{1}{2}\bigl(x^2 - \tfrac{1}{4}x^4\bigr) = x^2 - \tfrac{1}{8}x^4$입니다. $x = \tfrac{1}{2}$에서 $p_2(\tfrac{1}{2}) = \tfrac{1}{4} - \tfrac{1}{128} = \tfrac{31}{128}$이므로 $|x| - p_2(x) = \tfrac{64}{128} - \tfrac{31}{128} = \tfrac{33}{128}$입니다. (2)의 (ii)의 세 상계는 차례로 $\tfrac{1}{2}\bigl(\tfrac{3}{4}\bigr)^2 = \tfrac{9}{32} = \tfrac{36}{128}$, $\tfrac{1}{2 + 1} = \tfrac{1}{3}$, $\tfrac{2}{2} = 1$이고, 모두 $\tfrac{33}{128}$ 이상입니다.
:::

:::counterexample[$[-1, 1]$ 위의 $x$와 짝인 다항함수]
(3)의 (ii)에서 $f$가 짝이라는 가정은 빠질 수 없습니다. $f(x) = x$로 정한 $f : [-1, 1] \to \mathbb{R}$는 연속이지만, $[-1, 1]$의 모든 $x$에서 $|x - q(x)| < 1$인 짝함수 $q : \mathbb{R} \to \mathbb{R}$는 없습니다. 그런 $q$가 있다면 $q(-1) = q(1)$이므로 [[triangle-inequality|삼각부등식]]에 의해
$$
\begin{aligned}
2 &= \bigl|(1 - q(1)) - (-1 - q(-1))\bigr| \\
&\le |1 - q(1)| + |-1 - q(-1)| < 2
\end{aligned}
$$
이 되어 모순입니다. 특히 짝인 다항함수로는 $[-1, 1]$ 전체에서 오차를 $1$보다 작게 할 수 없습니다.
:::

## 확인 질문

:::check[$x = 1$에서 $|x| - p_3(x)$는 얼마인가?]
$x = 1$이면 $d_1 = 1 - \tfrac{1}{2} = \tfrac{1}{2}$이고, (2)의 (i)의 식 $d_{n+1} = d_n(1 - 1 + \tfrac{1}{2}d_n) = \tfrac{1}{2}d_n^{\,2}$에 의해 $d_2 = \tfrac{1}{8}$, $d_3 = \tfrac{1}{128}$입니다. (2)의 (ii)의 상계 $1 \cdot \bigl(\tfrac{1}{2}\bigr)^3 = \tfrac{1}{8}$보다 훨씬 작습니다. $|x|$가 $1$에 가까운 곳에서는 배율 $1 - |x| + \tfrac{1}{2}d_n$이 작아 빨리 수렴하고, 오차가 큰 곳은 $0$ 가까이입니다.
:::

:::check[(2)의 (ii)로 $[-1, 1]$ 전체에서 오차가 $1/10$보다 작다고 할 수 있는 $n$은 무엇인가?]
(2)의 (ii)에 의해 $[-1, 1]$의 모든 $x$에서 $|x| - p_n(x) < 2/n$이므로, $2/n \le 1/10$, 곧 $n \ge 20$이면 오차가 $1/10$보다 작습니다.
:::
