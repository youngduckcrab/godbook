---
title: 감마함수의 역수를 만드는 극한
title_en: The Limit Giving the Reciprocal of the Gamma Function
aliases: [오일러의 극한식의 역수, 함수 𝖦, "Euler's limit formula", "reciprocal gamma function as a limit"]
kind: theorem
field: complex-analysis
msc: ["33B15", "30D20"]
level: undergrad
summary: "자연수 n 에 대하여 𝖦ₙ(s) = s(s + 1)⋯(s + n) n^(−s)/n! 로 정한 정함수의 열이 모든 원판 위에서 고르게 수렴하고 극한 𝖦 가 정함수임을 증명한다. 이웃한 두 항의 관계를 나누지 않는 꼴로 써서 오차를 상수/n 으로 누르고, 𝖦(s) = s𝖦(s + 1), 켤레에 관한 등식, 정수에서의 값을 구한다."
requires: [complex-number, complex-field, modulus-of-complex-number, complex-conjugate, complex-power-of-a-positive-real, complex-factor-theorem, finite-product-of-reals, factorial-from-zero, exponential-function, complex-derivative, locally-uniform-convergence, convergence-of-complex-sequences, complex-derivative-rules, calculus-of-complex-powers, complex-exponential-function, complex-series, absolute-convergence-of-complex-series, natural-logarithm, laws-of-exponential-function, basic-limits, limit-laws-for-complex-sequences, limits-preserve-inequalities, uniform-convergence, weierstrass-convergence-theorem, complex-triangle-inequality, power-of-a-real-number, real-power, central-binomial-coefficient-and-wallis, gamma-of-one-half, cauchy-sequence]
proof: full
sources:
  - ref: perez-marco-riemann-hypothesis
    loc: "1절 Euler transalgebraic world, p.4; 6절 Appendix. Euler's Γ-function, p.52"
    checked: original
    note: "출처는 감마함수를 Re s > 0 에서 적분으로 정의한 뒤, 'The function Γ can also be defined for all s ∈ ℂ as the limit'이라 하고 Γ(s) = lim n^s n!/(s(s + 1)⋯(s + n)) 을 적는다(p.52, p.4 에도 같은 식). 이 항목의 𝖦_n(s) 는 그 식의 극한 안의 수의 역수이다. 역수를 쓰므로 s = 0, −1, −2, … 에서도 정의된다. 출처는 p.4 와 p.52 에서 1/Γ(s) 가 정함수라고 말하고 두 곳 모두 극한의 수렴과 정칙성의 증명은 적지 않는다. (2)와 (3)의 증명은 이 항목이 썼다. 출처의 Γ(1) = 1 과 Γ(s + 1) = sΓ(s) (p.52) 는 (6)의 (ii)와 (4)의 (i)에 대응한다. 이 항목은 𝖦 와 Γ 의 관계를 증명하지 않는다. 출처는 두 곳에서 1/Γ(s) 를 s e^(γs) 와 (1 + s/n)e^(−s/n) 들의 무한곱으로도 적는다(Weierstrass factorization). 이 항목의 𝖦 를 다른 곱으로 쓴 것이고, 이 항목은 그 곱을 쓰지 않는다. 예시 '$s = 1/2$에서의 극한'의 값은 출처 p.52 가 보완 공식에서 얻는 Γ(1/2) = √π 의 역수이다."
  - ref: mathlib4-fourier-gamma
    loc: "Complex.GammaSeq (Mathlib/Analysis/SpecialFunctions/Gamma/Beta.lean:225–228), GammaSeq_add_one_left (Beta.lean:234–244), GammaSeq_tendsto_Gamma (Beta.lean:328–355), Real.GammaSeq 와 Real.GammaSeq_tendsto_Gamma (Beta.lean:489–502), one_div_Gamma_eq_self_mul_one_div_Gamma_add_one (Beta.lean:526–531), differentiable_one_div_Gamma (Beta.lean:533–548)"
    checked: original
    note: "GammaSeq s n 은 n^s·n!/(s(s + 1)⋯(s + n)) 으로 정의되어 있어 𝖦_n(s) 의 역수이다. GammaSeq_add_one_left 는 (1)의 (iii)을 나눗셈으로 쓴 꼴, one_div_Gamma_eq_self_mul_one_div_Gamma_add_one 은 1/Γ(s) = s/Γ(s + 1) 로 (4)의 (i)에 대응하고 s = 0 에서도 성립한다고 주석에 적혀 있다. GammaSeq_tendsto_Gamma 는 점마다의 수렴을 적분으로 정의한 Γ 와 비교해 증명하고, differentiable_one_div_Gamma 는 1/Γ 가 모든 점에서 미분가능하다는 것을 Γ 의 미분가능성과 그 관계식의 귀납으로 증명한다. Real.GammaSeq 는 같은 식을 실수 s 에서 적은 것으로 (1)의 (v)의 실수의 역수이다. 이 항목은 Γ 를 쓰지 않고 이웃한 두 항의 비로 고른 수렴과 정칙성을 함께 얻는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
복소수와 $\operatorname{Re}$는 [[complex-number]], 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 켤레는 [[complex-conjugate]]의 것이다. 자연수 $n$의 복소 거듭제곱 $n^{-s} = \exp(-s\ln n)$은 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]], 복소수의 열의 곱과 빈 곱은 [[complex-factor-theorem|복소 인수 정리와 인수분해]], 실수의 열의 곱은 [[finite-product-of-reals|실수의 유한 곱]], 계승은 [[factorial-from-zero|0부터의 계승]], 실수의 지수함수 $\exp$는 [[exponential-function]]의 것이다. 정함수는 [[complex-derivative|복소 미분]], 국소적으로 고른 수렴은 [[locally-uniform-convergence|국소적으로 고른 수렴]], 복소수열의 극한은 [[convergence-of-complex-sequences|복소수열의 수렴]]의 것이다.

자연수 $n$에 대하여
$$
\mathsf{G}_n(s) = \frac{s(s + 1) \cdots (s + n)}{n!}\, n^{-s}
$$
로 정한 함수를 $\mathsf{G}_n : \mathbb{C} \to \mathbb{C}$라 하자. 여기서 $s(s + 1) \cdots (s + n)$은 $k$번째 항이 $s + k - 1$인 길이 $n + 1$인 열의 곱이다. 다음이 성립한다. 아래에서 $s$는 복소수, $n$은 자연수이다.

1. (유한 단계의 성질)
   - (i) $\mathsf{G}_n$은 정함수이고 $\mathsf{G}_1(s) = s(s + 1)$이다.
   - (ii) $\mathsf{G}_n(s) = 0$인 것은 정확히 $s$가 $0, -1, \dots, -n$ 가운데 하나일 때이다.
   - (iii) $(s + n + 1)\,\mathsf{G}_n(s) = n\,s\,\mathsf{G}_n(s + 1)$이다.
   - (iv) $\overline{\mathsf{G}_n(s)} = \mathsf{G}_n(\overline{s})$이다.
   - (v) $x$가 실수이면 $\mathsf{G}_n(\iota(x))$는 실수 $x(x + 1) \cdots (x + n)\,n^{-x}/n!$을 $\iota$로 옮긴 것이다. $0 < x$이면 이 실수는 양수이다.
2. (이웃한 두 항) $R$이 $0$ 이상인 실수이고 $|s| \le R$이라 하자.
   $$
   \begin{aligned}
   A_R &= 2R + 2R^2 \\
   &\qquad + 2R^2(1 + R)\exp(R), \\
   M_R &= R(R + 1)\exp(A_R)
   \end{aligned}
   $$
   로 둔다.
   - (i) $n \ge 2$이면, $q_n(s) = \bigl(1 + \frac{s}{n}\bigr)\bigl(1 - \frac{1}{n}\bigr)^s$으로 둘 때
     $$
     \begin{gathered}
     \mathsf{G}_n(s) = q_n(s)\,\mathsf{G}_{n-1}(s), \\
     |q_n(s) - 1| \le \frac{A_R}{n^2}
     \end{gathered}
     $$
     이다.
   - (ii) 모든 자연수 $n$에서 $|\mathsf{G}_n(s)| \le M_R$이고, $n \ge 2$이면 $|\mathsf{G}_n(s) - \mathsf{G}_{n-1}(s)| \le A_R M_R / n^2$이다.
3. (**극한 $\mathsf{G}$**) 모든 복소수 $s$에서 복소수열 $(\mathsf{G}_n(s))$는 수렴한다. 이 극한을
   $$
   \mathsf{G}(s) = \lim_{n \to \infty} \mathsf{G}_n(s)
   $$
   로 써서 함수 $\mathsf{G} : \mathbb{C} \to \mathbb{C}$를 정한다.
   - (i) $R$이 $0$ 이상인 실수이고 $|s| \le R$이면 모든 자연수 $n$에서
     $$
     |\mathsf{G}(s) - \mathsf{G}_n(s)| \le \frac{A_R M_R}{n}
     $$
     이고 $|\mathsf{G}(s)| \le M_R$이다.
   - (ii) $(\mathsf{G}_n)$은 $\mathsf{G}$로 국소적으로 고르게 수렴하고, $\mathsf{G}$는 정함수이다.
4. (**관계식**)
   - (i) $\mathsf{G}(s) = s\,\mathsf{G}(s + 1)$이다.
   - (ii) $0$ 이상인 모든 정수 $N$에서
     $$
     \begin{aligned}
     &\mathsf{G}(s) \\
     &\ = s(s + 1) \cdots (s + N - 1) \\
     &\quad\ \cdot \mathsf{G}(s + N)
     \end{aligned}
     $$
     이다. 앞의 곱은 $k$번째 항이 $s + k - 1$인 길이 $N$인 열의 곱이고, $N = 0$이면 빈 곱 $1$이다.
5. (켤레) $\overline{\mathsf{G}(s)} = \mathsf{G}(\overline{s})$이다. 특히 $x$가 실수이면 $\mathsf{G}(\iota(x))$는 실수인 복소수이다.
6. (정수에서의 값) $m$을 $0$ 이상인 정수라 하자.
   - (i) $\mathsf{G}(-m) = 0$이다. 특히 $\mathsf{G}(0) = 0$이다.
   - (ii) $\mathsf{G}(m + 1) = 1/m!$이다. 특히 $\mathsf{G}(1) = 1$이다.

기호 $\mathsf{G}$는 이 극한의 이름이고, 열린집합의 이름으로 쓰는 $G$와 다른 글자이다.
:::

:::english
Complex numbers and $\operatorname{Re}$ are those of the entry on complex numbers, the operations of the field $\mathbb{C}$, the function $\iota$ and the convention for writing real numbers in the place of complex numbers those of the entry on the field of complex numbers, the absolute value that of the entry on the modulus, and conjugates those of the entry on the complex conjugate. The complex power $n^{-s} = \exp(-s\ln n)$ of a natural number $n$ is that of the entry on complex powers of a positive real, products of lists of complex numbers and the empty product those of the entry on the complex factor theorem and factorization, products of lists of real numbers those of the entry on finite products of reals, factorials those of the entry on factorials from zero, and the real exponential function $\exp$ that of the entry on the exponential function. Entire functions are those of the entry on the complex derivative, locally uniform convergence that of the entry on locally uniform convergence, and limits of complex sequences those of the entry on the convergence of complex sequences.

For a natural number $n$ let $\mathsf{G}_n : \mathbb{C} \to \mathbb{C}$ be the function defined by
$$
\mathsf{G}_n(s) = \frac{s(s + 1) \cdots (s + n)}{n!}\, n^{-s} .
$$
Here $s(s + 1) \cdots (s + n)$ is the product of the list of length $n + 1$ whose $k$th term is $s + k - 1$. The following hold. Below, $s$ is a complex number and $n$ is a natural number.

1. (Properties at a finite stage)
   - (i) $\mathsf{G}_n$ is an entire function, and $\mathsf{G}_1(s) = s(s + 1)$.
   - (ii) $\mathsf{G}_n(s) = 0$ exactly when $s$ is one of $0, -1, \dots, -n$.
   - (iii) $(s + n + 1)\,\mathsf{G}_n(s) = n\,s\,\mathsf{G}_n(s + 1)$.
   - (iv) $\overline{\mathsf{G}_n(s)} = \mathsf{G}_n(\overline{s})$.
   - (v) If $x$ is a real number, $\mathsf{G}_n(\iota(x))$ is the image under $\iota$ of the real number $x(x + 1) \cdots (x + n)\,n^{-x}/n!$. If $0 < x$, this real number is positive.
2. (Two neighbouring terms) Let $R$ be a real number at least $0$ and $|s| \le R$. Put
   $$
   \begin{aligned}
   A_R &= 2R + 2R^2 \\
   &\qquad + 2R^2(1 + R)\exp(R), \\
   M_R &= R(R + 1)\exp(A_R) .
   \end{aligned}
   $$
   - (i) If $n \ge 2$ and $q_n(s) = \bigl(1 + \frac{s}{n}\bigr)\bigl(1 - \frac{1}{n}\bigr)^s$, then
     $$
     \begin{gathered}
     \mathsf{G}_n(s) = q_n(s)\,\mathsf{G}_{n-1}(s), \\
     |q_n(s) - 1| \le \frac{A_R}{n^2} .
     \end{gathered}
     $$
   - (ii) $|\mathsf{G}_n(s)| \le M_R$ for every natural number $n$, and $|\mathsf{G}_n(s) - \mathsf{G}_{n-1}(s)| \le A_R M_R / n^2$ if $n \ge 2$.
3. (The limit $\mathsf{G}$) For every complex number $s$ the complex sequence $(\mathsf{G}_n(s))$ converges. Writing the limit as
   $$
   \mathsf{G}(s) = \lim_{n \to \infty} \mathsf{G}_n(s)
   $$
   defines a function $\mathsf{G} : \mathbb{C} \to \mathbb{C}$.
   - (i) If $R$ is a real number at least $0$ and $|s| \le R$, then for every natural number $n$
     $$
     |\mathsf{G}(s) - \mathsf{G}_n(s)| \le \frac{A_R M_R}{n} ,
     $$
     and $|\mathsf{G}(s)| \le M_R$.
   - (ii) $(\mathsf{G}_n)$ converges locally uniformly to $\mathsf{G}$, and $\mathsf{G}$ is an entire function.
4. (Relations)
   - (i) $\mathsf{G}(s) = s\,\mathsf{G}(s + 1)$.
   - (ii) For every integer $N$ at least $0$
     $$
     \begin{aligned}
     &\mathsf{G}(s) \\
     &\ = s(s + 1) \cdots (s + N - 1) \\
     &\quad\ \cdot \mathsf{G}(s + N) .
     \end{aligned}
     $$
     The product in front is that of the list of length $N$ whose $k$th term is $s + k - 1$, and it is the empty product $1$ if $N = 0$.
5. (Conjugates) $\overline{\mathsf{G}(s)} = \mathsf{G}(\overline{s})$. In particular, if $x$ is a real number, $\mathsf{G}(\iota(x))$ is a complex number that is real.
6. (Values at integers) Let $m$ be an integer at least $0$.
   - (i) $\mathsf{G}(-m) = 0$. In particular $\mathsf{G}(0) = 0$.
   - (ii) $\mathsf{G}(m + 1) = 1/m!$. In particular $\mathsf{G}(1) = 1$.

The symbol $\mathsf{G}$ is the name of this limit, and is a different letter from the $G$ used as a name for open sets.
:::

## 직관

$0, -1, -2, \dots$에서 모두 $0$이 되는 정함수를 만들고 싶다고 합시다. 유한 개의 점 $0, -1, \dots, -n$이라면 다항식 $s(s + 1) \cdots (s + n)$이면 됩니다. 그런데 $n$을 키우면 이 다항식의 값은 대개 한없이 커지므로 크기를 맞춰 줄 인수가 필요합니다. $n!$로 나누면 $(1 + s/1)(1 + s/2) \cdots (1 + s/n)$에 $s$를 곱한 것이 되어 훨씬 얌전해지지만 아직 모자랍니다. $s = 1$에서 이것은 $n + 1$입니다. 여기에 $n^{-s}$를 곱하면 비로소 수렴합니다.

왜 $n^{-s}$인지는 이웃한 두 항의 비에서 보입니다. $n - 1$에서 $n$으로 갈 때 인수 $1 + s/n$이 하나 더 붙고, $n^{-s}$ 쪽에서는 $(1 - 1/n)^s$이 붙습니다. 뒤의 것은 $1 - s/n$에 가깝습니다. 둘을 곱하면 $s/n$이 서로 지워지고 $1/n^2$ 크기의 오차만 남습니다. $1/n$ 크기의 오차는 쌓이면 끝이 없지만, $1/n^2$ 크기의 오차는 $n$번째 뒤로 모두 쌓여도 $1/n$ 크기를 넘지 않습니다.

(2)에서 비 $\mathsf{G}_n(s)/\mathsf{G}_{n-1}(s)$를 쓰지 않고 $\mathsf{G}_n(s) = q_n(s)\,\mathsf{G}_{n-1}(s)$로 쓴 것은 $\mathsf{G}_{n-1}(s)$가 $0$일 수 있기 때문입니다. $s = -m$($m$은 $0$ 이상인 정수)이면 $m$ 이상인 모든 자연수 $n$에서 $\mathsf{G}_n(s) = 0$이라 비가 뜻을 잃습니다. 곱으로 쓰면 이런 점도 따로 떼어 다루지 않아도 됩니다.

(4)의 (i)은 계승의 점화식 $m! = m \cdot (m - 1)!$을 뒤집은 모양입니다. (6)의 (ii)가 보여 주듯 $\mathsf{G}$는 자연수에서 계승의 역수를 값으로 가집니다. 적분으로 정한 [[gamma-function|감마함수]]도 자연수에서 계승을 값으로 가지므로, $\mathsf{G}$가 그 역수이리라고 짐작할 수 있습니다. 제목의 "역수"는 이것을 가리킵니다. 자연수가 아닌 곳에서도 역수라는 것은 이 항목의 증명에 들어 있지 않습니다. 여기서는 극한이 있다는 것과 그 극한의 성질을 증명합니다.

## 증명

:::idea
$u = -\ln(1 - 1/n)$이라 두면 $(1 - 1/n)^s = \exp(-su)$이고 $u$는 $1/n$과 $2/n^2$ 이내로 가깝다. $\exp(-su)$를 $1 - su$로 바꾸고 $1 + s/n$을 곱하면 $1/n$ 크기의 항이 지워져 $|q_n(s) - 1| \le A_R/n^2$을 얻는다. $1/n^2 \le 1/(n - 1) - 1/n$을 써서 이 오차를 귀납법으로 쌓으면 $(\mathsf{G}_n)$이 원판 위에서 유계이고 고르게 수렴한다. 나머지는 유한 단계의 등식을 극한으로 옮긴 것이다.
:::

:::hint
$n^{-s}$와 $(n - 1)^{-s}$의 관계를 써서 $\mathsf{G}_n(s)$를 $\mathsf{G}_{n-1}(s)$로 나타내 보자. $\mathsf{G}_{n-1}(s)$로 나누지는 않는다.
:::

:::hint
$|\exp(z) - 1 - z| \le \frac{1}{2}|z|^2\exp(|z|)$를 급수로 보인 뒤 $z = s\ln(1 - 1/n)$에 쓴다.
:::

:::hint
$|\mathsf{G}_n(s)| \le |\mathsf{G}_1(s)|\exp\bigl(A_R(1 - \frac{1}{n})\bigr)$를 $n$에 대한 귀납법으로 보인다.
:::

:::proof
**1단계: 유한 단계의 성질 (1).** 자연수 $n$에서 $n!$은 $0$이 아니다.

(i) $s + k - 1$은 $s$의 정함수이므로, 곱의 끝항 떼기([[complex-factor-theorem]]의 (1)의 (i))와 [[complex-derivative-rules|복소 미분의 법칙]]의 (2)를 쓰는 귀납법으로 $s(s + 1) \cdots (s + n)$은 $s$의 정함수이다. $n^{-s}$도 $s$의 정함수이므로([[calculus-of-complex-powers|양수의 복소 거듭제곱의 미분과 적분]]의 (1)) 그 곱과 상수배인 $\mathsf{G}_n$은 정함수이다. $1! = 1$이고 $1^{-s} = 1$이므로 $\mathsf{G}_1(s) = s(s + 1)$이다.

(ii) $n^{-s} \ne 0$이므로([[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (2)) $\mathsf{G}_n(s) = 0$인 것은 정확히 $s(s + 1) \cdots (s + n) = 0$일 때이고, [[complex-factor-theorem]]의 (1)의 (ii)에 의해 이것은 정확히 $0 \le j \le n$인 어떤 정수 $j$에서 $s + j = 0$일 때이다.

(iii) $0$ 이상인 모든 정수 $n$에서
$$
\begin{aligned}
&s \cdot \bigl((s + 1) \cdots (s + n + 1)\bigr) \\
&\quad = \bigl(s(s + 1) \cdots (s + n)\bigr) \\
&\qquad \cdot (s + n + 1)
\end{aligned}
$$
임을 귀납법으로 보인다. $n = 0$이면 두 쪽이 모두 $s(s + 1)$이다. $n$에서 성립하면 양쪽에 $s + n + 2$를 곱하고 끝항 떼기를 써서 $n + 1$에서 성립한다. 이제 $n$을 자연수라 하자. $n^{-(s+1)} = n^{-s} n^{-1}$이므로([[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (3)의 (i)과 (1))
$$
\begin{aligned}
&n\,s\,\mathsf{G}_n(s + 1) \\
&\quad = \frac{s(s + 1) \cdots (s + n + 1)}{n!}\,n^{-s} \\
&\quad = (s + n + 1)\,\mathsf{G}_n(s)
\end{aligned}
$$
이다.

(iv) 켤레는 합과 곱을 지키고 실수인 복소수를 그대로 두므로([[complex-conjugate]]의 (2)와 (4)) 귀납법으로 $s(s + 1) \cdots (s + n)$의 켤레는 $\overline{s}(\overline{s} + 1) \cdots (\overline{s} + n)$이다. $\overline{n^{-s}} = n^{-\overline{s}}$이므로([[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (5)) (iv)가 성립한다.

(v) $\iota(x) + k - 1 = \iota(x + k - 1)$이므로 [[complex-factor-theorem]]의 (1)의 (v)에 의해 $s = \iota(x)$에서의 곱은 실수의 곱 $x(x + 1) \cdots (x + n)$을 $\iota$로 옮긴 것이고, $n^{-\iota(x)} = \iota(n^{-x})$이다([[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (1)). $0 < x$이면 곱의 모든 항이 양수이므로 귀납법으로 곱도 양수이고, $n^{-x}$와 $n!$도 양수이다.

**2단계: 지수함수의 어림.** 모든 복소수 $z$에서
$$
|\exp(z) - 1 - z| \le \frac{|z|^2}{2}\exp(|z|)
$$
임을 보인다. [[complex-exponential-function|복소 지수함수]]의 정의와 [[complex-series|복소 급수]]의 (4)에 의해 $\exp(z) - 1 - z = \sum_{n=2}^{\infty} z^n/n!$이고, 이것은 번호를 다시 붙이면 $\sum_{m=0}^{\infty} z^{m+2}/(m + 2)!$이다. $(m + 2)! = m!\,(m + 1)(m + 2) \ge 2 \cdot m!$이므로
$$
\Bigl| \frac{z^{m+2}}{(m + 2)!} \Bigr| \le \frac{|z|^2}{2} \cdot \frac{|z|^m}{m!}
$$
이다. 오른쪽 항의 급수는 수렴하고 합이 $\frac{1}{2}|z|^2\exp(|z|)$이므로([[complex-exponential-function|복소 지수함수]]의 (1)) [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (3)에 의해 부등식이 성립한다.

**3단계: (2)의 (i).** $n \ge 2$이고 $|s| \le R$이라 하자. $1 - \frac{1}{n} = \frac{n - 1}{n}$은 양수이다. [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (3)에 의해 $\bigl(1 - \frac{1}{n}\bigr)^s = (n - 1)^s n^{-s}$이고 $(n - 1)^{-s}(n - 1)^s = 1$이므로
$$
(n - 1)^{-s}\Bigl(1 - \frac{1}{n}\Bigr)^s = n^{-s}
$$
이다. 또 $n! = (n - 1)! \cdot n$이고 $\frac{s + n}{n} = 1 + \frac{s}{n}$이므로 끝항 떼기에 의해
$$
\begin{aligned}
&q_n(s)\,\mathsf{G}_{n-1}(s) \\
&\quad = \frac{s + n}{n} \\
&\qquad \cdot \frac{s(s + 1) \cdots (s + n - 1)}{(n - 1)!}\,n^{-s} \\
&\quad = \mathsf{G}_n(s)
\end{aligned}
$$
이다.

$u = -\ln\bigl(1 - \frac{1}{n}\bigr)$로 둔다. [[natural-logarithm]]의 (6)을 $x = 1 - \frac{1}{n}$에 쓰면 $x - 1 = -\frac{1}{n}$이고 $1 - x^{-1} = 1 - \frac{n}{n - 1} = -\frac{1}{n - 1}$이므로
$$
\frac{1}{n} \le u \le \frac{1}{n - 1}
$$
이다. $n \ge 2$이면 $n \le 2(n - 1)$이므로 $\frac{1}{n - 1} \le \frac{2}{n} \le 1$이다. 따라서 $0 < u \le \frac{2}{n} \le 1$이고
$$
0 \le u - \frac{1}{n} \le \frac{1}{n(n - 1)} \le \frac{2}{n^2}
$$
이다.

$\bigl(1 - \frac{1}{n}\bigr)^s = \exp(-su)$이므로 $E = \exp(-su) - 1 + su$로 두면, $|su| \le \frac{2R}{n} \le R$과 2단계에 의해
$$
\begin{aligned}
|E| &\le \frac{1}{2}\Bigl(\frac{2R}{n}\Bigr)^2 \exp(R) \\
&= \frac{2R^2\exp(R)}{n^2}
\end{aligned}
$$
이다. 이제
$$
\begin{aligned}
&q_n(s) - 1 \\
&\quad = \Bigl(1 + \frac{s}{n}\Bigr)(1 - su + E) - 1 \\
&\quad = -s\Bigl(u - \frac{1}{n}\Bigr) - \frac{s^2 u}{n} \\
&\qquad + \Bigl(1 + \frac{s}{n}\Bigr)E
\end{aligned}
$$
이다. 세 항의 절댓값은 차례로 $\frac{2R}{n^2}$, $\frac{2R^2}{n^2}$, $(1 + R)\frac{2R^2\exp(R)}{n^2}$ 이하이므로 $|q_n(s) - 1| \le A_R/n^2$이다.

**4단계: (2)의 (ii).** $|s| \le R$이라 하자. $k \ge 2$이면
$$
\frac{1}{k^2} \le \frac{1}{k(k - 1)} = \frac{1}{k - 1} - \frac{1}{k}
$$
이다. 이 부등식을 (라)라 하자. 모든 자연수 $n$에서
$$
\begin{aligned}
&|\mathsf{G}_n(s)| \\
&\quad \le R(R + 1)\exp\Bigl(A_R\Bigl(1 - \frac{1}{n}\Bigr)\Bigr)
\end{aligned}
$$
임을 귀납법으로 보인다. $n = 1$이면 $|\mathsf{G}_1(s)| = |s||s + 1| \le R(R + 1)$이고 오른쪽도 $R(R + 1)$이다. $n \ge 2$이고 $n - 1$에서 성립한다고 하자. 3단계와 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4), (라), 그리고 지수함수가 순증가라는 것([[exponential-function]]의 (2))에 의해
$$
\begin{aligned}
|q_n(s)| &\le 1 + \frac{A_R}{n^2} \le \exp\Bigl(\frac{A_R}{n^2}\Bigr) \\
&\le \exp\Bigl(A_R\Bigl(\frac{1}{n - 1} - \frac{1}{n}\Bigr)\Bigr)
\end{aligned}
$$
이다. 이것을 $n - 1$에서의 부등식과 곱하고 지수함수의 덧셈 법칙을 쓰면 $n$에서의 부등식을 얻는다. $A_R \ge 0$이므로 오른쪽은 $M_R$ 이하이고, 첫째 부등식이 성립한다. $n \ge 2$이면 $\mathsf{G}_n(s) - \mathsf{G}_{n-1}(s) = (q_n(s) - 1)\,\mathsf{G}_{n-1}(s)$이므로 둘째 부등식도 성립한다.

**5단계: (3).** $|s| \le R$이고 $n$이 자연수라 하자. $m \ge n$인 모든 자연수 $m$에서
$$
|\mathsf{G}_m(s) - \mathsf{G}_n(s)| \le A_R M_R\Bigl(\frac{1}{n} - \frac{1}{m}\Bigr)
$$
임을 $m$에 대한 귀납법으로 보인다. $m = n$이면 두 쪽이 $0$이다. $m$에서 성립하면, 4단계의 $|\mathsf{G}_{m+1}(s) - \mathsf{G}_m(s)| \le A_R M_R/(m + 1)^2$과 $k = m + 1$에서의 (라)를 더해 $m + 1$에서 성립한다. 특히 왼쪽은 $A_R M_R/n$ 이하이다. 이 부등식을 (마)라 하자.

$s$가 복소수이면 $R = |s|$로 두고 (마)를 쓴다. $n^{-1}$은 $0$으로 수렴하므로([[basic-limits]]의 (2)) $(\mathsf{G}_n(s))$는 코시 수열이고, [[convergence-of-complex-sequences|복소수열의 수렴]]의 (5)에 의해 수렴한다. 따라서 $\mathsf{G}$가 정해진다.

(i) $|s| \le R$이라 하자. $n$을 고정하고 $m$을 키우면 [[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (1), (4)에 의해 $|\mathsf{G}_m(s) - \mathsf{G}_n(s)|$는 $|\mathsf{G}(s) - \mathsf{G}_n(s)|$로 수렴하므로, (마)와 [[limits-preserve-inequalities|극한과 부등식]]의 (3)에 의해 첫째 부등식을 얻는다. 같은 방법으로 $|\mathsf{G}_m(s)| \le M_R$에서 $|\mathsf{G}(s)| \le M_R$을 얻는다.

(ii) $p$를 복소수라 하고 $R = |p| + 1$로 둔다. $B(p, 1)$의 모든 $s$에서 $|s| \le R$이므로 (i)과 [[uniform-convergence|고른 수렴]]의 (4)에 의해 $(\mathsf{G}_n)$은 $B(p, 1)$ 위에서 $\mathsf{G}$로 고르게 수렴한다. 곧 $(\mathsf{G}_n)$은 $\mathsf{G}$로 국소적으로 고르게 수렴한다. 모든 $\mathsf{G}_n$이 정함수이므로 [[weierstrass-convergence-theorem|정칙함수열의 바이어슈트라스 정리]]의 (1)에 의해 $\mathsf{G}$는 정함수이다.

**6단계: (4).** (1)의 (iii)을 $n$으로 나누면
$$
\Bigl(1 + \frac{s + 1}{n}\Bigr)\mathsf{G}_n(s) = s\,\mathsf{G}_n(s + 1)
$$
이다. $n^{-1}$이 $0$으로 수렴하므로 왼쪽은 $\mathsf{G}(s)$로, 오른쪽은 $s\,\mathsf{G}(s + 1)$로 수렴한다([[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (2), (6)). 극한은 하나뿐이므로 (i)이 성립한다. (ii)는 $N$에 대한 귀납법으로 보인다. $N = 0$이면 두 쪽이 $\mathsf{G}(s)$이다. $N$에서 성립하면 (i)에 의해 $\mathsf{G}(s + N) = (s + N)\,\mathsf{G}(s + N + 1)$이므로 끝항 떼기로 $N + 1$에서 성립한다.

**7단계: (5)와 (6).** (5)는 (1)의 (iv)의 양쪽에 극한을 취한 것이다([[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (3)). $x$가 실수이면 $\overline{\iota(x)} = \iota(x)$이므로 $\mathsf{G}(\iota(x))$의 켤레는 자기 자신이고, [[complex-conjugate]]의 (4)에 의해 $\mathsf{G}(\iota(x))$는 실수인 복소수이다.

(6)의 (i): $n \ge m$이고 $n \ge 1$이면 (1)의 (ii)에 의해 $\mathsf{G}_n(-m) = 0$이므로 극한도 $0$이다. (ii): $s = 1$이면 $s(s + 1) \cdots (s + n)$은 $k$번째 항이 $k$인 길이 $n + 1$인 열의 곱이고, [[factorial-from-zero|0부터의 계승]]의 (1)과 끝항 떼기에 의해 귀납법으로 $(n + 1)!$이다. $n^{-1}$을 곱하고 $n!$로 나누면
$$
\mathsf{G}_n(1) = \frac{(n + 1)!}{n! \cdot n} = \frac{n + 1}{n} = 1 + \frac{1}{n}
$$
이므로 $\mathsf{G}(1) = 1 = 1/0!$이다. $\mathsf{G}(m + 1) = 1/m!$이면 (4)의 (i)을 $s = m + 1$에 써서 $\mathsf{G}(m + 2) = \mathsf{G}(m + 1)/(m + 1) = 1/(m + 1)!$이다. 귀납법으로 (ii)가 성립한다.
$\blacksquare$
:::

## 예시와 반례

:::example[$s = 1/2$에서의 극한]
$n$이 자연수일 때 $s = 1/2$이면 $s + j = (2j + 1)/2$이므로
$$
\mathsf{G}_n(1/2) = \frac{1 \cdot 3 \cdot 5 \cdots (2n + 1)}{2^{n+1}\,n!\,\sqrt{n}}
$$
입니다. 홀수의 곱에 $2 \cdot 4 \cdots (2n) = 2^n n!$을 곱하고 나누면 $(2n + 1)!/(2^n n!)$이므로
$$
\begin{aligned}
\mathsf{G}_n(1/2) &= \frac{(2n + 1)!}{2^{2n+1}(n!)^2\sqrt{n}} \\
&= \frac{2n + 1}{2n} \cdot \frac{\sqrt{n}\,(2n)!}{4^n (n!)^2}
\end{aligned}
$$
입니다. $\mathsf{G}_1(1/2) = 3/4$이고 $\mathsf{G}_4(1/2) = 315/512$로 약 $0.6152$입니다. $\sqrt{n}\,(2n)!/(4^n(n!)^2)$은 [[central-binomial-coefficient-and-wallis|중심 이항계수의 월리스 어림]]의 (3)의 넷째 수열의 역수이므로 $1/\sqrt{\pi}$로 수렴합니다. 따라서
$$
\mathsf{G}(1/2) = \frac{1}{\sqrt{\pi}}
$$
이고, 이 값은 약 $0.5642$입니다. [[gamma-of-one-half|감마함수의 1/2에서의 값]]의 (1)의 $\Gamma(1/2) = \sqrt{\pi}$의 역수와 같습니다.
:::

:::example[$s = -2$에서 이웃한 두 항]
$\mathsf{G}_1(-2) = (-2)(-1) = 2$이고 $\mathsf{G}_2(-2) = 0$입니다. $q_2(-2) = (1 - 1) \cdot (1/2)^{-2} = 0$이므로 $\mathsf{G}_2(-2) = q_2(-2)\,\mathsf{G}_1(-2)$가 맞습니다. 그 뒤로는 $n \ge 3$에서 $\mathsf{G}_{n-1}(-2) = 0$이라 비 $\mathsf{G}_n(-2)/\mathsf{G}_{n-1}(-2)$는 뜻이 없지만, $\mathsf{G}_n(-2) = q_n(-2)\,\mathsf{G}_{n-1}(-2)$는 $0 = q_n(-2) \cdot 0$으로 여전히 성립합니다. $n = 2$에서 $|q_2(-2) - 1| = 1$이고, $R = 2$이면 $A_2 = 12 + 24\exp(2)$이므로 (2)의 (i)의 오른쪽은 $A_2/4 = 3 + 6\exp(2)$, 약 $47.3$입니다. 상수 $A_R$는 넉넉하게 잡은 것입니다.
:::

:::counterexample[$n^{-s}$를 뺀 곱의 $s = 1$에서의 값]
$F_n(s) = s(s + 1) \cdots (s + n)/n!$로 정한 다항함수의 열을 생각합시다. $F_n(1) = (n + 1)!/n! = n + 1$이므로 $(F_n(1))$은 유계가 아니고 수렴하지 않습니다. $F_n(s) = n^s\,\mathsf{G}_n(s)$이므로, $\operatorname{Re} s > 0$이고 $\mathsf{G}(s) \ne 0$인 모든 $s$에서 같은 일이 일어납니다. $|n^s| = n^{\operatorname{Re} s}$이 한없이 커지는 동안 $|\mathsf{G}_n(s)|$는 양수 $|\mathsf{G}(s)|$로 수렴하기 때문입니다.
:::

## 확인 질문

:::check[$(\mathsf{G}_n)$은 $\mathbb{C}$ 전체에서 고르게 수렴합니까?]
(3)의 (ii)의 "국소적으로 고르게"를 "$\mathbb{C}$ 위에서 고르게"로 바꿀 수 있습니까? $s = -(n + 1)$에서 $\mathsf{G}_n(s)$와 $\mathsf{G}(s)$를 비교해 보십시오.

**답.** 바꿀 수 없습니다. $s = -(n + 1)$이면 $s(s + 1) \cdots (s + n)$은 $-(n + 1), -n, \dots, -1$의 곱이므로 $(-1)^{n+1}(n + 1)!$이고 $n^{-s} = n^{n+1}$입니다. 따라서
$$
\begin{aligned}
&\mathsf{G}_n(-(n + 1)) \\
&\quad = (-1)^{n+1}(n + 1)\,n^{n+1}
\end{aligned}
$$
입니다. $n = 1, 2, 3$이면 $2$, $-24$, $324$입니다. 한편 (6)의 (i)에 의해 $\mathsf{G}(-(n + 1)) = 0$입니다. 그러므로 모든 $n$에서 $|\mathsf{G}_n(s) - \mathsf{G}(s)| \ge 2$인 $s$가 있고, $\mathbb{C}$ 위에서 고르게 수렴하지 않습니다. (3)의 (i)의 상수 $A_R M_R$가 $R$과 함께 커지는 것을 피할 수 없는 까닭입니다.
:::

:::check[(2)의 (i)에서 $n = 1$을 뺀 까닭은?]
(2)의 (i)은 $n \ge 2$에서만 진술합니다. $n = 1$에서는 무엇이 뜻을 잃습니까?

**답.** 두 가지입니다. $n = 1$이면 $1 - 1/n = 0$인데 복소 거듭제곱 $x^s$은 밑 $x$가 양의 실수일 때만 정의되므로 $q_1(s)$가 정해지지 않습니다. 또 $\mathsf{G}_{n-1}$은 $\mathsf{G}_0$이 되는데 그 식에 들어갈 $0^{-s}$도 같은 까닭으로 정의되지 않습니다. 그래서 귀납법은 $\mathsf{G}_1(s) = s(s + 1)$에서 시작하고, $R(R + 1)$이 $M_R$의 앞 인수로 남습니다.
:::
