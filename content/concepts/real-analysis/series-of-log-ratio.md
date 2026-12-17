---
title: 로그 몫의 급수
title_en: Series for the Logarithm of a Ratio
aliases: [ln((1+k)/(1−k)) 의 급수, 로그 몫의 어림, series for ln((1+k)/(1-k)), inverse hyperbolic tangent series]
kind: lemma
field: real-analysis
msc: ["26D15", "40A05"]
level: undergrad
summary: "0 < k < 1 이면 ln((1 + k)/(1 − k)) = 2(k + k³/3 + k⁵/5 + ⋯) 이고, 이 수를 2k 로 나누고 1 을 뺀 수는 k²/3 + k⁴/5 + ⋯ 이며, 그 값은 k²/(3 − k²) 보다 크고 k²/(3 − 3k²) 보다 작다."
requires: [natural-numbers-are-infinite, even-and-odd, mathematical-induction, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, sequence, subsequence, series-and-partial-sums, finite-sum-of-reals, linearity-of-series, grouping-terms-of-a-series, sum-of-a-series, comparison-test, harmonic-series-diverges, natural-logarithm, laws-of-logarithm, logarithm-power-series]
proof: full
sources:
  - ref: smolik-elementary-stirling
    loc: "Lemma 1 의 증명, p.1 (2310.04872.txt 줄 31–85)"
    checked: original
    note: "출처는 Lemma 1 의 증명 안에서 k = 1/(2n+1) 로 두고 'Using a Taylor series expansion' 이라는 말과 함께 ln(1 + k) − ln(1 − k) 의 두 급수를 항별로 빼서 2Σ_{i≥0} k^{2i+1}/(2i+1) 을 얻으며(p.1, PDF 그림으로 대조), (1/(2k))ln((1+k)/(1−k)) − 1 = Σ_{i≥1} k^{2i}/(2i+1) > 0 을 적는다. 이 항목의 (1), (2)와 같은 등식이다. 출처는 두 급수를 항별로 빼는 것과 홀수 번째 항만 남기는 재배열의 근거를 적지 않는다. 이 항목은 그것을 로그함수의 멱급수 항목의 (1), 급수의 합의 선형성, 항을 묶은 급수로 보인다. 위 어림은 출처가 1/(2i + 1) < 1 로 어림해 k²/(1 − k²) 를 얻는 데 비해(p.1), 이 항목의 (3)은 i ≥ 1 에서 1/(2i + 1) ≤ 1/3 을 써서 그 3분의 1 인 k²/(3 − 3k²) 를 얻는다. (3)의 아래 끝 k²/(3 − k²) 는 i ≥ 1 에서 2i + 1 ≤ 3^i 라는 것으로 이 항목이 보인다. 예시 '$k = 1/3$에서 얻는 $\\ln 2$의 어림' 의 k 는 출처의 k = 1/(2n+1) 에서 n = 1 인 경우이고, 예시 '$k = 1/5$에서 얻는 $\\ln(3/2)$의 어림' 의 k 는 n = 2 인 경우이다."
  - ref: bshouty-stirling-bounds
    loc: "2절 Preliminary Results, 식 (2), p.2 (1802.07046.txt 줄 113–120); 1절 Introduction, p.1 (줄 32–36)"
    checked: original
    note: "출처의 식 (2)는 (n + 1/2)ln(1 + 1/n) − 1 을 1/n 의 거듭제곱의 교대급수 Σ_{k≥2} (−1)^k (k − 1)/(2k(k + 1)n^k) 로 쓴다(p.2). k = 1/(2n+1) 로 두면 이 항목의 (2)의 왼쪽과 같은 수이고, 출처는 이것을 1/(2n+1) 이 아니라 1/n 의 급수로 펼친다. 출처 1절은 Robbins(1955) 의 어림 √(2πn)(n/e)ⁿ e^{1/(12n)} ≥ n! ≥ √(2πn)(n/e)ⁿ e^{1/(12n+1)} 을 참고문헌 [4] 를 들어 적는다(p.1)."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토. 지휘자가 Robbins 아래 끝의 부등식(24n > 11)과 θ_n 의 양쪽 어림을 n = 1, 2, 3, 10, 100 에서 다시 계산하고 출처의 12n+1 출현을 확인했다"
updated: 2026-12-17
---

:::statement
자연로그 $\ln$과 $\mathbb{R}_{>0}$은 [[natural-logarithm]]의 것이고, 거듭제곱 $a^m$($m$은 $0$ 이상인 정수)은 [[power-of-a-real-number]]의 것이다. 급수의 수렴과 합은 [[series-and-partial-sums]]의 것이고, 기호 $\sum_{j=1}^{\infty}$는 [[sum-of-a-series]]의 것이다. 실수의 나눗셈 $p/q$는 $q \ne 0$일 때 $p\,q^{-1}$이다.

$k$를 $0 < k < 1$인 실수라 하자. 그러면 $1 + k$와 $1 - k$는 양수이고, $(1 + k)/(1 - k)$는 $\mathbb{R}_{>0}$의 원소이며, $k^2 < 1$이다(아래 증명).

1. (로그 몫의 급수) $j$번째 항이 $k^{2j-1}/(2j - 1)$인 수열의 급수는 수렴하고
   $$
   \ln\frac{1 + k}{1 - k} = 2\sum_{j=1}^{\infty} \frac{k^{2j-1}}{2j - 1}
   $$
   이다.
2. ($1$을 뺀 꼴) $i$번째 항이 $k^{2i}/(2i + 1)$인 수열의 급수는 수렴하고
   $$
   \frac{1}{2k}\ln\frac{1 + k}{1 - k} - 1 = \sum_{i=1}^{\infty} \frac{k^{2i}}{2i + 1}
   $$
   이다.
3. (양쪽 어림) $3 - k^2$와 $3 - 3k^2$는 양수이고
   $$
   \begin{aligned}
   \frac{k^2}{3 - k^2} &< \frac{1}{2k}\ln\frac{1 + k}{1 - k} - 1 \\
   &< \frac{k^2}{3 - 3k^2}
   \end{aligned}
   $$
   이다. 또 $0 < k^2/3 < k^2/(3 - k^2)$이므로, 가운데 수는 $k^2/3$보다 크고 특히 양수이다.
:::

:::english
The natural logarithm $\ln$ and $\mathbb{R}_{>0}$ are as in the entry on the natural logarithm, powers $a^m$ ($m$ a nonnegative integer) are as in the entry on powers of a real number, convergence and sums of series are as in the entry on series and partial sums, and the symbol $\sum_{j=1}^{\infty}$ is as in the entry on the sum of a series. For real numbers, $p/q$ means $p\,q^{-1}$ when $q \ne 0$.

Let $k$ be a real number with $0 < k < 1$. Then $1 + k$ and $1 - k$ are positive, $(1 + k)/(1 - k)$ belongs to $\mathbb{R}_{>0}$, and $k^2 < 1$ (proved below).

1. (Series for the logarithm of the ratio) The series of the sequence whose $j$th term is $k^{2j-1}/(2j - 1)$ converges, and
   $$
   \ln\frac{1 + k}{1 - k} = 2\sum_{j=1}^{\infty} \frac{k^{2j-1}}{2j - 1}.
   $$
2. (Form with $1$ subtracted) The series of the sequence whose $i$th term is $k^{2i}/(2i + 1)$ converges, and
   $$
   \frac{1}{2k}\ln\frac{1 + k}{1 - k} - 1 = \sum_{i=1}^{\infty} \frac{k^{2i}}{2i + 1}.
   $$
3. (Two-sided bounds) The numbers $3 - k^2$ and $3 - 3k^2$ are positive, and
   $$
   \begin{aligned}
   \frac{k^2}{3 - k^2} &< \frac{1}{2k}\ln\frac{1 + k}{1 - k} - 1 \\
   &< \frac{k^2}{3 - 3k^2}.
   \end{aligned}
   $$
   Moreover $0 < k^2/3 < k^2/(3 - k^2)$, so the middle number exceeds $k^2/3$ and in particular is positive.
:::

## 직관

[[logarithm-power-series|로그함수의 멱급수]]는 $\ln(1 + x)$를 $x - x^2/2 + x^3/3 - \cdots$로 씁니다. 여기에 $x = k$와 $x = -k$를 넣어 빼면 $\ln(1 + k) - \ln(1 - k)$, 곧 $\ln\bigl((1 + k)/(1 - k)\bigr)$가 됩니다. $x = -k$를 넣은 급수는 $-k - k^2/2 - k^3/3 - \cdots$로 모든 항이 음수이므로, 빼고 나면 짝수 번째 항은 지워지고 홀수 번째 항은 두 배가 됩니다.

장부 둘을 떠올려 보면 됩니다. 같은 금액 목록을 한 장부는 번갈아 더하고 빼며 적고, 다른 장부는 모두 빼서 적었습니다. 첫 장부에서 둘째 장부를 빼면, 첫 장부가 뺀 칸(짝수 번째)은 두 장부가 같아서 $0$이 되고, 더한 칸(홀수 번째)은 금액의 두 배가 남습니다. 수식에서는 $n$번째 항의 계수 $(-1)^{n+1} + 1$이 $n$이 짝수이면 $0$, 홀수이면 $2$라는 것이 이 그림에 해당합니다.

남은 급수 $k + k^3/3 + k^5/5 + \cdots$는 모든 항이 양수이고 $k$의 거듭제곱이 두 칸씩 올라가므로 빨리 작아집니다. (2)의 오른쪽 $k^2/3 + k^4/5 + \cdots$를 분모 $3, 5, 7, \dots$ 대신 모두 $3$으로 바꾸면 더 큰 등비급수가 되고, $3, 9, 27, \dots$로 바꾸면 더 작은 등비급수가 됩니다. 이것이 (3)의 두 끝입니다.

## 증명

:::idea
(1)은 로그함수의 멱급수 두 개의 차를 이웃한 두 항씩 묶은 것이고, (2)는 거기서 첫 항을 떼고 번호를 하나 당긴 것이다. (3)은 분모 $2i + 1$을 $3$과 $3^i$ 사이에 끼워 두 등비급수와 비교한 것이다.
:::

:::hint
$x = -k$를 넣은 급수의 $n$번째 항 $(-1)^{n+1}(-k)^n/n$을 거듭제곱의 지수법칙으로 정리해 보라.
:::

:::hint
$i \ge 1$이면 $3 \le 2i + 1 \le 3^i$이다. 등호가 둘 다 깨지는 번호가 하나만 있어도 합의 부등식은 엄격해진다.
:::

:::proof
**준비.** $0 < k < 1$이므로 [[order-properties-of-reals]]의 (2)와 (3)에 의해 $0 < 1 + k$, $0 < 1 - k$이고, (6)의 (i)과 (4)의 (iv)에 의해 $(1 + k)(1 - k)^{-1}$은 양수이다. (4)의 (i)에 의해 $k \cdot k < 1 \cdot k = k < 1$이므로 $0 < k^2 < 1$이다([[power-of-a-real-number]]의 (1)에 의해 $k^2 = kk$). 따라서 $3 - k^2 > 2 > 0$이고 $3 - 3k^2 = 3(1 - k^2) > 0$이다. 자연수는 양의 정수이므로([[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]) 아래의 분모 $n$, $2j - 1$, $2i + 1$은 모두 양의 정수이다.

**(1)의 증명.** $0 < k \le 1$이므로 [[logarithm-power-series|로그함수의 멱급수]]의 (1)을 $x = k$에 쓰면, $n$번째 항이 $(-1)^{n+1}k^n/n$인 수열의 급수는 수렴하고 합이 $\ln(1 + k)$이다. $-1 < -k < 0$이므로 같은 (1)을 $x = -k$에 쓰면, $n$번째 항이 $(-1)^{n+1}(-k)^n/n$인 수열의 급수는 수렴하고 합이 $\ln(1 - k)$이다. [[power-of-a-real-number]]의 (2)의 (iii)과 (i)에 의해 $(-1)^{n+1}(-k)^n = (-1)^{n+1}(-1)^n k^n = (-1)^{2n+1}k^n$이고, $2n + 1$은 홀수이므로 같은 항목의 (5)에 의해 이것은 $-k^n$이다. 곧 둘째 급수의 $n$번째 항은 $-k^n/n$이다.

[[sum-of-a-series]]의 (3)(차)에 의해, $n$번째 항이
$$
\begin{aligned}
x_n &= \frac{(-1)^{n+1}k^n}{n} - \Bigl(-\frac{k^n}{n}\Bigr) \\
&= \bigl((-1)^{n+1} + 1\bigr)\frac{k^n}{n}
\end{aligned}
$$
인 수열 $(x_n)$의 급수는 수렴하고 합이 $\ln(1 + k) - \ln(1 - k)$이며, [[laws-of-logarithm|로그의 성질]]의 (2)에 의해 이 수는 $\ln\bigl((1 + k)/(1 - k)\bigr)$이다. [[even-and-odd|짝수와 홀수]]에서 받아들인 사실에 의해 자연수 $n$은 짝수이거나 홀수이다. $n$이 홀수이면 $n + 1$은 짝수이므로 [[power-of-a-real-number]]의 (5)에 의해 $(-1)^{n+1} = 1$이고 $x_n = 2k^n/n$이다. $n$이 짝수이면 $n + 1$은 홀수이므로 $(-1)^{n+1} = -1$이고 $x_n = 0$이다.

자연수 $j$에 $p_j = 2j$로 정하면 $p_j < p_{j+1}$이므로 [[subsequence|부분수열]]의 (2)에 의해 $(p_j)$는 첨자열이다. [[grouping-terms-of-a-series|항을 묶은 급수]]의 정의와 [[finite-sum-of-reals]]의 (2), (3)에 의해 $(x_n)$의 항을 $(p_j)$로 묶은 수열 $(y_j)$는
$$
\begin{aligned}
y_1 &= x_1 + x_2 = 2k + 0, \\
y_{j+1} &= x_{2j+1} + x_{2j+2} = \frac{2k^{2j+1}}{2j + 1} + 0
\end{aligned}
$$
이다($1$과 $2j + 1$은 홀수, $2$와 $2j + 2$는 짝수). $k^1 = k$이므로 모든 자연수 $j$에서 $y_j = 2k^{2j-1}/(2j - 1)$이다. [[grouping-terms-of-a-series|항을 묶은 급수]]의 (2)에 의해 $(y_j)$의 급수는 수렴하고 그 합은 $\ln\bigl((1 + k)/(1 - k)\bigr)$이다. [[linearity-of-series|급수의 선형성]]의 (2)를 $c = 2^{-1}$에 쓰면 $j$번째 항이 $k^{2j-1}/(2j - 1)$인 수열의 급수는 수렴하고 그 합은 $2^{-1}\ln\bigl((1 + k)/(1 - k)\bigr)$이다. 양변에 $2$를 곱하면 (1)이다.

**(2)의 증명.** $L = \ln\bigl((1 + k)/(1 - k)\bigr)$로 두자. (1)과 [[linearity-of-series|급수의 선형성]]의 (2)를 $c = k^{-1}$에 쓰면, $j$번째 항이 $u_j = k^{-1}k^{2j-1}/(2j - 1)$인 수열의 급수는 수렴하고 합이 $k^{-1} \cdot L/2 = L/(2k)$이다. [[power-of-a-real-number]]의 (2)의 (i)에 의해 $k^{2j-1} = k^{2j-2}k$이므로 $u_j = k^{2j-2}/(2j - 1)$이고, 특히 $u_1 = k^0/1 = 1$이다. [[sum-of-a-series]]의 (2)를 $m = 1$, $K = 1$로 쓰면 $j \ge 2$에서 정해진 항 $u_j$의 급수가 수렴하고
$$
\frac{L}{2k} = u_1 + \sum_{j=2}^{\infty} u_j = 1 + \sum_{j=2}^{\infty} \frac{k^{2j-2}}{2j - 1}
$$
이다. 같은 항목의 (7)을 $m = 2$, $p = -1$로 쓰면($1 \le m + p = 1$), $i \ge 1$에서 정해진 항 $u_{i+1} = k^{2i}/(2i + 1)$의 급수가 수렴하고 $\sum_{j=2}^{\infty} u_j = \sum_{i=1}^{\infty} k^{2i}/(2i + 1)$이다. 두 식에서 $1$을 옮기면 (2)이다.

**(3)의 증명.** $D = \sum_{i=1}^{\infty} k^{2i}/(2i + 1)$, $q = k^2$로 두자. 준비에서 $0 < q < 1$이다. [[power-of-a-real-number]]의 (2)의 (ii)에 의해 $k^{2i} = q^i$이고, 같은 항목의 (6)의 (i)에 의해 $0 < q^i$이다. 자연수 $i$에 대하여 $v_i = q^i/(2i + 1)$로 두면 (2)에 의해 $D = \sum_{i=1}^{\infty} v_i$이다.

먼저 다음을 보인다. 이것을 (가)라 부른다: 모든 자연수 $i$에서 $2i + 1 \le 3^i$이고, $i \ge 2$이면 $2i + 1 < 3^i$이다. $i = 1$이면 두 수가 모두 $3$이다. 어떤 자연수 $i$에서 $2i + 1 \le 3^i$라 하자. [[power-of-a-real-number]]의 (6)의 (iv)에 의해 $1 \le 3^i$이므로 $2 < 2 \cdot 3^i$이고, 따라서
$$
\begin{aligned}
2(i + 1) + 1 &= (2i + 1) + 2 \\
&< 3^i + 2 \cdot 3^i = 3^{i+1}
\end{aligned}
$$
이다(마지막 등호는 같은 항목의 (1)). [[mathematical-induction|수학적 귀납법]]에 의해 모든 자연수 $i$에서 $2i + 1 \le 3^i$이고, 위 부등식에 의해 $i + 1 \ge 2$인 번호에서는 엄격하다.

*위 끝.* 자연수 $i$에서 $w_i = q^i/3$으로 두자. $3 \le 2i + 1$이므로 [[order-properties-of-reals]]의 (6)의 (ii)와 (4)의 (iii)에 의해 $v_i \le w_i$이고, $i = 2$에서는 $3 < 5$이므로 $v_2 < w_2$이다. [[sum-of-a-series]]의 (6)의 (iii)을 $m = 1$, $r = q$에 쓰면 $\sum_{i=1}^{\infty} q^i = q/(1 - q)$이고, [[linearity-of-series|급수의 선형성]]의 (2)를 $c = 3^{-1}$에 쓰면 $\sum_{i=1}^{\infty} w_i = 3^{-1}q/(1 - q) = q/(3 - 3q)$이다. 같은 항목의 (3)에 의해 $w_i - v_i$의 급수는 수렴하고 합이 $q/(3 - 3q) - D$이다. 이 항은 모두 $0$ 이상이므로 같은 항목의 (4)의 (ii)를 끝 번호가 $2$인 유한 합에 쓰고 [[finite-sum-of-reals]]의 (2), (3)으로 그 합을 두 항으로 풀면
$$
\begin{aligned}
&\frac{q}{3 - 3q} - D \\
&\quad \ge (w_1 - v_1) + (w_2 - v_2) \\
&\quad \ge w_2 - v_2 > 0
\end{aligned}
$$
이다. 곧 $D < q/(3 - 3q) = k^2/(3 - 3k^2)$이다.

*아래 끝.* $0 < q/3 < 1$이므로 [[power-of-a-real-number]]의 (2)의 (iii)과 (3)에 의해 $z_i = (q/3)^i = q^i(3^i)^{-1}$이다. (가)와 [[order-properties-of-reals]]의 (6)의 (ii), (4)의 (iii)에 의해 $z_i \le v_i$이고, $i = 2$에서는 $5 < 9$이므로 $z_2 < v_2$이다. [[sum-of-a-series]]의 (6)의 (iii)에 의해 $\sum_{i=1}^{\infty} z_i = (q/3)/(1 - q/3) = q/(3 - q)$이다. 위와 같이 같은 항목의 (3)과 (4)의 (ii)에 의해 $D - q/(3 - q) \ge v_2 - z_2 > 0$이다. 곧 $k^2/(3 - k^2) < D$이다.

*마지막 문장.* $0 < 3 - q < 3$이므로 [[order-properties-of-reals]]의 (6)의 (ii)에 의해 $3^{-1} < (3 - q)^{-1}$이고, $0 < q$를 곱하면 $0 < q/3 < q/(3 - q)$이다. (2)와 위의 아래 끝을 합치면 가운데 수는 $k^2/3$보다 크다.
:::

## 예시와 반례

:::example[$k = 1/3$에서 얻는 $\ln 2$의 어림]
$k = 1/3$이면 $(1 + k)/(1 - k) = (4/3)/(2/3) = 2$이고 $1/(2k) = 3/2$이다. (1)에 의해
$$
\ln 2 = 2\Bigl(\frac{1}{3} + \frac{1}{81} + \frac{1}{1215} + \cdots\Bigr)
$$
이고, 처음 세 항까지의 부분합의 두 배는 $2 \cdot 421/1215 = 842/1215 \approx 0.69300$입니다. $k^2 = 1/9$이므로 (3)의 두 끝은 $(1/9)/(26/9) = 1/26$과 $(1/9)/(24/9) = 1/24$이고
$$
\frac{1}{26} < \frac{3}{2}\ln 2 - 1 < \frac{1}{24}
$$
입니다. $1$을 더하고 $2/3$를 곱하면 $9/13 < \ln 2 < 25/36$, 곧 $0.6923\ldots < \ln 2 < 0.6944\ldots$입니다. $\ln 2 = 0.693147\ldots$이므로 두 끝의 폭은 $25/36 - 9/13 = 1/468$입니다.
:::

:::example[$k = 1/5$에서 얻는 $\ln(3/2)$의 어림]
$k = 1/5$이면 $(1 + k)/(1 - k) = (6/5)/(4/5) = 3/2$이고 $1/(2k) = 5/2$, $k^2 = 1/25$입니다. (3)의 두 끝은 $(1/25)/(74/25) = 1/74$와 $(1/25)/(72/25) = 1/72$이므로
$$
\frac{1}{74} < \frac{5}{2}\ln\frac{3}{2} - 1 < \frac{1}{72}
$$
이고, $1$을 더하고 $2/5$를 곱하면 $15/37 < \ln(3/2) < 73/180$입니다. 소수로는 $0.40540\ldots < \ln(3/2) < 0.40555\ldots$이고 $\ln(3/2) = 0.405465\ldots$입니다. $k$가 $1/3$에서 $1/5$로 작아지자 두 끝의 폭이 $1/468$에서 $73/180 - 15/37 = 1/6660$으로 줄었습니다.
:::

:::counterexample[끝값 $k = 1$에서의 급수]
$k = 1$이면 $1 - k = 0$이어서 $(1 + k)/(1 - k)$가 정해지지 않고, (1)의 오른쪽 급수도 수렴하지 않습니다. $j$번째 항은 $1^{2j-1}/(2j - 1) = 1/(2j - 1)$인데, $2j - 1 \le 2j$이므로 [[order-properties-of-reals]]의 (6)의 (ii)에 의해 $1/(2j) \le 1/(2j - 1)$입니다. $j$번째 항이 $1/(2j)$인 수열의 급수는 [[harmonic-series-diverges|조화급수]]에 $2^{-1}$을 곱한 것이므로, 수렴한다면 [[linearity-of-series|급수의 선형성]]의 (2)에 의해 $2$를 곱한 조화급수도 수렴해야 하는데 조화급수는 발산합니다. 따라서 [[comparison-test|비교 판정법]]의 (3)에 의해 $1/(2j - 1)$의 급수는 발산합니다. 진술이 $k < 1$을 요구하는 까닭이 여기 있습니다.
:::

## 확인 질문

:::check[$k = 1/2$에서 (1)과 (3)은 $\ln 3$에 대해 무엇을 말하는가?]
$(1 + 1/2)/(1 - 1/2) = 3$이고 $1/(2k) = 1$이므로 (1)은 $\ln 3 = 2(1/2 + 1/24 + 1/160 + \cdots)$를, (3)은 $k^2 = 1/4$에서 $(1/4)/(11/4) = 1/11$과 $(1/4)/(9/4) = 1/9$를 두 끝으로 $1/11 < \ln 3 - 1 < 1/9$를 말합니다. 곧 $12/11 < \ln 3 < 10/9$이고, 실제로 $\ln 3 = 1.0986\ldots$은 $1.0909\ldots$와 $1.1111\ldots$ 사이에 있습니다.
:::

:::check[$0 < k < 1$이면 $\ln\bigl((1 + k)/(1 - k)\bigr)$와 $2k$ 가운데 어느 쪽이 큰가?]
$\ln\bigl((1 + k)/(1 - k)\bigr)$가 큽니다. (3)의 마지막 문장에 의해 $\frac{1}{2k}\ln\frac{1 + k}{1 - k} - 1 > 0$이고, 양수 $2k$를 곱하면 $\ln\bigl((1 + k)/(1 - k)\bigr) > 2k$입니다. 더 자세히는 (3)의 아래 끝에서 $\ln\bigl((1 + k)/(1 - k)\bigr) > 2k + 2k^3/(3 - k^2)$입니다.
:::
