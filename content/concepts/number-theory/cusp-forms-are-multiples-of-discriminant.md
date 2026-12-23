---
title: 첨점 형식은 Δ 의 배수
title_en: Every Cusp Form Is a Multiple of the Discriminant
aliases: [첨점 형식과 모듈러 판별식, 무게 12 의 첨점 형식, "𝐒_k = 𝚫·𝐌_{k−12}", cusp forms are multiples of the discriminant]
kind: theorem
field: number-theory
msc: ["11F11"]
level: undergrad
proof: full
summary: "무게 k 인 첨점 형식은 모두 모듈러 판별식 𝚫 에 무게 k − 12 인 모듈러 형식을 곱한 것이고, 그 형식은 하나로 정해진다. 𝚫 에 영점이 없고 ∞ 에서의 차수가 1 이라 나눌 수 있기 때문이다. 두 공간의 차원이 같고, 무게 12 인 첨점 형식은 𝚫 의 상수배뿐이다."
requires: [complex-finite-sum, dimension-over-a-field, basis-over-a-field, span-and-independence-over-a-field, linear-maps-over-a-field, upper-half-plane, q-expansion, operations-on-q-expansions, modular-form, products-of-modular-forms, weight-zero-modular-forms-are-constant, modular-discriminant, discriminant-is-a-cusp-form, ramanujan-tau-function, eisenstein-series-examples, q-expansion-of-eisenstein-series]
sources:
  - ref: stein-modular-forms
    loc: "2.2절 Structure Theorem for Level 1 Modular Forms, Theorem 2.14, p.18; 2.3절 The Miller Basis, Example 2.22, p.21"
    checked: original
    note: "(1)의 근거이다. 출처의 진술은 'Multiplication by ∆ defines an isomorphism' 이고, 전사라는 것을 f/∆ 로 보이는 것도 같다. ∆ 에 영점이 없고 ∞ 에서의 영점이 단순하다는 것을 출처는 영점의 개수 공식(Theorem 2.11)에서 얻는다. 이 항목은 𝚫 를 지수함수로 정의했으므로 그 공식을 쓰지 않는다. Example 2.22 의 k = 24 의 둘째 기저 원소는 ∆² 이다. 확인 질문 '$g \\in \\mathbf{S}_{24}$이고 $q$의 계수가 $0$이면 $g$는 어떤 함수인가?' 의 답에 나오는 형식이다."
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/ModularForms/LevelOne/DimensionFormula.lean:50–111 (ofMulDiscriminant, divByDiscriminant_slash_eq, discriminantEquiv, cuspForm_eq_discriminant_mul), 133 (qExpansion_eq_qExpansion_discriminant_mul), 164–168 (CuspForm.rank_eq_one_of_weight_eq_twelve, CuspForm.exists_smul_discriminant_of_weight_eq_twelve)"
    checked: original
    note: "증명의 길이 같다. 출처의 discriminantEquiv 는 방향이 반대로, 첨점 형식을 𝚫 로 나눈 함수로 보내는 선형 전단사이다. 133 은 (2)의 첫째 식을 멱급수의 곱으로 적은 것이고, 164–168 이 (4)이다."
  - ref: rose-introduction-modular-forms
    loc: "1.2절 Basic definitions, Proposition 3, p.7; 1.6절 Exercises, 연습문제 3, p.21"
    checked: original
    note: "(1)과 같은 진술이다. 무게를 k 에서 k + 12 로 적는다. 본문은 증명을 연습문제로 남기고, 연습문제 3 이 그것이다."
  - ref: cohen-introduction-modular-forms
    loc: "3.2절 Basic Results, Corollary 3.7, p.12; 5.1절 Euler Products, p.34 와 Exercise 5.1, p.34"
    checked: original
    note: "출처는 첨점 형식 전체가 ∆ 의 배수라는 것을 S∗(Γ) = ∆M∗(Γ) 로 적고, ∆ 를 1차원 공간 S₁₂(Γ) 의 원소 가운데 푸리에 전개가 q 로 시작하는 것으로 정한다. 곧 (4)가 출처에서는 ∆ 의 정의에 쓰인다. 5.1절은 k = 12, 16, 18, 20, 22, 26 에서 S_k 가 ∆E_{k−12} 로 생성된다고 적는다(E₀ = 1). k = 16 이면 예시 '무게 $16$인 첨점 형식 $\\mathbf{\\Delta}\\mathbf{E}_4$' 의 형식이다. Exercise 5.1 은 S₂₄ 가 ∆² 과 ∆E₄³ 으로 생성된다고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbf{M}_k$와 $\mathbf{S}_k$는 [[modular-form|모듈러 형식과 첨점 형식]], 함수 $\mathbf{\Delta} : \mathfrak{H} \to \mathbb{C}$는 [[modular-discriminant|모듈러 판별식]], $\boldsymbol{\tau}(n)$은 [[ramanujan-tau-function|라마누잔 τ 함수]]의 것이다. 상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], $q$-전개와 그 계수는 [[q-expansion|주기함수의 q-전개]], $\infty$에서의 차수 $\operatorname{ord}_\infty$는 [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 것이다. $\mathbf{M}_k$와 $\mathbf{S}_k$는 [[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (1)에 의해 $\mathbb{C}$ 위의 벡터공간이다. 선형사상, 동형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 유한차원과 $\dim_{\mathbb{C}}$는 [[dimension-over-a-field|체 위의 차원]], 합 $\sum$은 [[complex-finite-sum|복소수의 유한 합]]의 것이다. $q$-전개를 갖는 함수 $h$의 $n$번째 계수를 $a_n(h)$로 쓴다.

$k$를 정수라 하자. $k - 12$는 음수여도 된다.

1. ($\mathbf{\Delta}$를 곱하기) $f \in \mathbf{M}_{k-12}$이면 $\mathbf{\Delta}f \in \mathbf{S}_k$이다. $f$에서의 값이 $\mathbf{\Delta}f$인 함수 $\mathbf{M}_{k-12} \to \mathbf{S}_k$는 동형사상이고, 그 역함수의 $g \in \mathbf{S}_k$에서의 값은 $g/\mathbf{\Delta}$이다. 따라서
   $$
   \mathbf{S}_k = \{\mathbf{\Delta}f : f \in \mathbf{M}_{k-12}\}
   $$
   이고, $\mathbf{S}_k = \{0\}$인 것은 정확히 $\mathbf{M}_{k-12} = \{0\}$일 때이다.
2. (계수) $f \in \mathbf{M}_{k-12}$이고 $g = \mathbf{\Delta}f$라 하자. $a_0(g) = 0$이고, 자연수 $n$에서
   $$
   a_n(g) = \sum_{m=1}^{n} \boldsymbol{\tau}(m)\,a_{n-m}(f)
   $$
   이다. 특히 $a_1(g) = f(\infty)$이다. $f$가 영함수가 아니면 $\operatorname{ord}_\infty(g) = \operatorname{ord}_\infty(f) + 1$이다. $0$ 이상인 정수 $N$에 대하여, $0 \le n \le N$인 모든 정수 $n$에서 $a_n(g) = 0$인 것은 정확히 $0 \le n \le N - 1$인 모든 정수 $n$에서 $a_n(f) = 0$일 때이다.
3. (차원) $\mathbf{S}_k$가 유한차원인 것은 정확히 $\mathbf{M}_{k-12}$가 유한차원일 때이고, 이때
   $$
   \dim_{\mathbb{C}} \mathbf{S}_k = \dim_{\mathbb{C}} \mathbf{M}_{k-12}
   $$
   이다.
4. (무게 $12$) $\mathbf{S}_{12} = \{c\,\mathbf{\Delta} : c \in \mathbb{C}\}$이고 $\dim_{\mathbb{C}} \mathbf{S}_{12} = 1$이다. $g \in \mathbf{S}_{12}$이면 $g = a_1(g)\,\mathbf{\Delta}$이다.
:::

:::english
$\mathbf{M}_k$ and $\mathbf{S}_k$ are those of the entry on modular forms and cusp forms, the function $\mathbf{\Delta} : \mathfrak{H} \to \mathbb{C}$ is that of the entry on the modular discriminant, and $\boldsymbol{\tau}(n)$ is that of the entry on Ramanujan's tau function. The upper half-plane $\mathfrak{H}$, the $q$-expansion and its coefficients, and the order at infinity $\operatorname{ord}_\infty$ are those of the entries on the upper half-plane, on the $q$-expansion of a periodic function, and on operations on $q$-expansions. By (1) of the entry on spaces and products of modular forms, $\mathbf{M}_k$ and $\mathbf{S}_k$ are vector spaces over $\mathbb{C}$. Linear maps and isomorphisms are those of the entry on linear maps over a field, finite dimension and $\dim_{\mathbb{C}}$ those of the entry on dimension over a field, and the sum $\sum$ that of the entry on finite sums of complex numbers. For a function $h$ having a $q$-expansion, $a_n(h)$ denotes its $n$th coefficient.

Let $k$ be an integer. The integer $k - 12$ may be negative.

1. (Multiplication by $\mathbf{\Delta}$) If $f \in \mathbf{M}_{k-12}$, then $\mathbf{\Delta}f \in \mathbf{S}_k$. The function $\mathbf{M}_{k-12} \to \mathbf{S}_k$ whose value at $f$ is $\mathbf{\Delta}f$ is an isomorphism, and the value of its inverse at $g \in \mathbf{S}_k$ is $g/\mathbf{\Delta}$. Hence
   $$
   \mathbf{S}_k = \{\mathbf{\Delta}f : f \in \mathbf{M}_{k-12}\},
   $$
   and $\mathbf{S}_k = \{0\}$ exactly when $\mathbf{M}_{k-12} = \{0\}$.
2. (Coefficients) Let $f \in \mathbf{M}_{k-12}$ and $g = \mathbf{\Delta}f$. Then $a_0(g) = 0$, and for every natural number $n$
   $$
   a_n(g) = \sum_{m=1}^{n} \boldsymbol{\tau}(m)\,a_{n-m}(f).
   $$
   In particular $a_1(g) = f(\infty)$. If $f$ is not the zero function, then $\operatorname{ord}_\infty(g) = \operatorname{ord}_\infty(f) + 1$. For an integer $N \ge 0$, one has $a_n(g) = 0$ for all integers $n$ with $0 \le n \le N$ exactly when $a_n(f) = 0$ for all integers $n$ with $0 \le n \le N - 1$.
3. (Dimension) $\mathbf{S}_k$ is finite-dimensional exactly when $\mathbf{M}_{k-12}$ is, and in that case
   $$
   \dim_{\mathbb{C}} \mathbf{S}_k = \dim_{\mathbb{C}} \mathbf{M}_{k-12}.
   $$
4. (Weight $12$) $\mathbf{S}_{12} = \{c\,\mathbf{\Delta} : c \in \mathbb{C}\}$ and $\dim_{\mathbb{C}} \mathbf{S}_{12} = 1$. If $g \in \mathbf{S}_{12}$, then $g = a_1(g)\,\mathbf{\Delta}$.
:::

## 직관

첨점 형식 $g$는 $\infty$에서 $0$이 되므로 $q$-전개가 $q$나 그보다 높은 거듭제곱에서 시작합니다. $\mathbf{\Delta}$는 꼭 $q$에서 시작하고 상반평면에는 영점이 없습니다. 그래서 $g$를 $\mathbf{\Delta}$로 나누면 분모가 $0$이 되는 점이 생기지 않고, $q$-전개도 음의 거듭제곱 없이 시작합니다. 남는 것은 무게가 $12$만큼 줄어든 모듈러 형식입니다.

정수를 $12$로 나누는 일과 비슷합니다. 무게가 큰 첨점 형식에 관한 물음은 무게가 $12$ 작은 모듈러 형식에 관한 물음으로 바뀌고, 이것을 되풀이하면 무게가 아주 작은 경우만 남습니다. 이때 $q$-전개의 계수는 한 칸씩 밀립니다.

무게 $12$에서는 나눈 결과의 무게가 $0$이고, 무게 $0$인 모듈러 형식은 상수함수뿐입니다. 그래서 무게 $12$인 첨점 형식은 $\mathbf{\Delta}$의 상수배입니다.

## 증명

:::idea
$g/\mathbf{\Delta}$가 다시 모듈러 형식인지만 확인하면 된다. 영점이 없는 형식으로 나눈 몫에 관한 정리가 $\infty$에서의 차수만 견주라고 말해 준다.
:::

:::hint
$g \in \mathbf{S}_k$가 영함수가 아니면 $\operatorname{ord}_\infty(g)$는 적어도 얼마인가?
:::

:::hint
(4)에는 $k = 12$를 (1)에 넣는다. $\mathbf{M}_0$은 어떤 함수들의 집합인가?
:::

:::proof
**1의 증명.** $\mathbf{\Delta} \in \mathbf{S}_{12}$이므로([[discriminant-is-a-cusp-form|Δ 는 무게 12 인 첨점 형식]]의 (2)) $f \in \mathbf{M}_{k-12}$이면 $\mathbf{\Delta}f \in \mathbf{S}_k$이다([[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (2)). $f_1$, $f_2 \in \mathbf{M}_{k-12}$이고 $c$가 복소수이면 $\mathbf{\Delta}(f_1 + f_2) = \mathbf{\Delta}f_1 + \mathbf{\Delta}f_2$이고 $\mathbf{\Delta}(cf_1) = c\,(\mathbf{\Delta}f_1)$이므로 진술의 함수는 선형사상이다.

$g \in \mathbf{S}_k$라 하자. $\mathbf{\Delta}$의 모든 값은 $0$이 아니고 $\operatorname{ord}_\infty(\mathbf{\Delta}) = 1$이다([[modular-discriminant|모듈러 판별식]]의 (1)과 (2)). $g$가 영함수가 아니면 $g(\infty) = 0$이므로 $\operatorname{ord}_\infty(g) \ge 1$이다. 따라서 [[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (4)의 (i)에 의해 $g/\mathbf{\Delta} \in \mathbf{M}_{k-12}$이다. 그러므로 $g$에서의 값이 $g/\mathbf{\Delta}$인 함수 $\mathbf{S}_k \to \mathbf{M}_{k-12}$가 있고, $\mathbf{\Delta}(g/\mathbf{\Delta}) = g$, $(\mathbf{\Delta}f)/\mathbf{\Delta} = f$이므로 두 함수는 서로 역함수이다. 전단사인 선형사상이므로 동형사상이다. 남은 두 문장은 이 함수가 전단사이고 영함수를 영함수로 보낸다는 것에서 나온다.

**2의 증명.** $\mathbf{\Delta}$의 상수항은 $0$이고 $n \ge 1$에서 $n$번째 계수는 $\boldsymbol{\tau}(n)$이므로([[ramanujan-tau-function|라마누잔 τ 함수]]의 정의), 곱의 계수의 식([[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (1)의 (ii))이 $a_0(g) = 0$과 진술의 식을 준다. $n = 1$이면 오른쪽은 $\boldsymbol{\tau}(1)\,a_0(f) = f(\infty)$이다(라마누잔 τ 함수의 (1)). $f$가 영함수가 아니면 q-전개의 계산과 ∞ 에서의 차수의 (5)의 (iii)에 의해 $\operatorname{ord}_\infty(g) = 1 + \operatorname{ord}_\infty(f)$이다.

마지막 문장에서 $f$가 영함수이면 $g$도 영함수이고 두 조건이 모두 성립한다. 영함수가 아니면 앞의 조건은 $\operatorname{ord}_\infty(g) \ge N + 1$, 뒤의 조건은 $\operatorname{ord}_\infty(f) \ge N$이라는 말이므로(같은 항목의 (5)의 (i)) 서로 같다.

**3의 증명.** (1)의 동형사상과 그 역함수에 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (4)를 쓴다.

**4의 증명.** $\mathbf{M}_0$은 상수함수 전체의 집합이고 $\dim_{\mathbb{C}} \mathbf{M}_0 = 1$이다([[weight-zero-modular-forms-are-constant|무게 0 인 모듈러 형식은 상수]]의 (2)). (1)과 (3)에 $k = 12$를 넣으면 앞의 두 등식을 얻는다. $g = c\,\mathbf{\Delta}$이면 (2)에 의해 $a_1(g) = c$이다.
:::

## 예시와 반례

:::example[무게 $16$인 첨점 형식 $\mathbf{\Delta}\mathbf{E}_4$]
$\mathbf{E}_4 \in \mathbf{M}_4$는 $1 + 240q + 2160q^2 + \cdots$로 시작합니다([[eisenstein-series-examples|아이젠슈타인 급수의 예]]의 (1)). (1)에 의해 $\mathbf{\Delta}\mathbf{E}_4 \in \mathbf{S}_{16}$이고, (2)의 식으로 처음 세 계수를 셈하면
$$
\begin{aligned}
a_1 &= 1, \\
a_2 &= 240 - 24 = 216, \\
a_3 &= 2160 - 24 \cdot 240 + 252 \\
&= -3348
\end{aligned}
$$
입니다. 여기서 $\boldsymbol{\tau}(2) = -24$, $\boldsymbol{\tau}(3) = 252$를 썼습니다.
:::

:::counterexample[$\mathbf{\Delta}$ 대신 $\mathbf{E}_4$를 곱하는 함수]
$f \in \mathbf{M}_8$에 $\mathbf{E}_4 f \in \mathbf{M}_{12}$를 대응시키는 함수도 선형사상이지만 전사가 아닙니다. $\rho = \exp(2\pi i/3)$에서 $\mathbf{E}_4(\rho) = 0$이므로([[eisenstein-series-examples|아이젠슈타인 급수의 예]]의 (4)) 이렇게 얻는 함수는 모두 $\rho$에서 $0$입니다. 그런데 $\mathbf{\Delta} \in \mathbf{M}_{12}$이고 $\mathbf{\Delta}(\rho) \ne 0$이므로 $\mathbf{\Delta}$는 이 꼴이 아닙니다. (1)에서 나누기가 되는 것은 $\mathbf{\Delta}$의 값이 상반평면의 모든 점에서 $0$이 아니기 때문입니다.
:::

## 확인 질문

:::check[$g \in \mathbf{S}_{24}$이고 $q$의 계수가 $0$이면 $g$는 어떤 함수인가?]
$g = a_2(g)\,\mathbf{\Delta}^2$입니다. (1)에 의해 $g = \mathbf{\Delta}f$인 $f \in \mathbf{M}_{12}$가 있고, (2)에 의해 $f(\infty) = a_1(g) = 0$이므로 $f \in \mathbf{S}_{12}$입니다. (4)에 의해 $f = c\,\mathbf{\Delta}$이므로 $g = c\,\mathbf{\Delta}^2$이고, $\mathbf{\Delta}^2$의 $q^2$의 계수는 $\boldsymbol{\tau}(1)^2 = 1$이므로 $c = a_2(g)$입니다.
:::

:::check[$g \in \mathbf{M}_k$가 첨점 형식이 아닐 때 $g/\mathbf{\Delta}$는 왜 $\mathbf{M}_{k-12}$의 원소가 아닌가?]
$g/\mathbf{\Delta} = f \in \mathbf{M}_{k-12}$라면 $g = \mathbf{\Delta}f$는 (1)에 의해 첨점 형식이어야 합니다. 정칙이고 무게 $k - 12$의 두 등식을 만족한다는 것은 이때도 참이지만 $\infty$에서 유계가 아닙니다.
:::
