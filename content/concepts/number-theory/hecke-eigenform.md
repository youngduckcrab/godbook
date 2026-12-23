---
title: 헤케 고유형식
title_en: Hecke Eigenforms
aliases: [고유형식, 헤케 고윳값, eigenform, simultaneous eigenvector of Hecke operators]
kind: theorem
field: number-theory
msc: ["11F25", "11F30"]
level: undergrad
proof: full
summary: "모든 헤케 작용소가 상수배로만 바꾸는, 영함수가 아닌 모듈러 형식을 헤케 고유형식이라 한다. 무게가 0 이 아니면 q 의 계수가 0 이 아니고, 그것을 1 로 맞추면 고윳값이 바로 소수 번째 계수이며 계수 전체가 곱셈적이다. 아이젠슈타인 급수와 1차원인 첨점 형식의 공간의 원소가 그 예이다."
requires: [modular-form, products-of-modular-forms, hecke-operator, eigenvalue-over-a-field, dimension-over-a-field, q-expansion, q-expansion-of-eisenstein-series, modular-discriminant, divisor-power-sums, greatest-common-divisor, hecke-operators-on-q-expansions, prime-factorization-exists, weight-zero-modular-forms-are-constant, euclids-lemma, dimension-of-spaces-of-modular-forms, ramanujan-tau-function, cusp-forms-are-multiples-of-discriminant, prime-number, strong-induction, linear-maps-over-a-field]
sources:
  - ref: cohen-introduction-modular-forms
    loc: "4절 Hecke Operators: Ramanujan's discoveries, p.33; 5.1절 Euler Products, p.34, Theorem 5.2 와 Exercise 5.3, p.35"
    checked: original
    note: "p.33 은 𝚫 에서, p.34 는 모든 T(n) 의 동시 고유함수에서 고윳값이 계수라는 것과 계수의 곱셈성을 얻는다. 둘째는 (3)의 내용이고, 출처의 'normalized eigenfunction' 이 q 의 계수가 1 인 것이다. p.34 의 인쇄본은 이 대목에서 q 의 계수를 a_i(0) 으로 적는다. 합이 n ≥ 1 에서 시작하므로 q 의 계수인 a_i(1) 로 읽어야 맞는다. (6)의 여섯 무게와 𝚫𝐄_{k−12} 도 p.34 에 있다. 출처는 합성수까지 포함한 T(n) 의 합성 공식을 쓰고, 이 항목은 소수의 헤케 작용소만으로 귀납한다. Theorem 5.2 는 같은 내용을 L-함수의 곱으로 적는다. p.34 는 무게 14 인 첨점 형식이 영함수뿐이라는 것도 적는다. 확인 질문 '무게 $14$인 헤케 고유형식에는 어떤 것이 있는가?'의 배경이다. p.35 는 상수배한 아이젠슈타인 급수도 고유함수라고 적고, Exercise 5.3 의 2 는 σ_a(m)σ_a(n) 의 식을 보이게 한다. 이것이 '$\\mathbf{E}_4$와 $\\mathbf{E}_6$의 고윳값'에서 말하는 σ₃ 의 곱셈성을 품는다."
  - ref: stein-modular-forms
    loc: "2.4절 Hecke Operators, Example 2.34 와 Remark 2.36, p.25; 5.3절, Theorem 5.10, p.88; 9.2절, Proposition 9.10, p.164"
    checked: original
    note: "Example 2.34 가 (5)이다. 출처의 진술은 모든 T_n 에 대한 T_n(E_k) = σ_{k−1}(n)E_k 이다. 출처는 𝐄₄ 의 상수배에서 T₂ 가 9 를, 소수 p 의 T_p 가 1 + p³ 을 곱한다는 것을 공간이 1차원이라는 것과 상수항에서 얻으며, '$\\mathbf{E}_4$와 $\\mathbf{E}_6$의 고윳값'의 앞쪽이 이것과 같은 예이다. Remark 2.36 은 모든 k 에서 E_k 가 모든 T_n 의 고유벡터라고 적는다. Proposition 9.10 과 그 증명은 q 의 계수가 0 이면 모든 계수가 0 이 된다는 것으로 q 의 계수를 1 로 맞출 수 있음을 보이고, 그때 고윳값이 계수라는 것을 얻는다. (2)와 (3)의 (i)의 길과 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbf{M}_k$와 $\mathbf{S}_k$는 [[modular-form|모듈러 형식과 첨점 형식]]의 것이고, [[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (1)에 의해 $\mathbb{C}$ 위의 벡터공간이다. 헤케 작용소 $\mathbf{T}_p$는 [[hecke-operator|헤케 작용소]], 고윳값과 고유벡터는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], $\dim_{\mathbb{C}}$는 [[dimension-over-a-field|체 위의 차원]]의 것이다. $q$-전개와 그 계수는 [[q-expansion|주기함수의 q-전개]], 정규화한 아이젠슈타인 급수 $\mathbf{E}_k$는 [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]], 함수 $\mathbf{\Delta}$는 [[modular-discriminant|모듈러 판별식]], $\sigma_r$은 [[divisor-power-sums|약수의 거듭제곱의 합]], 서로소와 $\gcd$는 [[greatest-common-divisor|최대공약수]]의 것이다. $q$-전개를 갖는 함수 $h$의 $n$번째 계수를 $a_n(h)$로 쓰고, $x$가 $0$ 이상인 정수가 아니면 $a_x(h)$를 $0$으로 읽는다.

$k$를 정수라 하자.

**헤케 고유형식.** $f \in \mathbf{M}_k$가 무게 $k$인 **헤케 고유형식**(Hecke eigenform)인 것은 정확히, $f$가 영함수가 아니고 모든 소수 $p$에 대하여 $\mathbf{T}_p f = \lambda_p f$인 복소수 $\lambda_p$가 있을 때이다. 곧 $f$가 모든 소수 $p$에서 선형사상 $\mathbf{T}_p : \mathbf{M}_k \to \mathbf{M}_k$의 고유벡터일 때이다.

1. (고윳값) $f$가 헤케 고유형식이면 $\lambda_p$는 $f$와 $p$로 하나로 정해진다. 이것을 $f$의 $\mathbf{T}_p$에 대한 고윳값이라 한다. $c \ne 0$인 복소수 $c$에 대하여 $cf$도 고윳값이 같은 헤케 고유형식이다.
2. ($q$의 계수) $f$가 고윳값이 $\lambda_p$인 헤케 고유형식이면 모든 소수 $p$에서
   $$
   a_p(f) = \lambda_p\,a_1(f)
   $$
   이다. $k \ne 0$이면 $a_1(f) \ne 0$이다. $k = 0$이면 $\mathbf{M}_0$의 영함수가 아닌 원소는 모두 상수함수인 헤케 고유형식이고, $a_1(f) = 0$, $\lambda_p = 1 + p^{-1}$이다.
3. (**계수의 곱셈성**) $f$가 $a_1(f) = 1$인 무게 $k$인 헤케 고유형식이라 하자. $a_n = a_n(f)$로 쓴다.
   - (i) 모든 소수 $p$에서 $f$의 $\mathbf{T}_p$에 대한 고윳값은 $a_p$이다.
   - (ii) 모든 소수 $p$와 자연수 $n$에서 $a_p a_n = a_{pn} + p^{k-1}a_{n/p}$이다.
   - (iii) $m$과 $n$이 서로소인 자연수이면 $a_{mn} = a_m a_n$이다.
   - (iv) 모든 소수 $p$와 자연수 $r$에서
     $$
     a_{p^{r+1}} = a_p\,a_{p^r} - p^{k-1}a_{p^{r-1}}
     $$
     이다.
4. (고윳값이 형식을 정한다) $k \ne 0$이고 $f$와 $g$가 무게 $k$인 헤케 고유형식이며 모든 소수 $p$에서 $\mathbf{T}_p$에 대한 두 고윳값이 같으면, $g = cf$인 복소수 $c \ne 0$이 있다.
5. (아이젠슈타인 급수) $k$가 $4$ 이상인 짝수이면 $\mathbf{E}_k$는 헤케 고유형식이고, $\mathbf{T}_p$에 대한 고윳값은 $1 + p^{k-1} = \sigma_{k-1}(p)$이다.
6. ($1$차원인 첨점 형식의 공간) $\dim_{\mathbb{C}} \mathbf{S}_k = 1$이면 $\mathbf{S}_k$의 영함수가 아닌 원소는 모두 헤케 고유형식이다. 이것은 $k$가 $12$, $16$, $18$, $20$, $22$, $26$ 가운데 하나인 경우이고, $a_1(f) = 1$인 원소는 $k = 12$이면 $\mathbf{\Delta}$, 나머지 $k$이면 $\mathbf{\Delta}\mathbf{E}_{k-12}$ 하나뿐이다.
:::

:::english
$\mathbf{M}_k$ and $\mathbf{S}_k$ are those of the entry on modular forms and cusp forms, and by (1) of the entry on spaces and products of modular forms they are vector spaces over $\mathbb{C}$. The Hecke operator $\mathbf{T}_p$ is that of the entry on Hecke operators, eigenvalues and eigenvectors are those of the entry on eigenvalues over a field, and $\dim_{\mathbb{C}}$ that of the entry on dimension over a field. The $q$-expansion and its coefficients are those of the entry on the $q$-expansion of a periodic function, the normalized Eisenstein series $\mathbf{E}_k$ that of the entry on the $q$-expansion of Eisenstein series, the function $\mathbf{\Delta}$ that of the entry on the modular discriminant, $\sigma_r$ that of the entry on sums of powers of divisors, and coprimality and $\gcd$ those of the entry on the greatest common divisor. For a function $h$ having a $q$-expansion, $a_n(h)$ denotes its $n$th coefficient, and $a_x(h)$ is read as $0$ when $x$ is not an integer with $x \ge 0$.

Let $k$ be an integer.

**Hecke eigenforms.** A function $f \in \mathbf{M}_k$ is a **Hecke eigenform** of weight $k$ exactly when $f$ is not the zero function and for every prime $p$ there is a complex number $\lambda_p$ with $\mathbf{T}_p f = \lambda_p f$; that is, when $f$ is an eigenvector of the linear map $\mathbf{T}_p : \mathbf{M}_k \to \mathbf{M}_k$ for every prime $p$.

1. (Eigenvalues) If $f$ is a Hecke eigenform, then $\lambda_p$ is uniquely determined by $f$ and $p$. It is called the eigenvalue of $f$ for $\mathbf{T}_p$. For a complex number $c \ne 0$, $cf$ is also a Hecke eigenform with the same eigenvalues.
2. (The coefficient of $q$) If $f$ is a Hecke eigenform with eigenvalues $\lambda_p$, then for every prime $p$
   $$
   a_p(f) = \lambda_p\,a_1(f).
   $$
   If $k \ne 0$, then $a_1(f) \ne 0$. If $k = 0$, then every element of $\mathbf{M}_0$ other than the zero function is a constant function and a Hecke eigenform, with $a_1(f) = 0$ and $\lambda_p = 1 + p^{-1}$.
3. (**Multiplicativity of the coefficients**) Let $f$ be a Hecke eigenform of weight $k$ with $a_1(f) = 1$, and write $a_n = a_n(f)$.
   - (i) For every prime $p$, the eigenvalue of $f$ for $\mathbf{T}_p$ is $a_p$.
   - (ii) For every prime $p$ and every natural number $n$, $a_p a_n = a_{pn} + p^{k-1}a_{n/p}$.
   - (iii) If $m$ and $n$ are coprime natural numbers, then $a_{mn} = a_m a_n$.
   - (iv) For every prime $p$ and every natural number $r$,
     $$
     a_{p^{r+1}} = a_p\,a_{p^r} - p^{k-1}a_{p^{r-1}}.
     $$
4. (The eigenvalues determine the form) If $k \ne 0$ and $f$ and $g$ are Hecke eigenforms of weight $k$ whose eigenvalues for $\mathbf{T}_p$ agree for every prime $p$, then there is a complex number $c \ne 0$ with $g = cf$.
5. (Eisenstein series) If $k$ is an even integer with $k \ge 4$, then $\mathbf{E}_k$ is a Hecke eigenform, and its eigenvalue for $\mathbf{T}_p$ is $1 + p^{k-1} = \sigma_{k-1}(p)$.
6. (One-dimensional spaces of cusp forms) If $\dim_{\mathbb{C}} \mathbf{S}_k = 1$, then every element of $\mathbf{S}_k$ other than the zero function is a Hecke eigenform. This is the case where $k$ is one of $12$, $16$, $18$, $20$, $22$, $26$, and the only element with $a_1(f) = 1$ is $\mathbf{\Delta}$ if $k = 12$ and $\mathbf{\Delta}\mathbf{E}_{k-12}$ for the other $k$.
:::

## 직관

선형사상을 이해하는 좋은 방법은 상수배로만 바뀌는 벡터, 곧 고유벡터를 찾는 것입니다. 헤케 작용소는 소수마다 하나씩 있으므로, 모든 소수에서 한꺼번에 고유벡터인 형식을 찾습니다. 서로 바뀌는 작용소들이라 그런 형식을 바랄 만합니다.

이런 형식이 왜 산술에 중요한지는 $q$의 계수를 보면 드러납니다. $\mathbf{T}_p f$의 $q$의 계수는 $f$의 $p$번째 계수입니다. $\mathbf{T}_p f = \lambda_p f$이면 그것은 $\lambda_p a_1(f)$이기도 합니다. $a_1(f)$를 $1$로 맞추면 고윳값이 계수 그 자체입니다. 이어서 나머지 계수를 견주면 $a_p a_n$이 $a_{pn}$과 거의 같다는 관계가 나오고, $p$가 $n$을 나누지 않으면 정확히 같습니다. 해석적으로 정한 함수의 계수가 곱셈을 존중하게 되는 것입니다.

## 증명

:::idea
[[hecke-operators-on-q-expansions|헤케 작용소와 q-전개]]의 (2)를 $\mathbf{T}_p f = \lambda_p f$에 넣으면 $a_{pn}(f)$를 번호가 더 작은 계수로 쓰는 식이 된다. 이 식으로 번호에 대해 귀납한다.
:::

:::hint
(2): $a_1(f) = 0$이면 $a_n(f) = 0$ $(n \ge 1)$임을 귀납으로 보인다. 그러면 $f$는 상수함수이다.
:::

:::hint
(3)의 (iii): $m$에 대한 강한 귀납을 쓴다. $m$의 소인수 $p$를 하나 잡아 $m = pm'$으로 쓰고 (ii)를 $m'n$과 $m'$에 쓴다. $p$는 $n$을 나누지 않는다.
:::

:::proof
$f \in \mathbf{M}_k$이고 $\mathbf{T}_p f = \lambda_p f$이면, 헤케 작용소와 q-전개의 (2)에 의해 $0$ 이상인 모든 정수 $n$에서
$$
\lambda_p\,a_n(f) = a_{pn}(f) + p^{k-1}a_{n/p}(f)
$$
이다. 이 등식을 고유형식의 계수의 식이라 부르자.

**1의 증명.** 체 위의 고윳값과 대각화의 (1)의 (iii)에 의해 $\lambda_p$는 하나뿐이다. $\mathbf{T}_p$는 선형이므로 $\mathbf{T}_p(cf) = c\lambda_p f = \lambda_p(cf)$이고, $c \ne 0$이면 $cf$는 영함수가 아니다.

**2의 증명.** 고유형식의 계수의 식에 $n = 1$을 넣으면 $a_p(f) = \lambda_p a_1(f)$이다. $a_1(f) = 0$이라 하자. 모든 자연수 $n$에서 $a_n(f) = 0$임을 강한 귀납으로 보인다. $n = 1$은 가정이다. $n \ge 2$이면 $n$을 나누는 소수 $p$가 있고([[prime-factorization-exists|소인수분해의 존재]]), $n = pm$인 자연수 $m < n$이 있다. 고유형식의 계수의 식을 $m$에서 쓰면
$$
a_n(f) = \lambda_p\,a_m(f) - p^{k-1}a_{m/p}(f)
$$
이고, 귀납 가정에 의해 오른쪽은 $0$이다($m/p$가 정수이면 $n$보다 작은 자연수이고, 정수가 아니면 $a_{m/p}(f)$를 $0$으로 읽는다). 따라서 $f$는 상수함수이고 영함수가 아니다. 모듈러 형식과 첨점 형식의 (5)에 의해 $k = 0$이다. 곧 $k \ne 0$이면 $a_1(f) \ne 0$이다.

$k = 0$이면 $\mathbf{M}_0$의 원소는 모두 상수함수이다([[weight-zero-modular-forms-are-constant|무게 0 인 모듈러 형식은 상수]]의 (2)). 값이 모두 $a \ne 0$이면 $\mathbf{T}_p f$의 값은 모두 $p^{-1}a + p^{-1} \cdot pa = (1 + p^{-1})a$이다.

**3의 증명.** (i)은 (2)에서 나오고, (ii)는 고유형식의 계수의 식에 $\lambda_p = a_p$를 넣은 것이다. (iv)는 (ii)에 $n = p^r$을 넣은 것이다.

(iii)을 $m$에 대한 강한 귀납으로 보인다. $m = 1$이면 $a_1 = 1$이므로 참이다. $m \ge 2$라 하고 $m$을 나누는 소수 $p$를 잡아 $m = pm'$이라 하자. $\gcd(m, n) = 1$이므로 $p \nmid n$이고 $\gcd(m', n) = 1$이다. (ii)를 $m'n$과 $m'$에 쓰면
$$
\begin{aligned}
a_{mn} &= a_p\,a_{m'n} - p^{k-1}a_{m'n/p}, \\
a_m &= a_p\,a_{m'} - p^{k-1}a_{m'/p}
\end{aligned}
$$
이다. 귀납 가정에 의해 $a_{m'n} = a_{m'}a_n$이다. $p \mid m'$이면 $m'/p$는 $m$보다 작고 $n$과 서로소인 자연수이므로 $a_{m'n/p} = a_{m'/p}a_n$이다. $p \nmid m'$이면 [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $p \nmid m'n$이고 이 등식의 양변은 $0$이다. 따라서 $a_{mn} = (a_p a_{m'} - p^{k-1}a_{m'/p})\,a_n = a_m a_n$이다.

**4의 증명.** (2)에 의해 $a_1(f) \ne 0$이고 $a_1(g) \ne 0$이다. $f_1 = a_1(f)^{-1}f$, $g_1 = a_1(g)^{-1}g$라 하고 $h = f_1 - g_1 \in \mathbf{M}_k$라 하자. (1)에 의해 $f_1$과 $g_1$의 고윳값은 공통의 $\lambda_p$이므로 $\mathbf{T}_p h = \lambda_p h$이고 $a_1(h) = 0$이다. $h$가 영함수가 아니면 $h$는 $a_1(h) = 0$인 무게 $k \ne 0$인 헤케 고유형식이 되어 (2)와 어긋난다. 따라서 $f_1 = g_1$이고 $c = a_1(g)/a_1(f)$이면 $g = cf$이다.

**5의 증명.** 아이젠슈타인 급수의 q-전개의 (4)에 의해 $a_0(\mathbf{E}_k) = 1$이고 자연수 $n$에서 $a_n(\mathbf{E}_k) = c_k\sigma_{k-1}(n)$이다. $\sigma_{k-1}(p) = 1 + p^{k-1}$이고, $n \ge 1$이면 약수의 거듭제곱의 합의 (3)에 의해
$$
\begin{aligned}
&a_{pn}(\mathbf{E}_k) + p^{k-1}a_{n/p}(\mathbf{E}_k) \\
&\quad = c_k\bigl(\sigma_{k-1}(pn) + p^{k-1}\sigma_{k-1}(n/p)\bigr) \\
&\quad = \sigma_{k-1}(p)\,c_k\sigma_{k-1}(n) \\
&\quad = \sigma_{k-1}(p)\,a_n(\mathbf{E}_k)
\end{aligned}
$$
이다. 헤케 작용소와 q-전개의 (3)에 의해 $\mathbf{T}_p\mathbf{E}_k$의 상수항은 $1 + p^{k-1} = \sigma_{k-1}(p)\,a_0(\mathbf{E}_k)$이다. 모든 계수가 같으므로 $\mathbf{T}_p\mathbf{E}_k = \sigma_{k-1}(p)\,\mathbf{E}_k$이다.

**6의 증명.** $f \in \mathbf{S}_k$가 영함수가 아니면 $\mathbf{T}_p f \in \mathbf{S}_k$이고(헤케 작용소의 (3)) $\mathbf{S}_k = \{cf : c \in \mathbb{C}\}$이므로 $\mathbf{T}_p f = \lambda_p f$인 $\lambda_p$가 있다. 무게의 목록과 $\mathbf{S}_k$의 모양은 [[dimension-of-spaces-of-modular-forms|모듈러 형식의 공간의 차원]]의 (5)의 (ii)이다. $a_1(\mathbf{\Delta}) = 1$이고([[ramanujan-tau-function|라마누잔 τ 함수]]의 (1)), [[cusp-forms-are-multiples-of-discriminant|첨점 형식은 Δ 의 배수]]의 (2)에 의해 $a_1(\mathbf{\Delta}\mathbf{E}_{k-12}) = \mathbf{E}_{k-12}(\infty) = 1$이다. 이것의 $c$배의 $q$의 계수는 $c$이므로 $a_1 = 1$인 원소는 하나뿐이다.
:::

## 예시와 반례

:::example[$\mathbf{E}_4$와 $\mathbf{E}_6$의 고윳값]
$\mathbf{T}_2\mathbf{E}_4 = 9\,\mathbf{E}_4$이고 $\mathbf{T}_3\mathbf{E}_6 = 244\,\mathbf{E}_6$입니다. $9 = 1 + 2^3$이고 $244 = 1 + 3^5$입니다. $\mathbf{E}_4$의 $q$의 계수는 $240$이므로 (3)을 바로 쓸 수 없지만, $\frac{1}{240}\mathbf{E}_4$의 $q$의 계수는 $1$이고 $n$번째 계수는 $\sigma_3(n)$입니다. (3)의 (iii)은 이 경우 $\sigma_3$이 곱셈적이라는 사실입니다.
:::

:::counterexample[$\mathbf{E}_{12} + \mathbf{\Delta}$]
헤케 고유형식의 합은 헤케 고유형식이 아닐 수 있습니다. $\mathbf{T}_2\mathbf{E}_{12} = 2049\,\mathbf{E}_{12}$이고, (3)의 (i)에 의해 $\mathbf{T}_2\mathbf{\Delta} = \boldsymbol{\tau}(2)\,\mathbf{\Delta} = -24\,\mathbf{\Delta}$입니다. 그래서
$$
\begin{aligned}
&\mathbf{T}_2(\mathbf{E}_{12} + \mathbf{\Delta}) \\
&\quad = 2049\,\mathbf{E}_{12} - 24\,\mathbf{\Delta}
\end{aligned}
$$
입니다. 이것이 $\mathbf{E}_{12} + \mathbf{\Delta}$의 $\lambda$배라면 상수항을 견주어 $\lambda = 2049$이고, 그러면 $2073\,\mathbf{\Delta}$가 영함수여야 하므로 모순입니다.
:::

## 확인 질문

:::check[정의에서 "영함수가 아니고"를 빼면 무엇이 달라지는가?]
영함수는 모든 복소수 $\lambda$에서 $\mathbf{T}_p f = \lambda f$를 만족합니다. 그러면 고윳값이 하나로 정해지지 않아 (1)이 깨지고, (2)의 $a_1(f) \ne 0$도 거짓이 됩니다.
:::

:::check[무게 $14$인 헤케 고유형식에는 어떤 것이 있는가?]
$\mathbf{M}_{14}$는 $1$차원이고 $\mathbf{E}_{14}$를 품습니다(모듈러 형식의 공간의 차원의 (4)). 그래서 무게 $14$인 헤케 고유형식은 $\mathbf{E}_{14}$의 $0$이 아닌 상수배뿐입니다. $\mathbf{T}_p$에 대한 고윳값은 $1 + p^{13}$입니다.
:::
