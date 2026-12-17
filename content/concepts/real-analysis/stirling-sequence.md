---
title: 스털링 수열
title_en: Stirling Sequence
aliases: [n! exp(n) / (nⁿ √n), 계승과 nⁿ의 비, Stirling's sequence, sequence n! eⁿ / n^(n+1/2)]
kind: definition
field: real-analysis
msc: ["41A60", "26D15"]
level: undergrad
summary: "자연수 n 에 대하여 sₙ = n! exp(n)/(nⁿ √n) 으로 정한 수열을 스털링 수열이라 한다. 이웃한 두 항의 로그의 차가 1/(12n+1) − 1/(12n+13) 과 1/(12n) − 1/(12n+12) 사이에 있으므로, sₙ 은 순감소하고 sₙ exp(−1/(12n)) 은 순증가하며 sₙ exp(−1/(12n+1)) 은 순감소한다. 그래서 sₙ 은 양수 A 로 수렴하고 A exp(1/(12n+1)) < sₙ < A exp(1/(12n)) 이며, n! = A√n (n/e)ⁿ exp(θₙ), 1/(12n+1) < θₙ < 1/(12n) 꼴과 ln n! 의 양쪽 어림이 따른다."
requires: [natural-numbers-are-infinite, factorial, factorial-from-zero, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, square-root-exists, sequence, limit-of-sequence, limit-is-unique, basic-limits, limit-of-sum-and-product, comparison-with-null-sequence, upper-bound-and-supremum, monotone-convergence-theorem, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, real-power, series-of-log-ratio]
sources:
  - ref: smolik-elementary-stirling
    loc: "Lemma 1 과 그 증명, p.1–2 (2310.04872.txt 줄 10–101)"
    checked: original
    note: "출처 Lemma 1 은 수열 a_n := n!/(√n nⁿ e^{−n}) 이 양수로 수렴한다고 진술한다(p.1). 이 항목의 sₙ 과 같은 수열이고, 이름 '스털링 수열' 과 글자 s 는 이 항목이 붙인 것이다(출처는 a_n 이라고만 부른다). 출처의 증명은 a_n/a_{n+1} = (1/e)((n+1)/n)^{(2n+1)/2} 와 b_n := ln a_n 의 차 b_n − b_{n+1} = ((2n+1)/2)ln((n+1)/n) − 1 을 적고(p.1, 이 항목의 (2)와 같은 등식), 그것이 양수라서 (a_n) 이 감소하며, 1/(4n) − 1/(4(n+1)) 보다 작아서 b_n − 1/(4n) 이 증가하므로 b_n > b_1 − 1/4 = 3/4 이고 a_n > e^{0.75} 라고 하여 수렴을 보인다(p.1–2). 이 항목은 로그 몫의 급수 항목의 (3)으로 위 끝을 1/(12n) − 1/(12(n+1)) 로 좁히고, 아래 끝 1/(12n+1) − 1/(12(n+1)+1) 을 더해 (4)의 (iii)과 (5)의 왼쪽 부등식을 얻는다. 출처 p.2 의 'b_n − 1/(4n) > b_1 − 1/4' 는 n = 1 에서 등호이다(n ≥ 2 에서 엄격하다). 그 앞의 b_n > b_n − 1/(4n) 이 엄격하므로 결론 a_n > e^{0.75} 는 맞다. 출처는 (a_n) 이 감소하고 e^{0.75} 보다 크다는 것을 보이는 데서 증명을 마치고(수렴의 근거가 되는 정리의 이름은 적지 않는다), 이 항목은 극한이 sₙ 과 sₙ exp(−1/(12n)) 사이에 끼인다는 것을 상한의 성질로 보인다. 확인 질문 '(5)에 n = 1 을 넣으면 A 에 대해 무엇을 얻는가?' 의 exp(11/12) < A 는 출처의 a_n > e^{0.75} 와 같은 발상(증가하는 수열의 첫 항으로 아래에서 누르기)이다."
  - ref: bshouty-stirling-bounds
    loc: "2절 Preliminary Results 의 Lemma 1, Lemma 2 와 식 (2), p.1–2 (1802.07046.txt 줄 59–120); 1절 Introduction, p.1 (줄 32–36); 5절 APPENDIX, p.7 (줄 337–394)"
    checked: original
    note: "출처 Lemma 1 은 양수의 수열 a_n 이 n ≥ n0 에서 (n + 1/2)ln(1 + 1/n) − 1 ≥ a_n − a_{n+1} 이면(또는 ≤ 이면) n!eⁿ/n^{n+1/2}·e^{−a_n} 이 n ≥ n0 에서 감소한다는(또는 증가한다는) 꼴로 진술하고, Lemma 2 는 여기에 a_n → 0 을 더해 n! ≥ √(2πn)(n/e)ⁿ e^{a_n}(또는 ≤)을 얻는다(p.1–2). 이 항목의 (4)의 (ii), (iii)과 (5)는 a_n = 1/(12n), a_n = 1/(12n+1) 에서 같은 원리이다. 다만 출처 Lemma 2 는 극한 √(2π) 를 부록에서 가져와 쓰고, 이 항목은 극한의 값을 쓰지 않고 그 존재와 양쪽 어림만 보인다. 출처 1절은 Robbins(1955) 의 어림 √(2πn)(n/e)ⁿe^{1/(12n)} ≥ n! ≥ √(2πn)(n/e)ⁿe^{1/(12n+1)} 을 참고문헌 [4] 를 들어 적는다(p.1). 이 항목의 (6)의 첫 부등식은 그 꼴에서 √(2π) 자리에 A 를 둔 것이다. 출처 5절 APPENDIX 는 Lemma 1 을 a_n = 0 에 써서 n!eⁿ/n^{n+1/2} 이 감소한다고 적고, a_n = 1/n 에 써서 k ≥ n 에서 n!eⁿ/n^{n+1/2}·e^{−1/n} ≥ k!e^k/k^{k+1/2}·e^{−1/k} 이라 적는다(p.7, PDF 그림으로 대조). Lemma 1 의 '또는' 쪽 조건에서 나오는 것은 증가이므로 이 부등식의 방향은 Lemma 1 의 결론과 반대이다. (2)와 같은 수를 출처는 식 (2)에서 1/n 의 교대급수로 펼친다(p.2)."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토. 지휘자가 Robbins 아래 끝의 부등식(24n > 11)과 θ_n 의 양쪽 어림을 n = 1, 2, 3, 10, 100 에서 다시 계산하고 출처의 12n+1 출현을 확인했다"
updated: 2026-12-17
---

:::statement
계승 $n!$은 [[factorial|계승]]의 것이고 [[factorial-from-zero|0부터의 계승]]의 (3)에 의해 양의 실수이다. 거듭제곱 $n^n$은 [[power-of-a-real-number]]의 것이고, 제곱근 $\sqrt{n}$은 [[square-root-exists]]의 것이다. 지수함수 $\exp$는 [[exponential-function]]의 것이고, 수 $e = \exp(1)$은 [[real-power]]의 것이며, 자연로그 $\ln$은 [[natural-logarithm]]의 것이다. 수열, 단조, 수렴과 기호 $\lim_{n \to \infty}$는 [[sequence]], [[limit-of-sequence]], [[limit-is-unique]]의 것이다.

**스털링 수열.** 자연수 $n$에 대하여 $n^n\sqrt{n}$은 양수이므로
$$
s_n = \frac{n!\,\exp(n)}{n^n\sqrt{n}}
$$
이 정해지고, [[sequence]]의 (1)에 의해 $n$번째 항이 $s_n$인 수열 $(s_n)$이 있다. 이 수열을 **스털링 수열**(Stirling sequence)이라 한다.

다음이 성립한다. 아래에서 $n$은 자연수이다.

1. (값과 로그) $0 < s_n$이고 $s_1 = e$이다. 또
   $$
   \begin{gathered}
   n! = s_n \sqrt{n}\, n^n \exp(-n), \\
   n^n \exp(-n) = (n/e)^n, \\
   \ln s_n = \ln n! + n - \Bigl(n + \frac{1}{2}\Bigr)\ln n
   \end{gathered}
   $$
   이다. 여기서 $n/e = n\,e^{-1}$이다.
2. (이웃한 두 항) 
   $$
   \begin{aligned}
   &\ln s_n - \ln s_{n+1} \\
   &\quad = \Bigl(n + \frac{1}{2}\Bigr)\ln\Bigl(1 + \frac{1}{n}\Bigr) - 1
   \end{aligned}
   $$
   이다.
3. (이웃한 두 항의 어림)
   $$
   \begin{aligned}
   &\frac{1}{12n + 1} - \frac{1}{12(n + 1) + 1} \\
   &\quad < \ln s_n - \ln s_{n+1} \\
   &\quad < \frac{1}{12n} - \frac{1}{12(n + 1)}
   \end{aligned}
   $$
   이고, 왼쪽 끝은 양수이다.
4. (단조) 다음 세 부등식이 성립한다.
   - (i) $s_{n+1} < s_n$이다. 곧 $(s_n)$은 순감소한다.
   - (ii) $s_n \exp\bigl(-1/(12n)\bigr) < s_{n+1} \exp\bigl(-1/(12(n + 1))\bigr)$이다.
   - (iii) $s_{n+1} \exp\bigl(-1/(12(n + 1) + 1)\bigr) < s_n \exp\bigl(-1/(12n + 1)\bigr)$이다.
5. (극한과 양쪽 어림) $(s_n)$은 양수로 수렴한다. 그 극한을 $A = \lim_{n \to \infty} s_n$으로 쓰면 $0 < A$이고, 모든 자연수 $n$에서
   $$
   \begin{aligned}
   &A \exp\Bigl(\frac{1}{12n + 1}\Bigr) < s_n \\
   &\quad < A \exp\Bigl(\frac{1}{12n}\Bigr)
   \end{aligned}
   $$
   이다.
6. (계승의 양쪽 어림) (5)의 $A$에 대하여, 모든 자연수 $n$에서
   $$
   \begin{aligned}
   &A\sqrt{n}\, n^n \exp(-n) \\
   &\quad \cdot \exp\Bigl(\frac{1}{12n + 1}\Bigr) < n! \\
   &< A\sqrt{n}\, n^n \exp(-n) \\
   &\quad \cdot \exp\Bigl(\frac{1}{12n}\Bigr)
   \end{aligned}
   $$
   이고
   $$
   \begin{aligned}
   \frac{1}{12n + 1} &< \ln n! - \Bigl(n + \frac{1}{2}\Bigr)\ln n \\
   &\qquad + n - \ln A < \frac{1}{12n}
   \end{aligned}
   $$
   이다.
7. (지수 꼴) (5)의 $A$에 대하여 자연수 $n$마다 $\theta_n = \ln s_n - \ln A$로 두면
   $$
   \begin{gathered}
   n! = A\sqrt{n}\,(n/e)^n \exp(\theta_n), \\
   0 < \frac{1}{12n + 1} < \theta_n < \frac{1}{12n}
   \end{gathered}
   $$
   이다.
:::

:::english
The factorial $n!$ is as in the entry on the factorial, and by statement (3) of the entry on the factorial from zero it is a positive real number. The power $n^n$ is as in the entry on powers of a real number, and the square root $\sqrt{n}$ is as in the entry on the existence of square roots. The exponential function $\exp$ is as in the entry on the exponential function, the number $e = \exp(1)$ is as in the entry on real powers, and the natural logarithm $\ln$ is as in the entry on the natural logarithm. Sequences, monotonicity, convergence and the symbol $\lim_{n \to \infty}$ are as in the entries on sequences, limits of sequences and uniqueness of limits.

**Stirling sequence.** For a natural number $n$, the number $n^n\sqrt{n}$ is positive, so
$$
s_n = \frac{n!\,\exp(n)}{n^n\sqrt{n}}
$$
is defined, and by statement (1) of the entry on sequences there is a sequence $(s_n)$ whose $n$th term is $s_n$. This sequence is called the **Stirling sequence**.

The following hold, where $n$ is a natural number.

1. (Values and logarithm) $0 < s_n$ and $s_1 = e$. Moreover
   $$
   \begin{gathered}
   n! = s_n \sqrt{n}\, n^n \exp(-n), \\
   n^n \exp(-n) = (n/e)^n, \\
   \ln s_n = \ln n! + n - \Bigl(n + \frac{1}{2}\Bigr)\ln n.
   \end{gathered}
   $$
   Here $n/e = n\,e^{-1}$.
2. (Consecutive terms)
   $$
   \begin{aligned}
   &\ln s_n - \ln s_{n+1} \\
   &\quad = \Bigl(n + \frac{1}{2}\Bigr)\ln\Bigl(1 + \frac{1}{n}\Bigr) - 1.
   \end{aligned}
   $$
3. (Bounds for consecutive terms)
   $$
   \begin{aligned}
   &\frac{1}{12n + 1} - \frac{1}{12(n + 1) + 1} \\
   &\quad < \ln s_n - \ln s_{n+1} \\
   &\quad < \frac{1}{12n} - \frac{1}{12(n + 1)},
   \end{aligned}
   $$
   and the left-hand bound is positive.
4. (Monotonicity) The following three inequalities hold.
   - (i) $s_{n+1} < s_n$; that is, $(s_n)$ is strictly decreasing.
   - (ii) $s_n \exp\bigl(-1/(12n)\bigr) < s_{n+1} \exp\bigl(-1/(12(n + 1))\bigr)$.
   - (iii) $s_{n+1} \exp\bigl(-1/(12(n + 1) + 1)\bigr) < s_n \exp\bigl(-1/(12n + 1)\bigr)$.
5. (Limit and two-sided bounds) $(s_n)$ converges to a positive number. Writing $A = \lim_{n \to \infty} s_n$ for its limit, we have $0 < A$, and for every natural number $n$
   $$
   \begin{aligned}
   A \exp\Bigl(\frac{1}{12n + 1}\Bigr) &< s_n \\
   &< A \exp\Bigl(\frac{1}{12n}\Bigr).
   \end{aligned}
   $$
6. (Two-sided bounds for the factorial) With $A$ as in (5), for every natural number $n$
   $$
   \begin{aligned}
   &A\sqrt{n}\, n^n \exp(-n) \\
   &\quad \cdot \exp\Bigl(\frac{1}{12n + 1}\Bigr) < n! \\
   &< A\sqrt{n}\, n^n \exp(-n) \\
   &\quad \cdot \exp\Bigl(\frac{1}{12n}\Bigr)
   \end{aligned}
   $$
   and
   $$
   \begin{aligned}
   \frac{1}{12n + 1} &< \ln n! - \Bigl(n + \frac{1}{2}\Bigr)\ln n \\
   &\qquad + n - \ln A < \frac{1}{12n}.
   \end{aligned}
   $$
7. (Exponential form) With $A$ as in (5), put $\theta_n = \ln s_n - \ln A$ for each natural number $n$. Then
   $$
   \begin{gathered}
   n! = A\sqrt{n}\,(n/e)^n \exp(\theta_n), \\
   0 < \frac{1}{12n + 1} < \theta_n < \frac{1}{12n}.
   \end{gathered}
   $$
:::

## 직관

$n!$은 $n$개의 수 $1, 2, \dots, n$의 곱이고, 그 가운데 큰 것들은 $n$에 가깝습니다. 그래서 $n!$을 $n^n$과 견주어 보고 싶어지는데, $n^n$은 너무 크고 그 차이는 대략 $\exp(-n)$배와 $\sqrt{n}$배만큼입니다. 스털링 수열 $s_n$은 바로 그 비 $n!/\bigl(\sqrt{n}\,n^n\exp(-n)\bigr)$입니다. 이 항목은 그 비가 $n$이 커져도 흩어지지 않고 한 양수에 자리 잡는다는 것을 보입니다.

열쇠는 (2)입니다. 이웃한 두 항의 로그의 차는 $k = 1/(2n + 1)$로 두면 [[series-of-log-ratio|로그 몫의 급수]]의 (2)의 왼쪽과 같은 수가 되고, 그 항목의 (3)이 이 차를 $1/(12n) - 1/(12(n+1))$과 $1/(12n+1) - 1/(12(n+1)+1)$ 사이에 끼웁니다. 두 끝이 모두 "어떤 수열의 이웃한 두 항의 차"의 꼴이므로, 그 수열을 $\ln s_n$에서 빼면 단조인 수열이 됩니다.

위층에서 내려오는 엘리베이터와 아래층에서 올라오는 엘리베이터를 떠올려 봅시다. $s_n\exp\bigl(-1/(12n+1)\bigr)$은 내려오기만 하고 $s_n\exp\bigl(-1/(12n)\bigr)$은 올라오기만 하며, 같은 번호에서는 늘 내려오는 쪽이 위에 있습니다. 둘 사이의 비 $\exp\bigl(1/(12n) - 1/(12n+1)\bigr)$이 $1$에 가까워지므로 두 엘리베이터는 한 층 $A$에서 만나고, $s_n$ 자신은 그 두 값 사이에서 $A$로 다가갑니다. 비유에서 "한 층에서 만난다"는 (5)의 극한 $A$가 두 수열의 공통 극한이라는 것에 해당합니다. 이 항목은 $A$가 있고 양수라는 것까지 보이며, 그 값이 무엇인지는 말하지 않습니다.

## 성질의 증명

:::proof
아래에서 $n$은 자연수이다. 자연수는 양의 정수이므로([[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]) $1 \le n$이고, $12n$, $12n + 1$, $2n + 1$은 양의 정수이다. 실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]로 한다.

**정의가 뜻을 갖는다는 것.** [[power-of-a-real-number]]의 (6)의 (i)에 의해 $0 < n^n$이고, [[square-root-exists]]의 (1)에 의해 $0 < \sqrt{n}$이므로 $0 < n^n\sqrt{n}$이다.

**(1)의 증명.** [[factorial-from-zero|0부터의 계승]]의 (3)에 의해 $0 < n!$이고 [[exponential-function]]의 (1)에 의해 $0 < \exp(n)$이므로, 양수끼리의 곱과 양수의 역수는 양수라는 것([[order-properties-of-reals]]의 (4)의 (i)과 (6)의 (i))에 의해 $0 < s_n$이다. $n = 1$이면 $1! = 1$, $1^1 = 1$, $\sqrt{1} = 1$이므로 $s_1 = \exp(1) = e$이다. [[exponential-function]]의 (5)에 의해 $\exp(n)\exp(-n) = 1$이므로, 정의의 양변에 $\sqrt{n}\,n^n\exp(-n)$을 곱하면 $n! = s_n\sqrt{n}\,n^n\exp(-n)$이다. [[laws-of-logarithm|로그의 성질]]의 (1), (2), (3), (4)와 [[exponential-function]]의 (1)의 $\ln(\exp(n)) = n$에 의해
$$
\begin{aligned}
\ln s_n &= \ln n! + \ln \exp(n) \\
&\qquad - \ln(n^n) - \ln\sqrt{n} \\
&= \ln n! + n - n\ln n - \tfrac{1}{2}\ln n
\end{aligned}
$$
이다. 끝으로 [[real-power]]의 (5)에 의해 $e = \exp(1)$이고, [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (2), (3)에 의해 $(e^{-1})^n = \bigl(\exp(1)^{-1}\bigr)^n = \exp(-n)$이다. [[power-of-a-real-number]]의 (2)의 (iii)에 의해 $(n/e)^n = (n\,e^{-1})^n = n^n (e^{-1})^n = n^n\exp(-n)$이다.

**(2)의 증명.** [[factorial-from-zero|0부터의 계승]]의 (1)에 의해 $(n + 1)! = n!\,(n + 1)$이므로 [[laws-of-logarithm|로그의 성질]]의 (1)에 의해 $\ln(n + 1)! = \ln n! + \ln(n + 1)$이다. (1)을 $n$과 $n + 1$에 쓰고 빼면
$$
\begin{aligned}
&\ln s_n - \ln s_{n+1} \\
&= -\Bigl(n + \tfrac{1}{2}\Bigr)\ln n - 1 - \ln(n + 1) \\
&\qquad + \Bigl(n + \tfrac{3}{2}\Bigr)\ln(n + 1) \\
&= \Bigl(n + \tfrac{1}{2}\Bigr)\bigl(\ln(n + 1) - \ln n\bigr) - 1
\end{aligned}
$$
이다. 로그의 성질의 (2)에 의해 $\ln(n + 1) - \ln n = \ln\bigl((n + 1)n^{-1}\bigr) = \ln(1 + 1/n)$이므로 (2)이다.

**(3)의 증명.** $k = 1/(2n + 1)$로 두자. $1 < 2n + 1$이므로 [[order-properties-of-reals]]의 (6)의 (ii)에 의해 $0 < k < 1$이다. 계산하면
$$
\begin{gathered}
1 + k = \frac{2n + 2}{2n + 1}, \quad 1 - k = \frac{2n}{2n + 1}, \\
\frac{1 + k}{1 - k} = \frac{n + 1}{n} = 1 + \frac{1}{n}, \\
\frac{1}{2k} = n + \frac{1}{2}
\end{gathered}
$$
이다. 따라서 (2)에 의해 $\ln s_n - \ln s_{n+1} = \frac{1}{2k}\ln\frac{1 + k}{1 - k} - 1$이고, [[series-of-log-ratio|로그 몫의 급수]]의 (3)에 의해 이 수는 $k^2/(3 - k^2)$보다 크고 $k^2/(3 - 3k^2)$보다 작다. 분자와 분모에 $(2n + 1)^2$을 곱하면($k^2(2n + 1)^2 = 1$)
$$
\begin{aligned}
\frac{k^2}{3 - 3k^2} &= \frac{1}{3(2n + 1)^2 - 3} \\
&= \frac{1}{12n(n + 1)} \\
&= \frac{1}{12n} - \frac{1}{12(n + 1)}, \\
\frac{k^2}{3 - k^2} &= \frac{1}{3(2n + 1)^2 - 1} \\
&= \frac{1}{12n^2 + 12n + 2}
\end{aligned}
$$
이다. 한편
$$
\begin{aligned}
&\frac{1}{12n + 1} - \frac{1}{12n + 13} \\
&= \frac{12}{(12n + 1)(12n + 13)} \\
&= \frac{12}{144n^2 + 168n + 13}
\end{aligned}
$$
이고, $12(12n^2 + 12n + 2) = 144n^2 + 144n + 24$와 $144n^2 + 168n + 13$의 차는 $24n - 11 \ge 13 > 0$이다. 그러므로 [[order-properties-of-reals]]의 (6)의 (ii)에 의해 $\frac{12}{144n^2 + 168n + 13} < \frac{12}{144n^2 + 144n + 24} = \frac{1}{12n^2 + 12n + 2}$이다. $12(n + 1) + 1 = 12n + 13$이므로 이것으로 (3)의 두 부등식이 나온다. 왼쪽 끝은 $12n + 1 < 12n + 13$이므로 (6)의 (ii)에 의해 양수이다.

**(4)의 증명.** (i) (3)에 의해 $0 < \ln s_n - \ln s_{n+1}$, 곧 $\ln s_{n+1} < \ln s_n$이고, [[natural-logarithm]]의 (3)에 의해 $s_{n+1} < s_n$이다.

(ii), (iii)을 위해 자연수 $n$에 대하여
$$
\begin{gathered}
u_n = \ln s_n - \frac{1}{12n}, \\
v_n = \ln s_n - \frac{1}{12n + 1}
\end{gathered}
$$
로 두자. (3)의 오른쪽 부등식에 의해 $u_{n+1} - u_n = \bigl(\frac{1}{12n} - \frac{1}{12(n+1)}\bigr) - (\ln s_n - \ln s_{n+1}) > 0$이고, 왼쪽 부등식에 의해 $v_n - v_{n+1} = (\ln s_n - \ln s_{n+1}) - \bigl(\frac{1}{12n + 1} - \frac{1}{12(n+1) + 1}\bigr) > 0$이다. 곧 모든 자연수 $n$에서 $u_n < u_{n+1}$이고 $v_{n+1} < v_n$이다. [[exponential-function]]의 (1)과 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)에 의해 $\exp(u_n) = \exp(\ln s_n)\exp\bigl(-1/(12n)\bigr) = s_n\exp\bigl(-1/(12n)\bigr)$이고 같은 방법으로 $\exp(v_n) = s_n\exp\bigl(-1/(12n + 1)\bigr)$이다. [[exponential-function]]의 (2)에 의해 $\exp$는 순증가이므로 (ii)와 (iii)이 나온다.

**(5)의 증명.** 위의 $u_n$, $v_n$을 쓴다. $12n < 12n + 1$이므로 $\frac{1}{12n + 1} < \frac{1}{12n}$이고, 따라서 모든 $n$에서 $u_n < v_n$이다. $(v_n)$은 단조감소이므로 [[sequence]]의 (4)에 의해 $v_n \le v_1$이고, $\ln s_1 = \ln e = 1$([[real-power]]의 (5))이므로 $v_1 = 12/13$이다. 따라서 $(u_n)$은 단조증가이고 $12/13$을 상계로 갖는다. [[monotone-convergence-theorem|단조수렴정리]]의 (1)에 의해 $(u_n)$은 수렴하고, 그 극한 $L$은 $\{u_n : n \in \mathbb{N}\}$의 상한이다.

이제 모든 자연수 $m$에서
$$
u_m < L < v_m
$$
임을 보인다. 왼쪽: [[monotone-convergence-theorem|단조수렴정리]]의 (1)에 의해 $u_m < u_{m+1} \le L$이다. 오른쪽: 자연수 $n$이 $n \le m + 1$이면 [[sequence]]의 (4)에 의해 $u_n \le u_{m+1} < v_{m+1}$이고, $m + 1 \le n$이면 $u_n < v_n \le v_{m+1}$이다. 그러므로 $v_{m+1}$은 $\{u_n : n \in \mathbb{N}\}$의 상계이고, [[upper-bound-and-supremum]]의 상한의 정의에 의해 $L \le v_{m+1} < v_m$이다. $u_m$, $v_m$의 정의를 넣으면
$$
\frac{1}{12m + 1} < \ln s_m - L < \frac{1}{12m}
$$
이다. 이것을 (가)라 부른다.

$A = \exp(L)$로 두면 [[exponential-function]]의 (1)에 의해 $0 < A$이고 $\ln A = L$이다. 같은 (1)과 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)에 의해 $s_m = \exp(\ln s_m) = \exp(L)\exp(\ln s_m - L) = A\exp(\ln s_m - L)$이다. (가)와 $\exp$의 순증가([[exponential-function]]의 (2)), 그리고 양수 $A$를 곱하는 것([[order-properties-of-reals]]의 (4)의 (i))에 의해
$$
\begin{aligned}
A\exp\Bigl(\frac{1}{12m + 1}\Bigr) &< s_m \\
&< A\exp\Bigl(\frac{1}{12m}\Bigr)
\end{aligned}
$$
이다.

남은 것은 $(s_m)$이 $A$로 수렴한다는 것이다. $0 < 1/(12m + 1)$이므로 $1 = \exp(0) < \exp\bigl(1/(12m + 1)\bigr)$이고 위 부등식에서 $A < s_m$이다. $t = 1/(12m)$로 두면 $t < 1$이므로 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $\exp(t) \le (1 - t)^{-1} = 12m/(12m - 1)$이고, $\exp(t) - 1 \le 1/(12m - 1)$이다. $11m \ge 1$이므로 $m \le 12m - 1$이고 $1/(12m - 1) \le 1/m$이다. 따라서
$$
\begin{aligned}
|s_m - A| &= s_m - A \\
&< A\bigl(\exp(t) - 1\bigr) \le A\,m^{-1}
\end{aligned}
$$
이다. [[basic-limits]]의 (2)와 [[limit-of-sum-and-product]]의 (5)에 의해 $m$번째 항이 $A\,m^{-1}$인 수열은 $0$으로 수렴하므로, [[comparison-with-null-sequence]]의 (3)에 의해 $(s_m)$은 $A$로 수렴한다. [[limit-is-unique]]에 의해 $\lim_{n \to \infty} s_n = A$이다.

**(6)의 증명.** (1)의 $n! = s_n\sqrt{n}\,n^n\exp(-n)$과, (5)의 부등식에 양수 $\sqrt{n}\,n^n\exp(-n)$을 곱한 것([[order-properties-of-reals]]의 (4)의 (i))에서 첫째 부등식이 나온다. (1)의 로그 꼴에 의해 $\ln n! - (n + \frac{1}{2})\ln n + n - \ln A = \ln s_n - L$이고, (가)에 의해 이것은 $1/(12n + 1)$보다 크고 $1/(12n)$보다 작다.

**(7)의 증명.** $L = \ln A$이므로 $\theta_n = \ln s_n - L$이고, (가)에 의해 $1/(12n + 1) < \theta_n < 1/(12n)$이며 $0 < 1/(12n + 1)$이다. [[exponential-function]]의 (1)과 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)에 의해 $s_n = \exp(\ln A + \theta_n) = A\exp(\theta_n)$이므로, (1)의 두 등식에서 $n! = A\exp(\theta_n)\sqrt{n}\,(n/e)^n$이다.
:::

## 예시와 반례

:::example[처음 몇 항과 두 엘리베이터]
$s_1 = e = 2.71828\ldots$이고 $s_2 = 2!\exp(2)/(2^2\sqrt{2}) = \exp(2)/(2\sqrt{2})$입니다. 수치로 계산하면 다음과 같습니다(소수 넷째 자리에서 버림).

| $n$ | $s_n$ | $s_n\exp\bigl(-1/(12n)\bigr)$ | $s_n\exp\bigl(-1/(12n+1)\bigr)$ |
|---|---|---|---|
| $1$ | $2.7182$ | $2.5009$ | $2.5170$ |
| $2$ | $2.6124$ | $2.5058$ | $2.5099$ |
| $3$ | $2.5769$ | $2.5063$ | $2.5082$ |
| $4$ | $2.5592$ | $2.5065$ | $2.5075$ |

둘째 열은 (4)의 (i)대로 줄어들고, 셋째 열은 (ii)대로 늘어나며, 넷째 열은 (iii)대로 줄어듭니다. (5)에 의해 $A$는 같은 줄의 셋째 열과 넷째 열 사이에 있으므로, $n = 4$의 줄만 보아도 $2.5065 < A < 2.5076$입니다.
:::

:::counterexample[$1/(12n)$을 $1/(13n)$으로 바꾼 수열의 첫 두 항]
(4)의 (ii)에서 $12$를 $13$으로 바꾼 수열 $s_n\exp\bigl(-1/(13n)\bigr)$은 첫 두 항에서 이미 늘어나지 않습니다. $n = 1$이면 $k = 1/3$이고, [[series-of-log-ratio|로그 몫의 급수]]의 (3)의 아래 끝은 $k^2/(3 - k^2) = 1/26$이므로 (2)에 의해 $\ln s_1 - \ln s_2 > 1/26$입니다. 한편 $\frac{1}{13} - \frac{1}{26} = \frac{1}{26}$이므로
$$
\begin{aligned}
&\Bigl(\ln s_2 - \frac{1}{26}\Bigr) - \Bigl(\ln s_1 - \frac{1}{13}\Bigr) \\
&\quad = \frac{1}{26} - (\ln s_1 - \ln s_2) < 0
\end{aligned}
$$
이고, [[exponential-function]]의 (1), (2)와 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)에 의해 $s_2\exp(-1/26) < s_1\exp(-1/13)$입니다. 수치로는 $2.5138\ldots < 2.5170\ldots$입니다. 그래서 (3)의 오른쪽 끝의 상수 $12$를 $13$으로 바꿀 수 없습니다. $n = 1$에서 $\ln s_1 - \ln s_2 = \frac{3}{2}\ln 2 - 1 = 0.03972\ldots$이고 $\frac{1}{13} - \frac{1}{26} = 0.03846\ldots$이기 때문입니다.
:::

## 확인 질문

:::check[(5)에 $n = 1$을 넣으면 $A$에 대해 무엇을 얻는가?]
$s_1 = e = \exp(1)$이므로 $A\exp(1/13) < \exp(1) < A\exp(1/12)$입니다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (2)로 양변을 나누면 $\exp(11/12) < A < \exp(12/13)$, 곧 $2.5009\ldots < A < 2.5170\ldots$입니다.
:::

:::check[(6)의 두 끝의 비 $\exp\bigl(1/(12n)\bigr)/\exp\bigl(1/(12n + 1)\bigr)$은 $n = 10$에서 얼마인가?]
[[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (2)에 의해 이 비는 $\exp\bigl(1/(12n) - 1/(12n + 1)\bigr) = \exp\bigl(1/(12n(12n + 1))\bigr)$이고, $n = 10$이면 $\exp(1/14520)$입니다. 같은 항목의 (4)에 의해 이 수는 $1 + 1/14520$ 이상이고 $(1 - 1/14520)^{-1} = 14520/14519$ 이하이므로, $10!$의 두 끝은 서로 약 $0.0069\%$만 다릅니다.
:::
