---
title: 아이젠슈타인 급수의 예
title_en: Examples of Eisenstein Series
aliases: [아이젠슈타인 급수의 처음 계수, 아이젠슈타인 급수의 특별한 값, first coefficients of Eisenstein series, special values of Eisenstein series]
kind: theorem
field: number-theory
msc: ["11F11", "11F30"]
level: undergrad
proof: full
summary: "정규화한 아이젠슈타인 급수 𝐄₄, 𝐄₆, 𝐄₈, 𝐄₁₀, 𝐄₁₄ 의 q-전개의 처음 네 계수와 𝐄₄³, 𝐄₆² 의 처음 네 계수를 적는다. 무게가 4 의 배수가 아닌 모듈러 형식은 i 에서, 6 의 배수가 아닌 모듈러 형식은 ρ 에서 0 이라는 것을 보이고, 𝐄₆(i) = 0 과 𝐄₄(ρ) = 0 을 얻는다. 허수축에서 𝐄ₖ 의 부호도 정한다."
requires: [set, function, divisibility, even-and-odd, order-properties-of-reals, power-of-a-real-number, sum-of-a-series, exponential-function, definition-of-pi, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, complex-exponential-function, division-theorem, upper-half-plane, two-generators-of-sl2z, moebius-action-on-upper-half-plane, equivalent-points-in-fundamental-domain, q-expansion, operations-on-q-expansions, modular-form, products-of-modular-forms, divisor-power-sums, eisenstein-series, q-expansion-of-eisenstein-series]
sources:
  - ref: stein-modular-forms
    loc: "2.3절 Lemma 2.20 의 증명, p.20–21; 2.5절 Computing Hecke Operators, Example 2.38, p.26–27; 2.8절 Exercise 2.3, p.33 과 그 풀이, p.193"
    checked: original
    note: "출처의 F₄, F₆ 이 이 항목의 𝐄₄, 𝐄₆ 이고, 그 q³ 까지의 계수가 (1)의 처음 두 식과 같다. Example 2.38 은 F₄³ 의 q² 까지의 계수 1, 720, 179280 을 적는다. Exercise 2.3 은 무게 8 의 처음 계수를 구하게 하고, 풀이의 값에 480 을 곱하면 (1)의 𝐄₈ 의 계수가 된다."
  - ref: cohen-introduction-modular-forms
    loc: "3.4절 Fourier Expansions, p.16–17; 3.2절 Theorem 3.5, p.11; 3.9절 Modular Functions and Complex Multiplication, p.26, 28"
    checked: original
    note: "출처는 E₈ = E₄², E₁₀ = E₄E₆ 을 차원 공식에서 얻고 처음 항을 비교해 상수를 정한다. 예시 '계수를 견주기: $\\mathbf{E}_4^2$과 $\\mathbf{E}_8$'은 그 가운데 앞의 것을 q³ 까지, 뒤의 것을 q² 까지 계산해 견준 것이다. 출처는 E₁₂ = (441E₄³ + 250E₆²)/691 도 적으며, (2)의 두 식의 q 의 계수를 넣으면 65520/691 이 나온다. Theorem 3.5 의 개수 공식은 i 와 ρ 에서의 차수를 2 와 3 으로 나누어 센다. (3)은 그 공식을 쓰지 않고 변환 등식에서 바로 얻는다. 3.9절은 j = E₄³/Δ 를 정하고 p.28 의 표에 j((1 + i√3)/2) = 0, j(i) = 1728 을 적는다. 앞의 것은 확인 질문 '$\\mathbf{E}_4\\bigl(\\frac{1 + \\sqrt{3}\\,i}{2}\\bigr)$의 값은 얼마인가?'의 점에서 E₄ 가 0 이라는 것이고, 뒤의 것은 1728Δ = E₄³ − E₆² 이므로 E₆(i) = 0 이라는 것이다."
  - ref: rose-introduction-modular-forms
    loc: "1.2절 Basic definitions, Remark 5 와 그 뒤의 글, p.5–6; Proposition 5 와 그 앞의 글, p.8; Remark 7 의 뒤 문장, p.9"
    checked: original
    note: "출처는 E₄³ 과 E₆² 이 무게 12 이고 상수항이 같다는 것을 적는다. (2)는 두 함수의 처음 네 계수를 견준다. 출처가 p.6 에 적은 Δ = (E₄³ − E₆²)/1728 의 처음 계수 1, −24, 252 는 (2)의 두 식의 차를 1728 로 나눈 것과 같다. p.8–9 는 E₈ = E₄² 과 E₄E₆ = E₁₀ 을 차원이 1 이라는 것에서 얻는다."
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/ModularForms/LevelOne/DimensionFormula.lean:208 (E₄_qExpansion_coeff_one), 211 (E₆_qExpansion_coeff_one)"
    checked: original
    note: "출처는 E₄ 와 E₆ 의 q 의 계수가 240 과 −504 임을 보인다. (1)의 처음 두 식의 q 의 계수이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
정규화한 아이젠슈타인 급수 $\mathbf{E}_k$($k$는 $4$ 이상인 짝수)는 [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]], 모듈러 형식과 $\mathbf{M}_k$는 [[modular-form|모듈러 형식]], $q$-전개와 그 계수는 [[q-expansion]]의 것이다. 상반평면 $\mathfrak{H}$는 [[upper-half-plane]], $SL_2(\mathbb{Z})$-동치와 점 $\rho = \exp(2\pi i/3)$은 [[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]], 함수의 곱과 거듭제곱은 [[operations-on-q-expansions]]의 것이다. $q = \exp(2\pi i z)$로 쓴다.

아래 (1)과 (2)에서 "$\cdots$"은 $n \ge 4$인 $q^n$의 항들의 급수를 나타낸다.

1. (처음 계수) 모든 $z \in \mathfrak{H}$에서
   $$
   \begin{aligned}
   \mathbf{E}_4(z) &= 1 + 240q + 2160q^2 \\
   &\quad + 6720q^3 + \cdots, \\
   \mathbf{E}_6(z) &= 1 - 504q - 16632q^2 \\
   &\quad - 122976q^3 + \cdots, \\
   \mathbf{E}_8(z) &= 1 + 480q + 61920q^2 \\
   &\quad + 1050240q^3 + \cdots, \\
   \mathbf{E}_{10}(z) &= 1 - 264q - 135432q^2 \\
   &\quad - 5196576q^3 + \cdots, \\
   \mathbf{E}_{14}(z) &= 1 - 24q - 196632q^2 \\
   &\quad - 38263776q^3 + \cdots
   \end{aligned}
   $$
   이다.
2. (무게 $12$의 두 함수) $\mathbf{E}_4^3$과 $\mathbf{E}_6^2$은 $\mathbf{M}_{12}$의 원소이고, 모든 $z \in \mathfrak{H}$에서
   $$
   \begin{aligned}
   \mathbf{E}_4(z)^3 &= 1 + 720q + 179280q^2 \\
   &\quad + 16954560q^3 + \cdots, \\
   \mathbf{E}_6(z)^2 &= 1 - 1008q + 220752q^2 \\
   &\quad + 16519104q^3 + \cdots
   \end{aligned}
   $$
   이다. 특히 $\mathbf{E}_4^3 \ne \mathbf{E}_6^2$이다.
3. ($i$와 $\rho$에서의 값) $k$가 정수이고 $f \in \mathbf{M}_k$라 하자.
   - (i) $k$가 $4$의 배수가 아니면 $i$와 $SL_2(\mathbb{Z})$-동치인 모든 점 $z$에서 $f(z) = 0$이다. 특히 $f(i) = 0$이다.
   - (ii) $k$가 $6$의 배수가 아니면 $\rho$와 $SL_2(\mathbb{Z})$-동치인 모든 점 $z$에서 $f(z) = 0$이다. 특히 $f(\rho) = f(\rho + 1) = 0$이다.
4. (아이젠슈타인 급수의 영점) $k$가 $4$ 이상인 짝수라 하자. $k$가 $4$의 배수가 아니면 $\mathbf{E}_k(i) = 0$이고, $k$가 $6$의 배수가 아니면 $\mathbf{E}_k(\rho) = 0$이다. 특히
   $$
   \begin{gathered}
   \mathbf{E}_6(i) = \mathbf{E}_{10}(i) = \mathbf{E}_{14}(i) = 0, \\
   \mathbf{E}_4(\rho) = \mathbf{E}_8(\rho) = 0, \\
   \mathbf{E}_{10}(\rho) = \mathbf{E}_{14}(\rho) = 0
   \end{gathered}
   $$
   이다.
5. (허수축에서) $k$가 $4$ 이상인 짝수이고 $t$가 양의 실수이면 $\mathbf{E}_k(it)$는 실수이다.
   - (i) $k$가 $4$의 배수이면 $\mathbf{E}_k(it) > 1$이다.
   - (ii) $k$가 $4$의 배수가 아니면, $0 < t < 1$일 때 $\mathbf{E}_k(it) < 0$, $t = 1$일 때 $\mathbf{E}_k(it) = 0$, $1 < t$일 때 $0 < \mathbf{E}_k(it) < 1$이다.
:::

:::english
The normalized Eisenstein series $\mathbf{E}_k$ ($k$ an even integer with $k \ge 4$) are those of the entry on $q$-expansions of Eisenstein series, modular forms and $\mathbf{M}_k$ those of the entry on modular forms, and $q$-expansions and their coefficients those of the entry on $q$-expansions. The upper half-plane $\mathfrak{H}$ is that of the entry on it, $SL_2(\mathbb{Z})$-equivalence and the point $\rho = \exp(2\pi i/3)$ are those of the entry on equivalent points in the fundamental domain, and products and powers of functions are those of the entry on operations on $q$-expansions. We write $q = \exp(2\pi i z)$.

In (1) and (2) below, "$\cdots$" stands for the series of the terms in $q^n$ with $n \ge 4$.

1. (First coefficients) For every $z \in \mathfrak{H}$,
   $$
   \begin{aligned}
   \mathbf{E}_4(z) &= 1 + 240q + 2160q^2 \\
   &\quad + 6720q^3 + \cdots, \\
   \mathbf{E}_6(z) &= 1 - 504q - 16632q^2 \\
   &\quad - 122976q^3 + \cdots, \\
   \mathbf{E}_8(z) &= 1 + 480q + 61920q^2 \\
   &\quad + 1050240q^3 + \cdots, \\
   \mathbf{E}_{10}(z) &= 1 - 264q - 135432q^2 \\
   &\quad - 5196576q^3 + \cdots, \\
   \mathbf{E}_{14}(z) &= 1 - 24q - 196632q^2 \\
   &\quad - 38263776q^3 + \cdots.
   \end{aligned}
   $$
2. (Two functions of weight $12$) $\mathbf{E}_4^3$ and $\mathbf{E}_6^2$ are elements of $\mathbf{M}_{12}$, and for every $z \in \mathfrak{H}$,
   $$
   \begin{aligned}
   \mathbf{E}_4(z)^3 &= 1 + 720q + 179280q^2 \\
   &\quad + 16954560q^3 + \cdots, \\
   \mathbf{E}_6(z)^2 &= 1 - 1008q + 220752q^2 \\
   &\quad + 16519104q^3 + \cdots.
   \end{aligned}
   $$
   In particular $\mathbf{E}_4^3 \ne \mathbf{E}_6^2$.
3. (Values at $i$ and $\rho$) Let $k$ be an integer and $f \in \mathbf{M}_k$.
   - (i) If $k$ is not a multiple of $4$, then $f(z) = 0$ at every point $z$ that is $SL_2(\mathbb{Z})$-equivalent to $i$. In particular $f(i) = 0$.
   - (ii) If $k$ is not a multiple of $6$, then $f(z) = 0$ at every point $z$ that is $SL_2(\mathbb{Z})$-equivalent to $\rho$. In particular $f(\rho) = f(\rho + 1) = 0$.
4. (Zeros of Eisenstein series) Let $k$ be an even integer with $k \ge 4$. If $k$ is not a multiple of $4$, then $\mathbf{E}_k(i) = 0$, and if $k$ is not a multiple of $6$, then $\mathbf{E}_k(\rho) = 0$. In particular
   $$
   \begin{gathered}
   \mathbf{E}_6(i) = \mathbf{E}_{10}(i) = \mathbf{E}_{14}(i) = 0, \\
   \mathbf{E}_4(\rho) = \mathbf{E}_8(\rho) = 0, \\
   \mathbf{E}_{10}(\rho) = \mathbf{E}_{14}(\rho) = 0.
   \end{gathered}
   $$
5. (On the imaginary axis) If $k$ is an even integer with $k \ge 4$ and $t$ is a positive real number, then $\mathbf{E}_k(it)$ is real.
   - (i) If $k$ is a multiple of $4$, then $\mathbf{E}_k(it) > 1$.
   - (ii) If $k$ is not a multiple of $4$, then $\mathbf{E}_k(it) < 0$ for $0 < t < 1$, $\mathbf{E}_k(it) = 0$ for $t = 1$, and $0 < \mathbf{E}_k(it) < 1$ for $1 < t$.
:::

## 직관

모듈러 형식은 정칙함수이지만 $q$-전개의 계수 몇 개만으로도 많은 것을 알 수 있습니다. (2)에서 두 함수는 무게와 상수항이 같습니다. $q$의 계수가 다르므로 서로 다른 함수이고, $q$-전개의 계수가 하나로 정해진다는 사실이 이 판단을 뒷받침합니다.

(3)은 계산 없이 값을 아는 방법입니다. $i$는 $z$를 $-1/z$로 바꾸어도 움직이지 않습니다. 그 점에서 변환 등식은 $f(i) = i^k f(i)$가 되고, $i^k \ne 1$이면 $f(i)$는 $0$일 수밖에 없습니다. $\rho$에서도 같은 일이 일어납니다. $\rho$를 지키는 원소의 분모는 $\rho + 1$이고 이 수는 여섯 번 곱해야 처음으로 $1$이 되므로, 이번에는 $6$의 배수인지가 가릅니다.

(5)는 허수축 위에서 본 모습입니다. $z = it$이면 $q$가 $0$과 $1$ 사이의 실수여서 $q$-전개가 실수의 급수가 됩니다. 계수의 부호가 상수항을 빼면 모두 같으므로 값의 크기와 부호를 바로 알 수 있습니다.

## 증명

:::idea
(1)은 약수의 거듭제곱의 합을 $n = 2$, $3$에서 계산하는 것, (2)는 $q$-전개의 곱의 계수를 계산하는 것이다. (3)은 $i$를 지키는 $S$와 $\rho$를 지키는 $ST$에서 변환 등식을 읽는 것이고, (5)는 항이 모두 $0$보다 큰 실수의 급수를 견주는 것이다.
:::

:::hint
$\sigma_r(2) = 1 + 2^r$, $\sigma_r(3) = 1 + 3^r$입니다.
:::

:::hint
$ST$의 아랫줄은 $(1, 1)$입니다. $w = \rho + 1$이면 $w^2 = \rho$이고 $w^3 = -1$입니다.
:::

:::hint
(5)의 (ii)에서는 $t$가 커질 때 $\mathbf{E}_k(it)$가 커진다는 것과 $\mathbf{E}_k(i) = 0$을 함께 쓰세요.
:::

:::proof
**1의 증명.** [[divisor-power-sums|약수의 거듭제곱의 합]]의 (2)와 (3)에 의해 $\sigma_r(1) = 1$, $\sigma_r(2) = 1 + 2^r$, $\sigma_r(3) = 1 + 3^r$이다. 값은 다음과 같다.

| $r$ | $\sigma_r(2)$ | $\sigma_r(3)$ |
|---|---|---|
| $3$ | $9$ | $28$ |
| $5$ | $33$ | $244$ |
| $7$ | $129$ | $2188$ |
| $9$ | $513$ | $19684$ |
| $13$ | $8193$ | $1594324$ |

[[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 (5)에 의해 여기에 차례로 $240$, $-504$, $480$, $-264$, $-24$를 곱하면 진술의 계수가 된다.

**2의 증명.** [[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (2)에 의해 $\mathbf{E}_4^3$과 $\mathbf{E}_6^2$은 $\mathbf{M}_{12}$의 원소이다. [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (1)의 (ii)에 의해 곱의 계수는 $\sum_{k=0}^{n} a_k b_{n-k}$이다. $\mathbf{E}_4^2$의 $q$, $q^2$, $q^3$의 계수는
$$
\begin{aligned}
2 \cdot 240 &= 480, \\
2 \cdot 2160 + 240^2 &= 61920, \\
2 \cdot 6720 & \\
+\, 2 \cdot 240 \cdot 2160 &= 1050240
\end{aligned}
$$
이고, 여기에 $\mathbf{E}_4$를 곱하면 $\mathbf{E}_4^3$의 계수는
$$
\begin{aligned}
480 + 240 &= 720, \\
61920 + 480 \cdot 240 & \\
+\, 2160 &= 179280, \\
1050240 + 61920 \cdot 240 & \\
+\, 480 \cdot 2160 + 6720 &= 16954560
\end{aligned}
$$
이다. $\mathbf{E}_6^2$의 계수는
$$
\begin{aligned}
2 \cdot (-504) &= -1008, \\
2 \cdot (-16632) + 504^2 &= 220752, \\
2 \cdot (-122976) & \\
+\, 2 \cdot 504 \cdot 16632 &= 16519104
\end{aligned}
$$
이다. 상수항은 둘 다 $1$이다. $q$의 계수 $720$과 $-1008$이 다르므로 [[q-expansion|주기함수의 q-전개]]의 (4)에 의해 두 함수는 다르다.

**3의 증명.** (i) [[modular-form|모듈러 형식과 첨점 형식]]의 (3)에 $t = 1$을 넣으면 $f(i) = i^k f(i)$이다. $k$가 $4$의 배수가 아니면 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (6)에 의해 $i^k \ne 1$이므로 $f(i) = 0$이다.

(ii) $w = \rho + 1$이라 하자. [[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]]의 (1)에 의해 $\rho^2 + \rho + 1 = 0$이고 $\rho^3 = 1$이다. 따라서 $w = -\rho^2$이고, $w^2 = \rho^4 = \rho$, $w^3 = -\rho^6 = -1$이다. $w^k = 1$이면 $k$는 $6$의 배수이다. 실제로 $(-1)^k = w^{3k} = 1$이므로 $k = 2j$인 정수 $j$가 있고 $\rho^j = w^k = 1$이다. [[division-theorem|나눗셈 정리]]로 $j = 3a + r$, $0 \le r < 3$이라 하면 $\rho^r = 1$인데, $\rho$와 $\rho^2 = -\rho - 1$은 실수가 아니므로 $r = 0$이고 $k = 6a$이다.

[[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]]의 (4)의 (ii)에 의해 $(ST) \cdot \rho = \rho$이고, [[two-generators-of-sl2z|SL₂(ℤ) 의 두 행렬 S, T 와 아랫줄]]의 (1)에 의해 $ST$의 아랫줄은 $(1, 1)$이다. [[modular-form|모듈러 형식과 첨점 형식]]의 (1)에 의해 $f(\rho) = w^k f(\rho)$이므로, $k$가 $6$의 배수가 아니면 $f(\rho) = 0$이다.

$z$가 $i$나 $\rho$와 $SL_2(\mathbb{Z})$-동치이면 [[modular-form|모듈러 형식과 첨점 형식]]의 (1)의 마지막 문장에 의해 그 점에서도 $f(z) = 0$이다. $\rho + 1 = T \cdot \rho$이므로 $f(\rho + 1) = 0$이다.

**4의 증명.** $\mathbf{E}_k \in \mathbf{M}_k$이므로([[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 (3)) (3)을 쓰면 된다. $6$, $10$, $14$는 $4$의 배수가 아니고, $4$, $8$, $10$, $14$는 $6$의 배수가 아니다.

**5의 증명.** $z = it$이면 $q = \exp(-2\pi t)$는 $0 < q < 1$인 실수이다. [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 (4)의 $c_k$를 쓰고
$$
s(t) = \sum_{n=1}^{\infty} \sigma_{k-1}(n) \exp(-2\pi n t)
$$
로 두면 $\mathbf{E}_k(it) = 1 + c_k\,s(t)$이다. $c_k$와 $s(t)$는 실수이므로 $\mathbf{E}_k(it)$는 실수이고, 항이 모두 양수이므로 $s(t) > 0$이다.

$k$가 $4$의 배수이면 $c_k > 0$이므로 $\mathbf{E}_k(it) > 1$이다. 이것이 (i)이다.

$k$가 $4$의 배수가 아니면 $c_k < 0$이므로 $\mathbf{E}_k(it) < 1$이다. $0 < t < u$이면 모든 자연수 $n$에서 $\exp(-2\pi n u) < \exp(-2\pi n t)$이므로 $s(u) < s(t)$이고($n = 1$인 항의 차가 양수이고 나머지 항의 차는 $0$ 이상이다. [[sum-of-a-series|급수의 합의 기호]]의 (3), (4)), 따라서 $\mathbf{E}_k(it) < \mathbf{E}_k(iu)$이다. (4)에 의해 $\mathbf{E}_k(i) = 0$이므로 $t < 1$이면 $\mathbf{E}_k(it) < 0$이고 $1 < t$이면 $0 < \mathbf{E}_k(it)$이다.
:::

## 예시와 반례

:::example[계수를 견주기: $\mathbf{E}_4^2$과 $\mathbf{E}_8$]
(2)의 증명에서 $\mathbf{E}_4^2 = 1 + 480q + 61920q^2 + 1050240q^3 + \cdots$이고, 이것은 (1)의 $\mathbf{E}_8$과 $q^3$의 계수까지 같습니다. 두 함수는 모두 $\mathbf{M}_8$의 원소입니다. 또 $\mathbf{E}_4\mathbf{E}_6$의 계수를 계산하면 $240 - 504 = -264$, $2160 - 240 \cdot 504 - 16632 = -135432$로 $\mathbf{E}_{10}$의 처음 계수와 같습니다. 처음 몇 계수가 같다는 계산만으로는 모든 계수가 같다고 말할 수 없습니다.
:::

:::example[허수축 위의 $\mathbf{E}_6$]
(5)의 (ii)에 의해 $\mathbf{E}_6(2i)$는 $0$과 $1$ 사이의 실수이고, 계산하면 약 $0.99824$입니다. [[modular-form|모듈러 형식과 첨점 형식]]의 (3)에 $t = 2$를 넣으면 $\mathbf{E}_6(i/2) = (2i)^6\,\mathbf{E}_6(2i) = -64\,\mathbf{E}_6(2i)$이므로 $\mathbf{E}_6(i/2)$는 약 $-63.888$입니다. $t$가 $\frac12$에서 $2$로 갈 때 값은 음수에서 양수로 바뀌고, $t = 1$에서 $0$을 지납니다.
:::

:::counterexample[$\rho$에서 $0$이 아닌 무게 $6$의 모듈러 형식]
$\mathbf{E}_6(\rho)$는 $0$이 아닙니다. $\rho = -\frac12 + \frac{\sqrt{3}}{2}i$에서 $q = \exp(-\pi i)\exp(-\sqrt{3}\pi) = -\exp(-\sqrt{3}\pi)$는 음의 실수이고 약 $-0.0043334$입니다. $-504q$는 약 $2.184$이고, [[divisor-power-sums|약수의 거듭제곱의 합]]의 (2)로 $n \ge 2$인 항들을 누르면 그 절댓값의 합은 $504\sum_{n=2}^{\infty} n^6|q|^n < 1$입니다. 그래서 $\mathbf{E}_6(\rho) > 1 + 2 - 1 = 2$입니다. 값은 약 $2.8815$입니다. (3)의 (ii)에서 "$6$의 배수가 아니면"이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$\mathbf{E}_{12}(i)$와 $\mathbf{E}_{12}(\rho)$에 대해 (3)은 무엇을 말하는가?]
아무것도 말하지 않습니다. $12$는 $4$의 배수이고 $6$의 배수이므로 두 가정이 모두 성립하지 않습니다. (5)의 (i)에 의해 $\mathbf{E}_{12}(i) > 1$이므로 $i$에서는 $0$이 아닙니다.
:::

:::check[$\mathbf{E}_4\bigl(\frac{1 + \sqrt{3}\,i}{2}\bigr)$의 값은 얼마인가?]
이 점은 $\rho + 1$이므로 (3)의 (ii)에 의해 $0$입니다. $q$-전개로 보아도 $\rho$와 $\rho + 1$은 $q$의 값이 같으므로 $\mathbf{E}_4(\rho)$와 같은 값입니다.
:::
