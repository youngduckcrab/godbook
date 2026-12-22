---
title: 감마함수의 역수
title_en: The Reciprocal of the Gamma Function
aliases: [감마함수와 𝖦 의 곱, 오일러의 극한식, "reciprocal of the gamma function", "Euler's limit formula for the gamma function"]
kind: theorem
field: complex-analysis
msc: ["33B15", "30E20"]
level: undergrad
summary: "실수부가 양수인 s 에서 적분으로 정한 감마함수와, s(s + 1)⋯(s + n) n^(−s)/n! 의 극한 𝖦 의 곱이 1 임을 증명한다. (1 − t/n)ⁿ t^(s − 1) 을 0 부터 n 까지 적분하면 유한 단계의 역수가 정확히 나오고, 이것과 감마함수의 차는 Γ(Re s + 2)/n 이하이다. 따라서 감마함수는 오른쪽 반평면에서 0 이 되지 않는다."
requires: [complex-number, complex-field, modulus-of-complex-number, complex-power-of-a-positive-real, right-half-plane, improper-integral-of-complex-valued-function, complex-gamma-function, gamma-function, gamma-limit-product, complex-factor-theorem, factorial-from-zero, convergence-of-complex-sequences, calculus-of-complex-powers, calculus-of-complex-valued-improper-integrals, limits-of-exponential-logarithm-and-powers, exponential-and-power-squeeze, bernoulli-inequality, limit-laws-for-complex-sequences, basic-limits, squeeze-lemma, gamma-of-one-half]
proof: full
sources:
  - ref: mathlib4-fourier-gamma
    loc: "Complex.betaIntegral_eval_nat_add_one_right (Mathlib/Analysis/SpecialFunctions/Gamma/Beta.lean:196–213), GammaSeq_eq_approx_Gamma_integral (Beta.lean:246–263), approx_Gamma_integral_tendsto_Gamma_integral (Beta.lean:265–326), GammaSeq_tendsto_Gamma (Beta.lean:328–355), Gamma_ne_zero (Beta.lean:418–438), Gamma_ne_zero_of_re_pos (Beta.lean:467–471)"
    checked: original
    note: "앞의 두 정리가 (1)의 두 등식이고, 넷째 정리가 (3)의 극한식을 모든 s 에서 말한 것이다. 증명은 다르다. 출처는 (1 − x/n)^n x^(s − 1) 의 적분이 감마함수로 수렴한다는 것을 르베그의 지배 수렴 정리로 보이고, 이 항목은 차를 (2)의 어림으로 직접 누른다. 감마함수가 0 이 되지 않는다는 것을 출처는 허수부가 0 이 아닌 s 에서는 보완 공식으로, 실수에서는 양의 실수에서의 부호와 점화식으로 증명한다."
  - ref: perez-marco-riemann-hypothesis
    loc: "1절 Euler transalgebraic world, p.4; 6절 Appendix. Euler's Γ-function, p.52"
    checked: original
    note: "p.4 는 (3)의 극한식을 감마함수의 식으로 적는다. p.52 는 감마함수를 모든 s ∈ ℂ 에서 극한 lim n^s n!/(s(s + 1)⋯(s + n)) 으로도 정할 수 있다고 하고, 이것이 'Γ is always a non-zero function' 임을 보인다고 적는다. 두 정의가 같다는 증명은 적지 않는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
복소수와 $\operatorname{Re}$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 양수의 복소 거듭제곱은 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]], $\mathbb{H}_0$은 [[right-half-plane|오른쪽 반평면]]의 것이다. 이상적분은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]], $s \in \mathbb{H}_0$에서의 $\Gamma(s)$는 [[complex-gamma-function|복소 감마함수]], 실수 $x > 0$에서의 $\Gamma(x)$는 [[gamma-function|감마함수]], $\mathsf{G}_n(s)$와 $\mathsf{G}(s)$는 [[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 것이다. $k$번째 항이 $s + k - 1$인 열의 곱은 [[complex-factor-theorem|복소 인수 정리와 인수분해]], 계승은 [[factorial-from-zero|0부터의 계승]], 복소수열의 극한은 [[convergence-of-complex-sequences|복소수열의 수렴]]의 것이다.

$s \in \mathbb{H}_0$이라 하자. 다음이 성립한다.

1. (유한 단계의 적분)
   - (i) $m$이 $0$ 이상인 정수이면 $(0, 1]$ 위의 다음 이상적분은 수렴하고
     $$
     \begin{aligned}
     &\int_0^1 (1 - v)^m\,v^{s-1}\,dv \\
     &\quad = \frac{m!}{s(s + 1) \cdots (s + m)}
     \end{aligned}
     $$
     이다.
   - (ii) $n$이 자연수이면 $\mathsf{G}_n(s) \ne 0$이고, $(0, n]$ 위의 다음 이상적분은 수렴하며
     $$
     \begin{aligned}
     &\int_0^n \Bigl(1 - \frac{t}{n}\Bigr)^n t^{s-1}\,dt \\
     &\quad = \frac{1}{\mathsf{G}_n(s)}
     \end{aligned}
     $$
     이다.
2. (어림) 모든 자연수 $n$에서
   $$
   \Bigl|\Gamma(s) - \frac{1}{\mathsf{G}_n(s)}\Bigr| \le \frac{\Gamma(\operatorname{Re} s + 2)}{n}
   $$
   이다.
3. (**곱이 $1$**) $\Gamma(s)\,\mathsf{G}(s) = 1$이다. 따라서 $\Gamma(s) \ne 0$, $\mathsf{G}(s) \ne 0$이고
   $$
   \begin{aligned}
   \Gamma(s) &= \frac{1}{\mathsf{G}(s)} \\
   &= \lim_{n \to \infty} \frac{n!\,n^s}{s(s + 1) \cdots (s + n)}
   \end{aligned}
   $$
   이다.
:::

:::english
Complex numbers and $\operatorname{Re}$ are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ and the convention for writing real numbers in the place of complex numbers those of the entry on the field of complex numbers, the absolute value that of the entry on the modulus, complex powers of positive numbers those of the entry on complex powers of a positive real, and $\mathbb{H}_0$ that of the entry on right half-planes. Improper integrals are those of the entry on improper integrals of complex-valued functions, $\Gamma(s)$ for $s \in \mathbb{H}_0$ is that of the entry on the complex gamma function, $\Gamma(x)$ for a real number $x > 0$ that of the entry on the gamma function, and $\mathsf{G}_n(s)$ and $\mathsf{G}(s)$ are those of the entry on the limit giving the reciprocal of the gamma function. The product of the list whose $k$th term is $s + k - 1$ is that of the entry on the complex factor theorem and factorization, factorials are those of the entry on factorials from zero, and limits of complex sequences those of the entry on the convergence of complex sequences.

Let $s \in \mathbb{H}_0$. The following hold.

1. (Integrals at a finite stage)
   - (i) If $m$ is an integer at least $0$, the following improper integral on $(0, 1]$ converges and
     $$
     \begin{aligned}
     &\int_0^1 (1 - v)^m\,v^{s-1}\,dv \\
     &\quad = \frac{m!}{s(s + 1) \cdots (s + m)} .
     \end{aligned}
     $$
   - (ii) If $n$ is a natural number, then $\mathsf{G}_n(s) \ne 0$, the following improper integral on $(0, n]$ converges, and
     $$
     \begin{aligned}
     &\int_0^n \Bigl(1 - \frac{t}{n}\Bigr)^n t^{s-1}\,dt \\
     &\quad = \frac{1}{\mathsf{G}_n(s)} .
     \end{aligned}
     $$
2. (Estimate) For every natural number $n$,
   $$
   \Bigl|\Gamma(s) - \frac{1}{\mathsf{G}_n(s)}\Bigr| \le \frac{\Gamma(\operatorname{Re} s + 2)}{n} .
   $$
3. (The product is $1$) $\Gamma(s)\,\mathsf{G}(s) = 1$. Hence $\Gamma(s) \ne 0$, $\mathsf{G}(s) \ne 0$, and
   $$
   \begin{aligned}
   \Gamma(s) &= \frac{1}{\mathsf{G}(s)} \\
   &= \lim_{n \to \infty} \frac{n!\,n^s}{s(s + 1) \cdots (s + n)} .
   \end{aligned}
   $$
:::

## 직관

적분으로 만든 $\Gamma$와 곱의 극한으로 만든 $\mathsf{G}$는 겉모습이 다릅니다. 둘을 잇는 것은 $\exp(-t)$가 $(1 - t/n)^n$의 극한이라는 사실입니다. 감마함수의 피적분함수에서 $\exp(-t)$를 $(1 - t/n)^n$으로 바꾸고 이 수가 $0$ 이상인 $0 < t \le n$에서만 적분하면, 적분을 끝까지 계산할 수 있습니다. 부분적분을 한 번 할 때마다 $(1 - t/n)$의 거듭제곱이 하나 줄고 분모에 $s$, $s + 1$, $s + 2$, …가 차례로 쌓입니다. 그 결과가 정확히 $1/\mathsf{G}_n(s)$입니다.

남은 일은 바꾸면서 생긴 오차를 재는 것입니다. $0 \le t \le n$에서 $\exp(-t)$와 $(1 - t/n)^n$의 차는 $t^2\exp(-t)/n$ 이하입니다. $t > n$에서 버린 부분도 $1 \le t^2/n$이므로 같은 식으로 눌립니다. 그래서 오차 전체가 $t^{\operatorname{Re} s + 1}\exp(-t)/n$의 적분, 곧 $\Gamma(\operatorname{Re} s + 2)/n$을 넘지 않습니다.

(3)은 $\Gamma$에 대해 적분만 보고는 알기 어려운 것을 말해 줍니다. 양의 실수 $x$에서는 피적분함수가 양수이므로 $\Gamma(x) > 0$입니다. 복소수 $s$에서는 피적분함수가 여러 방향의 복소수를 값으로 가지므로 적분이 $0$이 되지 않는다는 것이 분명하지 않습니다. 곱이 $1$이라는 등식은 그것을 바로 줍니다.

## 증명

:::idea
부분적분의 귀납으로 (1)을 얻는다. $0 \le t \le n$에서 $0 \le \exp(-t) - (1 - t/n)^n \le t^2\exp(-t)/n$이라는 부등식으로 $\Gamma(s)$와 $1/\mathsf{G}_n(s)$의 차를 누르면 (2)이다. $\mathsf{G}_n(s) \cdot \frac{1}{\mathsf{G}_n(s)} = 1$에서 $n$을 키우면 (3)이다.
:::

:::hint
$(1 - v)^{m+1}v^{s-1}$의 적분에서 $v^{s-1}$을 $v^s/s$의 도함수로 보고 부분적분하면, 지수가 $m$과 $s + 1$인 적분으로 바뀐다.
:::

:::hint
$(1 + t/n)^n \le \exp(t)$와 $(1 - t/n)^n(1 + t/n)^n = (1 - t^2/n^2)^n$을 함께 쓰고, 뒤의 것에 베르누이 부등식을 쓴다.
:::

:::proof
$\sigma = \operatorname{Re} s$로 두고, $0$ 이상인 정수 $m$과 복소수 $z$에 대하여 $P_m(z) = z(z + 1) \cdots (z + m)$이라 하자. $z \in \mathbb{H}_0$이면 어느 인수도 $0$이 아니므로 [[complex-factor-theorem|복소 인수 정리와 인수분해]]의 (1)의 (ii)에 의해 $P_m(z) \ne 0$이다.

**1단계: 앞 인수 떼기.** $0$ 이상인 모든 정수 $m$에서 $P_{m+1}(z) = z\,P_m(z + 1)$임을 $m$에 대한 귀납법으로 보인다. $m = 0$이면 두 쪽이 모두 $z(z + 1)$이다. $m$에서 성립하면 [[complex-factor-theorem|복소 인수 정리와 인수분해]]의 (1)의 (i)에 의해
$$
\begin{aligned}
&P_{m+2}(z) \\
&\ = P_{m+1}(z)\,(z + m + 2) \\
&\ = z\,P_m(z + 1) \\
&\qquad \cdot \bigl((z + 1) + m + 1\bigr) \\
&\ = z\,P_{m+1}(z + 1)
\end{aligned}
$$
이다.

**2단계: (1)의 (i).** $m$에 대한 귀납법으로, $\mathbb{H}_0$의 모든 $s$에서 (i)이 성립함을 보인다. $J = (0, 1]$이라 하고, $w(v) = v^s/s$로 정한 함수를 $w : J \to \mathbb{C}$라 하자. [[calculus-of-complex-powers|양수의 복소 거듭제곱의 미분과 적분]]의 (2)에 의해 $w$는 연속미분가능하고 $w'(v) = v^{s-1}$이다. $|w(v)| = v^\sigma/|s|$이고 $\sigma > 0$이므로, [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (3)과 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (9)의 (ii)에 의해 $w$의 왼쪽 끝값은 $0$이다.

$m = 0$일 때: [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (4)에 의해 $\int_J v^{s-1}\,dv = w(1) - 0 = 1/s$이고, 이것이 $0!/P_0(s)$이다.

$m$에서 $\mathbb{H}_0$의 모든 점에 대해 성립한다고 하자. $u(v) = (1 - v)^{m+1}$은 연속미분가능하고 $u'(v) = -(m + 1)(1 - v)^m$이다. $J$에서 $|u(v)w(v)| \le |w(v)|$이므로 $uw$의 왼쪽 끝값은 $0$이고, 오른쪽 끝값은 $u(1)w(1) = 0$이다. $s + 1 \in \mathbb{H}_0$이므로 귀납 가정에 의해 $u'(v)w(v) = -\frac{m + 1}{s}(1 - v)^m v^{(s + 1) - 1}$의 이상적분은 수렴한다. [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (5)와 1단계에 의해
$$
\begin{aligned}
&\int_J (1 - v)^{m+1}\,v^{s-1}\,dv \\
&\quad = -\int_J u'w \\
&\quad = \frac{m + 1}{s} \cdot \frac{m!}{P_m(s + 1)} \\
&\quad = \frac{(m + 1)!}{P_{m+1}(s)}
\end{aligned}
$$
이다.

**3단계: (1)의 (ii).** $f(v) = (1 - v)^n v^{s-1}$로 정한 함수를 $f : (0, 1] \to \mathbb{C}$라 하자. $\frac{t}{n} \in (0, 1]$인 것은 정확히 $t \in (0, n]$일 때이다. [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (2)를 $1/n$배에 쓰면, $f$의 이상적분이 수렴하므로 $(0, n]$ 위의 $f(t/n)$의 이상적분도 수렴하고 $\int_0^1 f = \frac{1}{n}\int_0^n f(t/n)\,dt$이다. [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (3)의 (ii)에 의해 $f(t/n) = (1 - t/n)^n\,t^{s-1}\,n^{1-s}$이다. 따라서 (i)에서 $m = n$으로 두면
$$
\begin{aligned}
&\int_0^n \Bigl(1 - \frac{t}{n}\Bigr)^n t^{s-1}\,dt \\
&\quad = n^{s-1} \cdot n \cdot \frac{n!}{P_n(s)} \\
&\quad = \frac{n!\,n^s}{P_n(s)}
\end{aligned}
$$
이다. $\mathsf{G}_n(s) = P_n(s)\,n^{-s}/n!$이고 $P_n(s) \ne 0$이므로 $\mathsf{G}_n(s) \ne 0$이고 오른쪽은 $1/\mathsf{G}_n(s)$이다.

**4단계: 실수의 부등식.** $n$이 자연수이고 $0 \le t \le n$이면
$$
\begin{aligned}
0 &\le \exp(-t) - \Bigl(1 - \frac{t}{n}\Bigr)^n \\
&\le \frac{t^2\exp(-t)}{n}
\end{aligned}
$$
임을 보인다. 왼쪽 부등식은 [[exponential-and-power-squeeze|지수함수를 거듭제곱으로 끼우기]]의 (1)의 (i)이다. 같은 항목의 (1)의 (ii)에 의해 $(1 + t/n)^n \le \exp(t)$, 곧 $\exp(-t)(1 + t/n)^n \le 1$이고 $(1 - t/n)^n \ge 0$이므로
$$
\begin{aligned}
&\Bigl(1 - \frac{t}{n}\Bigr)^n \\
&\ \ge \Bigl(1 - \frac{t}{n}\Bigr)^n \Bigl(1 + \frac{t}{n}\Bigr)^n \\
&\qquad \cdot \exp(-t) \\
&\ = \Bigl(1 - \frac{t^2}{n^2}\Bigr)^n \exp(-t)
\end{aligned}
$$
이다. $t < n$이면 $-t^2/n^2 > -1$이므로 [[bernoulli-inequality|베르누이 부등식]]에 의해 $(1 - t^2/n^2)^n \ge 1 - t^2/n$이다. $t = n$이면 왼쪽은 $0$, 오른쪽은 $1 - n \le 0$이므로 역시 성립한다. 따라서 $(1 - t/n)^n \ge (1 - t^2/n)\exp(-t)$이고, 이것이 오른쪽 부등식이다.

**5단계: (2).** $n$을 자연수라 하자. $t^{s-1}\exp(-t)$의 $(0, \infty)$ 위의 이상적분은 수렴하므로, [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (7)을 $p = n$에 쓰고 3단계의 등식을 빼면
$$
\begin{aligned}
&\Gamma(s) - \frac{1}{\mathsf{G}_n(s)} \\
&\quad = \int_0^n \Bigl(\exp(-t) \\
&\qquad\qquad - \Bigl(1 - \frac{t}{n}\Bigr)^n\Bigr)\,t^{s-1}\,dt \\
&\qquad + \int_n^\infty t^{s-1}\exp(-t)\,dt
\end{aligned}
$$
이다. 두 피적분함수의 절댓값은 모두 $\frac{1}{n}\,t^{\sigma+1}\exp(-t)$ 이하이다. 앞의 것은 4단계와 $|t^{s-1}| = t^{\sigma-1}$에서 나온다. 뒤의 것은 $t \ge n \ge 1$이면 $t^2/n \ge t \ge 1$이기 때문이다. $t^{\sigma+1}\exp(-t)$의 $(0, \infty)$ 위의 이상적분은 수렴하고 값이 $\Gamma(\sigma + 2)$이므로, [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (6)의 (i)을 $(0, n]$과 $[n, \infty)$에 쓰고 (7)로 다시 더하면
$$
\begin{aligned}
&\Bigl|\Gamma(s) - \frac{1}{\mathsf{G}_n(s)}\Bigr| \\
&\quad \le \frac{1}{n} \int_0^n t^{\sigma+1}\exp(-t)\,dt \\
&\qquad + \frac{1}{n} \int_n^\infty t^{\sigma+1}\exp(-t)\,dt \\
&\quad = \frac{\Gamma(\sigma + 2)}{n}
\end{aligned}
$$
이다.

**6단계: (3).** $\Gamma(\sigma + 2)/n$은 $0$으로 수렴하므로([[basic-limits|기본적인 극한]]의 (2)) (2)와 [[squeeze-lemma|조임 정리]]의 (1), [[convergence-of-complex-sequences|복소수열의 수렴]]의 (1)에 의해 $(1/\mathsf{G}_n(s))$는 $\Gamma(s)$로 수렴한다. $(\mathsf{G}_n(s))$는 $\mathsf{G}(s)$로 수렴한다. [[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (2)에 의해 두 열의 항별 곱은 $\Gamma(s)\,\mathsf{G}(s)$로 수렴하는데, 그 모든 항은 $1$이다. 극한은 하나뿐이므로 $\Gamma(s)\,\mathsf{G}(s) = 1$이다. 나머지는 이 등식과 $1/\mathsf{G}_n(s) = n!\,n^s/P_n(s)$에서 나온다.
:::

## 예시와 반례

:::example[$s = 1$과 $s = 1/2$에서의 어림]
$s = 1$이면 $1/\mathsf{G}_n(1) = n!\,n/(n + 1)! = n/(n + 1)$이고 $\Gamma(1) = 1$입니다. 차는 $1/(n + 1)$이고, (2)가 주는 상계는 $\Gamma(3)/n = 2/n$입니다. (2)의 상계를 실제 차로 나눈 비는 $2 + 2/n$입니다.

$s = 1/2$이고 $n = 4$이면
$$
\begin{aligned}
\mathsf{G}_4(1/2) &= \frac{\frac{1}{2} \cdot \frac{3}{2} \cdot \frac{5}{2} \cdot \frac{7}{2} \cdot \frac{9}{2}}{4!\,\sqrt{4}} \\
&= \frac{945}{1536}
\end{aligned}
$$
이므로 $1/\mathsf{G}_4(1/2) = 1536/945 \approx 1.625$입니다. $\Gamma(1/2) = \sqrt{\pi} \approx 1.772$와의 차는 약 $0.147$이고, (2)의 상계 $\Gamma(5/2)/4 = 3\sqrt{\pi}/16 \approx 0.332$보다 작습니다([[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 (2)).
:::

:::counterexample[적분은 발산하고 $1/\mathsf{G}(s)$는 있는 $s = -1/2$]
$\mathsf{G}$는 $\mathbb{C}$ 전체에서 정해지므로 $1/\mathsf{G}(s)$는 $\mathbb{H}_0$ 밖에서도 뜻이 있을 수 있습니다. [[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 (4)의 (i)에 의해 $\mathsf{G}(-1/2) = -\frac{1}{2}\,\mathsf{G}(1/2) = -1/(2\sqrt{\pi})$이므로 $1/\mathsf{G}(-1/2) = -2\sqrt{\pi}$입니다. 그러나 $\int_0^\infty t^{-3/2}\exp(-t)\,dt$는 [[gamma-function|감마함수]]의 (2)에 의해 발산합니다. 피적분함수가 양수이니 음수 $-2\sqrt{\pi}$가 그 적분의 값일 수도 없습니다. 이 정리의 등식은 $s \in \mathbb{H}_0$에서만 적분에 관한 말입니다.
:::

## 확인 질문

:::check[$(1 - v)^3/\sqrt{v}$의 적분]
$\int_0^1 (1 - v)^3\,v^{-1/2}\,dv$를 구하십시오.

**답.** $v^{-1/2} = v^{s-1}$이려면 $s = 1/2$입니다. (1)의 (i)에서 $m = 3$으로 두면
$$
\begin{aligned}
\frac{3!}{\frac{1}{2} \cdot \frac{3}{2} \cdot \frac{5}{2} \cdot \frac{7}{2}} &= \frac{6 \cdot 16}{105} \\
&= \frac{32}{35}
\end{aligned}
$$
입니다.
:::

:::check[(2)의 상계에 $\operatorname{Re} s$가 아니라 $\operatorname{Re} s + 2$가 들어가는 까닭은 무엇입니까?]
$\Gamma(s)$의 피적분함수의 절댓값은 $t^{\operatorname{Re} s - 1}\exp(-t)$입니다. 상계에는 왜 $\Gamma(\operatorname{Re} s + 2)$가 나옵니까?

**답.** $\exp(-t)$와 $(1 - t/n)^n$의 차를 $\exp(-t)/n$의 상수배로 누를 수 없고 $t^2$이 붙기 때문입니다. $t$가 $\sqrt{n}$보다 훨씬 크면 $(1 - t/n)^n$은 $\exp(-t)$에 견주어 아주 작아질 수 있습니다. 예컨대 $t = n$이면 $(1 - t/n)^n = 0$이라 차가 $\exp(-t)$ 자신입니다. 그래서 $t^{\operatorname{Re} s - 1}$에 $t^2$이 곱해진 $t^{\operatorname{Re} s + 1}\exp(-t)$를 적분하게 되고, 그 값이 $\Gamma(\operatorname{Re} s + 2)$입니다.
:::
