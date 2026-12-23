---
title: 모듈러 형식의 공간의 차원
title_en: Dimensions of the Spaces of Modular Forms
aliases: [모듈러 형식의 차원 공식, 첨점 형식의 공간의 차원, dimension formula for modular forms, dimension of the space of cusp forms]
kind: theorem
field: number-theory
msc: ["11F11"]
level: undergrad
proof: full
summary: "모든 정수 k 에서 무게 k 인 모듈러 형식의 공간은 유한차원이다. 0 이상인 짝수 k 에서 그 차원은 k 를 12 로 나눈 나머지가 2 이면 ⌊k/12⌋, 아니면 ⌊k/12⌋ + 1 이다. 무게가 12 늘 때마다 차원이 1 늘어난다는 점화식과 12 보다 작은 무게의 값에서 얻는다. 첨점 형식의 공간이 영공간인 무게와 1차원인 무게도 모두 구한다."
requires: [strong-induction, even-and-odd, congruence-modulo-n, division-theorem, floor-function, dimension-over-a-field, modular-form, products-of-modular-forms, weight-zero-modular-forms-are-constant, q-expansion-of-eisenstein-series, discriminant-is-a-cusp-form, cusp-forms-are-multiples-of-discriminant, modular-forms-of-small-weight]
sources:
  - ref: stein-modular-forms
    loc: "2.2절 Structure Theorem for Level 1 Modular Forms, Corollary 2.15, Corollary 2.16, p.18–19"
    checked: original
    note: "(1)과 (3)의 진술의 근거이고, 무게가 12 늘면 차원이 1 는다는 증명도 같다. 출처의 식은 홀수이거나 음수인 무게까지 세 갈래로 적는다. Corollary 2.15 의 목록 k = 0, 4, 6, 8, 10, 14 는 (5)의 (i)에서 공간이 영공간이 아니면서 첨점 형식이 영함수뿐인 무게이다."
  - ref: cohen-introduction-modular-forms
    loc: "3.2절 Basic Results, Corollary 3.6, p.12; 5.1절 Euler Products, p.34"
    checked: original
    note: "두 공간의 차원의 식의 근거이다. 출처는 영점의 개수 공식(Theorem 3.5)에서 얻는다고 적고 셈은 적지 않는다. 5.1절은 첨점 형식의 공간이 1차원인 무게가 12, 16, 18, 20, 22, 26 뿐이고, 무게 14 에는 영함수가 아닌 첨점 형식이 없으며, 무게 24 에서는 2차원이라고 적는다. (5)의 (ii)와 같은 목록이고, 생성원으로 ∆E_{k−12} 를 쓰는 것도 같다."
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/ModularForms/LevelOne/DimensionFormula.lean:150–154 (levelOne_odd_weight_eq_zero, levelOne_odd_weight_rank_zero), 175 (rank_eq_one_add_rank_cuspForm), 254 (dimension_level_one), 278 (FiniteDimensional)"
    checked: original
    note: "(2)와 (3)의 증명의 길이 같다. 차원의 식은 0 이상인 짝수에서만 적는다."
  - ref: rose-introduction-modular-forms
    loc: "1.2절 Basic definitions, Proposition 4, p.7, Theorem 2 뒤의 표, p.8"
    checked: original
    note: "k = 0, 2, …, 16 의 차원의 표가 있다. (4)의 앞부분과 같은 값이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbf{M}_k$와 $\mathbf{S}_k$는 [[modular-form|모듈러 형식과 첨점 형식]]의 것이고, [[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (1)에 의해 $\mathbb{C}$ 위의 벡터공간이다. 유한차원과 $\dim_{\mathbb{C}}$는 [[dimension-over-a-field|체 위의 차원]], 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]], 짝수와 홀수는 [[even-and-odd|짝수와 홀수]], 합동 $k \equiv 2 \pmod{12}$는 [[congruence-modulo-n|합동 (mod n)]], 함수 $\mathbf{\Delta}$는 [[discriminant-is-a-cusp-form|Δ 는 무게 12 인 첨점 형식]], 정규화한 아이젠슈타인 급수 $\mathbf{E}_l$은 [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 것이다. $\{0\}$은 영함수 하나로 된 집합이다.

1. (유한차원) 모든 정수 $k$에서 $\mathbf{M}_k$와 $\mathbf{S}_k$는 유한차원이다. $k$가 음수이거나 홀수이면 $\mathbf{M}_k = \mathbf{S}_k = \{0\}$이다.
2. (점화식) $k$가 $0$ 이상인 짝수이면
   $$
   \dim_{\mathbb{C}} \mathbf{M}_{k+12} = \dim_{\mathbb{C}} \mathbf{M}_k + 1
   $$
   이다. $k$가 $4$ 이상인 짝수이면
   $$
   \dim_{\mathbb{C}} \mathbf{S}_k = \dim_{\mathbb{C}} \mathbf{M}_k - 1
   $$
   이다. $\mathbf{S}_0 = \mathbf{S}_2 = \{0\}$이다.
3. (**차원 공식**) $k$가 $0$ 이상인 짝수라 하자.
   - (i) $k \equiv 2 \pmod{12}$이면 $\dim_{\mathbb{C}} \mathbf{M}_k = \left\lfloor \dfrac{k}{12} \right\rfloor$이다.
   - (ii) $k \not\equiv 2 \pmod{12}$이면 $\dim_{\mathbb{C}} \mathbf{M}_k = \left\lfloor \dfrac{k}{12} \right\rfloor + 1$이다.
4. (처음 값)
   $$
   \begin{array}{c|cc}
   k & \dim_{\mathbb{C}} \mathbf{M}_k & \dim_{\mathbb{C}} \mathbf{S}_k \\ \hline
   0 & 1 & 0 \\
   2 & 0 & 0 \\
   4 & 1 & 0 \\
   6 & 1 & 0 \\
   8 & 1 & 0 \\
   10 & 1 & 0 \\
   12 & 2 & 1 \\
   14 & 1 & 0 \\
   16 & 2 & 1 \\
   18 & 2 & 1 \\
   20 & 2 & 1 \\
   22 & 2 & 1 \\
   24 & 3 & 2 \\
   26 & 2 & 1
   \end{array}
   $$
   이다.
5. (차원이 작은 무게) $k$는 정수이다.
   - (i) $\mathbf{S}_k = \{0\}$인 것은 정확히 $k < 12$이거나 $k = 14$이거나 $k$가 홀수일 때이다.
   - (ii) $\dim_{\mathbb{C}} \mathbf{S}_k = 1$인 것은 정확히 $k \in \{12, 16, 18, 20, 22, 26\}$일 때이다. 이때 $k = 12$이면 $\mathbf{S}_{12} = \{c\,\mathbf{\Delta} : c \in \mathbb{C}\}$이고, 나머지 $k$에서는 $\mathbf{S}_k = \{c\,\mathbf{\Delta}\mathbf{E}_{k-12} : c \in \mathbb{C}\}$이다.
:::

:::english
$\mathbf{M}_k$ and $\mathbf{S}_k$ are those of the entry on modular forms and cusp forms; by (1) of the entry on spaces and products of modular forms they are vector spaces over $\mathbb{C}$. Finite dimension and $\dim_{\mathbb{C}}$ are those of the entry on dimension over a field, the floor $\lfloor x \rfloor$ that of the entry on the floor function, even and odd integers those of the entry on them, the congruence $k \equiv 2 \pmod{12}$ that of the entry on congruence, the function $\mathbf{\Delta}$ that of the entry showing that the discriminant is a cusp form, and the normalized Eisenstein series $\mathbf{E}_l$ those of the entry on the $q$-expansion of Eisenstein series. By $\{0\}$ we mean the set consisting of the zero function alone.

1. (Finite dimension) For every integer $k$, $\mathbf{M}_k$ and $\mathbf{S}_k$ are finite-dimensional. If $k$ is negative or odd, then $\mathbf{M}_k = \mathbf{S}_k = \{0\}$.
2. (Recursion) If $k$ is an even integer with $k \ge 0$, then
   $$
   \dim_{\mathbb{C}} \mathbf{M}_{k+12} = \dim_{\mathbb{C}} \mathbf{M}_k + 1.
   $$
   If $k$ is an even integer with $k \ge 4$, then
   $$
   \dim_{\mathbb{C}} \mathbf{S}_k = \dim_{\mathbb{C}} \mathbf{M}_k - 1.
   $$
   Also $\mathbf{S}_0 = \mathbf{S}_2 = \{0\}$.
3. (**Dimension formula**) Let $k$ be an even integer with $k \ge 0$.
   - (i) If $k \equiv 2 \pmod{12}$, then $\dim_{\mathbb{C}} \mathbf{M}_k = \left\lfloor \dfrac{k}{12} \right\rfloor$.
   - (ii) If $k \not\equiv 2 \pmod{12}$, then $\dim_{\mathbb{C}} \mathbf{M}_k = \left\lfloor \dfrac{k}{12} \right\rfloor + 1$.
4. (First values)
   $$
   \begin{array}{c|cc}
   k & \dim_{\mathbb{C}} \mathbf{M}_k & \dim_{\mathbb{C}} \mathbf{S}_k \\ \hline
   0 & 1 & 0 \\
   2 & 0 & 0 \\
   4 & 1 & 0 \\
   6 & 1 & 0 \\
   8 & 1 & 0 \\
   10 & 1 & 0 \\
   12 & 2 & 1 \\
   14 & 1 & 0 \\
   16 & 2 & 1 \\
   18 & 2 & 1 \\
   20 & 2 & 1 \\
   22 & 2 & 1 \\
   24 & 3 & 2 \\
   26 & 2 & 1
   \end{array}
   $$
5. (Weights with small dimension) Here $k$ is an integer.
   - (i) $\mathbf{S}_k = \{0\}$ exactly when $k < 12$, or $k = 14$, or $k$ is odd.
   - (ii) $\dim_{\mathbb{C}} \mathbf{S}_k = 1$ exactly when $k \in \{12, 16, 18, 20, 22, 26\}$. In that case $\mathbf{S}_{12} = \{c\,\mathbf{\Delta} : c \in \mathbb{C}\}$ if $k = 12$, and $\mathbf{S}_k = \{c\,\mathbf{\Delta}\mathbf{E}_{k-12} : c \in \mathbb{C}\}$ for the other $k$.
:::

## 직관

상반평면 위의 정칙함수 전체는 아주 큰 공간이고, 그 가운데 주기가 $1$인 것만 모아도 $q$의 거듭제곱이 모두 들어 있어 유한차원이 아닙니다. 그런데 무게 $k$인 모듈러 형식 전체의 공간은 유한차원이고, $k$가 $0$ 이상인 짝수이면 차원은 $k/12$와 많아야 $1$ 차이가 납니다. 그래서 무게가 같은 형식을 차원보다 많이 만들면 그 사이에 반드시 일차 관계가 있습니다.

셈은 층층이 올라가는 모양입니다. $k \ge 4$인 짝수이면 $\mathbf{M}_k$에는 첨점 형식이 아닌 $\mathbf{E}_k$가 있으므로 $\mathbf{M}_k$는 $\mathbf{S}_k$보다 꼭 한 차원 큽니다. $\mathbf{S}_k$는 $\mathbf{\Delta}$로 나누면 $\mathbf{M}_{k-12}$와 같은 크기입니다. 두 단계를 합치면 무게가 $12$ 늘 때 차원이 $1$ 늘어납니다.

나머지가 $2$인 무게만 하나 작은 까닭은 맨 아래층에 있습니다. $\mathbf{M}_2$가 영공간이므로 $2, 14, 26, 38, \dots$에서는 차원이 $0, 1, 2, 3, \dots$으로 올라갑니다. 다른 나머지에서는 맨 아래층의 차원이 $1$입니다.

## 증명

:::idea
$\mathbf{E}_k$가 있어서 $\dim \mathbf{M}_k = \dim \mathbf{S}_k + 1$이고, $\mathbf{\Delta}$로 나누어 $\dim \mathbf{S}_k = \dim \mathbf{M}_{k-12}$이다. 남는 것은 $k < 12$인 여섯 무게이다.
:::

:::hint
$k$ 대신 $k + 12$를 (3)의 식에 넣으면 값이 얼마나 바뀌는가?
:::

:::proof
**1의 증명.** $k < 0$이면 [[modular-forms-of-small-weight|작은 무게의 모듈러 형식]]의 (1), $k$가 홀수이면 [[modular-form|모듈러 형식과 첨점 형식]]의 (2)에 의해 $\mathbf{M}_k = \{0\}$이고 $\mathbf{S}_k = \{0\}$이다. 영공간은 유한차원이다([[dimension-over-a-field|체 위의 차원]]의 (6)). $k$가 $0$ 이상인 짝수일 때는 $k$에 대한 [[strong-induction|강한 귀납법]]을 쓴다. $k < 12$이면 작은 무게의 모듈러 형식의 (2)에 의해 두 공간이 모두 유한차원이다. $k \ge 12$이면 귀납 가정에 의해 $\mathbf{M}_{k-12}$가 유한차원이므로 $\mathbf{S}_k$가 유한차원이고([[cusp-forms-are-multiples-of-discriminant|첨점 형식은 Δ 의 배수]]의 (3)), 따라서 $\mathbf{M}_k$도 유한차원이다([[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (3)).

**2의 증명.** $k$가 $4$ 이상인 짝수이면 $\mathbf{E}_k \in \mathbf{M}_k$는 첨점 형식이 아니다([[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 (3)). 따라서 $\mathbf{M}_k \ne \mathbf{S}_k$이고 모듈러 형식의 공간과 곱의 (3)에 의해 $\dim_{\mathbb{C}} \mathbf{M}_k = \dim_{\mathbb{C}} \mathbf{S}_k + 1$이다. $k$가 $0$ 이상인 짝수이면 $k + 12 \ge 4$이므로 방금 보인 것과 첨점 형식은 Δ 의 배수의 (3)에 의해
$$
\begin{aligned}
\dim_{\mathbb{C}} \mathbf{M}_{k+12} &= \dim_{\mathbb{C}} \mathbf{S}_{k+12} + 1 \\
&= \dim_{\mathbb{C}} \mathbf{M}_k + 1
\end{aligned}
$$
이다. 마지막 문장은 작은 무게의 모듈러 형식의 (2)이다.

**3의 증명.** 식의 오른쪽을 $d(k)$라 하자. $k = 0, 2, 4, 6, 8, 10$에서 $d(k)$는 차례로 $1, 0, 1, 1, 1, 1$이다. $\dim_{\mathbb{C}} \mathbf{M}_0 = 1$이고([[weight-zero-modular-forms-are-constant|무게 0 인 모듈러 형식은 상수]]의 (2)), $\mathbf{M}_2 = \{0\}$이며 나머지 넷의 차원은 $1$이다(작은 무게의 모듈러 형식의 (4)와 (3)). 따라서 $k < 12$에서 식이 성립한다. $k$와 $k + 12$는 법 $12$로 합동이고 $\left\lfloor \frac{k + 12}{12} \right\rfloor = \left\lfloor \frac{k}{12} \right\rfloor + 1$이므로([[floor-function|바닥 함수]]의 (2)) $d(k + 12) = d(k) + 1$이다. (2)의 첫째 식과 견주면 강한 귀납법으로 $0$ 이상인 모든 짝수에서 $\dim_{\mathbb{C}} \mathbf{M}_k = d(k)$이다.

**4의 증명.** (3)의 식에 $k$를 넣고, $\mathbf{S}_k$에는 (2)의 둘째와 셋째 문장을 쓴다.

**5의 증명.** $k < 12$이거나 $k$가 홀수이면 $\mathbf{S}_k = \{0\}$이다(작은 무게의 모듈러 형식의 (2)와 이 항목의 (1)). 이제 $k$가 $12$ 이상인 짝수라 하고 $l = k - 12$라 하자. $l$은 $0$ 이상인 짝수이고 $\dim_{\mathbb{C}} \mathbf{S}_k = \dim_{\mathbb{C}} \mathbf{M}_l$이다. [[division-theorem|나눗셈 정리]]에 의해 $l = 12s + r$, $0 \le r < 12$로 쓰면 $\left\lfloor \frac{l}{12} \right\rfloor = s$이다(바닥 함수의 (4)). (3)에 의해 $\dim_{\mathbb{C}} \mathbf{M}_l$은 $r = 2$이면 $s$, $r \ne 2$이면 $s + 1$이다. 이것이 $0$인 것은 정확히 $r = 2$이고 $s = 0$, 곧 $l = 2$일 때이고, 이것이 (i)이다. 이것이 $1$인 것은 정확히 $r = 2$이고 $s = 1$이거나, $r \ne 2$이고 $s = 0$일 때, 곧 $l \in \{14, 0, 4, 6, 8, 10\}$일 때이다. $k = l + 12$로 바꾸면 (ii)의 첫 문장이다.

$k = 12$의 경우는 첨점 형식은 Δ 의 배수의 (4)이다. 나머지 다섯 $k$에서는 $l \in \{4, 6, 8, 10, 14\}$이고 $\mathbf{M}_l = \{c\,\mathbf{E}_l : c \in \mathbb{C}\}$이므로(작은 무게의 모듈러 형식의 (3)과 (5)) 첨점 형식은 Δ 의 배수의 (1)에서 마지막 문장을 얻는다.
:::

## 예시와 반례

:::example[무게 $98$과 $100$]
$98 = 12 \cdot 8 + 2$이므로 $\dim_{\mathbb{C}} \mathbf{M}_{98} = 8$이고 $\dim_{\mathbb{C}} \mathbf{S}_{98} = 7$입니다. $100 = 12 \cdot 8 + 4$이므로 $\dim_{\mathbb{C}} \mathbf{M}_{100} = 9$이고 $\dim_{\mathbb{C}} \mathbf{S}_{100} = 8$입니다. 무게가 $100$인 모듈러 형식을 어떻게 만들든 열 개를 모으면 그 사이에 일차 관계가 있습니다.
:::

:::counterexample[무게 $12$에서 $14$로, $24$에서 $26$으로]
무게가 커진다고 차원이 늘 커지거나 같지는 않습니다. (4)의 표에서 $12$에서 $14$로 가면 $2$에서 $1$로, $24$에서 $26$으로 가면 $3$에서 $2$로 줄어듭니다. (2)의 점화식은 무게를 $12$만큼 늘렸을 때의 말입니다.
:::

## 확인 질문

:::check[$\dim_{\mathbb{C}} \mathbf{M}_k = 5$인 정수 $k$를 모두 구하면?]
$48$, $52$, $54$, $56$, $58$, $62$입니다. $k \equiv 2 \pmod{12}$이면 $\lfloor k/12 \rfloor = 5$이므로 $k = 62$이고, 아니면 $\lfloor k/12 \rfloor = 4$이므로 $48$부터 $58$까지의 짝수에서 $50$을 뺀 다섯입니다. 음수와 홀수에서는 차원이 $0$입니다.
:::

:::check[$\mathbf{S}_k = \{0\}$이고 $\mathbf{M}_k \ne \{0\}$인 정수 $k$를 모두 구하면?]
$0$, $4$, $6$, $8$, $10$, $14$입니다. (5)의 (i)에서 음수와 홀수, 그리고 $k = 2$를 빼면 남는 것들입니다. 이 여섯 무게에서는 상수항 하나가 형식을 정합니다.
:::
