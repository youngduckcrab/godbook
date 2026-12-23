---
title: 처음 몇 계수가 모듈러 형식을 정한다
title_en: The First Few Coefficients Determine a Modular Form
aliases: [모듈러 형식의 계수 비교, 스텀 한계, Sturm bound, "∞ 에서의 차수의 상한"]
kind: theorem
field: number-theory
msc: ["11F11"]
level: undergrad
proof: full
summary: "무게 k 인 모듈러 형식의 q-전개에서 q⁰ 부터 q^⌊k/12⌋ 까지의 계수가 모두 0 이면 그 형식은 영함수이다. 그래서 무게가 같은 두 형식은 이 계수들만 견주면 같은지 알 수 있고, k 를 12 로 나눈 나머지가 2 이면 하나 덜 견주어도 된다. 이 개수는 공간의 차원과 같아서 더 줄일 수 없다."
requires: [strong-induction, mathematical-induction, congruence-modulo-n, floor-function, vector-space-over-a-field, linear-maps-over-a-field, dimension-over-a-field, q-expansion, operations-on-q-expansions, modular-form, products-of-modular-forms, q-expansion-of-eisenstein-series, eisenstein-series-examples, modular-discriminant, discriminant-is-a-cusp-form, cusp-forms-are-multiples-of-discriminant, modular-forms-of-small-weight, dimension-of-spaces-of-modular-forms]
sources:
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/ModularForms/LevelOne/DimensionFormula.lean:292 (sturm_bound_levelOne_nat), 311 (sturm_bound_levelOne)"
    checked: original
    note: "(1)의 진술과 증명의 근거이다. 상수항이 0 이면 𝚫 로 나누고 무게에 대한 강한 귀납법을 쓰는 것이 같다. 출처는 이것을 Sturm bound 라 부른다. 무게가 음수이면 k 대신 0 을 넣은 꼴로 적는데, 그때는 영함수뿐이므로 이 항목은 k ≥ 0 에서만 적는다."
  - ref: stein-modular-forms
    loc: "9.4.1.2 Sturm’s Theorem, Theorem 9.18, p.171–172; 2.3절 The Miller Basis, Lemma 2.20, Remark 2.21 뒤의 문단, Example 2.22, p.20–21, Example 2.23, Example 2.24, p.22; 2.5절 Computing Hecke Operators, Example 2.38, p.26–27; 2.8절 Exercises, 연습문제 2.5, p.33"
    checked: original
    note: "Theorem 9.18 은 계수가 수체의 정수환에 드는 형식이 소 아이디얼 m 을 법으로 0 인지를 처음 몇 계수로 판정하는 정리이고, SL₂(ℤ) 이면 그 경계가 k/12 이다. (1)은 합동 대신 등호로 적은 꼴이다. Lemma 2.20 은 계수의 처음 부분이 단위행렬처럼 되는 첨점 형식의 기저를 만들고, (5)는 그런 기저가 있다는 말을 계수를 늘어놓는 함수가 동형사상이라는 꼴로 적은 것이다. 예 '무게 $24$에서 $q$와 $q^2$의 계수가 $0$인 형식'은 출처가 Sk 의 기저에 더하는 f₀(상수항이 1 이고 q, …, q^d 의 계수가 0 인 형식, p.21)의 k = 24 인 경우이다. Example 2.22 는 k = 24 의 f₁, f₂ 를 셈한다. Example 2.23 은 k = 36, Example 2.24 와 연습문제 2.5 는 k = 28 에서 f₀ 까지 넣은 기저를 셈한다. Example 2.38 은 k = 12 에서 E₄³(상수항이 1 이 되게 맞춘 것)에서 720∆ 를 빼 q 의 계수를 지운다. 예의 형식을 만드는 방법과 같다."
  - ref: cohen-introduction-modular-forms
    loc: "3.4절 Fourier Expansions, Exercise 3.14 뒤의 문단, p.17; 3.10절 Derivatives of Modular Forms, Theorem 3.41, p.30"
    checked: original
    note: "공간이 유한차원이므로 형식을 기저로 나타내어 계수 사이의 관계를 얻는다는 설명이 있다. 견주어야 하는 계수의 개수를 적은 진술은 아니다. Theorem 3.41 은 r = dim M_k 일 때 상수항이 q, …, q^r 의 계수의 유리수 계수 일차결합이라는 것이다. 계수 몇 개가 다른 계수를 정한다는 점이 닮았다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbf{M}_k$와 $\mathbf{S}_k$는 [[modular-form|모듈러 형식과 첨점 형식]], 함수 $\mathbf{\Delta}$와 그 거듭제곱은 [[discriminant-is-a-cusp-form|Δ 는 무게 12 인 첨점 형식]], 정규화한 아이젠슈타인 급수 $\mathbf{E}_l$은 [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 것이다. $q$-전개와 그 계수는 [[q-expansion|주기함수의 q-전개]], $\infty$에서의 차수 $\operatorname{ord}_\infty$는 [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]], 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다. 벡터공간 $\mathbb{C}^d$는 [[vector-space-over-a-field|체 위의 벡터공간]], 동형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다. $q$-전개를 갖는 함수 $f$의 $n$번째 계수를 $a_n(f)$로 쓴다.

$k$는 $0$ 이상인 정수이다.

1. ($0$인 계수) $f \in \mathbf{M}_k$이고 $0 \le n \le \lfloor k/12 \rfloor$인 모든 정수 $n$에서 $a_n(f) = 0$이면 $f$는 영함수이다. 곧 $f \in \mathbf{M}_k$가 영함수가 아니면
   $$
   \operatorname{ord}_\infty(f) \le \left\lfloor \frac{k}{12} \right\rfloor
   $$
   이다.
2. (두 형식의 비교) $f$, $g \in \mathbf{M}_k$이고 $0 \le n \le \lfloor k/12 \rfloor$인 모든 정수 $n$에서 $a_n(f) = a_n(g)$이면 $f = g$이다.
3. (하나 덜 견주는 무게) $k = 12m + 2$인 정수 $m \ge 0$이 있다고 하자. $f$, $g \in \mathbf{M}_k$이고 $0 \le n \le m - 1$인 모든 정수 $n$에서 $a_n(f) = a_n(g)$이면 $f = g$이다. $m = 0$이면 견줄 계수가 없고, 이 말은 $\mathbf{M}_2$의 원소가 하나뿐이라는 뜻이다.
4. (상한에 이르는 형식) $k$가 짝수이고 $k \not\equiv 2 \pmod{12}$라 하고 $m = \lfloor k/12 \rfloor$, $l = k - 12m$이라 하자. $l \in \{0, 4, 6, 8, 10\}$이다. $l = 0$이면 $h = \mathbf{\Delta}^m$, $l \ne 0$이면 $h = \mathbf{\Delta}^m\mathbf{E}_l$로 두면 $h \in \mathbf{M}_k$이고 $\operatorname{ord}_\infty(h) = m$이며 $a_m(h) = 1$이다.
5. (계수를 마음대로 정하기) $k$가 짝수이고 $d = \dim_{\mathbb{C}} \mathbf{M}_k \ge 1$이라 하자. $f \in \mathbf{M}_k$에서의 값이 $(a_0(f), a_1(f), \dots, a_{d-1}(f))$인 함수 $\mathbf{M}_k \to \mathbb{C}^d$는 동형사상이다. 곧 복소수 $c_0, \dots, c_{d-1}$을 어떻게 정하든, $0 \le n \le d - 1$인 모든 $n$에서 $a_n(f) = c_n$인 $f \in \mathbf{M}_k$가 꼭 하나 있다.
:::

:::english
$\mathbf{M}_k$ and $\mathbf{S}_k$ are those of the entry on modular forms and cusp forms, the function $\mathbf{\Delta}$ and its powers those of the entry showing that the discriminant is a cusp form, and the normalized Eisenstein series $\mathbf{E}_l$ those of the entry on the $q$-expansion of Eisenstein series. The $q$-expansion with its coefficients, the order at infinity $\operatorname{ord}_\infty$ and the floor $\lfloor x \rfloor$ are those of the entries on the $q$-expansion of a periodic function, on operations on $q$-expansions, and on the floor function. The vector space $\mathbb{C}^d$ is that of the entry on vector spaces over a field, and isomorphisms are those of the entry on linear maps over a field. For a function $f$ having a $q$-expansion, $a_n(f)$ denotes its $n$th coefficient.

Let $k \ge 0$ be an integer.

1. (Vanishing coefficients) If $f \in \mathbf{M}_k$ and $a_n(f) = 0$ for all integers $n$ with $0 \le n \le \lfloor k/12 \rfloor$, then $f$ is the zero function. That is, if $f \in \mathbf{M}_k$ is not the zero function, then
   $$
   \operatorname{ord}_\infty(f) \le \left\lfloor \frac{k}{12} \right\rfloor.
   $$
2. (Comparing two forms) If $f, g \in \mathbf{M}_k$ and $a_n(f) = a_n(g)$ for all integers $n$ with $0 \le n \le \lfloor k/12 \rfloor$, then $f = g$.
3. (Weights needing one coefficient fewer) Suppose $k = 12m + 2$ for an integer $m \ge 0$. If $f, g \in \mathbf{M}_k$ and $a_n(f) = a_n(g)$ for all integers $n$ with $0 \le n \le m - 1$, then $f = g$. For $m = 0$ there is no coefficient to compare, and the assertion says that $\mathbf{M}_2$ has only one element.
4. (Forms attaining the bound) Let $k$ be even with $k \not\equiv 2 \pmod{12}$, and put $m = \lfloor k/12 \rfloor$, $l = k - 12m$. Then $l \in \{0, 4, 6, 8, 10\}$. Put $h = \mathbf{\Delta}^m$ if $l = 0$ and $h = \mathbf{\Delta}^m\mathbf{E}_l$ if $l \ne 0$. Then $h \in \mathbf{M}_k$, $\operatorname{ord}_\infty(h) = m$ and $a_m(h) = 1$.
5. (Prescribing coefficients) Let $k$ be even with $d = \dim_{\mathbb{C}} \mathbf{M}_k \ge 1$. The function $\mathbf{M}_k \to \mathbb{C}^d$ whose value at $f \in \mathbf{M}_k$ is $(a_0(f), a_1(f), \dots, a_{d-1}(f))$ is an isomorphism. That is, for any complex numbers $c_0, \dots, c_{d-1}$ there is exactly one $f \in \mathbf{M}_k$ with $a_n(f) = c_n$ for all $n$ with $0 \le n \le d - 1$.
:::

## 직관

모듈러 형식의 $q$-전개에는 계수가 무한히 많습니다. 그런데 무게를 알면 앞의 몇 개만으로 나머지가 모두 정해집니다. 상수항이 $0$이면 $\mathbf{\Delta}$로 나누어 무게를 $12$ 줄일 수 있고, 이때 계수는 한 칸 당겨집니다. 무게 $k$에서 이 일을 할 수 있는 횟수는 $k/12$를 넘지 못합니다. 그 뒤에도 상수항이 $0$이면 남은 형식은 영함수입니다.

이 정리 덕분에 "두 급수가 같다"는 무한히 많은 등식을 유한 번의 셈으로 증명할 수 있습니다. 두 급수가 무게가 같은 모듈러 형식의 $q$-전개라는 것을 먼저 알기만 하면, 처음 몇 계수를 직접 셈해 견주면 됩니다. 계수를 많이 맞추어 보고 "아마 같을 것이다"라고 추측하는 일과는 다릅니다. 무게가 같은 모듈러 형식이라는 것이 나머지 계수를 묶어 줍니다.

(5)는 견주는 개수가 꼭 맞다는 말입니다. 처음 $d$개의 계수가 같으면 두 형식은 같고, 거꾸로 그 $d$개는 아무 값이나 될 수 있습니다.

## 증명

:::idea
$f$의 상수항이 $0$이면 $f = \mathbf{\Delta}g$이고 $g$의 무게는 $k - 12$이다. $0$인 계수의 개수와 무게가 함께 줄어드는 것을 귀납으로 센다.
:::

:::hint
$f = \mathbf{\Delta}g$이고 $f$의 계수가 $N$번째까지 모두 $0$이면 $g$의 계수는 몇 번째까지 $0$인가?
:::

:::proof
**1의 증명.** $k$에 대한 [[strong-induction|강한 귀납법]]을 쓴다. $f \in \mathbf{M}_k$이고 $N = \lfloor k/12 \rfloor$이며 $0 \le n \le N$에서 $a_n(f) = 0$이라 하자. $N \ge 0$이므로 $a_0(f) = 0$이고 $f \in \mathbf{S}_k$이다. $k < 12$이면 [[modular-forms-of-small-weight|작은 무게의 모듈러 형식]]의 (2)에 의해 $f$는 영함수이다. $k \ge 12$이면 [[cusp-forms-are-multiples-of-discriminant|첨점 형식은 Δ 의 배수]]의 (1)에 의해 $f = \mathbf{\Delta}g$인 $g \in \mathbf{M}_{k-12}$가 있고, 같은 항목의 (2)에 의해 $0 \le n \le N - 1$에서 $a_n(g) = 0$이다. $\left\lfloor \frac{k - 12}{12} \right\rfloor = N - 1$이므로([[floor-function|바닥 함수]]의 (2)) 귀납 가정에 의해 $g$는 영함수이고 $f$도 영함수이다. 둘째 문장은 $\operatorname{ord}_\infty$의 정의로 첫 문장을 바꾸어 쓴 것이다.

**2의 증명.** $f - g \in \mathbf{M}_k$의 $n$번째 계수는 $a_n(f) - a_n(g)$이다([[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (1)의 (ii)). (1)을 $f - g$에 쓴다.

**3의 증명.** $f - g$를 생각하면, $h \in \mathbf{M}_{12m+2}$이고 $0 \le n \le m - 1$에서 $a_n(h) = 0$일 때 $h$가 영함수임을 보이면 된다. $m$에 대한 [[mathematical-induction|수학적 귀납법]]을 쓴다. $m = 0$이면 $\mathbf{M}_2$의 원소는 영함수뿐이다(작은 무게의 모듈러 형식의 (4)). $m \ge 1$이면 $a_0(h) = 0$이므로 $h = \mathbf{\Delta}g$인 $g \in \mathbf{M}_{12(m-1)+2}$가 있고, 첨점 형식은 Δ 의 배수의 (2)를 $N = m - 1$로 쓰면 $0 \le n \le m - 2$에서 $a_n(g) = 0$이다. 귀납 가정에 의해 $g$는 영함수이다.

**4의 증명.** 바닥 함수의 (4)에 의해 $l$은 $k$를 $12$로 나눈 나머지이므로 $0 \le l < 12$이다. $l$은 짝수이고 $2$가 아니므로 다섯 값 가운데 하나이다. $\mathbf{\Delta}^m \in \mathbf{M}_{12m}$이고 $\operatorname{ord}_\infty(\mathbf{\Delta}^m) = m$이다([[discriminant-is-a-cusp-form|Δ 는 무게 12 인 첨점 형식]]의 (4)). $\mathbf{E}_l \in \mathbf{M}_l$의 상수항은 $1$이고 $\infty$에서의 차수는 $0$이므로([[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 (3)) $h \in \mathbf{M}_k$이고([[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (2)) $\operatorname{ord}_\infty(h) = m$이다(q-전개의 계산과 ∞ 에서의 차수의 (5)의 (iii)). [[modular-discriminant|모듈러 판별식]]의 (2)의 함수 $V$에 의해 $\mathbf{\Delta} = qV$이고 $V(\infty) = 1$이므로, $l = 0$이면 $h = q^m V^m$, $l \ne 0$이면 $h = q^m V^m\mathbf{E}_l$이다. $q^m$에 곱해진 함수의 상수항은 $1$이므로 q-전개의 계산과 ∞ 에서의 차수의 (4)에 의해 $a_m(h) = 1$이다.

**5의 증명.** 계수의 덧셈과 상수배에 관한 식(q-전개의 계산과 ∞ 에서의 차수의 (1)의 (ii))에 의해 진술의 함수는 선형사상이다. $f$가 그 핵의 원소이면 $0 \le n \le d - 1$에서 $a_n(f) = 0$이다. $k \not\equiv 2 \pmod{12}$이면 $d - 1 = \lfloor k/12 \rfloor$이므로([[dimension-of-spaces-of-modular-forms|모듈러 형식의 공간의 차원]]의 (3)) (1)에 의해, $k = 12m + 2$이면 $d = m$이므로 (3)에 의해 $f$는 영함수이다. 핵이 영공간이므로 이 함수는 단사이고([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2)), $\mathbf{M}_k$와 $\mathbb{C}^d$의 차원이 둘 다 $d$이므로([[dimension-over-a-field|체 위의 차원]]의 (6)) 동형사상이다(체 위의 선형사상과 핵의 (6)).
:::

## 예시와 반례

:::example[무게 $24$에서 $q$와 $q^2$의 계수가 $0$인 형식]
$\dim_{\mathbb{C}} \mathbf{M}_{24} = 3$이므로 (5)에 의해 상수항이 $1$이고 $q$와 $q^2$의 계수가 $0$인 $f \in \mathbf{M}_{24}$가 꼭 하나 있습니다. 상수항이 $1$인 $\mathbf{E}_4^6$에서 시작해 차례로 지웁니다. $\mathbf{E}_4^6$, $\mathbf{\Delta}\mathbf{E}_4^3$, $\mathbf{\Delta}^2$은
$$
\begin{gathered}
1 + 1440q + 876960q^2 + \cdots, \\
q + 696q^2 + \cdots, \\
q^2 + \cdots
\end{gathered}
$$
로 시작합니다. $876960 - 1440 \cdot 696 = -125280$이므로
$$
\begin{aligned}
f &= \mathbf{E}_4^6 - 1440\,\mathbf{\Delta}\mathbf{E}_4^3 \\
&\quad + 125280\,\mathbf{\Delta}^2
\end{aligned}
$$
입니다. $q^3$의 계수부터는 더 고를 것이 없습니다. 셈해 보면 $52416000$입니다.
:::

:::counterexample[계수를 하나 모자라게 견준 $\mathbf{E}_4^3$과 $\mathbf{E}_6^2$]
무게 $12$에서는 $q^0$과 $q^1$의 계수 둘을 견주어야 합니다. $\mathbf{E}_4^3$과 $\mathbf{E}_6^2$은 상수항이 같지만 $q$의 계수가 $720$과 $-1008$로 다릅니다([[eisenstein-series-examples|아이젠슈타인 급수의 예]]의 (2)).
:::

:::counterexample[모듈러 형식이 아닌 함수 $\mathbf{E}_4 + q^5$]
$z$에서의 값이 $\mathbf{E}_4(z) + \exp(2\pi i z)^5$인 함수는 $q$-전개를 갖고, 처음 다섯 계수가 $\mathbf{E}_4$와 같습니다. 그러나 두 함수는 다릅니다. (2)로 두 급수가 같다고 말하려면 둘 다 무게가 같은 모듈러 형식이라는 것을 먼저 알아야 합니다. 차가 무게 $4$인 모듈러 형식이라면 (1)에 의해 영함수였을 것이므로, 이 함수는 $\mathbf{M}_4$의 원소가 아닙니다.
:::

## 확인 질문

:::check[무게 $38$인 두 모듈러 형식이 같은지 알려면 계수를 몇 개 견주면 되는가?]
$38 = 12 \cdot 3 + 2$이므로 (3)에 의해 $q^0$, $q^1$, $q^2$의 계수 세 개입니다. $\dim_{\mathbb{C}} \mathbf{M}_{38} = 3$이므로 (5)에 의해 두 개로는 모자랍니다. 처음 두 계수가 $0$이고 $q^2$의 계수가 $1$인 형식이 있기 때문입니다.
:::

:::check[$f \in \mathbf{M}_{24}$가 영함수가 아니고 $\operatorname{ord}_\infty(f) = 2$이면 $f$는 무엇인가?]
$f = a_2(f)\,\mathbf{\Delta}^2$입니다. $a_0(f) = a_1(f) = 0$이고 $a_2(f)\,\mathbf{\Delta}^2$과 $q^2$의 계수도 같으므로, $\lfloor 24/12 \rfloor = 2$까지의 계수가 모두 같습니다. (2)를 씁니다.
:::
