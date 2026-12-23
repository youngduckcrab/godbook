---
title: q-전개의 계산과 ∞ 에서의 차수
title_en: Operations on q-Expansions and the Order at Infinity
aliases: [∞ 에서의 차수, q-전개의 곱, 작용소 D, order at infinity, vanishing order at infinity, normalized derivative]
kind: theorem
field: complex-analysis
msc: ["30", "11"]
level: undergrad
summary: "q-전개를 갖는 함수의 합과 곱, (2πi)⁻¹ 배한 도함수, z 를 Nz 로 바꾼 함수의 계수를 구한다. 영함수가 아닌 함수에서 0 이 아닌 계수의 첫 번호를 ∞ 에서의 차수라 하고, 곱의 차수는 차수의 합이라는 것과 몫이 다시 q-전개를 가질 조건을 보인다. 주기가 1 이 아닌 자연수인 함수도 같은 방법으로 편다."
requires: [q-expansion, upper-half-plane, complex-number, modulus-of-complex-number, complex-triangle-inequality, power-of-a-complex-number, complex-finite-sum, complex-exponential-function, addition-law-of-complex-exponential, derivative-of-complex-exponential, complex-derivative, complex-derivative-rules, holomorphic-derivatives-and-cauchy-estimates, continuity-of-complex-operations, complex-power-series-is-holomorphic, taylor-coefficients-of-complex-power-series, complex-series, cauchy-product-of-complex-series, convergence-of-complex-sequences, well-ordering-principle, division-theorem, zeros-of-holomorphic-functions]
proof: full
sources:
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/ModularForms/QExpansion.lean:498 (qExpansion_mul), 509 (qExpansion_smul), 519 (qExpansion_add), 547 (qExpansion_one), 558 (analyticOrderAt_eq_qExpansion_order), 644 (qExpansion_pow), 654 (mul_ne_zero)"
    checked: original
    note: "(1)과 (5)의 (iii)의 근거이다. 498 은 곱의 q-전개가 q-전개의 곱이라는 것을 0 에서의 고계 도함수로 보이고, 이 항목은 복소 급수의 코시 곱으로 보인다. 558 은 q 의 함수의 0 에서의 영점의 차수가 0 이 아닌 계수의 첫 번호와 같다는 것이다. 654 는 0 이 아닌 두 모듈러 형식의 곱이 0 이 아니라는 것이다."
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/ModularForms/Derivative.lean:38 (normalizedDerivOfComplex), 60 (normalizedDerivOfComplex_add), 86 (normalizedDerivOfComplex_smul), 102 (normalizedDerivOfComplex_mul)"
    checked: original
    note: "작용소 D 의 정의와 (2)의 (i)의 근거이다. 기호 D 도 출처의 것이다."
  - ref: cohen-introduction-modular-forms
    loc: "3.2절, Theorem 3.5, p.11; Exercise 3.9 의 3, p.13; 3.6절 Exercise 3.20, p.20; 3.10절 Derivatives of Modular Forms 첫 문단, p.29"
    checked: original
    note: "차수의 정의와 (2)의 (ii)의 근거이다. 출처는 F(τ) = G(e^{2πiτ}) 일 때 G 의 0 에서의 차수를 v_{i∞}(F) 로 쓰고 'the number of first vanishing Fourier coefficients of F' 라 풀이한다. 이 항목은 ord_∞(f) 로 쓰고 0 이 아닌 계수의 첫 번호로 정의한다. 작용소 D 도 출처의 것과 같다. Exercise 3.9 의 3 과 Exercise 3.20 은 D = (1/(2πi))d/dτ = q d/dq 로 적고, 3.10절은 D(qⁿ) = nqⁿ 을 적는다."
  - ref: stein-modular-forms
    loc: "2.2절 Structure Theorem for Level 1 Modular Forms 첫 문단, p.17"
    checked: original
    note: "출처는 f = Σ_{n≥m} a_n qⁿ 이고 a_m ≠ 0 일 때 ord_∞(f) = m 으로 정한다. 기호와 정의가 이 항목의 ∞ 에서의 차수와 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane]], "$\infty$에서 유계", "$q$-전개를 갖는다", $q$-전개와 그 계수, $f(\infty)$는 [[q-expansion]]의 것이다. 정칙함수와 도함수는 [[complex-derivative|복소 미분]], 복소 지수함수는 [[complex-exponential-function]], 거듭제곱은 [[power-of-a-complex-number]], 유한 합은 [[complex-finite-sum]]의 것이다. $z \in \mathfrak{H}$에 대하여 $q = \exp(2\pi i z)$로 쓴다. 함수의 합, 곱, 상수배, 거듭제곱과 몫은 [[continuity-of-complex-operations]]의 뜻이다.

아래 (1)–(6)에서 $f$, $g : \mathfrak{H} \to \mathbb{C}$는 $q$-전개를 갖는 함수이고 그 계수는 각각 $(a_n)_{n \ge 0}$, $(b_n)_{n \ge 0}$이며, $c$는 복소수이다.

1. (합과 곱)
   - (i) 값이 모두 $c$인 함수는 $q$-전개를 갖고, 그 상수항은 $c$, 나머지 계수는 $0$이다.
   - (ii) $f + g$, $cf$, $fg$는 $q$-전개를 갖고, 그 $n$번째 계수는 차례로 $a_n + b_n$, $c\,a_n$,
     $$
     \sum_{k=0}^{n} a_k b_{n-k}
     $$
     이다. 특히 $(fg)(\infty) = f(\infty)\,g(\infty)$이다.
   - (iii) $0$ 이상인 모든 정수 $m$에서 $f^m$은 $q$-전개를 갖는다.

**작용소 $\mathbf{D}$.** 정칙함수 $h : \mathfrak{H} \to \mathbb{C}$에 대하여, $z$에서의 값이
$$
(\mathbf{D}h)(z) = \frac{1}{2\pi i}\,h'(z)
$$
인 함수를 $\mathbf{D}h : \mathfrak{H} \to \mathbb{C}$로 쓴다.

2. ($\mathbf{D}$의 계산)
   - (i) $h_1$, $h_2 : \mathfrak{H} \to \mathbb{C}$가 정칙함수이면 $\mathbf{D}h_1$은 정칙함수이고
     $$
     \begin{aligned}
     &\mathbf{D}(h_1 + h_2) \\
     &\quad = \mathbf{D}h_1 + \mathbf{D}h_2, \\
     &\mathbf{D}(ch_1) = c\,\mathbf{D}h_1, \\
     &\mathbf{D}(h_1h_2) \\
     &\quad = (\mathbf{D}h_1)h_2 + h_1(\mathbf{D}h_2)
     \end{aligned}
     $$
     이다.
   - (ii) $\mathbf{D}f$는 $q$-전개를 갖고 그 $n$번째 계수는 $n\,a_n$이다. 특히 $(\mathbf{D}f)(\infty) = 0$이다.
3. ($z$를 $Nz$로 바꾸기) $N$이 자연수이면 $z$에서의 값이 $f(Nz)$인 함수 $\mathfrak{H} \to \mathbb{C}$는 $q$-전개를 갖는다. 그 $n$번째 계수는, $n = Nk$인 정수 $k$가 있으면 $a_k$이고 없으면 $0$이다.
4. ($q^m$을 떼어 내기) $m$이 $0$ 이상인 정수이면 다음 넷은 서로 같은 말이다.
   - (i) $0 \le n < m$인 모든 정수 $n$에서 $a_n = 0$이다.
   - (ii) $z$에서의 값이 $q^{-m}f(z)$인 함수 $\mathfrak{H} \to \mathbb{C}$는 $\infty$에서 유계이다.
   - (iii) 모든 양의 실수 $y$에 대하여 실수 $C$가 있어 $\operatorname{Im} z \ge y$인 모든 $z$에서
     $$
     |f(z)| \le C \exp(-2\pi m \operatorname{Im} z)
     $$
     이다.
   - (iv) $q$-전개를 갖는 함수 $F$가 있어 모든 $z \in \mathfrak{H}$에서 $f(z) = q^m F(z)$이다.

   이때 (iv)의 $F$는 하나뿐이고 그 $n$번째 계수는 $a_{n+m}$이다.

**$\infty$에서의 차수.** $f$가 영함수가 아니면 $a_n \ne 0$인 $n$이 있다. 그런 $n$ 가운데 가장 작은 것을 $f$의 **$\infty$에서의 차수**(order at infinity)라 하고 $\operatorname{ord}_\infty(f)$로 쓴다. 영함수에는 $\infty$에서의 차수를 정하지 않는다. 이 말은 다항식의 차수와도, 영점의 중복도([[zeros-of-holomorphic-functions]])와도 다른 말이다.

5. (차수의 성질) $f$와 $g$가 영함수가 아니라 하자.
   - (i) $0$ 이상인 정수 $m$에 대하여 $\operatorname{ord}_\infty(f) \ge m$인 것은 정확히 (4)의 네 조건이 성립할 때이다. $\operatorname{ord}_\infty(f) = 0$인 것은 정확히 $f(\infty) \ne 0$일 때이다.
   - (ii) 실수 $Y > 0$이 있어 $\operatorname{Im} z \ge Y$인 모든 $z$에서 $f(z) \ne 0$이다.
   - (iii) $fg$는 영함수가 아니고
     $$
     \begin{aligned}
     &\operatorname{ord}_\infty(fg) \\
     &\quad = \operatorname{ord}_\infty(f) + \operatorname{ord}_\infty(g)
     \end{aligned}
     $$
     이다. $0$ 이상인 정수 $m$에서 $\operatorname{ord}_\infty(f^m) = m \operatorname{ord}_\infty(f)$이고, $c \ne 0$이면 $\operatorname{ord}_\infty(cf) = \operatorname{ord}_\infty(f)$이다.
6. (몫) $g$의 모든 값이 $0$이 아니고, $f$는 영함수이거나 $\operatorname{ord}_\infty(f) \ge \operatorname{ord}_\infty(g)$라 하자. 그러면 $f/g$는 $q$-전개를 갖는다. $f$가 영함수가 아니면
   $$
   \begin{aligned}
   &\operatorname{ord}_\infty(f/g) \\
   &\quad = \operatorname{ord}_\infty(f) - \operatorname{ord}_\infty(g)
   \end{aligned}
   $$
   이다.
7. (주기가 $N$인 함수) $N$이 자연수이고 $h : \mathfrak{H} \to \mathbb{C}$가 정칙함수이며 모든 $z \in \mathfrak{H}$에서 $h(z + N) = h(z)$라 하자.
   - (i) $h$가 $\infty$에서 유계인 것은 정확히, $0$부터 번호가 붙은 복소수열 $(e_n)_{n \ge 0}$이 있어 모든 $z \in \mathfrak{H}$에서
     $$
     h(z) = \sum_{n=0}^{\infty} e_n \exp\Bigl(\frac{2\pi i z}{N}\Bigr)^n
     $$
     일 때이다. 이런 $(e_n)_{n \ge 0}$은 많아야 하나이고, 그 급수는 절대수렴한다.
   - (ii) $h$가 $\infty$에서 유계이고 $m$이 $0$ 이상인 정수라 하자. $0 \le n < m$인 모든 $n$에서 $e_n = 0$인 것은 정확히, 모든 양의 실수 $y$에 대하여 실수 $C$가 있어 $\operatorname{Im} z \ge y$인 모든 $z$에서
     $$
     \begin{aligned}
     &|h(z)| \\
     &\quad \le C \exp\Bigl(-\frac{2\pi m \operatorname{Im} z}{N}\Bigr)
     \end{aligned}
     $$
     일 때이다. 또 정확히, $z$에서의 값이 $\exp(-2\pi i m z/N)\,h(z)$인 함수가 $\infty$에서 유계일 때이다.
:::

:::english
The upper half-plane $\mathfrak{H}$ is that of its entry, and "bounded at infinity", "has a $q$-expansion", $q$-expansions with their coefficients, and $f(\infty)$ are those of the entry on the $q$-expansion of a periodic function. Holomorphic functions and derivatives are those of the entry on complex differentiation, and the complex exponential function, powers and finite sums are those of their entries. For $z \in \mathfrak{H}$ we write $q = \exp(2\pi i z)$. Sums, products, scalar multiples, powers and quotients of functions are meant as in the entry on the continuity of operations on complex numbers.

In (1)–(6) below, $f$, $g : \mathfrak{H} \to \mathbb{C}$ are functions with $q$-expansions, their coefficients are $(a_n)_{n \ge 0}$ and $(b_n)_{n \ge 0}$ respectively, and $c$ is a complex number.

1. (Sums and products)
   - (i) The function all of whose values are $c$ has a $q$-expansion, with constant term $c$ and all other coefficients $0$.
   - (ii) $f + g$, $cf$ and $fg$ have $q$-expansions, and their $n$th coefficients are, in this order, $a_n + b_n$, $c\,a_n$ and
     $$
     \sum_{k=0}^{n} a_k b_{n-k}.
     $$
     In particular $(fg)(\infty) = f(\infty)\,g(\infty)$.
   - (iii) For every integer $m \ge 0$, $f^m$ has a $q$-expansion.

**The operator $\mathbf{D}$.** For a holomorphic function $h : \mathfrak{H} \to \mathbb{C}$, we write $\mathbf{D}h : \mathfrak{H} \to \mathbb{C}$ for the function whose value at $z$ is
$$
(\mathbf{D}h)(z) = \frac{1}{2\pi i}\,h'(z).
$$

2. (Computing with $\mathbf{D}$)
   - (i) If $h_1$, $h_2 : \mathfrak{H} \to \mathbb{C}$ are holomorphic, then $\mathbf{D}h_1$ is holomorphic and
     $$
     \begin{aligned}
     &\mathbf{D}(h_1 + h_2) \\
     &\quad = \mathbf{D}h_1 + \mathbf{D}h_2, \\
     &\mathbf{D}(ch_1) = c\,\mathbf{D}h_1, \\
     &\mathbf{D}(h_1h_2) \\
     &\quad = (\mathbf{D}h_1)h_2 + h_1(\mathbf{D}h_2).
     \end{aligned}
     $$
   - (ii) $\mathbf{D}f$ has a $q$-expansion, and its $n$th coefficient is $n\,a_n$. In particular $(\mathbf{D}f)(\infty) = 0$.
3. (Replacing $z$ by $Nz$) If $N$ is a natural number, the function $\mathfrak{H} \to \mathbb{C}$ whose value at $z$ is $f(Nz)$ has a $q$-expansion. Its $n$th coefficient is $a_k$ if there is an integer $k$ with $n = Nk$, and $0$ otherwise.
4. (Taking out $q^m$) If $m \ge 0$ is an integer, the following four are equivalent.
   - (i) $a_n = 0$ for every integer $n$ with $0 \le n < m$.
   - (ii) The function $\mathfrak{H} \to \mathbb{C}$ whose value at $z$ is $q^{-m}f(z)$ is bounded at infinity.
   - (iii) For every positive real number $y$ there is a real number $C$ such that for every $z$ with $\operatorname{Im} z \ge y$
     $$
     |f(z)| \le C \exp(-2\pi m \operatorname{Im} z).
     $$
   - (iv) There is a function $F$ with a $q$-expansion such that $f(z) = q^m F(z)$ for every $z \in \mathfrak{H}$.

   In this case the $F$ of (iv) is unique, and its $n$th coefficient is $a_{n+m}$.

**Order at infinity.** If $f$ is not the zero function, there is an $n$ with $a_n \ne 0$. The smallest such $n$ is called the **order at infinity** of $f$ and is written $\operatorname{ord}_\infty(f)$. No order at infinity is assigned to the zero function. This term differs both from the degree of a polynomial and from the multiplicity of a zero in the entry on zeros of holomorphic functions.

5. (Properties of the order) Let $f$ and $g$ not be the zero function.
   - (i) For an integer $m \ge 0$, $\operatorname{ord}_\infty(f) \ge m$ exactly when the four conditions of (4) hold. $\operatorname{ord}_\infty(f) = 0$ exactly when $f(\infty) \ne 0$.
   - (ii) There is a real number $Y > 0$ such that $f(z) \ne 0$ for every $z$ with $\operatorname{Im} z \ge Y$.
   - (iii) $fg$ is not the zero function and
     $$
     \begin{aligned}
     &\operatorname{ord}_\infty(fg) \\
     &\quad = \operatorname{ord}_\infty(f) + \operatorname{ord}_\infty(g).
     \end{aligned}
     $$
     For an integer $m \ge 0$, $\operatorname{ord}_\infty(f^m) = m \operatorname{ord}_\infty(f)$, and if $c \ne 0$ then $\operatorname{ord}_\infty(cf) = \operatorname{ord}_\infty(f)$.
6. (Quotients) Suppose that no value of $g$ is $0$, and that $f$ is the zero function or $\operatorname{ord}_\infty(f) \ge \operatorname{ord}_\infty(g)$. Then $f/g$ has a $q$-expansion. If $f$ is not the zero function, then
   $$
   \begin{aligned}
   &\operatorname{ord}_\infty(f/g) \\
   &\quad = \operatorname{ord}_\infty(f) - \operatorname{ord}_\infty(g).
   \end{aligned}
   $$
7. (Functions of period $N$) Let $N$ be a natural number and $h : \mathfrak{H} \to \mathbb{C}$ a holomorphic function with $h(z + N) = h(z)$ for every $z \in \mathfrak{H}$.
   - (i) $h$ is bounded at infinity exactly when there is a sequence $(e_n)_{n \ge 0}$ of complex numbers, indexed from $0$, such that for every $z \in \mathfrak{H}$
     $$
     h(z) = \sum_{n=0}^{\infty} e_n \exp\Bigl(\frac{2\pi i z}{N}\Bigr)^n.
     $$
     There is at most one such $(e_n)_{n \ge 0}$, and the series converges absolutely.
   - (ii) Let $h$ be bounded at infinity and let $m \ge 0$ be an integer. Then $e_n = 0$ for every $n$ with $0 \le n < m$ exactly when for every positive real number $y$ there is a real number $C$ such that for every $z$ with $\operatorname{Im} z \ge y$
     $$
     \begin{aligned}
     &|h(z)| \\
     &\quad \le C \exp\Bigl(-\frac{2\pi m \operatorname{Im} z}{N}\Bigr).
     \end{aligned}
     $$
     This also happens exactly when the function whose value at $z$ is $\exp(-2\pi i m z/N)\,h(z)$ is bounded at infinity.
:::

## 직관

$q$-전개를 갖는 함수는 $q$의 멱급수처럼 다루면 됩니다. 더하기와 곱하기는 멱급수의 더하기와 곱하기 그대로입니다. $z$를 $Nz$로 바꾸면 $q$가 $q^N$이 되므로 계수 사이에 $0$이 $N - 1$개씩 끼어듭니다.

미분에는 상수가 하나 붙습니다. $q^n = \exp(2\pi i n z)$를 $z$로 미분하면 $2\pi i n\,q^n$이므로, $2\pi i$로 미리 나눈 $\mathbf{D}$를 쓰면 $n$번째 계수에 $n$이 곱해질 뿐입니다.

$\infty$에서의 차수는 $f$가 $q$의 몇 제곱에서 시작하는지를 셉니다. $q$의 함수로 읽으면 $0$에서의 영점의 중복도에 해당하고, $0$에서의 값이 $0$이 아니면 $0$입니다. $z$의 말로 바꾸면 위로 올라갈 때 $f$가 얼마나 빨리 $0$으로 가는지입니다. $f$가 영함수가 아니면, 허수부가 충분히 큰 곳에서는 $0$이 아닌 첫 항이 나머지를 이기므로 $f$는 거기에 영점을 갖지 않습니다.

나누기에서는 조심할 것이 하나 늘어납니다. $\mathfrak{H}$에 $g$의 영점이 없어야 하고, 그것만으로는 모자랍니다. $g$가 $q$의 높은 거듭제곱에서 시작하면 $1/g$는 위쪽에서 한없이 커지기 때문입니다. $f$가 적어도 그만큼 높은 거듭제곱에서 시작하면 이것이 지워집니다.

## 증명

"전개 (n)"은 [[q-expansion]]의 번호이다. $q$-전개를 갖는다는 것은 정칙이고, 모든 $z$에서 $z$와 $z + 1$에서의 값이 같고, $\infty$에서 유계라는 것이다.

:::idea
함수마다 계수가 될 수열을 짐작해 급수가 함수의 값과 같다는 것을 보인다. 계수는 하나뿐이므로 그것으로 끝난다. 차수에 관한 것은 $f = q^m F$, $F(\infty) \ne 0$ 꼴로 바꾸면 유계인 함수의 이야기가 된다.
:::

:::hint
$f(Nz)$의 급수의 부분합은 $f$의 급수의 어떤 부분합과 같은가?
:::

:::hint
$0 \le n < m$에서 $a_n = 0$이면 $\sum a_{n+m} q^n$은 어떤 함수를 나타내는가?
:::

:::hint
몫에서는 $f = q^m F$, $g = q^m G$, $m = \operatorname{ord}_\infty(g)$로 두고 $F/G$를 보라.
:::

:::proof
**1의 증명.** (i) 상수함수는 정칙이고 $\infty$에서 유계이며, $c + 0 + 0 + \cdots$가 그 값이다. (ii) $f + g$, $cf$, $fg$는 정칙이고([[complex-derivative-rules]]의 (1), (2)), $z$와 $z + 1$에서의 값이 같다. $\operatorname{Im} z \ge Y_1$에서 $|f(z)| \le M_1$이고 $\operatorname{Im} z \ge Y_2$에서 $|g(z)| \le M_2$이면, $\operatorname{Im} z \ge \max\{Y_1, Y_2\}$에서 세 함수의 절댓값은 차례로 $M_1 + M_2$, $|c|M_1$, $M_1M_2$ 이하이다. 따라서 세 함수는 $q$-전개를 갖는다. 급수의 선형성([[complex-series]]의 (5))에 의해 앞의 둘의 값은 $\sum (a_n + b_n)q^n$, $\sum c\,a_n q^n$이다. 두 전개는 절대수렴하므로(전개 (4)) [[cauchy-product-of-complex-series|복소 급수의 코시 곱]]의 (4)에 의해 $f(z)g(z)$는 $n$에서의 값이
$$
\begin{aligned}
&\sum_{k=0}^{n} (a_k q^k)(b_{n-k} q^{n-k}) \\
&\quad = \Bigl(\sum_{k=0}^{n} a_k b_{n-k}\Bigr) q^n
\end{aligned}
$$
인 급수의 합이다. 계수는 하나뿐이므로(전개 (4)) 이것이 계수이다. $n = 0$이면 $a_0b_0$이다. (iii) $f^0$은 상수함수 $1$이고 $f^{m+1} = f^m f$이므로 (i), (ii)와 귀납으로 나온다.

**2의 증명.** (i) 정칙함수의 도함수는 정칙이고([[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)), 세 등식은 미분의 법칙의 (1), (2)의 양변을 $2\pi i$로 나눈 것이다. (ii) 전개 (4)와 (1)에 의해 $\sum_{n=0}^{\infty} a_n q^n$은 $|q| < 1$인 모든 $q$에서 수렴하므로([[taylor-coefficients-of-complex-power-series|복소 멱급수의 계수와 도함수]]의 (5)의 (i)), 그 합 $k(q)$는 $|q| < 1$에서 정칙이고
$$
k'(q) = \sum_{n=0}^{\infty} (n + 1)a_{n+1} q^n
$$
이다([[complex-power-series-is-holomorphic|복소 멱급수의 항별 미분]]의 (2)). $f(z) = k(\exp(2\pi i z))$이고 $z$에서의 값이 $\exp(2\pi i z)$인 함수의 도함수는 그 $2\pi i$배이므로([[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (3)), 연쇄법칙에 의해 $f'(z) = 2\pi i\,q\,k'(q)$이고
$$
\begin{aligned}
(\mathbf{D}f)(z) &= q\,k'(q) \\
&= \sum_{n=0}^{\infty} (n + 1)a_{n+1} q^{n+1}
\end{aligned}
$$
이다. 오른쪽은 $0$번째 항이 $0$이고 $n$번째 항이 $n\,a_n q^n$인 급수의 합이다(복소 급수의 (4)). 모든 $z \in \mathfrak{H}$에서 이 등식이 성립하므로 전개 (1)과 (5)에 의해 $\mathbf{D}f$는 $q$-전개를 갖고 그 계수는 $n\,a_n$이다.

**3의 증명.** $\operatorname{Im}(Nz) = N \operatorname{Im} z > 0$이므로 $Nz \in \mathfrak{H}$이다. 진술의 계수를 $b_n$이라 하자. $z \in \mathfrak{H}$를 잡고 $K \ge 0$에서 $s_K = \sum_{k=0}^{K} a_k (q^N)^k$로 두면, $\exp(2\pi i Nz) = q^N$이므로([[addition-law-of-complex-exponential]]의 (3)) $s_K$는 $f(Nz)$로 수렴한다. $M \ge 0$인 정수 $M$을 $M = NK + r$, $0 \le r < N$으로 나누면([[division-theorem]]), $N$의 배수가 아닌 $n$에서 $b_n = 0$이므로
$$
\sum_{n=0}^{M} b_n q^n = \sum_{k=0}^{K} a_k q^{Nk} = s_K
$$
이다. $\varepsilon > 0$이라 하자. $K \ge K_0$이면 $|s_K - f(Nz)| < \varepsilon$인 정수 $K_0 \ge 0$이 있다. $M \ge NK_0$이면 $K \ge K_0$이므로 왼쪽의 부분합과 $f(Nz)$의 차의 절댓값은 $\varepsilon$보다 작다. 따라서 모든 $z \in \mathfrak{H}$에서 $f(Nz) = \sum_{n=0}^{\infty} b_n q^n$이고, 전개 (1)과 (5)에 의해 이 함수는 $q$-전개를 갖고 그 계수는 $(b_n)_{n \ge 0}$이다.

**4의 증명.** (i)이면 (iv)이다. $z \in \mathfrak{H}$에서 $q \ne 0$이고, 처음 $m$개의 항이 $0$이므로 $\sum_{n=0}^{\infty} a_{n+m} q^{n+m} = f(z)$이다. 양변에 $q^{-m}$을 곱하면 $\sum_{n=0}^{\infty} a_{n+m} q^n = q^{-m} f(z)$이다. 전개 (1)과 (5)에 의해 이 값을 갖는 함수 $F$는 $q$-전개를 갖고 그 $n$번째 계수는 $a_{n+m}$이다.

(iv)이면 (iii)이다. 전개 (6)의 (i)에 의해 $\operatorname{Im} z \ge y$에서 $|F(z)| \le C$인 실수 $C$가 있고, $|q^m| = \exp(-2\pi m \operatorname{Im} z)$이다.

(iii)이면 (ii)이다. $y = 1$로 두면 $\operatorname{Im} z \ge 1$에서 $|q^{-m}f(z)| \le C$이다.

(ii)이면 (i)이다. $F(z) = q^{-m}f(z)$로 두면 $F$는 정칙함수이고, $z + 1$에서의 $q$는 $z$에서의 $q$와 같으므로 $F(z + 1) = F(z)$이다. 따라서 $F$는 $q$-전개를 갖는다. 그 계수를 $(d_n)_{n \ge 0}$이라 하면 $f(z) = q^m F(z) = \sum_{n=0}^{\infty} d_n q^{n+m}$이고, 계수는 하나뿐이므로 $0 \le n < m$에서 $a_n = 0$이고 모든 $n \ge 0$에서 $a_{n+m} = d_n$이다.

(iv)의 $F$의 값은 $q^{-m}f(z)$이므로 $F$는 하나뿐이다.

**차수가 정해진다는 것.** 모든 $a_n$이 $0$이면 $f$는 영함수이다. 따라서 $f$가 영함수가 아니면 $\{n \ge 0 : a_n \ne 0\}$은 공집합이 아니고, [[well-ordering-principle]]의 3에 의해 최소 원소를 갖는다.

**5의 증명.** (i) 차수가 $m$ 이상이라는 것은 $0 \le n < m$에서 $a_n = 0$이라는 것, 곧 (4)의 (i)이다. 차수가 $0$이라는 것은 $a_0 \ne 0$이라는 것이다.

(ii) $m = \operatorname{ord}_\infty(f)$로 두고 (4)의 $F$를 잡으면 $F(\infty) = a_m \ne 0$이다. 전개 (6)의 (iii)에 의해 양의 실수 $Y$가 있어 $\operatorname{Im} z \ge Y$이면 $|F(z) - a_m| < |a_m|$이고, 이때 $F(z) \ne 0$이므로 $f(z) = q^m F(z) \ne 0$이다.

(iii) $m = \operatorname{ord}_\infty(f)$, $l = \operatorname{ord}_\infty(g)$라 하고 (1)의 (ii)의 계수를 본다. $n < m + l$이고 $0 \le k \le n$이면 $k < m$이거나 $n - k < l$이므로 $a_k b_{n-k} = 0$이다. $n = m + l$이면 $k = m$이 아닌 항은 같은 까닭으로 $0$이므로 계수는 $a_m b_l \ne 0$이다. 따라서 $fg$는 영함수가 아니고 차수는 $m + l$이다. $f^m$에 대한 식은 상수함수 $1$의 차수가 $0$이라는 것에서 시작하는 귀납으로, $cf$에 대한 식은 상수함수 $c$와의 곱으로 보아 나온다.

**6의 증명.** $f/g$는 정칙함수이고(미분의 법칙의 (3)의 (iii)) $z$와 $z + 1$에서의 값이 같다. $m = \operatorname{ord}_\infty(g)$로 두면 (4)에 의해 $q$-전개를 갖는 $F$, $G$가 있어 $f = q^m F$, $g = q^m G$이고 $G(\infty) \ne 0$이다($f$가 영함수이면 $F$도 영함수이다). $\delta = |G(\infty)|$라 하자. 전개 (6)의 (iii)에 의해 $\operatorname{Im} z \ge Y$이면 $|G(z) - G(\infty)| < \delta/2$, 따라서 $|G(z)| > \delta/2$이고 $|F(z)| \le M$이 되는 실수 $Y > 0$과 $M$이 있다. 이때
$$
\Bigl|\frac{f(z)}{g(z)}\Bigr| = \frac{|F(z)|}{|G(z)|} \le \frac{2M}{\delta}
$$
이므로 $f/g$는 $\infty$에서 유계이고 $q$-전개를 갖는다. $f$가 영함수가 아니면 $f/g$도 영함수가 아니고, $f = (f/g)\,g$에 (5)의 (iii)을 쓰면 차수의 등식이 나온다.

**7의 증명.** $f(z) = h(Nz)$로 두면 $f : \mathfrak{H} \to \mathbb{C}$는 정칙함수이고 $f(z + 1) = h(Nz + N) = f(z)$이며, 모든 $z \in \mathfrak{H}$에서 $h(z) = f(z/N)$이다. $\operatorname{Im}(Nz) = N \operatorname{Im} z$이므로 $h$가 $\infty$에서 유계인 것은 정확히 $f$가 그럴 때이다. (i)의 등식이 모든 $z$에서 성립하는 것은, $z$를 $Nz$로 바꾸어 보면 정확히 모든 $z$에서 $f(z) = \sum_{n=0}^{\infty} e_n q^n$일 때이다. 따라서 (i)은 전개 (3)의 (i)과 (iii), 전개 (4)이다. (ii)에서 $e_n$은 $f$의 $q$-전개의 계수이다. (4)의 (iii)을 $f$에 쓴 부등식에서 $z$를 $z/N$로, $y$를 $y/N$로 바꾸면 (ii)의 부등식이 되고, 거꾸로도 그렇다. (4)의 (ii)의 함수는 $z$를 $Nz$로 바꾼 $\exp(-2\pi i m z/N)\,h(z)$이다.
:::

## 예시와 반례

:::example[$f = \dfrac{1}{1 - q}$의 제곱과 $\mathbf{D}f$]
$f$의 계수는 모두 $1$입니다. (1)에 의해 $f^2$의 $n$번째 계수는 $1$을 $n + 1$번 더한 $n + 1$입니다. (2)에 의해 $\mathbf{D}f$의 $n$번째 계수는 $n$입니다. 곧
$$
\begin{aligned}
f^2 &= 1 + 2q + 3q^2 + 4q^3 + \cdots, \\
\mathbf{D}f &= q + 2q^2 + 3q^3 + \cdots
\end{aligned}
$$
이고 $f^2 = f + \mathbf{D}f$입니다. $\operatorname{ord}_\infty(f) = 0$, $\operatorname{ord}_\infty(\mathbf{D}f) = 1$입니다. $1/(1 - q)$에서 $q$로 직접 미분하면 $\mathbf{D}f = q/(1 - q)^2$이고, $f + \mathbf{D}f = \dfrac{(1 - q) + q}{(1 - q)^2}$이므로 같은 결과입니다.
:::

:::example[$q + q^2$에서 $z$를 $3z$로 바꾸기]
$f = q + q^2$이면 $f(3z) = q^3 + q^6$입니다. 차수는 $1$에서 $3$이 됩니다. (3)의 말로는 $n = 3k$일 때만 계수 $a_k$가 남습니다.
:::

:::counterexample[$f = q$를 $g = q^2$으로 나누기]
$g$는 $\mathfrak{H}$에 영점이 없지만 $\operatorname{ord}_\infty(f) = 1 < 2 = \operatorname{ord}_\infty(g)$입니다. $f/g = q^{-1}$의 절댓값은 $\exp(2\pi \operatorname{Im} z)$여서 $\infty$에서 유계가 아니고, $q$-전개를 갖지 않습니다. (6)에서 차수의 조건을 뺄 수 없습니다.
:::

:::counterexample[$f = 1$을 $g = 1 - 1000q$로 나누기]
차수는 둘 다 $0$이지만 $g$는 $\mathfrak{H}$에 영점을 갖습니다. $q = 1/1000$이 되는 점, 예컨대 $z = \dfrac{\ln 1000}{2\pi}\,i$입니다. $f/g$는 이 점에서 정의되지 않습니다. $g(\infty) \ne 0$이라는 것은 허수부가 큰 곳에 영점이 없다는 것만 말합니다.
:::

## 확인 질문

:::check[$f$와 $g$가 영함수가 아니고 $f + g$도 영함수가 아닐 때 $\operatorname{ord}_\infty(f + g)$는 어떤 수인가?]
$m = \min\{\operatorname{ord}_\infty(f), \operatorname{ord}_\infty(g)\}$이면 $n < m$에서 $a_n + b_n = 0$이므로 차수는 $m$ 이상입니다. 두 차수가 다르면 $m$번째 계수가 둘 중 하나의 첫 계수이므로 정확히 $m$입니다. 두 차수가 같으면 더 커질 수 있습니다. $f = 1 + q$, $g = -1$이면 두 차수는 $0$이지만 합 $q$의 차수는 $1$입니다.
:::

:::check[$\mathbf{D}f$가 영함수이면 $f$는 어떤 함수인가? $f$가 상수함수가 아닐 때 $\operatorname{ord}_\infty(\mathbf{D}f)$는?]
모든 $n$에서 $n\,a_n = 0$이므로 $n \ge 1$이면 $a_n = 0$이고, $f$는 상수함수 $a_0$입니다. $f$가 상수함수가 아니면 $\operatorname{ord}_\infty(\mathbf{D}f)$는 $a_n \ne 0$인 $n \ge 1$ 가운데 가장 작은 것입니다. $f(\infty) = 0$이면 $\operatorname{ord}_\infty(f)$와 같고, $f(\infty) \ne 0$이면 그보다 큽니다.
:::
