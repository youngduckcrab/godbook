---
title: 스털링 공식
title_en: Stirling's Formula
aliases: [스털링 어림, 로빈스의 어림, n! 의 어림, Stirling's approximation, Robbins' bounds]
kind: theorem
field: real-analysis
msc: ["41A60", "26D15", "05A10"]
level: undergrad
summary: 모든 자연수 n 에서 n! = √(2πn)(n/e)ⁿ exp(θₙ) 이고 1/(12n+1) < θₙ < 1/(12n) 이다. 그래서 √(2πn)(n/e)ⁿ exp(1/(12n+1)) < n! < √(2πn)(n/e)ⁿ exp(1/(12n)) 이고(로빈스의 어림), n! 과 √(2πn)(n/e)ⁿ 의 비는 1 + 1/(12n+1) 과 1 + 1/(12n−1) 사이에 있으며 1 로 수렴한다.
requires: [natural-numbers-are-infinite, factorial, factorial-from-zero, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, square-root-exists, sequence, limit-of-sequence, limit-is-unique, basic-limits, limit-of-sum-and-product, comparison-with-null-sequence, definition-of-pi, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, real-power, stirling-sequence, stirling-constant]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "3.1 Permutations, Definition 3.3, Theorem 3.3 과 그 뒤 문단, p.81; 3.1절 끝의 역사 문단, p.88; 3.1절 연습문제 9, p.89; 9.1 Bernoulli Trials 의 Historical Remarks, p.337 (prob.txt 17038–17042줄)"
    checked: original
    note: "출처 Definition 3.3 은 lim a_n/b_n = 1 일 때 a_n 이 b_n 에 '점근적으로 같다'고 하고 a_n ∼ b_n 으로 쓴다. Theorem 3.3 (Stirling's Formula) 은 'n! 은 nⁿe^{−n}√(2πn) 에 점근적으로 같다'이고, 바로 뒤에 '스털링 공식의 증명은 대부분의 해석학 책에서 찾을 수 있다'고 적은 뒤 컴퓨터로 확인하는 표(Table 3.4)를 보인다(p.81). 이 항목의 (4)의 첫째 극한이 Theorem 3.3 과 같은 내용이고, 이 항목은 기호 ∼ 대신 비의 극한으로 적는다. 출처는 같은 쪽에서 비는 1 에 가까워지지만 차 n! − nⁿe^{−n}√(2πn) 은 n 과 함께 끝없이 커진다고 적는다. 그 차의 아래 어림은 스털링 공식의 계산 예 항목의 (4)에 있다. 3.1절 끝(p.88)은 스털링이 이 공식을 1730년의 Methodus Differentialis 에서 발표했고, 드무아브르가 같은 어림을 독자적으로 얻었으나 상수 π 를 알아내지 못했다고 적고, 이항분포의 가운데 항의 어림 2B/√n 의 상수 B 를 스털링이 찾았다는 드무아브르의 글을 옮긴다. 역사와 맥락의 첫 문단이 이것을 옮긴 것이다. 3.1절 연습문제 9(p.89)는 'n! 을 어림하는 더 정밀한 부등식'으로 √(2πn)(n/e)ⁿ e^{1/(12n+1)} < n! < √(2πn)(n/e)ⁿ e^{1/(12n)} 을 적고 n = 1 부터 9 까지 컴퓨터로 확인하게 한다. 이 항목의 (2)의 둘째·셋째 부등식과 같은 부등식이다. 9.1절의 역사 문단(p.337)도 드무아브르가 스털링보다 먼저 이 공식을 얻었으나 상수 √(2π) 의 값을 정하지 못했다고 적는다."
  - ref: smolik-elementary-stirling
    loc: "Corollary 6, p.2 (2310.04872.txt 줄 147–148)"
    checked: original
    note: "출처 Corollary 6 은 '그래서 스털링 공식 n! ∼ √(2πn)(n/e)ⁿ 을 얻는다'이다(p.2). 출처는 Lemma 1 에서 a_n = n!/(√n nⁿe^{−n}) 이 양수로 수렴한다는 것을, Theorem 5 에서 그 극한이 √(2π) 라는 것을 보이고 이 따름정리를 적는다. 이 항목의 (4)가 같은 진술이고 같은 두 단계(스털링 수열 항목의 (5), 스털링 상수 항목의 (2))에서 나온다."
  - ref: bshouty-stirling-bounds
    loc: "1. Introduction, p.1 (1802.07046.txt 줄 32–51); Lemma 2, p.2 (줄 93–111)"
    checked: original
    note: "출처 1절은 'Robbins 가 1955년에 다음의 정밀한 어림을 주었다'며 √(2πn)(n/e)ⁿ e^{1/(12n)} ≥ n! ≥ √(2πn)(n/e)ⁿ e^{1/(12n+1)} 을 참고문헌 [4] 를 들어 적고, Maria 의 더 좁은 아래 어림과, 출처가 n ≥ 3 에서 증명하는 더 좁은 두 어림을 잇따라 적는다(p.1). 이 항목의 (2)는 Robbins 의 어림과 같은 꼴이고, 두 부등호를 모두 등호 없이 적는다. 출처 Lemma 2 는 0 으로 가는 양수의 수열 a_n 이 n ≥ n0 에서 (n + 1/2)ln(1 + 1/n) − 1 ≥ a_n − a_{n+1} 이면(또는 ≤ 이면) n! ≥ √(2πn)(n/e)ⁿ e^{a_n} 이라는(또는 ≤ 라는) 꼴로 진술한다(p.2). 이 항목의 (2)는 이것을 a_n = 1/(12n+1), a_n = 1/(12n), n0 = 1 에 쓴 것에 해당하고, 그 두 조건은 스털링 수열 항목의 (3)이다."
  - ref: cerf-revisiting-de-moivre-laplace
    loc: "2.3 Conclusion, 식 (35), p.8 (cerf.txt 줄 442–444)"
    checked: original
    note: "출처는 '스털링 공식에서 lim √(nπ) P(S_{2n} = n) = 1 이 따른다'고 적는다(p.8, 식 (35)). 이 사이트는 같은 극한을 스털링 공식 없이 중심 이항계수의 월리스 어림 항목의 (3)에서 먼저 얻고, 스털링 상수 항목이 그것으로 상수 √(2π) 를 정한다. 곧 이 사이트에서는 출처와 반대 방향으로, 식 (35)가 스털링 공식의 재료가 된다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 스털링 상수 증명 통독, 계산 예의 수치와 분수 재계산"
updated: 2026-12-17
---

:::statement
계승 $n!$은 [[factorial|계승]]의 것이다. 수 $e = \exp(1)$은 [[real-power]]의 것이고, $(n/e)^n$은 [[stirling-sequence|스털링 수열]]의 (1)처럼 $(n\,e^{-1})^n = n^n\exp(-n)$이다. 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이고, $\sqrt{2\pi n}$은 [[square-root-exists]]의 제곱근이다. 스털링 수열 $(s_n)$은 [[stirling-sequence|스털링 수열]]의 것이다.

자연수 $n$마다
$$
\theta_n = \ln s_n - \ln\sqrt{2\pi}
$$
로 둔다. [[stirling-constant|스털링 상수]]의 (2)에 의해 이것은 [[stirling-sequence|스털링 수열]]의 (7)의 $\theta_n$과 같은 수이다.

다음이 성립한다. 아래에서 $n$은 자연수이다.

1. (지수 꼴)
   $$
   \begin{gathered}
   n! = \sqrt{2\pi n}\,(n/e)^n \exp(\theta_n), \\
   0 < \frac{1}{12n + 1} < \theta_n < \frac{1}{12n}
   \end{gathered}
   $$
   이다. 특히 $0 < \theta_n < 1/(12n)$이다.
2. (로빈스의 어림)
   $$
   \begin{aligned}
   &\sqrt{2\pi n}\,(n/e)^n \\
   &\quad < \sqrt{2\pi n}\,(n/e)^n \\
   &\qquad \cdot \exp\Bigl(\frac{1}{12n + 1}\Bigr) \\
   &\quad < n! \\
   &\quad < \sqrt{2\pi n}\,(n/e)^n \\
   &\qquad \cdot \exp\Bigl(\frac{1}{12n}\Bigr)
   \end{aligned}
   $$
   이다.
3. (비의 어림) $n!$과 $\sqrt{2\pi n}\,(n/e)^n$의 비는 $\exp(\theta_n)$이고
   $$
   \begin{aligned}
   1 + \frac{1}{12n + 1} &< \frac{n!}{\sqrt{2\pi n}\,(n/e)^n} \\
   &< 1 + \frac{1}{12n - 1}
   \end{aligned}
   $$
   이다.
4. (극한)
   $$
   \begin{gathered}
   \lim_{n \to \infty} \frac{n!}{\sqrt{2\pi n}\,(n/e)^n} = 1, \\
   \lim_{n \to \infty} \frac{\sqrt{2\pi n}\,(n/e)^n}{n!} = 1
   \end{gathered}
   $$
   이다.
:::

:::english
The factorial $n!$ is that of the entry on the factorial. The number $e = \exp(1)$ is that of the entry on real powers, and $(n/e)^n$ means, as in statement (1) of the entry on the Stirling sequence, $(n\,e^{-1})^n = n^n\exp(-n)$. The number $\pi$ is that of the entry on the definition of $\pi$, and $\sqrt{2\pi n}$ is a square root as in the entry on the existence of square roots. The Stirling sequence $(s_n)$ is that of the entry on the Stirling sequence.

For each natural number $n$ put
$$
\theta_n = \ln s_n - \ln\sqrt{2\pi}.
$$
By statement (2) of the entry on the Stirling constant, this is the same number as the $\theta_n$ of statement (7) of the entry on the Stirling sequence.

The following hold, where $n$ is a natural number.

1. (Exponential form)
   $$
   \begin{gathered}
   n! = \sqrt{2\pi n}\,(n/e)^n \exp(\theta_n), \\
   0 < \frac{1}{12n + 1} < \theta_n < \frac{1}{12n}.
   \end{gathered}
   $$
   In particular $0 < \theta_n < 1/(12n)$.
2. (Robbins' bounds)
   $$
   \begin{aligned}
   &\sqrt{2\pi n}\,(n/e)^n \\
   &\quad < \sqrt{2\pi n}\,(n/e)^n \\
   &\qquad \cdot \exp\Bigl(\frac{1}{12n + 1}\Bigr) \\
   &\quad < n! \\
   &\quad < \sqrt{2\pi n}\,(n/e)^n \\
   &\qquad \cdot \exp\Bigl(\frac{1}{12n}\Bigr).
   \end{aligned}
   $$
3. (Bounds for the ratio) The ratio of $n!$ to $\sqrt{2\pi n}\,(n/e)^n$ is $\exp(\theta_n)$, and
   $$
   \begin{aligned}
   1 + \frac{1}{12n + 1} &< \frac{n!}{\sqrt{2\pi n}\,(n/e)^n} \\
   &< 1 + \frac{1}{12n - 1}.
   \end{aligned}
   $$
4. (Limits)
   $$
   \begin{gathered}
   \lim_{n \to \infty} \frac{n!}{\sqrt{2\pi n}\,(n/e)^n} = 1, \\
   \lim_{n \to \infty} \frac{\sqrt{2\pi n}\,(n/e)^n}{n!} = 1.
   \end{gathered}
   $$
:::

## 직관

$n!$은 정확한 값을 쓰기는 쉬워도 크기를 가늠하기 어려운 수입니다. 스털링 공식은 그것을 거듭제곱과 제곱근만으로 된 식 $\sqrt{2\pi n}\,(n/e)^n$으로 어림하고, 그 어림이 얼마나 정확한지를 상수까지 밝혀 말합니다. (1)의 $\theta_n$이 그 오차를 로그로 잰 것이고, 그것이 $1/(12n)$보다 작다는 것은 $n = 10$이면 $1/120$, $n = 100$이면 $1/1200$보다 작다는 뜻입니다. (3)은 같은 것을 비로 말합니다. 어림한 값에 $1 + 1/(12n)$ 정도를 곱하면 $n!$이 됩니다.

이 항목에 새 계산은 거의 없습니다. [[stirling-sequence|스털링 수열]] 항목이 $n! = A\sqrt{n}\,(n/e)^n\exp(\theta_n)$과 $\theta_n$의 양쪽 어림을 이미 보였고, [[stirling-constant|스털링 상수]]가 $A = \sqrt{2\pi}$를 정했습니다. 두 결과를 합치면 $A\sqrt{n} = \sqrt{2\pi}\sqrt{n} = \sqrt{2\pi n}$이 되어 (1)이 됩니다. 나머지는 지수함수의 어림 $1 + x \le \exp(x) \le (1 - x)^{-1}$로 지수 꼴을 비의 꼴로 옮긴 것입니다.

## 증명

:::proof
아래에서 $n$은 자연수이다. 자연수는 양의 정수이므로([[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]) $1 \le n$이고, $12n - 1$, $12n$, $12n + 1$은 양의 정수이다. 실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]로 한다.

**(1)의 증명.** [[stirling-constant|스털링 상수]]의 (2)에 의해 [[stirling-sequence|스털링 수열]]의 (5)의 $A$는 $\sqrt{2\pi}$이므로, 그 항목의 (7)의 $\theta_n = \ln s_n - \ln A$는 위의 $\theta_n$과 같다. 그 항목의 (7)에 의해 $n! = \sqrt{2\pi}\,\sqrt{n}\,(n/e)^n\exp(\theta_n)$이고 $0 < 1/(12n + 1) < \theta_n < 1/(12n)$이다. [[square-root-exists]]의 (2)에 의해 $\sqrt{2\pi}\sqrt{n} = \sqrt{2\pi n}$이므로 (1)이다.

**(2)의 증명.** $P_n = \sqrt{2\pi n}\,(n/e)^n$으로 두자. [[definition-of-pi|원주율]]의 (4)에 의해 $0 < 2\pi n$이므로 [[square-root-exists]]의 (1)에 의해 $0 < \sqrt{2\pi n}$이고, $(n/e)^n = n^n\exp(-n)$은 [[power-of-a-real-number]]의 (6)의 (i)과 [[exponential-function]]의 (1)에 의해 양수이다. 따라서 $0 < P_n$이다. (1)의 $0 < 1/(12n + 1) < \theta_n < 1/(12n)$에 [[exponential-function]]의 (2)(순증가)를 쓰면
$$
\begin{aligned}
1 = \exp(0) &< \exp\Bigl(\frac{1}{12n + 1}\Bigr) \\
&< \exp(\theta_n) < \exp\Bigl(\frac{1}{12n}\Bigr)
\end{aligned}
$$
이다. 여기서 $\exp(0) = 1$은 [[exponential-function]]의 (1)이다. 각 변에 양수 $P_n$을 곱하고([[order-properties-of-reals]]의 (4)의 (i)) (1)의 $n! = P_n\exp(\theta_n)$을 쓰면 (2)이다.

**(3)의 증명.** (1)에 의해 $n!/P_n = \exp(\theta_n)$이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $1 + x \le \exp(x)$이므로, (2)의 증명의 부등식에서
$$
\begin{aligned}
1 + \frac{1}{12n + 1} &\le \exp\Bigl(\frac{1}{12n + 1}\Bigr) \\
&< \exp(\theta_n)
\end{aligned}
$$
이다. 또 $t = 1/(12n)$은 $t < 1$이므로 같은 (4)에 의해 $\exp(t) \le (1 - t)^{-1}$이고, $(1 - t)^{-1} = 12n/(12n - 1) = 1 + 1/(12n - 1)$이다. 따라서
$$
\begin{aligned}
\exp(\theta_n) &< \exp\Bigl(\frac{1}{12n}\Bigr) \\
&\le 1 + \frac{1}{12n - 1}
\end{aligned}
$$
이다.

**(4)의 증명.** $R_n = n!/P_n$으로 두면 (3)에 의해 $1 < R_n$이고 $R_n - 1 < 1/(12n - 1)$이다. $11n \ge 1$이므로 $n \le 12n - 1$이고, [[order-properties-of-reals]]의 (6)의 (ii)에 의해 $1/(12n - 1) \le 1/n$이다. 따라서 모든 자연수 $n$에서
$$
|R_n - 1| = R_n - 1 < n^{-1}
$$
이다. [[basic-limits]]의 (2)에 의해 $n$번째 항이 $n^{-1}$인 수열은 $0$으로 수렴하므로, [[comparison-with-null-sequence]]의 (3)에 의해 $(R_n)$은 $1$로 수렴한다. 이것이 첫째 극한이다. 모든 $n$에서 $R_n \ne 0$이고 극한 $1$도 $0$이 아니므로, [[limit-of-sum-and-product]]의 (4)에 의해 $n$번째 항이 $R_n^{-1} = P_n/n!$인 수열은 $1^{-1} = 1$로 수렴한다. 이것이 둘째 극한이다.
:::

## 예시와 반례

:::example[$n = 1$에서 (2)의 네 수]
$n = 1$이면 $1! = 1$이고 $\sqrt{2\pi}\,(1/e)^1 = \sqrt{2\pi}/e = 0.92213\ldots$입니다. (2)의 네 수는
$$
\begin{aligned}
&0.92213\ldots \\
&\quad < 0.92213\ldots \cdot \exp(1/13) \\
&\quad = 0.99587\ldots < 1 \\
&\quad < 0.92213\ldots \cdot \exp(1/12) \\
&\quad = 1.00227\ldots
\end{aligned}
$$
입니다. 가장 작은 $n$에서도 위 끝과 $1!$의 차는 $0.003$보다 작습니다. 비 $1/0.92213\ldots = 1.08443\ldots$은 (3)의 범위 $1 + 1/13 = 1.0769\ldots$와 $1 + 1/11 = 1.0909\ldots$ 사이에 있고, $\theta_1 = 1 - \ln\sqrt{2\pi} = 0.08106\ldots$은 $1/13 = 0.0769\ldots$와 $1/12 = 0.0833\ldots$ 사이에 있습니다.
:::

:::counterexample[$\sqrt{2\pi n}$ 대신 $\sqrt{2\pi}$를 쓴 식 $\sqrt{2\pi}\,(n/e)^n$]
$\sqrt{2\pi}\,(n/e)^n$은 $n!$과의 비가 $1$로 가지 않습니다. (1)에 의해
$$
\frac{n!}{\sqrt{2\pi}\,(n/e)^n} = \sqrt{n}\,\exp(\theta_n) > \sqrt{n}
$$
이고, $\sqrt{n}$은 $n$이 커지면 얼마든지 커지므로 이 비는 위로 유계가 아닙니다. $n = 1$에서는 두 식이 같으므로 $n = 1$만 보아서는 이 차이가 드러나지 않습니다. $n = 4$이면 $4! = 24$이고 $\sqrt{2\pi}\,(4/e)^4 = 11.75\ldots$로, 비가 이미 $2$를 넘습니다.
:::

## 역사와 맥락

Grinstead 와 Snell 은 스털링이 이 공식을 1730년의 *Methodus Differentialis*에서 발표했고, 드무아브르가 독자적으로 같은 어림을 얻었으나 상수 $\pi$를 알아내지는 못했다고 적습니다. 드무아브르는 이항분포의 가운데 항을 $2B/\sqrt{n}$으로 어림하고 상수 $B$를 무한급수로 정했는데, 스털링이 그 $B$가 반지름 $1$인 원의 둘레의 제곱근이라는 것을 찾았다고 드무아브르 자신이 적었습니다(Grinstead–Snell, p.88). 이 사이트에서 그 상수를 정하는 단계가 [[stirling-constant|스털링 상수]]입니다.

(2)의 꼴, 곧 위 끝 $\exp\bigl(1/(12n)\bigr)$과 아래 끝 $\exp\bigl(1/(12n + 1)\bigr)$의 어림은 Bshouty 등의 논문이 Robbins(1955)의 것으로 인용하는 꼴입니다. 이 사이트에서는 두 끝이 모두 [[series-of-log-ratio|로그 몫의 급수]]의 (3)에서 나옵니다.

## 확인 질문

:::check[(3)에 따르면 $n \ge 9$에서 $\sqrt{2\pi n}\,(n/e)^n$은 $n!$보다 몇 퍼센트 이내로 작은가?]
(3)에 의해 비 $R_n$은 $1 + 1/(12n - 1)$보다 작고, $n \ge 9$이면 $12n - 1 \ge 107$이므로 $R_n < 1 + 1/107$입니다. 어림한 값과 $n!$의 차를 $n!$로 나누면 $1 - 1/R_n$이고, $1 - 1/R_n < R_n - 1 < 1/107 < 1/100$입니다. 곧 $1\%$ 이내입니다.
:::

:::check[$\theta_n$은 $n$에 대해 순감소하는가?]
그렇습니다. [[stirling-sequence|스털링 수열]]의 (4)의 (i)에 의해 $s_{n+1} < s_n$이고, [[natural-logarithm]]의 (3)에 의해 $\ln s_{n+1} < \ln s_n$이므로 $\theta_{n+1} = \ln s_{n+1} - \ln\sqrt{2\pi} < \theta_n$입니다.
:::
