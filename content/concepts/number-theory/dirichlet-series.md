---
title: 디리클레 급수
title_en: Dirichlet Series
aliases: [산술함수의 디리클레 급수, 디리클레 급수의 정칙, Dirichlet series of an arithmetic function]
kind: definition
field: number-theory
msc: ["11M41", "30B50"]
level: undergrad
summary: "산술함수 f 와 복소수 s 에 대하여 f(n) 에 n 의 -s 제곱을 곱한 항의 급수이다. 실수 c 에서 절댓값의 급수가 수렴하면 실수부가 c 이상인 모든 s 에서 절대수렴하고, 실수부가 c 보다 큰 반평면 위에서 합은 정칙이며 항별로 미분할 수 있다."
requires: [arithmetic-function, natural-logarithm, real-power, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-power-of-a-positive-real, calculus-of-complex-powers, complex-finite-sum, complex-series, absolute-convergence-of-complex-series, sum-of-a-series, right-half-plane, complex-derivative, complex-derivative-rules, series-of-holomorphic-functions, p-series, limits-of-exponential-logarithm-and-powers, real-number-arithmetic, harmonic-series-diverges, alternating-series-test, complex-exponential-function]
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "3절 식 (3.1)과 그 뒤의 계산, pp.5–6; 8절 식 (8.1)과 그 뒤의 계산, p.13; 5절 Lemma 5.1, p.10; 1절, p.2"
    checked: original
    note: "출처는 디리클레 급수를 정의하지 않고 'we avoid the introduction of general infinite products and Dirichlet series'(p.2)라고 밝힌다. 이 항목의 (1)–(3)은 출처가 ζ(s)(pp.5–6)와 Σ_p (log p)/p^s(p.13)에 대해 따로 하는 계산, 곧 |n^s| = n^{Re s} 로 항을 실수부만의 식으로 누르고 바이어슈트라스 M 판정법으로 국소적으로 고른 수렴과 정칙을 얻는 계산을 산술함수 하나로 묶어 적은 것이다. (4)에 해당하는 로그의 어림을 출처는 적분 판정법으로 하고(p.13), 이 항목은 p-급수로 한다. Lemma 5.1 의 log ζ(s) = Σ c_n/n^s (c_n ≥ 0)도 이 항목의 말로는 디리클레 급수이다."
  - ref: mathlib4-zeta
    loc: "LSeriesHasSum.convolution 과 LSeries_convolution, Convolution.lean:139–161"
    checked: original
    note: "출처는 복소수열 f 의 L-series 를 LSeries f s 로 쓴다. 그 정의(항이 f(n)/n^s 인 급수)는 이 파일이 가져오는 다른 파일에 있다. 이 항목은 실숫값인 산술함수에서만 정하고 따로 기호를 두지 않는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
산술함수는 [[arithmetic-function|산술함수와 곱셈적 함수]]의 것이고, 자연로그 $\ln$은 [[natural-logarithm|자연로그]], 양수의 실수 거듭제곱은 [[real-power|양수의 실수 거듭제곱]], 자연수 $n$과 복소수 $s$에 대한 $n^{-s}$은 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 것이다. $\operatorname{Re}$는 [[complex-number]], 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 켤레는 [[complex-conjugate]]의 것이다. 복소수열의 급수의 수렴과 합은 [[complex-series|복소 급수]], 절대수렴은 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]], 실수열의 급수의 합은 [[sum-of-a-series]]의 것이다. 오른쪽 반평면 $\mathbb{H}_c$는 [[right-half-plane|오른쪽 반평면]], 정칙함수와 도함수는 [[complex-derivative|복소 미분]]의 것이다.

**디리클레 급수.** $f$를 산술함수, $s$를 복소수라 하자. $n$번째 항이 $f(n)\,n^{-s}$인 복소수열의 급수를 $f$의 $s$에서의 **디리클레 급수**(Dirichlet series)라 한다. 여기서 실수 $f(n)$은 복소수로 읽는다. 이 급수가 수렴할 때 그 합을
$$
\sum_{n=1}^{\infty} f(n)\,n^{-s}
$$
으로 쓴다. 복소 급수의 합의 기호를 그대로 쓰는 것이고, 디리클레 급수에 따로 기호를 두지 않는다.

다음이 성립한다. 아래에서 $f$, $g$는 산술함수, $s$는 복소수, $b$, $c$, $c_0$, $u$, $A$는 실수이다. "실수 $c$에서 $\sum |f(n)|\,n^{-c}$이 수렴한다"는 것은 $n$번째 항이 $|f(n)|\,n^{-c}$인 실수열의 급수가 수렴한다는 뜻이다.

1. (절대수렴하는 자리) 실수 $c$에서 $\sum |f(n)|\,n^{-c}$이 수렴하면, $c \le \operatorname{Re} s$인 모든 $s$에서 $f$의 디리클레 급수는 절대수렴하고
   $$
   \begin{aligned}
   &\Bigl| \sum_{n=1}^{\infty} f(n)\,n^{-s} \Bigr| \\
   &\quad \le \sum_{n=1}^{\infty} |f(n)|\,n^{-\operatorname{Re} s} \\
   &\quad \le \sum_{n=1}^{\infty} |f(n)|\,n^{-c}
   \end{aligned}
   $$
   이다.
2. (거듭제곱으로 눌리는 산술함수) $0 \le A$이고 모든 자연수 $n$에서 $|f(n)| \le A\,n^b$이면, $b + 1 < c$인 모든 $c$에서 $\sum |f(n)|\,n^{-c}$이 수렴한다. 따라서 $b + 1 < \operatorname{Re} s$인 모든 $s$에서 $f$의 디리클레 급수는 절대수렴한다.
3. (정칙과 항별 미분)
   - (i) 실수 $c$에서 $\sum |f(n)|\,n^{-c}$이 수렴한다고 하자. $s$에서의 값이 $F(s) = \sum_{n=1}^{\infty} f(n)\,n^{-s}$인 함수 $F : \mathbb{H}_c \to \mathbb{C}$는 정칙함수이고, $\mathbb{H}_c$의 모든 $s$에서 $n$번째 항이 $f(n)(\ln n)\,n^{-s}$인 복소수열의 급수는 절대수렴하며
     $$
     \begin{aligned}
     &F'(s) \\
     &\quad = -\sum_{n=1}^{\infty} f(n)(\ln n)\,n^{-s}
     \end{aligned}
     $$
     이다.
   - (ii) $c_0 < c$인 모든 $c$에서 $\sum |f(n)|\,n^{-c}$이 수렴하면, (i)의 결론이 $\mathbb{H}_c$를 $\mathbb{H}_{c_0}$으로 바꾸어 성립한다.
4. (로그로 눌리는 산술함수) 모든 자연수 $n$에서 $|g(n)| \le \ln n$이면, $1 < c$인 모든 $c$에서 $\sum |g(n)|\,n^{-c}$이 수렴한다. 따라서 $1 < \operatorname{Re} s$인 모든 $s$에서 $g$의 디리클레 급수는 절대수렴한다.
5. (유한 개의 항) $K$가 자연수이고 $K < n$인 모든 자연수 $n$에서 $f(n) = 0$이면, 모든 실수 $c$에서 $\sum |f(n)|\,n^{-c}$이 수렴하고, 모든 복소수 $s$에서 $f$의 디리클레 급수는 절대수렴하며 그 합은 $\sum_{n=1}^{K} f(n)\,n^{-s}$이다. 특히 산술함수 $\mathbf{e}$의 디리클레 급수의 합은 모든 $s$에서 $1$이다.
6. (실수에서의 값과 켤레)
   - (i) $\iota(u)$에서 $f$의 디리클레 급수가 수렴하는 것은 정확히 $n$번째 항이 $f(n)\,n^{-u}$인 실수열의 급수가 수렴할 때이고, 이때
     $$
     \begin{aligned}
     &\sum_{n=1}^{\infty} f(n)\,n^{-\iota(u)} \\
     &\quad = \iota\Bigl( \sum_{n=1}^{\infty} f(n)\,n^{-u} \Bigr)
     \end{aligned}
     $$
     이다.
   - (ii) $s$에서 $f$의 디리클레 급수가 수렴하면 $\overline{s}$에서도 수렴하고, $\overline{s}$에서의 합은 $s$에서의 합의 켤레복소수이다.
:::

:::english
Arithmetic functions are those of the entry on arithmetic functions, $\ln$ is the natural logarithm, real powers of positive numbers are those of the entry on real powers, and $n^{-s}$ for a natural number $n$ and a complex number $s$ is that of the entry on complex powers of a positive real number. $\operatorname{Re}$, the function $\iota$, the convention of writing a real number in place of a complex number, moduli and conjugates are those of the entries on complex numbers. Convergence and sums of series of complex sequences, and absolute convergence, are those of the entries on complex series; sums of series of real sequences are those of the entry on the sum of a series. The right half-plane $\mathbb{H}_c$ is that of its own entry, and holomorphic functions and derivatives are those of the entry on complex differentiation.

**Dirichlet series.** Let $f$ be an arithmetic function and $s$ a complex number. The series of the complex sequence whose $n$th term is $f(n)\,n^{-s}$ is called the **Dirichlet series** of $f$ at $s$. Here the real number $f(n)$ is read as a complex number. When this series converges, its sum is written
$$
\sum_{n=1}^{\infty} f(n)\,n^{-s}.
$$
This is the usual notation for the sum of a complex series; no separate symbol is introduced for a Dirichlet series.

The following hold. Below, $f$, $g$ are arithmetic functions, $s$ is a complex number, and $b$, $c$, $c_0$, $u$, $A$ are real numbers. "$\sum |f(n)|\,n^{-c}$ converges at the real number $c$" means that the series of the real sequence whose $n$th term is $|f(n)|\,n^{-c}$ converges.

1. (Where the series converges absolutely) If $\sum |f(n)|\,n^{-c}$ converges at the real number $c$, then the Dirichlet series of $f$ converges absolutely at every $s$ with $c \le \operatorname{Re} s$, and
   $$
   \begin{aligned}
   &\Bigl| \sum_{n=1}^{\infty} f(n)\,n^{-s} \Bigr| \\
   &\quad \le \sum_{n=1}^{\infty} |f(n)|\,n^{-\operatorname{Re} s} \\
   &\quad \le \sum_{n=1}^{\infty} |f(n)|\,n^{-c}.
   \end{aligned}
   $$
2. (Arithmetic functions bounded by a power) If $0 \le A$ and $|f(n)| \le A\,n^b$ for every natural number $n$, then $\sum |f(n)|\,n^{-c}$ converges for every $c$ with $b + 1 < c$. Hence the Dirichlet series of $f$ converges absolutely at every $s$ with $b + 1 < \operatorname{Re} s$.
3. (Holomorphy and termwise differentiation)
   - (i) Suppose $\sum |f(n)|\,n^{-c}$ converges at the real number $c$. Then the function $F : \mathbb{H}_c \to \mathbb{C}$ with $F(s) = \sum_{n=1}^{\infty} f(n)\,n^{-s}$ is holomorphic, and for every $s$ in $\mathbb{H}_c$ the series of the complex sequence whose $n$th term is $f(n)(\ln n)\,n^{-s}$ converges absolutely and
     $$
     \begin{aligned}
     &F'(s) \\
     &\quad = -\sum_{n=1}^{\infty} f(n)(\ln n)\,n^{-s}.
     \end{aligned}
     $$
   - (ii) If $\sum |f(n)|\,n^{-c}$ converges for every $c$ with $c_0 < c$, then the conclusion of (i) holds with $\mathbb{H}_c$ replaced by $\mathbb{H}_{c_0}$.
4. (Arithmetic functions bounded by the logarithm) If $|g(n)| \le \ln n$ for every natural number $n$, then $\sum |g(n)|\,n^{-c}$ converges for every $c$ with $1 < c$. Hence the Dirichlet series of $g$ converges absolutely at every $s$ with $1 < \operatorname{Re} s$.
5. (Finitely many terms) If $K$ is a natural number and $f(n) = 0$ for every natural number $n$ with $K < n$, then $\sum |f(n)|\,n^{-c}$ converges for every real $c$, the Dirichlet series of $f$ converges absolutely at every complex number $s$, and its sum is $\sum_{n=1}^{K} f(n)\,n^{-s}$. In particular the sum of the Dirichlet series of the arithmetic function $\mathbf{e}$ is $1$ at every $s$.
6. (Real points and conjugates)
   - (i) The Dirichlet series of $f$ converges at $\iota(u)$ exactly when the series of the real sequence whose $n$th term is $f(n)\,n^{-u}$ converges, and then
     $$
     \begin{aligned}
     &\sum_{n=1}^{\infty} f(n)\,n^{-\iota(u)} \\
     &\quad = \iota\Bigl( \sum_{n=1}^{\infty} f(n)\,n^{-u} \Bigr).
     \end{aligned}
     $$
   - (ii) If the Dirichlet series of $f$ converges at $s$, then it converges at $\overline{s}$, and its sum at $\overline{s}$ is the complex conjugate of its sum at $s$.
:::

## 직관

멱급수가 $z^n$에 계수를 곱해 더한 것이라면, 디리클레 급수는 $n^{-s}$에 계수를 곱해 더한 것입니다. $n^{-s}$은 $(mn)^{-s} = m^{-s} n^{-s}$을 만족합니다. 그래서 자연수의 덧셈이 아니라 곱셈, 곧 약수와 소수에 관한 정보를 담는 데 알맞습니다.

멱급수는 한 점에서 절대수렴하면 중심에서 그 점까지의 거리 안에 있는 모든 점에서 절대수렴합니다. 디리클레 급수는 한 점에서 절대수렴하면 그 점과 실수부가 같거나 더 큰 모든 점에서 절대수렴합니다. $|n^{-s}| = n^{-\operatorname{Re} s}$이라 항의 크기가 $s$의 실수부만으로 정해지고, $n \ge 1$이므로 실수부가 커지면 모든 항이 작아지거나 그대로이기 때문입니다. 실수 $c$ 하나에서 절댓값의 급수가 수렴하는 것을 확인하면 그 오른쪽 전체에서 절대수렴합니다. 이것이 (1)입니다.

(3)은 [[series-of-holomorphic-functions|정칙함수항 급수의 항별 미분]]을 쓴 것입니다. 항 $f(n)\,n^{-s}$을 $s$와 상관없는 수 $|f(n)|\,n^{-c}$으로 누를 수 있으므로 그 정리의 원판마다 누르는 조건이 채워집니다. $n^{-s} = \exp(-s \ln n)$을 $s$로 미분하면 $-\ln n$이 하나 나옵니다. 그래서 디리클레 급수를 미분하는 일은 계수 $f(n)$에 $-\ln n$을 곱하는 일입니다.

(4)는 $\ln n$이 $n$의 어떤 양의 거듭제곱보다도 느리게 자란다는 사실에서 나옵니다. 계수가 $1$에서 $\ln n$으로 커져도 절대수렴하는 자리로 얻는 반평면은 $\operatorname{Re} s > 1$ 그대로입니다.

## 증명

"양복소 (n)"은 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의, "절대 (n)"은 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의, "복소급수 (n)"은 [[complex-series|복소 급수]]의 번호입니다.

:::idea
(1)은 $|f(n)\,n^{-s}| = |f(n)|\,n^{-\operatorname{Re} s} \le |f(n)|\,n^{-c}$과 비교 판정법이다. (2)와 (4)는 $p$-급수와의 비교이고, (3)은 [[series-of-holomorphic-functions|정칙함수항 급수의 항별 미분]]을 $M_n = |f(n)|\,n^{-c}$으로 쓴 것이다. (3)의 (ii)는 점마다 $c$를 하나 골라 (i)로 돌아간다.
:::

:::proof
**1의 증명.** $c \le \operatorname{Re} s$라 하고 $n$을 자연수라 하자. 양복소 (2)에 의해 $|n^{-s}| = n^{\operatorname{Re}(-s)} = n^{-\operatorname{Re} s}$이고, $1 \le n$이고 $c \le \operatorname{Re} s$이므로 같은 (2)의 마지막 문장에 의해 $|n^{-s}| \le n^{-c}$이다. [[modulus-of-complex-number]]의 (3)과 (5)에 의해
$$
\begin{aligned}
|f(n)\,n^{-s}| &= |f(n)|\,n^{-\operatorname{Re} s} \\
&\le |f(n)|\,n^{-c}
\end{aligned}
$$
이다. 가정에서 오른쪽의 급수가 수렴하므로 절대 (3)에 의해 $f$의 $s$에서의 디리클레 급수는 절대수렴하고 두 부등식이 성립한다.

**2의 증명.** $b + 1 < c$라 하자. 모든 자연수 $n$에서 $0 \le |f(n)|\,n^{-c} \le A\,n^{b - c}$이고([[real-power]]의 (4)의 (ii)), $n^{b-c} = (n^{c-b})^{-1}$이다. $1 < c - b$이므로 [[p-series]]의 (1)에 의해 $(n^{c-b})^{-1}$의 급수는 수렴하고, [[sum-of-a-series]]의 (3)에 의해 $A\,n^{b-c}$의 급수도 수렴한다. [[sum-of-a-series]]의 (4)의 (iii)에 의해 $\sum |f(n)|\,n^{-c}$이 수렴한다. $b + 1 < \operatorname{Re} s$이면 $c = \operatorname{Re} s$로 두고 (1)을 쓴다.

**4의 증명.** $1 < c$라 하고 $q = (c - 1)/2$로 두면 $0 < q$이다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (4)에 의해 모든 자연수 $n$에서 $|g(n)| \le \ln n < q^{-1} n^q$이다. $q + 1 < 2q + 1 = c$이므로 (2)를 $A = q^{-1}$, $b = q$로 쓰면 $\sum |g(n)|\,n^{-c}$이 수렴한다. $1 < \operatorname{Re} s$이면 $c = \operatorname{Re} s$로 두고 (1)을 쓴다.

**3의 증명.** (i) 자연수 $n$에 대하여 $s$에서의 값이 $f_n(s) = f(n)\,n^{-s}$인 함수 $f_n : \mathbb{H}_c \to \mathbb{C}$를 생각한다. [[right-half-plane|오른쪽 반평면]]의 (1)에 의해 $\mathbb{H}_c$는 열린집합이다. [[calculus-of-complex-powers|양수의 복소 거듭제곱의 미분과 적분]]의 (1)과 [[complex-derivative]]의 (4)의 (i), [[complex-derivative-rules|복소 미분의 법칙]]의 (1)에 의해 $f_n$은 정칙함수이고 $f_n'(s) = -f(n)(\ln n)\,n^{-s}$이다.

$(f_n)$은 원판마다 누르는 조건을 만족한다. $a \in \mathbb{H}_c$이면 [[right-half-plane|오른쪽 반평면]]의 (3)에 의해 $B(a, r) \subseteq \mathbb{H}_c$인 $r > 0$이 있고, $M_n = |f(n)|\,n^{-c}$으로 두면 (1)의 증명의 부등식에 의해 $B(a, r)$의 모든 $s$에서 $|f_n(s)| \le M_n$이며, $(M_n)$의 급수는 가정에서 수렴한다. 따라서 [[series-of-holomorphic-functions|정칙함수항 급수의 항별 미분]]의 (2)에 의해 $F$는 정칙함수이고, $\mathbb{H}_c$의 모든 $s$에서 $f_n'(s)$의 급수는 절대수렴하며 그 합은 $F'(s)$이다. $|f_n'(s)| = |f(n)(\ln n)\,n^{-s}|$이므로 $f(n)(\ln n)\,n^{-s}$의 급수도 절대수렴하고, 복소급수 (5)에 의해 $F'(s) = -\sum_{n=1}^{\infty} f(n)(\ln n)\,n^{-s}$이다.

(ii) $s \in \mathbb{H}_{c_0}$이면 $c = (c_0 + \operatorname{Re} s)/2$에 대하여 $c_0 < c < \operatorname{Re} s$이다. 가정에서 $\sum |f(n)|\,n^{-c}$이 수렴하므로 (1)에 의해 $s$에서 디리클레 급수가 절대수렴한다. 따라서 $F : \mathbb{H}_{c_0} \to \mathbb{C}$가 정해진다. $s \in \mathbb{H}_c \subseteq \mathbb{H}_{c_0}$이고 $\mathbb{H}_c$는 열린집합이며 (i)에 의해 $F|_{\mathbb{H}_c}$는 정칙함수이므로, [[complex-derivative]]의 (4)의 (i)에 의해 $F$는 $s$에서 복소 미분가능하고 $F'(s) = (F|_{\mathbb{H}_c})'(s)$이다. 나머지 결론은 (i)이 $\mathbb{H}_c$의 점 $s$에서 말하는 것이다.

**5의 증명.** $K < n$이면 $|f(n)|\,n^{-c} = 0$이고 $f(n)\,n^{-s} = 0$이다. 모든 항이 $0$인 급수는 수렴하고 합이 $0$이므로(복소급수 (3)), [[sum-of-a-series]]의 (2)에 의해 $\sum |f(n)|\,n^{-c}$은 수렴한다. $c = \operatorname{Re} s$로 두고 (1)을 쓰면 $s$에서 절대수렴하고, 복소급수 (4)에 의해 그 합은 $\sum_{n=1}^{K} f(n)\,n^{-s} + 0$이다. $\mathbf{e}$는 $K = 1$인 경우이고 $\mathbf{e}(1)\,1^{-s} = 1$이다(양복소 (1)).

**6의 증명.** (i) 양복소 (1)에 의해 $n^{-\iota(u)} = \iota(n^{-u})$이므로 디리클레 급수의 $n$번째 항은 $\iota(f(n)\,n^{-u})$이다. 복소급수 (3)을 쓴다. (ii) $f(n)$은 실수이므로 [[complex-conjugate]]의 (2), (4)와 양복소 (5)에 의해 $\overline{f(n)\,n^{-s}} = f(n)\,n^{-\overline{s}}$이다. 복소급수 (6)을 쓴다. $\blacksquare$
:::

## 예시와 반례

:::example[$\operatorname{id}$의 디리클레 급수]
$\operatorname{id}(n) = n$이므로 (2)를 $A = 1$, $b = 1$로 쓰면 $\operatorname{Re} s > 2$에서 절대수렴합니다. 항은 $n \cdot n^{-s} = n^{-(s - 1)}$이어서, $\operatorname{id}$의 $s$에서의 디리클레 급수는 $\mathbf{1}$의 $s - 1$에서의 디리클레 급수와 항마다 같습니다. $s = 2$에서는 $n$번째 항이 $1/n$인 조화급수가 되어 발산합니다([[harmonic-series-diverges|조화급수의 발산]]). 그래서 이 함수에서 (2)의 $b + 1 < c$를 $b + 1 \le c$로 바꿀 수 없습니다.
:::

:::example[항이 두 개뿐인 디리클레 급수]
$f(1) = 1$, $f(2) = -1$이고 $n \ge 3$에서 $f(n) = 0$이라 합시다. (5)에 의해 모든 복소수 $s$에서 합은 $1 - 2^{-s}$입니다. 이 합은 $s = 0$에서 $0$이고, $s_1 = 2\pi i / \ln 2$에서도 $2^{-s_1} = \exp(-2\pi i) = 1$이므로 $0$입니다. 실수부가 $0$인 두 점에서 $0$이 되지만, $\operatorname{Re} s > 0$이면 $|2^{-s}| = 2^{-\operatorname{Re} s} < 1$이므로 $0$이 아닙니다.
:::

:::counterexample[수렴하지만 절대수렴하지 않는 디리클레 급수 하나]
$f(n) = (-1)^n$으로 두고 $s = 1$을 봅시다. $n$번째 항이 $(-1)^n n^{-1}$인 급수는 [[alternating-series-test|교대급수 판정법]]의 (4)에 의해 수렴하지만 절대수렴하지 않습니다. (1)의 가정은 절댓값의 급수가 수렴한다는 것이고, 디리클레 급수가 한 점에서 수렴한다는 것만으로는 그 점에서의 절대수렴을 얻지 못합니다.
:::

:::counterexample[어느 점에서도 절대수렴하지 않는 디리클레 급수]
$f(n) = 2^n$이라 하고 $u = \operatorname{Re} s$로 둡시다. $|f(n)\,n^{-s}| = 2^n n^{-u}$이고, 그 역수 $n^u 2^{-n} = n^u \exp(-n \ln 2)$는 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)에 의해 $n$이 충분히 크면 $1$보다 작습니다. 그런 $n$에서 항의 절댓값은 $1$보다 크므로 급수는 발산합니다. (2)처럼 계수가 $n$의 거듭제곱으로 눌린다는 가정이 없으면 디리클레 급수가 수렴하는 자리가 하나도 없을 수 있습니다.
:::

## 확인 질문

:::check[(1)의 증명에서 밑 $n$이 $1$ 이상이라는 것은 어디에 쓰이는가?]
$c \le \operatorname{Re} s$에서 $n^{-\operatorname{Re} s} \le n^{-c}$을 얻는 곳에 쓰입니다. 밑이 $1$보다 작은 양수이면 부등식의 방향이 바뀝니다. $n = 1$이면 양변이 모두 $1$입니다.
:::

:::check[실수 $c$에서 $\sum |f(n)|\,n^{-c}$이 수렴하면 $\operatorname{Re} s = c$인 점에서도 합이 정해진다. (3)의 (i)은 왜 $\mathbb{H}_c$ 위에서만 말하는가?]
정칙은 열린집합 위에서 정의되는데 $\{s : c \le \operatorname{Re} s\}$는 열린집합이 아니기 때문입니다. $\operatorname{Re} s = c$인 점을 중심으로 하는 원판에는 실수부가 $c$보다 작은 점이 들어 있고, 가정은 그런 점에서 급수가 수렴한다는 것을 말해 주지 않습니다.
:::
