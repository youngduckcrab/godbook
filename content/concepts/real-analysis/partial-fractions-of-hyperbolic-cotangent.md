---
title: 쌍곡코탄젠트의 부분분수 급수
title_en: Partial Fraction Series of the Hyperbolic Cotangent
aliases: [쌍곡코탄젠트, 쌍곡코탄젠트의 부분분수 전개, 쌍곡사인의 곱 공식, coth, hyperbolic cotangent, partial fraction expansion of coth, product formula for sinh]
kind: theorem
field: real-analysis
msc: ["40A05", "33B10"]
level: undergrad
summary: "쌍곡코탄젠트 coth x = cosh x / sinh x 를 정의하고, t ≠ 0 에서 π coth(πt) = 1/t + Σ 2t/(t² + n²) 임을 푸아송 합 공식의 예에서 얻는다. 이 등식을 항별로 적분하면 (1 + t²/1²)(1 + t²/2²)⋯(1 + t²/n²) 이 sinh(πt)/(πt) 로 수렴한다."
requires: [real-valued-function, hyperbolic-cosine-and-sine, exponential-function, definition-of-pi, natural-logarithm, finite-product-of-reals, sum-of-a-series, absolute-convergence, uniform-convergence, series-of-functions, poisson-summation-examples, laws-of-exponential-function, telescoping-sum, laws-of-logarithm, termwise-differentiation-of-series, derivative-and-monotonicity, derivative-rules, chain-rule, derivative, sequences-and-continuity, pointwise-convergence-examples]
proof: full
sources:
  - ref: mathlib4-fourier-gamma
    loc: "cot_series_rep' (Mathlib/Analysis/SpecialFunctions/Trigonometric/Cotangent.lean:222–226), cot_series_rep (Cotangent.lean:228–235), Complex.tendsto_euler_sin_prod (Mathlib/Analysis/SpecialFunctions/Trigonometric/EulerSineProd.lean:273–276), Real.tendsto_euler_sin_prod (EulerSineProd.lean:297–300)"
    checked: original
    note: "출처의 앞의 두 정리는 정수가 아닌 복소수 x 에서 코탄젠트의 부분분수 전개를 진술하고, 이 항목의 (2)는 그 x 가 순허수인 경우를 쌍곡코탄젠트로 적은 것에 해당한다. 출처는 사인의 곱 공식의 로그 도함수로 부분분수 전개를 얻는다. 이 항목은 거꾸로 부분분수 전개를 푸아송 합 공식의 예에서 얻고 그것을 적분해 곱 (4)를 얻는다. 뒤의 두 정리가 복소수와 실수에서의 사인의 곱 공식이다."
  - ref: laugesen-harmonic-analysis
    loc: "23장 Periodization and Poisson summation, Example 23.6 (pp.138–139)"
    checked: original
    note: "출처는 유리함수인 푸아송 핵의 주기화를 닫힌 식으로 적는다. (2)는 같은 두 함수에 대한 등식에서 나오는 급수이다. 출처의 예는 그 뒤에 1/(x + n)² 의 합을 사인으로 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
실함수와 값으로 정한 함수는 [[real-valued-function]], 쌍곡코사인과 쌍곡사인은 [[hyperbolic-cosine-and-sine]], 지수함수 $\exp$는 [[exponential-function]], 원주율 $\pi$는 [[definition-of-pi]], 자연로그 $\ln$은 [[natural-logarithm]]의 것이다. 급수의 합 $\sum_{n=1}^{\infty}$와 꼬리의 합 $\sum_{n=N+1}^{\infty}$는 [[sum-of-a-series]], 절대수렴은 [[absolute-convergence]], 고른 수렴은 [[uniform-convergence]]과 [[series-of-functions]], 실수의 유한 곱은 [[finite-product-of-reals]]의 것이다.

**쌍곡코탄젠트.** [[hyperbolic-cosine-and-sine]]의 (3)의 (ii)에 의해 $x \ne 0$이면 $\sinh x \ne 0$이다. $0$이 아닌 실수 $x$에서
$$
\coth x = \frac{\cosh x}{\sinh x}
$$
로 정한 실함수 $\coth : \mathbb{R} - \{0\} \to \mathbb{R}$를 **쌍곡코탄젠트**(hyperbolic cotangent)라 한다. $0$에서는 정하지 않는다.

다음이 성립한다. (1)에서 $x$는, (2)와 (4)에서 $t$는 $0$이 아닌 실수이다.

1. (기본 성질) $\coth(-x) = -\coth x$이고 $|\coth x| > 1$이다. $x > 0$이면
   $$
   \coth x = 1 + 2\sum_{n=1}^{\infty} \exp(-2nx)
   $$
   이다.
2. (부분분수 급수) 아래 급수는 절대수렴하고
   $$
   \pi\coth(\pi t) = \frac{1}{t} + \sum_{n=1}^{\infty} \frac{2t}{t^2 + n^2}
   $$
   이다.
3. (꼬리의 어림) $T$가 양의 실수이고 $N$이 자연수이면, $|t| \le T$인 모든 실수 $t$($t = 0$ 포함)에서
   $$
   \sum_{n=N+1}^{\infty} \Bigl|\frac{2t}{t^2 + n^2}\Bigr| \le \frac{2T}{N}
   $$
   이다. 따라서 (2)의 급수는 $[-T, T]$ 위에서 고르게 수렴한다.
4. (로그의 급수와 쌍곡사인의 곱) $\frac{\sinh(\pi t)}{\pi t} > 0$이고
   $$
   \sum_{n=1}^{\infty} \ln\Bigl(1 + \frac{t^2}{n^2}\Bigr) = \ln\frac{\sinh(\pi t)}{\pi t}
   $$
   이다. 따라서 $n$번째 항이 실수의 유한 곱
   $$
   \Bigl(1 + \frac{t^2}{1^2}\Bigr)\Bigl(1 + \frac{t^2}{2^2}\Bigr)\cdots\Bigl(1 + \frac{t^2}{n^2}\Bigr)
   $$
   인 수열은 $\frac{\sinh(\pi t)}{\pi t}$로 수렴한다.
5. (앞에서 구한 합과의 일치) (2)에 $t = 1$을 넣은 식
   $$
   \sum_{n=1}^{\infty} \frac{1}{1 + n^2} = \frac{\pi\coth\pi - 1}{2}
   $$
   의 오른쪽은 [[pointwise-convergence-examples]]의 (4)가 같은 급수의 합으로 얻은 수와 같다.
:::

:::english
Real functions and functions given by values, the hyperbolic cosine and sine, the exponential function $\exp$, the number $\pi$ and the natural logarithm $\ln$ are those of their entries. The sum $\sum_{n=1}^{\infty}$ of a series and the sum $\sum_{n=N+1}^{\infty}$ of a tail, absolute convergence, uniform convergence, and finite products of real numbers are those of their entries.

**The hyperbolic cotangent.** By (3)(ii) of the entry on the hyperbolic cosine and sine, $\sinh x \ne 0$ if $x \ne 0$. The real function $\coth : \mathbb{R} - \{0\} \to \mathbb{R}$ given for nonzero real $x$ by
$$
\coth x = \frac{\cosh x}{\sinh x}
$$
is called the **hyperbolic cotangent**. It is not defined at $0$.

The following hold. In (1), $x$ is a nonzero real number; in (2) and (4), $t$ is a nonzero real number.

1. (Basic properties) $\coth(-x) = -\coth x$ and $|\coth x| > 1$. If $x > 0$, then
   $$
   \coth x = 1 + 2\sum_{n=1}^{\infty} \exp(-2nx).
   $$
2. (Partial fraction series) The series below converges absolutely, and
   $$
   \pi\coth(\pi t) = \frac{1}{t} + \sum_{n=1}^{\infty} \frac{2t}{t^2 + n^2}.
   $$
3. (Estimate of the tail) If $T$ is a positive real number and $N$ is a natural number, then for every real $t$ with $|t| \le T$ (including $t = 0$)
   $$
   \sum_{n=N+1}^{\infty} \Bigl|\frac{2t}{t^2 + n^2}\Bigr| \le \frac{2T}{N}.
   $$
   Hence the series in (2) converges uniformly on $[-T, T]$.
4. (A series of logarithms and the product for the hyperbolic sine) We have $\frac{\sinh(\pi t)}{\pi t} > 0$ and
   $$
   \sum_{n=1}^{\infty} \ln\Bigl(1 + \frac{t^2}{n^2}\Bigr) = \ln\frac{\sinh(\pi t)}{\pi t}.
   $$
   Hence the sequence whose $n$-th term is the finite product of real numbers
   $$
   \Bigl(1 + \frac{t^2}{1^2}\Bigr)\Bigl(1 + \frac{t^2}{2^2}\Bigr)\cdots\Bigl(1 + \frac{t^2}{n^2}\Bigr)
   $$
   converges to $\frac{\sinh(\pi t)}{\pi t}$.
5. (Agreement with a sum found before) In the equation obtained from (2) with $t = 1$,
   $$
   \sum_{n=1}^{\infty} \frac{1}{1 + n^2} = \frac{\pi\coth\pi - 1}{2},
   $$
   the right-hand side is the number that (4) of the entry on examples of pointwise convergence gives as the sum of the same series.
:::

## 직관

유리함수를 $\frac{1}{x - a}$ 꼴의 조각들의 합으로 쪼개는 것을 부분분수 분해라고 합니다. $\frac{2t}{t^2 + n^2}$은 복소수로 쓰면 $\frac{1}{t - in} + \frac{1}{t + in}$이므로, (2)는 $\pi\coth(\pi t)$를 이런 조각 무한 개의 합으로 쪼갠 식입니다. 다항식의 근이 분모에 나타나듯이 여기서는 $in$들이 나타납니다.

(4)는 같은 사실의 곱셈 꼴입니다. 다항식은 근마다 인수를 하나씩 곱한 것으로 적을 수 있습니다. $1 + \frac{t^2}{n^2}$은 $t = in$과 $t = -in$에서 $0$이 되는 인수이고, 그것을 모두 곱하면 $\frac{\sinh(\pi t)}{\pi t}$가 된다는 말입니다. 곱에 로그를 씌우면 합이 되고, 합을 미분하면 (2)가 되므로 두 식은 적분과 미분으로 오갑니다. 이 항목의 증명은 (2)에서 (4)로 갑니다.

(2)가 (4)를 주려면 급수를 항별로 적분할 수 있어야 하고, 그것을 맡는 것이 (3)의 고른 수렴입니다. $t$가 $0$ 가까이에 있을 때도 어림이 나빠지지 않는다는 것이 중요합니다. (2)에서 $0$에서 문제가 되는 항은 $\frac{1}{t}$ 하나이고, 급수 쪽은 $t = 0$에서도 아무 탈이 없습니다.

## 증명

:::idea
(2)는 푸아송 합 공식의 예에서 $x = 0$으로 둔 것이다. (4)는 $\ln\bigl(1 + \frac{t^2}{n^2}\bigr)$의 도함수가 (2)의 급수의 항이라는 것을 써서 두 함수의 도함수가 같음을 보이고, $t$를 $0$으로 보내 상수를 정한다.
:::

:::hint
$\ln\frac{\sinh(\pi t)}{\pi t}$를 $t > 0$에서 미분하면 $\pi\coth(\pi t) - \frac{1}{t}$입니다.
:::

:::proof
**(1).** [[hyperbolic-cosine-and-sine]]의 (1)에 의해 $\cosh(-x) = \cosh x$, $\sinh(-x) = -\sinh x$이므로 첫째가 나오고, 그 항목의 (3)의 (iii)에 의해 $0 < |\sinh x| < \cosh x$이므로 둘째가 나온다. $x > 0$이라 하고 $q = \exp(-2x)$로 두면 $0 < q < 1$이다. 분자와 분모에 $2\exp(-x)$를 곱하면
$$
\coth x = \frac{1 + q}{1 - q} = 1 + \frac{2q}{1 - q}
$$
이고, [[sum-of-a-series]]의 (6)의 (iii)에 의해 $\frac{q}{1 - q} = \sum_{n=1}^{\infty} q^n$이며, [[laws-of-exponential-function]]의 (3)에 의해 $q^n = \exp(-2nx)$이다.

**(2).** $t > 0$이면 [[poisson-summation-examples]]의 (3)에 $x = 0$을 넣는다. $\cosh(-\pi t) = \cosh(\pi t)$, $\cos 0 = 1$이므로
$$
\coth(\pi t) = \frac{1}{\pi t} + \frac{2t}{\pi}\sum_{n=1}^{\infty} \frac{1}{t^2 + n^2}
$$
이고 급수는 절대수렴한다. $\pi$를 곱한다. $t < 0$이면 $-t$에 대한 식의 양변에 $-1$을 곱하고 (1)의 첫째를 쓴다.

**(3).** $\bigl|\frac{2t}{t^2 + n^2}\bigr| \le \frac{2T}{n^2}$이다. $n \ge 2$이면 $\frac{1}{n^2} \le \frac{1}{n - 1} - \frac{1}{n}$이므로 $M > N$에서 [[telescoping-sum]]에 의해 $\sum_{n=N+1}^{M} \frac{1}{n^2} \le \frac{1}{N} - \frac{1}{M} \le \frac{1}{N}$이고, [[sum-of-a-series]]의 (4)의 (ii)와 (iii)에 의해 부등식이 나온다. 오른쪽에 $t$가 없고 $N$이 커지면 $0$으로 가므로 고르게 수렴한다.

**(4).** $\sinh(\pi t)$와 $\pi t$는 부호가 같으므로([[hyperbolic-cosine-and-sine]]의 (3)의 (ii)) 몫은 양수이다. 양변은 $t$를 $-t$로 바꾸어도 같으므로 $t > 0$인 경우만 보이면 된다. 양의 실수 $T$를 하나 정하고 $[0, T]$에서 생각한다.

*왼쪽.* 자연수 $n$에 대하여 $u_n(t) = \ln\bigl(1 + \frac{t^2}{n^2}\bigr)$로 두면 [[natural-logarithm]]의 도함수와 [[chain-rule]]에 의해 $u_n$은 $[0, T]$에서 미분가능하고
$$
u_n'(t) = \frac{2t/n^2}{1 + t^2/n^2} = \frac{2t}{t^2 + n^2}
$$
이며, 이것은 연속이다. (3)에 의해 $(u_n')$의 함수항 급수는 $[0, T]$ 위에서 고르게 수렴하고, 모든 $n$에서 $u_n(0) = 0$이므로 $(u_n(0))$의 급수는 $0$으로 수렴한다. [[termwise-differentiation-of-series]]의 (1)에 의해 $U(t) = \sum_{n=1}^{\infty} u_n(t)$는 $[0, T]$에서 정해지고 연속미분가능하며 $U'(t) = \sum_{n=1}^{\infty} \frac{2t}{t^2 + n^2}$이다. 또 $U(0) = 0$이다.

*오른쪽.* $0 < t \le T$에서 $V(t) = \ln\frac{\sinh(\pi t)}{\pi t}$로 두자. [[laws-of-logarithm]]의 (2)에 의해 $V(t) = \ln(\sinh(\pi t)) - \ln(\pi t)$이고, $\sinh' = \cosh$이므로 [[chain-rule]]과 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]에 의해
$$
\begin{aligned}
V'(t) &= \frac{\pi\cosh(\pi t)}{\sinh(\pi t)} - \frac{1}{t} \\
&= \pi\coth(\pi t) - \frac{1}{t}
\end{aligned}
$$
이다. (2)에 의해 $(0, T]$의 모든 $t$에서 $U'(t) = V'(t)$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (2)에 의해 $(0, T]$에서 $V(t) = U(t) + C$인 실수 $C$가 있다.

*상수.* $t_k = \frac{T}{k}$로 두면 $(t_k)$는 $(0, T]$의 수열이고 $0$으로 수렴한다. $\sinh 0 = 0$이고 $\sinh'(0) = \cosh 0 = 1$이므로 $0$에서의 [[derivative|차분몫]] $\frac{\sinh y}{y}$는 $y$가 $0$으로 갈 때 $1$로 수렴한다. [[sequences-and-continuity]]의 (1)에 의해 $\frac{\sinh(\pi t_k)}{\pi t_k}$는 $1$로 수렴하고, $\ln$이 $1$에서 연속이고 $\ln 1 = 0$이므로 그 항목의 (2)에 의해 $V(t_k)$는 $0$으로 수렴한다. $U$는 $0$에서 연속이므로 $U(t_k)$는 $U(0) = 0$으로 수렴한다. 따라서 $C = 0$이고 $V(T) = U(T)$이다. $T$는 임의의 양의 실수였으므로 첫째 등식이 증명되었다.

*곱.* 진술의 곱을 $p_n$이라 하자. [[finite-product-of-reals]]의 (1)과 [[laws-of-logarithm]]의 (1)을 써서 $n$에 대한 귀납을 하면 $p_n > 0$이고 $\ln p_n = \sum_{k=1}^{n} \ln\bigl(1 + \frac{t^2}{k^2}\bigr)$이다. 곧 $\ln p_n$은 첫째 등식의 급수의 $n$번째 부분합이므로 $\ln\frac{\sinh(\pi t)}{\pi t}$로 수렴한다. $\exp$는 연속이고 $\exp(\ln p_n) = p_n$이므로([[exponential-function]]의 (1), (2)) [[sequences-and-continuity]]의 (2)에 의해 $(p_n)$은 $\frac{\sinh(\pi t)}{\pi t}$로 수렴한다.

**(5).** (2)에 $t = 1$을 넣고 $1$을 옮긴 뒤 $2$로 나누면 식이 나온다. [[pointwise-convergence-examples]]의 (4)는 $A = \exp\pi + \exp(-\pi)$, $D = \exp\pi - \exp(-\pi)$로 두고 합을 $\frac{1}{2}\bigl(\frac{\pi A}{D} - 1\bigr)$로 적는다. $A = 2\cosh\pi$, $D = 2\sinh\pi$이므로 $\frac{A}{D} = \coth\pi$이고 두 수는 같다.
:::

## 예시와 반례

:::example[t = 1 에서 얻는 급수의 합]
(5)의 값은 약 $1.0767$입니다. 처음 세 항의 합은 $\frac{1}{2} + \frac{1}{5} + \frac{1}{10} = 0.8$이고, 나머지 항이 천천히 $0.2767$을 채웁니다. 푸리에 급수 강의에서는 이 합을 지수함수를 주기적으로 늘인 함수의 푸리에 급수로 구했습니다.
:::

:::example[t = 1 에서 얻는 곱의 극한]
(4)에 의해 $2 \cdot \frac{5}{4} \cdot \frac{10}{9}\cdots\bigl(1 + \frac{1}{n^2}\bigr)$은 $n$이 커지면 $\frac{\sinh\pi}{\pi}$로 수렴하고 이 값은 약 $3.6761$입니다. 세 항의 곱은 $\frac{25}{9} \approx 2.78$이고 천천히 커집니다.
:::

:::counterexample[t 가 클수록 필요한 항이 늘어나는 것]
$\mathbb{R}$ 전체에서는 (2)의 급수가 고르게 수렴하지 않습니다. 자연수 $N$에 대하여 $t = 2N$으로 두면 $N < n \le 2N$인 $N$개의 항이 각각 $\frac{4N}{4N^2 + n^2} \ge \frac{4N}{8N^2} = \frac{1}{2N}$이므로 꼬리는 $\frac{1}{2}$ 이상입니다. (3)에서 $T$를 정해 두는 까닭입니다.
:::

## 확인 질문

:::check[t 가 0 에 가까울 때 coth(πt) 는 어떻게 되는가?]
(3)에 $N = 1$을 쓰고 $n = 1$인 항을 더하면, $|t| \le 1$에서 (2)의 급수의 절댓값은 $\frac{2|t|}{t^2 + 1} + 2|t| \le 4|t|$ 이하입니다. 그래서 $\pi\coth(\pi t)$와 $\frac{1}{t}$의 차는 $4|t|$ 이하입니다. $\frac{1}{t}$만큼 커지고, 그것을 빼면 $0$으로 갑니다.
:::

:::check[(1)의 급수와 (2)의 급수는 각각 어떤 때 계산에 유리한가?]
(1)은 $x$가 크면 빠르게 수렴합니다. $x = \pi$이면 첫 항이 $2\exp(-2\pi) \approx 0.0037$입니다. (2)는 항이 $\frac{1}{n^2}$만큼만 줄어들어 느립니다. (2)의 쓸모는 값의 계산보다 $t$에 대한 유리함수의 합이라는 모양에 있습니다.
:::
