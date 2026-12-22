---
title: 체비쇼프의 조건부 정리
title_en: Chebyshev's Conditional Theorem
aliases: [소수의 개수의 비가 수렴하면 극한은 1, 조건부 소수 정리, Chebyshev's theorem on the limit of π(x) log x / x]
kind: theorem
field: number-theory
msc: ["11N05"]
level: undergrad
summary: 2 이상인 정수 n 에서 정한 수 |Pr(n)| ln n / n 의 수열이 어떤 실수 L 로 수렴한다면 L = 1 임을 증명한다. 수렴한다는 것(소수 정리) 자체는 증명하지 않는다. 증명은 소수의 역수의 합을 소수의 개수로 쓴 부분합과 메르텐스의 제2 정리로 한다.
requires: [set, function, finite-set, prime-number, absolute-value, real-number-arithmetic, real-order-axioms, order-properties-of-reals, archimedean-property, sequence, limit-of-sequence, limits-preserve-inequalities, sum-of-a-series, finite-sum-of-reals, splitting-and-shifting-finite-sums, linearity-and-order-of-finite-sums, telescoping-sum, natural-logarithm, laws-of-logarithm, prime-counting, summation-by-parts-over-primes, chebyshev-bounds-for-primes, mertens-second-theorem]
proof: full
sources:
  - ref: mestrovic-infinitude-of-primes-survey
    loc: 2.4절, 소수 정리와 체비쇼프의 어림을 소개하는 Remarks 문단 (pp. 21–22), 2.8절, Abel 과 Siebert 의 결과를 소개하는 문단 (p. 27)
    checked: original
    note: "출처는 소수 정리를 비 π(x) : (x/log x) 가 x 가 한없이 커질 때 1 로 수렴한다는 꼴로 적고, 체비쇼프가 1851–1852년의 두 논문에서 양의 상수 c1, c2 와 실수 x0 이 있어 x > x0 에서 c1 x/log x ≤ π(x) ≤ c1 x/log x 임을 보였다고 적는다(오른쪽의 c1 은 문맥상 c2 이다). 이 항목은 그 비의 수열이 수렴한다면 극한이 1 밖에 될 수 없다는 것을 보인다. 출처는 2.8절에서 실베스터판 체비쇼프 부등식 0.9 ≤ π(x) log x/x ≤ 1.1(충분히 큰 x)을 적는다(p. 27). 이 항목의 (1)은 같은 비 q_n 의 위아래 어림이고 상수는 0 과 6 이다. 이 결과와 그 증명은 받은 출처들(이 항목의 두 출처와 같은 강의의 다른 출처)에서 'exists', 'ratio', 'converges', 'lim', 'limit exists', 'equal to 1' 로 찾았으나 나오지 않았고, 증명은 이 사이트가 메르텐스의 제2 정리로 쓴 것이다."
  - ref: villarino-mertens-proof
    loc: 2.2절 'The Relation with π(x)' 의 Example 1 (p. 5)
    checked: original
    note: "출처의 Example 1 은 적분 꼴 부분합에 a(r) = 1(r 이 소수일 때), f(r) = 1/r 을 넣어 Σ_{p⩽x} 1/p 를 π(x) 와 그 적분으로 쓴다. 이 항목이 쓰는 '소수 위에서 부분합으로 바꾸어 더하기'의 (3)은 같은 대입을 이산 부분합으로 한 것이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. N = 2…10⁵ 에서 세 정리의 어림 재계산, 조건부 정리의 출처 주장 원문 검색."
added: 2026-12-15
---

:::statement
$|\operatorname{Pr}(n)|$은 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이고, $\ln$은 [[natural-logarithm|자연로그]]의 것이다. $n \ge 2$에서 정해진 항과 그것을 1부터 다시 번호 붙인 수열은 [[sum-of-a-series|급수의 합]]의 것이고, 수열의 수렴과 극한은 [[limit-of-sequence|수열의 극한]]의 것이다.

정수 $n \ge 2$에 대하여
$$
q_n = \frac{|\operatorname{Pr}(n)| \ln n}{n}
$$
로 둔다. 이름 $q_n$은 이 진술 안에서 쓰는 이름이다. 다음이 성립한다.

1. (유계) 정수 $n \ge 2$에서 $0 < q_n < 6$이다.
2. (**체비쇼프의 조건부 정리**, Chebyshev's conditional theorem) $n \ge 2$에서 정해진 항 $q_n$을 1부터 다시 번호 붙인 수열이 실수 $L$로 수렴하면 $L = 1$이다.
:::

:::english
$|\operatorname{Pr}(n)|$ is as in the entry on the set and number of primes up to $x$, and $\ln$ is the natural logarithm. Terms defined for $n \ge 2$ and the sequence obtained by renumbering them from 1 are as in the entry on sums of series; convergence and limits of sequences are as in the entry on limits of sequences.

For an integer $n \ge 2$ put
$$
q_n = \frac{|\operatorname{Pr}(n)| \ln n}{n}.
$$
The name $q_n$ is used only within this statement. Then the following hold.

1. (Boundedness) For every integer $n \ge 2$, $0 < q_n < 6$.
2. (**Chebyshev's conditional theorem**) If the sequence obtained by renumbering from 1 the terms $q_n$, defined for $n \ge 2$, converges to a real number $L$, then $L = 1$.
:::

## 직관

소수 정리는 $q_n$이 $1$로 수렴한다는 정리이고, 그 증명은 이 강의의 도구를 넘습니다. 이 항목은 그보다 약한 것, "수렴한다면 극한은 $1$뿐이다"를 보입니다.

$q_n \approx L$이면 $n$ 근처에서 소수의 밀도가 $L/\ln n$ 정도라는 뜻이고, 그러면 소수의 역수의 합 $\sum_{p \le N} \frac1p$는 $\sum \frac{L}{n \ln n} \approx L \ln \ln N$ 정도로 자랍니다. 그런데 메르텐스의 제2 정리는 이 합이 $\ln \ln N$과 상수 이내로 같다고 말합니다. $L \ln \ln N$과 $\ln \ln N$의 차 $(L - 1)\ln \ln N$은 $L \ne 1$이면 얼마든지 커지므로 모순입니다. 증명은 이 "정도"를 부분합 공식과 망원 합으로 정확하게 만드는 것입니다.

## 증명

:::idea
소수의 역수의 합을 $\sum q_n \cdot \frac{1}{(n+1)\ln n}$으로 쓰고, $\sum \frac{1}{(n+1)\ln n}$이 $\ln \ln N$과 $2$ 이내임을 제2 정리의 한 칸 어림으로 보인 뒤, $L \ne 1$이면 $\frac{|L-1|}{2} \ln \ln N$이 유계가 되어 모순임을 보인다.
:::

:::hint
$a_n = \frac{1}{(n+1)\ln n}$과 $v_n = \ln \ln(n+1) - \ln \ln n$은 둘 다 $\frac{1}{(n+1)\ln(n+1)}$과 $\frac{1}{n \ln n}$ 사이에 있습니다. 두 끝의 차는 망원 합이 됩니다.
:::

:::proof
아래에서 $n$, $N$은 $2$ 이상인 정수이다. [[natural-logarithm|자연로그]]의 (3)과 (6)에 의해 $0 < \ln 2 \le \ln n$이다.

**(1)** $2 \in \operatorname{Pr}(n)$이므로 $|\operatorname{Pr}(n)| \ge 1$이고 $0 < q_n$이다. [[chebyshev-bounds-for-primes|소수의 개수에 대한 체비쇼프 어림]]의 (3)을 $x = n > 1$에 쓰면 $|\operatorname{Pr}(n)| < \frac{6n}{\ln n}$이므로 $q_n < 6$이다.

**(가) 소수의 역수의 합.** $a_n = \frac{1}{(n + 1)\ln n}$으로 두면 $\frac{|\operatorname{Pr}(n)|}{n(n+1)} = q_n a_n$이다. [[summation-by-parts-over-primes|소수 위에서 부분합으로 바꾸어 더하기]]의 (3)에 의해
$$
\sum_{p \le N} \frac1p = \frac{|\operatorname{Pr}(N)|}{N} + \sum_{n=2}^{N-1} q_n a_n
$$
이다. [[prime-counting|x 이하인 소수의 집합과 개수]]의 (1)의 (iii)에 의해 $0 \le \frac{|\operatorname{Pr}(N)|}{N} < 1$이다.

**(나) $T(N) = \sum_{n=2}^{N-1} a_n$ 은 $\ln \ln N$ 과 2 이내이다.** $z_n = \frac{1}{n \ln n}$으로 두고, $v_n$을 [[mertens-second-theorem|메르텐스의 제2 정리]]의 것이라 하자. 그 정리의 (2)에 의해 $z_{n+1} < v_n < z_n$이다. 또 $\ln n < \ln(n + 1)$이고 $n < n + 1$이므로 $n \ln n < (n + 1)\ln n < (n + 1)\ln(n + 1)$이고 $z_{n+1} < a_n < z_n$이다. 두 수가 같은 열린 구간 안에 있으므로 $|a_n - v_n| < z_n - z_{n+1}$이다. [[telescoping-sum|망원 합]]으로 $\sum_{n=2}^{N-1} v_n = \ln \ln N - \ln \ln 2$이고 $\sum_{n=2}^{N-1}(z_n - z_{n+1}) = z_2 - z_N < z_2$이므로, [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (1), (3), (5)에 의해
$$
\begin{aligned}
&\bigl| T(N) - \ln \ln N + \ln \ln 2 \bigr| \\
&\quad \le z_2 = \frac{1}{2 \ln 2} < 1
\end{aligned}
$$
이다($\ln 2 > \frac12$, 자연로그의 (6)). 또 $\frac12 < \ln 2 < 1$이므로 자연로그의 (3)과 [[laws-of-logarithm|로그의 성질]]의 (2)에 의해 $-\ln 2 = \ln \frac12 < \ln \ln 2 < 0$이고 $|\ln \ln 2| < 1$이다. [[absolute-value|절댓값]]의 삼각부등식으로 $|T(N) - \ln \ln N| < 2$이다. 정수 $2 \le K < N$에서는 [[splitting-and-shifting-finite-sums|유한 합의 쪼개기와 첨자 옮기기]]의 (1)에 의해 $\sum_{n=K}^{N-1} a_n = T(N) - T(K)$이다.

**(다) $\ln \ln N$ 은 위로 유계가 아니다.** 실수 $M$과 정수 $K \ge 2$가 주어지면 $M < \ln \ln N$이고 $K < N$인 정수 $N$이 있다. 실제로 로그의 성질의 (5)로 양의 실수 $y$를 $M < \ln y$가 되게, 다시 양의 실수 $x$를 $y < \ln x$가 되게 잡고, [[archimedean-property|아르키메데스 성질]]의 (1)로 $x + K < N$인 자연수 $N$을 잡는다. 그러면 $K < N$이고 $2 \le N$이며, 자연로그의 (3)에 의해 $y < \ln x < \ln N$이고 $M < \ln y < \ln \ln N$이다.

**(2)** 1부터 다시 번호 붙인 수열의 $j$번째 항은 $q_{j+1}$이다. 이 수열이 $L$로 수렴한다고 하고 $L \ne 1$이라 가정하자. (1)과 [[limits-preserve-inequalities|극한과 부등식]]의 (3)에 의해 $0 \le L$이다. $\varepsilon = \frac{|L - 1|}{2}$로 두면 $0 < \varepsilon$이고, 수렴의 정의에 의해 정수 $K \ge 2$가 있어 $n \ge K$인 모든 정수 $n$에서 $|q_n - L| < \varepsilon$이다. 메르텐스의 제2 정리의 (4)에 의해 모든 $N$에서
$$
\begin{aligned}
\sum_{p \le N} \frac1p &> \ln \ln N + B - 16, \\
\sum_{p \le N} \frac1p &< \ln \ln N + B + 16
\end{aligned}
$$
이다. 아래에서 $N > K$이다.

*$L > 1$인 경우.* $\varepsilon = \frac{L-1}{2}$이고 $n \ge K$에서 $q_n > L - \varepsilon = 1 + \varepsilon$이다. (가)에서 $q_n a_n \ge 0$, $\frac{|\operatorname{Pr}(N)|}{N} \ge 0$이므로 유한 합의 쪼개기와 선형성·부등식에 의해, $C_1 = 2 + T(K)$로 두면
$$
\begin{aligned}
\sum_{p \le N} \frac1p &\ge \sum_{n=K}^{N-1} q_n a_n \\
&\ge (1 + \varepsilon) \bigl(T(N) - T(K)\bigr) \\
&> (1 + \varepsilon)(\ln \ln N - C_1)
\end{aligned}
$$
이다. 위의 부등식과 함께 쓰면 $\varepsilon \ln \ln N < B + 16 + (1 + \varepsilon) C_1$이다. 오른쪽을 $\varepsilon$으로 나눈 수를 $M$으로 두고 (다)의 $N$을 쓰면 $\varepsilon M < \varepsilon \ln \ln N$이 되어 어긋난다.

*$L < 1$인 경우.* $0 \le L$이므로 $\varepsilon = \frac{1 - L}{2} \le \frac12$이고 $0 < 1 - \varepsilon$이다. $n \ge K$에서 $q_n < L + \varepsilon = 1 - \varepsilon$이다. $C_0 = \sum_{n=2}^{K-1} q_n a_n$으로 두면, (가)와 쪼개기에 의해 $\sum_{p \le N} \frac1p < 1 + C_0 + \sum_{n=K}^{N-1} q_n a_n$이고, 마지막 합은 $(1 - \varepsilon)\bigl(T(N) - T(K)\bigr)$보다 작으며 $0 \le T(K)$, $0 < 1 - \varepsilon$이므로 이것은 $(1 - \varepsilon) T(N)$ 이하이다. (나)와 함께 쓰면
$$
\begin{aligned}
\sum_{p \le N} \frac1p &< 1 + C_0 + (1 - \varepsilon) T(N) \\
&< 1 + C_0 \\
&\qquad + (1 - \varepsilon)(\ln \ln N + 2)
\end{aligned}
$$
이다. 위의 부등식과 함께 쓰면 $\varepsilon \ln \ln N < 1 + C_0 + 2(1 - \varepsilon) + 16 - B$이고, 같은 방식으로 (다)와 어긋난다.

두 경우 모두 모순이므로 $L = 1$이다.
:::

## 예시와 반례

:::example[작은 n 에서의 값]
$q_2 = \frac{\ln 2}{2} \approx 0.3466$, $q_3 = \frac{2\ln 3}{3} \approx 0.7324$, $q_4 = \frac{2\ln 4}{4} = \ln 2 \approx 0.6931$입니다. $q_3 > q_4$인 것은 $\frac23 \ln 3 > \ln 2$, 곧 [[laws-of-logarithm|로그의 성질]]의 (3)과 자연로그의 순증가로 $\ln 9 > \ln 8$이기 때문입니다. 더 큰 $n$에서는 계산하면 $q_{100} \approx 1.1513$, $q_{1000} \approx 1.1605$, $q_{10^5} \approx 1.1043$, $q_{10^6} \approx 1.0845$입니다. 큰 $n$에서 $1$보다 크고 천천히 내려옵니다. 이 항목은 이 수열이 수렴한다는 것을 보이지 않으므로, 이 값들은 정리의 증거가 아니라 크기의 감각을 주는 것입니다.
:::

:::counterexample[수렴한다는 가정을 빼면]
(2)는 "수렴하면"의 정리이고 수렴 자체를 말하지 않습니다. 같은 증명이 보이는 것은 "$K$ 이상의 모든 $n$에서 $q_n \ge 1 + \varepsilon$"도 "$K$ 이상의 모든 $n$에서 $q_n \le 1 - \varepsilon$"도 일어나지 않는다는 것뿐입니다. 이것만으로는 $q_n$이 $1$ 위아래를 오가며 수렴하지 않을 가능성을 배제하지 못합니다. 그것을 배제하는 것이 소수 정리이고, 이 강의에서는 증명하지 않습니다. 소수 정리는 뒤의 강의 "소수 정리"가 증명합니다.
:::

## 역사와 맥락

Meštrović 의 개관은 소수 정리를 비 $\pi(x) : (x/\log x)$가 $1$로 수렴한다는 꼴로 소개하고, 체비쇼프가 1851–1852년의 두 논문에서 이 비가 두 양의 상수 사이에 있음을 보였으며 소수 정리는 1896년 아다마르와 드 라 발레 푸생이 복소해석의 방법으로 처음 증명했다고 적습니다. 이 항목의 (1)은 그 위쪽 상수를 $6$으로 둔 것이고, (2)의 증명은 이 강의의 메르텐스의 제2 정리로 이 사이트가 쓴 것입니다.

## 확인 질문

:::check[(1)의 위 어림 6 은 어디서 오는가?]
[[chebyshev-bounds-for-primes|소수의 개수에 대한 체비쇼프 어림]]의 (3)이 $x > 1$에서 $|\operatorname{Pr}(x)| < 6x/\ln x$를 주고, 양쪽에 $\ln n / n$을 곱하면 됩니다. 그래서 극한 $L$이 있다면 (2)를 쓰지 않아도 $0 \le L \le 6$임은 미리 압니다.
:::

:::check[(나)에서 $a_n$ 대신 $v_n$ 을 쓰는 까닭은?]
$v_n = \ln \ln(n+1) - \ln \ln n$의 합은 망원 합이어서 정확히 $\ln \ln N - \ln \ln 2$입니다. $a_n$은 $v_n$과 아주 가까워서(차가 $z_n - z_{n+1}$보다 작다) 그 합도 $\ln \ln N$과 유계인 차만큼 떨어져 있습니다. 적분 $\int \frac{dt}{t \ln t}$를 쓰지 않는 대신입니다.
:::
