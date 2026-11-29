---
title: 아벨의 극한 정리
title_en: Abel's Limit Theorem
aliases: [아벨의 정리 (멱급수), 멱급수의 끝점에서의 연속, Abel's theorem on power series, Abel's limit theorem]
kind: theorem
field: real-analysis
msc: ["40A30"]
level: undergrad
summary: 0부터 번호가 붙은 수열 (c_n) 의 급수가 수렴하면 c_n xⁿ 의 함수항 급수는 닫힌구간 [0, 1] 위에서 고르게 수렴하고 합 함수는 연속이며, 그래서 0 ≤ x < 1 에서의 합은 x 가 1 로 갈 때 Σ c_n 으로 수렴한다. 부분합으로 바꾸어 더하기로 얻는 어림, 중심이 a 인 멱급수가 a + r 이나 a − r 에서 수렴할 때의 꼴, 수렴 반지름의 끝점에서의 꼴과 그것들을 한쪽 극한으로 쓴 꼴을 함께 진술한다.
requires: [natural-numbers-are-infinite, prime-number, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, interval, power-of-a-real-number, sequence, cluster-point, real-valued-function, limit-of-a-function, one-sided-limit, continuous-function, continuity-of-sum-and-product, composition-of-continuous-functions, continuously-differentiable, natural-logarithm, series-and-partial-sums, linearity-of-series, basic-limits, terms-of-convergent-series-tend-to-zero, alternating-series-test, finite-sum-of-reals, splitting-and-shifting-finite-sums, linearity-and-order-of-finite-sums, telescoping-sum, summation-by-parts, series-indexed-from-zero, pointwise-convergence, uniform-convergence, finite-sums-of-functions, series-of-functions, termwise-continuity-and-integration, power-series, radius-of-convergence, power-series-converges-uniformly, power-series-examples, logarithm-power-series]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "4.5절 Power Series 의 소절 Abel's Theorem 의 Theorem 4.5.12 [Abel's Theorem] 과 그 증명 (trench_real_analysis.tex:19460–19545), Example 4.5.16 (tex:19550–19564); 4.5절 연습문제의 Exercise 4.5.29 (tex:19868–19875)와 답 부록의 4.5.29 (tex:40066), Exercise 4.5.31 (tex:19887–19911); 4.5절의 Example 4.5.11 (tex:19204–19218), Example 4.5.2 (tex:18628–18641); 4.3절 Dirichlet's Test for Series 소절의 Corollary 4.3.21 (tex:15890–15900)"
    checked: original
    note: "출처 Theorem 4.5.12(tex:19470–19485)는 수렴 반지름 R 이 유한인 멱급수 f(x) = Σ a_n(x − x₀)ⁿ 이 (a) x₀ + R 에서 수렴하면 lim_{x→(x₀+R)−} f(x) = Σ a_n Rⁿ, (b) x₀ − R 에서 수렴하면 lim_{x→(x₀−R)+} f(x) = Σ (−1)ⁿ a_n Rⁿ 이라고 진술한다. 이 항목의 (5)가 이것과 같은 내용이다. 출처의 증명(tex:19487–19545)은 먼저 Σ b_n = s 인 g(y) = Σ b_n yⁿ 에 대해 lim_{y→1−} g(y) = s 를 보인다: Example 4.5.11(tex:19204–19218, g(x)/(1 − x) = Σ s_n xⁿ) 로 g(y) = (1 − y)Σ s_n yⁿ 을 얻고, g(y) − s = (1 − y)Σ (s_n − s)yⁿ 을 번호 N 앞뒤로 나누어 2ε 로 누른 뒤, b_n = a_n Rⁿ, g(y) = f(x₀ + Ry) 로 (a)를 얻는다. 이 항목의 (3), (4)는 수렴 반지름 대신 수렴하는 점까지의 거리 r 로 진술하고, r 이 수렴 반지름일 필요는 없다. 이 항목은 출처의 증명 대신 Exercise 4.5.31(tex:19887–19911)의 길을 따른다: (a) Σ b_n 이 수렴하면 Σ b_n xⁿ 이 [0, 1] 에서 고르게 수렴한다는 것(힌트는 부분합으로 바꾸어 더하기로 |b_n xⁿ + ⋯ + b_m x^m| < 2ε 를 보이라고 하고, 'This is also known as Abel's theorem' 이라 적는다), (b) (a)로 본문이 증명한 g 에 관한 꼴을 얻는 것. 이 항목의 (2)가 그 (a)이고, (1)은 힌트의 어림을 2ε 대신 η x^{m+1} 로 진술한 것이다. 힌트의 범위는 0 ≤ x < 1 이고 연습문제의 진술은 [0, 1] 이다. (3)과 (4)는 출처 증명의 마지막 줄의 치환 g(y) = f(x₀ ± Ry) 를 항마다 c_n(x − a)ⁿ = (c_n(x₀ − a)ⁿ)tⁿ 으로 옮긴 것이다. 출처는 한쪽 극한으로 진술하고, 이 항목은 (2)–(4)에서 제한 s|_{[0,1)} 등의 극한으로, (5)에서 열린구간 위의 f 의 극한으로 쓴 뒤, (6)에서 한쪽 극한으로도 쓴다. (6)의 (iii)이 출처 Theorem 4.5.12 의 꼴이다. 4.3절 Dirichlet's Test for Series 소절의 Corollary 4.3.21 [Abel's Test](tex:15890–15900)는 a_{n+1} ≤ a_n, lim a_n = 0, |b_k + ⋯ + b_n| ≤ M 이면 Σ a_n b_n 이 수렴한다는 것이고, 이 사이트의 dirichlet-test 의 (1)과 같은 꼴이다. 이 항목의 정리와는 다른 진술이다. 반례 '계수가 $(-1)^n$인 멱급수'는 출처 Example 4.5.16(tex:19550–19564)과 같은 대상, 같은 결론(1/(1 + x) 는 1 에서 1/2 로 가지만 x = 1 에서 급수는 발산하므로 정리의 역이 거짓)이다. 예시 '교대 조화급수의 합을 (2)로 다시 얻기'는 같은 Example 4.5.16 의 둘째 부분(항별 적분으로 얻은 log(1 + x) 의 급수에 정리를 써서 log 2 를 얻는 것)과 같은 발상이다. 그 예의 마지막 식은 log 2 = Σ_{n≥0} (−1)^{n+1}/(n + 1) 로 적혀 있는데, 이 급수의 합은 −log 2 이다(첫 항이 −1). 연습문제 Exercise 4.5.29(tex:19868–19875)도 log(1 − x) 의 매클로린 급수에서 Abel's theorem 으로 Σ 1/((n + 1)(n + 2)) 를 구하게 하고(답 부록 tex:40066 의 답은 1), 같은 예시와 같은 발상이다. 확인 질문 '중심이 $0$이고 $c_0 = 0$, 자연수 $n$에서 $c_n = 1/n$인 멱급수에 (3)과 (4) 가운데 어느 것을 쓸 수 있는가?'의 멱급수는 출처 Example 4.5.2(tex:18628–18641, Σ xⁿ/n 은 x = −1 에서 조건수렴하고 x = 1 에서 발산)와 같은 대상이다."
  - ref: lebl-basic-analysis
    loc: "2.5.7절 Exercises 의 Exercise 2.5.17 (p.99); 2.6.5절 Power series 의 Example 2.6.8 (p.106–107); 5.4.3절 Exercises 의 Exercise 5.4.4 (p.212)"
    checked: original
    note: "출처 Exercise 2.5.17(p.99)이 'Abel's theorem' 이라 부르는 것은 부분합이 유계인 급수 Σ x_n 과 0 으로 가고 Σ|λ_{n+1} − λ_n| 이 수렴하는 (λ_n) 에 대해 Σ λ_n x_n 이 수렴한다는 정리이고, 이 사이트의 dirichlet-test 의 (2)와 같은 내용이다. 이 항목의 정리와는 다른 진술이다. 확인 질문 '중심이 $0$이고 $c_0 = 0$, 자연수 $n$에서 $c_n = 1/n$인 멱급수에 (3)과 (4) 가운데 어느 것을 쓸 수 있는가?'의 멱급수는 출처 Example 2.6.8(p.106–107, Σ xⁿ/n 은 x = −1 에서 교대급수 판정법으로 수렴하고 x = 1 에서 발산)과 같은 대상이다. 예시 '교대 조화급수의 합을 (2)로 다시 얻기'의 등식은 출처 Exercise 5.4.4(p.212)가 유한 기하 합의 식으로 ln(1 + x) = Σ (−1)^{n+1}xⁿ/n 을 x = 1 까지 포함해 (−1, 1] 에서 보이고 교대 조화급수의 합을 구하게 하는 것과 같은 대상, 같은 결론이다. 이 예시는 x = 1 에서의 등식을 [0, 1) 에서의 등식과 끝점까지의 연속으로 얻는다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 코시의 평균값 정리의 두 점 꼴을 진술에 올려 로피탈의 법칙이 그것만 쓰게 했고, 아벨의 두 정리는 부분합으로 바꾸어 더하기와 메르텐스 정리로 증명했다"
added: 2026-11-29
---

:::statement
멱급수, $x$에서의 수렴과 합 $\sum_{n=0}^{\infty} c_n (x - a)^n$은 [[power-series]]의 것이고, 멱급수의 항의 사상의 열 $(h_n)_{n \ge 0}$(곧 $h_n(x) = c_n (x - a)^n$인 $h_n : \mathbb{R} \to \mathbb{R}$의 열)은 [[power-series-converges-uniformly|멱급수의 고른 수렴과 연속]]의 것이다. 0부터 번호가 붙은 수열, 그 유한 합 $\sum_{n=m+1}^{k}$, 급수의 수렴과 합 $\sum_{n=0}^{\infty}$는 [[series-indexed-from-zero]]의 것이고, 함수항 급수의 고른 수렴, "$K$ 위에서", 합 함수는 [[series-of-functions|함수항 급수]]의 것이다(0부터 번호가 붙은 열은 그 (6)). 구간과 그 기호는 [[interval]], 연속과 연속함수는 [[continuous-function]], 수렴과 기호 $\lim_{x \to c}$는 [[limit-of-a-function]], 집합 $A$, 수렴 반지름 $\rho$, 집합 $I$와 멱급수가 $I$ 위에 나타내는 함수는 [[radius-of-convergence]]의 것이다. 거듭제곱($0^0 = 1$)은 [[power-of-a-real-number]]의 것이다.

1. (부분합으로 누르기) $(c_n)_{n \ge 0}$을 0부터 번호가 붙은 수열, $m$, $k$를 $0 \le m < k$인 정수, $\eta$를 $0$ 이상인 실수라 하고, $m + 1 \le j \le k$인 모든 정수 $j$에서
   $$
   \Bigl| \sum_{n=m+1}^{j} c_n \Bigr| \le \eta
   $$
   라 하자. 그러면 $0 \le x \le 1$인 모든 실수 $x$에서
   $$
   \Bigl| \sum_{n=m+1}^{k} c_n x^n \Bigr| \le \eta\, x^{m+1} \le \eta
   $$
   이다.
2. (**아벨의 극한 정리**, Abel's limit theorem) $(c_n)_{n \ge 0}$을 급수가 수렴하는 0부터 번호가 붙은 수열이라 하고, 중심이 $0$이고 계수가 $(c_n)_{n \ge 0}$인 멱급수의 항의 사상의 열 $(h_n)_{n \ge 0}$, 곧 $h_n(x) = c_n x^n$인 열을 생각하자. 그러면 $0 \le x \le 1$인 모든 실수 $x$에서 멱급수가 수렴하고, $(h_n)_{n \ge 0}$의 함수항 급수는 닫힌구간 $[0, 1]$ 위에서
   $$
   s(x) = \sum_{n=0}^{\infty} c_n x^n
   $$
   으로 정한 함수 $s : [0, 1] \to \mathbb{R}$로 고르게 수렴한다. $s$는 연속함수이고 $s(1) = \sum_{n=0}^{\infty} c_n$이다. 또 $1$은 $[0, 1)$의 집적점이고, 제한 $s|_{[0, 1)}$은 $1$에서 $\sum_{n=0}^{\infty} c_n$으로 수렴한다. 곧
   $$
   \lim_{x \to 1} s|_{[0, 1)}(x) = \sum_{n=0}^{\infty} c_n
   $$
   이다.
3. (중심이 $a$인 멱급수의 오른쪽 끝) $a$를 실수, $(c_n)_{n \ge 0}$을 0부터 번호가 붙은 수열, $r$을 양의 실수라 하고, 중심이 $a$이고 계수가 $(c_n)_{n \ge 0}$인 멱급수가 $a + r$에서 수렴한다고 하자. 그러면 $[a, a + r]$의 모든 점 $x$에서 멱급수가 수렴하고, 멱급수의 항의 사상의 열 $(h_n)_{n \ge 0}$의 함수항 급수는 $[a, a + r]$ 위에서 $s(x) = \sum_{n=0}^{\infty} c_n (x - a)^n$으로 정한 함수 $s : [a, a + r] \to \mathbb{R}$로 고르게 수렴한다. $s$는 연속함수이고 $s(a + r) = \sum_{n=0}^{\infty} c_n r^n$이며, $a + r$은 $[a, a + r)$의 집적점이고 $s|_{[a, a + r)}$은 $a + r$에서 $\sum_{n=0}^{\infty} c_n r^n$으로 수렴한다.
4. (중심이 $a$인 멱급수의 왼쪽 끝) (3)과 같은 $a$, $(c_n)_{n \ge 0}$, $r$에서 멱급수가 $a - r$에서 수렴한다고 하자. 그러면 $[a - r, a]$의 모든 점 $x$에서 멱급수가 수렴하고, $(h_n)_{n \ge 0}$의 함수항 급수는 $[a - r, a]$ 위에서 $s(x) = \sum_{n=0}^{\infty} c_n (x - a)^n$으로 정한 함수 $s : [a - r, a] \to \mathbb{R}$로 고르게 수렴한다. $s$는 연속함수이고 $s(a - r) = \sum_{n=0}^{\infty} c_n (-r)^n$이며, $a - r$은 $(a - r, a]$의 집적점이고 $s|_{(a - r, a]}$은 $a - r$에서 $\sum_{n=0}^{\infty} c_n (-r)^n$으로 수렴한다.
5. (수렴 반지름의 끝점) 중심이 $a$이고 계수가 $(c_n)_{n \ge 0}$인 멱급수에서 $A$가 위로 유계이고 $0 < \rho$라 하자. $I = (a - \rho, a + \rho)$이고 $f : I \to \mathbb{R}$가 멱급수가 $I$ 위에 나타내는 함수이다. $a + \rho$와 $a - \rho$는 $I$의 집적점이다.
   - (i) 멱급수가 $a + \rho$에서 수렴하면 $f$는 $a + \rho$에서 $\sum_{n=0}^{\infty} c_n \rho^n$으로 수렴한다.
   - (ii) 멱급수가 $a - \rho$에서 수렴하면 $f$는 $a - \rho$에서 $\sum_{n=0}^{\infty} c_n (-\rho)^n$으로 수렴한다.
6. (한쪽 극한으로 쓰기) 한쪽 극한, 집합 $A_{<c}$, $A_{>c}$와 기호 $\lim_{x \to c^-}$, $\lim_{x \to c^+}$는 [[one-sided-limit|한쪽 극한]]의 것이다.
   - (i) (2)의 $s$는 $1$에서 왼쪽에서 $\sum_{n=0}^{\infty} c_n$으로 수렴한다. 곧 $\lim_{x \to 1^-} s(x) = \sum_{n=0}^{\infty} c_n$이다.
   - (ii) (3)의 $s$는 $a + r$에서 왼쪽에서 $\sum_{n=0}^{\infty} c_n r^n$으로, (4)의 $s$는 $a - r$에서 오른쪽에서 $\sum_{n=0}^{\infty} c_n (-r)^n$으로 수렴한다.
   - (iii) (5)의 (i)의 경우 $f$는 $a + \rho$에서 왼쪽에서 $\sum_{n=0}^{\infty} c_n \rho^n$으로 수렴하고, (5)의 (ii)의 경우 $f$는 $a - \rho$에서 오른쪽에서 $\sum_{n=0}^{\infty} c_n (-\rho)^n$으로 수렴한다. 곧
     $$
     \begin{aligned}
     \lim_{x \to (a + \rho)^-} f(x) &= \sum_{n=0}^{\infty} c_n \rho^n, \\
     \lim_{x \to (a - \rho)^+} f(x) &= \sum_{n=0}^{\infty} c_n (-\rho)^n
     \end{aligned}
     $$
     이다(각각 그 점에서 멱급수가 수렴할 때).
:::

:::english
Power series, convergence at $x$ and the sum $\sum_{n=0}^{\infty} c_n (x - a)^n$ are as in the entry on power series, and the sequence of term maps $(h_n)_{n \ge 0}$ of a power series (the sequence of maps $h_n : \mathbb{R} \to \mathbb{R}$ with $h_n(x) = c_n (x - a)^n$) is as in the entry on uniform convergence and continuity of power series. Sequences indexed from zero, their finite sums $\sum_{n=m+1}^{k}$, and convergence and sums $\sum_{n=0}^{\infty}$ of their series are as in the entry on sums of sequences indexed from zero, and uniform convergence of a series of functions, "on $K$", and the sum function are as in the entry on series of functions (sequences indexed from zero are in its (6)). Intervals and their notation, continuity and continuous functions, convergence and the notation $\lim_{x \to c}$, and the set $A$, the radius of convergence $\rho$, the set $I$ and the function a power series represents on $I$ are as in the entries on intervals, continuous functions, limits of functions and the radius of convergence. Powers (with $0^0 = 1$) are as in the entry on powers of a real number.

1. (Bounding by partial sums) Let $(c_n)_{n \ge 0}$ be a sequence indexed from zero, let $m$, $k$ be integers with $0 \le m < k$, let $\eta$ be a real number with $\eta \ge 0$, and suppose that for every integer $j$ with $m + 1 \le j \le k$,
   $$
   \Bigl| \sum_{n=m+1}^{j} c_n \Bigr| \le \eta .
   $$
   Then for every real number $x$ with $0 \le x \le 1$,
   $$
   \Bigl| \sum_{n=m+1}^{k} c_n x^n \Bigr| \le \eta\, x^{m+1} \le \eta .
   $$
2. (**Abel's limit theorem**) Let $(c_n)_{n \ge 0}$ be a sequence indexed from zero whose series converges, and consider the sequence of term maps $(h_n)_{n \ge 0}$ of the power series with center $0$ and coefficients $(c_n)_{n \ge 0}$, that is, $h_n(x) = c_n x^n$. Then the power series converges at every real number $x$ with $0 \le x \le 1$, and the series of functions of $(h_n)_{n \ge 0}$ converges uniformly on the closed interval $[0, 1]$ to the function $s : [0, 1] \to \mathbb{R}$ defined by
   $$
   s(x) = \sum_{n=0}^{\infty} c_n x^n .
   $$
   The function $s$ is continuous and $s(1) = \sum_{n=0}^{\infty} c_n$. Moreover, $1$ is a cluster point of $[0, 1)$ and the restriction $s|_{[0, 1)}$ converges to $\sum_{n=0}^{\infty} c_n$ at $1$; that is,
   $$
   \lim_{x \to 1} s|_{[0, 1)}(x) = \sum_{n=0}^{\infty} c_n .
   $$
3. (Right endpoint for a power series with center $a$) Let $a$ be a real number, $(c_n)_{n \ge 0}$ a sequence indexed from zero and $r$ a positive real number, and suppose the power series with center $a$ and coefficients $(c_n)_{n \ge 0}$ converges at $a + r$. Then the power series converges at every point $x$ of $[a, a + r]$, and the series of functions of its sequence of term maps $(h_n)_{n \ge 0}$ converges uniformly on $[a, a + r]$ to the function $s : [a, a + r] \to \mathbb{R}$ defined by $s(x) = \sum_{n=0}^{\infty} c_n (x - a)^n$. The function $s$ is continuous, $s(a + r) = \sum_{n=0}^{\infty} c_n r^n$, $a + r$ is a cluster point of $[a, a + r)$, and $s|_{[a, a + r)}$ converges to $\sum_{n=0}^{\infty} c_n r^n$ at $a + r$.
4. (Left endpoint for a power series with center $a$) With $a$, $(c_n)_{n \ge 0}$ and $r$ as in (3), suppose the power series converges at $a - r$. Then the power series converges at every point $x$ of $[a - r, a]$, and the series of functions of $(h_n)_{n \ge 0}$ converges uniformly on $[a - r, a]$ to the function $s : [a - r, a] \to \mathbb{R}$ defined by $s(x) = \sum_{n=0}^{\infty} c_n (x - a)^n$. The function $s$ is continuous, $s(a - r) = \sum_{n=0}^{\infty} c_n (-r)^n$, $a - r$ is a cluster point of $(a - r, a]$, and $s|_{(a - r, a]}$ converges to $\sum_{n=0}^{\infty} c_n (-r)^n$ at $a - r$.
5. (Endpoints of the radius of convergence) For the power series with center $a$ and coefficients $(c_n)_{n \ge 0}$, suppose $A$ is bounded above and $0 < \rho$. Then $I = (a - \rho, a + \rho)$, and let $f : I \to \mathbb{R}$ be the function the power series represents on $I$. The points $a + \rho$ and $a - \rho$ are cluster points of $I$.
   - (i) If the power series converges at $a + \rho$, then $f$ converges to $\sum_{n=0}^{\infty} c_n \rho^n$ at $a + \rho$.
   - (ii) If the power series converges at $a - \rho$, then $f$ converges to $\sum_{n=0}^{\infty} c_n (-\rho)^n$ at $a - \rho$.
6. (Writing with one-sided limits) One-sided limits, the sets $A_{<c}$, $A_{>c}$ and the notation $\lim_{x \to c^-}$, $\lim_{x \to c^+}$ are as in the entry on one-sided limits.
   - (i) The function $s$ of (2) converges to $\sum_{n=0}^{\infty} c_n$ from the left at $1$; that is, $\lim_{x \to 1^-} s(x) = \sum_{n=0}^{\infty} c_n$.
   - (ii) The function $s$ of (3) converges to $\sum_{n=0}^{\infty} c_n r^n$ from the left at $a + r$, and the function $s$ of (4) converges to $\sum_{n=0}^{\infty} c_n (-r)^n$ from the right at $a - r$.
   - (iii) In the case of (5)(i), $f$ converges to $\sum_{n=0}^{\infty} c_n \rho^n$ from the left at $a + \rho$, and in the case of (5)(ii), $f$ converges to $\sum_{n=0}^{\infty} c_n (-\rho)^n$ from the right at $a - \rho$; that is,
     $$
     \begin{aligned}
     \lim_{x \to (a + \rho)^-} f(x) &= \sum_{n=0}^{\infty} c_n \rho^n, \\
     \lim_{x \to (a - \rho)^+} f(x) &= \sum_{n=0}^{\infty} c_n (-\rho)^n
     \end{aligned}
     $$
     (each when the power series converges at that point).
:::

## 직관

이 항목의 정리는 멱급수가 중심에서 떨어진 한 점에서 수렴하면, 중심에서 그 점까지의 닫힌구간에서 합이 연속이라는 것입니다. 그 점이 수렴 반지름보다 안쪽에 있으면 [[power-series-converges-uniformly|멱급수의 고른 수렴과 연속]]의 (2)가 이미 같은 고른 수렴을 주므로, 새로운 것은 그 점이 수렴 반지름의 끝점일 때입니다. 이름이 비슷한 것들이 있습니다. Lebl 의 책이 "Abel's theorem"이라 부르는 것은 [[dirichlet-test|디리클레 판정법]]의 (2)와 같은 내용이고, Trench 의 책이 "Abel's test"라 부르는 것은 같은 항목의 (1)과 같은 꼴이며, 이 사이트에서 "아벨의 보조정리"라는 별칭을 가진 것은 [[power-series-comparison-lemma|멱급수의 비교 보조정리]]입니다. 모두 이 항목의 정리와 다른 진술입니다.

[[power-series-converges-uniformly|멱급수의 고른 수렴과 연속]]은 멱급수가 $I$ 위에 나타내는 함수가 연속이라는 것을 보였습니다($I$는 수렴 반지름이 양수이면 열린구간 $(a - \rho, a + \rho)$, 모든 실수에서 수렴하는 멱급수이면 $\mathbb{R}$). 그 증명은 중심에서 거리가 $r$ 이하인 점들의 항을 $|c_n|\, r^n$으로 누르고 $r < \rho$에서 그 수들의 급수가 수렴한다는 것을 썼으므로, 끝점 $a + \rho$를 품는 집합 위의 고른 수렴이나 끝점에서의 연속은 말하지 않습니다. 이 정리는 끝점에서 수렴하기만 하면, 절대수렴하지 않아도, 중심에서 끝점까지의 닫힌구간 위에서 고르게 수렴한다고 말합니다.

핵심은 (1)입니다. $0 \le x \le 1$이면 무게 $x^{m+1}, x^{m+2}, \dots$는 $0$ 이상이고 $1$을 넘지 않으며 커지지 않습니다($x = 0$이나 $x = 1$이면 줄지도 않습니다). 비유하자면 출발점에서 거리 $\eta$ 안에서만 왔다 갔다 하는 사람이, $n$번째 걸음에 곱하는 비율 $x^n$을 $1$ 이하로, 걸음마다 커지지 않게 잡아 걸음을 줄이는 것과 같습니다. 원래 걸음 $c_n$으로 걸을 때 위치(부분합)가 $\eta$ 안에 머물면, 줄인 걸음 $c_n x^n$으로 걸어도 첫 무게 $x^{m+1}$을 곱한 거리 안에 머뭅니다. 비유에서 "위치"는 부분합 $\sum_{n=m+1}^{j} c_n$이고, "폭을 줄인다"는 것이 [[summation-by-parts|부분합으로 바꾸어 더하기]]에서 $x^{n} - x^{n+1} \ge 0$이 되는 것입니다. 비유가 맞지 않는 곳은, 줄인 걸음의 위치가 원래 위치를 따라가지 않고 원래 위치들의 무게 있는 합이 된다는 것입니다.

$0 \le x \le 1$이라는 범위는 (1)의 증명에서 무게가 $0$ 이상이고 늘지 않으며 $x^{m+1} \le 1$이라는 데에만 쓰입니다. $x = -1$이면 무게의 부호가 번갈아 바뀌어 이 어림이 성립하지 않을 수 있습니다. 실제로 [[logarithm-power-series|로그함수의 멱급수]]의 (3)의 멱급수는 $x = 1$에서 수렴하지만 $x = -1$에서는 발산합니다. 끝점에서의 수렴은 (3)의 증명(그리고 그것을 쓰는 (2)의 증명)에서 부분합의 코시 조건으로 쓰입니다. $[0, 1)$ 위의 합이 $1$에서 극한을 가진다는 것만으로는 멱급수가 $1$에서 수렴한다고 할 수 없습니다(아래 반례 '계수가 $(-1)^n$인 멱급수').

## 증명

:::idea
부분합으로 바꾸어 더하면 $\sum c_n x^n$은 부분합들에 $0$ 이상인 차 $x^n - x^{n+1}$을 곱해 더한 것과 마지막 항이 되고, 그 차들의 합은 망원 합으로 $x^{m+1} - x^k$이다. 이것이 (1)이다. 끝점에서의 수렴이 주는 부분합의 코시 조건을 (1)에 넣으면, $x$에 따르지 않는 코시 조건이 되어 고른 수렴을 얻는다. 연속은 고르게 수렴하는 함수항 급수의 연속에서, 극한은 연속의 정의에서 나온다.
:::

:::hint
(1)에서 $a_i = c_{m+i}$, $b_i = x^{m+i}$로 두고 [[summation-by-parts|부분합으로 바꾸어 더하기]]의 (2)를 쓴다. $(a_i)$의 $i$번째 부분합은 $\sum_{n=m+1}^{m+i} c_n$이다.
:::

:::hint
(3)에서 $x \in [a, a + r]$이면 $t = (x - a)/r$은 $0 \le t \le 1$이고 $c_n (x - a)^n = (c_n r^n)\, t^n$이다. $n$에서의 값이 $c_n r^n$인 수열의 급수는 $a + r$에서의 멱급수의 항의 급수이다.
:::

:::proof
(K…)는 [[real-number-arithmetic]]의 진술이고, "순서 성질 (1)"처럼 쓴 것은 [[order-properties-of-reals]]의 번호이다. 정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z8)로 다루고, 순서 성질 (10)에 의해 실수의 부등식으로 읽는다. 자연수는 양의 정수이다([[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]). 거리공간의 항목들([[pointwise-convergence]], [[uniform-convergence]])은 $Y = \mathbb{R}$(보통 거리)에 쓴다.

**거듭제곱의 두 사실.** $0 \le x \le 1$이고 $p$가 $0$ 이상인 정수라 하자. (가) $0 \le x^p \le 1$이다: [[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (i)에 의해 $0 \le x^p$이고, 같은 항목의 (6)의 (ii)와 (2)의 (iv)에 의해 $x^p \le 1^p = 1$이다. (나) $x^{p+1} \le x^p$이다: 같은 항목의 (1)에 의해 $x^{p+1} = x \cdot x^p$이고, $0 \le x^p$, $x \le 1$이므로 순서 성질 (4)의 (iii)에 의해 $x \cdot x^p \le 1 \cdot x^p = x^p$이다.

**1의 증명.** $x$를 $0 \le x \le 1$인 실수라 하자. $m < k$이므로 (Z1)에 의해 $m + 1 \le k$이고, (Z7)에 의해 $N = k - m$은 $1$ 이상인 정수, 곧 자연수이다. $i$번째 항이 $a_i = c_{m+i}$인 수열 $(a_i)$와 $b_i = x^{m+i}$인 수열 $(b_i)$를 생각한다([[sequence]]의 (1). $m + i \ge 1$이므로 $c_{m+i}$는 정해진 실수이다). $(a_i)$의 부분합을 $A_i = \sum_{l=1}^{i} a_l$($A_0 = 0$)이라 하자.

- (다) (합의 첨자 옮기기) $m \ge 0$이므로 [[series-indexed-from-zero]]의 (3)에 의해 $\sum_{n=m+1}^{j}$꼴의 합은 $1$부터 번호가 붙은 수열의 유한 합이다. [[splitting-and-shifting-finite-sums|유한 합의 쪼개기와 첨자 옮기기]]의 (2)를 $r = -m$으로 쓰면, $m + 1 \le j \le k$인 정수 $j$에서
  $$
  \sum_{n=m+1}^{j} c_n = \sum_{i=1}^{j-m} c_{m+i} = A_{j-m}
  $$
  이고, 같은 방법으로 $\sum_{n=m+1}^{k} c_n x^n = \sum_{i=1}^{N} c_{m+i} x^{m+i} = \sum_{i=1}^{N} a_i b_i$이다.
- (라) $1 \le i \le N$인 정수 $i$에서 $j = m + i$는 $m + 1 \le j \le k$를 만족하므로, (다)와 가정에 의해 $|A_i| \le \eta$이다.
- (마) (가)와 (나)에 의해 모든 자연수 $i$에서 $0 \le b_i$이고 $b_{i+1} \le b_i$이므로, 순서 성질 (3)의 (i)에 의해 $0 \le b_i - b_{i+1}$이다.

[[summation-by-parts|부분합으로 바꾸어 더하기]]의 (2)를 $n = N$으로 쓰면
$$
\sum_{i=1}^{N} a_i b_i = A_N b_N + \sum_{i=1}^{N-1} A_i (b_i - b_{i+1})
$$
이다($N = 1$이면 오른쪽의 합은 빈 합이다). [[absolute-value|절댓값]]의 (4)와 (1), (마)에 의해 $|A_N b_N| = |A_N|\, b_N$이고 $1 \le i \le N - 1$에서 $|A_i (b_i - b_{i+1})| = |A_i|\,(b_i - b_{i+1})$이며, (라)와 순서 성질 (4)의 (iii)에 의해 이것들은 각각 $\eta\, b_N$, $\eta\,(b_i - b_{i+1})$ 이하이다. [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (5), (3), (1)에 의해
$$
\begin{aligned}
&\Bigl| \sum_{i=1}^{N-1} A_i (b_i - b_{i+1}) \Bigr| \\
&\quad \le \sum_{i=1}^{N-1} \eta\,(b_i - b_{i+1}) \\
&\quad = \eta \sum_{i=1}^{N-1} (b_i - b_{i+1})
\end{aligned}
$$
이다. [[telescoping-sum|망원 합]]의 (3)을 $m = 1$, $n = N - 1$로 쓰면 $\sum_{i=1}^{N-1} (b_{i+1} - b_i) = b_N - b_1$이고, 유한 합의 선형성 (1)을 상수 $-1$에 쓰면 $\sum_{i=1}^{N-1} (b_i - b_{i+1}) = b_1 - b_N$이다. [[triangle-inequality|삼각부등식]]의 (1)과 순서 성질 (2)의 (iii)에 의해
$$
\begin{aligned}
\Bigl| \sum_{i=1}^{N} a_i b_i \Bigr| &\le \eta\, b_N + \eta\,(b_1 - b_N) \\
&= \eta\, b_1 = \eta\, x^{m+1}
\end{aligned}
$$
이다. (다)에 의해 왼쪽은 $\bigl| \sum_{n=m+1}^{k} c_n x^n \bigr|$이다. 끝으로 (가)에 의해 $x^{m+1} \le 1$이고 $0 \le \eta$이므로 순서 성질 (4)의 (iii)에 의해 $\eta\, x^{m+1} \le \eta$이다.

**3과 4의 증명.** (3)의 경우 $x_0 = a + r$, $K = [a, a + r]$, (4)의 경우 $x_0 = a - r$, $K = [a - r, a]$로 두고, 두 경우를 함께 증명한다. $\ell = x_0 - a$로 두면 (K1)–(K5)에 의해 (3)에서는 $\ell = r$, (4)에서는 $\ell = -r$이고, 어느 경우에나 $\ell \ne 0$이다. [[interval]]의 (3)에 의해 $x_0 \in K$이다.

- (바) ($K$의 점의 비율) $x \in K$이면 $t = (x - a)\,\ell^{-1}$은 $0 \le t \le 1$이고 $x - a = \ell\, t$이다. (3)에서는 $a \le x \le a + r$이므로 순서 성질 (2)의 (ii)에 의해 $0 \le x - a \le r$이고, 순서 성질 (6)의 (i)에 의해 $0 < r^{-1}$이므로 순서 성질 (4)의 (iii)에 의해 $0 \le (x - a)\, r^{-1} \le r r^{-1} = 1$이다. (4)에서는 $a - r \le x \le a$이므로 순서 성질 (2)의 (ii)와 (3)의 (iii)에 의해 $0 \le a - x \le r$이고, (K9)와 (K12)의 (ii), (iii), (vi)에 의해 $(-r)^{-1} = -(r^{-1})$이고 $(x - a)(-r)^{-1} = (a - x)\, r^{-1}$이므로, 앞의 경우와 같이 $0 < r^{-1}$과 순서 성질 (4)의 (iii)에 의해 $0 \le (a - x)\, r^{-1} \le 1$이다. 두 경우 모두 (K1), (K2), (K4), (K8)의 (iii)에 의해 $\ell\, t = (x - a)\,(\ell^{-1}\ell) = x - a$이다.
- (사) (항의 꼴) $0$ 이상인 정수 $n$에서 $d_n = c_n \ell^n$으로 두면, $(d_n)_{n \ge 0}$은 $x_0$에서의 멱급수의 항 $\bigl(c_n (x_0 - a)^n\bigr)_{n \ge 0}$이고, 가정에 의해 그 급수는 수렴한다. $x \in K$이고 $t$가 (바)의 수이면 [[power-of-a-real-number|실수의 거듭제곱]]의 (2)의 (iii)과 (K2)에 의해 $h_n(x) = c_n (\ell t)^n = (c_n \ell^n)\, t^n = d_n t^n$이다.

*고른 수렴.* $\varepsilon$을 양의 실수라 하자. 순서 성질 (8)에 의해 $0 < \varepsilon/2 < \varepsilon$이다. [[series-indexed-from-zero]]의 (12)를 $(d_n)_{n \ge 0}$에 쓰면 $0$ 이상인 정수 $M$이 있어 $M \le p < j$인 모든 정수 $p$, $j$에서 $\bigl| \sum_{n=p+1}^{j} d_n \bigr| < \varepsilon/2$이다. $M \le m < k$인 정수 $m$, $k$와 $x \in K$를 잡자. $m + 1 \le j \le k$인 모든 정수 $j$에서 $M \le m < j$이므로 $\bigl| \sum_{n=m+1}^{j} d_n \bigr| \le \varepsilon/2$이다. (1)을 수열 $(d_n)_{n \ge 0}$, $\eta = \varepsilon/2$와 (바)의 $t$에 쓰고 (사)를 쓰면
$$
\begin{aligned}
\Bigl| \sum_{n=m+1}^{k} h_n(x) \Bigr| &= \Bigl| \sum_{n=m+1}^{k} d_n t^n \Bigr| \\
&\le \frac{\varepsilon}{2} < \varepsilon
\end{aligned}
$$
이다. 첫 등호는 두 합의 항이 번호마다 같기 때문이다. $(h_n|_K)_{n \ge 0}$의 0부터의 부분합 함수를 $G_m$이라 하면 [[series-of-functions|함수항 급수]]의 (6)의 (iii)에 의해 $G_k(x) - G_m(x) = \sum_{n=m+1}^{k} h_n(x)$이므로, 같은 (6)의 (iii)에 의해 $(h_n|_K)_{n \ge 0}$의 함수항 급수, 곧 $K$ 위의 $(h_n)_{n \ge 0}$의 함수항 급수는 고르게 수렴한다.

*합 함수.* 고르게 수렴하므로 [[series-of-functions]]의 (6)의 정의에 의해, $(h_n|_K)_{n \ge 0}$을 한 칸 옮긴 사상의 열의 부분합 함수의 열은 어떤 사상 $g : K \to \mathbb{R}$로 고르게 수렴하고, [[uniform-convergence|고른 수렴]]의 (1)에 의해 $g$로 점별 수렴한다. 곧 $(h_n|_K)_{n \ge 0}$의 함수항 급수는 $g$로 점별 수렴하고, [[series-of-functions]]의 (6)의 (i)에 의해 $K$의 모든 점 $x$에서 $\bigl(c_n (x - a)^n\bigr)_{n \ge 0}$의 급수가 수렴하고 그 합이 $g(x)$이다. 따라서 멱급수는 $K$의 모든 점에서 수렴하고 $g = s$이며, $K$ 위의 $(h_n)_{n \ge 0}$의 함수항 급수는 $s$로 고르게 수렴한다.

*연속.* [[power-series-converges-uniformly]]의 증명 첫머리와 같이, 각 $h_n$은 [[finite-sums-of-functions|함수의 유한 합]]의 (7)의 (iv)에 의해 연속미분가능하고 [[continuously-differentiable]]의 (1)에 의해 연속함수이며, [[continuous-function]]의 (5)에 의해 $h_n|_K$도 연속함수이다. $S = K$로 두고 [[termwise-continuity-and-integration|고르게 수렴하는 함수항 급수의 연속과 적분]]의 (6)과 (2)를 쓰면 합 함수 $s$는 연속함수이다.

*끝점의 값과 극한.* (사)에 의해 $s(x_0) = \sum_{n=0}^{\infty} d_n$이고, (3)에서는 $d_n = c_n r^n$, (4)에서는 $d_n = c_n (-r)^n$이다. $a < a + r$, $a - r < a$이므로(순서 성질 (2)의 (ii)) [[cluster-point|집적점]]의 (5)에 의해 $x_0$은 $K$의 집적점이다. $s$는 $x_0$에서 연속이므로 [[continuous-function]]의 (3)에 의해 $s$는 $x_0$에서 $s(x_0)$으로 수렴한다. [[limit-of-a-function|함수의 극한]]의 (6)에 의해 $x_0$은 $K - \{x_0\}$의 집적점이고 $s|_{K - \{x_0\}}$은 $x_0$에서 $s(x_0)$으로 수렴한다. 순서 성질 (1)의 (i), (iii)에 의해 $K - \{x_0\}$은 (3)에서 $[a, a + r)$, (4)에서 $(a - r, a]$이다.

**2의 증명.** (3)을 $a = 0$, $r = 1$로 쓴다. (K4), (K9)에 의해 $x - 0 = x$이고, [[power-of-a-real-number]]의 (2)의 (iv)에 의해 $1^n = 1$이므로 $1$에서의 멱급수의 항은 $(c_n)_{n \ge 0}$이다. 따라서 가정에 의해 멱급수는 $0 + 1 = 1$에서 수렴하고, (3)의 결론에서 $[a, a + r] = [0, 1]$, $h_n(x) = c_n x^n$, $s(1) = \sum_{n=0}^{\infty} c_n 1^n = \sum_{n=0}^{\infty} c_n$이다.

**5의 증명.** [[radius-of-convergence]]의 (7)의 (i)에 의해 $I$는 열린구간 $(a - \rho, a + \rho)$이고, (7)의 (ii)에 의해 $I$의 모든 점 $x$에서 $f(x) = \sum_{n=0}^{\infty} c_n (x - a)^n$이다. $a - \rho < a + \rho$이므로 [[cluster-point]]의 (5)에 의해 $a + \rho$와 $a - \rho$는 $I$의 집적점이다.

(i) $U = \{x \in I : |x - (a + \rho)| < \rho\}$로 두자. [[absolute-value|절댓값]]의 (8)에 의해 $|x - (a + \rho)| < \rho$인 것은 정확히 $a < x < a + 2\rho$일 때이고, $x \in I$는 $a - \rho < x < a + \rho$이므로, 순서 성질 (1)의 (v)에 의해 $U = (a, a + \rho)$이다. (3)을 $r = \rho$로 쓰면 연속함수 $s : [a, a + \rho] \to \mathbb{R}$가 있고, $U \subseteq [a, a + \rho]$이며([[interval]]의 (3)) $U$의 모든 점 $x$에서 $f(x) = s(x)$이다. 따라서 $f|_U = s|_U$이다. $a + \rho$는 [[cluster-point]]의 (5)에 의해 $U$의 집적점이다. $s$는 연속함수이고 $a + \rho$는 [[cluster-point]]의 (5)에 의해 $[a, a + \rho]$의 집적점이므로, [[continuous-function]]의 (3)에 의해 $s$는 $a + \rho$에서 $s(a + \rho) = \sum_{n=0}^{\infty} c_n \rho^n$으로 수렴한다. 따라서 [[limit-of-a-function]]의 (7)에 의해 $s|_U$, 곧 $f|_U$도 $a + \rho$에서 그 수로 수렴한다. 같은 항목의 (8)을 $\delta_0 = \rho$로 쓰면 $f$는 $a + \rho$에서 $\sum_{n=0}^{\infty} c_n \rho^n$으로 수렴한다.

(ii) $U' = \{x \in I : |x - (a - \rho)| < \rho\}$로 두면, 절댓값의 (8)에 의해 $|x - (a - \rho)| < \rho$인 것은 정확히 $a - 2\rho < x < a$일 때이므로 $U' = (a - \rho, a)$이다. (4)를 $r = \rho$로 쓰면 연속함수 $s : [a - \rho, a] \to \mathbb{R}$가 있고 $U' \subseteq [a - \rho, a]$, $f|_{U'} = s|_{U'}$이다. 앞과 같이 [[cluster-point]]의 (5)와 [[continuous-function]]의 (3)에 의해 $s$는 $a - \rho$에서 $s(a - \rho) = \sum_{n=0}^{\infty} c_n (-\rho)^n$으로 수렴하고, 같은 (5)에 의해 $a - \rho$는 $U'$의 집적점이므로, [[limit-of-a-function]]의 (7)과 (8)에 의해 $f$는 $a - \rho$에서 $\sum_{n=0}^{\infty} c_n (-\rho)^n$으로 수렴한다.

**6의 증명.** (i) $x \in [0, 1]$이고 $x < 1$인 것은 정확히 $0 \le x < 1$일 때이므로 $[0, 1]_{<1} = [0, 1)$이다. (2)에 의해 $1$은 $[0, 1)$의 집적점이고 $s|_{[0, 1)}$은 $1$에서 $\sum_{n=0}^{\infty} c_n$으로 수렴하므로, [[one-sided-limit|한쪽 극한]]의 정의에 의해 $s$는 $1$에서 왼쪽에서 그 수로 수렴한다.

(ii) 같은 방법으로 $[a, a + r]_{<a + r} = [a, a + r)$이고 $[a - r, a]_{>a - r} = (a - r, a]$이므로, (3)과 (4)의 마지막 문장이 한쪽 극한의 정의 그대로이다.

(iii) $I = (a - \rho, a + \rho)$의 모든 원소는 $a + \rho$보다 작고 $a - \rho$보다 크다. [[one-sided-limit]]의 (6)의 (iv)에 의해 $f$가 $a + \rho$에서 왼쪽에서 $L$로 수렴하는 것은 정확히 $a + \rho$가 $I$의 집적점이고 $f$가 $a + \rho$에서 $L$로 수렴할 때이고, 이것을 (8)로 오른쪽에 바꾼 것에 의해 $a - \rho$에서도 같다. (5)에 의해 결론을 얻는다. $\blacksquare$
:::

## 예시와 반례

:::example[(1)의 부등식을 두 항에 써 보기]
$0$ 이상인 정수 $n$에서 $c_n = (-1)^n (n + 1)^{-1}$이라 하고 $m = 0$, $k = 2$로 둡시다. $c_1 = -1/2$, $c_2 = 1/3$이고, 가정의 부분합은 $j = 1$에서 $|-1/2| = 1/2$, $j = 2$에서 $|-1/2 + 1/3| = 1/6$이므로 $\eta = 1/2$로 둘 수 있습니다. (1)은 $0 \le x \le 1$에서
$$
\Bigl| -\frac{x}{2} + \frac{x^2}{3} \Bigr| \le \frac{x}{2}
$$
라고 말합니다. 직접 확인하면 $-x/2 + x^2/3 = x\,(x/3 - 1/2)$이고, $0 \le x \le 1$에서 $-1/2 \le x/3 - 1/2 \le -1/6$이므로 $|x/3 - 1/2| \le 1/2$이어서 맞습니다. $x = 1$에서 왼쪽은 $1/6$이고 오른쪽은 $1/2$입니다. 오른쪽의 $\eta$가 $j = 1, 2$의 두 부분합의 절댓값 가운데 큰 쪽이기 때문입니다.
:::

:::example[교대 조화급수의 합을 (2)로 다시 얻기]
중심이 $0$이고 $c_0 = 0$, 자연수 $n$에서 $c_n = (-1)^{n+1} n^{-1}$인 멱급수를 봅시다.

- $1$에서 수렴합니다. [[alternating-series-test|교대급수 판정법]]의 (4)에 의해 $n$번째 항이 $(-1)^n n^{-1}$인 수열의 급수가 수렴하고, [[linearity-of-series|급수의 선형성]]의 (2)를 $-1$배에 쓰면 $n$번째 항이 $(-1)^{n+1} n^{-1}$인 수열의 급수도 수렴합니다. [[series-indexed-from-zero]]의 (8)에 의해 $(c_n)_{n \ge 0}$의 급수가 수렴하고 그 합은 $c_0 + \sum_{n=1}^{\infty} (-1)^{n+1} n^{-1} = \sum_{n=1}^{\infty} (-1)^{n+1} n^{-1}$입니다.
- (2)에 의해 $s|_{[0, 1)}$은 $1$에서 이 합으로 수렴합니다.
- 한편 [[logarithm-power-series|로그함수의 멱급수]]의 (3)에 의해 $0 \le x < 1$이면 $s(x) = \ln(1 + x)$입니다. $q(x) = 1 + x$로 정한 $q : [0, 1] \to \mathbb{R}$는 값이 $1$인 상수함수와 항등함수의 합이므로 [[continuous-function]]의 (4)와 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 연속함수이고 값이 모두 양수이므로, [[natural-logarithm|자연로그]]의 (2)와 [[composition-of-continuous-functions|연속함수의 합성]]의 (3), (2)에 의해 $x$에서의 값이 $\ln(1 + x)$인 함수 $[0, 1] \to \mathbb{R}$는 연속함수입니다. [[continuous-function]]의 (3)과 [[limit-of-a-function]]의 (6)에 의해 그 함수의 $[0, 1)$로의 제한, 곧 $s|_{[0, 1)}$은 $1$에서 $\ln 2$로 수렴합니다.

극한의 유일성([[limit-of-a-function]]의 (3))에 의해 $\sum_{n=1}^{\infty} (-1)^{n+1} n^{-1} = \ln 2$입니다. 같은 등식이 [[logarithm-power-series]]의 (2)에도 있습니다. 거기서는 나머지의 어림으로 $x = 1$에서 직접 얻었고, 여기서는 $0 \le x < 1$에서의 등식과 끝점까지의 연속으로 얻었습니다.
:::

:::counterexample[계수가 $(-1)^n$인 멱급수]
중심이 $0$이고 $c_n = (-1)^n$인 멱급수를 봅시다. $0 \le x < 1$이면 [[power-of-a-real-number]]의 (2)의 (iii)에 의해 $(-1)^n x^n = (-x)^n$이고 $|-x| < 1$이므로, [[series-indexed-from-zero]]의 (13)의 (ii)에 의해 멱급수는 $x$에서 수렴하고 합은 $(1 + x)^{-1}$입니다. $x$에서의 값이 $(1 + x)^{-1}$인 함수 $[0, 1] \to \mathbb{R}$는 연속함수입니다. $x$에서의 값이 $1 + x$인 함수 $[0, 1] \to \mathbb{R}$가 값이 $1$인 상수함수와 항등함수의 합이어서 [[continuous-function]]의 (4)와 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 연속함수이고 값이 $1$ 이상이어서 $0$이 아니므로, 같은 (3)의 $1/g$에 의한 것입니다. 따라서 [[continuous-function]]의 (3)과 [[limit-of-a-function]]의 (6)에 의해 $[0, 1)$ 위의 합은 $1$에서 $1/2$로 수렴합니다.

그러나 $x = 1$에서의 항은 $(-1)^n$이고, 수열 $\bigl((-1)^n\bigr)_{n \ge 1}$은 [[power-of-a-real-number]]의 (5)와 [[basic-limits|기본적인 극한]]의 (3)에 의해 발산하므로, [[terms-of-convergent-series-tend-to-zero|수렴하는 급수의 항은 0 으로 수렴한다]]의 (2)와 [[series-indexed-from-zero]]의 (8)에 의해 멱급수는 $1$에서 발산합니다. 그래서 (2)의 가정 "$\sum c_n$이 수렴한다"를 "$[0, 1)$ 위의 합이 $1$에서 수렴한다"로 바꿀 수 없습니다. 곧 (2)의 역은 성립하지 않습니다.
:::

## 확인 질문

:::check[중심이 $0$이고 $c_0 = 0$, 자연수 $n$에서 $c_n = 1/n$인 멱급수에 (3)과 (4) 가운데 어느 것을 쓸 수 있는가?]
$r = 1$로 (4)를 쓸 수 있고 (3)은 쓸 수 없습니다. [[power-series-examples|멱급수의 예]]의 (3)에 의해 이 멱급수는 $x = -1$에서 (조건)수렴하고 $x = 1$에서 발산하기 때문입니다. 따라서 (4)에 의해 $[-1, 0]$ 위의 합 $s$는 연속함수이고, $s|_{(-1, 0]}$은 $-1$에서 $s(-1) = \sum_{n=0}^{\infty} c_n (-1)^n$으로 수렴합니다. 이 합은 $n \ge 1$의 항이 $(-1)^n n^{-1}$인 급수의 합이므로([[series-indexed-from-zero]]의 (8)) [[logarithm-power-series]]의 (2)에 의해 $-\ln 2$입니다.
:::

:::check[멱급수가 $a + r$에서도 $a - r$에서도 수렴하면 그 합은 $[a - r, a + r]$ 위에서 연속함수인가?]
그렇습니다. (3)과 (4)에 의해 멱급수는 $[a - r, a + r]$의 모든 점에서 수렴하므로 $x$에서의 값이 $\sum_{n=0}^{\infty} c_n (x - a)^n$인 함수 $s : [a - r, a + r] \to \mathbb{R}$가 있고, $(h_n)_{n \ge 0}$의 함수항 급수는 $[a, a + r]$ 위에서와 $[a - r, a]$ 위에서 $s$의 제한으로 고르게 수렴합니다. 곧 $(h_n|_{[a - r, a + r]})_{n \ge 0}$을 한 칸 옮긴 사상의 열의 부분합 함수의 열이 두 부분집합 위에서 각각 $s$의 제한으로 고르게 수렴하므로, [[uniform-convergence|고른 수렴]]의 (7)에 의해 합집합 $[a - r, a + r]$ 위에서 $s$로 고르게 수렴합니다. 각 $h_n$은 연속함수이므로 [[termwise-continuity-and-integration]]의 (6)과 (2)에 의해 $s$는 연속함수입니다.
:::
