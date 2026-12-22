---
title: 세타 함수
title_en: The Theta Function
aliases: [야코비 세타 함수, "theta function", "Jacobi theta function"]
kind: definition
field: number-theory
msc: ["11F27", "40A30"]
level: undergrad
summary: "양의 실수 t 에서 정수의 제곱 n² 마다 exp(−πn²t) 를 놓고 모든 정수에 걸쳐 더한 값 𝖳(t) = 1 + 2Σexp(−πn²t) 를 세타 함수라 한다. 급수는 빠르게 수렴하고, 유한 합에서 멈춘 오차를 등비급수로 누를 수 있다. 0 에서 떨어진 구간마다 고르게 수렴하므로 𝖳 는 연속이고 순감소이다."
requires: [natural-logarithm, exponential-function, definition-of-pi, real-valued-function, sum-of-a-series, series-of-functions, continuous-function, derivative-and-monotonicity, periodization, complex-field, laws-of-exponential-function, complex-series, weierstrass-m-test, composition-of-continuous-functions, uniform-limit-of-continuous-maps, terms-of-convergent-series-tend-to-zero]
proof: full
sources:
  - ref: gelbart-miller-riemann-zeta
    loc: "2.1절 Mellin Transforms of Theta Functions, pp.6–7; 3.1절 Hecke (1936), pp.14–15"
    checked: original
    note: "출처의 세타 함수는 Im τ > 0 인 복소수 τ 에서 θ(τ) = (1/2)Σ exp(πin²τ) = 1/2 + Σ_{n ≥ 1} exp(πin²τ) 이다. 앞의 합은 모든 정수에 걸친다. 이 항목의 𝖳(t) 는 2θ(it) 이고 양의 실수 t 에서만 정한다. (2)의 m = 0 인 경우는 (2.11)의 θ(it) − 1/2 ≤ Σexp(−πnt) = exp(−πt)/(1 − exp(−πt)) 와 같은 어림이다. 출처는 그것을 t ≥ 1 에서 적는다. pp.14–15 에서는 같은 θ 가 위 반평면에서 정칙이고 무게 1/2 인 모듈러 형식이라고 한다."
  - ref: laugesen-harmonic-analysis
    loc: "23장 Periodization and Poisson summation, Example 23.7 (Periodizing the Gauss kernel), p.140"
    checked: original
    note: "출처는 모든 정수에 걸친 exp(−n²πs) 의 합을 theta function 이라 하고 ϑ(s) 로 쓴다. 이 항목의 𝖳 와 같은 함수이다. 기호 ϑ 는 이 사이트에서 체비쇼프 함수가 쓰므로 𝖳 로 바꾸었다."
  - ref: loeffler-stoll-formalizing-zeta
    loc: "3.2절 Jacobi's theta function (p.49)"
    checked: original
    note: "출처는 위 반평면의 τ 에서 θ(τ) = Σexp(πin²τ) 를 정한다. 이 항목의 𝖳(t) 는 그 τ = it 에서의 값이다."
  - ref: mathlib4-fourier-gamma
    loc: "jacobiTheta (Mathlib/NumberTheory/ModularForms/JacobiTheta/OneVariable.lean:29), hasSum_nat_jacobiTheta 와 jacobiTheta_eq_tsum_nat (OneVariable.lean:71–87), continuousAt_jacobiTheta (OneVariable.lean:126–127)"
    checked: original
    note: "출처의 jacobiTheta 는 복소변수 τ 의 함수이고, jacobiTheta_eq_tsum_nat 가 1 + 2Σ 꼴로 바꾸는 등식이다. (1)의 마지막 등식이 그 τ = it 인 경우이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathbb{R}_{>0}$은 [[natural-logarithm|자연로그]], 지수함수 $\exp$는 [[exponential-function|지수함수]], 원주율 $\pi$는 [[definition-of-pi|원주율]], 실함수는 [[real-valued-function|실함수와 그 연산]]의 것이다. 급수의 합 $\sum_{n=1}^{\infty}$는 [[sum-of-a-series|급수의 합의 기호]], 함수항 급수의 고른 수렴은 [[series-of-functions|함수항 급수]], 연속은 [[continuous-function|연속함수]], 순감소는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이다. 양쪽으로 절대수렴한다는 것과 양쪽 합의 극한 $\lim_{N \to \infty} \sum_{n=-N}^{N}$은 [[periodization|함수의 주기화]]의 것이고, 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]]의 것이다.

**세타 함수.** 양의 실수 $t$에 대하여 $n$번째 항이 $\exp(-\pi n^2 t)$인 급수는 수렴한다(아래 (1)).
$$
\mathsf{T}(t) = 1 + 2\sum_{n=1}^{\infty} \exp(-\pi n^2 t)
$$
로 정한 실함수 $\mathsf{T} : \mathbb{R}_{>0} \to \mathbb{R}$를 **세타 함수**(theta function)라 한다. $t \le 0$에서는 정하지 않는다.

다음이 성립한다. (1)과 (2)에서 $t$는 양의 실수이다.

1. (수렴과 양쪽 합) $\mathsf{T}$의 정의에 쓴 급수는 수렴하고 $\mathsf{T}(t) > 1$이다. $n$에서의 값이 $\exp(-\pi n^2 t)$인 정수로 번호가 붙은 복소수열은 양쪽으로 절대수렴하고
   $$
   \mathsf{T}(t) = \lim_{N \to \infty} \sum_{n=-N}^{N} \exp(-\pi n^2 t)
   $$
   이다.
2. (유한 합의 오차) $m$이 $0$ 이상인 정수이면
   $$
   \begin{aligned}
   0 &< \mathsf{T}(t) - 1 \\
   &\qquad - 2\sum_{n=1}^{m} \exp(-\pi n^2 t) \\
   &< \frac{2\exp(-\pi (m+1)^2 t)}{1 - \exp(-\pi (m+1) t)}
   \end{aligned}
   $$
   이다.
3. (고른 수렴) $c$가 양의 실수이면, $t$에서의 값이 $\exp(-\pi n^2 t)$인 함수를 $n$번째 항으로 하는 열의 함수항 급수는 $\{t \in \mathbb{R} : c \le t\}$ 위에서 고르게 수렴하고, 그 합 함수의 $t$에서의 값은 $\frac{\mathsf{T}(t) - 1}{2}$이다.
4. (연속과 순감소) $\mathsf{T}$는 연속함수이고 순감소이다.

기호 $\mathsf{T}$는 이 함수의 이름이다. 소수의 로그를 더하는 체비쇼프 함수 $\vartheta$와는 다른 함수이다.
:::

:::english
$\mathbb{R}_{>0}$ is that of the entry on the natural logarithm, $\exp$ that of the entry on the exponential function, $\pi$ that of the entry on pi, and real-valued functions are those of the entry on real-valued functions. The sum $\sum_{n=1}^{\infty}$ of a series is that of the entry on the notation for the sum of a series, uniform convergence of a series of functions that of the entry on series of functions, continuity that of the entry on continuous functions, and strictly decreasing that of the entry on derivatives and monotonicity. Absolute convergence on both sides and the limit $\lim_{N \to \infty} \sum_{n=-N}^{N}$ of two-sided sums are those of the entry on periodization, and the convention for writing real numbers in the place of complex numbers is that of the entry on the field of complex numbers.

**Theta function.** For a positive real number $t$ the series with $n$-th term $\exp(-\pi n^2 t)$ converges (see (1) below). The real-valued function $\mathsf{T} : \mathbb{R}_{>0} \to \mathbb{R}$ defined by
$$
\mathsf{T}(t) = 1 + 2\sum_{n=1}^{\infty} \exp(-\pi n^2 t)
$$
is called the **theta function**. It is not defined for $t \le 0$.

The following hold. In (1) and (2), $t$ is a positive real number.

1. (Convergence and the two-sided sum) The series in the definition of $\mathsf{T}$ converges and $\mathsf{T}(t) > 1$. The sequence of complex numbers indexed by the integers whose value at $n$ is $\exp(-\pi n^2 t)$ converges absolutely on both sides, and
   $$
   \mathsf{T}(t) = \lim_{N \to \infty} \sum_{n=-N}^{N} \exp(-\pi n^2 t) .
   $$
2. (Error of a finite sum) If $m$ is an integer with $m \ge 0$, then
   $$
   \begin{aligned}
   0 &< \mathsf{T}(t) - 1 \\
   &\qquad - 2\sum_{n=1}^{m} \exp(-\pi n^2 t) \\
   &< \frac{2\exp(-\pi (m+1)^2 t)}{1 - \exp(-\pi (m+1) t)} .
   \end{aligned}
   $$
3. (Uniform convergence) If $c$ is a positive real number, the series of functions whose $n$-th term is the function with value $\exp(-\pi n^2 t)$ at $t$ converges uniformly on $\{t \in \mathbb{R} : c \le t\}$, and its sum function has the value $\frac{\mathsf{T}(t) - 1}{2}$ at $t$.
4. (Continuity and strict decrease) $\mathsf{T}$ is continuous and strictly decreasing.

The symbol $\mathsf{T}$ is the name of this function. It is a different function from the Chebyshev function $\vartheta$, which adds the logarithms of primes.
:::

## 직관

$t$를 정하면 $\exp(-\pi t x^2)$은 $0$에서 가장 높은 종 모양의 함수입니다. 세타 함수는 이 종의 높이를 정수 $x = \dots, -2, -1, 0, 1, 2, \dots$에서 재어 모두 더한 수입니다. $n$과 $-n$에서 높이가 같으므로 가운데의 $1$과, 양의 정수에서 더한 것의 두 배로 나뉩니다.

$t$가 크면 종이 좁아서 $n = 0$ 말고는 거의 보태는 것이 없습니다. $t = 1$만 되어도 $n = 2$인 항은 이미 십만 분의 일보다 작습니다. $t$가 $0$에 가까우면 종이 넓게 퍼져 많은 정수가 $1$에 가까운 값을 보태므로 합이 커집니다. 그래서 $\mathsf{T}$는 $t$가 커질수록 줄어듭니다.

지수에 $n$이 아니라 $n^2$이 있지만, 수렴을 보일 때는 $n^2 \ge n$만 있으면 됩니다. 등비급수가 이미 수렴하기 때문입니다. $t$가 $0$에서 떨어져 있으면 공비도 $1$에서 떨어져 있으므로, 같은 비교가 고른 수렴까지 줍니다.

## 증명

:::idea
$n > m$이면 $n^2 \ge (m + 1)n$이므로 $\exp(-\pi n^2 t)$를 공비가 $\exp(-\pi(m + 1)t)$인 등비급수의 항으로 누른다. $m = 0$으로 두면 수렴이, 일반의 $m$에서는 오차의 어림이 나온다.
:::

:::hint
$n \ge 1$일 때 $\exp(-\pi n^2 t)$와 $\exp(-\pi n t)$ 가운데 어느 것이 큽니까?
:::

:::hint
$t \ge c$이면 $\exp(-\pi n t) \le \exp(-\pi n c)$입니다. 오른쪽에는 $t$가 없습니다.
:::

:::proof
$r$이 양의 실수이면 $-r < 0$이므로 [[exponential-function|지수함수]]의 (1)과 (2)에 의해 $0 < \exp(-r) < 1$이고, [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (3)에 의해 자연수 $n$에서 $\exp(-nr) = \exp(-r)^n$이다. "합 (4)"처럼 쓴 것은 [[sum-of-a-series|급수의 합의 기호]]의 번호이다.

**(1)의 수렴과 (2).** $m$을 $0$ 이상인 정수라 하고 $q = \exp(-\pi(m + 1)t)$로 두면 $0 < q < 1$이다. $n \ge m + 1$이면 $n^2 \ge (m + 1)n$이므로
$$
0 < \exp(-\pi n^2 t) \le q^n
$$
이다. 합 (6)의 (iii)에 의해 $n \ge m + 1$에서 정해진 항 $q^n$의 급수는 수렴하고 그 합은
$$
\frac{q^{m+1}}{1 - q} = \frac{\exp(-\pi(m + 1)^2 t)}{1 - \exp(-\pi(m + 1)t)}
$$
이다. 합 (4)의 (iii)에 의해 $n \ge m + 1$에서 정해진 항 $\exp(-\pi n^2 t)$의 급수도 수렴한다. $m = 0$으로 두면 정의에 쓴 급수가 수렴한다는 것이 나오고, 이제 $\mathsf{T}(t)$가 정해진다. 합 (2)에 의해
$$
\begin{aligned}
&\mathsf{T}(t) - 1 - 2\sum_{n=1}^{m} \exp(-\pi n^2 t) \\
&\quad = 2\sum_{n=m+1}^{\infty} \exp(-\pi n^2 t)
\end{aligned}
$$
이다. 오른쪽 급수의 항은 모두 양수이므로 합 (4)의 (ii)에 의해 그 합은 첫 항 이상이고, 따라서 양수이다. 또 $n \ge m + 1$에서 $w_n = q^n - \exp(-\pi n^2 t)$로 두면 $w_n \ge 0$이고, $n = m + 2$에서는 $n^2 > (m + 1)n$이어서 $w_{m+2} > 0$이다. 합 (3)과 합 (4)의 (ii)에 의해
$$
\begin{aligned}
&\frac{q^{m+1}}{1 - q} - \sum_{n=m+1}^{\infty} \exp(-\pi n^2 t) \\
&\quad = \sum_{n=m+1}^{\infty} w_n \ge w_{m+2} > 0
\end{aligned}
$$
이다. $2$를 곱하면 (2)의 두 부등식을 얻는다.

**(1)의 나머지.** (2)에 $m = 0$을 넣으면 $\mathsf{T}(t) - 1 > 0$이다. 정수 $n$에서 $z_n = \exp(-\pi n^2 t)$로 두면 $z_n > 0$이고 $z_{-n} = z_n$이므로 $|z_k| + |z_{-k}| = 2\exp(-\pi k^2 t)$이다. 합 (3)에 의해 이것을 $k$번째 항으로 하는 급수는 수렴하므로 $(z_n)$은 양쪽으로 절대수렴한다. [[periodization|함수의 주기화]]의 (1)의 (i)과 [[complex-series|복소 급수]]의 (3)에 의해
$$
\begin{aligned}
&\lim_{N \to \infty} \sum_{n=-N}^{N} z_n = z_0 + \sum_{k=1}^{\infty} (z_k + z_{-k}) \\
&\quad = 1 + 2\sum_{k=1}^{\infty} \exp(-\pi k^2 t) = \mathsf{T}(t)
\end{aligned}
$$
이다.

**(3).** $M_n = \exp(-\pi c n)$으로 두면 $(M_n)$은 공비가 $\exp(-\pi c)$인 등비급수의 항이므로 그 급수는 수렴한다. $t \ge c$이면 $n^2 t \ge nc$이므로 $|\exp(-\pi n^2 t)| \le M_n$이다. [[weierstrass-m-test|바이어슈트라스 M 판정법]]의 (2)에 의해 고르게 수렴하고, 합 함수의 $t$에서의 값은 $\sum_{n=1}^{\infty} \exp(-\pi n^2 t) = \frac{\mathsf{T}(t) - 1}{2}$이다.

**(4).** *연속.* $t_0$을 양의 실수라 하고 $c = \frac{t_0}{2}$, $S = \{t \in \mathbb{R} : c \le t\}$로 두자. 각 $n$에서 $\exp(-\pi n^2 t)$는 $t$의 연속함수이므로([[exponential-function|지수함수]]의 (2), [[composition-of-continuous-functions|연속함수의 합성]]의 (2)) 부분합 함수도 $S$ 위의 연속함수이다. (3)과 [[uniform-limit-of-continuous-maps|연속 사상의 고른 극한은 연속이다]]의 (3)에 의해 $S$ 위의 합 함수는 연속함수이고, 따라서 $\mathsf{T}|_S$도 연속함수이다. $|t - t_0| < c$이면 $t > c$이므로 그런 $t$는 모두 $S$에 든다. [[continuous-function|연속함수]]의 (5)와 (6)에 의해 $\mathsf{T}$는 $t_0$에서 연속이다.

*순감소.* $0 < s < t$라 하자. 모든 자연수 $n$에서 $-\pi n^2 t < -\pi n^2 s$이므로 $\exp(-\pi n^2 s) - \exp(-\pi n^2 t) > 0$이다. 합 (3)과 합 (4)의 (ii)에 의해
$$
\begin{aligned}
&\mathsf{T}(s) - \mathsf{T}(t) \\
&\ = 2\sum_{n=1}^{\infty} \bigl(\exp(-\pi n^2 s) \\
&\qquad\qquad - \exp(-\pi n^2 t)\bigr) \\
&\ \ge 2\bigl(\exp(-\pi s) - \exp(-\pi t)\bigr) > 0
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[몇 점에서의 값]
$t = 2$이면 $\mathsf{T}(2) = 1 + 2\exp(-2\pi) + 2\exp(-8\pi) + \cdots$입니다. $2\exp(-2\pi)$는 약 $0.0037349$이고, (2)에 $m = 1$을 넣으면 나머지는 $2\exp(-8\pi)/(1 - \exp(-4\pi))$보다 작아 $10^{-10}$에도 못 미칩니다. 따라서 $\mathsf{T}(2)$는 약 $1.0037349$입니다.

$t = 1$이면 약 $1.0864348$이고 $t = \frac{1}{4}$이면 약 $2.0000139$입니다. $t = \frac{1}{4}$에서 이 값을 얻으려면 $2\exp(-\pi/4) \approx 0.9119$, $2\exp(-\pi) \approx 0.0864$, $2\exp(-9\pi/4) \approx 0.0017$을 차례로 더하고 그다음 항까지 더해야 합니다. $t$가 작을수록 항이 많이 필요합니다.
:::

:::counterexample[양의 실수 전체에서의 고른 수렴]
(3)의 $c$를 없애고 $\mathbb{R}_{>0}$ 전체에서 고르게 수렴한다고 할 수는 없습니다. $m$이 어떤 $0$ 이상인 정수이든 $t = \frac{1}{(m + 1)^2}$을 넣으면, 처음 $m$개를 더하고 남은 합은 그 첫 항 $\exp(-\pi(m + 1)^2 t) = \exp(-\pi)$보다 큽니다. $\exp(-\pi)$는 $m$에 따르지 않는 양수이므로, $\mathbb{R}_{>0}$의 모든 점에서 한꺼번에 오차를 $\exp(-\pi)$ 아래로 만드는 $m$이 없습니다. 연속을 증명할 때 점마다 $c = t_0/2$를 따로 잡은 까닭이 이것입니다.
:::

## 확인 질문

:::check[홀수에서만 더한 합]
양의 실수 $t$에 대하여 $n$이 양의 홀수일 때만 $\exp(-\pi n^2 t)$를 더한 급수의 합을 $\mathsf{T}$로 나타내십시오.

**답.** 짝수 $n = 2k$에서의 항은 $\exp(-\pi k^2 \cdot 4t)$이므로, 양의 짝수에서 더한 합은 $\frac{\mathsf{T}(4t) - 1}{2}$입니다. 양의 정수 전체에서 더한 합은 $\frac{\mathsf{T}(t) - 1}{2}$입니다. $1$부터 $2K$까지의 유한 합은 홀수에서의 합과 짝수에서의 합으로 나뉘고, $K$를 키우면
$$
\begin{aligned}
&\sum_{k=1}^{\infty} \exp(-\pi(2k - 1)^2 t) \\
&\quad = \frac{\mathsf{T}(t) - \mathsf{T}(4t)}{2}
\end{aligned}
$$
입니다. 왼쪽이 양수라는 것은 $\mathsf{T}$가 순감소라는 (4)와 맞습니다.
:::

:::check[t = 0 에서의 급수]
정의에서 $t = 0$을 뺀 까닭은 무엇입니까?

**답.** $t = 0$이면 모든 항이 $\exp(0) = 1$입니다. 항이 $0$으로 수렴하지 않으므로 급수가 발산합니다([[terms-of-convergent-series-tend-to-zero|수렴하는 급수의 항은 0 으로 수렴한다]]의 (2)). $t < 0$이면 항이 $1$보다 크므로 역시 발산합니다.
:::
