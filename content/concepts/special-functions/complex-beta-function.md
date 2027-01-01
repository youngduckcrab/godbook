---
title: 복소 변수의 베타 함수
title_en: The Beta Function of Complex Variables
aliases: [베타 적분, 오일러의 제1종 적분, "beta function", "beta integral", "Euler integral of the first kind"]
kind: theorem
field: special-functions
msc: ["33B15"]
level: undergrad
summary: "실수부가 양수인 복소수 a, b 에서 u^(a − 1)(1 − u)^(b − 1) 을 0 부터 1 까지 적분한 베타 함수를 정한다. 대칭과 점화식을 보이고, 점화식을 되풀이한 뒤 극한을 잡아 Beta(a, b) = Γ(a)Γ(b)/Γ(a + b) 를 이중적분 없이 증명한다. 양의 실수에서는 이미 정한 베타 함수와 같다."
requires: [complex-number, complex-field, modulus-of-complex-number, right-half-plane, complex-power-of-a-positive-real, calculus-of-complex-powers, derivative-of-complex-valued-function, improper-integral-of-complex-valued-function, improper-integral-on-open-interval, calculus-of-complex-valued-improper-integrals, p-integrals, real-power, limits-of-exponential-logarithm-and-powers, rising-factorial, gamma-limit-product, extended-gamma-function, complex-gamma-function, gamma-function, zeros-of-reciprocal-gamma, limits-of-improper-integrals, exponential-and-power-squeeze, natural-logarithm, complex-exponential-function, exponential-function, uniform-convergence, limit-laws-for-complex-sequences, factorial-from-zero, gamma-and-beta-densities, complex-derivative, complex-derivative-rules, euler-sine-product-and-reflection-formula, periodicity-of-trigonometric-functions]
proof: full
sources:
  - ref: petronilho-orthogonal-polynomials
    loc: "9장 1절 The gamma and beta functions, 정의 9.2, 식 (9.10), (9.11), p.118; 정리 9.2 와 그 증명, 식 (9.12)–(9.21), p.118–119"
    checked: original
    note: "정의와 대칭, (3)의 점화식, (4)의 등식이 모두 이 출처에 있고, 점화식을 되풀이해 극한을 잡는 (4)의 증명의 길도 출처의 것이다. 출처는 적분의 극한 (9.19)를 르베그의 지배 수렴 정리로 얻는 것을 연습문제 1 로 둔다. 이 항목은 이상적분과 극한의 순서에 관한 정리를 쓰고, 그 가정인 닫힌구간 위의 고른 수렴을 로그의 어림으로 확인한다. 출처는 감마함수를 곱의 극한으로 정의하므로 이 증명에서 감마함수의 적분 표시까지 함께 얻는다. 이 항목은 감마함수의 두 정의가 같다는 것을 이미 알고 시작한다. 출처는 베타 함수를 해석적 연장으로 더 넓히지만 이 항목은 적분이 수렴하는 범위에서만 정한다."
  - ref: mathlib4-special-functions
    loc: "Complex.betaIntegral_convergent, Mathlib/Analysis/SpecialFunctions/Gamma/Beta.lean:76; betaIntegral_symm, Beta.lean:88; betaIntegral_eval_one_right, Beta.lean:93; Gamma_mul_Gamma_eq_betaIntegral, Beta.lean:122; betaIntegral_recurrence, Beta.lean:140; betaIntegral_eval_nat_add_one_right, Beta.lean:197; betaIntegral_eq_Gamma_mul_div, Beta.lean:547"
    checked: original
    note: "차례로 (1)의 수렴, (2)의 두 등식, (4)의 곱으로 쓴 꼴, (3)의 부분적분 등식, 확인 질문 '자연수에서의 베타 함수'의 첫 등식, (4)의 몫으로 쓴 꼴에 대응한다. 출처는 (4)를 두 감마 적분의 합성곱을 계산해 증명한다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 경계에서 거짓이던 설명 문장 둘, 표시말이 제목과 다른 링크 다섯, 빠진 근거와 연습문제와의 겹침 메모를 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
복소수와 $\operatorname{Re}$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 오른쪽 반평면 $\mathbb{H}_0 = \{s \in \mathbb{C} : 0 < \operatorname{Re} s\}$은 [[right-half-plane|오른쪽 반평면]]의 것이다. 양수의 복소 거듭제곱은 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]], $(0, 1)$ 위의 이상적분과 그 절대수렴은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 것이다. $\mathbb{H}_0$ 위의 $\Gamma$는 [[complex-gamma-function|복소 감마함수]], 정함수 $\mathsf{G}$는 [[gamma-limit-product|감마함수의 역수를 만드는 극한]], 올림 계승 $a^{\overline{n}}$은 [[rising-factorial|올림 계승]], 정칙함수는 [[complex-derivative|복소 미분]]의 것이다.

**베타 함수.** $a$, $b \in \mathbb{H}_0$이면 아래 (1)에 의해 $(0, 1)$ 위의 다음 이상적분이 절대수렴한다. 그 값을
$$
\operatorname{Beta}(a, b) = \int_0^1 u^{a-1}(1 - u)^{b-1}\,du
$$
로 쓰고, 이것으로 정한 함수를 (복소 변수의) **베타 함수**(beta function)라 한다. 양의 실수에서 이미 정한 베타 함수와 같은 기호를 쓰는 것은 아래 (5)의 (i)에 의해 두 값이 같기 때문이다. $\operatorname{Re} a \le 0$이거나 $\operatorname{Re} b \le 0$이면 $\operatorname{Beta}(a, b)$를 정의하지 않는다.

다음이 성립한다. 아래에서 $a$, $b \in \mathbb{H}_0$이다.

1. (수렴) $u$에서의 값이 $u^{a-1}(1 - u)^{b-1}$인 함수 $(0, 1) \to \mathbb{C}$는 연속이고, 그 이상적분은 절대수렴하며
   $$
   |\operatorname{Beta}(a, b)| \le \operatorname{Beta}(\operatorname{Re} a, \operatorname{Re} b)
   $$
   이다.
2. (대칭) $\operatorname{Beta}(a, b) = \operatorname{Beta}(b, a)$이고 $\operatorname{Beta}(a, 1) = \frac{1}{a}$이다.
3. (**점화식**) $a\,\operatorname{Beta}(a, b + 1) = b\,\operatorname{Beta}(a + 1, b)$이고
   $$
   \begin{aligned}
   \operatorname{Beta}(a, b + 1) &= \frac{b}{a + b}\,\operatorname{Beta}(a, b), \\
   \operatorname{Beta}(a + 1, b) &= \frac{a}{a + b}\,\operatorname{Beta}(a, b)
   \end{aligned}
   $$
   이다. 따라서 $0$ 이상인 모든 정수 $n$에서
   $$
   \begin{aligned}
   &\operatorname{Beta}(a, b) \\
   &\quad = \frac{(a + b)^{\overline{n}}}{b^{\overline{n}}}\,\operatorname{Beta}(a, b + n)
   \end{aligned}
   $$
   이다.
4. (**감마함수로 쓰기**)
   $$
   \begin{aligned}
   \operatorname{Beta}(a, b) &= \Gamma(a)\,\Gamma(b)\,\mathsf{G}(a + b) \\
   &= \frac{\Gamma(a)\,\Gamma(b)}{\Gamma(a + b)}
   \end{aligned}
   $$
   이다. 특히 $\operatorname{Beta}(a, b) \ne 0$이다.
5. (실수에서의 값과 정칙성)
   - (i) $a$와 $b$가 양의 실수이면 $\operatorname{Beta}(a, b)$는 [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 베타 함수의 값과 같다.
   - (ii) $b \in \mathbb{H}_0$을 고정하면, $a$에서의 값이 $\operatorname{Beta}(a, b)$인 함수 $\mathbb{H}_0 \to \mathbb{C}$는 정칙함수이다. $a$를 고정하고 $b$의 함수로 보아도 같다.
:::

:::english
Complex numbers and $\operatorname{Re}$ are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ and the convention for writing real numbers in the place of complex numbers those of the entry on the field of complex numbers, the absolute value that of the entry on the modulus, and the right half-plane $\mathbb{H}_0 = \{s \in \mathbb{C} : 0 < \operatorname{Re} s\}$ that of the entry on right half-planes. Complex powers of positive numbers are those of the entry on complex powers of a positive real, and improper integrals on $(0, 1)$ and their absolute convergence those of the entry on improper integrals of complex-valued functions. $\Gamma$ on $\mathbb{H}_0$ is that of the entry on the complex gamma function, the entire function $\mathsf{G}$ that of the entry on the limit giving the reciprocal of the gamma function, the rising factorial $a^{\overline{n}}$ that of the entry on rising factorials, and holomorphic functions those of the entry on the complex derivative.

**Beta function.** If $a$, $b \in \mathbb{H}_0$, the following improper integral on $(0, 1)$ converges absolutely by (1) below. We write its value as
$$
\operatorname{Beta}(a, b) = \int_0^1 u^{a-1}(1 - u)^{b-1}\,du
$$
and call the function so defined the beta function (of complex variables). The same symbol is used as for the beta function already defined at positive real numbers, because the two values agree by (5)(i) below. If $\operatorname{Re} a \le 0$ or $\operatorname{Re} b \le 0$, $\operatorname{Beta}(a, b)$ is not defined.

The following hold. Below, $a$, $b \in \mathbb{H}_0$.

1. (Convergence) The function $(0, 1) \to \mathbb{C}$ with value $u^{a-1}(1 - u)^{b-1}$ at $u$ is continuous, its improper integral converges absolutely, and
   $$
   |\operatorname{Beta}(a, b)| \le \operatorname{Beta}(\operatorname{Re} a, \operatorname{Re} b) .
   $$
2. (Symmetry) $\operatorname{Beta}(a, b) = \operatorname{Beta}(b, a)$ and $\operatorname{Beta}(a, 1) = \frac{1}{a}$.
3. (Recurrence) $a\,\operatorname{Beta}(a, b + 1) = b\,\operatorname{Beta}(a + 1, b)$ and
   $$
   \begin{aligned}
   \operatorname{Beta}(a, b + 1) &= \frac{b}{a + b}\,\operatorname{Beta}(a, b), \\
   \operatorname{Beta}(a + 1, b) &= \frac{a}{a + b}\,\operatorname{Beta}(a, b) .
   \end{aligned}
   $$
   Hence for every integer $n$ at least $0$
   $$
   \begin{aligned}
   &\operatorname{Beta}(a, b) \\
   &\quad = \frac{(a + b)^{\overline{n}}}{b^{\overline{n}}}\,\operatorname{Beta}(a, b + n) .
   \end{aligned}
   $$
4. (In terms of the gamma function)
   $$
   \begin{aligned}
   \operatorname{Beta}(a, b) &= \Gamma(a)\,\Gamma(b)\,\mathsf{G}(a + b) \\
   &= \frac{\Gamma(a)\,\Gamma(b)}{\Gamma(a + b)} .
   \end{aligned}
   $$
   In particular $\operatorname{Beta}(a, b) \ne 0$.
5. (Values at real numbers and holomorphy)
   - (i) If $a$ and $b$ are positive real numbers, $\operatorname{Beta}(a, b)$ equals the value of the beta function of the entry on gamma and beta densities.
   - (ii) For fixed $b \in \mathbb{H}_0$, the function $\mathbb{H}_0 \to \mathbb{C}$ with value $\operatorname{Beta}(a, b)$ at $a$ is holomorphic. The same holds as a function of $b$ for fixed $a$.
:::

## 직관

$u^{a-1}$은 $0$ 쪽에서, $(1 - u)^{b-1}$은 $1$ 쪽에서 커질 수 있습니다. 두 지수의 실수부가 모두 $-1$보다 크면 두 끝의 넓이가 유한하고, 그것이 $\operatorname{Re} a > 0$, $\operatorname{Re} b > 0$이라는 조건입니다.

베타 함수가 감마함수 셋으로 쓰인다는 것은 흔히 두 감마 적분을 곱한 이중적분의 변수를 바꾸어 보입니다. 여기서는 변수 하나로 끝냅니다. 점화식을 $n$번 쓰면 $b$가 $b + n$으로 커지고, $(1 - u)^{b+n-1}$은 $u$가 $0$에 아주 가까운 곳에서만 살아남습니다. 그곳을 $u = t/n$으로 확대해 보면 $(1 - t/n)^{n}$이 $\exp(-t)$로 다가가므로 적분은 $\Gamma(a)$의 적분이 됩니다. 앞에 붙은 올림 계승의 몫은 $\Gamma(b)$와 $\Gamma(a + b)$의 극한식을 이룹니다.

(4)의 첫째 꼴에는 나눗셈이 없습니다. 매개변수를 움직이며 쓸 때에는 정함수 $\mathsf{G}$로 쓴 이 꼴이 편합니다.

## 증명

:::idea
부분적분으로 $b$를 $1$만큼 올리는 점화식을 얻고 $n + 1$번 되풀이한다. $u = t/n$으로 치환하면 앞의 계수는 $\mathsf{G}_n(a + b)/\mathsf{G}_n(b)$가 되고 적분은 $\int_0^n t^{a-1}(1 - t/n)^{n+b}\,dt$가 된다. $t^{\operatorname{Re} a - 1}\exp(-t)$가 피적분함수를 누르므로 극한을 적분 안에서 잡는다.
:::

:::hint
$u^{a-1}(1 - u)^{b-1} = u^{a-1}(1 - u)^{b-1}\bigl(u + (1 - u)\bigr)$으로 쓰면 $\operatorname{Beta}(a, b)$는 어떤 두 값의 합인가?
:::

:::hint
$0 < t < n$이면 $(1 - t/n)^{n+b}\exp(t) = \exp(w)$이고 $w = (n + b)\ln(1 - t/n) + t$이다. $n$이 클 때 $|w|$를 $[c, d]$에서 누른다.
:::

:::proof
$\sigma = \operatorname{Re} a$, $\tau = \operatorname{Re} b$로 두고 $f(u) = u^{a-1}(1 - u)^{b-1}$이라 하자. 두 수 $\sigma$, $\tau$는 양수이다.

**1단계: (1).** [[calculus-of-complex-powers|양수의 복소 거듭제곱의 미분과 적분]]의 (2)와 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (1), (5), (6)에 의해 $f$는 연속미분가능하고 연속이다. [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (2)에 의해 $|f(u)| = u^{\sigma-1}(1 - u)^{\tau-1}$이다.

$c$가 실수이고 $\frac{1}{2} \le x \le 1$이면 $x^c \le 1 + 2^{-c}$이다. [[real-power]]의 (6)의 (ii)에 의해, $c \ge 0$이면 $x^c \le 1$이고 $c < 0$이면 $x^c \le (1/2)^c = 2^{-c}$이기 때문이다. 이것을 $1 - u$와 $u$에 쓰면
$$
\begin{aligned}
&|f(u)| \le (1 + 2^{1-\tau})\,u^{\sigma-1} \\
&\qquad \text{($0 < u \le \tfrac{1}{2}$일 때)}, \\
&|f(u)| \le (1 + 2^{1-\sigma})\,(1 - u)^{\tau-1} \\
&\qquad \text{($\tfrac{1}{2} \le u < 1$일 때)}
\end{aligned}
$$
이다. $1 - \sigma < 1$이고 $1 - \tau < 1$이므로 [[p-integrals|p-적분]]의 (2)에 의해 $u^{\sigma-1}$과 $u^{\tau-1}$의 $(0, \frac{1}{2}]$ 위의 이상적분은 수렴하고, [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (2)를 $1 - u$에 쓰면 $(1 - u)^{\tau-1}$의 $[\frac{1}{2}, 1)$ 위의 이상적분도 수렴한다. [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (6)의 (i)과 (7)에 의해 $f$의 이상적분은 절대수렴하고
$$
\begin{aligned}
\Bigl|\int_0^1 f\Bigr| &\le \int_0^1 |f| \\
&= \int_0^1 u^{\sigma-1}(1 - u)^{\tau-1}\,du
\end{aligned}
$$
이다. 오른쪽은 $\operatorname{Beta}(\sigma, \tau)$이다.

**2단계: (2).** [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (2)를 $m = -1$, $k = 1$로 쓰면 $1 - u \in (0, 1)$인 것은 정확히 $u \in (0, 1)$일 때이므로 첫 등식이 나온다. $b = 1$이면 $f(u) = u^{a-1}$이고, 이것은 $h(u) = u^a/a$의 도함수이다. $|h(u)| = u^\sigma/|a|$이므로 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (3)과 이상적분의 (9)의 (ii)에 의해 $h$의 왼쪽 끝값은 $0$이고, $h$는 $\mathbb{R}_{>0}$에서 연속이므로 오른쪽 끝값은 $h(1) = 1/a$이다. 치환과 부분적분의 (4)에 의해 $\operatorname{Beta}(a, 1) = 1/a$이다.

**3단계: (3).** $(0, 1)$에서 $p(u) = u^a$, $q(u) = (1 - u)^b$로 두자. 둘은 연속미분가능하고 $p'(u) = a\,u^{a-1}$, $q'(u) = -b\,(1 - u)^{b-1}$이다. $0 < u < 1$에서 $|p(u)q(u)| = u^\sigma(1 - u)^\tau$이고 이 값은 $u^\sigma$ 이하이며 $(1 - u)^\tau$ 이하이므로 $pq$의 두 끝값은 모두 $0$이다. $a + 1$, $b + 1 \in \mathbb{H}_0$이므로 (1)에 의해 $pq'$과 $p'q$의 이상적분은 수렴하고, 치환과 부분적분의 (5)에 의해
$$
-b\,\operatorname{Beta}(a + 1, b) = -a\,\operatorname{Beta}(a, b + 1)
$$
이다. 이것이 첫 등식이다. 또 $f(u) = u\,f(u) + (1 - u)f(u)$를 적분하면
$$
\begin{aligned}
\operatorname{Beta}(a, b) &= \operatorname{Beta}(a + 1, b) \\
&\qquad + \operatorname{Beta}(a, b + 1)
\end{aligned}
$$
이다. 양변에 $b$를 곱하고 첫 등식을 쓰면 $b\,\operatorname{Beta}(a, b) = (a + b)\,\operatorname{Beta}(a, b + 1)$이고, $a$를 곱하면 $a\,\operatorname{Beta}(a, b) = (a + b)\,\operatorname{Beta}(a + 1, b)$이다. $\operatorname{Re}(a + b) > 0$이므로 $a + b \ne 0$이고, 나누면 진술의 두 점화식이 나온다.

되풀이한 식은 $n$에 대한 귀납법으로 보인다. $n = 0$이면 두 쪽이 같다. $n$에서 성립하면 $b + n \in \mathbb{H}_0$이므로 $\operatorname{Beta}(a, b + n) = \frac{a + b + n}{b + n}\operatorname{Beta}(a, b + n + 1)$을 넣고 [[rising-factorial|올림 계승]]의 (1)을 쓴다. $\mathbb{H}_0$은 $0$ 이하의 정수를 갖지 않으므로 같은 항목의 (3)에 의해 분모는 $0$이 아니다.

**4단계: (4)의 유한 단계.** $n$을 자연수라 하고 (3)의 되풀이한 식에서 $n$ 자리에 $n + 1$을 넣자. [[rising-factorial|올림 계승]]의 (6)에 의해 $(a + b)^{\overline{n+1}} = n!\,n^{a+b}\,\mathsf{G}_n(a + b)$이고 $b^{\overline{n+1}} = n!\,n^b\,\mathsf{G}_n(b) \ne 0$이다. 또 일차 치환 $u = t/n$에 의해
$$
\begin{aligned}
&\operatorname{Beta}(a, b + n + 1) \\
&\quad = \int_0^1 u^{a-1}(1 - u)^{b+n}\,du \\
&\quad = \frac{1}{n} \int_0^n \Bigl(\frac{t}{n}\Bigr)^{a-1}\Bigl(1 - \frac{t}{n}\Bigr)^{n+b}\,dt \\
&\quad = n^{-a} \int_0^n t^{a-1}\Bigl(1 - \frac{t}{n}\Bigr)^{n+b}\,dt
\end{aligned}
$$
이다. 뒤의 두 적분은 $(0, n)$ 위의 이상적분이다. 따라서
$$
\begin{aligned}
&\operatorname{Beta}(a, b) \\
&\quad = \frac{\mathsf{G}_n(a + b)}{\mathsf{G}_n(b)} \\
&\qquad \cdot \int_0^n t^{a-1}\Bigl(1 - \frac{t}{n}\Bigr)^{n+b}\,dt
\end{aligned}
$$
이다.

**5단계: 누르는 함수.** $0 < t < n$이면 $f_n(t) = t^{a-1}(1 - t/n)^{n+b}$, $t \ge n$이면 $f_n(t) = 0$으로 함수 $f_n : (0, \infty) \to \mathbb{C}$를 정하고
$$
\begin{aligned}
g(t) &= t^{\sigma-1}\exp(-t), \\
F(t) &= t^{a-1}\exp(-t)
\end{aligned}
$$
로 두자. $0 < t < n$이면 $0 < 1 - \frac{t}{n} < 1$이므로, $\tau > 0$과 [[exponential-and-power-squeeze|지수함수를 거듭제곱으로 끼우기]]의 (1)의 (i)에 의해
$$
\begin{aligned}
|f_n(t)| &= t^{\sigma-1}\Bigl(1 - \frac{t}{n}\Bigr)^{n+\tau} \\
&\le t^{\sigma-1}\Bigl(1 - \frac{t}{n}\Bigr)^{n} \\
&\le g(t)
\end{aligned}
$$
이다. $t \ge n$이면 왼쪽이 $0$이므로 역시 $|f_n(t)| \le g(t)$이다. [[gamma-function|감마함수]]의 (1)에 의해 $g$의 $(0, \infty)$ 위의 이상적분은 수렴한다.

$f_n$은 연속이다. $n$이 아닌 점에서는 식에서 바로 나오고, $0 < t < n$이면 위의 첫 줄에서 $n + \tau > 1$이므로 $|f_n(t)| \le t^{\sigma-1}(1 - \frac{t}{n})$이며 $t$가 $n$으로 다가갈 때 오른쪽은 $0$으로 가므로 $n$에서도 연속이다. 이상적분의 (6)의 (i)과 (7)에 의해 $\int_0^\infty f_n$은 $(0, n]$ 위의 이상적분과 같다. [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 (4)를 실수부와 허수부에 쓰면 이것은 $(0, n)$ 위의 이상적분과 같으므로, 4단계의 적분은 $\int_0^\infty f_n$이다.

**6단계: 닫힌구간 위의 고른 수렴.** $0 < c < d$라 하고, $n \ge 2d$인 자연수 $n$과 $[c, d]$의 점 $t$를 잡자. $0 < \frac{t}{n} \le \frac{1}{2}$이고
$$
\begin{aligned}
f_n(t) &= F(t)\exp(w_n), \\
w_n &= (n + b)\ln\Bigl(1 - \frac{t}{n}\Bigr) + t
\end{aligned}
$$
이다. [[natural-logarithm|자연로그]]의 (6)에 의해
$$
-\frac{t}{n - t} \le \ln\Bigl(1 - \frac{t}{n}\Bigr) \le -\frac{t}{n}
$$
이다. 왼쪽 끝은 $1 - \bigl(1 - \frac{t}{n}\bigr)^{-1}$이다. $n$을 곱하고 $t$를 더하면 $-\frac{t^2}{n - t} \le n\ln(1 - \frac{t}{n}) + t \le 0$이고, $n - t \ge \frac{n}{2}$이므로
$$
\begin{aligned}
|w_n| &\le \frac{t^2}{n - t} + |b|\,\frac{t}{n - t} \\
&\le \frac{2d^2 + 2|b|d}{n}
\end{aligned}
$$
이다. 오른쪽을 $\delta_n$이라 하자. [[complex-exponential-function|복소 지수함수]]의 (5)와 [[exponential-function]]의 (2)에 의해 $|\exp(w_n) - 1| \le \exp(|w_n|) - 1 \le \exp(\delta_n) - 1$이고, [[real-power]]의 (6)의 (ii)에 의해 $|F(t)| \le t^{\sigma-1} \le c^{\sigma-1} + d^{\sigma-1}$이다. 따라서
$$
\begin{aligned}
&|f_n(t) - F(t)| \\
&\quad \le (c^{\sigma-1} + d^{\sigma-1})\bigl(\exp(\delta_n) - 1\bigr)
\end{aligned}
$$
이다. 오른쪽은 $t$에 따르지 않고, $\delta_n$이 $0$으로 가고 [[exponential-function]]이 연속이며 $\exp(0) = 1$이므로 $n$이 커질 때 $0$으로 수렴한다. [[uniform-convergence|고른 수렴]]의 (4)에 의해 $(f_n)$은 $[c, d]$ 위에서 $F$로 고르게 수렴한다.

**7단계: (4).** 5단계와 6단계에 의해 [[limits-of-improper-integrals|이상적분과 극한의 순서]]의 (2)를 쓸 수 있고
$$
\lim_{n \to \infty} \int_0^\infty f_n = \int_0^\infty F = \Gamma(a)
$$
이다. $b \in \mathbb{H}_0$이므로 [[zeros-of-reciprocal-gamma|감마함수의 역수의 영점]]의 (1)의 (i)에 의해 $\mathsf{G}(b) \ne 0$이고, 모든 $n$에서 $\mathsf{G}_n(b) \ne 0$이다. 4단계의 식의 왼쪽은 $n$에 따르지 않으므로, [[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (2)와 (5)의 (i)에 의해
$$
\operatorname{Beta}(a, b) = \frac{\mathsf{G}(a + b)}{\mathsf{G}(b)}\,\Gamma(a)
$$
이다. [[extended-gamma-function|감마함수의 연장과 극]]의 (1)의 (ii)에 의해 $1/\mathsf{G}(b) = \Gamma(b)$이고 $\mathsf{G}(a + b) = 1/\Gamma(a + b)$이므로 (4)의 두 꼴을 얻는다. 세 인수가 모두 $0$이 아니므로 $\operatorname{Beta}(a, b) \ne 0$이다.

**8단계: (5).** (i) $a$, $b$가 양의 실수이면 [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 (6)에 의해 그 항목의 베타 함수의 값은 실수 $\Gamma(a)\Gamma(b)/\Gamma(a + b)$이다. [[complex-gamma-function|복소 감마함수]]의 (2)에 의해 양의 실수에서 두 감마함수의 값이 같으므로 (4)에서 결론이 나온다. (ii) $\Gamma$는 $\mathbb{H}_0$에서 정칙이고 $\mathsf{G}$는 정함수이므로 [[complex-derivative-rules|복소 미분의 법칙]]의 (1), (2), (5)에 의해 $\Gamma(a)\,\Gamma(b)\,\mathsf{G}(a + b)$는 $a$의 함수로도 $b$의 함수로도 정칙이다.
:::

## 예시와 반례

:::example[$\operatorname{Beta}(3, 2)$]
직접 적분하면
$$
\begin{aligned}
\operatorname{Beta}(3, 2) &= \int_0^1 u^2(1 - u)\,du \\
&= \frac{1}{3} - \frac{1}{4} = \frac{1}{12}
\end{aligned}
$$
입니다. (4)로는 $\frac{\Gamma(3)\,\Gamma(2)}{\Gamma(5)} = \frac{2 \cdot 1}{24} = \frac{1}{12}$입니다.
:::

:::example[$\operatorname{Beta}(1 + i, 1 - i)$]
지수가 실수가 아니어도 값이 실수일 수 있습니다. (4)에 의해 $\operatorname{Beta}(1 + i, 1 - i) = \Gamma(1 + i)\,\Gamma(1 - i)$이고($\Gamma(2) = 1$), $\Gamma(1 + i) = i\,\Gamma(i)$이므로 [[euler-sine-product-and-reflection-formula|사인의 곱과 반사 공식]]의 (3)을 $s = i$에 쓰면
$$
\begin{aligned}
&\operatorname{Beta}(1 + i, 1 - i) \\
&\quad = i \cdot \frac{2\pi i}{\exp(-\pi) - \exp(\pi)} \\
&\quad = \frac{2\pi}{\exp(\pi) - \exp(-\pi)}
\end{aligned}
$$
입니다. 이 값은 약 $0.2720$이고, (1)이 주는 경계 $\operatorname{Beta}(1, 1) = 1$보다 작습니다. 피적분함수 $u^i(1 - u)^{-i}$의 절댓값은 늘 $1$이지만 방향이 돌면서 서로 지웁니다.
:::

:::counterexample[$a = i$, $b = 1$일 때의 적분]
(2)의 $\operatorname{Beta}(a, 1) = 1/a$에서 오른쪽은 $a = i$에서도 정해지지만 왼쪽의 적분은 수렴하지 않습니다. $(0, 1)$에서 $u^{i-1}$은 $h(u) = u^i/i$의 도함수이고, $h(u) = -i\exp(i\ln u)$입니다. 자연수 $k$에 대하여 $u_k = \exp(-\pi k)$로 두면 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $\exp(-i\pi k) = (-1)^k$이므로 $h(u_k) = -i\,(-1)^k$입니다. $u_k$는 $0$으로 가지만 $h(u_k)$는 $i$와 $-i$를 오가므로 $h$의 왼쪽 끝값이 없고, [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (4)에 의해 이상적분은 발산합니다. 이 경우 $\operatorname{Re} a = 0$입니다.
:::

## 확인 질문

:::check[자연수에서의 베타 함수]
$m$, $n$이 $0$ 이상인 정수이고 $a \in \mathbb{H}_0$일 때 $\operatorname{Beta}(a, n + 1)$을 올림 계승으로 나타내고, $\operatorname{Beta}(m + 1, n + 1)$을 계승으로 나타내십시오.

**답.** (4)와 [[rising-factorial|올림 계승]]의 (2)에 의해
$$
\begin{aligned}
\operatorname{Beta}(a, n + 1) &= \frac{\Gamma(a)\,n!}{\Gamma(a + n + 1)} \\
&= \frac{n!}{a^{\overline{n+1}}}
\end{aligned}
$$
입니다. $a = m + 1$이면 $\Gamma(m + 1) = m!$, $\Gamma(m + n + 2) = (m + n + 1)!$이므로 값은 $\frac{m!\,n!}{(m + n + 1)!}$입니다. $m = n = 0$이면 $1$입니다.
:::

:::check[$\operatorname{Beta}(a, b)\,\operatorname{Beta}(a + b, c)$의 대칭]
$a$, $b$, $c \in \mathbb{H}_0$일 때 $\operatorname{Beta}(a, b)\,\operatorname{Beta}(a + b, c)$의 값이 $a$, $b$, $c$의 순서를 바꾸어도 같음을 보이십시오.

**답.** (4)를 두 번 쓰면 $\Gamma(a + b)\,\mathsf{G}(a + b) = 1$이 지워져
$$
\begin{aligned}
&\operatorname{Beta}(a, b)\,\operatorname{Beta}(a + b, c) \\
&\quad = \Gamma(a)\,\Gamma(b)\,\Gamma(c) \\
&\qquad \cdot \mathsf{G}(a + b + c)
\end{aligned}
$$
입니다. 오른쪽은 세 수의 순서에 따르지 않습니다.
:::
