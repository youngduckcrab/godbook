---
title: 짝수에서의 제타 함수의 값
title_en: Values of the Zeta Function at Even Integers
aliases: [ζ(2k) 의 값, 제타 함수의 특수값, 오일러의 제타 값 공식, zeta values at even positive integers, Euler's formula for zeta(2k)]
kind: theorem
field: number-theory
msc: ["11M06", "40A25"]
level: undergrad
summary: "자연수 k 마다 ζ(2k) 는 π 의 2k 제곱에 양의 유리수를 곱한 수이다. 그 유리수를 정하는 재귀식을 x coth x 의 멱급수와 등식 (x coth x) sinh x = x cosh x 의 계수를 비교해 얻고, ζ(2), ζ(4), ζ(6), ζ(8), ζ(10) 을 구한다."
requires: [riemann-zeta-function, definition-of-pi, factorial-from-zero, rational-and-irrational-numbers, series-indexed-from-zero, sum-of-a-series, real-power, power-series-of-x-coth-x, partial-fractions-of-hyperbolic-cotangent, hyperbolic-cosine-and-sine, power-series, exponential-power-series, algebra-of-power-series, uniqueness-of-power-series-coefficients, strong-induction, pointwise-convergence-examples, parseval-examples]
proof: full
sources:
  - ref: loeffler-stoll-formalizing-zeta
    loc: "4절 Special values of L-functions (p.51)"
    checked: original
    note: "출처는 주기적으로 연장한 베르누이 다항식의 푸리에 계수를 구하고 푸리에 급수의 값으로 ζ(2k) 를 얻으며, ζ(2) = π²/6 이 특별한 경우라고 적는다. 이 항목의 증명은 다른 길로, x coth x 의 멱급수의 계수를 비교한다."
  - ref: mathlib4-fourier-gamma
    loc: "riemannZeta_two_mul_nat (Mathlib/NumberTheory/LSeries/HurwitzZetaValues.lean:208–210), riemannZeta_two (HurwitzZetaValues.lean:228), riemannZeta_four (HurwitzZetaValues.lean:234), hasSum_zeta_nat (Mathlib/NumberTheory/ZetaValues.lean:429–432), hasSum_zeta_two (ZetaValues.lean:450), hasSum_zeta_four (ZetaValues.lean:455)"
    checked: original
    note: "출처는 ζ(2k) = (−1)^{k+1} 2^{2k−1} π^{2k} B_{2k}/(2k)! 을 베르누이 수 B_{2k} 로 진술한다. 이 항목은 베르누이 수를 정의하지 않고 b_k 로 진술하며, 두 식을 견주면 b_k = 2^{2k} B_{2k}/(2k)! 이다. ζ(2) 와 ζ(4) 의 값은 따로 진술되어 있다."
  - ref: perez-marco-riemann-hypothesis
    loc: "1절 Euler transalgebraic world (pp.2–3); 2.2절 Value at negative integers (p.10); 2.3절 First proof of the functional equation 의 끝 (p.11)"
    checked: original
    note: "출처는 1절에서 사인의 무한 곱과 멱급수의 계수를 비교해 ζ(2) 와 ζ(4) 를 얻는 오일러의 논법을 적고, 같은 방법으로 모든 양의 정수 k 의 ζ(2k) 를 얻는다고 적는다. p.11 에서는 함수 방정식에서 ζ(2n) 의 식을 얻고 그것이 π^{2n} 의 유리수배라고 적는다. 역사 문장의 근거는 1절의 첫 문단(p.2)이다. 반례 '다음 값도 분자가 1 이라는 짐작'에 나오는 691 은 출처 2.2절이 베르누이 수 B₁₂ = −691/2730 의 분자로 드는 수와 같다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
리만 제타 함수 $\zeta$와 실수 $u > 1$에 대한 $\zeta(u)$는 [[riemann-zeta-function]], 원주율 $\pi$는 [[definition-of-pi]], 계승($0! = 1$)은 [[factorial-from-zero]], 유리수는 [[rational-and-irrational-numbers]], $0$부터의 유한 합 $\sum_{j=0}^{k}$는 [[series-indexed-from-zero]], 급수의 합은 [[sum-of-a-series]]의 것이다. $\zeta(2k)$는 실수인 복소수이고([[riemann-zeta-function]]의 (2)), 아래에서 실수로 쓴다.

$b_0 = 1$로, 자연수 $k$에 대하여
$$
b_k = (-1)^{k+1}\,\frac{2\zeta(2k)}{\pi^{2k}}
$$
로 둔다. $b_k$는 이 항목에서 정한 이름이다.

1. (급수) 모든 자연수 $k$에서 $\zeta(2k) = \sum_{n=1}^{\infty} \frac{1}{n^{2k}}$이고 $\zeta(2k) \ge 1$이다.
2. (재귀식) $0$ 이상인 모든 정수 $k$에서
   $$
   \sum_{j=0}^{k} \frac{b_j}{\bigl(2(k - j) + 1\bigr)!} = \frac{1}{(2k)!}
   $$
   이다. $k \ge 1$이면 이것은
   $$
   \begin{aligned}
   b_k &= \frac{1}{(2k)!} \\
   &\quad - \sum_{j=0}^{k-1} \frac{b_j}{\bigl(2(k - j) + 1\bigr)!}
   \end{aligned}
   $$
   와 같은 말이다. 따라서 (2)의 등식들은 $b_1, b_2, \dots$을 차례로 하나씩 정한다.
3. (유리수) $0$ 이상인 모든 정수 $k$에서 $b_k$는 유리수이다. 모든 자연수 $k$에서
   $$
   \zeta(2k) = \frac{(-1)^{k+1}\,b_k}{2}\,\pi^{2k}
   $$
   이고 $\frac{(-1)^{k+1}\,b_k}{2}$는 양의 유리수이다.
4. (처음 다섯 값) $b_1 = \frac{1}{3}$, $b_2 = -\frac{1}{45}$, $b_3 = \frac{2}{945}$, $b_4 = -\frac{1}{4725}$, $b_5 = \frac{2}{93555}$이고
   $$
   \begin{gathered}
   \zeta(2) = \frac{\pi^2}{6}, \qquad \zeta(4) = \frac{\pi^4}{90}, \\
   \zeta(6) = \frac{\pi^6}{945}, \qquad \zeta(8) = \frac{\pi^8}{9450}, \\
   \zeta(10) = \frac{\pi^{10}}{93555}
   \end{gathered}
   $$
   이다.
5. (앞에서 구한 합과의 일치) (4)의 $\zeta(2)$는 [[pointwise-convergence-examples]]의 (3)과 [[parseval-examples|파스발 정리(푸리에 급수)의 예]]의 (2)가 $\frac{1}{n^2}$의 급수의 합으로 얻은 수와, $\zeta(4)$는 뒤의 항목의 (4)가 $\frac{1}{n^4}$의 급수의 합으로 얻은 수와 같다.
:::

:::english
The Riemann zeta function $\zeta$ and the notation $\zeta(u)$ for real $u > 1$, the number $\pi$, factorials ($0! = 1$), rational numbers, finite sums $\sum_{j=0}^{k}$ from $0$ and sums of series are those of their entries. The value $\zeta(2k)$ is a complex number that is real (by (2) of the entry on the Riemann zeta function), and below it is written as a real number.

Put $b_0 = 1$ and, for a natural number $k$,
$$
b_k = (-1)^{k+1}\,\frac{2\zeta(2k)}{\pi^{2k}}.
$$
The name $b_k$ is introduced in this entry.

1. (Series) For every natural number $k$, $\zeta(2k) = \sum_{n=1}^{\infty} \frac{1}{n^{2k}}$ and $\zeta(2k) \ge 1$.
2. (Recursion) For every integer $k \ge 0$,
   $$
   \sum_{j=0}^{k} \frac{b_j}{\bigl(2(k - j) + 1\bigr)!} = \frac{1}{(2k)!}.
   $$
   For $k \ge 1$ this says the same as
   $$
   \begin{aligned}
   b_k &= \frac{1}{(2k)!} \\
   &\quad - \sum_{j=0}^{k-1} \frac{b_j}{\bigl(2(k - j) + 1\bigr)!}.
   \end{aligned}
   $$
   Hence the equations in (2) determine $b_1, b_2, \dots$ one after another.
3. (Rationality) $b_k$ is a rational number for every integer $k \ge 0$. For every natural number $k$,
   $$
   \zeta(2k) = \frac{(-1)^{k+1}\,b_k}{2}\,\pi^{2k},
   $$
   and $\frac{(-1)^{k+1}\,b_k}{2}$ is a positive rational number.
4. (The first five values) $b_1 = \frac{1}{3}$, $b_2 = -\frac{1}{45}$, $b_3 = \frac{2}{945}$, $b_4 = -\frac{1}{4725}$, $b_5 = \frac{2}{93555}$, and
   $$
   \begin{gathered}
   \zeta(2) = \frac{\pi^2}{6}, \qquad \zeta(4) = \frac{\pi^4}{90}, \\
   \zeta(6) = \frac{\pi^6}{945}, \qquad \zeta(8) = \frac{\pi^8}{9450}, \\
   \zeta(10) = \frac{\pi^{10}}{93555}.
   \end{gathered}
   $$
5. (Agreement with sums found before) The value $\zeta(2)$ in (4) is the number that (3) of the entry on examples of pointwise convergence and (2) of the entry on examples of Parseval's theorem give as the sum of the series of $\frac{1}{n^2}$, and $\zeta(4)$ is the number that (4) of the latter entry gives as the sum of the series of $\frac{1}{n^4}$.
:::

## 직관

[[power-series-of-x-coth-x]]는 $x\coth x$의 멱급수 계수가 $\zeta(2), \zeta(4), \dots$으로 적힌다는 것을 보여 줍니다. 그런데 $x\coth x$는 $x\cosh x$를 $\sinh x$로 나눈 것이고, 두 함수의 멱급수는 계수가 계승의 역수인 아는 급수입니다. 한 함수의 계수를 두 방법으로 계산하면 제타 값과 유리수를 잇는 등식이 나옵니다.

나눗셈 대신 곱셈으로 적으면 계산이 쉬워집니다. $(x\coth x) \cdot \sinh x = x\cosh x$의 양변에서 $x^{2k+1}$의 계수를 견주면 (2)입니다. $b_k$에는 $\frac{1}{1!} = 1$이 곱해져 있으므로 앞의 $b_0, \dots, b_{k-1}$을 알면 $b_k$가 바로 나옵니다. 유리수에서 시작해 유리수의 덧셈, 뺄셈, 곱셈만 되풀이하므로 $b_k$는 모두 유리수입니다. $\pi^{2k}$은 $\coth$의 멱급수를 $\pi t$가 아니라 $x$로 적을 때 붙은 눈금입니다.

많은 책은 이 유리수를 베르누이 수라는 이름의 수열로 적습니다. $b_k$는 베르누이 수에 $k$로 정해지는 유리수를 곱한 것이고, 이 항목은 재귀식만으로 충분하므로 그 이름을 쓰지 않습니다. 이 방법은 짝수에서만 값을 줍니다. $x\coth x$의 멱급수에 홀수 제곱의 항이 없기 때문입니다.

## 증명

:::idea
$x\coth x$와 $\sinh x$의 멱급수를 코시 곱으로 곱하고, $x\cosh x$의 멱급수와 계수를 비교한다. 유리수라는 것은 재귀식과 강한 귀납으로 얻는다.
:::

:::hint
짝수 제곱만 있는 급수에 계수가 $0$인 홀수 제곱의 항을 끼워 넣어 보통의 멱급수로 바꾼 뒤에 곱합니다.
:::

:::proof
**(1).** [[riemann-zeta-function]]의 (2)에 의해 $\zeta(2k)$는 $n^{-2k}$의 급수의 합이고, [[real-power]]의 (2)에 의해 $n^{-2k} = \frac{1}{n^{2k}}$이다. $\zeta(2k) \ge 1$은 [[riemann-zeta-function]]의 (3)이다.

**(2).** $0$부터 번호가 붙은 세 수열을 정한다. $0$ 이상인 정수 $n$에서

- $c_n$은 $n = 2k$이면 $b_k$, $n$이 홀수이면 $0$이고,
- $d_n$은 $n$이 홀수이면 $\frac{1}{n!}$, 짝수이면 $0$이고,
- $e_n$은 $n$이 짝수이면 $\frac{1}{n!}$, 홀수이면 $0$이다.

이 수열들을 계수로 하고 중심이 $0$인 [[power-series|멱급수]]를 각각 $c$, $d$, $e$의 멱급수라 하자.

*$c$의 멱급수.* $|x| < \pi$라 하고 $h$를 [[power-series-of-x-coth-x]]의 함수라 하자. (1)에 의해 그 항목의 $s_{2k}$는 $\zeta(2k)$이므로, 그 항목의 (3)은 $b_k x^{2k}$($k \ge 1$)의 급수가 절대수렴하고 $h(x) = 1 + \sum_{k=1}^{\infty} b_k x^{2k}$이라는 말이다. $\sum_{n=0}^{N} |c_n x^n|$은 $2k \le N$인 $|b_k x^{2k}|$만 더한 것이므로 $1 + \sum_{k=1}^{\infty} |b_k x^{2k}|$ 이하이다. 따라서 [[series-indexed-from-zero]]의 (10)의 (ii)에 의해 $c$의 멱급수는 $x$에서 절대수렴한다. 그 합은 짝수 번째 부분합 $\sum_{n=0}^{2K} c_n x^n = 1 + \sum_{k=1}^{K} b_k x^{2k}$의 극한이므로 $h(x)$이다.

*$d$와 $e$의 멱급수.* [[exponential-power-series]]의 (1)을 $x$와 $-x$에 쓰면 모든 실수 $x$에서 $\exp(x) = \sum_{n=0}^{\infty} \frac{x^n}{n!}$, $\exp(-x) = \sum_{n=0}^{\infty} \frac{(-1)^n x^n}{n!}$이다. $d_n = \frac{1 - (-1)^n}{2\,n!}$, $e_n = \frac{1 + (-1)^n}{2\,n!}$이므로 [[hyperbolic-cosine-and-sine]]의 정의와 [[series-indexed-from-zero]]의 (9)에 의해
$$
\begin{gathered}
\sinh x = \sum_{n=0}^{\infty} d_n x^n, \\
\cosh x = \sum_{n=0}^{\infty} e_n x^n
\end{gathered}
$$
이다. $|d_n x^n| \le \frac{|x|^n}{n!}$이므로 앞의 급수는 절대수렴한다.

*비교.* 모든 실수 $x$에서 $h(x)\sinh x = x\cosh x$이다. $x \ne 0$이면 [[partial-fractions-of-hyperbolic-cotangent|쌍곡코탄젠트]]의 정의이고, $x = 0$이면 양변이 $0$이다. $|x| < \pi$에서 [[algebra-of-power-series]]의 (2)에 의해 왼쪽은 계수가 $\sum_{i=0}^{n} c_i d_{n-i}$인 멱급수의 합이다. 그 항목의 (4)에 의해 오른쪽은 $0$번째 계수가 $0$이고 $n \ge 1$에서 $n$번째 계수가 $e_{n-1}$인 멱급수의 합이다. [[uniqueness-of-power-series-coefficients]]의 (4)를 $\delta = \pi$로 쓰면 두 멱급수의 계수가 모두 같다. $n = 2k + 1$에서 $c_i$는 $i = 2j$, $0 \le j \le k$일 때만 $0$이 아닐 수 있고, 이때 $n - i = 2(k - j) + 1$은 홀수이므로
$$
\begin{aligned}
\sum_{j=0}^{k} \frac{b_j}{\bigl(2(k - j) + 1\bigr)!} &= e_{2k} \\
&= \frac{1}{(2k)!}
\end{aligned}
$$
이다. $j = k$인 항은 $\frac{b_k}{1!} = b_k$이므로 $k \ge 1$일 때 이것을 옮기면 둘째 꼴이다. 둘째 꼴의 오른쪽에는 $b_0, \dots, b_{k-1}$만 있으므로 앞의 것들이 $b_k$를 정한다.

**(3).** $\frac{p}{q}$, $\frac{u}{v}$가 분모가 $0$이 아닌 정수의 몫이면 $\frac{p}{q} + \frac{u}{v} = \frac{pv + uq}{qv}$, $\frac{p}{q} \cdot \frac{u}{v} = \frac{pu}{qv}$이므로 유리수의 합과 곱은 유리수이고, $-1$을 곱하면 되므로 차도 그렇다. [[strong-induction|강한 귀납법]]으로 $b_k$가 유리수임을 보인다. $b_0 = 1$은 유리수이다. $k \ge 1$이고 $b_0, \dots, b_{k-1}$이 유리수이면, 계승은 자연수이므로 (2)의 둘째 꼴의 오른쪽은 유한 개의 유리수의 합과 차라서 유리수이다.

$b_k$의 정의에 $(-1)^{k+1}\frac{\pi^{2k}}{2}$을 곱하면 $\zeta(2k)$의 식이다. $\zeta(2k) \ge 1$이고 $\pi^{2k} > 0$이므로 $\frac{(-1)^{k+1}b_k}{2} = \frac{\zeta(2k)}{\pi^{2k}}$은 양수이다.

**(4).** (2)의 둘째 꼴로 차례로 계산한다.
$$
\begin{aligned}
b_1 &= \frac{1}{2!} - \frac{1}{3!} = \frac{1}{3}, \\
b_2 &= \frac{1}{4!} - \frac{1}{5!} - \frac{1}{3}\cdot\frac{1}{3!} \\
&= \frac{1}{30} - \frac{1}{18} = -\frac{1}{45}, \\
b_3 &= \frac{1}{6!} - \frac{1}{7!} - \frac{1}{3}\cdot\frac{1}{5!} + \frac{1}{45}\cdot\frac{1}{3!} \\
&= \frac{9 - 21 + 28}{7560} = \frac{2}{945}
\end{aligned}
$$
이고
$$
\begin{aligned}
b_4 &= \frac{1}{8!} - \frac{1}{9!} - \frac{1}{3}\cdot\frac{1}{7!} \\
&\quad + \frac{1}{45}\cdot\frac{1}{5!} - \frac{2}{945}\cdot\frac{1}{3!} \\
&= \frac{5 - 15 + 42 - 80}{226800} \\
&= -\frac{1}{4725}
\end{aligned}
$$
이다. 마지막으로 $59875200 = 15 \cdot 3991680$이고
$$
\begin{aligned}
b_5 &= \frac{1}{10!} - \frac{1}{11!} - \frac{1}{3}\cdot\frac{1}{9!} \\
&\quad + \frac{1}{45}\cdot\frac{1}{7!} - \frac{2}{945}\cdot\frac{1}{5!} \\
&\quad + \frac{1}{4725}\cdot\frac{1}{3!} \\
&= \frac{15 - 55 + 264 - 1056 + 2112}{59875200} \\
&= \frac{1280}{59875200} = \frac{2}{93555}
\end{aligned}
$$
이다. (3)의 식에 넣으면 제타 값들이 나온다.

**(5).** (1)에 의해 $\zeta(2)$와 $\zeta(4)$는 각각 $\frac{1}{n^2}$과 $\frac{1}{n^4}$의 급수의 합이고, 두 항목이 얻은 수는 $\frac{\pi^2}{6}$과 $\frac{\pi^4}{90}$이다.
:::

## 예시와 반례

:::example[ζ(10) 의 크기]
$\frac{\pi^{10}}{93555}$은 약 $1.000994575$입니다. 급수로 보면 $1 + \frac{1}{2^{10}} + \frac{1}{3^{10}} + \cdots$이고 $\frac{1}{1024} \approx 0.000977$, $\frac{1}{59049} \approx 0.000017$이므로 처음 세 항만으로도 $1.000993\cdots$이 됩니다.
:::

:::counterexample[다음 값도 분자가 1 이라는 짐작]
(4)의 다섯 값은 모두 $\pi^{2k}$을 자연수로 나눈 꼴이지만, 다음 값은 그렇지 않습니다. (2)로 한 번 더 계산하면 $b_6 = -\frac{1382}{638512875}$이고 $\zeta(12) = \frac{691}{638512875}\,\pi^{12}$입니다. $638512875$는 $691$로 나누어떨어지지 않으므로 분자가 $1$인 분수로 쓸 수 없습니다.
:::

## 역사와 맥락

Pérez-Marco에 따르면 자연수의 제곱의 역수를 모두 더한 값을 묻는 문제는 멩골리가 처음 냈고 야코프 베르누이가 연구했으며, 오일러가 1735년에 그 합을 구했습니다. 이 문제는 바젤 문제라고 불립니다. 오일러는 사인을 무한히 많은 인수의 곱으로 적은 식에서 출발했습니다.

## 확인 질문

:::check[(2)를 k = 0 에 쓰면 무엇이 나오는가?]
$\frac{b_0}{1!} = \frac{1}{0!}$, 곧 $b_0 = 1$입니다. $b_0$을 $1$로 둔 것이 $x\coth x$의 $0$에서의 값 $1$과 맞는다는 확인입니다. $b_0$의 정의에는 제타 함수가 쓰이지 않습니다.
:::

:::check[b_k 의 절댓값은 k 가 커지면 어떻게 되는가?]
[[riemann-zeta-function]]의 (3)에 의해 $1 \le \zeta(2k) \le \frac{2k}{2k - 1} \le 2$이므로 $\frac{2}{\pi^{2k}} \le |b_k| \le \frac{4}{\pi^{2k}}$입니다. $\pi^2$은 약 $9.87$이므로 $k$가 하나 커질 때마다 대략 $10$분의 $1$로 줄어듭니다. (4)의 값 $0.333, 0.0222, 0.00212, 0.000212, \dots$에서 볼 수 있습니다.
:::
