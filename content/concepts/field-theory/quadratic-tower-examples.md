---
title: 이차 탑의 예
title_en: Examples of Quadratic Towers
aliases: [√2 와 i 의 이차 탑, ω₈ 의 이차 탑, 1 의 8제곱근의 최소다항식, 2 의 세제곱근은 이차 탑 안에 없다, examples of iterated quadratic extensions]
kind: proposition
field: field-theory
msc: ["12F05"]
level: undergrad
summary: "ι(ℚ) 에 √2 와 i 를 차례로 붙인 것은 단계의 차수가 모두 2 인 길이 2 의 이차 탑이고 그 꼭대기는 ι(ℚ)(ω₈) 이다. ω₈ = (√2/2)(1 + i) 은 ω₈² = i, ω₈ + ω₈⁻¹ = √2 를 만족하고 ι(ℚ) 위의 최소다항식이 X⁴ + 1 이며, 근호 i, ω₈ 로도 같은 꼭대기의 이차 탑을 만든다. w³ = 2 인 복소수 w 는 차수가 3 이므로 ι(ℚ) 위의 어떤 이차 탑 안에도 없다."
requires: [prime-number, prime-power-divisors, rational-and-irrational-numbers, real-number-arithmetic, square-root-exists, ring, field, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, subfield, irreducible-polynomial, eisenstein-criterion, extension-field, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, finite-extension-is-algebraic, tower-law, complex-number, complex-field, splitting-fields-in-complex-numbers, trigonometric-values-and-pi-estimates, roots-of-unity, radical-extension, degree-two-extension, quadratic-tower, degree-in-a-quadratic-tower]
proof: full
sources:
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, Example 5.3.2 (p.78), Proposition 5.3.12 의 증명 (p.81); 5.1절, Example 5.1.11 (p.70), Example 5.1.15 (p.71), Example 5.1.18 (p.72); 4.3절, Warning 4.3.19 (p.64); 6.2절, Examples 6.2.8 (iii) (p.88); 8.2절, Example 8.2.5 (p.121)"
    checked: original
    note: "(1)은 출처 Example 5.3.2(p.78)가 ℚ(√(√2 + √3)) 를 ℚ ⊆ ℚ(√2) ⊆ ℚ(√2, √3) ⊆ ℚ(√(√2 + √3)) 의 사슬로 iterated quadratic extension 이라 보인 것과 같은 종류의 예이고, 첫 단계 ℚ(√2) 가 같다. 예시 '실수에 머무는 이차 탑' 의 √(2 + √2) 는 출처 Example 5.3.2 의 √(√2 + √3) 처럼 제곱근 안에 제곱근이 든 수를 두 단계로 붙이는 같은 발상이다. (4)는 출처 Proposition 5.3.12 의 증명(p.81)이 Example 5.1.11(p.70, 실수인 2 의 세제곱근 ξ 의 최소다항식이 t³ − 2 이고 deg_Q(ξ) = 3)과 Theorem 5.3.10 으로 배적 문제의 불가능성을 보이는 논법과 같다. Proposition 5.3.12 와 Example 5.1.11 은 실수인 세제곱근 하나만 다루고, (4)는 w³ = 2 인 세 복소수 모두에 대해 진술한다. 세 복소근을 함께 다루는 곳은 출처 Warning 4.3.19(p.64, t³ − 2 의 세 근 α₁, α₂, α₃ 이 모두 최소다항식 m = t³ − 2 를 갖는다)와 Examples 6.2.8 (iii)(p.88, 세 근 ξ, ωξ, ω²ξ)이다. (1)의 꼭대기 ℚ(√2, i) 는 출처 Example 5.1.15(p.71)가 {a + b√2 + ci + d√2 i} 로 쓰는 체이고, 출처 Example 8.2.5(p.121)는 (t² + 1)(t² − 2) 의 분해체로서 차수의 곱셈 공식으로 [ℚ(√2, i) : ℚ] = 2 × 2 = 4 를 계산한다. (1)의 차수 계산은 출처 Example 5.1.18(p.72)이 [ℚ(√2, √3) : ℚ] = 4 를 차수의 곱셈 공식으로 구하는 것과 같은 논법이다."
  - ref: judson-abstract-algebra
    loc: "4.2절 Multiplicative Group of Complex Numbers, Example 4.26 (p.53); 21.3절 Geometric Constructions, 'Doubling the cube is impossible' 문단 (p.274); 21.2절, Example 21.29 (p.268); 21.5절 Exercises, 연습문제 2(c), 3(b), 8 (p.276)"
    checked: original
    note: "(2)의 ω₈ = (√2/2)(1 + i) 는 출처 Example 4.26(p.53)이 1 의 원시 8제곱근의 첫째로 'ω = √2/2 + √2/2 i' 를 적은 것과 같다. (4)는 출처 21.3절의 'Doubling the cube is impossible' 문단(p.274)이 ∛2 가 ℚ 위에서 기약인 x³ − 2 의 근이므로 [Q(∛2) : Q] = 3 이고 '3 is not a power of 2' 라고 하는 것과 같은 논법이다. (1)의 꼭대기 ℚ(√2, i) 는 출처 Example 21.29(p.268)가 x⁴ + 2x² − 8 의 분해체로 드는 체이고, 21.5절 연습문제 2(c)(p.276)는 ℚ(√2, i) 의 ℚ 위의 기저와 차수를, 연습문제 3(b)(p.276)는 x⁴ + 1 의 ℚ 위의 분해체를 구하게 한다. (2)의 ω₈ 의 최소다항식 X⁴ + 1 과 F(ω₈) = F(√2, i) 가 이 연습문제의 답에 해당한다. 확인 질문 '$\\omega_8^3$은 $F$ 위의 이차 탑 안에 있는가?' 의 ω₈³ 은 출처 Example 4.26 이 원시 8제곱근으로 적는 ω³ = −√2/2 + √2/2 i 이다. 21.5절 연습문제 8(p.276)은 부피가 세 배인 정육면체를 작도할 수 있는가를 묻고, (4)와 같은 발상을 3 의 세제곱근에 쓰는 문제이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(차수 진술의 r = 0 경계, 출처 위치·강의 소개 대조)"
updated: 2026-12-16
---

:::statement
이차 탑, 꼭대기, "$F$ 위의 이차 탑 안에 있다"는 [[quadratic-tower|이차 탑]]의 것이고, 차수 $[E : F]$는 [[extension-field|확대체]], 최소다항식과 원소의 차수는 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]], $F(\beta)$와 $F(\alpha_1, \dots, \alpha_n)$은 [[simple-algebraic-extension|단순 대수적 확대]]와 [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 것이다. 체 $\mathbb{C}$, 함수 $\iota$, 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]]의 것이고, $\omega_8 = \exp(2\pi i / 8)$은 [[roots-of-unity|1 의 n제곱근]]의 것이다. 제곱근 $\sqrt{2}$는 [[square-root-exists|제곱근의 존재]]의 것이다. 아래에서 $F = \iota(\mathbb{Q})$이다.

1. ($\sqrt{2}$와 $i$) $F_1 = F(\iota(\sqrt{2}))$, $F_2 = F_1(i)$로 두면 $F_0 = F$, $F_1$, $F_2$와 $\iota(\sqrt{2})$, $i$는 $F$의 길이 $2$인 이차 탑이다. $F_1 \subseteq \iota(\mathbb{R})$이고, $[F_1 : F] = [F_2 : F_1] = 2$, $[F_2 : F] = 4$이다. $F_2 = F(\iota(\sqrt{2}), i)$이다.
2. ($\omega_8$) 다음이 성립한다.
   $$
   \begin{aligned}
   \omega_8 &= \tfrac{\sqrt{2}}{2}(1 + i), \\
   \omega_8^2 &= i, \\
   \omega_8^{-1} &= \tfrac{\sqrt{2}}{2}(1 - i), \\
   \omega_8 + \omega_8^{-1} &= \iota(\sqrt{2})
   \end{aligned}
   $$
   또 $\omega_8^4 = -1$이고 $F(\omega_8) = F_2$이다. 따라서 $\omega_8$은 $F$ 위의 이차 탑 안에 있고, $[F(\omega_8) : F] = 4$이며, $\omega_8$의 $F$ 위의 최소다항식은 $X^4 + 1$이다.
3. (같은 꼭대기의 다른 탑) $F$, $F(i)$, $F(i)(\omega_8)$과 $i$, $\omega_8$은 $F$의 길이 $2$인 이차 탑이고, 그 꼭대기는 $F_2$이다.
4. ($2$의 세제곱근) $w^3 = 2$인 모든 복소수 $w$는 $F$ 위에서 대수적이고 그 최소다항식은 $X^3 - \iota(2)$이며 $[F(w) : F] = 3$이다. $3$은 $0$ 이상인 어떤 정수 $j$에 대해서도 $2^j$가 아니므로, $w$는 $F$ 위의 어떤 이차 탑 안에도 없다.
:::

:::english
Quadratic towers, tops and "lies in a quadratic tower over $F$" are as in "Quadratic Towers"; the degree $[E : F]$ is as in "Extension Field", minimal polynomials and degrees of elements as in "Algebraic Elements and Minimal Polynomials", and $F(\beta)$ and $F(\alpha_1, \dots, \alpha_n)$ as in "Simple Algebraic Extensions" and "Finite Extensions and Algebraic Extensions". The field $\mathbb{C}$, the map $\iota$ and the convention of writing real numbers in complex positions are as in "The Field of Complex Numbers", and $\omega_8 = \exp(2\pi i / 8)$ is as in "Roots of Unity". The square root $\sqrt{2}$ is as in "Existence of Square Roots". Below, $F = \iota(\mathbb{Q})$.

1. ($\sqrt{2}$ and $i$) With $F_1 = F(\iota(\sqrt{2}))$ and $F_2 = F_1(i)$, the sequence $F_0 = F$, $F_1$, $F_2$ with $\iota(\sqrt{2})$, $i$ is a quadratic tower of $F$ of length $2$. Moreover $F_1 \subseteq \iota(\mathbb{R})$, $[F_1 : F] = [F_2 : F_1] = 2$ and $[F_2 : F] = 4$, and $F_2 = F(\iota(\sqrt{2}), i)$.
2. ($\omega_8$) The following hold:
   $$
   \begin{aligned}
   \omega_8 &= \tfrac{\sqrt{2}}{2}(1 + i), \\
   \omega_8^2 &= i, \\
   \omega_8^{-1} &= \tfrac{\sqrt{2}}{2}(1 - i), \\
   \omega_8 + \omega_8^{-1} &= \iota(\sqrt{2}).
   \end{aligned}
   $$
   Moreover $\omega_8^4 = -1$ and $F(\omega_8) = F_2$. Hence $\omega_8$ lies in a quadratic tower over $F$, $[F(\omega_8) : F] = 4$, and the minimal polynomial of $\omega_8$ over $F$ is $X^4 + 1$.
3. (Another tower with the same top) The sequence $F$, $F(i)$, $F(i)(\omega_8)$ with $i$, $\omega_8$ is a quadratic tower of $F$ of length $2$, and its top is $F_2$.
4. (Cube roots of $2$) Every complex number $w$ with $w^3 = 2$ is algebraic over $F$ with minimal polynomial $X^3 - \iota(2)$, and $[F(w) : F] = 3$. Since $3$ is not $2^j$ for any integer $j \ge 0$, $w$ lies in no quadratic tower over $F$.
:::

## 직관

(1)의 탑은 실수 직선 위에서 $\sqrt{2}$를 먼저 붙이고, 그다음 실수가 아닌 $i$를 붙입니다. 첫 체가 실수인 복소수만으로 되어 있으므로 $i$는 새 원소이고, 두 단계가 모두 차수 $2$입니다. 그 꼭대기에는 $1$의 원시 $8$제곱근 $\omega_8 = (\sqrt{2}/2)(1 + i)$도 들어 있습니다((2)). 거꾸로 $\omega_8$ 하나만 붙여도 $\omega_8^2 = i$와 $\omega_8 + \omega_8^{-1} = \sqrt{2}$가 나오므로, $\omega_8$을 붙인 체가 곧 이 꼭대기입니다. 그래서 같은 체에 이르는 이차 탑이 여럿 있을 수 있습니다((3)). 근호를 $i$, $\omega_8$로 잡으면 "$-1$의 제곱근을 붙이고, 다시 $i$의 제곱근을 붙인다"가 됩니다.

(4)는 이차 탑으로 닿을 수 없는 수의 예입니다. $2$의 세제곱근의 차수는 $3$이고, [[degree-in-a-quadratic-tower|이차 탑의 차수]]에 의해 이차 탑 안의 수의 차수는 $2$의 거듭제곱이어야 하기 때문입니다. 실수인 세제곱근뿐 아니라 실수가 아닌 두 세제곱근도 마찬가지입니다.

## 증명

:::idea
(1)은 $\iota(\mathbb{R})$가 $F_1$을 품는 부분체라는 것으로 $i \notin F_1$을 보이고 이차 탑의 차수의 (2)를 쓴다. (2)는 계산과 "붙인 체는 가장 작은 부분체"이다. (4)는 아이젠슈타인 판정법과 이차 탑의 차수의 (5)이다.
:::

:::hint
(2)의 최소다항식은, 차수가 $4$인 모닉 다항식 $m$이 차수가 $4$인 모닉 다항식 $X^4 + 1$을 나누면 몫이 차수 $0$이고 최고차계수가 $1$이므로 $m = X^4 + 1$이라는 데서 나옵니다.
:::

:::proof
아래에서 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)에 의해 $F = \iota(\mathbb{Q})$와 $\iota(\mathbb{R})$는 $\mathbb{C}$의 부분체이고, $F$는 $\mathbb{C}$의 모든 부분체에 포함되며 $F \subseteq \iota(\mathbb{R})$이다.

**1.** $\iota(\sqrt{2})^2 = \iota(2) \in F$이고 $i^2 = -1 \in F \subseteq F_1$이므로, 이 열은 [[quadratic-tower|이차 탑]]의 정의를 만족한다. 이차 탑의 (1)에 의해 $F_2 = F(\iota(\sqrt{2}), i)$이다.

[[square-root-exists|제곱근의 존재]]의 (3)에 의해 $\sqrt{2}$는 무리수이므로, $\iota$가 단사라는 것([[complex-field|복소수체]]의 (2))에서 $\iota(\sqrt{2}) \notin \iota(\mathbb{Q}) = F$이다. $\iota(\mathbb{R})$는 $F$와 $\iota(\sqrt{2})$를 포함하는 $\mathbb{C}$의 부분체이므로 [[simple-algebraic-extension|단순 대수적 확대]]의 (1)에 의해 $F_1 \subseteq \iota(\mathbb{R})$이다. $\operatorname{Im} i = 1 \ne 0$이므로 복소수체의 (2)의 (iii)에 의해 $i \notin \iota(\mathbb{R})$이고, 따라서 $i \notin F_1$이다. 이차 탑의 (2)에 의해 두 단계의 차수는 모두 $2$이고, [[degree-in-a-quadratic-tower|이차 탑의 차수]]의 (2)에 의해 $[F_2 : F] = 2^2 = 4$이다.

**2.** [[roots-of-unity|1 의 n제곱근]]의 정의에 의해 $\omega_8 = \exp(i\,\iota(2\pi/8))$이고 $2\pi/8 = \pi/4$이므로, [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (1)에 의해 $\omega_8 = (\sqrt{2}/2)(1 + i)$이다. 실수 $\sqrt{2}/2$를 $c$로 쓰면 $c^2 = 2/4 = 1/2$이고
$$
\begin{aligned}
\omega_8^2 &= c^2 (1 + i)^2 \\
&= \tfrac{1}{2}(1 + 2i + i^2) = i, \\
\omega_8 \cdot c(1 - i) &= c^2 (1 - i^2) \\
&= \tfrac{1}{2} \cdot 2 = 1
\end{aligned}
$$
이므로 $\omega_8^{-1} = c(1 - i)$이다. 따라서 $\omega_8 + \omega_8^{-1} = 2c = \iota(\sqrt{2})$이고, $\omega_8^4 = (\omega_8^2)^2 = i^2 = -1$이다.

$F_2$는 $\iota(\sqrt{2})$, $i$, $\iota(1/2)$를 원소로 갖는 부분체이므로 $\omega_8 = \iota(1/2)\,\iota(\sqrt{2})(1 + i) \in F_2$이고, 단순 대수적 확대의 (1)에 의해 $F(\omega_8) \subseteq F_2$이다. 거꾸로 $i = \omega_8^2$과 $\iota(\sqrt{2}) = \omega_8 + \omega_8^{-1}$은 부분체 $F(\omega_8)$의 원소이므로, [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (1)의 (ii)에 의해 $F_2 = F(\iota(\sqrt{2}), i) \subseteq F(\omega_8)$이다. 따라서 $F(\omega_8) = F_2$이다. 꼭대기 $F_2$가 $\omega_8$을 원소로 가지므로 $\omega_8$은 $F$ 위의 이차 탑 안에 있고, (1)에 의해 $[F(\omega_8) : F] = 4$이다.

$\omega_8$은 $F_2$의 원소이므로 이차 탑의 (1)과 유한 확대와 대수적 확대의 (3)에 의해 $F$ 위에서 대수적이다. 그 최소다항식 $m$의 차수는 단순 대수적 확대의 (3)의 (iii)에 의해 $[F(\omega_8) : F] = 4$이다. $\omega_8^4 + 1 = 0$이므로 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (4)에 의해 $F[X]$에서 $m \mid X^4 + 1$, 곧 $X^4 + 1 = mq$인 $q \in F[X]$가 있다. [[degree-of-a-polynomial|다항식의 차수]]에 의해 $\deg q = 4 - 4 = 0$이므로 $q$는 상수이고, 양변의 최고차계수를 비교하면 $1 = 1 \cdot q$이므로 $q = 1$이다. 따라서 $m = X^4 + 1$이다.

**3.** $i^2 = -1 \in F$이고 $\omega_8^2 = i \in F(i)$이므로 이 열은 이차 탑이다. 그 꼭대기는 $F(i)(\omega_8) = F(i, \omega_8)$이다. 이것은 $F$, $i$, $\omega_8$을 포함하므로 $F(\omega_8) \subseteq F(i, \omega_8)$이고, $F(\omega_8)$은 $F$와 $i = \omega_8^2$, $\omega_8$을 포함하므로 유한 확대와 대수적 확대의 (1)의 (ii)에 의해 $F(i, \omega_8) \subseteq F(\omega_8)$이다. 따라서 꼭대기는 $F(\omega_8) = F_2$이다.

**4.** $2$는 [[prime-number|소수]]이므로 [[eisenstein-criterion|아이젠슈타인 판정법]]의 (3)에 의해 $g = X^3 - 2$는 $\mathbb{Q}$ 위에서 기약이다. ℂ 안의 분해체의 (2)의 (ii)에 의해 계수를 $\iota$로 옮긴 $g^{\iota} = X^3 - \iota(2)$는 $F$ 위의 모닉 기약 다항식이다. $w^3 = 2$이면 $w$는 $g^{\iota}$의 근이므로 대수적 원소와 최소다항식의 (5)에 의해 $w$는 $F$ 위에서 대수적이고 $g^{\iota}$가 그 최소다항식이며, 단순 대수적 확대의 (3)의 (iii)에 의해 $[F(w) : F] = 3$이다.

$j \ge 0$인 정수에서 $2^0 = 1$, $2^1 = 2$이고, $j \ge 2$이면 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (2)에 의해 $2^j \ge 2^2 = 4$이다. 따라서 $2^j = 3$인 $j$는 없고, 이차 탑의 차수의 (5)에 의해 $w$는 $F$ 위의 어떤 이차 탑 안에도 없다.
:::

## 예시와 반례

:::example[실수에 머무는 이차 탑]
근호 $\beta_1 = \iota(\sqrt{2})$, $\beta_2 = \iota(\sqrt{2 + \sqrt{2}})$로 만든 열 $F$, $F_1 = F(\beta_1)$, $F_1(\beta_2)$는 $F$의 길이 $2$인 이차 탑입니다. $\beta_2^2 = \iota(2 + \sqrt{2}) = \iota(2) + \beta_1 \in F_1$이기 때문입니다. (1)의 증명과 같이 $\iota(\mathbb{R})$는 $F$, $\beta_1$, $\beta_2$를 포함하는 부분체이므로 이 탑의 체는 모두 $\iota(\mathbb{R})$ 안에 있고, 이 탑의 꼭대기에는 $i$가 들지 않습니다. 그래서 이 꼭대기와 (1)의 꼭대기 $F_2$는 서로 다른 체입니다.
:::

:::counterexample[이차 탑 안에 없는 대수적인 수]
(4)의 $w$는 $F$ 위에서 대수적이지만 $F$ 위의 어떤 이차 탑 안에도 없습니다. 대수적이라는 것만으로는 이차 탑 안에 있지 않습니다.
:::

## 확인 질문

:::check[$\omega_8^3$은 $F$ 위의 이차 탑 안에 있는가?]
있습니다. $\omega_8 \in F_2$이고 $F_2$는 부분체이므로 $\omega_8^3 \in F_2$이며, $F_2$는 (1)의 이차 탑의 꼭대기입니다.
:::

:::check[(3)의 탑에서 둘째 단계의 차수는 얼마인가?]
$2$입니다. $F(i)$는 [[degree-two-extension|차수가 2인 확대]]의 (2)의 (ii)에 의해 $F$ 위의 차수가 $2$이고($i^2 = -1 \in F$이고, $F \subseteq \iota(\mathbb{R})$이며 $i \notin \iota(\mathbb{R})$이므로 $i \notin F$), 꼭대기 $F_2$의 차수는 $4$이므로 [[tower-law|차수의 곱셈 공식]]의 (3)의 (i)에 의해 $[F_2 : F(i)] = 4/2 = 2$입니다.
:::
