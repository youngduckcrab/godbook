---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-basic-analysis
    loc: "5.1.4 소절, Exercise 5.1.11 a) (p.189) — 문제 'i/(n² + i²) 의 합의 극한'과 같은 발상(적분가능한 함수의 [0, 1] 위의 균등 분할 오른쪽 끝 합 (1/n)Σ f(i/n) 의 극한이 적분이다)"
  - ref: lebl-basic-analysis
    loc: "5.1.4 소절, Exercise 5.1.15 (p.190) — 문제 '리만 합이 모두 같은 분할'과 같은 결론(한 분할에서 L(P, f) = U(P, f) 이면 f 는 상수함수이다). 이 문제의 가정은 리만 합이 모두 같다는 것이다"
  - ref: trench-real-analysis
    loc: "3.3 Properties of the Integral, 연습문제 3.3.12, trench_real_analysis.tex:10922–10929 — 문제 '립시츠 연속인 함수의 리만 합의 오차'와 같은 부등식(|σ − ∫f| ≤ M(b − a)‖P‖). 출처의 가정은 |f′| ≤ M 이다"
  - ref: lebl-basic-analysis
    loc: "5.1.4 소절, Exercise 5.1.12, 5.1.13 (p.190) — 문제 '균등 분할과 모든 표본점 함수로 하는 판정'과 같은 발상(모든 표본점의 리만 합이 한 수에 가까우면 적분가능하고 그 수가 적분이다). 출처는 작은 구간이 모두 짧은 모든 분할을 쓴다"
  - ref: lebl-basic-analysis
    loc: "5.2.5 소절, Exercise 5.2.12 (p.198) — 문제 '메시가 더 작은데 상합이 더 큰 두 분할'의 함수는 출처의 기본 계단함수 φ_I 에서 I = (1, 2) 로 둔 것이다"
  - ref: lebl-basic-analysis
    loc: "5.1.4 소절, Exercise 5.1.10 (p.189) — 문제 '메시가 더 작은데 상합이 더 큰 두 분할'과 같은 발상(세분이 아닌 분할 사이에서는 다르부 합이 메시를 따라 단조이지 않을 수 있다. 출처는 균등 분할의 하합의 수열을 묻는다)"
added: 2026-11-29
---

:::exercise[두 균등 분할을 합친 분할의 메시]
$[0, 1]$의 균등 분할 $P_n$을 생각한다.

1. $P_2 \cup P_3$의 점과 작은 구간의 길이를 모두 적고 메시를 구하라.
2. $m \le n$인 자연수 $m$, $n$에 대하여 $\operatorname{mesh}(P_m \cup P_n) = 1/n$임을 보여라.
:::

:::solution
아래에서 "분할"은 [[partition-of-an-interval|구간의 분할]]의 번호이고, "메시"는 [[mesh-of-a-partition|분할의 메시]]의 번호이다. $[0, 1]$에서 $h_n = 1/n$이고 [[uniform-partition|균등 분할]]의 (1)에 의해 $P_n$의 점은 $i/n$($0 \le i \le n$)이다.

**1.** $P_2 = \{0, 1/2, 1\}$, $P_3 = \{0, 1/3, 2/3, 1\}$이므로 $P_2 \cup P_3 = \{0, 1/3, 1/2, 2/3, 1\}$이고, $0 < 1/3 < 1/2 < 2/3 < 1$이므로 분할 (5)에 의해 그 점은 차례로 이 다섯 수이다. 작은 구간의 길이는 $1/3$, $1/6$, $1/6$, $1/3$이고, 메시의 정의에 의해 $\operatorname{mesh}(P_2 \cup P_3) = \max\{1/3, 1/6\} = 1/3$이다. 원소의 개수가 $5$로 같은 $P_4$의 메시는 메시 (5)에 의해 $1/4$이므로, 원소가 같은 개수여도 메시는 다를 수 있다.

**2.** $Q = P_m \cup P_n$으로 두면 [[refinement-of-a-partition|분할의 세분]]의 (2)에 의해 $Q$는 $[0, 1]$의 분할이고 $P_n$의 세분이다. 메시 (4)의 (ii)와 (5)에 의해 $\operatorname{mesh} Q \le \operatorname{mesh} P_n = 1/n$이다.

거꾸로 $Q$의 점을 $y_0, \dots, y_k$라 하자. 분할 (1)에 의해 $k \ge 1$이고 $y_0 = 0$이다. $1/n \in P_n \subseteq Q$이고 분할 (1)에 의해 $Q$의 원소는 모두 점이므로 $1/n = y_j$인 $j$가 있으며, $1/n \ne 0 = y_0$이므로 $j \ne 0$, 곧 $1 \le j$이고 분할 (1)에 의해 $y_1 \le y_j = 1/n$이다. 한편 $y_1 \in Q$이므로 $y_1 = i/m$($0 \le i \le m$)이거나 $y_1 = i/n$($0 \le i \le n$)인 정수 $i$가 있다. $y_1 \ne y_0 = 0$이므로 $i \ne 0$이고, $0 \le i$에서 [[well-ordering-principle|정렬 원리]]의 (Z5)와 [[prime-number|소수]]의 (Z1)에 의해 $1 \le i$이다. $m \le n$이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (6)의 (ii)에 의해($m = n$이면 같다) $1/n \le 1/m$이고, 같은 항목의 (4)의 (iii)에 의해 어느 경우나 $1/n \le y_1$이다. 따라서 $y_1 = 1/n$이고 $Q$의 첫째 작은 구간의 길이는 $y_1 - y_0 = 1/n$이며, 메시 (1)에 의해 $1/n \le \operatorname{mesh} Q$이다. 실수의 순서의 성질의 (1)의 (ii)에 의해 $\operatorname{mesh} Q = 1/n$이다.
:::

:::exercise[i/(n² + i²) 의 합의 극한]
$n$번째 항이
$$
s_n = \sum_{i=1}^{n} \frac{i}{n^2 + i^2}
$$
인 수열이 $(\ln 2)/2$로 수렴함을 리만 합으로 보이고, 모든 자연수 $n$에서
$$
0 \le s_n - \frac{\ln 2}{2} \le \frac{1}{2n}
$$
임을 보여라.
:::

:::solution
아래에서 "균등 리만 합"은 [[uniform-riemann-sums|균등 분할의 리만 합]]의 번호이고, "연속미분"은 [[continuously-differentiable|연속미분가능한 함수]]의 번호이다. $f(x) = x(1 + x^2)^{-1}$로 정한 $f : [0, 1] \to \mathbb{R}$를 생각한다. 여기서 $x^2 = xx$이고, $1 \le 1 + x^2$이므로 분모는 $0$이 아니다.

**$f$는 단조증가이고 적분가능.** 연속미분 (4)에 의해 항등함수, 상수함수와 $x^2$으로 정한 함수는 연속미분가능하고, (3)에 의해 $g(x) = 1 + x^2$은 연속미분가능하며 $g'(x) = 2x$이다. 연속미분 (6)에 의해 $f$는 연속미분가능하고
$$
\begin{aligned}
f'(x) &= \bigl(1 \cdot (1 + x^2) - x \cdot 2x\bigr) \\
&\quad \cdot \bigl(g(x)^2\bigr)^{-1} \\
&= (1 - x^2)\bigl(g(x)^2\bigr)^{-1}
\end{aligned}
$$
이다. $0 \le x \le 1$이면 [[order-properties-of-reals|실수의 순서의 성질]]의 (7)의 (ii)에 의해 $x^2 \le 1$이므로 $0 \le 1 - x^2$이고, $0 < (g(x)^2)^{-1}$이므로 $0 \le f'(x)$이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $f$는 단조증가이고, [[monotone-implies-integrable|단조함수의 적분가능성]]의 (4)에 의해 리만 적분가능하다.

**$s_n$은 리만 합.** $[0, 1]$에서 $h_n = 1/n$이므로 균등 리만 합 (1)에 의해 $P_n$의 오른쪽 끝 표본점 함수의 리만 합은 $h_n\sum_{i=1}^{n} f(i/n)$이다. $1 \le i \le n$이면 [[real-number-arithmetic|실수의 계산 법칙]]에 의해
$$
\begin{aligned}
\frac{1}{n}\,f\Bigl(\frac{i}{n}\Bigr) &= \frac{1}{n} \cdot \frac{i}{n} \cdot \frac{n^2}{n^2 + i^2} \\
&= \frac{i}{n^2 + i^2}
\end{aligned}
$$
이므로, [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (1)과 [[finite-sum-of-reals|실수의 유한 합]]의 (4)에 의해 이 리만 합은 $s_n$이다.

**적분값.** $g$는 연속미분가능하고 $[0, 1]$에서 양수이므로 [[integrals-with-logarithm-and-exponential|로그와 지수로 구하는 적분]]의 (4)에 의해 $\int_0^1 2x(1 + x^2)^{-1}\,dx = \ln 2 - \ln 1 = \ln 2$이다([[natural-logarithm|자연로그]]의 (1)). $f = 2^{-1}\bigl(2x(1 + x^2)^{-1}\bigr)$이므로 [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 $\int_0^1 f = (\ln 2)/2$이다.

**수렴과 어림.** 균등 리만 합 (2)에 의해 $(s_n)$은 $\int_0^1 f = (\ln 2)/2$로 수렴한다. $f$는 단조증가이므로 [[riemann-sum|리만 합]]의 (6)에 의해 $s_n = U(P_n, f)$이고, [[riemann-integral|리만 적분]]의 (1)에 의해 $(\ln 2)/2 \le s_n$이다. 균등 리만 합 (5)에 의해 $|s_n - (\ln 2)/2| \le |f(1) - f(0)|\,h_n = \tfrac12 \cdot \tfrac1n$이다($f(1) = 1/2$, $f(0) = 0$). 두 사실을 합치면 $0 \le s_n - (\ln 2)/2 \le 1/(2n)$이다.
:::

:::exercise[리만 합이 모두 같은 분할]
$a < b$이고 $f : [a, b] \to \mathbb{R}$이며 $P$가 $[a, b]$의 분할이라 하자($f$가 유계라는 것은 가정하지 않는다). $P$의 모든 표본점 함수 $c$, $c'$에서 $R(P, c, f) = R(P, c', f)$이면 $f$가 상수함수임을 보여라. 거꾸로 상수함수는 어느 분할에서나 이 성질을 가짐도 보여라.
:::

:::solution
아래에서 "리만 합"은 [[riemann-sum|리만 합]]의 번호이고, "분할"은 [[partition-of-an-interval|구간의 분할]]의 번호이다. $P$의 점을 $x_0, \dots, x_n$이라 하고, $c$를 리만 합 (1)의 왼쪽 끝 표본점 함수라 하자.

**작은 구간마다 상수.** $1 \le j \le n$인 정수 $j$와 $x_{j-1} \le t \le x_j$인 $t$를 잡고, $c'$을 $c$의 $j$번째 표본점을 $t$로 바꾼 표본점 함수라 하자. 가정과 리만 합 (2)에 의해
$$
\begin{aligned}
0 &= R(P, c', f) - R(P, c, f) \\
&= \bigl(f(t) - f(x_{j-1})\bigr)\Delta x_j
\end{aligned}
$$
이다. 분할 (2)에 의해 $\Delta x_j > 0$이므로 양변에 $(\Delta x_j)^{-1}$을 곱하면([[real-number-arithmetic|실수의 계산 법칙]]) $f(t) = f(x_{j-1})$이다. 특히 $t = x_j$로 두면 $f(x_j) = f(x_{j-1})$이다.

**이웃한 구간을 잇기.** $0 \le i \le n$인 $i$마다 실수 $f(x_i)$가 정해지므로, [[telescoping-sum|망원 합]]의 (1)에 의해 $1 \le j \le n$이면 $f(x_j) - f(x_0) = \sum_{i=1}^{j}\bigl(f(x_i) - f(x_{i-1})\bigr)$이다. 위에서 각 항은 $0$이므로 [[finite-sum-of-reals|실수의 유한 합]]의 (4)와 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (2)에 의해 이 합은 $j \cdot 0 = 0$이다. 분할 (1)의 $x_0 = a$에 의해 $0 \le j \le n$인 모든 $j$에서 $f(x_j) = f(a)$이다.

**결론.** $x \in [a, b]$이면 분할 (3)의 (i)에 의해 $x \in [x_{j-1}, x_j]$인 $j$가 있고, 위에 의해 $f(x) = f(x_{j-1}) = f(a)$이다. 따라서 $f$는 값이 $f(a)$인 상수함수이다.

**거꾸로.** $f$가 값이 $k$인 상수함수이면 리만 합 (5)에 의해 어느 분할 $P$와 그 표본점 함수 $c$에서나 $R(P, c, f) = k(b - a)$이므로 모든 리만 합이 같다.
:::

:::exercise[립시츠 연속인 함수의 리만 합의 오차]
$a < b$이고 $f : [a, b] \to \mathbb{R}$이며, 실수 $K$가 $[a, b]$의 모든 $x$, $y$에서 $|f(x) - f(y)| \le K|x - y|$를 만족한다고 하자.

1. $0 \le K$이고 $f$가 리만 적분가능함을 보여라.
2. $[a, b]$의 모든 분할 $P$와 $P$의 모든 표본점 함수 $c$에서
   $$
   \begin{aligned}
   &\left|R(P, c, f) - \int_a^b f\right| \\
   &\quad \le K(b - a)\operatorname{mesh} P
   \end{aligned}
   $$
   임을 보여라.
3. $[0, 1]$ 위의 $f(x) = x^2$에서 $\operatorname{mesh} P < 1/100$이면 모든 리만 합이 $1/3$에 $1/50$보다 가까움을 보여라.
:::

:::solution
아래에서 "순서 성질"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이고, "절댓값"은 [[absolute-value|절댓값]]의 번호이다. $P$의 점을 $x_0, \dots, x_n$이라 하고 $m_i$, $M_i$는 [[darboux-sums|다르부 합]]의 것이다.

**1.** $x = b$, $y = a$로 두면 절댓값의 (2)와 가정에 의해 $0 \le |f(b) - f(a)| \le K(b - a)$이다. $b - a > 0$이므로 순서 성질 (6)의 (iv)에 의해 $0 \le K$이다. 그러면 $K$는 [[lipschitz-continuity|립시츠 연속]]의 뜻의 립시츠 상수이므로 그 (2)에 의해 $f$는 연속함수이고, [[continuous-implies-integrable|연속함수의 적분가능성]]의 (1)에 의해 리만 적분가능하다. [[riemann-integral|리만 적분]]의 정의에 의해 $f$는 유계이다.

**2.** $1 \le i \le n$이라 하고 $D = [x_{i-1}, x_i]$로 두자. $x$, $y \in D$이면 $x_{i-1} \le x, y \le x_i$에서 $-\Delta x_i \le x - y \le \Delta x_i$이므로 절댓값의 (7)에 의해 $|x - y| \le \Delta x_i$이고, $0 \le K$이므로 순서 성질 (4)의 (iii)에 의해
$$
|f(x) - f(y)| \le K|x - y| \le K\,\Delta x_i
$$
이다. $f$는 $D$ 위에서 유계이므로 [[supremum-of-function-values|함숫값의 상한과 하한]]의 (4)를 $r = K\,\Delta x_i$에 쓰면 $M_i - m_i = \sup f(D) - \inf f(D) \le K\,\Delta x_i$이다. [[mesh-of-a-partition|분할의 메시]]의 (1)에 의해 $\Delta x_i \le \operatorname{mesh} P$이고 $0 < \Delta x_i$이므로, 순서 성질 (4)의 (iii)에 의해 $(M_i - m_i)\Delta x_i \le K\,\Delta x_i\,\Delta x_i \le K\operatorname{mesh} P\,\Delta x_i$이다. 다르부 합의 (3), [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (3), (1)과 [[partition-of-an-interval|구간의 분할]]의 (7)에 의해
$$
\begin{aligned}
&U(P, f) - L(P, f) \\
&\quad = \sum_{i=1}^{n} (M_i - m_i)\Delta x_i \\
&\quad \le K\operatorname{mesh} P\sum_{i=1}^{n}\Delta x_i \\
&\quad = K(b - a)\operatorname{mesh} P
\end{aligned}
$$
이다. [[riemann-sum|리만 합]]의 (3)과 리만 적분의 (1)에 의해 $R(P, c, f)$와 $\int_a^b f$는 모두 $L(P, f)$ 이상 $U(P, f)$ 이하이므로, 그 차는 $-(U(P, f) - L(P, f))$ 이상 $U(P, f) - L(P, f)$ 이하이고, 절댓값의 (7)에 의해 그 절댓값은 $U(P, f) - L(P, f)$ 이하이다. 두 부등식을 이으면 구하는 부등식이다.

**3.** $x$, $y \in [0, 1]$이면 $0 \le x + y \le 2$이므로 절댓값의 (4), (1)에 의해 $|x^2 - y^2| = |x + y|\,|x - y| \le 2|x - y|$이다. 곧 $K = 2$가 가정을 만족한다. [[riemann-integral-examples|리만 적분의 예]]의 (2)에 의해 $\int_0^1 x^2\,dx = 1/3$이다. 2에 의해 $\operatorname{mesh} P < 1/100$이면 모든 표본점 함수 $c$에서 $|R(P, c, f) - 1/3| \le 2 \cdot 1 \cdot \operatorname{mesh} P < 2/100 = 1/50$이다.
:::

:::exercise[표본점이 둘인 곱의 합]
$a < b$이고 $f$, $g : [a, b] \to \mathbb{R}$가 리만 적분가능하다고 하자. $[a, b]$의 분할 $P$(점 $x_0, \dots, x_n$)와 $P$의 두 표본점 함수 $c$, $d$에 대하여 합
$$
\sum_{i=1}^{n} f(c_i)\,g(d_i)\,\Delta x_i
$$
를 생각하고, 이 문제에서 이 합을 $T(P, c, d)$로 쓴다. 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $\operatorname{mesh} P < \delta$인 모든 분할 $P$와 그 모든 표본점 함수 $c$, $d$에서 $T(P, c, d)$가 $\int_a^b fg$에 $\varepsilon$보다 가까움을 보여라. $d = c$이면 이 합은 $fg$의 리만 합이다.
:::

:::solution
아래에서 "다르부"는 [[darboux-sums|다르부 합]]의 번호이고, "선형성"은 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 번호, "절댓값"은 [[absolute-value|절댓값]]의 번호이다. $m_i(g)$, $M_i(g)$는 다르부 합의 것이다.

**준비.** [[product-is-integrable|곱의 적분가능성]]의 (1)에 의해 $fg$는 적분가능하다. [[riemann-integral|리만 적분]]의 정의에 의해 $f$와 $g$는 유계이므로 $[a, b]$의 모든 $x$에서 $|f(x)| \le B$인 실수 $B$가 있고([[bounded-function|유계인 함수]]), 절댓값의 (2)에 의해 $0 \le |f(a)| \le B$이다. [[real-valued-function|실함수와 그 연산]]의 (4)에 의해 $(fg)(c_i) = f(c_i)\,g(c_i)$이므로 $T(P, c, c) = R(P, c, fg)$이다.

**두 합의 차.** 선형성 (1)에 의해
$$
\begin{aligned}
&T(P, c, d) - R(P, c, fg) \\
&\quad = \sum_{i=1}^{n} f(c_i)\bigl(g(d_i) - g(c_i)\bigr)\Delta x_i
\end{aligned}
$$
이다. $1 \le i \le n$이면 다르부 (1)에 의해 $m_i(g) \le g(c_i) \le M_i(g)$이고 $m_i(g) \le g(d_i) \le M_i(g)$이므로 $-(M_i(g) - m_i(g)) \le g(d_i) - g(c_i) \le M_i(g) - m_i(g)$이고, 절댓값의 (7)에 의해 $|g(d_i) - g(c_i)| \le M_i(g) - m_i(g)$이다. 절댓값의 (4), (1)과 [[order-properties-of-reals|실수의 순서의 성질]]의 (11)의 (i)에 의해 $\bigl|f(c_i)\bigl(g(d_i) - g(c_i)\bigr)\Delta x_i\bigr| \le B\bigl(M_i(g) - m_i(g)\bigr)\Delta x_i$이다. 선형성 (5), (3), (1)과 다르부 (3)에 의해
$$
\begin{aligned}
&\bigl|T(P, c, d) - R(P, c, fg)\bigr| \\
&\quad \le B\bigl(U(P, g) - L(P, g)\bigr)
\end{aligned}
$$
이다. 이것을 (가)라 부른다.

**$\delta$ 정하기.** $\varepsilon > 0$이라 하자. [[riemann-integral-as-limit-of-riemann-sums|리만 합의 극한으로 본 리만 적분]]의 (1)을 $fg$, $I = \int_a^b fg$와 $\varepsilon/2$에 쓰면 양수 $\delta_1$이 있어 $\operatorname{mesh} P < \delta_1$인 모든 분할과 표본점 함수 $c$에서 $\bigl|R(P, c, fg) - \int_a^b fg\bigr| < \varepsilon/2$이다. $\eta = \varepsilon\bigl(2(B + 1)\bigr)^{-1}$은 양수이고, [[darboux-sums-and-mesh|메시가 작으면 다르부 합이 적분에 가깝다]]의 (4)를 $g$와 $\eta$에 쓰면 양수 $\delta_2$가 있어 $\operatorname{mesh} P < \delta_2$인 모든 분할에서 $U(P, g) - L(P, g) < \eta$이다. $\delta = \min\{\delta_1, \delta_2\}$로 두면 절댓값의 (10)에 의해 $\delta$는 양수이고 $\delta \le \delta_1$, $\delta \le \delta_2$이다.

**결론.** $\operatorname{mesh} P < \delta$이면 실수의 순서의 성질의 (1)의 (v)에 의해 $\operatorname{mesh} P < \delta_1$이고 $\operatorname{mesh} P < \delta_2$이다. (가)와 $0 \le B < B + 1$, $0 < \eta$에 의해 $\bigl|T(P, c, d) - R(P, c, fg)\bigr| \le B\eta < (B + 1)\eta = \varepsilon/2$이다(같은 항목의 (4)의 (iii), (i)). [[triangle-inequality|삼각부등식]]의 (4)에 의해
$$
\begin{aligned}
&\Bigl|T(P, c, d) - \int_a^b fg\Bigr| \\
&\quad \le \bigl|T(P, c, d) - R(P, c, fg)\bigr| \\
&\qquad + \Bigl|R(P, c, fg) - \int_a^b fg\Bigr| \\
&\quad < \varepsilon
\end{aligned}
$$
이다.
:::

:::exercise[균등 분할과 모든 표본점 함수로 하는 판정]
$a < b$이고 $f : [a, b] \to \mathbb{R}$이며($f$가 유계라는 것은 가정하지 않는다) $P_n$은 $[a, b]$의 균등 분할이다. 실수 $I$가 다음을 만족한다고 하자: 모든 양수 $\varepsilon$에 대하여 자연수 $N$이 있어, $N \le n$인 모든 자연수 $n$과 $P_n$의 모든 표본점 함수 $c$에서 $|R(P_n, c, f) - I| < \varepsilon$이다. 그러면 $f$가 리만 적분가능하고 $\int_a^b f = I$임을 보여라.
:::

:::solution
아래에서 "리만 합과 다르부"는 [[riemann-sums-and-darboux-sums|리만 합과 다르부 합]]의 번호이고, $\mathcal{E}_P$는 그 항목의 기호, 곧 $f$의 $P$ 위의 리만 합 전체의 집합이다. "절댓값"은 [[absolute-value|절댓값]]의 번호이다.

**유계.** 가정을 $\varepsilon = 1$에 써서 자연수 $N_1$을 얻는다. $P_{N_1}$의 모든 표본점 함수 $c$에서 $|R(P_{N_1}, c, f) - I| < 1$이므로 절댓값의 (8)에 의해 $I - 1 < R(P_{N_1}, c, f) < I + 1$이다. 곧 $\mathcal{E}_{P_{N_1}}$은 하계 $I - 1$과 상계 $I + 1$을 가져 유계이고, 리만 합과 다르부 (4)에 의해 $f$는 유계이다.

**상합과 하합을 누르기.** $\varepsilon > 0$이라 하자. [[order-properties-of-reals|실수의 순서의 성질]]의 (6)의 (i)과 (4)의 (i)에 의해 $\varepsilon/3 > 0$이므로, 가정을 $\varepsilon/3$에 써서 자연수 $N$을 얻고 $n = N$으로 둔다. $P_N$의 모든 표본점 함수 $c$에서 $I - \varepsilon/3 < R(P_N, c, f) < I + \varepsilon/3$이다. 그래서 $I + \varepsilon/3$은 $\mathcal{E}_{P_N}$의 상계이고, 리만 합과 다르부 (1)과 [[upper-bound-and-supremum|상계와 상한]]의 상한의 정의에 의해 $U(P_N, f) = \sup \mathcal{E}_{P_N} \le I + \varepsilon/3$이다. 같은 방법으로 $I - \varepsilon/3$은 $\mathcal{E}_{P_N}$의 하계이므로 $I - \varepsilon/3 \le \inf \mathcal{E}_{P_N} = L(P_N, f)$이다. 따라서
$$
\begin{aligned}
I - \frac{\varepsilon}{3} &\le L(P_N, f) \\
&\le U(P_N, f) \le I + \frac{\varepsilon}{3}
\end{aligned}
$$
이고(가운데는 [[darboux-sums|다르부 합]]의 (2)), $U(P_N, f) - L(P_N, f) \le 2\varepsilon/3 < \varepsilon$이다. 이것을 (가)라 부른다.

**적분가능.** (가)의 자연수 $N$은 양수 $\varepsilon$마다 있으므로 [[integrability-criterion|리만 적분가능성의 판정]]의 (6)의 첫 문장에 의해 $f$는 리만 적분가능하다.

**값.** $\varepsilon > 0$과 (가)의 $N$을 잡으면 [[riemann-integral|리만 적분]]의 (1)에 의해 $L(P_N, f) \le \int_a^b f \le U(P_N, f)$이므로 $I - \varepsilon/3 \le \int_a^b f \le I + \varepsilon/3$이고, 절댓값의 (8)에 의해 $\bigl|\int_a^b f - I\bigr| \le \varepsilon/3 \le \varepsilon$이다. 이것이 모든 양수 $\varepsilon$에서 성립하므로 실수의 순서의 성질의 (9)에 의해 $\bigl|\int_a^b f - I\bigr| \le 0$이고, 절댓값의 (2)에 의해 $\int_a^b f = I$이다.

**참고.** [[uniform-riemann-sums|균등 분할의 리만 합]]의 (3)이 보이듯이 표본점 함수를 $n$마다 하나씩만 정해 두면 이 결론은 성립하지 않을 수 있다. 여기서는 $P_n$의 **모든** 표본점 함수를 요구했기 때문에 상합과 하합까지 누를 수 있었다.
:::

:::exercise[메시가 더 작은데 상합이 더 큰 두 분할]
$1 < x < 2$이면 $f(x) = 1$, 그 밖의 $x$에서 $f(x) = 0$으로 정한 $f : [0, 3] \to \mathbb{R}$와 두 분할
$$
\begin{gathered}
P = \{0, 1, 2, 3\}, \\
Q = \Bigl\{0, \frac34, \frac32, \frac94, 3\Bigr\}
\end{gathered}
$$
을 생각하자. $\operatorname{mesh} Q < \operatorname{mesh} P$이지만 $U(P, f) < U(Q, f)$임을 보이고, $\int_0^3 f = 1$과 견주어라. 또 $U(P \cup Q, f) = 1$임을 보여라.
:::

:::solution
아래에서 "다르부"는 [[darboux-sums|다르부 합]]의 번호이고, "상한"은 [[upper-bound-and-supremum|상계와 상한]]의 번호이다. $[0, 3]$의 각 $x$는 $1 < x < 2$이거나 아니거나 둘 중 정확히 하나이므로 $f$는 [[real-valued-function|실함수와 그 연산]]의 (1)로 정해지고, 값은 $0$이나 $1$이어서 유계이다.

**메시.** $P$의 작은 구간의 길이는 모두 $1$이고 $Q$의 작은 구간의 길이는 모두 $3/4$이므로, [[mesh-of-a-partition|분할의 메시]]의 정의에 의해 $\operatorname{mesh} P = 1$, $\operatorname{mesh} Q = 3/4$이다.

**작은 구간 위의 상한.** $c < d$이고 $[c, d] \subseteq [0, 3]$일 때, $[c, d]$에 $1 < x < 2$인 점 $x$가 있으면 $1$은 $f([c, d])$의 원소이자 상계이므로 최댓값이고 상한 (2)에 의해 $\sup f([c, d]) = 1$이다. 그런 점이 없으면 $f([c, d]) = \{0\}$이므로 상한은 $0$이다. $[0, 1]$, $[2, 3]$, $[0, 3/4]$, $[9/4, 3]$에는 그런 점이 없고, $[1, 2]$, $[3/4, 3/2]$, $[3/2, 9/4]$에는 $3/2$가 있다.

**두 상합.** 다르부 합의 정의에 의해
$$
\begin{aligned}
U(P, f) &= 0 \cdot 1 + 1 \cdot 1 + 0 \cdot 1 = 1, \\
U(Q, f) &= 0 + 1 \cdot \frac34 + 1 \cdot \frac34 + 0 = \frac32
\end{aligned}
$$
이다. 곧 메시가 더 작은 $Q$의 상합이 더 크다.

**적분.** $[0, 1]$과 $[2, 3]$에서 $f$는 값이 $0$인 상수함수와 같고, $[1, 2]$에서 $f$는 값이 $1$인 상수함수와 유한집합 $\{1, 2\}$ 밖에서 같다. [[riemann-integral|리만 적분]]의 (5), (4)와 [[changing-finitely-many-values|유한 개의 값을 바꾼 함수의 적분]]의 (4)에 의해 $f$는 세 구간에서 적분가능하고 적분은 $0$, $1$, $0$이다. [[additivity-of-the-integral|적분의 구간 덧셈]]의 (5)로 그 (1)을 두 번 쓰면 $f$는 $[0, 3]$에서 적분가능하고 $\int_0^3 f = 0 + 1 + 0 = 1$이다. 따라서 $U(P, f) - \int_0^3 f = 0$이고 $U(Q, f) - \int_0^3 f = 1/2$이어서, 메시가 큰 $P$의 상합이 적분에 더 가깝다. $Q$는 $P$의 세분이 아니므로($1 \notin Q$) [[refinement-and-darboux-sums|세분과 다르부 합]]의 (2)는 두 상합을 비교해 주지 않는다.

**$P \cup Q$.** [[refinement-of-a-partition|분할의 세분]]의 (2)에 의해 $P \cup Q$는 $P$의 세분이므로 세분과 다르부 합의 (2)에 의해 $U(P \cup Q, f) \le U(P, f) = 1$이고, 리만 적분의 (1)에 의해 $1 = \int_0^3 f \le U(P \cup Q, f)$이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (1)의 (ii)에 의해 $U(P \cup Q, f) = 1$이다.
:::
