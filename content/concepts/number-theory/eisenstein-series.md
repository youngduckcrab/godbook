---
title: 아이젠슈타인 급수
title_en: Eisenstein Series
aliases: [아이젠슈타인 급수 G_k, 격자 위의 거듭제곱의 역수의 합, Eisenstein series, Eisenstein series of weight k, 𝐆ₖ]
kind: theorem
field: number-theory
msc: ["11F11", "40B05"]
level: undergrad
proof: full
summary: "3 이상인 정수 k 와 상반평면의 점 z 에 대하여, (0, 0) 이 아닌 모든 정수의 순서쌍 (m, n) 에 걸친 1/(mz + n)ᵏ 의 합 𝐆ₖ(z) 를 정한다. 이 합은 절대합가능하고 𝐆ₖ 는 정칙함수이다. z 를 z + 1 로 바꾸면 값이 같고 −1/z 로 바꾸면 zᵏ 이 곱해진다. k 가 홀수이면 𝐆ₖ 는 영함수이다."
requires: [set, function, cartesian-product, injective-surjective-bijective, absolute-value, even-and-odd, finite-set, number-of-elements-is-unique, order-properties-of-reals, power-of-a-real-number, comparison-test, sum-of-a-series, sum-of-nonnegative-terms-over-a-set, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, power-of-a-complex-number, complex-finite-sum, complex-derivative, complex-derivative-rules, series-of-holomorphic-functions, upper-half-plane, lattice-lower-bound, two-generators-of-sl2z, modular-group-is-a-free-product, moebius-action-on-upper-half-plane, weight-k-transformation, absolutely-summable-complex-function]
sources:
  - ref: stein-modular-forms
    loc: "2.1절 Examples of Modular Forms of Level 1, 식 (2.1.1), Proposition 2.1, Proposition 2.2 의 증명, p.13–14"
    checked: original
    note: "정의와 (3)의 근거이다. 출처는 짝수 k ≥ 4 에서만 G_k 를 정하고, 합의 기호에 별표를 붙여 mz + n ≠ 0 인 정수 m, n 에 걸친 합임을 나타낸다. (3)의 두 등식을 출처도 정수의 쌍을 옮기는 가역인 함수로 보인다. 정칙함수라는 것은 'See [Ser73, § VII.2.3]' 이라고만 하고, 이 항목은 껍질마다 누르는 어림으로 증명한다. 확인 질문 '$m = 0$인 쌍의 항만 모으면 얼마인가?'의 합은 Proposition 2.2 의 증명에 나온다."
  - ref: rose-introduction-modular-forms
    loc: "1.2절 Basic definitions, Definition 2, Theorem 1 과 그 증명, Remark 4, p.3–4"
    checked: original
    note: "출처는 무게를 2k 로 적고 k > 1 에서 두 등식을 보인다. Remark 4 는 G_{2k} 를 m 을 바깥, n 을 안쪽에 둔 이중 급수로 적고, 합의 순서를 바꾸는 데 절대수렴이 쓰인다고 적는다. 확인 질문 '$m$을 정해 두고 $n$에 대해 먼저 더한 뒤 $m$에 대해 더해도 $\\mathbf{G}_k(z)$가 나오는가?'가 그 이중 급수를 다루고, 반례 '지수가 $2$인 경우'는 출처가 k > 1 이라는 조건이 필요하다고 한 자리의 것이다."
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/ModularForms/EisensteinSeries/Summable.lean:88 (r), 130 (r_mul_max_le), 142 (summand_bound); Mathlib/NumberTheory/ModularForms/EisensteinSeries/UniformConvergence.lean:42 (eisensteinSeries_tendstoLocallyUniformly); Mathlib/NumberTheory/ModularForms/EisensteinSeries/QExpansion.lean:210–217 (summable_eisSummand, summable_prod_eisSummand)"
    checked: original
    note: "출처도 |mz + n| 을 z 에 따라 정해지는 양수와 max{|m|, |n|} 의 곱으로 아래에서 눌러 k ≥ 3 에서 절대수렴과 국소적으로 고른 수렴을 얻는다. 누르는 양수는 이 항목의 것과 다르다."
  - ref: cohen-introduction-modular-forms
    loc: "2절 Elliptic Functions, p.7, 9 와 Proposition 2.5, p.9; 3.1절, Remarks 3.2 의 1, p.10; 3.6절 The Ramanujan Delta Function, p.20–21"
    checked: original
    note: "출처는 격자 Λ 의 0 이 아닌 원소의 k제곱의 역수의 합 G_k(Λ) 를 먼저 정하고, k 가 홀수이면 0 이라고 적는다((4)). Λ 의 기저를 τ, 1 로 잡은 것이 이 항목의 급수이고, Proposition 2.5 는 (3)의 마지막 등식을 격자의 기저 바꾸기와 동차성으로 얻는다. 3.6절은 무게 2 의 경우를 수렴 때문에 뺐다고 밝히고 |mτ + n|^{−2s} 을 곱한 합으로 다룬다. 반례 '지수가 $2$인 경우'가 그 자리이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 집합 위의 합 $\sum_{a \in A}$와 절대합가능하다는 것은 [[absolutely-summable-complex-function|복소수값 함수의 합]]의 것이다. 정수 지수의 거듭제곱은 [[power-of-a-complex-number]], 절댓값은 [[modulus-of-complex-number]], 켤레는 [[complex-conjugate]], 정수와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 정칙함수는 [[complex-derivative|복소 미분]]의 것이다. $SL_2(\mathbb{Z})$의 작용 $\gamma \cdot z$는 [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]], 아랫줄은 [[two-generators-of-sl2z|SL₂(ℤ) 의 두 행렬 S, T 와 아랫줄]]의 것이다. 실수 항의 급수의 합은 [[sum-of-a-series]]의 것이다.

$k$를 $3$ 이상인 정수라 하고
$$
\begin{aligned}
P = \{(m, n) \in{} &\mathbb{Z} \times \mathbb{Z} : \\
&(m, n) \ne (0, 0)\}
\end{aligned}
$$
로 쓴다.

**아이젠슈타인 급수.** $z \in \mathfrak{H}$일 때, 아래 (1)에 의해 $(m, n)$에서의 값이 $(mz + n)^{-k}$인 함수는 $P$ 위에서 정해지고 절대합가능하다. $z$에서의 값이
$$
\mathbf{G}_k(z) = \sum_{(m, n) \in P} \frac{1}{(mz + n)^k}
$$
인 함수 $\mathbf{G}_k : \mathfrak{H} \to \mathbb{C}$를 **무게 $k$인 아이젠슈타인 급수**(Eisenstein series of weight $k$)라 한다. 이 이름의 "급수"는 집합 $P$ 위의 합을 가리킨다.

다음이 성립한다. 아래에서 $z \in \mathfrak{H}$이다.

1. (절대합가능) 모든 $(m, n) \in P$에서 $mz + n \ne 0$이고, $(m, n)$에서의 값이 $(mz + n)^{-k}$인 함수는 $P$ 위에서 절대합가능하다. $R$이 $1$ 이상인 실수, $y_0$이 양의 실수이고 $|z| \le R$, $y_0 \le \operatorname{Im} z$이면
   $$
   \begin{aligned}
   &\sum_{(m, n) \in P} \frac{1}{|mz + n|^k} \\
   &\quad \le 8\Bigl(\frac{2R}{y_0}\Bigr)^k \sum_{N=1}^{\infty} \frac{1}{N^{k-1}}
   \end{aligned}
   $$
   이다.
2. (정칙) $\mathbf{G}_k$는 정칙함수이다.
3. (변환) $\mathbf{G}_k(z + 1) = \mathbf{G}_k(z)$이고
   $$
   \mathbf{G}_k(-1/z) = z^k\,\mathbf{G}_k(z)
   $$
   이다. 따라서 $\gamma \in SL_2(\mathbb{Z})$의 아랫줄이 $(c, d)$이면
   $$
   \mathbf{G}_k(\gamma \cdot z) = (cz + d)^k\,\mathbf{G}_k(z)
   $$
   이다.
4. (홀수 무게) $k$가 홀수이면 $\mathbf{G}_k$는 영함수이다.
5. (켤레) $\mathbf{G}_k(-\overline{z}) = \overline{\mathbf{G}_k(z)}$이다.
:::

:::english
The upper half-plane $\mathfrak{H}$ is that of the entry on the upper half-plane, and the sum $\sum_{a \in A}$ over a set and absolute summability are those of the entry on sums of complex-valued functions. Powers with integer exponents, absolute values and conjugates are those of the entries on them, the convention of writing integers and real numbers in the place of complex numbers is that of the entry on the complex field, and holomorphic functions are those of the entry on complex derivatives. The action $\gamma \cdot z$ of $SL_2(\mathbb{Z})$ is that of the entry on the action of $SL_2(\mathbb{Z})$ on the upper half-plane, and bottom rows are those of the entry on the matrices $S$ and $T$. Sums of series of real terms are those of the entry on the sum of a series.

Let $k$ be an integer with $k \ge 3$ and write
$$
\begin{aligned}
P = \{(m, n) \in{} &\mathbb{Z} \times \mathbb{Z} : \\
&(m, n) \ne (0, 0)\}
\end{aligned}.
$$

**Eisenstein series.** For $z \in \mathfrak{H}$, by (1) below the function whose value at $(m, n)$ is $(mz + n)^{-k}$ is defined and absolutely summable over $P$. The function $\mathbf{G}_k : \mathfrak{H} \to \mathbb{C}$ whose value at $z$ is
$$
\mathbf{G}_k(z) = \sum_{(m, n) \in P} \frac{1}{(mz + n)^k}
$$
is called the **Eisenstein series of weight $k$**. The word "series" in this name refers to the sum over the set $P$.

The following hold. Below, $z \in \mathfrak{H}$.

1. (Absolute summability) We have $mz + n \ne 0$ for every $(m, n) \in P$, and the function whose value at $(m, n)$ is $(mz + n)^{-k}$ is absolutely summable over $P$. If $R$ is a real number with $R \ge 1$, $y_0$ is a positive real number, $|z| \le R$ and $y_0 \le \operatorname{Im} z$, then
   $$
   \begin{aligned}
   &\sum_{(m, n) \in P} \frac{1}{|mz + n|^k} \\
   &\quad \le 8\Bigl(\frac{2R}{y_0}\Bigr)^k \sum_{N=1}^{\infty} \frac{1}{N^{k-1}}.
   \end{aligned}
   $$
2. (Holomorphy) $\mathbf{G}_k$ is holomorphic.
3. (Transformation) We have $\mathbf{G}_k(z + 1) = \mathbf{G}_k(z)$ and
   $$
   \mathbf{G}_k(-1/z) = z^k\,\mathbf{G}_k(z).
   $$
   Consequently, if $\gamma \in SL_2(\mathbb{Z})$ has bottom row $(c, d)$, then
   $$
   \mathbf{G}_k(\gamma \cdot z) = (cz + d)^k\,\mathbf{G}_k(z).
   $$
4. (Odd weight) If $k$ is odd, $\mathbf{G}_k$ is the zero function.
5. (Conjugation) $\mathbf{G}_k(-\overline{z}) = \overline{\mathbf{G}_k(z)}$.
:::

## 직관

$m$과 $n$이 모든 정수를 지날 때 $mz + n$은 평면에 놓인 격자의 점들을 지납니다. $\mathbf{G}_k(z)$는 그 격자에서 원점을 뺀 점 $w$마다 $1/w^k$을 더한 것입니다.

$z$를 $z + 1$로 바꾸면 격자는 그대로이고 점의 이름표 $(m, n)$만 바뀝니다. 차례를 정하지 않고 더하는 합이므로 값이 같습니다. $z$를 $-1/z$로 바꾸면 격자 전체가 $1/z$배가 됩니다. 점마다 $1/w^k$이 $z^k$배가 되므로 합도 $z^k$배가 됩니다. 이렇게 해서 모듈러 형식의 두 변환 등식이 격자의 대칭에서 나옵니다.

합이 정해지는 까닭은 점의 개수와 크기의 다툼입니다. $\max\{|m|, |n|\} = N$인 쌍은 $8N$개이고, 그런 쌍에서 $|mz + n|$은 $N$의 상수배보다 작아지지 않습니다. 그래서 껍질 $N$의 몫은 $N/N^k = 1/N^{k-1}$의 상수배 이하이고, $k \ge 3$이면 이것을 모두 더한 값이 유한합니다.

$k$가 홀수이면 격자의 점 $w$와 $-w$의 몫이 서로 지웁니다. 그래서 $0$이 아닌 함수를 얻을 수 있는 것은 $k$가 짝수일 때뿐입니다.

## 증명

:::idea
쌍을 $\max\{|m|, |n|\}$의 값에 따라 껍질로 나누고 격자점의 아래 어림으로 껍질마다 누른다. 변환 등식은 $P$에서 $P$로의 전단사로 합을 옮기는 것이다.
:::

:::hint
껍질 $N$의 쌍은 $8N$개이고 각 항의 절댓값은 $\bigl(\frac{2R}{y_0 N}\bigr)^k$ 이하입니다.
:::

:::hint
정칙이라는 것은 껍질마다의 유한 합 $f_N$을 항으로 하는 함수항 급수에서 보세요.
:::

:::hint
$m(z + 1) + n = mz + (m + n)$이고 $m \cdot (-1/z) + n = (nz - m)/z$입니다.
:::

:::proof
**1의 증명.** $(m, n) \in P$이면 [[lattice-lower-bound|격자점 mz + n 의 아래 어림]]의 (1)에 의해 $|mz + n| > 0$이다. 곧 $mz + n \ne 0$이다.

자연수 $N$에 대하여 $A_N = \{(m, n) \in \mathbb{Z} \times \mathbb{Z} : \max\{|m|, |n|\} = N\}$이라 하자. 같은 항목의 (3)에 의해 $A_N$은 원소가 $8N$개인 유한집합이다. $(m, n) \in P$이면 $\max\{|m|, |n|\}$은 자연수이므로, $(m, n)$에서의 값이 $\max\{|m|, |n|\}$인 함수 $P \to \mathbb{N}$이 있고 그 값이 $N$인 원소 전체가 $A_N$이다.

$R$과 $y_0$이 진술과 같다고 하자. $(m, n) \in A_N$이면 같은 항목의 (1)에 의해 $|mz + n| \ge y_0N/(2R)$이므로 $|mz + n|^{-k} \le \bigl(\frac{2R}{y_0}\bigr)^k N^{-k}$이고, 이런 쌍은 $8N$개이므로
$$
\begin{aligned}
&\sum_{(m, n) \in A_N} \frac{1}{|mz + n|^k} \\
&\quad \le 8\Bigl(\frac{2R}{y_0}\Bigr)^k \frac{1}{N^{k-1}}
\end{aligned}
$$
이다. $k - 1 \ge 2$이므로 [[comparison-test|비교 판정법]]의 (6)에 의해 $1/N^{k-1}$의 급수는 수렴한다. [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (8)에 의해 $P$ 위의 합은 $A_N$ 위의 합을 모든 $N$에 대해 더한 것이므로, 그 항목의 (3), (4)와 (10)의 (ii)에 의해 진술의 부등식이 성립하고 왼쪽은 유한하다. $z \in \mathfrak{H}$이면 $R = \max\{1, |z|\}$, $y_0 = \operatorname{Im} z$로 잡을 수 있으므로 함수는 언제나 절대합가능하다.

**2의 증명.** 자연수 $N$에 대하여 $z$에서의 값이
$$
f_N(z) = \sum_{(m, n) \in A_N} \frac{1}{(mz + n)^k}
$$
인 함수 $f_N : \mathfrak{H} \to \mathbb{C}$를 둔다. $(m, n) \in A_N$마다 $z$에서의 값이 $(mz + n)^{-k}$인 함수는 [[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (ii)와 (5)에 의해 $\mathfrak{H}$에서 정칙이고, $f_N$은 이런 함수 $8N$개의 합이므로 같은 항목의 (1)에 의해 정칙이다. [[absolutely-summable-complex-function|복소수값 함수의 합]]의 (5)의 (ii)와 (7)의 (i)에 의해 모든 $z \in \mathfrak{H}$에서 $\mathbf{G}_k(z) = \sum_{N=1}^{\infty} f_N(z)$이다.

$a \in \mathfrak{H}$라 하고 $r = (\operatorname{Im} a)/2$, $R = \max\{1, |a| + r\}$로 둔다. [[upper-half-plane|상반평면]]의 (4)에 의해 $B(a, r) \subseteq \mathfrak{H}$이고 $B(a, r)$의 모든 $z$에서 $r \le \operatorname{Im} z$, $|z| \le R$이다. (1)의 증명에서 $y_0 = r$로 두면 $B(a, r)$의 모든 $z$에서
$$
|f_N(z)| \le 8\Bigl(\frac{2R}{r}\Bigr)^k \frac{1}{N^{k-1}}
$$
이다. 오른쪽은 $z$에 따라 달라지지 않고 그 급수는 수렴한다. 따라서 $(f_N)$은 [[series-of-holomorphic-functions|정칙함수항 급수의 항별 미분]]의 원판마다 누르는 조건을 만족하고, 그 항목의 (2)에 의해 $\mathbf{G}_k$는 정칙함수이다.

**3의 증명.** $(m, n)$을 $(m, m + n)$으로 보내는 함수 $\varphi : P \to P$는 $(m, n)$을 $(m, n - m)$으로 보내는 함수를 역함수로 갖는 전단사이다. $m(z + 1) + n = mz + (m + n)$이므로 $\mathbf{G}_k(z + 1)$은 $(m, n)$에서의 값이 $(mz + n)^{-k}$인 함수와 $\varphi$의 합성의 합이고, [[absolutely-summable-complex-function|복소수값 함수의 합]]의 (4)에 의해 $\mathbf{G}_k(z)$와 같다.

$z \ne 0$이고 $m \cdot (-1/z) + n = (nz - m)/z$이므로 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (ii)에 의해
$$
\Bigl(m \cdot \frac{-1}{z} + n\Bigr)^{-k} = z^k\,(nz - m)^{-k}
$$
이다. $(m, n)$을 $(n, -m)$으로 보내는 함수 $\psi : P \to P$는 $(m, n)$을 $(-n, m)$으로 보내는 함수를 역함수로 갖는 전단사이므로, 같은 항목의 (2)와 (4)에 의해 $\mathbf{G}_k(-1/z) = z^k\,\mathbf{G}_k(z)$이다.

[[weight-k-transformation|무게 k 의 변환]]의 (6)에 의해 두 등식은 $S$와 $T$가 무게 $k$ 변환으로 $\mathbf{G}_k$를 바꾸지 않는다는 말이고, 그 항목의 (5)에 의해 모든 $\gamma \in SL_2(\mathbb{Z})$에서 마지막 등식이 성립한다.

**4의 증명.** $(m, n)$을 $(-m, -n)$으로 보내는 함수는 $P$에서 $P$로의 전단사이고, $k$가 홀수이면 $(-mz - n)^{-k} = -(mz + n)^{-k}$이다. [[absolutely-summable-complex-function|복소수값 함수의 합]]의 (4)와 (2)에 의해 $\mathbf{G}_k(z) = -\mathbf{G}_k(z)$이므로 $\mathbf{G}_k(z) = 0$이다.

**5의 증명.** [[upper-half-plane|상반평면]]의 (3)에 의해 $-\overline{z} \in \mathfrak{H}$이다. [[power-of-a-complex-number|복소수의 거듭제곱]]의 (4)에 의해 $\overline{(mz + n)^{-k}} = (m\overline{z} + n)^{-k}$이고 $m\overline{z} + n = (-m)(-\overline{z}) + n$이다. $(m, n)$을 $(-m, n)$으로 보내는 함수는 $P$에서 $P$로의 전단사이므로, [[absolutely-summable-complex-function|복소수값 함수의 합]]의 (2)와 (4)에 의해 $\overline{\mathbf{G}_k(z)} = \mathbf{G}_k(-\overline{z})$이다.
:::

## 예시와 반례

:::example[$\mathbf{G}_4(i)$를 껍질마다 더하기]
$\max\{|m|, |n|\} = 1$인 쌍은 $8$개입니다. $(\pm 1, 0)$과 $(0, \pm 1)$의 네 항은 모두 $1$이고, 나머지 네 쌍에서는 $(\pm 1 \pm i)^4 = -4$이므로 항이 $-\frac14$입니다. 그래서 첫 껍질의 합은 $4 - 1 = 3$입니다.

$\max\{|m|, |n|\} = 2$인 쌍은 $16$개입니다. $(\pm 2, 0)$, $(0, \pm 2)$의 합은 $\frac{4}{16}$, $(\pm 2, \pm 2)$의 합은 $-\frac{1}{16}$입니다. 남은 여덟 쌍은 $(\pm 1, \pm 2)$와 $(\pm 2, \pm 1)$이고, $(2 + i)^4 = -7 + 24i$, $(1 + 2i)^4 = -7 - 24i$처럼 허수부가 서로 지워져 합이 $-\frac{56}{625}$입니다. 둘째 껍질의 합은 $\frac14 - \frac{1}{16} - \frac{56}{625} = 0.0979$이고 여기까지의 합은 $3.0979$입니다. 껍질 $60$까지 더하면 약 $3.1511$입니다.
:::

:::example[$z = i$에서 무게 $6$의 항들]
$(m, n)$을 $(n, -m)$으로 보내면 $mi + n$은 $ni - m = i(mi + n)$으로 바뀝니다. $i^{-6} = -1$이므로 두 쌍의 항은 부호만 다릅니다. $P$ 위의 합을 이 전단사로 옮기면 $\mathbf{G}_6(i) = -\mathbf{G}_6(i)$, 곧 $\mathbf{G}_6(i) = 0$입니다. 이 계산은 $i$가 $-1/z = z$인 점이라는 것에 기대고 있어서, 다른 점에서의 값은 말해 주지 않습니다.
:::

:::counterexample[지수가 $2$인 경우]
$k = 2$이면 $(m, n)$에서의 값이 $(mz + n)^{-2}$인 함수는 어떤 $z \in \mathfrak{H}$에서도 $P$ 위에서 절대합가능하지 않습니다. $\max\{|m|, |n|\} = N$이면 $|mz + n| \le (|z| + 1)N$이므로 껍질 $N$의 절댓값의 합은
$$
8N \cdot \frac{1}{(|z| + 1)^2N^2} = \frac{8}{(|z| + 1)^2} \cdot \frac{1}{N}
$$
이상이고, 조화급수는 발산합니다. 그래서 위의 정의에 $k = 2$를 넣을 수 없습니다. (3)의 증명은 합의 차례를 마음대로 바꾸어도 된다는 것에 기대므로 이때는 그대로 쓸 수 없습니다.
:::

## 확인 질문

:::check[$m = 0$인 쌍의 항만 모으면 얼마인가?]
$(0, n)$의 항은 $z$와 상관없이 $n^{-k}$입니다. $k$가 짝수이면 $n$과 $-n$의 항이 같으므로 합은 $2\sum_{n=1}^{\infty} \frac{1}{n^k}$이고, $k$가 홀수이면 둘이 지워져 $0$입니다.
:::

:::check[$m$을 정해 두고 $n$에 대해 먼저 더한 뒤 $m$에 대해 더해도 $\mathbf{G}_k(z)$가 나오는가?]
나옵니다. 절대합가능한 함수의 합은 정의역을 서로소인 조각으로 나누어 조각마다 더한 뒤 그 값을 더해도 같고([[absolutely-summable-complex-function|복소수값 함수의 합]]의 (5)의 (ii)), 여기서는 $m$의 값으로 조각을 나눈 것입니다. $k \ge 3$이라는 가정이 이 합의 절대합가능을 줍니다.
:::
