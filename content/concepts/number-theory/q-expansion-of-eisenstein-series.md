---
title: 아이젠슈타인 급수의 q-전개
title_en: q-Expansions of Eisenstein Series
aliases: [정규화한 아이젠슈타인 급수, 아이젠슈타인 급수의 푸리에 전개, normalized Eisenstein series, Fourier expansion of Eisenstein series, 𝐄₄, 𝐄₆]
kind: theorem
field: number-theory
msc: ["11F11", "11F30"]
level: undergrad
proof: full
summary: "4 이상인 짝수 k 에서 아이젠슈타인 급수 𝐆ₖ 의 q-전개를 구한다. 상수항은 2ζ(k) 이고 qⁿ 의 계수는 n 의 약수의 k − 1 제곱의 합에 상수를 곱한 것이다. 따라서 𝐆ₖ 는 무게 k 인 모듈러 형식이다. 상수항이 1 이 되게 나눈 𝐄ₖ 의 계수는 유리수이고, 𝐄₄, 𝐄₆, 𝐄₈, 𝐄₁₀, 𝐄₁₂, 𝐄₁₄ 의 계수를 수로 적는다."
requires: [set, cartesian-product, injective-surjective-bijective, factorial, power-of-a-real-number, real-number-arithmetic, rational-and-irrational-numbers, sum-of-a-series, definition-of-pi, riemann-zeta-function, zeta-at-even-integers, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, power-of-a-complex-number, complex-series, absolute-convergence-of-complex-series, complex-exponential-function, addition-law-of-complex-exponential, complex-derivative, upper-half-plane, q-expansion, operations-on-q-expansions, modular-form, products-of-modular-forms, absolutely-summable-complex-function, lipschitz-formula, eisenstein-series, divisor-power-sums]
sources:
  - ref: stein-modular-forms
    loc: "2.1.2절 Fourier Expansions of Eisenstein Series, Proposition 2.7, Proposition 2.8, Definition 2.9, 식 (2.1.3), Warning 2.10, p.15–17; 2.1절 Proposition 2.2, p.14; 2.3절 Lemma 2.20 의 증명, p.20–21; 2.8절 Exercise 2.7, p.33 과 그 풀이, p.194"
    checked: original
    note: "(1)의 등식이 Proposition 2.7 이고, 출처는 증명을 Serre 의 책으로 돌리며 코탄젠트의 부분분수 등식에서 시작한다고만 적는다. 출처의 E_k 는 q 의 계수가 1 이 되게 나눈 것이어서 상수항이 −B_k/(2k) 이다(Definition 2.9, 식 (2.1.3)). 확인 질문 '$\\mathbf{G}_k$를 $0$이 아닌 다른 상수로 나누어 $q$의 계수를 $1$로 맞추면 상수항은 얼마인가?'의 함수가 출처의 E_k 이다. 이 항목의 𝐄ₖ 는 상수항이 1 이므로 출처의 E_k 와 상수배만큼 다르다. Lemma 2.20 의 증명에 나오는 F₄, F₆ 이 이 항목의 𝐄₄, 𝐄₆ 이다. Exercise 2.7 은 상수항을 1 로 맞춘 급수의 계수가 늘 정수인지 묻고, 그 풀이가 (5)의 𝐄₁₂ 의 상수 65520/691 을 든다. Proposition 2.2 는 상수항 2ζ(k) 를 허수축을 따라 z 를 보내는 극한으로 얻는다. 출처는 (4)의 상수를 −8/B₄, −12/B₆, −2·12/B₁₂ 처럼 베르누이 수로 적고, 이 항목은 짝수에서의 제타 함수의 값 항목의 유리수로 적는다."
  - ref: cohen-introduction-modular-forms
    loc: "3.4절 Fourier Expansions, Proposition 3.13 과 그 뒤의 식, p.16–17"
    checked: original
    note: "출처도 짝수 k ≥ 4 에서 (1)의 등식을 적고, G_k = 2ζ(k)E_k 로 상수항이 1 인 E_k 를 정해 그 계수를 −2k/B_k 와 σ_{k−1}(n) 의 곱으로 쓴다. E₄, E₆, E₈ 의 식이 (5)의 첫 세 등식이다. 출처는 계산이 쉽다고만 하고 증명을 적지 않는다."
  - ref: rose-introduction-modular-forms
    loc: "1.2절 Basic definitions, Proposition 1 과 그 증명, Remark 5, p.4–5"
    checked: original
    note: "출처는 무게를 2k 로 적고, 코탄젠트의 등식을 미분한 식을 m ≥ 1 마다 mτ 에 넣어 더한다. m 과 −m 의 몫이 같다는 데 짝수라는 것이 쓰인다고 밝힌다. (1)의 증명도 같은 길이다. Remark 5 의 E₄, E₆ 의 식이 (5)의 첫 두 등식이다."
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/ModularForms/EisensteinSeries/QExpansion.lean:219–241 (tsum_eisSummand_eq_tsum_sigma_mul_cexp_pow), 275–284 (EisensteinSeries.q_expansion_riemannZeta), 298–302 (EisensteinSeries.q_expansion_bernoulli), 323–344 (EisensteinSeries.E_qExpansion_coeff), 352 (EisensteinSeries.E_ne_zero)"
    checked: original
    note: "출처도 정수의 쌍 위의 합을 첫째 성분으로 묶고, 첫째 성분이 자연수인 것과 그 부호를 바꾼 것을 짝지어 립시츠 공식을 쓴다. 출처의 E 는 서로소인 쌍 위의 합의 절반으로 정한 것이고 상수항이 1 이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane]], 아이젠슈타인 급수 $\mathbf{G}_k$는 [[eisenstein-series|아이젠슈타인 급수]], 모듈러 형식과 $\mathbf{M}_k$, 첨점 형식은 [[modular-form|모듈러 형식]], $q$-전개와 그 계수, $f(\infty)$는 [[q-expansion]]의 것이다. $\sigma_r(n)$은 [[divisor-power-sums|약수의 거듭제곱의 합]], 리만 제타 함수 $\zeta$는 [[riemann-zeta-function]], 원주율 $\pi$는 [[definition-of-pi]], 복소 지수함수 $\exp$는 [[complex-exponential-function]], 계승은 [[factorial]], 유리수는 [[rational-and-irrational-numbers]]의 것이다. 급수의 합과 절대수렴은 [[complex-series]]와 [[absolute-convergence-of-complex-series]], 켤레는 [[complex-conjugate]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이다. 자연수 $h$에 대한 유리수 $b_h$는 [[zeta-at-even-integers|짝수에서의 제타 함수의 값]]의 것, 곧 $b_h = (-1)^{h+1}\,2\zeta(2h)/\pi^{2h}$이다.

$k$를 $4$ 이상인 짝수라 하고, $z \in \mathfrak{H}$에 대하여 $q = \exp(2\pi i z)$로 쓴다. $\zeta(k)$는 실수이고 $\zeta(k) \ge 1$이다.

1. ($q$의 급수) 모든 $z \in \mathfrak{H}$에서 $\sigma_{k-1}(n)\,q^n$의 급수는 절대수렴하고
   $$
   \begin{aligned}
   \mathbf{G}_k(z) &= 2\zeta(k) \\
   &{}+ \frac{2(2\pi i)^k}{(k - 1)!} \sum_{n=1}^{\infty} \sigma_{k-1}(n)\,q^n
   \end{aligned}
   $$
   이다.
2. (모듈러 형식) $\mathbf{G}_k \in \mathbf{M}_k$이고 $\mathbf{G}_k(\infty) = 2\zeta(k) \ne 0$이다.

**정규화.** 함수
$$
\mathbf{E}_k = \frac{1}{2\zeta(k)}\,\mathbf{G}_k
$$
를 **정규화한 아이젠슈타인 급수**(normalized Eisenstein series)라 한다.

3. (상수항이 $1$) $\mathbf{E}_k \in \mathbf{M}_k$이고 $\mathbf{E}_k(\infty) = 1$이다. 따라서 $\mathbf{E}_k$는 영함수도 첨점 형식도 아니다. 또 $\mathbf{E}_k(-\overline{z}) = \overline{\mathbf{E}_k(z)}$이다.
4. (유리수인 계수) $k = 2h$라 하고
   $$
   c_k = -\frac{2 \cdot 4^h}{(2h - 1)!\;b_h}
   $$
   로 두면 $c_k$는 $0$이 아닌 유리수이고
   $$
   \mathbf{E}_k(z) = 1 + c_k \sum_{n=1}^{\infty} \sigma_{k-1}(n)\,q^n
   $$
   이다. 따라서 $\mathbf{E}_k$의 $q$-전개의 계수는 모두 유리수이다. $k$가 $4$의 배수이면 $c_k > 0$이고, $4$의 배수가 아니면 $c_k < 0$이다. $c_k$는 이 항목과 이것을 인용하는 곳에서 쓰는 이름이다.
5. (작은 무게) 다음이 성립한다.
   $$
   \begin{aligned}
   \mathbf{E}_4(z) &= 1 + 240 \sum_{n=1}^{\infty} \sigma_3(n)\,q^n, \\
   \mathbf{E}_6(z) &= 1 - 504 \sum_{n=1}^{\infty} \sigma_5(n)\,q^n, \\
   \mathbf{E}_8(z) &= 1 + 480 \sum_{n=1}^{\infty} \sigma_7(n)\,q^n, \\
   \mathbf{E}_{10}(z) &= 1 - 264 \sum_{n=1}^{\infty} \sigma_9(n)\,q^n, \\
   \mathbf{E}_{12}(z) &= 1 \\
   &\quad + \frac{65520}{691} \sum_{n=1}^{\infty} \sigma_{11}(n)\,q^n, \\
   \mathbf{E}_{14}(z) &= 1 - 24 \sum_{n=1}^{\infty} \sigma_{13}(n)\,q^n.
   \end{aligned}
   $$
   특히 $\mathbf{E}_4$, $\mathbf{E}_6$, $\mathbf{E}_8$, $\mathbf{E}_{10}$, $\mathbf{E}_{14}$의 $q$-전개의 계수는 모두 정수이다. $\mathbf{E}_{12}$의 $q$의 계수 $\frac{65520}{691}$은 정수가 아니다.
:::

:::english
The upper half-plane $\mathfrak{H}$ is that of the entry on it, the Eisenstein series $\mathbf{G}_k$ those of the entry on Eisenstein series, modular forms, $\mathbf{M}_k$ and cusp forms those of the entry on modular forms, and $q$-expansions, their coefficients and $f(\infty)$ those of the entry on $q$-expansions. The numbers $\sigma_r(n)$ are those of the entry on sums of powers of divisors, $\zeta$ is the Riemann zeta function, and $\pi$, the complex exponential function $\exp$, factorials and rational numbers are those of the entries on them. Sums of series and absolute convergence are those of the entries on complex series and their absolute convergence, conjugates those of the entry on them, and the convention of writing real numbers in the place of complex numbers is that of the entry on the complex field. For a natural number $h$, the rational number $b_h$ is that of the entry on the values of the zeta function at even integers, that is, $b_h = (-1)^{h+1}\,2\zeta(2h)/\pi^{2h}$.

Let $k$ be an even integer with $k \ge 4$ and write $q = \exp(2\pi i z)$ for $z \in \mathfrak{H}$. The number $\zeta(k)$ is real and $\zeta(k) \ge 1$.

1. (Series in $q$) For every $z \in \mathfrak{H}$ the series of $\sigma_{k-1}(n)\,q^n$ converges absolutely and
   $$
   \begin{aligned}
   \mathbf{G}_k(z) &= 2\zeta(k) \\
   &{}+ \frac{2(2\pi i)^k}{(k - 1)!} \sum_{n=1}^{\infty} \sigma_{k-1}(n)\,q^n.
   \end{aligned}
   $$
2. (Modular form) $\mathbf{G}_k \in \mathbf{M}_k$ and $\mathbf{G}_k(\infty) = 2\zeta(k) \ne 0$.

**Normalization.** The function
$$
\mathbf{E}_k = \frac{1}{2\zeta(k)}\,\mathbf{G}_k
$$
is called the **normalized Eisenstein series**.

3. (Constant term $1$) $\mathbf{E}_k \in \mathbf{M}_k$ and $\mathbf{E}_k(\infty) = 1$. Hence $\mathbf{E}_k$ is neither the zero function nor a cusp form. Moreover $\mathbf{E}_k(-\overline{z}) = \overline{\mathbf{E}_k(z)}$.
4. (Rational coefficients) Let $k = 2h$ and put
   $$
   c_k = -\frac{2 \cdot 4^h}{(2h - 1)!\;b_h}.
   $$
   Then $c_k$ is a nonzero rational number and
   $$
   \mathbf{E}_k(z) = 1 + c_k \sum_{n=1}^{\infty} \sigma_{k-1}(n)\,q^n.
   $$
   Hence all coefficients of the $q$-expansion of $\mathbf{E}_k$ are rational. If $k$ is a multiple of $4$ then $c_k > 0$, and otherwise $c_k < 0$. The name $c_k$ is used in this entry and where it is cited.
5. (Small weights) We have
   $$
   \begin{aligned}
   \mathbf{E}_4(z) &= 1 + 240 \sum_{n=1}^{\infty} \sigma_3(n)\,q^n, \\
   \mathbf{E}_6(z) &= 1 - 504 \sum_{n=1}^{\infty} \sigma_5(n)\,q^n, \\
   \mathbf{E}_8(z) &= 1 + 480 \sum_{n=1}^{\infty} \sigma_7(n)\,q^n, \\
   \mathbf{E}_{10}(z) &= 1 - 264 \sum_{n=1}^{\infty} \sigma_9(n)\,q^n, \\
   \mathbf{E}_{12}(z) &= 1 \\
   &\quad + \frac{65520}{691} \sum_{n=1}^{\infty} \sigma_{11}(n)\,q^n, \\
   \mathbf{E}_{14}(z) &= 1 - 24 \sum_{n=1}^{\infty} \sigma_{13}(n)\,q^n.
   \end{aligned}
   $$
   In particular all coefficients of the $q$-expansions of $\mathbf{E}_4$, $\mathbf{E}_6$, $\mathbf{E}_8$, $\mathbf{E}_{10}$ and $\mathbf{E}_{14}$ are integers. The coefficient $\frac{65520}{691}$ of $q$ in $\mathbf{E}_{12}$ is not an integer.
:::

## 직관

$\mathbf{G}_k(z)$는 정수의 쌍 $(m, n)$에 걸친 합입니다. $m$을 먼저 정하고 $n$에 대해 더하면, $m = 0$인 줄은 $z$가 들어 있지 않은 상수이고 $m \ne 0$인 줄은 [[lipschitz-formula|립시츠 공식]]이 다루는 합입니다. 립시츠 공식은 $m$번째 줄을 $q^m$의 급수로 바꿉니다. 모든 줄을 더하면 $d^{k-1}q^{dm}$을 자연수의 쌍 $(d, m)$에 대해 더한 것이 되고, $q^n$의 계수로 $n$의 약수의 $k - 1$제곱의 합이 나타납니다.

$k$가 짝수라는 가정은 $m$번째 줄과 $-m$번째 줄이 같은 값을 준다는 데 쓰입니다. 그래서 자연수 $m$의 줄만 더하고 두 배 하면 됩니다. $k$가 홀수이면 두 줄이 서로 지워지고 모든 것이 $0$이 됩니다.

$\mathbf{G}_k$의 계수에는 $\pi$의 거듭제곱이 섞여 있습니다. 상수항으로 나누면 $\pi$가 모두 약분되어 유리수만 남습니다. $\zeta(k)$가 $\pi^k$의 유리수배라는 사실이 여기서 쓰입니다. 정수로 된 산술함수 $\sigma_{k-1}$이 대칭이 많은 함수의 계수가 된다는 것이 이 정리가 말하는 바입니다.

나누는 수를 고르는 방법은 책마다 다릅니다. 여기서는 상수항을 $1$로 맞추고, $q$의 계수를 $1$로 맞추는 책도 있습니다. 두 함수는 상수배만큼 다릅니다.

## 증명

:::idea
합을 $m$으로 묶어 $m = 0$, $m \ge 1$, $m \le -1$로 나누고, $m \ge 1$마다 립시츠 공식을 $mz$에 쓴다. 얻은 이중 급수를 약수로 묶으면 (1)이다. (2)의 "$\infty$에서 유계"는 (1)의 급수가 $q$의 멱급수라는 데서 나온다.
:::

:::hint
$mz \in \mathfrak{H}$이고 $\exp(2\pi i m z) = q^m$입니다.
:::

:::hint
(4)에서는 $(2\pi i)^{2h} = (-1)^h 4^h \pi^{2h}$과 $2\zeta(2h) = (-1)^{h+1} b_h \pi^{2h}$의 비를 구하세요.
:::

:::hint
(5)의 $\mathbf{E}_{12}$와 $\mathbf{E}_{14}$에는 $b_6$과 $b_7$이 필요합니다. [[zeta-at-even-integers|짝수에서의 제타 함수의 값]]의 재귀식에 $13!$과 $15!$을 곱해 계산하세요.
:::

:::proof
$k$가 짝수이므로 $\zeta(k)$는 [[zeta-at-even-integers|짝수에서의 제타 함수의 값]]의 (1)에 의해 $\sum_{n=1}^{\infty} \frac{1}{n^k}$이고 $1$ 이상이다.

**1의 증명.** $z \in \mathfrak{H}$를 정한다. $(0, 0)$이 아닌 정수의 순서쌍 전체를 $P$라 하자. [[eisenstein-series|아이젠슈타인 급수]]의 (1)에 의해 $(m, n)$에서의 값이 $(mz + n)^{-k}$인 함수는 $P$ 위에서 절대합가능하다. $(m, n)$을 $m$으로 보내는 함수 $P \to \mathbb{Z}$로 $P$를 조각내고 조각 위의 합을 $H(m)$이라 하면, [[absolutely-summable-complex-function|복소수값 함수의 합]]의 (5)의 (ii)에 의해 $H$는 $\mathbb{Z}$ 위에서 절대합가능하고 $\mathbf{G}_k(z) = \sum_{m \in \mathbb{Z}} H(m)$이다. 같은 항목의 (8)의 (i)에 의해
$$
\begin{aligned}
\mathbf{G}_k(z) &= H(0) \\
&\quad + \sum_{m=1}^{\infty} \bigl(H(m) + H(-m)\bigr)
\end{aligned}
$$
이다.

($m = 0$) 같은 항목의 (4)로 $(0, n)$을 $n$으로 옮기면 $H(0)$은 $0$이 아닌 정수 $n$ 전체 위에서 $n^{-k}$을 더한 것이다. $0$에서의 값을 $0$으로 두어 $\mathbb{Z}$ 위의 함수로 넓혀도 (5)의 (i)에 의해 합은 같고, (8)의 (i)과 $(-n)^{-k} = n^{-k}$에 의해
$$
H(0) = 2 \sum_{n=1}^{\infty} \frac{1}{n^k} = 2\zeta(k)
$$
이다.

($m \ne 0$) $m$을 자연수라 하자. 같은 항목의 (4)에 의해 $H(m) = \sum_{n \in \mathbb{Z}} (mz + n)^{-k}$이다. $n$을 $-n$으로 옮기고 $k$가 짝수임을 쓰면
$$
\begin{aligned}
H(-m) &= \sum_{n \in \mathbb{Z}} (-mz + n)^{-k} \\
&= \sum_{n \in \mathbb{Z}} (-mz - n)^{-k} \\
&= H(m)
\end{aligned}
$$
이다. [[upper-half-plane|상반평면]]의 (3)에 의해 $mz \in \mathfrak{H}$이고 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]에 의해 $\exp(2\pi i m z) = q^m$이다. $k$가 짝수이므로 $(-2\pi i)^k = (2\pi i)^k$이고, [[lipschitz-formula|립시츠 공식]]의 (2)를 $mz$에 쓰면
$$
H(m) = \frac{(2\pi i)^k}{(k - 1)!} \sum_{d=1}^{\infty} d^{k-1} q^{dm}
$$
이다.

(더하기) [[q-expansion|주기함수의 q-전개]]의 (1)에 의해 $|q| < 1$이다. [[divisor-power-sums|약수의 거듭제곱의 합]]의 (5)에 $r = k - 1$, $x = q$를 넣으면 $\sigma_{k-1}(n)\,q^n$의 급수는 절대수렴하고
$$
\begin{aligned}
&\sum_{m=1}^{\infty} \sum_{d=1}^{\infty} d^{k-1} q^{dm} \\
&\quad = \sum_{n=1}^{\infty} \sigma_{k-1}(n)\,q^n
\end{aligned}
$$
이다. $H(m) + H(-m) = 2H(m)$이므로 (1)의 등식이 나온다.

**2의 증명.** [[eisenstein-series|아이젠슈타인 급수]]의 (2)와 (3)에 의해 $\mathbf{G}_k$는 (M1)과 (M2)를 만족한다. $a_0 = 2\zeta(k)$, 자연수 $n$에서 $a_n = \frac{2(2\pi i)^k}{(k - 1)!}\,\sigma_{k-1}(n)$으로 둔다. $0 < |x| < 1$인 모든 복소수 $x$에서 [[divisor-power-sums|약수의 거듭제곱의 합]]의 (5)에 의해 $\sum_{n=0}^{\infty} a_n x^n$은 수렴한다. [[q-expansion|주기함수의 q-전개]]의 (5)에 의해 $z$에서의 값이 $\sum_{n=0}^{\infty} a_n q^n$인 함수는 $q$-전개를 갖고 그 계수는 $(a_n)_{n \ge 0}$이다. (1)에 의해 이 함수는 $\mathbf{G}_k$이다. $q$-전개를 갖는 함수는 $\infty$에서 유계이므로 (M3)이 성립하고, $\mathbf{G}_k(\infty) = a_0 = 2\zeta(k) \ge 2$이다.

**3의 증명.** [[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (1)에 의해 $\mathbf{E}_k \in \mathbf{M}_k$이고 $\mathbf{E}_k(\infty) = \frac{1}{2\zeta(k)} \cdot 2\zeta(k) = 1$이다. 영함수와 첨점 형식의 상수항은 $0$이므로 $\mathbf{E}_k$는 어느 쪽도 아니다. $2\zeta(k)$는 실수이므로 [[eisenstein-series|아이젠슈타인 급수]]의 (5)의 양변을 그것으로 나누면 마지막 등식이 된다.

**4의 증명.** $i^{2h} = (-1)^h$이므로 $(2\pi i)^{2h} = (-1)^h 4^h \pi^{2h}$이고, $b_h$의 정의에서 $\zeta(2h) = \frac{(-1)^{h+1} b_h}{2}\,\pi^{2h}$이다. $\zeta(2h) \ne 0$이므로 $b_h \ne 0$이다. (1)을 $2\zeta(k)$로 나누면 급수에 곱해진 상수는
$$
\begin{aligned}
&\frac{(2\pi i)^{2h}}{(2h - 1)!\;\zeta(2h)} \\
&\quad = \frac{2\,(-1)^h\,4^h}{(2h - 1)!\,(-1)^{h+1}\,b_h} \\
&\quad = c_k
\end{aligned}
$$
이다. [[zeta-at-even-integers|짝수에서의 제타 함수의 값]]의 (3)에 의해 $b_h$는 유리수이므로 $c_k$도 유리수이고, [[divisor-power-sums|약수의 거듭제곱의 합]]의 (2)에 의해 $\sigma_{k-1}(n)$은 자연수이다. $\zeta(2h) > 0$이므로 $b_h$의 부호는 $(-1)^{h+1}$의 부호와 같다. 따라서 $h$가 짝수이면 $b_h < 0$, $c_k > 0$이고 $h$가 홀수이면 $c_k < 0$이다. $k = 2h$가 $4$의 배수인 것은 정확히 $h$가 짝수일 때이다.

**5의 증명.** (4)의 $c_k$를 계산한다. [[zeta-at-even-integers|짝수에서의 제타 함수의 값]]의 (4)의 $b_2$, $b_3$, $b_4$, $b_5$를 넣으면
$$
\begin{aligned}
c_4 &= \frac{2 \cdot 16 \cdot 45}{3!} = 240, \\
c_6 &= -\frac{2 \cdot 64 \cdot 945}{5! \cdot 2} = -504, \\
c_8 &= \frac{2 \cdot 256 \cdot 4725}{7!} = 480, \\
c_{10} &= -\frac{2 \cdot 1024 \cdot 93555}{9! \cdot 2} = -264
\end{aligned}
$$
이다.

$b_6$은 같은 항목의 (2)의 식에 $k = 6$을 넣고 $13!$을 곱해 구한다. $j = 0, \dots, 5$에서 $\frac{13!\,b_j}{(13 - 2j)!}$은 차례로 $1$, $52$, $-\frac{1144}{3}$, $\frac{18304}{7}$, $-\frac{54912}{5}$, $\frac{66560}{3}$이므로
$$
\begin{aligned}
13!\,b_6 &= 13 - \Bigl(1 + 52 - \frac{1144}{3} \\
&\qquad + \frac{18304}{7} - \frac{54912}{5} \\
&\qquad + \frac{66560}{3}\Bigr) \\
&= -\frac{1415168}{105}
\end{aligned}
$$
이다. $13! = 156 \cdot 11!$이므로
$$
\begin{aligned}
c_{12} &= -\frac{2 \cdot 4^6 \cdot 156}{13!\,b_6} \\
&= \frac{8192 \cdot 156 \cdot 105}{1415168} \\
&= \frac{65520}{691}
\end{aligned}
$$
이다($1415168 = 2048 \cdot 691$이고 $8192 = 4 \cdot 2048$, $4 \cdot 156 \cdot 105 = 65520$).

$b_7$은 $k = 7$을 넣고 $15!$을 곱해 구한다. $j = 0, \dots, 6$에서 $\frac{15!\,b_j}{(15 - 2j)!}$은 차례로 $1$, $70$, $-728$, $\frac{22880}{3}$, $-54912$, $232960$, $-\frac{1415168}{3}$이므로
$$
\begin{aligned}
15!\,b_7 &= 15 - \Bigl(1 + 70 - 728 \\
&\qquad + \frac{22880}{3} - 54912 \\
&\qquad + 232960 - \frac{1415168}{3}\Bigr) \\
&= 286720
\end{aligned}
$$
이다. $15! = 210 \cdot 13!$이므로
$$
\begin{aligned}
c_{14} &= -\frac{2 \cdot 4^7 \cdot 210}{15!\,b_7} \\
&= -\frac{32768 \cdot 210}{286720} = -24
\end{aligned}
$$
이다.

$\sigma_r(n)$은 자연수이므로 $c_k$가 정수인 다섯 경우에는 모든 계수가 정수이다. $\sigma_{11}(1) = 1$이므로 $\mathbf{E}_{12}$의 $q$의 계수는 $\frac{65520}{691}$이고, $65520 = 94 \cdot 691 + 566$이므로 정수가 아니다.
:::

## 예시와 반례

:::example[$\mathbf{G}_4$와 $\mathbf{G}_6$의 식]
$\zeta(4) = \frac{\pi^4}{90}$, $(2\pi i)^4 = 16\pi^4$이므로 (1)은
$$
\begin{aligned}
\mathbf{G}_4(z) &= \frac{\pi^4}{45} \\
&\quad + \frac{16\pi^4}{3} \sum_{n=1}^{\infty} \sigma_3(n)\,q^n
\end{aligned}
$$
입니다. $\zeta(6) = \frac{\pi^6}{945}$, $(2\pi i)^6 = -64\pi^6$이므로
$$
\begin{aligned}
\mathbf{G}_6(z) &= \frac{2\pi^6}{945} \\
&\quad - \frac{16\pi^6}{15} \sum_{n=1}^{\infty} \sigma_5(n)\,q^n
\end{aligned}
$$
입니다. 상수항으로 나누면 $\frac{16}{3} \cdot 45 = 240$과 $\frac{16}{15} \cdot \frac{945}{2} = 504$가 나옵니다.
:::

:::example[$\mathbf{E}_4(i)$를 $q$의 급수로 계산하기]
$z = i$이면 $q = \exp(-2\pi)$는 약 $0.00186744$입니다. $\sigma_3(2) = 9$, $\sigma_3(3) = 28$이므로 처음 세 항까지의 $1 + 240q + 2160q^2$은 약 $1.455719$이고, $6720q^3$까지 더하면 약 $1.455763$입니다. 쌍 $(m, n)$에 걸친 합을 $\max\{|m|, |n|\} \le 60$까지 더해 $2\zeta(4)$로 나눈 값은 약 $1.45572$입니다. $q$의 급수는 네 항으로 거기까지 갑니다.
:::

:::counterexample[무게가 홀수인 경우의 (1)]
$k$가 $3$ 이상인 홀수이면 $\mathbf{G}_k$는 영함수입니다([[eisenstein-series|아이젠슈타인 급수]]의 (4)). 그런데 (1)의 오른쪽은 $\zeta(k)$가 $0$이 아니므로 $q$-전개로 보면 상수항이 $0$이 아닙니다. 그래서 짝수라는 가정 없이 (1)을 쓸 수 없습니다. $H(-m) = H(m)$이 $H(-m) = -H(m)$으로 바뀌는 것이 어긋나는 자리입니다. 홀수 $k$에서는 $2\zeta(k)$ 대신 $0$이 상수항이므로, $\mathbf{G}_k$를 상수항으로 나누어 $\mathbf{E}_k$를 정할 수도 없습니다.
:::

## 확인 질문

:::check[$\mathbf{E}_k$의 $q$의 계수와 $q^2$의 계수의 비는 얼마인가?]
$q$의 계수는 $c_k$, $q^2$의 계수는 $c_k\,\sigma_{k-1}(2) = c_k(1 + 2^{k-1})$이므로 뒤의 것이 앞의 것의 $1 + 2^{k-1}$배입니다. $k = 4$이면 $2160 = 9 \cdot 240$입니다.
:::

:::check[$\mathbf{G}_k$를 $0$이 아닌 다른 상수로 나누어 $q$의 계수를 $1$로 맞추면 상수항은 얼마인가?]
$\frac{1}{c_k}$입니다. $k = 4$이면 $\frac{1}{240}$, $k = 6$이면 $-\frac{1}{504}$입니다. 이것도 무게 $k$인 모듈러 형식이고, $\mathbf{E}_k$의 $\frac{1}{c_k}$배입니다.
:::
