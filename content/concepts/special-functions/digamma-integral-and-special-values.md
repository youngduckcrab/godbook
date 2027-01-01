---
title: 디감마 함수의 적분 표시와 특수값
title_en: An Integral for the Digamma Function and Special Values
aliases: [디감마 함수의 값, 가우스의 디감마 적분, "digamma at integers and half-integers", "integral representation of the digamma function"]
kind: theorem
field: special-functions
msc: ["33B15"]
level: undergrad
summary: "디감마 함수의 급수를 적분으로 모아 ∫(1 − t^(s − 1))/(1 − t) dt 로 쓰고, 자연수와 반정수에서의 값을 조화수와 ln 2 로 구한다. 따름으로 ln t · exp(−t) 의 적분이 −γ 임을 얻고, 양의 실수에서 디감마 함수가 순증가하며 ln x − 1/x 과 ln x 사이에 있음을 증명한다."
requires: [complex-derivative, complex-number, complex-field, right-half-plane, modulus-of-complex-number, complex-power-of-a-positive-real, improper-integral-of-complex-valued-function, termwise-integration-of-improper-integrals, uniform-convergence-and-complex-valued-integrals, absolute-convergence-of-complex-series, series-indexed-from-zero, complex-beta-function, digamma-function, complex-gamma-function, gamma-functional-equation, gamma-function, harmonic-sum-and-euler-constant, natural-logarithm, calculus-of-complex-powers, fundamental-theorem-for-complex-valued-functions, properties-of-integral-of-complex-valued-function, p-integrals, comparison-test-for-improper-integrals, derivative-and-monotonicity, mean-value-theorem]
proof: full
sources:
  - ref: mathlib4-special-functions
    loc: "digamma_one, Mathlib/Analysis/SpecialFunctions/Gamma/Digamma.lean:79; digamma_one_half, Digamma.lean:82; digamma_nat_add_one, Digamma.lean:108; monotoneOn_digamma, Digamma.lean:247; digamma_le_log, Digamma.lean:263; log_le_digamma_add_one, Digamma.lean:265; abs_digamma_sub_log_le, Digamma.lean:269; tendsto_digamma_sub_log, Digamma.lean:272; eulerMascheroniConstant_eq_neg_deriv, Mathlib/NumberTheory/Harmonic/GammaDeriv.lean:90; eulerMascheroniConstant_eq_neg_integral_log, GammaDeriv.lean:95"
    checked: original
    note: "앞의 셋이 (2)의 1, 1/2, n + 1 에서의 값이고, 다음 셋이 (4)의 단조와 두 부등식의 등호를 넣은 꼴이다. 그다음 둘은 양수 x 에서 ϝ(x) 와 로그의 차가 1/x 이하라는 것과 그 극한이 0 이라는 것으로, (4)의 부등식에서 나오고 예시 '$\\digamma(10)$의 어림'에서 쓰는 생각과 같다. 뒤의 둘이 (3)이다. 출처도 (4)의 두 부등식을 평균값 정리로 증명한다. 이 항목은 디감마 함수가 순증가하는 것을 써서 등호 없는 부등식을 얻는다."
  - ref: petronilho-orthogonal-polynomials
    loc: "9장 1절 The gamma and beta functions, 식 (9.5), p.116; 정리 9.2, p.118–119"
    checked: original
    note: "오일러–마스케로니 상수의 정의와, (1)의 항별 적분에 쓰는 베타 적분의 출처이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 경계에서 거짓이던 설명 문장 둘, 표시말이 제목과 다른 링크 다섯, 빠진 근거와 연습문제와의 겹침 메모를 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
복소수와 $\operatorname{Re}$는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], $\mathbb{H}_0$은 [[right-half-plane|오른쪽 반평면]], 양수의 복소 거듭제곱은 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]], 이상적분과 절대수렴은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 것이다. 디감마 함수 $\digamma$는 [[digamma-function|디감마 함수]], $\gamma_E$는 [[harmonic-sum-and-euler-constant|조화수와 오일러–마스케로니 상수]], $\mathbb{H}_0$ 위의 $\Gamma$는 [[complex-gamma-function|복소 감마함수]], $\ln$은 [[natural-logarithm|자연로그]]의 것이다. 다음이 성립한다.

1. (**적분 표시**) $s \in \mathbb{H}_0$이면 $(0, 1)$ 위의 다음 이상적분은 절대수렴하고
   $$
   \int_0^1 \frac{1 - t^{s-1}}{1 - t}\,dt = \digamma(s) + \gamma_E
   $$
   이다.
2. (**자연수와 반정수에서의 값**) $\digamma(1) = -\gamma_E$이고 $\digamma\bigl(\frac{1}{2}\bigr) = -\gamma_E - 2\ln 2$이다. $0$ 이상인 모든 정수 $n$에서
   $$
   \begin{aligned}
   \digamma(n + 1) &= -\gamma_E + \sum_{k=1}^{n} \frac{1}{k}, \\
   \digamma\Bigl(n + \frac{1}{2}\Bigr) &= -\gamma_E - 2\ln 2 \\
   &\qquad + 2\sum_{k=1}^{n} \frac{1}{2k - 1}
   \end{aligned}
   $$
   이다. $n = 0$이면 합은 빈 합이다.
3. ($\Gamma'(1)$) $(0, \infty)$ 위의 다음 이상적분은 수렴하고
   $$
   \Gamma'(1) = \int_0^\infty (\ln t)\exp(-t)\,dt = -\gamma_E
   $$
   이다.
4. (**로그와의 비교**) $\digamma$는 $(0, \infty)$에서 순증가하고, $x$가 양의 실수이면
   $$
   \ln x - \frac{1}{x} < \digamma(x) < \ln x
   $$
   이다.
:::

:::english
Complex numbers and $\operatorname{Re}$ are those of the entry on complex numbers, the convention for writing real numbers in the place of complex numbers that of the entry on the field of complex numbers, $\mathbb{H}_0$ that of the entry on right half-planes, complex powers of positive numbers those of the entry on complex powers of a positive real, and improper integrals and absolute convergence those of the entry on improper integrals of complex-valued functions. The digamma function $\digamma$ is that of the entry on it, $\gamma_E$ that of the entry on harmonic numbers and the Euler–Mascheroni constant, $\Gamma$ on $\mathbb{H}_0$ that of the entry on the complex gamma function, and $\ln$ that of the entry on the natural logarithm. The following hold.

1. (Integral representation) If $s \in \mathbb{H}_0$, the following improper integral on $(0, 1)$ converges absolutely and
   $$
   \int_0^1 \frac{1 - t^{s-1}}{1 - t}\,dt = \digamma(s) + \gamma_E .
   $$
2. (Values at natural numbers and half-integers) $\digamma(1) = -\gamma_E$ and $\digamma\bigl(\frac{1}{2}\bigr) = -\gamma_E - 2\ln 2$. For every integer $n$ at least $0$
   $$
   \begin{aligned}
   \digamma(n + 1) &= -\gamma_E + \sum_{k=1}^{n} \frac{1}{k}, \\
   \digamma\Bigl(n + \frac{1}{2}\Bigr) &= -\gamma_E - 2\ln 2 \\
   &\qquad + 2\sum_{k=1}^{n} \frac{1}{2k - 1} .
   \end{aligned}
   $$
   If $n = 0$ the sums are empty sums.
3. ($\Gamma'(1)$) The following improper integral on $(0, \infty)$ converges and
   $$
   \Gamma'(1) = \int_0^\infty (\ln t)\exp(-t)\,dt = -\gamma_E .
   $$
4. (Comparison with the logarithm) $\digamma$ is strictly increasing on $(0, \infty)$, and if $x$ is a positive real number, then
   $$
   \ln x - \frac{1}{x} < \digamma(x) < \ln x .
   $$
:::

## 직관

$n$이 자연수이면 $\frac{1 - t^n}{1 - t} = 1 + t + \cdots + t^{n-1}$이고, 이것을 $0$부터 $1$까지 적분하면 조화수 $1 + \frac{1}{2} + \cdots + \frac{1}{n}$입니다. 왼쪽의 식은 $n$이 자연수가 아니어도 뜻이 있습니다. (1)은 이 적분이 바로 디감마 함수에 $\gamma_E$를 더한 것이라고 말합니다.

(4)의 크기는 $\ln(\Gamma(x))$의 그래프에서 보입니다. $\Gamma(x + 1) = x\,\Gamma(x)$이므로 $x$에서 $x + 1$까지 $\ln \Gamma$는 정확히 $\ln x$만큼 오릅니다. 기울기 $\digamma$가 점점 커지므로, 시작점의 기울기 $\digamma(x)$는 평균 기울기 $\ln x$보다 작고 끝점의 기울기 $\digamma(x + 1) = \digamma(x) + \frac{1}{x}$은 그보다 큽니다.

## 증명

:::idea
$\frac{1}{k + 1} - \frac{1}{k + s}$은 $t^k - t^{k+s-1}$을 $(0, 1)$에서 적분한 값이다. 등비급수를 더한 뒤 적분과 합의 순서를 바꾼다. (2)는 점화식과 배가 등식, (4)는 평균값 정리에서 나온다.
:::

:::hint
순서를 바꾸려면 $\int_0^1 t^k\,|1 - t^{s-1}|\,dt$의 합이 유한해야 한다. 부분합은 어떤 적분 하나로 눌리는가?
:::

:::hint
$t$가 $1$에 가까울 때 $|1 - t^{s-1}|$은 $1 - t$의 상수배 이하이다. $x^{s-1}$의 도함수를 $t$부터 $1$까지 적분해 본다.
:::

:::proof
**1단계: 누르는 적분.** $\sigma = \operatorname{Re} s > 0$으로 두고, $0 < t < 1$에서 $h(t) = \frac{|1 - t^{s-1}|}{1 - t}$라 하자. $h$는 연속이다.

$0 < t \le \frac{1}{2}$이면 $h(t) \le 2(1 + t^{\sigma-1})$이다. $1 - \sigma < 1$이므로 [[p-integrals|p-적분]]의 (2)에 의해 오른쪽의 $(0, \frac{1}{2}]$ 위의 이상적분은 수렴한다.

$\frac{1}{2} \le t < 1$이면 [[calculus-of-complex-powers|양수의 복소 거듭제곱의 미분과 적분]]의 (2)와 [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (1)에 의해
$$
1 - t^{s-1} = (s - 1)\int_t^1 x^{s-2}\,dx
$$
이다. $[\frac{1}{2}, 1]$에서 $|x^{s-2}| = x^{\sigma-2} \le 1 + 2^{2-\sigma}$이므로($\sigma \ge 2$이면 $1$ 이하, $\sigma < 2$이면 $2^{2-\sigma}$ 이하) $h(t) \le |s - 1|\,(1 + 2^{2-\sigma})$이다. 유계인 연속함수의 $[\frac{1}{2}, 1)$ 위의 이상적분은 수렴한다.

[[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (6)과 (7)에 의해 $B = \int_0^1 h$는 수렴한다.

**2단계: (1).** $0$ 이상인 정수 $k$에 대하여 $f_k(t) = t^k - t^{k+s-1} = t^k(1 - t^{s-1})$로 정한 함수를 $f_k : (0, 1) \to \mathbb{C}$라 하고, $f(t) = \frac{1 - t^{s-1}}{1 - t}$라 하자. 각 $t$에서 등비급수의 합([[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (6))에 의해 $\sum_{k=0}^{\infty} f_k(t) = f(t)$이다.

$0 < c < d < 1$이면 $[c, d]$에서 $|f_k(t)| \le (1 + c^{\sigma-1} + d^{\sigma-1})\,d^k$이므로, [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]]의 (3)의 (iv)에 의해 함수항 급수는 $[c, d]$ 위에서 $f$로 고르게 수렴한다.

$|f_k| \le h$이므로 $A_k = \int_0^1 |f_k|$는 수렴한다. $-1$ 이상인 모든 정수 $N$에서
$$
\begin{aligned}
\sum_{k=0}^{N} |f_k(t)| &= |1 - t^{s-1}|\,\frac{1 - t^{N+1}}{1 - t} \\
&\le h(t)
\end{aligned}
$$
이므로 $\sum_{k=0}^{N} A_k \le B$이고, [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 (10)의 (ii)에 의해 $(A_k)_{k \ge 0}$의 급수는 수렴한다. [[termwise-integration-of-improper-integrals|이상적분의 항별 적분]]의 (4)에 의해 $f$의 이상적분은 절대수렴하고
$$
\int_0^1 f = \sum_{k=0}^{\infty} \int_0^1 f_k
$$
이다. $k + 1$, $k + s \in \mathbb{H}_0$이므로 [[complex-beta-function|복소 변수의 베타 함수]]의 (2)에 의해 $\int_0^1 f_k = \frac{1}{k + 1} - \frac{1}{k + s}$이다. 그 합은 [[digamma-function|디감마 함수]]의 (3)에 의해 $\digamma(s) + \gamma_E$이다.

**3단계: (2).** [[digamma-function|디감마 함수]]의 (3)에서 $s = 1$이면 모든 항이 $0$이므로 $\digamma(1) = -\gamma_E$이다. 같은 항목의 (5)에서 $s = \frac{1}{2}$로 두면 $2\digamma(1) = \digamma(\frac{1}{2}) + \digamma(1) + 2\ln 2$이므로 $\digamma(\frac{1}{2}) = -\gamma_E - 2\ln 2$이다. 같은 항목의 (2)를 $s = 1$과 $s = \frac{1}{2}$에 쓰면, 더해지는 합은 각각
$$
\begin{aligned}
\sum_{k=0}^{n-1} \frac{1}{1 + k} &= \sum_{k=1}^{n} \frac{1}{k}, \\
\sum_{k=0}^{n-1} \frac{1}{\frac{1}{2} + k} &= 2\sum_{k=1}^{n} \frac{1}{2k - 1}
\end{aligned}
$$
이다.

**4단계: (3).** [[gamma-function|감마함수]]의 (4)에 의해 $\Gamma(1) = 1$이므로 $\Gamma'(1) = \digamma(1)\,\Gamma(1) = -\gamma_E$이다. [[complex-gamma-function|복소 감마함수]]의 (3)에서 $s = 1$로 두면 적분은 수렴하고 그 값이 $\Gamma'(1)$이다.

**5단계: (4).** $x > 0$에서 $L(x) = \ln(\Gamma(x))$로 두자. [[digamma-function|디감마 함수]]의 (1)에 의해 $L$은 미분가능하고 $L'(x) = \digamma(x)$이다. 같은 항목의 (6)과 [[complex-derivative|복소 미분]]의 (6)에 의해 $(0, \infty)$에서 $\digamma$의 실변수 도함수는 양수이므로, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $\digamma$는 순증가한다.

$x > 0$이라 하자. [[gamma-functional-equation|감마함수의 점화식과 계승]]의 (1)에 의해 $L(x + 1) - L(x) = \ln x$이다. $[x, x + 1]$에서 [[mean-value-theorem|평균값 정리]]를 쓰면 $\digamma(c) = \ln x$이고 $x < c < x + 1$인 $c$가 있다. 순증가이므로 $\digamma(x) < \ln x < \digamma(x + 1)$이고, $\digamma(x + 1) = \digamma(x) + \frac{1}{x}$을 넣으면 두 부등식이 나온다.
:::

## 예시와 반례

:::example[$\digamma(10)$의 어림]
(2)에 의해 $\digamma(10) = -\gamma_E + 1 + \frac{1}{2} + \cdots + \frac{1}{9}$이고 약 $2.2518$입니다. $\ln 10$은 약 $2.3026$이므로 (4)가 주는 범위는 $2.2026 < \digamma(10) < 2.3026$입니다. (4)에 의해 $0 < \ln x - \digamma(x) < \frac{1}{x}$이므로, $x$가 한없이 커지면 두 값의 차는 $0$으로 갑니다.
:::

:::example[$s = n + 1$인 (1)]
$n$이 $0$ 이상인 정수이고 $s = n + 1$이면 (1)과 (2)에 의해
$$
\int_0^1 \frac{1 - t^n}{1 - t}\,dt = \sum_{k=1}^{n} \frac{1}{k}
$$
입니다. $n = 2$이면 $\int_0^1 (1 + t)\,dt = \frac{3}{2} = 1 + \frac{1}{2}$입니다. $n = 0$이면 두 쪽이 모두 $0$입니다.
:::

:::counterexample[$s = -\frac{1}{2}$에서의 (1)의 적분]
$-\frac{1}{2}$은 $0$ 이하의 정수가 아니므로 $\digamma\bigl(-\frac{1}{2}\bigr)$은 정해집니다. 그러나 (1)의 적분은 수렴하지 않습니다. $0 < t \le \frac{1}{4}$이면 $t^{-3/2} \ge 8$이므로
$$
\frac{t^{-3/2} - 1}{1 - t} \ge t^{-3/2} - 1 \ge \frac{7}{8}\,t^{-3/2}
$$
이고, [[p-integrals|p-적분]]의 (2)에 의해 $t^{-3/2}$의 $(0, \frac{1}{4}]$ 위의 이상적분은 발산하므로 [[comparison-test-for-improper-integrals|이상적분의 비교 판정법]]의 (4)에 의해 이 적분도 발산합니다. $\digamma$는 적분이 없는 곳까지 정해진 함수이고, (1)은 $\mathbb{H}_0$에서만 쓸 수 있습니다.
:::

## 확인 질문

:::check[$\int_0^1 \frac{1 - \sqrt{t}}{1 - t}\,dt$]
(1)과 (2)를 써서 이 적분의 값을 구하고, 직접 적분해 확인하십시오.

**답.** (1)에서 $s = \frac{3}{2}$인 경우이고, (2)에서 $n = 1$이면 $\digamma\bigl(\frac{3}{2}\bigr) = -\gamma_E - 2\ln 2 + 2$이므로 값은 $2 - 2\ln 2$입니다. 직접 계산하려면 $\frac{1 - \sqrt{t}}{1 - t} = \frac{1}{1 + \sqrt{t}}$로 쓰고 $t = u^2$으로 치환합니다.
$$
\begin{aligned}
\int_0^1 \frac{2u}{1 + u}\,du &= \int_0^1 \Bigl(2 - \frac{2}{1 + u}\Bigr)\,du \\
&= 2 - 2\ln 2
\end{aligned}
$$
:::

:::check[$\digamma\bigl(\frac{5}{2}\bigr)$]
$\digamma\bigl(\frac{5}{2}\bigr)$을 구하고 (4)의 부등식에 맞는지 확인하십시오. $\gamma_E$는 약 $0.5772$, $\ln 2$는 약 $0.6931$, $\ln \frac{5}{2}$는 약 $0.9163$입니다.

**답.** (2)에서 $n = 2$이면 $\digamma\bigl(\frac{5}{2}\bigr) = -\gamma_E - 2\ln 2 + 2\bigl(1 + \frac{1}{3}\bigr)$이고 약 $0.7032$입니다. (4)의 범위는 $0.9163 - 0.4 = 0.5163$과 $0.9163$ 사이이므로 맞습니다.
:::
