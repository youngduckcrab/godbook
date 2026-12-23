---
title: 작은 무게의 모듈러 형식
title_en: Modular Forms of Small Weight
aliases: [음의 무게의 모듈러 형식, 무게 2 인 모듈러 형식, 무게 14 인 모듈러 형식, "𝐄₄² = 𝐄₈", modular forms of small weight]
kind: theorem
field: number-theory
msc: ["11F11"]
level: undergrad
proof: full
summary: "무게가 음수이거나 2 인 모듈러 형식은 영함수뿐이다. 무게가 12 보다 작거나 14 인 첨점 형식도 영함수뿐이어서, 무게 4, 6, 8, 10, 14 인 모듈러 형식은 정규화한 아이젠슈타인 급수의 상수배이다. 따라서 𝐄₄² = 𝐄₈, 𝐄₄𝐄₆ = 𝐄₁₀, 𝐄₄²𝐄₆ = 𝐄₁₄ 이다. 증명은 𝚫 로 나누기와 𝐄₄³, 𝐄₆² 의 계수 하나를 견주는 것뿐이다."
requires: [power-of-a-complex-number, dimension-over-a-field, upper-half-plane, q-expansion, operations-on-q-expansions, modular-form, products-of-modular-forms, weight-zero-modular-forms-are-constant, q-expansion-of-eisenstein-series, eisenstein-series-examples, weight-two-eisenstein-series, transformation-of-weight-two-eisenstein-series, modular-discriminant, discriminant-is-a-cusp-form, cusp-forms-are-multiples-of-discriminant]
sources:
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/ModularForms/LevelOne/DimensionFormula.lean:159 (CuspForm.rank_eq_zero_of_weight_lt_twelve), 198–203 (levelOne_weight_four_rank_one, levelOne_weight_six_rank_one), 217–249 (eq_zero_of_pow_eq_smul, weight_two_qExpansion_eq_zero, levelOne_weight_two_rank_zero); Mathlib/NumberTheory/ModularForms/LevelOne/Basic.lean:101 (levelOne_neg_weight_eq_zero)"
    checked: original
    note: "(2)와 (4)의 증명의 길을 여기에서 가져왔다. 무게 2 에서 출처는 f² = c₄E₄, f³ = c₆E₆ 인 두 수를 두고 q 의 계수까지 견주어 f 의 전개가 0 임을 보인다. 이 항목은 상수항을 1 로 맞추어 𝐄₄³ = 𝐄₆² 이 된다는 모순으로 적는다. (1)은 길이 다르다. 출처는 무게가 0 이하인 형식의 절댓값이 최댓값을 갖는다는 것에서 상수함수임을 얻고, 이 항목은 f¹² 에 𝚫 의 거듭제곱을 곱해 무게 0 인 경우로 옮긴다."
  - ref: stein-modular-forms
    loc: "2.2절 Structure Theorem for Level 1 Modular Forms, Proposition 2.13, Corollary 2.15, p.18; 9.4.1.2 Sturm’s Theorem, Theorem 9.18 의 증명, p.171"
    checked: original
    note: "(1)–(5)의 진술의 근거이다. 출처는 무게가 음수이거나 2 인 경우를 영점의 개수 공식(Theorem 2.11)으로 보이고, 나머지는 이 항목처럼 ∆ 로 나누어 얻는다. (1)의 증명에서 f¹² 에 ∆ 의 거듭제곱을 곱해 무게 0 으로 옮기는 것은 Theorem 9.18 의 증명에 나오는 f¹²·∆^{−k} 와 같은 장치이다."
  - ref: cohen-introduction-modular-forms
    loc: "3.2절 Basic Results, Theorem 3.5 뒤의 글, p.12, Corollary 3.7 뒤의 문단, p.12–13; 3.4절 Fourier Expansions, p.17; 3.9절 Modular Functions and Complex Multiplication, Exercise 3.32 의 3, p.27"
    checked: original
    note: "무게 0, 2, 4, 6, 8, 10 의 공간의 목록과, 𝐄₈ = 𝐄₄², 𝐄₁₀ = 𝐄₄𝐄₆ 의 근거이다. 출처는 두 등식을 차원 공식의 따름으로 적는다. 음의 무게의 모듈러 형식이 없다는 것은 영점의 개수 공식(Theorem 3.5)의 따름으로 적는다. E₁₄ = E₄²E₆ 은 Exercise 3.32 의 3 에 나온다."
  - ref: rose-introduction-modular-forms
    loc: "1.2절 Basic definitions, Proposition 4, p.7, Theorem 2 뒤의 문단과 Proposition 5, p.8, 그 절의 끝 문단, p.9"
    checked: original
    note: "출처는 0 ≤ k < 12 의 차원의 표를 리만–로흐 정리로 설명하고, 상수항을 견주어 𝐄₈ = 𝐄₄², 𝐄₁₀ = 𝐄₄𝐄₆ 을 얻는다. 뒤의 논법은 (6)과 같다. p.9 의 문단은 무게 12 를 이런 상황이 아닌 첫 경우로 든다. 반례 '상수항이 같은 무게 $12$의 두 형식' 의 두 형식은 p.6 에서 상수항이 같다고 적은 E₄³ 과 E₆² 이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbf{M}_k$와 $\mathbf{S}_k$는 [[modular-form|모듈러 형식과 첨점 형식]], 정규화한 아이젠슈타인 급수 $\mathbf{E}_4$, $\mathbf{E}_6$, $\mathbf{E}_8$, $\mathbf{E}_{10}$, $\mathbf{E}_{14}$는 [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]], $f(\infty)$는 [[q-expansion|주기함수의 q-전개]], $\dim_{\mathbb{C}}$는 [[dimension-over-a-field|체 위의 차원]]의 것이다. 함수의 곱과 거듭제곱은 [[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 뜻이다. $\{0\}$은 영함수 하나로 된 집합이다.

아래에서 $k$는 정수이다.

1. (음의 무게) $k < 0$이면 $\mathbf{M}_k = \{0\}$이다.
2. ($12$보다 작은 무게) $k < 12$이면 $\mathbf{S}_k = \{0\}$이다. 따라서 $k < 12$이고 $f$, $g \in \mathbf{M}_k$이며 $f(\infty) = g(\infty)$이면 $f = g$이다. 또 $\mathbf{M}_k$는 유한차원이고 $\dim_{\mathbb{C}} \mathbf{M}_k \le 1$이다.
3. (무게 $4$, $6$, $8$, $10$) $k \in \{4, 6, 8, 10\}$이면 $\mathbf{M}_k = \{c\,\mathbf{E}_k : c \in \mathbb{C}\}$이고 $\dim_{\mathbb{C}} \mathbf{M}_k = 1$이다. $f \in \mathbf{M}_k$이면 $f = f(\infty)\,\mathbf{E}_k$이다.
4. (무게 $2$) $\mathbf{M}_2 = \{0\}$이다.
5. (무게 $14$) $\mathbf{S}_{14} = \{0\}$이고 $\mathbf{M}_{14} = \{c\,\mathbf{E}_{14} : c \in \mathbb{C}\}$이며 $\dim_{\mathbb{C}} \mathbf{M}_{14} = 1$이다. $f \in \mathbf{M}_{14}$이면 $f = f(\infty)\,\mathbf{E}_{14}$이다.
6. (곱의 등식)
   $$
   \begin{aligned}
   \mathbf{E}_4^2 &= \mathbf{E}_8, \\
   \mathbf{E}_4\mathbf{E}_6 &= \mathbf{E}_{10}, \\
   \mathbf{E}_4\mathbf{E}_{10} &= \mathbf{E}_6\mathbf{E}_8 \\
   &= \mathbf{E}_4^2\mathbf{E}_6 = \mathbf{E}_{14}
   \end{aligned}
   $$
   이다.
:::

:::english
$\mathbf{M}_k$ and $\mathbf{S}_k$ are those of the entry on modular forms and cusp forms, the normalized Eisenstein series $\mathbf{E}_4$, $\mathbf{E}_6$, $\mathbf{E}_8$, $\mathbf{E}_{10}$, $\mathbf{E}_{14}$ those of the entry on the $q$-expansion of Eisenstein series, $f(\infty)$ that of the entry on the $q$-expansion of a periodic function, and $\dim_{\mathbb{C}}$ that of the entry on dimension over a field. Products and powers of functions are meant as in the entry on spaces and products of modular forms. By $\{0\}$ we mean the set consisting of the zero function alone.

Below, $k$ is an integer.

1. (Negative weight) If $k < 0$, then $\mathbf{M}_k = \{0\}$.
2. (Weight below $12$) If $k < 12$, then $\mathbf{S}_k = \{0\}$. Hence if $k < 12$, $f, g \in \mathbf{M}_k$ and $f(\infty) = g(\infty)$, then $f = g$. Moreover $\mathbf{M}_k$ is finite-dimensional and $\dim_{\mathbb{C}} \mathbf{M}_k \le 1$.
3. (Weights $4$, $6$, $8$, $10$) If $k \in \{4, 6, 8, 10\}$, then $\mathbf{M}_k = \{c\,\mathbf{E}_k : c \in \mathbb{C}\}$ and $\dim_{\mathbb{C}} \mathbf{M}_k = 1$. If $f \in \mathbf{M}_k$, then $f = f(\infty)\,\mathbf{E}_k$.
4. (Weight $2$) $\mathbf{M}_2 = \{0\}$.
5. (Weight $14$) $\mathbf{S}_{14} = \{0\}$, $\mathbf{M}_{14} = \{c\,\mathbf{E}_{14} : c \in \mathbb{C}\}$ and $\dim_{\mathbb{C}} \mathbf{M}_{14} = 1$. If $f \in \mathbf{M}_{14}$, then $f = f(\infty)\,\mathbf{E}_{14}$.
6. (Product identities)
   $$
   \begin{aligned}
   \mathbf{E}_4^2 &= \mathbf{E}_8, \\
   \mathbf{E}_4\mathbf{E}_6 &= \mathbf{E}_{10}, \\
   \mathbf{E}_4\mathbf{E}_{10} &= \mathbf{E}_6\mathbf{E}_8 \\
   &= \mathbf{E}_4^2\mathbf{E}_6 = \mathbf{E}_{14}.
   \end{aligned}
   $$
:::

## 직관

첨점 형식을 $\mathbf{\Delta}$로 나누면 무게가 $12$ 줄어듭니다. 그런데 무게가 음수인 모듈러 형식은 영함수밖에 없습니다. 따라서 무게가 $12$보다 작은 첨점 형식은 나눈 결과가 영함수이고, 그 자신도 영함수입니다.

첨점 형식이 영함수뿐이면 모듈러 형식은 상수항 하나로 정해집니다. 상수항이 $1$인 형식 $\mathbf{E}_k$를 이미 하나 갖고 있으므로 나머지는 모두 그 상수배입니다. $\mathbf{E}_4^2$과 $\mathbf{E}_8$은 만드는 방법이 아주 다르지만, 무게가 $8$이고 상수항이 $1$이라는 두 가지가 같기 때문에 같은 함수입니다.

무게 $2$는 조금 다릅니다. 여기에는 상수항이 $1$인 후보가 있는지부터 물어야 합니다. 그런 형식 $f$가 있다면 $f^2$과 $f^3$은 무게가 $4$와 $6$이므로 $\mathbf{E}_4$와 $\mathbf{E}_6$일 수밖에 없고, 그러면 $\mathbf{E}_4^3$과 $\mathbf{E}_6^2$이 둘 다 $f^6$이 됩니다. 두 함수의 $q$의 계수가 $720$과 $-1008$이라는 것이 이 가능성을 없앱니다.

## 증명

:::idea
음의 무게는 $\mathbf{\Delta}$의 거듭제곱을 곱해 무게 $0$으로 끌어올리고, $12$보다 작은 무게의 첨점 형식은 $\mathbf{\Delta}$로 나누어 음의 무게로 끌어내린다.
:::

:::hint
$f \in \mathbf{M}_k$이고 $k = -j < 0$이면 $f^{12}\mathbf{\Delta}^{j}$의 무게는 얼마이고, 이것은 첨점 형식인가?
:::

:::hint
$f \in \mathbf{M}_2$이고 $f(\infty) = 1$이면 $f^2$과 $f^3$은 어떤 함수인가?
:::

:::proof
**1의 증명.** $k = -j$, $j \ge 1$이라 하고 $f \in \mathbf{M}_k$라 하자. $f^{12} \in \mathbf{M}_{-12j}$이고([[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (2)) $\mathbf{\Delta}^j \in \mathbf{S}_{12j}$이므로([[discriminant-is-a-cusp-form|Δ 는 무게 12 인 첨점 형식]]의 (4)) $f^{12}\mathbf{\Delta}^j \in \mathbf{S}_0$이다(모듈러 형식의 공간과 곱의 (2)). $\mathbf{S}_0$의 원소는 영함수뿐이다([[weight-zero-modular-forms-are-constant|무게 0 인 모듈러 형식은 상수]]의 (1)). $\mathbf{\Delta}^j$의 모든 값은 $0$이 아니므로 모든 $z \in \mathfrak{H}$에서 $f(z)^{12} = 0$이고, 따라서 $f(z) = 0$이다. 영함수는 $\mathbf{M}_k$의 원소이다([[modular-form|모듈러 형식과 첨점 형식]]의 (4)).

**2의 증명.** $k < 12$이면 $k - 12 < 0$이므로 (1)에 의해 $\mathbf{M}_{k-12} = \{0\}$이고, [[cusp-forms-are-multiples-of-discriminant|첨점 형식은 Δ 의 배수]]의 (1)에 의해 $\mathbf{S}_k = \{0\}$이다. $f$, $g \in \mathbf{M}_k$이고 $f(\infty) = g(\infty)$이면 $f - g$는 상수항이 $0$인 $\mathbf{M}_k$의 원소, 곧 $\mathbf{S}_k$의 원소이므로 영함수이다. $\mathbf{S}_k$의 차원이 $0$이므로([[dimension-over-a-field|체 위의 차원]]의 (6)) 모듈러 형식의 공간과 곱의 (3)에 의해 $\mathbf{M}_k$는 유한차원이고 그 차원은 $0$이거나 $1$이다.

**3의 증명.** $\mathbf{E}_k \in \mathbf{M}_k$이고 $\mathbf{E}_k(\infty) = 1$이다([[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 (3)). $f \in \mathbf{M}_k$이면 $f$와 $f(\infty)\,\mathbf{E}_k$는 상수항이 같은 $\mathbf{M}_k$의 원소이므로 (2)에 의해 같다. $\mathbf{E}_k$의 상수배는 모두 $\mathbf{M}_k$의 원소이다. $\mathbf{E}_k$는 첨점 형식이 아니므로 $\mathbf{M}_k \ne \mathbf{S}_k$이고 $\dim_{\mathbb{C}} \mathbf{M}_k = 0 + 1 = 1$이다.

**4의 증명.** $f \in \mathbf{M}_2$가 영함수가 아니라 하자. $\mathbf{S}_2 = \{0\}$이므로((2)) $f(\infty) \ne 0$이고, $f$를 $f(\infty)^{-1}f$로 바꾸어 $f(\infty) = 1$이라 해도 된다. $f^2 \in \mathbf{M}_4$, $f^3 \in \mathbf{M}_6$이고 두 함수의 상수항은 $1$이므로 (3)에 의해 $f^2 = \mathbf{E}_4$, $f^3 = \mathbf{E}_6$이다. 그러면 $\mathbf{E}_4^3 = f^6 = \mathbf{E}_6^2$이다. 이것은 [[eisenstein-series-examples|아이젠슈타인 급수의 예]]의 (2)에 어긋난다. 따라서 $\mathbf{M}_2$의 원소는 영함수뿐이다.

**5의 증명.** (4)와 첨점 형식은 Δ 의 배수의 (1)에 의해 $\mathbf{S}_{14} = \{0\}$이다. $\mathbf{E}_{14} \in \mathbf{M}_{14}$이고 $\mathbf{E}_{14}(\infty) = 1$이므로, (2)와 (3)의 증명에서 $\mathbf{S}_k = \{0\}$과 $\mathbf{E}_k$의 상수항만 쓴 부분이 $k = 14$에서 그대로 성립한다.

**6의 증명.** 다섯 곱 $\mathbf{E}_4^2$, $\mathbf{E}_4\mathbf{E}_6$, $\mathbf{E}_4\mathbf{E}_{10}$, $\mathbf{E}_6\mathbf{E}_8$, $\mathbf{E}_4^2\mathbf{E}_6$의 무게는 차례로 $8$, $10$, $14$, $14$, $14$이고 상수항은 모두 $1$이다(모듈러 형식의 공간과 곱의 (2)). (3)과 (5)를 쓴다.
:::

## 예시와 반례

:::example[계수로 확인하는 $\mathbf{E}_6\mathbf{E}_8 = \mathbf{E}_{14}$]
[[eisenstein-series-examples|아이젠슈타인 급수의 예]]의 (1)에서 $\mathbf{E}_6 = 1 - 504q - 16632q^2 - \cdots$이고 $\mathbf{E}_8 = 1 + 480q + 61920q^2 + \cdots$입니다. 곱의 $q$의 계수와 $q^2$의 계수는
$$
\begin{gathered}
480 - 504 = -24, \\
61920 - 504 \cdot 480 - 16632 \\
= -196632
\end{gathered}
$$
이고, 같은 항목에 적힌 $\mathbf{E}_{14}$의 계수와 같습니다. (6)은 이런 일치가 모든 계수에서 일어난다고 말합니다.
:::

:::counterexample[상수항이 같은 무게 $12$의 두 형식]
$\mathbf{E}_4^3$과 $\mathbf{E}_6^2$은 $\mathbf{M}_{12}$의 원소이고 상수항이 둘 다 $1$이지만 서로 다른 함수입니다. $q$의 계수가 $720$과 $-1008$입니다. (2)에서 $k < 12$라는 가정을 빼면 상수항만으로 형식이 정해지지 않습니다. $\mathbf{S}_{12}$에는 영함수가 아닌 $\mathbf{\Delta}$가 있기 때문입니다.
:::

:::counterexample[$\infty$에서 유계라는 조건이 없는 무게 $-12$의 함수]
$1/\mathbf{\Delta}$는 정칙이고 $z$를 $z + 1$로 바꾸어도 값이 같으며, $z$를 $-1/z$로 바꾸면 $z^{-12}$이 곱해집니다. 영함수가 아니지만 (1)에 어긋나지 않습니다. $\operatorname{Im} z$가 커질 때 $\mathbf{\Delta}(z)$가 $0$으로 가므로 $1/\mathbf{\Delta}$는 $\infty$에서 유계가 아니고, 모듈러 형식이 아닙니다.
:::

## 확인 질문

:::check[$\mathbf{E}_2$는 영함수가 아닌데 (4)와 어긋나지 않는가?]
어긋나지 않습니다. [[weight-two-eisenstein-series|무게 2 의 아이젠슈타인 급수]] $\mathbf{E}_2$는 정칙이고 $q$-전개를 갖지만, $\mathbf{E}_2(-1/z)$에는 $z^2\,\mathbf{E}_2(z)$ 말고도 $\frac{12z}{2\pi i}$가 더 있습니다([[transformation-of-weight-two-eisenstein-series|E₂ 의 변환식]]의 (1)). 그래서 $\mathbf{M}_2$의 원소가 아닙니다.
:::

:::check[$\mathbf{E}_4\mathbf{E}_8$과 $\mathbf{E}_{12}$는 같은 함수인가?]
아닙니다. 무게가 $12$이고 상수항이 $1$인 것은 같지만 $q$의 계수가 $240 + 480 = 720$과 $\frac{65520}{691}$입니다([[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 (5)). (6)의 논법은 $\mathbf{S}_k = \{0\}$인 무게에서만 됩니다.
:::
