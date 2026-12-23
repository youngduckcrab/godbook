---
title: 무게 2 의 아이젠슈타인 급수
title_en: The Eisenstein Series of Weight Two
aliases: [E₂, G₂, 아이젠슈타인 급수 E₂, Eisenstein series of weight 2, quasi-modular form E₂]
kind: theorem
field: number-theory
msc: ["11F11", "11A25"]
level: undergrad
proof: full
summary: "𝐄₂ 를 1 − 24Σσ₁(n)qⁿ 으로 정하고 𝐆₂ = (π²/3)𝐄₂ 로 둔다. 𝐆₂(z) 는 1/(mz + n)² 을 n 에 대해 먼저, 그다음 m 에 대해 더한 값이고, z⁻²𝐆₂(−1/z) 는 같은 항을 m 에 대해 먼저, 그다음 n 에 대해 더한 값이다."
requires: [harmonic-series-diverges, definition-of-pi, complex-field, complex-conjugate, modulus-of-complex-number, power-of-a-complex-number, complex-exponential-function, complex-series, absolute-convergence-of-complex-series, absolutely-summable-complex-function, lipschitz-formula, zeta-at-even-integers, divisor-functions, divisor-power-sums, upper-half-plane, lattice-lower-bound, q-expansion]
sources:
  - ref: cohen-introduction-modular-forms
    loc: "3.4절 Fourier Expansions, Exercise 3.15 의 1, p.17; 3.6절 The Ramanujan Delta Function, Definition 3.22 와 그 앞, p.20–21; Exercise 3.24, p.21"
    checked: original
    note: "𝐄₂ 의 정의가 Definition 3.22 이고, 상수 2ζ(2) = π²/3 도 출처에 있다. 출처는 합의 차례를 다루는 대신 헤케의 수렴 인자 |mτ + n|^{−2s} 를 곱한 합의 s → 0 극한으로 G₂* 를 만든다. 이 항목은 수렴 인자를 쓰지 않고 합의 차례를 정해 더한다. Exercise 3.24 의 E₂(τ) = −24(−1/24 + Σ m/(q^{−m} − 1)) 은 (1)의 둘째 식을 다시 적은 것이다. Exercise 3.15 의 1 은 Σσ_k(n)qⁿ = Σ nᵏqⁿ/(1 − qⁿ) 을 보이라는 문제이고, k = 1 이면 이 항목의 급수이다. 출처는 오른쪽을 'a Lambert series' 라 부른다."
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/ModularForms/EisensteinSeries/E2/Defs.lean:31–58 (e2Summand, G2, E2); E2/Summable.lean:54–103 (G2_partial_sum_eq, G2_eq_tsum_cexp, E2_eq_tsum_cexp), 170–195 (aux_sum_Ico_S_identity, tendsto_double_sum_S_act, tsum_symmetricIco_tsum_eq_S_act)"
    checked: original
    note: "출처는 G2 를 n 에 대해 먼저 더한 합을 m 에 대해 [−N, N] 에서 더한 극한으로 정의하고 q 의 급수를 정리로 얻는다. 이 항목은 거꾸로 q 의 급수로 정의한다. (2)가 두 정의가 같다는 것이고, m = 0 인 항의 합 2ζ(2) 와 m, −m 의 짝을 쓰는 것이 같다. (3)은 tsum_symmetricIco_tsum_eq_S_act 에 해당한다. 출처는 m = 0 인 항도 안쪽 합에 넣고, 이 항목은 그 항들의 합 π²/3 을 따로 적는다."
  - ref: eastwood-moore-four-squares
    loc: "10절 The Ramanujan ODE, (21), p.17, Lemma 5 뒤의 글, p.23; 2절 Theorem 1, p.3–4"
    checked: original
    note: "출처의 L(q) 가 𝐄₂ 이다. Theorem 1 은 증명에서 쓰는 1/(z + n)² 의 합의 공식이다. p.23 의 L(τ) − L(τ + 1/2) = −48(q + 4q³ + 6q⁵ + ⋯) 은 확인 질문 '$\\mathbf{E}_2(z + \\tfrac12)$의 $q$-전개는 무엇인가?' 의 함수를 쓴 식이다."
  - ref: rose-introduction-modular-forms
    loc: "1.2절 Basic definitions, Remark 4, p.3–4, Proposition 1 과 그 앞의 글, p.4–5, Remark 5, p.5; 1.3절 Quasi-modular forms, Remark 8, p.10"
    checked: original
    note: "Remark 5 가 E₂ 의 q-전개를 적는다. Remark 8 은 절대수렴하지 않는 이중 급수의 차례를 바꾸는 데서 변환식의 남는 항이 나온다고 말한다. Proposition 1 의 푸리에 전개는 k ≥ 1 에서, 곧 무게 2 에서도 성립한다고 p.4 에 적혀 있다. Remark 4 는 합의 차례를 바꾸려면 절대수렴해야 하고 그것은 k > 1 일 때뿐이라고 말한다. 반례 '모든 쌍에서 한꺼번에 더하기' 와 같은 내용이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 약수의 합 $\sigma_1(n)$은 [[divisor-functions|약수의 개수와 합]], "$q$-전개를 갖는다"와 $f(\infty)$는 [[q-expansion|주기함수의 q-전개]], 집합 위의 합과 절대합가능하다는 것은 [[absolutely-summable-complex-function|복소수값 함수의 합]]의 것이다. 급수의 합과 절대수렴은 [[complex-series]]와 [[absolute-convergence-of-complex-series]], 거듭제곱은 [[power-of-a-complex-number]], 원주율 $\pi$는 [[definition-of-pi]]의 것이다. $z \in \mathfrak{H}$에 대하여 $q = \exp(2\pi i z)$로 쓴다.

**정의.** 아래 (1)에 의해 수렴하는 급수로
$$
\begin{aligned}
\mathbf{E}_2(z) &= 1 - 24 \sum_{n=1}^{\infty} \sigma_1(n)\,q^n, \\
\mathbf{G}_2(z) &= \frac{\pi^2}{3}\,\mathbf{E}_2(z)
\end{aligned}
$$
인 두 함수 $\mathbf{E}_2$, $\mathbf{G}_2 : \mathfrak{H} \to \mathbb{C}$를 정하고, $\mathbf{E}_2$를 **무게 $2$의 아이젠슈타인 급수**(Eisenstein series of weight $2$)라 한다. "무게 $2$"는 이 이름의 일부이고, $\mathbf{E}_2$가 무게 $2$인 모듈러 형식이라는 말이 아니다.

다음이 성립한다. 아래에서 $z \in \mathfrak{H}$이고 $m$, $n$은 정수이다.

1. ($q$-전개) $\sigma_1(n)q^n$의 급수와 $dq^d/(1 - q^d)$의 급수는 절대수렴한다. $\mathbf{E}_2$는 정칙함수이고 $\mathbf{E}_2(z + 1) = \mathbf{E}_2(z)$이며 $q$-전개를 갖는다. 그 상수항은 $\mathbf{E}_2(\infty) = 1$이고 $n \ge 1$에서 $n$번째 계수는 $-24\sigma_1(n)$이다. 또
   $$
   \mathbf{E}_2(z) = 1 - 24 \sum_{d=1}^{\infty} \frac{d\,q^d}{1 - q^d}
   $$
   이다.
2. ($n$에 대해 먼저 더하기) $m \ne 0$이면 $n$에서의 값이 $(mz + n)^{-2}$인 함수는 $\mathbb{Z}$ 위에서 절대합가능하고, $m$에서의 값이 그 합인 함수는 $\mathbb{Z} - \{0\}$ 위에서 절대합가능하며
   $$
   \begin{aligned}
   &\mathbf{G}_2(z) = \frac{\pi^2}{3} \\
   &\quad + \sum_{m \in \mathbb{Z} - \{0\}} \sum_{n \in \mathbb{Z}} \frac{1}{(mz + n)^2}
   \end{aligned}
   $$
   이다.
3. ($m$에 대해 먼저 더하기) 모든 $n$에 대하여 $m$에서의 값이 $(mz + n)^{-2}$인 함수는 $\mathbb{Z} - \{0\}$ 위에서 절대합가능하고, $n$에서의 값이 그 합인 함수는 $\mathbb{Z}$ 위에서 절대합가능하며
   $$
   \begin{aligned}
   &z^{-2}\,\mathbf{G}_2(-1/z) \\
   &\quad = \frac{\pi^2}{3} \\
   &\qquad + \sum_{n \in \mathbb{Z}} \sum_{m \in \mathbb{Z} - \{0\}} \frac{1}{(mz + n)^2}
   \end{aligned}
   $$
   이다.
4. (켤레) $\mathbf{E}_2(-\overline{z}) = \overline{\mathbf{E}_2(z)}$이다. $t$가 양의 실수이면 $\mathbf{E}_2(it)$는 $1$보다 작은 실수이다.
:::

:::english
The upper half-plane $\mathfrak{H}$ is that of the entry on it, the sum of divisors $\sigma_1(n)$ that of the entry on the number and the sum of divisors, "having a $q$-expansion" and $f(\infty)$ are those of the entry on $q$-expansions, and sums over a set and absolute summability those of the entry on sums of complex-valued functions. Sums of series and absolute convergence are those of the entries on complex series and their absolute convergence, powers those of the entry on powers of a complex number, and $\pi$ that of the entry on the definition of pi. For $z \in \mathfrak{H}$ write $q = \exp(2\pi i z)$.

**Definition.** By the series, convergent by (1) below, we define two functions $\mathbf{E}_2$, $\mathbf{G}_2 : \mathfrak{H} \to \mathbb{C}$ by
$$
\begin{aligned}
\mathbf{E}_2(z) &= 1 - 24 \sum_{n=1}^{\infty} \sigma_1(n)\,q^n, \\
\mathbf{G}_2(z) &= \frac{\pi^2}{3}\,\mathbf{E}_2(z),
\end{aligned}
$$
and call $\mathbf{E}_2$ the **Eisenstein series of weight $2$**. The words "of weight $2$" are part of this name; they do not say that $\mathbf{E}_2$ is a modular form of weight $2$.

The following hold. Below, $z \in \mathfrak{H}$ and $m$, $n$ are integers.

1. ($q$-expansion) The series of $\sigma_1(n)q^n$ and of $dq^d/(1 - q^d)$ converge absolutely. The function $\mathbf{E}_2$ is holomorphic, $\mathbf{E}_2(z + 1) = \mathbf{E}_2(z)$, and it has a $q$-expansion. Its constant term is $\mathbf{E}_2(\infty) = 1$, and for $n \ge 1$ its $n$th coefficient is $-24\sigma_1(n)$. Moreover
   $$
   \mathbf{E}_2(z) = 1 - 24 \sum_{d=1}^{\infty} \frac{d\,q^d}{1 - q^d}.
   $$
2. (Summing over $n$ first) If $m \ne 0$, the function whose value at $n$ is $(mz + n)^{-2}$ is absolutely summable over $\mathbb{Z}$; the function whose value at $m$ is that sum is absolutely summable over $\mathbb{Z} - \{0\}$; and
   $$
   \begin{aligned}
   &\mathbf{G}_2(z) = \frac{\pi^2}{3} \\
   &\quad + \sum_{m \in \mathbb{Z} - \{0\}} \sum_{n \in \mathbb{Z}} \frac{1}{(mz + n)^2}.
   \end{aligned}
   $$
3. (Summing over $m$ first) For every $n$ the function whose value at $m$ is $(mz + n)^{-2}$ is absolutely summable over $\mathbb{Z} - \{0\}$; the function whose value at $n$ is that sum is absolutely summable over $\mathbb{Z}$; and
   $$
   \begin{aligned}
   &z^{-2}\,\mathbf{G}_2(-1/z) \\
   &\quad = \frac{\pi^2}{3} \\
   &\qquad + \sum_{n \in \mathbb{Z}} \sum_{m \in \mathbb{Z} - \{0\}} \frac{1}{(mz + n)^2}.
   \end{aligned}
   $$
4. (Conjugation) $\mathbf{E}_2(-\overline{z}) = \overline{\mathbf{E}_2(z)}$. If $t$ is a positive real number, then $\mathbf{E}_2(it)$ is a real number less than $1$.
:::

## 직관

지수가 $2$보다 크면 $1/(mz + n)^k$을 $(0, 0)$이 아닌 모든 정수의 쌍에서 한꺼번에 더할 수 있습니다. 지수가 $2$이면 항이 조금 모자라게 작습니다. 절댓값의 합이 무한이라서 "모든 쌍에 대한 합"이라는 말을 쓸 수 없습니다.

그래도 차례를 정하면 더할 수 있습니다. (2)는 $m$을 하나 정하고 그 가로줄을 모두 더한 뒤 가로줄들을 더하는 차례이고, (3)은 $n$을 정하고 세로줄부터 더하는 차례입니다. 두 식의 오른쪽에는 똑같은 항이 들어 있습니다. $m = 0$인 줄의 합 $2\zeta(2) = \pi^2/3$은 양쪽에서 따로 적었습니다.

$z$를 $-1/z$로 바꾸면 $m(-1/z) + n = (nz - m)/z$가 되어 $m$과 $n$의 자리가 바뀝니다. 그래서 $\mathbf{G}_2(z)$와 $z^{-2}\mathbf{G}_2(-1/z)$를 견주는 일은 두 차례의 합을 견주는 일이 됩니다. 합이 차례에 따라 달라지지 않는다면 둘은 같겠지만, 여기서는 그렇게 말할 근거가 없습니다.

## 증명

:::idea
(2)는 가로줄마다 $k = 2$인 립시츠 공식을 쓰고 약수별로 모은 것이다. (3)은 (2)의 $z$에 $-1/z$를 넣고 $m$과 $n$의 이름을 바꾼 뒤, $0$인 번호의 줄을 옮겨 적은 것이다.
:::

:::hint
$m \ge 1$이면 $mz \in \mathfrak{H}$이고 $\exp(2\pi i m z) = q^m$입니다. $m$과 $-m$의 가로줄의 합은 같습니다.
:::

:::hint
(3)에서는 $z^{-2}(m(-1/z) + n)^{-2} = (nz - m)^{-2}$입니다. $n = 0$인 항들의 합과 상수항 $z^{-2}\pi^2/3$이 무엇인지 보세요.
:::

:::proof
$z \in \mathfrak{H}$와 둘 다 $0$은 아닌 정수 $m$, $n$에 대하여 $mz + n \ne 0$이다([[lattice-lower-bound|격자점 mz + n 의 아래 어림]]의 (1)). [[zeta-at-even-integers|짝수에서의 제타 함수의 값]]의 (1)과 (4)에 의해 $\sum_{n=1}^{\infty} n^{-2} = \pi^2/6$이므로, [[absolutely-summable-complex-function|복소수값 함수의 합]]의 (5)의 (i)과 (8)의 (i)에 의해($0$에서의 값을 $0$으로 두면) $n$에서의 값이 $n^{-2}$인 함수는 $\mathbb{Z} - \{0\}$ 위에서 절대합가능하고 그 합은 $\pi^2/3$이다. 아래에서 이것을 제곱의 역수의 합이라 부른다.

**1의 증명.** [[q-expansion|주기함수의 q-전개]]의 (1)에 의해 $0 < |q| < 1$이다. [[divisor-power-sums|약수의 거듭제곱의 합]]의 (1)과 (5)를 $r = 1$, $x = q$에 쓰면 두 급수는 절대수렴하고 합이 같다. 이것은 $0 < |q| < 1$인 모든 $q$에서 성립하므로, [[q-expansion|주기함수의 q-전개]]의 (5)에 의해 $\mathbf{E}_2$는 $q$-전개를 갖고 그 계수는 적은 것과 같다. $q$-전개를 갖는 함수는 정칙이고 $z$를 $z + 1$로 바꾸어도 값이 같다.

**2의 증명.** $m \ge 1$이라 하자. $mz \in \mathfrak{H}$이고 $\exp(2\pi i m z) = q^m$이므로 $k = 2$인 [[lipschitz-formula|립시츠 공식]]의 (1)과 (2)에 의해 $n$에서의 값이 $(mz + n)^{-2}$인 함수는 절대합가능하고
$$
\sum_{n \in \mathbb{Z}} \frac{1}{(mz + n)^2} = -4\pi^2 \sum_{d=1}^{\infty} d\,q^{dm}
$$
이다. 이 값을 $H(m)$이라 하자. $m \le -1$이면 $(mz + n)^{-2} = (|m|z + (-n))^{-2}$이고 $n$을 $-n$으로 보내는 함수는 $\mathbb{Z}$에서 $\mathbb{Z}$로의 전단사이므로, [[absolutely-summable-complex-function|복소수값 함수의 합]]의 (4)에 의해 이때도 절대합가능하고 합은 $H(|m|)$이다. $H(m) = H(|m|)$, $H(0) = 0$으로 둔다.

[[divisor-power-sums|약수의 거듭제곱의 합]]의 (5)에 의해 $\sum_{d=1}^{\infty} dq^{dm}$을 $m$번째 항으로 하는 급수는 절대수렴하고 그 합은 $\sum_{n=1}^{\infty} \sigma_1(n)q^n$이다. 따라서 $H$는 $\mathbb{Z}$ 위에서 절대합가능하고([[absolutely-summable-complex-function|복소수값 함수의 합]]의 (8)의 (i)), $H(0) = 0$이므로 같은 항목의 (5)의 (i)에 의해
$$
\begin{aligned}
\sum_{m \in \mathbb{Z} - \{0\}} H(m) &= 2 \sum_{m=1}^{\infty} H(m) \\
&= -8\pi^2 \sum_{n=1}^{\infty} \sigma_1(n)\,q^n
\end{aligned}
$$
이다. $8\pi^2 = 24 \cdot \pi^2/3$이므로 여기에 $\pi^2/3$을 더하면 $\mathbf{G}_2(z)$이다.

**3의 증명.** $w = -1/z$로 두면 $w \in \mathfrak{H}$이고, 정수 $m$, $n$에 대하여 $mw + n = (nz - m)/z$이다. 따라서 둘 다 $0$은 아닌 $m$, $n$에서
$$
z^{-2}(mw + n)^{-2} = (nz - m)^{-2}
$$
이다. (2)를 $w$에 쓰고 양변에 $z^{-2}$을 곱하면
$$
\begin{aligned}
&z^{-2}\,\mathbf{G}_2(w) = \frac{\pi^2}{3z^2} \\
&\quad + \sum_{m \in \mathbb{Z} - \{0\}} \sum_{n \in \mathbb{Z}} \frac{1}{(nz - m)^2}
\end{aligned}
$$
이고, 안쪽과 바깥의 함수는 모두 절대합가능하다. $m \ne 0$일 때 안쪽 합에서 $n = 0$인 항은 $m^{-2}$이므로, [[absolutely-summable-complex-function|복소수값 함수의 합]]의 (5)의 (i)에 의해 안쪽 합은 $m^{-2} + K(m)$이다. 여기서
$$
K(m) = \sum_{n \in \mathbb{Z} - \{0\}} \frac{1}{(nz - m)^2}
$$
이다. 제곱의 역수의 합과 같은 항목의 (2)에 의해 $K$도 $\mathbb{Z} - \{0\}$ 위에서 절대합가능하고
$$
\begin{aligned}
z^{-2}\,\mathbf{G}_2(w) &= \frac{\pi^2}{3z^2} + \frac{\pi^2}{3} \\
&\quad + \sum_{m \in \mathbb{Z} - \{0\}} K(m)
\end{aligned}
$$
이다. 한편 $K(m)$을 정하는 식은 $m = 0$에서도 뜻이 있다. 제곱의 역수의 합에 의해 $(nz)^{-2} = z^{-2}n^{-2}$은 $n$에 대해 $\mathbb{Z} - \{0\}$ 위에서 절대합가능하고 그 합 $K(0)$은 $\pi^2/(3z^2)$이다. 절대합가능한 함수에 한 점에서의 값을 더 정해도 절대합가능하므로(같은 항목의 (5)의 (ii)를 $\{0\}$과 $\mathbb{Z} - \{0\}$에 쓴다) $K$는 $\mathbb{Z}$ 위에서 절대합가능하고
$$
z^{-2}\,\mathbf{G}_2(w) = \frac{\pi^2}{3} + \sum_{m \in \mathbb{Z}} K(m)
$$
이다. $m$을 $-m$으로 보내는 전단사로 옮기면(같은 항목의 (4)) 오른쪽의 합은 $\sum_{m \in \mathbb{Z}} \sum_{n \in \mathbb{Z} - \{0\}} (nz + m)^{-2}$이다. 첨자 $m$과 $n$의 이름을 서로 바꾸면 (3)의 식이다.

**4의 증명.** $\exp(2\pi i(-\overline{z})) = \exp(\overline{2\pi i z}) = \overline{q}$이다([[complex-exponential-function|복소 지수함수]]의 (4)). $\sigma_1(n)$은 실수이므로 [[complex-series|복소 급수]]의 (6)에 의해 $\mathbf{E}_2(-\overline{z})$는 $\mathbf{E}_2(z)$의 켤레이다. $z = it$이면 $q = \exp(-2\pi t)$는 양의 실수이고 $\sigma_1(n)q^n > 0$이므로 $\sum_{n=1}^{\infty}\sigma_1(n)q^n$은 양의 실수이다. 따라서 $\mathbf{E}_2(it) < 1$이다.
:::

## 예시와 반례

:::example[처음 몇 계수]
$\sigma_1(1), \dots, \sigma_1(6)$은 $1, 3, 4, 7, 6, 12$이므로
$$
\begin{aligned}
\mathbf{E}_2(z) = {}&1 - 24q - 72q^2 \\
&- 96q^3 - 168q^4 \\
&- 144q^5 - 288q^6 - \cdots
\end{aligned}
$$
입니다. $z = 2i$이면 $q = \exp(-4\pi)$는 약 $3.4873 \cdot 10^{-6}$이고 $\mathbf{E}_2(2i)$는 약 $0.9999163$입니다.
:::

:::counterexample[모든 쌍에서 한꺼번에 더하기]
$(m, n)$에서의 값이 $(mz + n)^{-2}$인 함수는 $(0, 0)$을 뺀 $\mathbb{Z} \times \mathbb{Z}$ 위에서 절대합가능하지 않습니다. $N \ge 1$이고 $\max\{|m|, |n|\} = N$이면 $|mz + n| \le (|z| + 1)N$이고, [[lattice-lower-bound|격자점 mz + n 의 아래 어림]]의 (3)에 의해 그런 쌍은 $8N$개입니다. 그래서 이 쌍들에서 절댓값의 합은 $\frac{8}{(|z| + 1)^2} \cdot \frac{1}{N}$ 이상이고, 조화급수는 발산합니다([[harmonic-series-diverges|조화급수의 발산]]). (2)와 (3)의 이중합을 "$\sum_{(m, n)}$"으로 줄여 쓸 수 없는 까닭입니다.
:::

## 확인 질문

:::check[(2)와 (3)의 이중합에는 $m = 0$인 항이 없다. 그 항들은 어디에 있는가?]
앞에 따로 적은 $\pi^2/3$입니다. $m = 0$이면 항은 $n^{-2}$($n \ne 0$)이고, 그 합은 $2\zeta(2) = \pi^2/3$입니다. 이 줄은 $z$를 품지 않아서 두 식에서 같은 수로 나타납니다.
:::

:::check[$\mathbf{E}_2(z + \tfrac12)$의 $q$-전개는 무엇인가?]
$\exp(2\pi i(z + \frac12)) = -q$이므로 $1 - 24\sum_{n=1}^{\infty} (-1)^n \sigma_1(n)\,q^n$, 곧 $1 + 24q - 72q^2 + 96q^3 - \cdots$입니다.
:::
