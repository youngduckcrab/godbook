---
title: 디감마 함수
title_en: The Digamma Function
aliases: [프사이 함수, 감마함수의 로그 도함수, "psi function", "digamma", "logarithmic derivative of the gamma function"]
kind: definition
field: special-functions
msc: ["33B15"]
level: undergrad
summary: "감마함수의 도함수를 감마함수로 나눈 디감마 함수 Γ′(s)/Γ(s) 를 정의한다. 1 씩 옮길 때 1/s 이 더해진다는 점화식, 오일러–마스케로니 상수와 유리식의 급수로 쓰는 식, 반사 공식과 배가 공식에서 나오는 등식, 도함수의 급수를 증명한다."
requires: [derivative-of-complex-exponential, holomorphic-derivatives-and-cauchy-estimates, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-derivative, complex-derivative-rules, extended-gamma-function, gamma-limit-product, gamma-function, complex-gamma-function, natural-logarithm, chain-rule, harmonic-sum-and-euler-constant, complex-series, absolute-convergence-of-complex-series, p-series, uniform-convergence-and-complex-valued-integrals, compact-subsets-of-complex-plane, weierstrass-convergence-theorem, locally-uniform-convergence, calculus-of-complex-powers, basic-limits, limit-laws-for-complex-sequences, complex-exponential-function, euler-sine-product-and-reflection-formula, gamma-duplication-formula, cosine-and-sine, periodicity-of-trigonometric-functions, complex-power-of-a-positive-real]
sources:
  - ref: mathlib4-special-functions
    loc: "Complex.digamma 의 정의, Mathlib/Analysis/SpecialFunctions/Gamma/Digamma.lean:71; digamma_one, Digamma.lean:79; digamma_apply_add_one, Digamma.lean:87; digamma_apply_add_nat, Digamma.lean:95; digamma_one_sub, Digamma.lean:117; digamma_two_mul, Digamma.lean:147; differentiableOn_digamma, Digamma.lean:334; summableLocallyUniformlyOn_gaussSeries, Digamma.lean:341; digamma_eq_gaussSeries (복소수 꼴), Digamma.lean:414"
    checked: original
    note: "차례로 정의, 예시 '$\\digamma(2)$의 값'에 쓰는 ϝ(1) 의 값, (2)의 두 식, (4), (5), (1)의 정칙, (3)의 고른 수렴, (3)의 급수에 대응한다. 출처도 (4)와 (5)를 반사 공식과 배가 공식의 로그 도함수로 얻는다. 급수는 출처가 양의 실수에서 먼저 증명하고 일치 정리로 복소수에 옮긴다. 이 항목은 감마함수의 역수로 가는 정함수의 열을 미분해 복소수에서 바로 얻는다."
  - ref: petronilho-orthogonal-polynomials
    loc: "9장 1절 The gamma and beta functions, 식 (9.2), p.115; 식 (9.5), p.116; 정리 9.1, p.116–117; 따름정리 9.4, p.119"
    checked: original
    note: "이 항목이 미분해 쓰는 감마함수의 점화식, 오일러–마스케로니 상수의 정의, 감마함수의 무한곱, 반사 공식이 출처에 있다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 경계에서 거짓이던 설명 문장 둘, 표시말이 제목과 다른 링크 다섯, 빠진 근거와 연습문제와의 겹침 메모를 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate|켤레복소수]], 정칙함수와 도함수는 [[complex-derivative|복소 미분]]의 것이다. $0$ 이하의 정수를 뺀 복소평면 $P$와 그 위의 $\Gamma$는 [[extended-gamma-function|감마함수의 연장과 극]], 정함수 $\mathsf{G}$는 [[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 것이다. 오일러–마스케로니 상수 $\gamma_E$는 [[harmonic-sum-and-euler-constant|조화수와 오일러–마스케로니 상수]], 0부터 번호가 붙은 복소수열의 급수는 [[complex-series|복소 급수]], 절대수렴은 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 것이다. 콤팩트 부분집합은 [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]], 함수항 급수의 고른 수렴은 [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]], $\exp$는 [[complex-exponential-function|복소 지수함수]], 실수의 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이다.

**디감마 함수.** $s \in P$이면 $\Gamma(s) \ne 0$이다.
$$
\digamma(s) = \frac{\Gamma'(s)}{\Gamma(s)}
$$
로 정한 함수 $\digamma : P \to \mathbb{C}$를 **디감마 함수**(digamma function)라 한다. $s \notin P$이면 $\digamma(s)$를 정의하지 않는다.

다음이 성립한다. 아래에서 $s \in P$이다.

1. (정칙성과 실수에서의 값) $\digamma$는 정칙함수이고 $\digamma(s) = -\mathsf{G}'(s)/\mathsf{G}(s)$이다. $\overline{s} \in P$이고 $\digamma(\overline{s}) = \overline{\digamma(s)}$이므로, $s$가 실수이면 $\digamma(s)$도 실수이다. $x$가 양의 실수이면 $\digamma(x)$는 $(0, \infty)$에서 $\ln(\Gamma(x))$의 도함수의 값이다.
2. (**점화식**) $\digamma(s + 1) = \digamma(s) + \frac{1}{s}$이고, $0$ 이상인 모든 정수 $n$에서
   $$
   \digamma(s + n) = \digamma(s) + \sum_{k=0}^{n-1} \frac{1}{s + k}
   $$
   이다. $n = 0$이면 합은 빈 합이다.
3. (**급수**) $k$번째 항이 $\frac{1}{k + 1} - \frac{1}{k + s}$인 0부터 번호가 붙은 복소수열의 급수는 절대수렴하고
   $$
   \begin{aligned}
   &\digamma(s) \\
   &\ = -\gamma_E + \sum_{k=0}^{\infty} \Bigl(\frac{1}{k + 1} - \frac{1}{k + s}\Bigr)
   \end{aligned}
   $$
   이다. 이 함수항 급수는 $P$에 포함되는 $\mathbb{C}$의 모든 콤팩트 부분집합 위에서 고르게 수렴한다.
4. (반사) $s$가 정수가 아니면 $1 - s \in P$이고
   $$
   \begin{aligned}
   &\digamma(1 - s) - \digamma(s) \\
   &\quad = \pi i\,\frac{\exp(\pi i s) + \exp(-\pi i s)}{\exp(\pi i s) - \exp(-\pi i s)}
   \end{aligned}
   $$
   이다. $s$가 정수가 아닌 실수 $x$이면 오른쪽은 $\pi\,\frac{\cos(\pi x)}{\sin(\pi x)}$이다.
5. (배가) $2s \in P$이면 $s$, $s + \frac{1}{2} \in P$이고
   $$
   \begin{aligned}
   2\digamma(2s) &= \digamma(s) + \digamma\Bigl(s + \frac{1}{2}\Bigr) \\
   &\qquad + 2\ln 2
   \end{aligned}
   $$
   이다.
6. (도함수) $k$번째 항이 $\frac{1}{(k + s)^2}$인 0부터 번호가 붙은 복소수열의 급수는 절대수렴하고
   $$
   \digamma'(s) = \sum_{k=0}^{\infty} \frac{1}{(k + s)^2}
   $$
   이다. 특히 $s$가 실수이면 $\digamma'(s)$는 양의 실수이다.
:::

:::english
Complex numbers are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ and the convention for writing real numbers in the place of complex numbers those of the entry on the field of complex numbers, conjugates those of the entry on the complex conjugate, and holomorphic functions and derivatives those of the entry on the complex derivative. The complex plane $P$ without the integers at most $0$ and $\Gamma$ on it are those of the entry on the extension of the gamma function and its poles, and the entire function $\mathsf{G}$ that of the entry on the limit giving the reciprocal of the gamma function. The Euler–Mascheroni constant $\gamma_E$ is that of the entry on harmonic numbers and the Euler–Mascheroni constant, series of complex sequences indexed from 0 those of the entry on complex series, and absolute convergence that of the entry on absolute convergence of complex series. Compact subsets are those of the entry on compact subsets of the complex plane, uniform convergence of series of functions that of the entry on uniform convergence and integrals of complex-valued functions, $\exp$ that of the entry on the complex exponential function, and cosine and sine of real numbers those of the entry on them.

**Digamma function.** If $s \in P$, then $\Gamma(s) \ne 0$. The function $\digamma : P \to \mathbb{C}$ defined by
$$
\digamma(s) = \frac{\Gamma'(s)}{\Gamma(s)}
$$
is called the digamma function. If $s \notin P$, $\digamma(s)$ is not defined.

The following hold. Below, $s \in P$.

1. (Holomorphy and values at real numbers) $\digamma$ is holomorphic and $\digamma(s) = -\mathsf{G}'(s)/\mathsf{G}(s)$. Since $\overline{s} \in P$ and $\digamma(\overline{s}) = \overline{\digamma(s)}$, if $s$ is real then $\digamma(s)$ is real too. If $x$ is a positive real number, $\digamma(x)$ is the value of the derivative of $\ln(\Gamma(x))$ on $(0, \infty)$.
2. (Recurrence) $\digamma(s + 1) = \digamma(s) + \frac{1}{s}$, and for every integer $n$ at least $0$
   $$
   \digamma(s + n) = \digamma(s) + \sum_{k=0}^{n-1} \frac{1}{s + k} .
   $$
   If $n = 0$ the sum is the empty sum.
3. (Series) The series of the complex sequence indexed from 0 whose $k$th term is $\frac{1}{k + 1} - \frac{1}{k + s}$ converges absolutely and
   $$
   \begin{aligned}
   &\digamma(s) \\
   &\ = -\gamma_E + \sum_{k=0}^{\infty} \Bigl(\frac{1}{k + 1} - \frac{1}{k + s}\Bigr) .
   \end{aligned}
   $$
   This series of functions converges uniformly on every compact subset of $\mathbb{C}$ contained in $P$.
4. (Reflection) If $s$ is not an integer, then $1 - s \in P$ and
   $$
   \begin{aligned}
   &\digamma(1 - s) - \digamma(s) \\
   &\quad = \pi i\,\frac{\exp(\pi i s) + \exp(-\pi i s)}{\exp(\pi i s) - \exp(-\pi i s)} .
   \end{aligned}
   $$
   If $s$ is a real number $x$ that is not an integer, the right-hand side is $\pi\,\frac{\cos(\pi x)}{\sin(\pi x)}$.
5. (Duplication) If $2s \in P$, then $s$, $s + \frac{1}{2} \in P$ and
   $$
   \begin{aligned}
   2\digamma(2s) &= \digamma(s) + \digamma\Bigl(s + \frac{1}{2}\Bigr) \\
   &\qquad + 2\ln 2 .
   \end{aligned}
   $$
6. (Derivative) The series of the complex sequence indexed from 0 whose $k$th term is $\frac{1}{(k + s)^2}$ converges absolutely and
   $$
   \digamma'(s) = \sum_{k=0}^{\infty} \frac{1}{(k + s)^2} .
   $$
   In particular, if $s$ is real, $\digamma'(s)$ is a positive real number.
:::

## 직관

감마함수에 관한 등식은 대개 곱셈으로 되어 있습니다. $\Gamma(s + 1) = s\,\Gamma(s)$, 반사 공식, 배가 공식이 모두 그렇습니다. 로그를 잡고 미분하면 곱이 합으로 바뀝니다. 복소수에서 로그를 하나로 정하기는 번거롭지만, 그 도함수에 해당하는 $\Gamma'/\Gamma$는 로그 없이 정해집니다. 이것이 디감마 함수이고, (2), (4), (5)는 위의 세 등식을 이렇게 옮긴 것입니다.

(2)에서 $s = 1$로 두면 $\digamma(n + 1)$은 $\digamma(1)$에 조화수 $1 + \frac{1}{2} + \cdots + \frac{1}{n}$을 더한 것입니다. 디감마 함수는 조화수를 정수가 아닌 곳까지 이은 함수라고 볼 수 있습니다. 조화수가 $\ln n$처럼 자라므로 디감마 함수도 양의 실수 쪽에서 로그처럼 자랍니다.

(3)의 급수에는 항마다 $\frac{1}{k + 1}$이 들어 있습니다. $\sum \frac{1}{k + s}$은 조화급수처럼 발산하므로, $s$와 무관한 $\frac{1}{k + 1}$을 빼서 수렴하게 만든 것입니다.

많은 책이 이 함수를 $\psi$로 쓰고 프사이 함수라고도 부릅니다. 이 사이트에서 $\psi$는 체비쇼프 함수처럼 다른 곳에 쓰이는 일이 많아, 이름과 같은 글자인 $\digamma$를 씁니다. $\digamma$는 옛 그리스 글자 디감마입니다.

## 성질의 증명

:::proof
**1의 증명.** [[extended-gamma-function|감마함수의 연장과 극]]의 (1)의 (ii)에 의해 $\Gamma$는 열린집합 $P$에서 정칙이고 $0$이 아니며 $\Gamma(s)\,\mathsf{G}(s) = 1$이다. [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)에 의해 $\Gamma'$도 정칙이므로, [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iv)에 의해 몫 $\digamma$는 정칙이다. 같은 곳을 $\Gamma = 1/\mathsf{G}$에 쓰면 $\Gamma'(s) = -\mathsf{G}'(s)/\mathsf{G}(s)^2$이고, $\Gamma(s) = 1/\mathsf{G}(s)$로 나누면 $\digamma(s) = -\mathsf{G}'(s)/\mathsf{G}(s)$이다.

$x$가 양의 실수이면 $\Gamma(x)$는 양수이고([[gamma-function|감마함수]]의 (3)), [[complex-gamma-function|복소 감마함수]]의 (2)에 의해 두 감마함수의 값이 같으므로 실변수의 함수 $\Gamma$의 도함수의 값은 복소 도함수의 값 $\Gamma'(x)$와 같다([[complex-derivative|복소 미분]]의 (6)). [[natural-logarithm|자연로그]]의 도함수와 [[chain-rule|연쇄법칙]]에 의해 $\ln(\Gamma(x))$의 도함수의 값은 $\Gamma'(x)/\Gamma(x) = \digamma(x)$이다. 켤레에 관한 문장은 3의 증명 끝에서 보인다.

**2의 증명.** $P$에서 $\Gamma(s + 1) = s\,\Gamma(s)$이므로 미분하면 $\Gamma'(s + 1) = \Gamma(s) + s\,\Gamma'(s)$이다. 왼쪽을 $\Gamma(s + 1)$로, 오른쪽을 $s\,\Gamma(s)$로 나누면 첫 식이다. $s + k \in P$이므로 둘째 식은 $n$에 대한 귀납법으로 나온다.

**3의 증명.** 자연수 $n$에 대하여 $\mathsf{G}_n(s) = \frac{1}{n!}\,s(s + 1) \cdots (s + n)\,n^{-s}$을 미분한다. $s \in P$이면 인수가 모두 $0$이 아니고, $n^{-s}$의 도함수는 $-(\ln n)\,n^{-s}$이므로([[calculus-of-complex-powers|양수의 복소 거듭제곱의 미분과 적분]]의 (1)) 곱의 법칙을 되풀이해
$$
\frac{\mathsf{G}_n'(s)}{\mathsf{G}_n(s)} = \sum_{k=0}^{n} \frac{1}{s + k} - \ln n
$$
을 얻는다. [[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 (3)에 의해 $(\mathsf{G}_n)$은 $\mathsf{G}$로 국소적으로 고르게 수렴하므로, [[weierstrass-convergence-theorem|바이어슈트라스 수렴 정리]]의 (2)에 의해 $\mathsf{G}_n'(s)$는 $\mathsf{G}'(s)$로 수렴한다. $\mathsf{G}(s) \ne 0$이므로 [[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (5)의 (i)에 의해 왼쪽은 $\mathsf{G}'(s)/\mathsf{G}(s) = -\digamma(s)$로 수렴한다. 한편
$$
\begin{aligned}
&\ln n - \sum_{k=0}^{n} \frac{1}{s + k} \\
&\quad = \sum_{k=0}^{n} \Bigl(\frac{1}{k + 1} - \frac{1}{k + s}\Bigr) \\
&\qquad - \Bigl(\sum_{k=1}^{n} \frac{1}{k} - \ln n\Bigr) - \frac{1}{n + 1}
\end{aligned}
$$
이다. 왼쪽은 $\digamma(s)$로, 오른쪽의 뒤의 두 항은 $\gamma_E$의 정의와 [[basic-limits|기본적인 극한]]의 (2)에 의해 $-\gamma_E$와 $0$으로 수렴한다. 따라서 급수의 부분합은 $\digamma(s) + \gamma_E$로 수렴한다.

절대수렴과 고른 수렴을 보인다. $K$가 $P$에 포함되는 공집합이 아닌 콤팩트 부분집합이라 하고, 모든 $s \in K$에서 $|s| \le R$인 실수 $R \ge 0$을 잡자([[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (1)). $k \ge 2R$이고 $k \ge 1$이면 $|k + s| \ge k - R \ge \frac{k}{2}$이므로
$$
\begin{aligned}
\Bigl|\frac{1}{k + 1} - \frac{1}{k + s}\Bigr| &= \frac{|s - 1|}{(k + 1)\,|k + s|} \\
&\le \frac{2(R + 1)}{k^2}
\end{aligned}
$$
이다. 이 조건에 들지 않는 $k$는 유한 개이고, 그 항은 각각 $P$에서 연속이므로 같은 항목의 (4)의 (ii)에 의해 $K$ 위에서 절댓값의 최댓값을 갖는다. 그 최댓값과 위의 오른쪽을 차례로 항으로 하는 실수열의 급수는 [[p-series|p-급수]]의 (1)에 의해 수렴하므로, [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]]의 (3)의 (iv)에 의해 급수는 $K$의 각 점에서 절대수렴하고 $K$ 위에서 고르게 수렴한다. 한 점으로 된 집합 $\{s\}$는 콤팩트이므로 모든 $s \in P$에서 절대수렴한다. $K$가 공집합이면 보일 것이 없다.

이제 1의 켤레에 관한 문장을 보인다. [[extended-gamma-function|감마함수의 연장과 극]]의 (2)의 (iii)에 의해 $\overline{s} \in P$이다. $\gamma_E$와 $\frac{1}{k + 1}$은 실수이고 $\frac{1}{k + \overline{s}}$은 $\frac{1}{k + s}$의 켤레이므로 [[complex-series|복소 급수]]의 (6)에 의해 $\digamma(\overline{s}) = \overline{\digamma(s)}$이다. $s$가 실수이면 $\digamma(s)$는 자기 켤레와 같으므로 실수이다.

**4의 증명.** 모든 복소수 $z$에서
$$
E(z) = \frac{\exp(\pi i z) - \exp(-\pi i z)}{2\pi i}
$$
로 두면 [[euler-sine-product-and-reflection-formula|사인의 곱과 반사 공식]]의 (2)에 의해 $\mathsf{G}(z)\,\mathsf{G}(1 - z) = E(z)$이다. [[derivative-of-complex-exponential|복소 지수함수의 도함수]]와 연쇄법칙을 써서 미분하면
$$
\begin{aligned}
&\mathsf{G}'(z)\,\mathsf{G}(1 - z) \\
&\quad - \mathsf{G}(z)\,\mathsf{G}'(1 - z) = E'(z)
\end{aligned}
$$
이고 $E'(z) = \frac{1}{2}\bigl(\exp(\pi i z) + \exp(-\pi i z)\bigr)$이다. $s$가 정수가 아니면 같은 항목의 (3)에 의해 $s$, $1 - s \in P$이고 $E(s) \ne 0$이다. $z = s$에서 두 식을 나누면 (1)에 의해 왼쪽은 $-\digamma(s) + \digamma(1 - s)$이고 오른쪽은
$$
\begin{aligned}
&\frac{E'(s)}{E(s)} \\
&\quad = \pi i\,\frac{\exp(\pi i s) + \exp(-\pi i s)}{\exp(\pi i s) - \exp(-\pi i s)}
\end{aligned}
$$
이다. $s = x$가 실수이면 $\exp(\pm\pi i x) = \cos(\pi x) \pm i\sin(\pi x)$이므로 분자는 $2\cos(\pi x)$, 분모는 $2i\sin(\pi x)$이다.

**5의 증명.** [[gamma-duplication-formula|감마함수의 배가 공식]]의 (2)에 의해 $2s \in P$이면 $s$, $s + \frac{1}{2} \in P$이다. 같은 항목의 (1)의 등식은 모든 복소수에서 성립하므로 미분할 수 있다. 오른쪽의 인수 $2^{2s-1}$의 도함수는 [[calculus-of-complex-powers|양수의 복소 거듭제곱의 미분과 적분]]의 (1)에 의해 $2(\ln 2)\,2^{2s-1}$이다. 미분한 식을 원래의 식으로 나누면
$$
\begin{aligned}
&\frac{\mathsf{G}'(s)}{\mathsf{G}(s)} + \frac{\mathsf{G}'(s + \frac{1}{2})}{\mathsf{G}(s + \frac{1}{2})} \\
&\quad = 2\ln 2 + 2\,\frac{\mathsf{G}'(2s)}{\mathsf{G}(2s)}
\end{aligned}
$$
이고, (1)을 쓰고 부호를 바꾸면 결론이 나온다.

**6의 증명.** $0$ 이상인 정수 $N$에 대하여
$$
S_N(s) = -\gamma_E + \sum_{k=0}^{N} \Bigl(\frac{1}{k + 1} - \frac{1}{k + s}\Bigr)
$$
로 정한 함수 $S_N : P \to \mathbb{C}$는 정칙이고 $S_N'(s) = \sum_{k=0}^{N} \frac{1}{(k + s)^2}$이다. (3)과 [[locally-uniform-convergence|국소적으로 고른 수렴]]의 (2)에 의해 $S_1, S_2, \dots$는 $\digamma$로 국소적으로 고르게 수렴하므로, [[weierstrass-convergence-theorem|바이어슈트라스 수렴 정리]]의 (2)에 의해 $S_N'(s)$는 $\digamma'(s)$로 수렴한다. $k \ge 2|s|$이고 $k \ge 1$이면 $|k + s| \ge \frac{k}{2}$이어서 항의 절댓값이 $\frac{4}{k^2}$ 이하이므로 급수는 절대수렴한다. $s$가 실수이면 모든 항이 양의 실수이므로 합은 첫 항 $\frac{1}{s^2}$ 이상이다.
:::

## 예시와 반례

:::example[$\digamma(2)$의 값]
(3)에서 $s = 1$이면 모든 항이 $0$이므로 $\digamma(1) = -\gamma_E$입니다. (2)에 의해 $\digamma(2) = 1 - \gamma_E$이고, 약 $0.4228$입니다. 급수로 직접 보면 $s = 2$에서 $k$번째 항은 $\frac{1}{k + 1} - \frac{1}{k + 2}$이고, $N$번째까지의 합은 이웃한 항이 지워져 $1 - \frac{1}{N + 2}$이므로 합은 $1$입니다.
:::

:::example[$\digamma\bigl(-\frac{1}{2}\bigr)$과 $\digamma\bigl(\frac{3}{2}\bigr)$]
(4)에서 $s = -\frac{1}{2}$로 두면 $\cos\bigl(-\frac{\pi}{2}\bigr) = 0$이므로 $\digamma\bigl(\frac{3}{2}\bigr) = \digamma\bigl(-\frac{1}{2}\bigr)$입니다. (2)로도 확인됩니다. $\digamma\bigl(\frac{3}{2}\bigr) = \digamma\bigl(-\frac{1}{2}\bigr) + \frac{1}{-1/2} + \frac{1}{1/2}$이고 더해지는 두 수는 $-2$와 $2$입니다. 두 값은 약 $0.0365$입니다.
:::

:::counterexample[급수 (3)을 둘로 나누어 쓴 식]
(3)의 급수를 $\sum \frac{1}{k + 1}$에서 $\sum \frac{1}{k + s}$을 뺀 것으로 쓰면 뜻을 잃습니다. 앞의 것은 [[p-series|p-급수]]의 (1)에 의해 발산하고, (3)의 급수는 수렴하므로 뒤의 것도 발산합니다. 뒤의 것이 수렴한다면 두 수렴하는 급수를 더한 앞의 것도 수렴해야 하기 때문입니다. 항마다 먼저 빼야 $k^2$으로 나눈 크기가 되어 합이 정해집니다.
:::

## 확인 질문

:::check[$\digamma\bigl(\frac{3}{4}\bigr) - \digamma\bigl(\frac{1}{4}\bigr)$]
(4)를 써서 이 차를 구하십시오.

**답.** (4)에서 $x = \frac{1}{4}$로 두면 $1 - x = \frac{3}{4}$이므로 차는 $\pi\,\frac{\cos(\pi/4)}{\sin(\pi/4)}$입니다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)와 [[cosine-and-sine|코사인과 사인]]의 (3)에 의해 $\cos\frac{\pi}{4} = \cos\bigl(-\frac{\pi}{4}\bigr) = \sin\bigl(-\frac{\pi}{4} + \frac{\pi}{2}\bigr) = \sin\frac{\pi}{4}$이므로 차는 $\pi$입니다.
:::

:::check[$\digamma'$의 점화식]
$s \in P$일 때 $\digamma'(s + 1) = \digamma'(s) - \frac{1}{s^2}$임을 두 가지로 보이십시오.

**답.** (2)의 $\digamma(s + 1) = \digamma(s) + \frac{1}{s}$을 미분하면 바로 나옵니다. (6)으로 보면 $\digamma'(s + 1)$은 $\frac{1}{(k + 1 + s)^2}$을 $k = 0$부터 더한 것이고, 이것은 $\digamma'(s)$의 급수에서 첫 항 $\frac{1}{s^2}$을 뺀 나머지입니다.
:::
