---
title: 리만 합의 예
title_en: Examples of Riemann Sums
aliases: [리만 합으로 구하는 적분, 기하평균 표본점, ln 2 의 어림, Riemann sum examples]
kind: proposition
field: real-analysis
msc: ["26A42"]
level: undergrad
summary: "0 < a 일 때 [a, b] 위의 x⁻² 는 작은 구간마다 양 끝점의 기하평균을 표본점으로 잡으면 어떤 분할에서나 리만 합이 정확히 1/a − 1/b 이고, 그래서 그 적분이 1/a − 1/b 이다. [1, 2] 위의 x⁻¹ 의 균등 분할 리만 합으로 ln 2 를 위아래에서 누르고 1/(n+1) + … + 1/(2n) 이 ln 2 로 수렴함을 보인다. [0, 1] 위의 유계가 아닌 함수(0 에서 0, 나머지에서 x⁻¹)의 균등 분할 오른쪽 끝 리만 합은 조화급수의 부분합이어서 위로 유계가 아니다."
requires: [proof-by-contradiction, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, square-root-exists, power-of-a-real-number, real-valued-function, bounded-function, sequence, limit-of-sequence, interval, derivative-and-monotonicity, finite-sum-of-reals, splitting-and-shifting-finite-sums, linearity-and-order-of-finite-sums, telescoping-sum, series-and-partial-sums, harmonic-series-diverges, convergent-sequence-is-bounded, partition-of-an-interval, uniform-partition, darboux-sums, riemann-integral, monotone-implies-integrable, natural-logarithm, riemann-sum, mesh-of-a-partition, riemann-integral-as-limit-of-riemann-sums, uniform-riemann-sums]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "3.1 Definition of the Integral, Example 3.1.1, 3.1.2 (trench_real_analysis.tex:8685–8760); 소절 The Integral as the Area Under a Curve, Example 3.1.4 (tex:8835–8847); 연습문제 3.1.4, 3.1.5, 3.1.10 (tex:9282–9306, 9354–9360)"
    checked: original
    note: "출처 Example 3.1.1(상수함수 1, 모든 리만 합이 b − a)과 Example 3.1.2(f(x) = x, 가운데점에서 벗어난 양 d_j 로 리만 합을 적분값과 비교, tex:8707–8760)는 리만 합을 직접 계산해 정의로 적분을 구하고, Example 3.1.4(tex:8835–8847)는 [1, 2] 위의 x² 의 적분값을 연습문제 3.1.4 로 미룬다. 출처 연습문제 3.1.4(tex:9282–9298)는 ∫_a^b x² dx = (b³ − a³)/3 을 정의로부터 보이라며, 평균값 정리로 (b³ − a³)/3 = Σ d_j²(x_j − x_{j−1}) 인 점 d_j 를 잡으라는 힌트를 주고, 연습문제 3.1.5 는 x^m 으로 넓히라고 한다. 이 항목의 (1)은 그와 같은 발상(작은 구간마다 리만 합의 항이 적분값의 망원 합의 항과 정확히 같아지는 표본점)을 x⁻² 에 쓴 것인데, 평균값 정리로 점을 고르는 대신 기하평균 √(x_{i−1}x_i) 이라는 식으로 표본점 함수를 정한다. 연습문제 3.1.10(tex:9354–9360)은 e^x 의 리만 합을 등비 합으로 계산하라는 물음으로, (2)처럼 적분가능을 알고 리만 합의 수열의 극한으로 적분값을 얻는 꼴이다."
  - ref: lebl-basic-analysis
    loc: 5.4절(5.4.3 소절) 연습문제 5.4.6 (p.212); 2.5절(2.5.3 소절) Example 2.5.11 (p.90)
    checked: original
    note: "출처 연습문제 5.4.6 의 a)(p.212)는 n ≥ 2 에서 Σ_{k=2}^n 1/k ≤ ln(n) ≤ Σ_{k=1}^{n−1} 1/k 를 보이라는 물음으로, x⁻¹ 의 적분을 길이 1 인 작은 구간의 양 끝점 값으로 누르는 것이다. 이 항목의 (2)는 같은 발상을 [1, 2] 의 n등분 균등 분할에 쓴 것이다. (3)이 쓰는 조화급수의 부분합이 위로 유계가 아니라는 것은 출처 Example 2.5.11(p.90)이고, 이 사이트에서는 harmonic-series-diverges 의 (3)이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 표본점 고르기를 한 좌표씩 바꾸는 귀납으로 바꿨고 Trench Lemma 3.2.4 의 δ 를 고쳐 썼다"
added: 2026-11-29
---

:::statement
$[a, b]$의 분할과 그 점 $x_0, \dots, x_n$은 [[partition-of-an-interval]]의 것이고, 균등 분할 $P_n$과 $h_n$은 [[uniform-partition]]의 것이며, 표본점 함수와 리만 합 $R(P, c, f)$는 [[riemann-sum]]의 것이다. 리만 적분가능과 $\int_a^b f$는 [[riemann-integral]]의 것이고, 자연로그 $\ln$은 [[natural-logarithm]]의 것이며, 제곱근 $\sqrt{t}$는 [[square-root-exists]]의 것이다. 조화급수와 그 부분합은 [[harmonic-series-diverges]]의 것이다. 양수 $x$에 대하여 $x^{-2}$는 $(x^2)^{-1}$이다.

다음이 성립한다.

1. ($x^{-2}$와 기하평균 표본점) $0 < a < b$인 실수 $a$, $b$와 $f(x) = x^{-2}$로 정한 $f : [a, b] \to \mathbb{R}$를 생각하자.
   - (i) $[a, b]$의 분할 $P$의 점이 $x_0, \dots, x_n$일 때, $1 \le i \le n$인 정수 $i$마다 $c_i = \sqrt{x_{i-1}x_i}$로 정한 함수 $c$는 $P$의 표본점 함수이고, $f(c_i)\Delta x_i = x_{i-1}^{-1} - x_i^{-1}$이며
     $$
     R(P, c, f) = \frac{1}{a} - \frac{1}{b}
     $$
     이다.
   - (ii) $f$는 리만 적분가능하고 $\displaystyle\int_a^b x^{-2}\,dx = \frac{1}{a} - \frac{1}{b}$이다.
2. ($[1, 2]$ 위의 $x^{-1}$과 $\ln 2$) $g(x) = x^{-1}$로 정한 $g : [1, 2] \to \mathbb{R}$와 $[1, 2]$의 $P_n$을 생각하자.
   - (i) $P_n$의 오른쪽 끝 표본점 함수의 리만 합은 $\sum_{i=1}^{n} (n + i)^{-1}$이고 $L(P_n, g)$와 같다. 왼쪽 끝 표본점 함수의 리만 합은 $\sum_{i=1}^{n} (n + i - 1)^{-1}$이고 $U(P_n, g)$와 같다. 둘의 차는 $(2n)^{-1}$이다.
   - (ii) 모든 자연수 $n$에서
     $$
     \begin{aligned}
     \sum_{i=1}^{n} \frac{1}{n + i} &\le \ln 2 \\
     &\le \sum_{i=1}^{n} \frac{1}{n + i - 1}
     \end{aligned}
     $$
     이다.
   - (iii) $n$번째 항이 $\sum_{i=1}^{n} (n + i)^{-1}$인 수열은 $\ln 2$로 수렴한다.
3. (유계가 아닌 함수) $u(0) = 0$이고 $0 < x$이면 $u(x) = x^{-1}$로 정한 $u : [0, 1] \to \mathbb{R}$와 $[0, 1]$의 $P_n$을 생각하자. $P_n$의 오른쪽 끝 표본점 함수의 리만 합은 조화급수의 $n$번째 부분합 $\sum_{i=1}^{n} i^{-1}$이다. 따라서 $n$번째 항이 이 리만 합인 수열은 위로 유계가 아니고 수렴하지 않는다.
:::

:::english
Partitions of $[a, b]$ and their points $x_0, \dots, x_n$ are those of the entry on partitions of an interval, the uniform partition $P_n$ and $h_n$ are those of the entry on uniform partitions, and sample-point functions and Riemann sums $R(P, c, f)$ are those of the entry on Riemann sums. Riemann integrability and $\int_a^b f$ are those of the entry on the Riemann integral, the natural logarithm $\ln$ is that of the entry on the natural logarithm, and the square root $\sqrt{t}$ is that of the entry on the existence of square roots. The harmonic series and its partial sums are those of the entry on the divergence of the harmonic series. For a positive number $x$, $x^{-2}$ means $(x^2)^{-1}$.

The following hold.

1. ($x^{-2}$ and geometric-mean sample points) Let $a$, $b$ be real numbers with $0 < a < b$, and let $f : [a, b] \to \mathbb{R}$ be defined by $f(x) = x^{-2}$.
   - (i) If a partition $P$ of $[a, b]$ has points $x_0, \dots, x_n$, then the function $c$ defined by $c_i = \sqrt{x_{i-1}x_i}$ for each integer $i$ with $1 \le i \le n$ is a sample-point function of $P$, $f(c_i)\Delta x_i = x_{i-1}^{-1} - x_i^{-1}$, and
     $$
     R(P, c, f) = \frac{1}{a} - \frac{1}{b} .
     $$
   - (ii) $f$ is Riemann integrable and $\displaystyle\int_a^b x^{-2}\,dx = \frac{1}{a} - \frac{1}{b}$.
2. ($x^{-1}$ on $[1, 2]$ and $\ln 2$) Let $g : [1, 2] \to \mathbb{R}$ be defined by $g(x) = x^{-1}$, and consider $P_n$ of $[1, 2]$.
   - (i) The Riemann sum for the right-endpoint sample-point function of $P_n$ is $\sum_{i=1}^{n} (n + i)^{-1}$ and equals $L(P_n, g)$. The Riemann sum for the left-endpoint sample-point function is $\sum_{i=1}^{n} (n + i - 1)^{-1}$ and equals $U(P_n, g)$. Their difference is $(2n)^{-1}$.
   - (ii) For every natural number $n$,
     $$
     \begin{aligned}
     \sum_{i=1}^{n} \frac{1}{n + i} &\le \ln 2 \\
     &\le \sum_{i=1}^{n} \frac{1}{n + i - 1} .
     \end{aligned}
     $$
   - (iii) The sequence whose $n$-th term is $\sum_{i=1}^{n} (n + i)^{-1}$ converges to $\ln 2$.
3. (An unbounded function) Let $u : [0, 1] \to \mathbb{R}$ be defined by $u(0) = 0$ and $u(x) = x^{-1}$ for $0 < x$, and consider $P_n$ of $[0, 1]$. The Riemann sum for the right-endpoint sample-point function of $P_n$ is the $n$-th partial sum $\sum_{i=1}^{n} i^{-1}$ of the harmonic series. Hence the sequence whose $n$-th term is this Riemann sum is not bounded above and does not converge.
:::

## 직관

리만 합은 보통 적분에 가까운 수일 뿐이지만, 표본점을 잘 잡으면 적분과 정확히 같아질 수 있습니다. $x^{-2}$에서는 작은 구간의 양 끝점의 기하평균 $\sqrt{x_{i-1}x_i}$에서 값이 $(x_{i-1}x_i)^{-1}$이고, 여기에 길이 $x_i - x_{i-1}$을 곱하면 $x_{i-1}^{-1} - x_i^{-1}$이 되어 합이 망원 합으로 정리됩니다((1)). 어떤 분할에서나 같은 값이 나오므로, 메시를 작게 해 가며 극한을 따질 필요도 없이 적분값이 정해집니다.

$\ln 2$는 $[1, 2]$ 위의 $x^{-1}$의 적분입니다. $x^{-1}$은 감소하므로 오른쪽 끝 합은 하합, 왼쪽 끝 합은 상합이고, $\ln 2$는 그 사이에 있습니다((2)). 이렇게 하면 $\ln 2$를 분수로 원하는 만큼 정확하게 어림할 수 있습니다.

유계가 아닌 함수에서는 리만 합이 아무 수에도 모이지 않을 수 있습니다. (3)의 오른쪽 끝 합은 조화급수의 부분합으로 한없이 커집니다.

## 증명

:::idea
(1)은 기하평균이 두 끝점 사이에 있다는 것과 망원 합이고, 적분값은 메시가 작은 분할 하나와 [[riemann-integral-as-limit-of-riemann-sums|리만 합의 극한으로 본 리만 적분]]의 (1)로 정한다. (2)는 감소함수의 끝점 합이 다르부 합이라는 것과 균등 분할의 리만 합의 수렴이다. (3)은 리만 합을 직접 계산한다.
:::

:::hint
$0 < s \le t$이면 $s^2 \le st \le t^2$이고 제곱근은 순서를 지킨다.
:::

:::hint
$[1, 2]$의 $P_n$의 점은 $1 + i/n = (n + i)/n$이다.
:::

:::proof
실수의 계산은 [[real-number-arithmetic]]의 (K1)–(K12)로, 순서는 [[real-order-axioms]]와 [[order-properties-of-reals]]로 다룬다. "리만 합 ($k$)", "균등 ($k$)", "균등 리만 합 ($k$)", "리만 합의 극한 ($k$)"은 각각 [[riemann-sum]], [[uniform-partition]], [[uniform-riemann-sums]], [[riemann-integral-as-limit-of-riemann-sums]]의 번호이다.

**작은 사실.** $0 < s < t$이면 $t^{-1} < s^{-1}$이고([[order-properties-of-reals]]의 (6)의 (ii)), [[order-properties-of-reals]]의 (7)의 (i)에 의해 $s^2 < t^2$이므로 $t^{-2} < s^{-2}$이다. 곧 양수 위에서 $x^{-1}$과 $x^{-2}$는 순감소한다. 따라서 [[derivative-and-monotonicity|도함수와 증가·감소]]의 뜻으로 단조감소이다. 이것을 (가)라 부른다.

**1의 증명.** (i) $1 \le i \le n$이면 [[partition-of-an-interval]]의 (1), (2)에 의해 $0 < a \le x_{i-1} < x_i$이다. [[order-properties-of-reals]]의 (4)의 (i), (iii)에 의해 $x_{i-1}^2 \le x_{i-1}x_i \le x_i^2$이고, [[square-root-exists]]의 (2)에 의해 제곱근을 취해도 순서가 지켜지며($a < b$이면 $\sqrt{a} < \sqrt{b}$이므로 $a \le b$이면 $\sqrt{a} \le \sqrt{b}$), 그 (2)의 $\sqrt{tt} = t$에 의해 $x_{i-1} \le c_i \le x_i$이다. 따라서 $c$는 표본점 함수이다. 또 $c_i > 0$이고 $c_i c_i = x_{i-1}x_i$이므로
$$
\begin{aligned}
f(c_i)\Delta x_i &= \frac{x_i - x_{i-1}}{x_{i-1}x_i} \\
&= \frac{1}{x_{i-1}} - \frac{1}{x_i}
\end{aligned}
$$
이다. [[telescoping-sum|망원 합]]의 (2)를 $0 \le i \le n$에서 정한 수 $x_i^{-1}$에 쓰면 $R(P, c, f) = x_0^{-1} - x_n^{-1} = a^{-1} - b^{-1}$이다([[partition-of-an-interval]]의 (1)).

(ii) (가)에 의해 $f$는 단조감소이므로 [[monotone-implies-integrable]]의 (4)에 의해 적분가능하다. $\varepsilon > 0$이라 하자. 리만 합의 극한 (1)을 $I = \int_a^b f$에 써서 $\delta$를 얻고, [[mesh-of-a-partition]]의 (5)에 의해 $\operatorname{mesh} P < \delta$인 분할 $P$를 잡는다. (i)의 표본점 함수 $c$에서 $|R(P, c, f) - \int_a^b f| < \varepsilon$이고 $R(P, c, f) = a^{-1} - b^{-1}$이므로 $|a^{-1} - b^{-1} - \int_a^b f| < \varepsilon$이다. 이것이 모든 양수 $\varepsilon$에서 성립하므로 [[order-properties-of-reals]]의 (9)와 [[absolute-value]]의 (2)에 의해 $\int_a^b f = a^{-1} - b^{-1}$이다.

**2의 증명.** (i) $[1, 2]$에서 $h_n = 1/n$이고 균등 (1)에 의해 점은 $x_i = 1 + i/n = (n + i)/n$이므로 $g(x_i) = n/(n + i)$이다. 균등 리만 합 (1)에 의해 오른쪽 끝의 리만 합은 $(1/n)\sum_{i=1}^{n} n/(n + i) = \sum_{i=1}^{n} (n + i)^{-1}$이고, 왼쪽 끝은 $x_{i-1} = (n + i - 1)/n$에서 $\sum_{i=1}^{n} (n + i - 1)^{-1}$이다([[linearity-and-order-of-finite-sums]]의 (1)). (가)에 의해 $g$는 단조감소이므로 리만 합 (6)에 의해 왼쪽 끝의 리만 합은 $U(P_n, g)$이고 오른쪽 끝의 리만 합은 $L(P_n, g)$이다. 둘의 차는 [[linearity-and-order-of-finite-sums]]의 (1)과 [[telescoping-sum|망원 합]]의 (2)를 $0 \le i \le n$에서 정한 수 $(n + i)^{-1}$에 쓰면 $\sum_{i=1}^{n} \bigl((n + i - 1)^{-1} - (n + i)^{-1}\bigr) = n^{-1} - (2n)^{-1} = (2n)^{-1}$이다.

(ii) [[natural-logarithm]]의 정의에 의해 $\ln 2 = \int_1^2 t^{-1}\,dt$이고, $2 > 1$이므로 이것은 $[1, 2]$ 위의 적분이며, [[riemann-integral]]의 (4)에 의해 $\int_1^2 g$와 같다. [[riemann-integral]]의 (1)에 의해 $L(P_n, g) \le \ln 2 \le U(P_n, g)$이고, (i)을 넣으면 된다.

(iii) (가)와 [[monotone-implies-integrable]]의 (4)에 의해 $g$는 적분가능하므로, 균등 리만 합 (2)에 의해 오른쪽 끝 리만 합의 수열은 $\int_1^2 g = \ln 2$로 수렴한다.

**3의 증명.** $[0, 1]$에서 $h_n = 1/n$이고 점은 $x_i = i/n$이다. $1 \le i \le n$이면 $x_i > 0$이므로 $u(x_i) = n/i$이고, 균등 리만 합 (1)에 의해 오른쪽 끝의 리만 합은 $(1/n)\sum_{i=1}^{n} n/i = \sum_{i=1}^{n} i^{-1}$이다. [[finite-sum-of-reals]]의 (1)에 의해 이것은 조화급수의 $n$번째 부분합이고, [[harmonic-series-diverges]]의 (3)에 의해 부분합 수열은 위로 유계가 아니다. [[convergent-sequence-is-bounded|수렴하는 수열은 유계이다]]의 (2)에 의해 수렴하는 수열은 유계이므로 이 수열은 수렴하지 않는다. $\blacksquare$
:::

## 예시와 반례

:::example[ln 2 의 분수 어림]
(2)의 (ii)를 $n = 4$에 쓰면
$$
\begin{aligned}
\frac{1}{5} + \frac{1}{6} + \frac{1}{7} + \frac{1}{8} &= \frac{533}{840}, \\
\frac{1}{4} + \frac{1}{5} + \frac{1}{6} + \frac{1}{7} &= \frac{319}{420}
\end{aligned}
$$
이므로 $533/840 \le \ln 2 \le 319/420$입니다. 소수로는 $0.6345\ldots \le \ln 2 \le 0.7595\ldots$이고, 두 끝의 차는 (2)의 (i)대로 $1/8$입니다. $n$을 $8$로 늘리면 차가 $1/16$로 줄어듭니다.
:::

:::counterexample[기하평균이 아닌 표본점]
(1)의 $f(x) = x^{-2}$를 $[1, 2]$에서 분할 $\{1, 2\}$로 보면, 기하평균 표본점 $\sqrt{2}$에서 리만 합은 $(\sqrt{2})^{-2} \cdot 1 = 1/2 = 1/1 - 1/2$로 적분과 같습니다. 그러나 가운데점 $3/2$를 표본점으로 잡으면 리만 합은 $(3/2)^{-2} = 4/9$이고 적분 $1/2$와 다릅니다. (1)의 (i)이 말하는 정확한 일치는 기하평균이라는 특별한 표본점에서만 보인 것이고, 다른 표본점의 리만 합은 메시가 작을 때 적분에 가까워질 뿐입니다.
:::

## 확인 질문

:::check[(1)의 (i)을 $[1, 3]$과 분할 $\{1, 3\}$에 쓰면 표본점과 리만 합은 무엇인가?]
표본점은 $\sqrt{1 \cdot 3} = \sqrt{3}$이고, 리만 합은 $(\sqrt{3})^{-2} \cdot 2 = 2/3$입니다. 이것은 $1/1 - 1/3 = 2/3$와 같습니다.
:::

:::check[(3)의 $u$의 왼쪽 끝 표본점 함수의 리만 합은 무엇인가?]
$n \ge 2$이면 첫째 표본점이 $0$이고 $u(0) = 0$이므로 첫째 항은 $0$이며, 나머지는 $(1/n) \cdot n/(i - 1)$($2 \le i \le n$)이어서 리만 합은 $\sum_{j=1}^{n-1} j^{-1}$, 곧 조화급수의 $(n - 1)$번째 부분합입니다. $n = 1$이면 $0$입니다. 이 수열도 위로 유계가 아닙니다.
:::
