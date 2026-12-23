---
title: 무한곱의 예
title_en: Examples of Infinite Products
aliases: [사인의 무한곱, 감마함수의 바이어슈트라스 곱, 코탄젠트의 부분분수, 오일러 곱과 무한곱, examples of infinite products]
kind: proposition
field: complex-analysis
msc: ["30D30", "33B10", "33B15"]
level: undergrad
summary: "사인과 감마함수의 역수를 무한곱으로 쓰고, 사인의 곱에서 부분분수 식을 얻는다. 월리스 곱, 모듈러 판별식의 곱, 제타 함수의 오일러 곱처럼 부분곱의 극한으로 쓴 식이 여기서 정한 무한곱의 값과 같은 수임을 확인한다."
requires: [infinite-product, infinite-product-of-holomorphic-functions, weierstrass-elementary-factor, weierstrass-product-theorem, series-of-holomorphic-functions, euler-sine-product-and-reflection-formula, gamma-limit-product, extended-gamma-function, harmonic-sum-and-euler-constant, complex-power-of-a-positive-real, continuity-of-complex-exponential, complex-exponential-function, addition-law-of-complex-exponential, derivative-of-complex-exponential, complex-derivative, complex-derivative-rules, cosine-and-sine, definition-of-pi, convergence-of-complex-sequences, limit-laws-for-complex-sequences, comparison-test, geometric-series, wallis-product, product-formula-for-discriminant, modular-discriminant, upper-half-plane, riemann-zeta-function, riemann-zeta-euler-product, prime-number, lattice-lower-bound, harmonic-series-diverges, factorial-from-zero, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, finite-products-in-a-commutative-ring, complex-series, absolute-convergence-of-complex-series, sum-of-a-series]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "8.2.2 소절, pp.203–204; Exercise 8.2.6, Proposition 8.2.6, p.204; Exercise 8.2.8, p.205; 9.4절, Example 9.4.2, pp.218–219; Exercise 9.4.1, p.219"
    checked: original
    note: "(1)의 (i)과 (2)의 (i)의 근거이다. 출처는 sin(πz) 를 e^{g(z)} 가 붙은 곱으로 쓴 뒤 로그 도함수를 비교하고, 코탄젠트의 부분분수 식을 유수 정리로 보이는 것(Exercise 8.2.6)에서 g′ = 0 을 얻는다. 이 항목의 순서는 거꾸로이다. 이미 증명된 곱의 극한에서 시작해 로그 도함수로 부분분수 식을 얻는다. 이 사이트는 사인을 실수에서만 정의하므로 복소수에서는 지수함수로 쓴다. (1)의 (ii)처럼 E_1 의 곱에서 n 과 −n 의 인수를 묶어 1 − z²/n² 을 얻는 계산은 p.203 에 있다. (2)의 (i)의 오른쪽 급수는 Example 9.4.2 에도 나오며, 콤팩트 집합에서 고르게 수렴한다는 것이 Exercise 9.4.1 이다. Exercise 8.2.8 은 sinh(z) 의 인수분해를 구하라고 하고, 예 '$\\exp(z) - 1$의 인수분해'는 2·exp(z/2)·sinh(z/2) 를 인수분해한 것과 같다."
  - ref: mathlib4-fourier-gamma
    loc: "Mathlib/Analysis/SpecialFunctions/Trigonometric/Cotangent.lean:94–103 (multipliable_sineTerm, euler_sineTerm_tprod), 118–137 (multipliableUniformlyOn_euler_sin_prod_on_compact, HasProdLocallyUniformlyOn_euler_sin_prod), 197 (tendsto_logDeriv_euler_cot_sub), 222–235 (cot_series_rep', cot_series_rep)"
    checked: original
    note: "(1)의 (i)과 (2)의 (i)을 이 항목과 같은 차례로 증명한다. 인수에서 1 을 뺀 것의 절대수렴에서 무한곱이 있다는 것을 얻고, 그 값이 부분곱의 극한 sin(πx)/(πx) 와 같다고 하며, 로그 도함수의 극한으로 코탄젠트의 급수를 얻는다."
  - ref: perez-marco-riemann-hypothesis
    loc: "1절 Euler transalgebraic world, pp.2–4"
    checked: original
    note: "p.3 에 사인의 곱이, p.4 에 1/Γ(s) = s e^{γs} ∏(1 + s/n)e^{−s/n} 이 'given by its Weierstrass product' 라는 말과 함께 증명 없이 적혀 있다. (1)과 (3)의 진술의 근거이다."
  - ref: lebl-guide-complex-analysis
    loc: "8.2.1 소절, Exercise 8.2.2, p.202"
    checked: original
    note: "'가우스 정수에서만 0이 되는 정함수' 예가 이 연습문제의 답이다."
  - ref: stein-modular-forms
    loc: "2.1.1 소절, Proposition 2.4, p.15; 2.1.2 소절, Proposition 2.7 의 증명, p.16"
    checked: original
    note: "Proposition 2.4 는 Δ = q∏(1 − qⁿ)²⁴ 을 적고 증명은 다른 책에 넘긴다. (5)의 (ii)의 식이다. p.16 은 아이젠슈타인 급수의 푸리에 전개를 얻는 출발점으로 π cot(πz) = 1/z + ∑(1/(z + m) + 1/(z − m)) 을 증명 없이 적는다. (2)의 (i)과 같은 식이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
무한곱의 절대수렴과 값 $\prod_{n=1}^{\infty}$, 부분곱은 [[infinite-product|절대수렴하는 무한곱]], $\mathsf{E}_m$은 [[weierstrass-elementary-factor|바이어슈트라스 기본 인수]], 크기순 열거는 [[weierstrass-product-theorem|바이어슈트라스 곱 정리]]의 것이다. 복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], $\exp$는 [[complex-exponential-function|복소 지수함수]], $\pi$는 [[definition-of-pi|원주율]], $\sin$은 [[cosine-and-sine|코사인과 사인]]의 실함수이다. 정함수 $\mathsf{G}$는 [[gamma-limit-product|감마함수의 역수를 만드는 극한]], $\gamma_E$는 [[harmonic-sum-and-euler-constant|조화수와 오일러–마스케로니 상수]]의 것이다.

다음에서 "무한곱"이라 쓴 것은 모두 절대수렴한다.

1. (**사인의 무한곱**) $s$를 복소수라 하자.
   - (i) $n$번째 인수가 $1 - s^2/n^2$인 무한곱의 $N$째 부분곱은 [[euler-sine-product-and-reflection-formula|사인의 곱과 반사 공식]]의 $R_N(s)$이고
     $$
     \begin{aligned}
     &s \prod_{n=1}^{\infty} \Bigl( 1 - \frac{s^2}{n^2} \Bigr) \\
     &\  = \frac{\exp(\pi i s) - \exp(-\pi i s)}{2\pi i}
     \end{aligned}
     $$
     이다. 왼쪽은 그 항목의 (1)의 극한과 같은 수이다.
   - (ii) $\mathbb{Z} - \{0\}$의 크기순 열거를 $(a_n)$이라 하면
     $$
     \prod_{n=1}^{\infty} \Bigl( 1 - \frac{s^2}{n^2} \Bigr) = \prod_{n=1}^{\infty} \mathsf{E}_1\Bigl( \frac{s}{a_n} \Bigr)
     $$
     이다.
   - (iii) $x$가 실수이면
     $$
     x \prod_{n=1}^{\infty} \Bigl( 1 - \frac{x^2}{n^2} \Bigr) = \frac{\sin(\pi x)}{\pi}
     $$
     이다.
2. (**부분분수**) $s$가 정수가 아닌 복소수이면 $D = \exp(\pi i s) - \exp(-\pi i s)$는 $0$이 아니다. 아래의 급수는 모두 절대수렴한다.
   - (i)
     $$
     \begin{aligned}
     &\frac{\pi i \bigl( \exp(\pi i s) + \exp(-\pi i s) \bigr)}{D} \\
     &\quad = \frac{1}{s} + \sum_{n=1}^{\infty} \frac{2s}{s^2 - n^2}
     \end{aligned}
     $$
     이다.
   - (ii)
     $$
     \begin{aligned}
     &-\frac{4\pi^2}{D^2} = \frac{1}{s^2} \\
     &\ + \sum_{n=1}^{\infty} \Bigl( \frac{1}{(s - n)^2} \\
     &\qquad\quad + \frac{1}{(s + n)^2} \Bigr)
     \end{aligned}
     $$
     이다.
   - (iii) $x$가 정수가 아닌 실수이면 $\sin(\pi x) \ne 0$이고
     $$
     \begin{aligned}
     &\frac{\pi^2}{(\sin(\pi x))^2} = \frac{1}{x^2} \\
     &\ + \sum_{n=1}^{\infty} \Bigl( \frac{1}{(x - n)^2} \\
     &\qquad\quad + \frac{1}{(x + n)^2} \Bigr)
     \end{aligned}
     $$
     이다.
3. (**감마함수의 역수의 무한곱**) 모든 복소수 $s$에서
   $$
   \begin{aligned}
   &\mathsf{G}(s) = s \exp(\gamma_E s) \\
   &\quad \cdot \prod_{n=1}^{\infty} \Bigl( 1 + \frac{s}{n} \Bigr) \exp\Bigl( -\frac{s}{n} \Bigr)
   \end{aligned}
   $$
   이다. $n$번째 인수는 $\mathsf{E}_1(-s/n)$이다. $s$가 $0$ 이하의 정수가 아니면 이 값은 $1/\Gamma(s)$이다.
4. (지수를 두 배씩 키우는 곱) $|z| < 1$이면
   $$
   \prod_{n=0}^{\infty} \bigl( 1 + z^{2^n} \bigr) = \frac{1}{1 - z}
   $$
   이다.
5. (**앞 강의의 곱의 극한과의 일치**)
   - (i) (월리스 곱) $n$번째 인수가 $\dfrac{4n^2}{4n^2 - 1}$인 무한곱의 $N$째 부분곱은 [[wallis-product|월리스 곱]]의 $w_N$이고, 그 값은 $\pi/2$이다.
   - (ii) ($\Delta$의 곱 공식) $z \in \mathfrak{H}$이고 $q = \exp(2\pi i z)$이면
     $$
     \mathbf{\Delta}(z) = q \prod_{n=1}^{\infty} (1 - q^n)^{24}
     $$
     이다. $N$째 부분곱에 $q$를 곱한 것이 [[product-formula-for-discriminant|Δ 의 곱 공식]]의 $P_N(z)$이다. $\mathfrak{H}$는 [[upper-half-plane|상반평면]], $\mathbf{\Delta}$는 [[modular-discriminant|모듈러 판별식]]의 것이다.
   - (iii) (오일러 곱) $\operatorname{Re} s > 1$이라 하고, 자연수 $n$이 소수이면 $d_n = 1 - n^{-s}$, 아니면 $d_n = 1$로 두자. $(d_n)$의 무한곱의 $N$째 부분곱은 [[riemann-zeta-euler-product|제타 함수의 오일러 곱]]의 $P_N(s)$이고
     $$
     \begin{aligned}
     \prod_{n=1}^{\infty} d_n &= \frac{1}{\zeta(s)}, \\
     \prod_{n=1}^{\infty} \frac{1}{d_n} &= \zeta(s)
     \end{aligned}
     $$
     이다.
:::

:::english
Absolute convergence and the value $\prod_{n=1}^{\infty}$ of an infinite product, and partial products, are those of the entry on absolutely convergent infinite products; $\mathsf{E}_m$ is the Weierstrass elementary factor, and enumerations by size are those of the entry on the Weierstrass product theorem. Complex numbers and $i$ are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ and the convention of writing real numbers in the place of complex numbers those of the entry on the complex field, $\exp$ is the complex exponential function, $\pi$ that of its own entry, and $\sin$ the real function of the entry on cosine and sine. The entire function $\mathsf{G}$ is that of the entry on the limit producing the reciprocal of the gamma function, and $\gamma_E$ that of the entry on harmonic numbers and the Euler–Mascheroni constant.

Below, everything written as an infinite product converges absolutely.

1. (**Infinite product for the sine**) Let $s$ be a complex number.
   - (i) The $N$th partial product of the infinite product with $n$th factor $1 - s^2/n^2$ is the $R_N(s)$ of the entry on the product for the sine and the reflection formula, and
     $$
     \begin{aligned}
     &s \prod_{n=1}^{\infty} \Bigl( 1 - \frac{s^2}{n^2} \Bigr) \\
     &\  = \frac{\exp(\pi i s) - \exp(-\pi i s)}{2\pi i}.
     \end{aligned}
     $$
     The left side is the same number as the limit in (1) of that entry.
   - (ii) If $(a_n)$ is the enumeration of $\mathbb{Z} - \{0\}$ by size, then
     $$
     \prod_{n=1}^{\infty} \Bigl( 1 - \frac{s^2}{n^2} \Bigr) = \prod_{n=1}^{\infty} \mathsf{E}_1\Bigl( \frac{s}{a_n} \Bigr).
     $$
   - (iii) If $x$ is a real number, then
     $$
     x \prod_{n=1}^{\infty} \Bigl( 1 - \frac{x^2}{n^2} \Bigr) = \frac{\sin(\pi x)}{\pi}.
     $$
2. (**Partial fractions**) If $s$ is a complex number that is not an integer, then $D = \exp(\pi i s) - \exp(-\pi i s)$ is not $0$. All series below converge absolutely.
   - (i)
     $$
     \begin{aligned}
     &\frac{\pi i \bigl( \exp(\pi i s) + \exp(-\pi i s) \bigr)}{D} \\
     &\quad = \frac{1}{s} + \sum_{n=1}^{\infty} \frac{2s}{s^2 - n^2}.
     \end{aligned}
     $$
   - (ii)
     $$
     \begin{aligned}
     &-\frac{4\pi^2}{D^2} = \frac{1}{s^2} \\
     &\ + \sum_{n=1}^{\infty} \Bigl( \frac{1}{(s - n)^2} \\
     &\qquad\quad + \frac{1}{(s + n)^2} \Bigr).
     \end{aligned}
     $$
   - (iii) If $x$ is a real number that is not an integer, then $\sin(\pi x) \ne 0$ and
     $$
     \begin{aligned}
     &\frac{\pi^2}{(\sin(\pi x))^2} = \frac{1}{x^2} \\
     &\ + \sum_{n=1}^{\infty} \Bigl( \frac{1}{(x - n)^2} \\
     &\qquad\quad + \frac{1}{(x + n)^2} \Bigr).
     \end{aligned}
     $$
3. (**Infinite product for the reciprocal of the gamma function**) For all complex numbers $s$,
   $$
   \begin{aligned}
   &\mathsf{G}(s) = s \exp(\gamma_E s) \\
   &\quad \cdot \prod_{n=1}^{\infty} \Bigl( 1 + \frac{s}{n} \Bigr) \exp\Bigl( -\frac{s}{n} \Bigr).
   \end{aligned}
   $$
   The $n$th factor is $\mathsf{E}_1(-s/n)$. If $s$ is not an integer at most $0$, this value is $1/\Gamma(s)$.
4. (A product with doubling exponents) If $|z| < 1$, then
   $$
   \prod_{n=0}^{\infty} \bigl( 1 + z^{2^n} \bigr) = \frac{1}{1 - z}.
   $$
5. (**Agreement with limits of products from earlier courses**)
   - (i) (Wallis product) The $N$th partial product of the infinite product with $n$th factor $\dfrac{4n^2}{4n^2 - 1}$ is the $w_N$ of the entry on the Wallis product, and its value is $\pi/2$.
   - (ii) (Product formula for $\Delta$) If $z \in \mathfrak{H}$ and $q = \exp(2\pi i z)$, then
     $$
     \mathbf{\Delta}(z) = q \prod_{n=1}^{\infty} (1 - q^n)^{24}.
     $$
     The $N$th partial product multiplied by $q$ is the $P_N(z)$ of the entry on the product formula for $\Delta$. $\mathfrak{H}$ is the upper half-plane and $\mathbf{\Delta}$ the modular discriminant.
   - (iii) (Euler product) Let $\operatorname{Re} s > 1$, and put $d_n = 1 - n^{-s}$ if the natural number $n$ is prime and $d_n = 1$ otherwise. The $N$th partial product of the infinite product of $(d_n)$ is the $P_N(s)$ of the entry on the Euler product of the zeta function, and
     $$
     \begin{aligned}
     \prod_{n=1}^{\infty} d_n &= \frac{1}{\zeta(s)}, \\
     \prod_{n=1}^{\infty} \frac{1}{d_n} &= \zeta(s).
     \end{aligned}
     $$
:::

## 직관

앞 강의들은 무한곱이라는 말 없이 "부분곱의 극한"으로 여러 공식을 적었습니다. 이 항목은 그 공식들을 이제 $\prod_{n=1}^{\infty}$ 기호로 읽어도 된다는 것을 확인합니다. 할 일은 두 가지뿐입니다. 인수에서 $1$을 뺀 것의 절댓값의 급수가 수렴하는지 보고, 부분곱이 앞 강의의 것과 같은지 봅니다. 그러면 극한은 하나뿐이므로 값이 같습니다. 새로 얻는 것은 재배열, 항별 역수, 로그 도함수처럼 절대수렴하는 무한곱에서만 쓸 수 있는 도구입니다.

(2)가 그런 예입니다. 사인의 무한곱의 로그 도함수를 인수마다 계산해 더하면 코탄젠트의 부분분수가 되고, 한 번 더 미분하면 모든 정수에서 위수 $2$인 극을 갖는 함수의 식이 됩니다. 왼쪽을 실수 $x$에서 읽으면 $\pi \cos(\pi x)/\sin(\pi x)$입니다.

(3)에서는 인수마다 $\exp(-s/n)$이 왜 붙는지가 보입니다. $1 + s/n$만 곱한 부분곱은 $s$가 음의 정수가 아니면 $n^s$에 $0$이 아닌 어떤 수를 곱한 것에 가까워집니다. 이 $n^s$을 $n^{-s}$으로 한꺼번에 눌러 만든 것이 $\mathsf{G}_n$이고, 인수마다 나누어 누른 것이 무한곱입니다. 두 방법의 차이는 조화수에서 $\ln n$을 뺀 수에서 생기고, 그 극한이 $\gamma_E$입니다.

## 증명

"무한곱 (n)"은 [[infinite-product|절대수렴하는 무한곱]], "함수곱 (n)"은 [[infinite-product-of-holomorphic-functions|정칙함수의 무한곱]], "곱 (n)"은 [[weierstrass-product-theorem|바이어슈트라스 곱 정리]], "사인 (n)"은 [[euler-sine-product-and-reflection-formula|사인의 곱과 반사 공식]]의 번호입니다.

:::idea
절대수렴하는 무한곱의 값은 부분곱의 극한이다. 그러므로 인수에서 $1$을 뺀 항의 급수가 절대수렴하는지와 부분곱이 앞 항목의 열과 같은지만 확인하면 된다. (2)는 (1)의 로그 도함수이다.
:::

:::hint
(1)의 (ii)에서는 $\mathbb{Z} - \{0\}$의 크기순 열거를 처음 몇 개 써 보고 $2N$째 부분곱을 계산하세요.
:::

:::hint
(3)에서는 $n^{-s} = \exp(-s \ln n)$과 $\exp(-s) \exp(-s/2) \cdots \exp(-s/n)$을 견주세요.
:::

:::proof
**1의 증명.** (i) $\bigl|(1 - s^2/n^2) - 1\bigr| = |s|^2/n^2$이고 $1/n^2$의 급수가 수렴하므로([[comparison-test|비교 판정법]]의 (6)) 무한곱은 절대수렴한다. $N$째 부분곱은 정의에 의해 $R_N(s)$이고, 무한곱의 값은 그 극한이므로 $s$를 곱하면 사인 (1)의 극한이다.

(ii) $n \in \mathbb{N}$에서 $-n \prec_{\mathrm{lex}} n$이므로 크기순 열거는 $a_{2j-1} = -j$, $a_{2j} = j$이다. $|a_n| \ge n/2$이므로 $|a_n|^{-2} \le 4/n^2$이고, 곱 (4)의 (ii)를 $m = 1$로 쓰면 곱 (3)에 의해 오른쪽의 무한곱은 절대수렴한다. $\exp(-s/j)\exp(s/j) = 1$이므로 그 $2N$째 부분곱은
$$
\begin{aligned}
&\prod_{j=1}^{N} \mathsf{E}_1\Bigl( -\frac{s}{j} \Bigr) \mathsf{E}_1\Bigl( \frac{s}{j} \Bigr) \\
&\quad = \prod_{j=1}^{N} \Bigl( 1 + \frac{s}{j} \Bigr)\Bigl( 1 - \frac{s}{j} \Bigr) \\
&\quad = R_N(s)
\end{aligned}
$$
이다. 수렴하는 복소수열의 부분수열은 같은 극한으로 수렴하므로([[convergence-of-complex-sequences|복소수열의 수렴]]의 (2)) 두 값이 같다.

(iii) $s = x$로 두면 $N$째 부분곱에 $x$를 곱한 것은 사인 (5)의 실수열의 항이다. 그 극한이 $\sin(\pi x)/\pi$이다.

**2의 증명.** $D \ne 0$인 것은 사인 (3)이다. $f_n(z) = 1 - z^2/n^2$으로 두면 $B(a, 1)$에서 $|f_n(z) - 1| \le (|a| + 1)^2/n^2$이므로 $(f_n - 1)$은 $\mathbb{C}$에서 원판마다 누르는 조건을 만족한다. $F(z) = \prod_{n=1}^{\infty} f_n(z)$로 두자. 정수가 아닌 복소수 전체의 집합을 $U$라 하자. 사인 (3)에 의해 $U$는 정함수 $\exp(\pi i z) - \exp(-\pi i z)$의 값이 $0$이 아닌 점 전체이므로 열린집합이다([[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iv)). $U$에서는 (1)의 (i)에 의해 $F(z) \ne 0$이다. $f_n'(z)/f_n(z) = 2z/(z^2 - n^2)$이므로 함수곱 (4)에 의해 $U$의 모든 $z$에서
$$
\frac{F'(z)}{F(z)} = \sum_{n=1}^{\infty} \frac{2z}{z^2 - n^2}
$$
이고 급수는 절대수렴한다.

(i) $\Phi(z) = zF(z)$로 두면 $\Phi'(z)/\Phi(z) = 1/z + F'(z)/F(z)$이다. 한편 (1)에 의해 $\Phi(z) = (\exp(\pi i z) - \exp(-\pi i z))/(2\pi i)$이므로 $\Phi'(z)/\Phi(z)$는 (i)의 왼쪽에서 $s$를 $z$로 바꾼 것이다.

(ii) 함수곱 (4)에 의해 $n$번째 함수가 $2z/(z^2 - n^2)$인 열은 $U$에서 원판마다 누르는 조건을 만족한다. [[series-of-holomorphic-functions|정칙함수항 급수의 항별 미분]]의 (2)로 (i)의 양변을 미분한다.
$$
\frac{2z}{z^2 - n^2} = \frac{1}{z - n} + \frac{1}{z + n}
$$
의 도함수는 $-(z - n)^{-2} - (z + n)^{-2}$이고 $1/z$의 도함수는 $-1/z^2$이다. $E_+ = \exp(\pi i s)$, $E_- = \exp(-\pi i s)$로 쓰면 $E_+ E_- = 1$이고, 왼쪽의 도함수의 $s$에서의 값은
$$
\begin{aligned}
&\frac{(\pi i)^2 \bigl( (E_+ - E_-)^2 - (E_+ + E_-)^2 \bigr)}{D^2} \\
&\quad = \frac{-\pi^2 \cdot (-4)}{D^2} = \frac{4\pi^2}{D^2}
\end{aligned}
$$
이다. 양변에 $-1$을 곱하면 된다.

(iii) 사인 (5)에 의해 $\sin(\pi x) \ne 0$이다. [[cosine-and-sine|코사인과 사인]]의 (1)과 (3)에 의해 $s = x$에서 $D = 2i \sin(\pi x)$이고 $-4\pi^2/D^2 = \pi^2/(\sin(\pi x))^2$이다.

**3의 증명.** $\mathsf{E}_1(w) = (1 - w)\exp(w)$이므로 $n$번째 인수는 $\mathsf{E}_1(-s/n)$이다. $1/n^2$의 급수가 수렴하므로 열 $(-n)$에 곱 (4)의 (ii)를 $m = 1$로 쓰면 곱 (3)에 의해 무한곱은 절대수렴한다. $N$째 부분곱을 $Q_N$, $H_N = \sum_{k=1}^{N} k^{-1}$이라 하면
$$
\begin{aligned}
Q_N &= \Bigl( 1 + \frac{s}{1} \Bigr) \cdots \Bigl( 1 + \frac{s}{N} \Bigr) \\
&\quad \cdot \exp(-s H_N)
\end{aligned}
$$
이다. $\mathsf{G}_N(s) = s(s + 1) \cdots (s + N)\,N^{-s}/N!$에서 $s + k = k(1 + s/k)$이고 $N^{-s} = \exp(-s \ln N)$이므로
$$
\begin{aligned}
\mathsf{G}_N(s) &= s\,Q_N \\
&\quad \cdot \exp\bigl( s(H_N - \ln N) \bigr)
\end{aligned}
$$
이다. $H_N - \ln N$은 $\gamma_E$로 수렴하고 $\exp$는 연속이므로([[continuity-of-complex-exponential|복소 지수함수의 연속]]의 (3)) $N \to \infty$일 때 오른쪽은 $s \exp(\gamma_E s) \lim Q_N$으로, 왼쪽은 [[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 (3)에 의해 $\mathsf{G}(s)$로 수렴한다. 마지막 문장은 [[extended-gamma-function|감마함수의 연장과 극]]의 $\Gamma(s) = 1/\mathsf{G}(s)$이다.

**4의 증명.** $n \ge 0$이면 $2^n \ge n + 1$이므로 $|z^{2^n}| \le |z|^{n+1}$이고, 등비급수가 수렴하므로 무한곱은 절대수렴한다. $0$ 이상인 정수 $N$에 대한 귀납으로
$$
\begin{aligned}
&(1 - z)(1 + z)(1 + z^2) \cdots \bigl( 1 + z^{2^N} \bigr) \\
&\quad = 1 - z^{2^{N+1}}
\end{aligned}
$$
이다. $N = 0$이면 $(1 - z)(1 + z) = 1 - z^2$이고, $(1 - z^{2^{N+1}})(1 + z^{2^{N+1}}) = 1 - z^{2^{N+2}}$이기 때문이다. $|z| < 1$이므로 오른쪽은 $1$로 수렴한다. $1 - z \ne 0$으로 나누면 된다.

**5의 증명.** (i) 인수에서 $1$을 뺀 것은 $1/(4n^2 - 1)$이고 $4n^2 - 1 \ge n^2$이므로 무한곱은 절대수렴한다. $0$째 부분곱은 $1 = w_0$이다. [[wallis-product|월리스 곱]]의 (1)에 의해
$$
\begin{aligned}
\frac{w_{N+1}}{w_N} &= \frac{(2N + 2)^2}{(2N + 1)(2N + 3)} \\
&= \frac{4(N + 1)^2}{4(N + 1)^2 - 1}
\end{aligned}
$$
이므로 귀납에 의해 $N$째 부분곱은 $w_N$이다. 그 항목의 (4)에 의해 극한은 $\pi/2$이다.

(ii) $0 < |q| < 1$이므로 $|q|^n$의 급수가 수렴하고 $(1 - q^n)$의 무한곱은 절대수렴한다. 무한곱 (5)의 (i)을 거듭 쓰면 $\bigl((1 - q^n)^{24}\bigr)$의 무한곱도 절대수렴한다. 그 $N$째 부분곱에 $q$를 곱하면 $P_N(z)$이고, [[product-formula-for-discriminant|Δ 의 곱 공식]]의 (2)에 의해 극한은 $\mathbf{\Delta}(z)$이다.

(iii) $u = \operatorname{Re} s$로 두면 $|d_n - 1| \le |n^{-s}| = n^{-u}$이고([[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (2)) $n^{-u}$의 급수는 수렴한다([[riemann-zeta-function|리만 제타 함수]]의 (1)). 따라서 무한곱은 절대수렴한다. $1$은 소수가 아니므로 첫째 부분곱은 $1 = P_1(s)$이고, $P_N(s)$의 점화식은 부분곱의 점화식과 같으므로 $N$째 부분곱은 $P_N(s)$이다. [[riemann-zeta-euler-product|제타 함수의 오일러 곱]]의 (3)의 (ii)에 의해 그 극한은 $1/\zeta(s)$이다. $n$이 소수이면 $n \ge 2$이므로 $|n^{-s}| = n^{-u} < 1$이고 $d_n \ne 0$이다. 무한곱 (5)의 (ii)에 의해 $(1/d_n)$의 무한곱은 절대수렴하고 값은 $\zeta(s)$이다.
:::

## 예시와 반례

:::example[$\exp(z) - 1$의 인수분해]
$s = z/(2\pi i)$로 두면 $\pi i s = z/2$이고 $s^2 = -z^2/(4\pi^2)$입니다. (1)의 (i)에 의해
$$
\begin{aligned}
&\exp(z) - 1 \\
&\ = \exp(z/2) \\
&\quad\ \cdot \bigl( \exp(z/2) - \exp(-z/2) \bigr) \\
&\ = z \exp(z/2) \prod_{n=1}^{\infty} \Bigl( 1 + \frac{z^2}{4\pi^2 n^2} \Bigr)
\end{aligned}
$$
입니다. 영점은 $2\pi i n$($n$은 정수) 꼴의 수이고, 영점이 없는 인수 $\exp(z/2)$가 남습니다.
:::

:::example[가우스 정수에서만 0이 되는 정함수]
$S = \{m i + n : m, n \in \mathbb{Z}\}$라 하고 $S - \{0\}$의 크기순 열거를 $(a_n)$이라 합시다. $M = \max\{|m|, |n|\}$이라 하면 $M \le |mi + n| \le \sqrt{2}\,M$이고, $M = k$인 순서쌍은 $8k$개입니다([[lattice-lower-bound|격자점 mz + n 의 아래 어림]]의 (3)). 따라서 $|a_n|^{-3}$의 부분합은 모두 $\sum 8k/k^3 = 8 \sum 1/k^2$ 이하이고 급수가 수렴합니다. 곱 정리의 (4)의 (ii)를 $m = 2$로 쓰면
$$
z \prod_{n=1}^{\infty} \mathsf{E}_2\Bigl( \frac{z}{a_n} \Bigr)
$$
은 영점이 정확히 $S$이고 중복도가 모두 $1$인 정함수입니다. $m = 1$로는 그 조건이 성립하지 않습니다. $|a_n|^{-2}$의 부분합은 $\sum 8k/(2k^2) = 4 \sum 1/k$의 부분합보다 커질 수 있어 위로 유계가 아닙니다.
:::

:::counterexample[지수함수 인수를 뺀 $1 + s/n$의 곱]
(3)에서 $\exp(-s/n)$을 빼고 $1 + s/n$만 곱하면 $s = 1$에서 $N$째 부분곱이 $2 \cdot \frac{3}{2} \cdots \frac{N+1}{N} = N + 1$이고 수렴하지 않습니다. 인수에서 $1$을 뺀 것이 $1/n$이고 조화급수가 발산하므로 무한곱은 절대수렴하지 않습니다.
:::

:::counterexample[$z = -1$에서의 $1 + z^{2^n}$의 곱]
(4)의 식을 $z = -1$에서 읽으면 어떻게 될까요? 첫 인수 $1 + z$가 $0$이므로 부분곱은 모두 $0$이고 $0$으로 수렴합니다. 그러나 $n \ge 1$인 인수는 모두 $2$이므로 무한곱은 절대수렴하지 않고, 기호 $\prod_{n=0}^{\infty}$을 쓰지 않습니다. 부분곱의 극한 $0$은 $1/(1 - z) = 1/2$과도 다릅니다.
:::

## 확인 질문

:::check[(1)의 (iii)에서 월리스 곱을 얻을 수 있는가?]
$x = 1/2$로 두면 $\frac{1}{2} \prod_{n=1}^{\infty} \bigl( 1 - \frac{1}{4n^2} \bigr) = \frac{1}{\pi}$이므로 무한곱의 값은 $2/\pi$입니다. 인수가 모두 $0$이 아니므로 [[infinite-product|절대수렴하는 무한곱]]의 (5)의 (ii)에 의해 역수 $\dfrac{4n^2}{4n^2 - 1}$의 무한곱의 값은 $\pi/2$입니다. (5)의 (i)과 같습니다.
:::

:::check[(2)의 (iii)에 $x = 1/2$을 넣으면 어떤 급수의 합을 얻는가?]
왼쪽은 $\pi^2$입니다. 오른쪽의 항은 $\dfrac{4}{(2n - 1)^2} + \dfrac{4}{(2n + 1)^2}$이고 $1/x^2 = 4$입니다. $T = \sum_{n=1}^{\infty} \dfrac{1}{(2n - 1)^2}$로 두면 $\sum_{n=1}^{\infty} \dfrac{1}{(2n + 1)^2} = T - 1$이므로 $\pi^2 = 4 + 4T + 4(T - 1) = 8T$이고, $T = \pi^2/8$입니다.
:::

:::check[(5)의 (iii)에서 $1/\zeta(s)$이 $0$이 아니라는 것을 무한곱만 보고 알 수 있는가?]
그렇습니다. 절대수렴하는 무한곱의 값이 $0$인 것은 정확히 인수 가운데 $0$이 있을 때입니다([[infinite-product|절대수렴하는 무한곱]]의 (3)). $\operatorname{Re} s > 1$이면 어느 $d_n$도 $0$이 아니므로 값이 $0$이 아닙니다.
:::
