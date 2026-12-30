---
title: 유리함수의 적분의 예
title_en: Examples of Integrating Rational Functions
aliases: [유리함수 적분의 예, examples of rational integration]
kind: proposition
field: field-theory
msc: ["12H05", "26A36"]
level: undergrad
summary: 유수가 유리수라서 유리수 계수로 적분되는 유리함수, 무리수나 허수의 유수 때문에 상수체를 늘려야 하는 유리함수의 예를 든다. 실수체에서 로그로 쓸 수 없는 유리함수가 복소수체에서는 로그 둘의 차가 되고 실함수로는 아크탄젠트가 된다.
requires: [field, extension-field, splitting-field, eisenstein-criterion, irreducible-polynomial, derivation-of-a-ring, differential-constants, derivations-on-a-rational-function-field, partial-fractions-over-a-field, order-at-an-irreducible-polynomial, hermite-reduction, rational-functions-with-elementary-form, rothstein-trager-theorem, integrals-of-real-rational-functions, antiderivative-and-integral-of-power, natural-logarithm, laws-of-logarithm, complex-field]
proof: full
sources:
  - ref: chen-kauers-koutschan-creative-telescoping
    loc: "1.2절 Rational Integration: Ostrogradsky–Hermite reduction, Examples 3–4 와 Example 6, pp. 11–13"
    checked: original
    note: "출처는 에르미트 환원과 로트슈타인–트레거 종결식의 계산을 다른 유리함수로 보인다. Example 4 와 Example 6 의 1 의 1/(x³ + x) 는 분모의 근 가운데 허수가 있어도 유수가 유리수인 경우로 (1)과 같은 발상이고, Example 6 의 2 의 1/(x² − 2) 는 유수가 무리수인 경우로 (2)와 같은 발상이다. 이 항목은 유수가 작은 체에 속하지 않으면 그 체의 계수로는 쓸 수 없다는 것까지 증명한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 표수와 p∤p' 의 가정이 빠졌던 직관을 고치고 유일성 증명의 끝 경우를 보충했다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$가 표수가 $0$인 [[field|체]]이면, $F$의 원소를 [[differential-constants|상수]]로 두고 $z' = 1$로 정한 $F$ 위의 $z$의 [[derivations-on-a-rational-function-field|유리함수체]] $F(z)$를 생각한다. $f \in F(z)$가 **$F$의 계수로 로그 꼴을 갖는다**는 것은 이 항목에서만 쓰는 말로, $f = v' + \sum_{i=1}^{r} c_i\dfrac{u_i'}{u_i}$인 정수 $r \ge 0$과 $c_1, \dots, c_r \in F$와 $v, u_1, \dots, u_r \in F(z)$(모든 $u_i \ne 0$)가 있다는 뜻이다. 다음이 성립한다.

1. (유리수의 유수) $\mathbb{Q}(z)$에서
   $$
   \begin{aligned}
   \frac{z^3 + 4z}{z^4 - z^2 - 2} &= \frac{(z^2 - 2)'}{z^2 - 2} \\
   &\quad - \frac{1}{2} \cdot \frac{(z^2 + 1)'}{z^2 + 1}
   \end{aligned}
   $$
   이다. 왼쪽의 분모는 $\mathbb{Q}$ 안에 근을 갖지 않는다.
2. (무리수의 유수) $\dfrac{1}{z^2 - 3}$은 $\mathbb{Q}$의 계수로 로그 꼴을 갖지 않는다. $\mathbb{R}(z)$에서는
   $$
   \begin{aligned}
   \frac{1}{z^2 - 3} &= \frac{\sqrt{3}}{6} \cdot \frac{(z - \sqrt{3})'}{z - \sqrt{3}} \\
   &\quad - \frac{\sqrt{3}}{6} \cdot \frac{(z + \sqrt{3})'}{z + \sqrt{3}}
   \end{aligned}
   $$
   이다.
3. (허수의 유수) $\dfrac{1}{z^2 + 1}$은 $\mathbb{R}$의 계수로 로그 꼴을 갖지 않는다. $\mathbb{C}(z)$에서는
   $$
   \begin{aligned}
   \frac{1}{z^2 + 1} &= \frac{1}{2i} \cdot \frac{(z - i)'}{z - i} \\
   &\quad - \frac{1}{2i} \cdot \frac{(z + i)'}{z + i}
   \end{aligned}
   $$
   이다. 실함수로는 $\arctan$가 $\dfrac{1}{x^2 + 1}$로 정한 함수 $\mathbb{R} \to \mathbb{R}$의 [[antiderivative-and-integral-of-power|원시함수]]이다.
4. (삼차의 유수) $F$가 $\mathbb{Q}$를 부분체로 갖는 체라 하자. $\dfrac{1}{z^3 - 2} \in F(z)$가 $F$의 계수로 로그 꼴을 갖는 것은 정확히 $X^3 - 2$가 $F$에서 [[splitting-field|분해될]] 때이다. $\mathbb{Q}$와 $\mathbb{R}$는 그런 체가 아니다.
5. (실함수의 계산) 모든 실수 $x$에서 $x^4 + 4 = \bigl((x + 1)^2 + 1\bigr)\bigl((x - 1)^2 + 1\bigr)$이고,
   $$
   \begin{aligned}
   G(x) &= \frac{1}{16}\ln(x^2 + 2x + 2) \\
   &\quad - \frac{1}{16}\ln(x^2 - 2x + 2) \\
   &\quad + \frac{1}{8}\arctan(x + 1) \\
   &\quad + \frac{1}{8}\arctan(x - 1)
   \end{aligned}
   $$
   로 정한 $G : \mathbb{R} \to \mathbb{R}$는 $\dfrac{1}{x^4 + 4}$로 정한 함수의 원시함수이다.
:::

:::english
For a field $F$ of characteristic $0$, consider the field $F(z)$ of rational functions in $z$ over $F$ in which the elements of $F$ are constants and $z' = 1$. In this item only, we say that $f \in F(z)$ **has a logarithmic form with coefficients in $F$** if there are an integer $r \ge 0$, elements $c_1, \dots, c_r \in F$ and $v, u_1, \dots, u_r \in F(z)$, with every $u_i \ne 0$, such that $f = v' + \sum_{i=1}^{r} c_i\dfrac{u_i'}{u_i}$. The following hold.

1. (Rational residues) In $\mathbb{Q}(z)$
   $$
   \begin{aligned}
   \frac{z^3 + 4z}{z^4 - z^2 - 2} &= \frac{(z^2 - 2)'}{z^2 - 2} \\
   &\quad - \frac{1}{2} \cdot \frac{(z^2 + 1)'}{z^2 + 1}.
   \end{aligned}
   $$
   The denominator on the left has no root in $\mathbb{Q}$.
2. (Irrational residues) $\dfrac{1}{z^2 - 3}$ has no logarithmic form with coefficients in $\mathbb{Q}$. In $\mathbb{R}(z)$
   $$
   \begin{aligned}
   \frac{1}{z^2 - 3} &= \frac{\sqrt{3}}{6} \cdot \frac{(z - \sqrt{3})'}{z - \sqrt{3}} \\
   &\quad - \frac{\sqrt{3}}{6} \cdot \frac{(z + \sqrt{3})'}{z + \sqrt{3}}.
   \end{aligned}
   $$
3. (Imaginary residues) $\dfrac{1}{z^2 + 1}$ has no logarithmic form with coefficients in $\mathbb{R}$. In $\mathbb{C}(z)$
   $$
   \begin{aligned}
   \frac{1}{z^2 + 1} &= \frac{1}{2i} \cdot \frac{(z - i)'}{z - i} \\
   &\quad - \frac{1}{2i} \cdot \frac{(z + i)'}{z + i}.
   \end{aligned}
   $$
   As a real function, $\arctan$ is an antiderivative of the function $\mathbb{R} \to \mathbb{R}$ given by $\dfrac{1}{x^2 + 1}$.
4. (Residues of degree three) Let $F$ be a field having $\mathbb{Q}$ as a subfield. Then $\dfrac{1}{z^3 - 2} \in F(z)$ has a logarithmic form with coefficients in $F$ exactly when $X^3 - 2$ splits in $F$. Neither $\mathbb{Q}$ nor $\mathbb{R}$ is such a field.
5. (A computation with real functions) For every real number $x$ we have $x^4 + 4 = \bigl((x + 1)^2 + 1\bigr)\bigl((x - 1)^2 + 1\bigr)$, and the function $G : \mathbb{R} \to \mathbb{R}$ given by
   $$
   \begin{aligned}
   G(x) &= \frac{1}{16}\ln(x^2 + 2x + 2) \\
   &\quad - \frac{1}{16}\ln(x^2 - 2x + 2) \\
   &\quad + \frac{1}{8}\arctan(x + 1) \\
   &\quad + \frac{1}{8}\arctan(x - 1)
   \end{aligned}
   $$
   is an antiderivative of the function given by $\dfrac{1}{x^4 + 4}$.
:::

## 직관

(1)–(4)는 모두 "어떤 수를 상수로 허락해야 하는가"에 대한 예입니다. 분모의 근이 아니라 유수를 보면 됩니다. (1)은 분모의 근이 $\sqrt{2}$와 $i$인데도 유수가 유리수이고, (2)와 (3)은 유수가 $\sqrt{3}$과 $i$를 요구합니다. (4)에서는 유수를 얻으려면 $2$의 세제곱근을 모두 붙여야 합니다.

(3)은 로그와 아크탄젠트의 관계를 보여 줍니다. 복소수의 상수를 허락하면 $\frac{1}{x^2 + 1}$의 적분은 로그 둘의 차이고, 실수만 쓰면 아크탄젠트입니다. 미분체에서는 두 표현이 같은 원소의 다른 이름인 셈이라, 상수체에 $i$가 있으면 아크탄젠트를 따로 두지 않아도 됩니다.

## 증명

:::idea
분모에 제곱 인수가 없으므로 유수를 $\frac{A(\alpha)}{D'(\alpha)}$로 계산하고, 로트슈타인–트레거 정리의 (4)를 쓴다. 등식은 통분해 확인한다.
:::

:::hint
(4)에서 $\alpha^3 = 2$이면 $\dfrac{1}{3\alpha^2} = \dfrac{\alpha}{6}$입니다.
:::

:::proof
$F$의 표수가 $0$이고 $f = \frac{A}{D} \in F(z)$에서 $D$가 모닉이고 제곱 인수가 없으며 $A$와 서로소이고 $\deg A < \deg D$이면, $f = 0' + \frac{A}{D}$가 $f$의 [[hermite-reduction|에르미트 환원]]이다. $R$이 [[rothstein-trager-theorem|로트슈타인–트레거 정리]]의 종결식이면 그 정리의 (4)에 의해 $f$가 $F$의 계수로 로그 꼴을 갖는 것은 정확히 $R$이 $F$에서 분해될 때이다. $E$가 $F$를 부분체로 갖고 $D$가 분해되는 체이면, 그 정리의 (1)에 의해 $R$은 $E$에서 분해되고 $E$ 안의 $R$의 근 전체는 $D$의 근에서의 $f$의 유수들이다. $R$의 근이 모두 $F$에 속하면 $E$에서의 일차식 분해가 $F$에서의 일차식 분해이기도 하고, 거꾸로 $R$이 $F$에서 분해되면 [[splitting-field|분해체]]의 (5)에 의해 $E$ 안의 근은 모두 $F$에 속한다. 따라서 $f$가 $F$의 계수로 로그 꼴을 갖는 것은 정확히 그 유수들이 모두 $F$에 속할 때이다. 이것을 (판정)이라 부른다.

**1.** $(z^2 - 2)(z^2 + 1) = z^4 - z^2 - 2$이고, 오른쪽을 통분한 분자는
$$
2z(z^2 + 1) - z(z^2 - 2) = z^3 + 4z
$$
이다. 유리수 $q$에서 $0 < q^2 + 1$이고, $X^2 - 2$는 [[eisenstein-criterion|아이젠슈타인 판정법]]의 (3)에 의해 $\mathbb{Q}$ 위에서 기약이므로 [[irreducible-polynomial|기약 다항식]]의 (4)에 의해 $\mathbb{Q}$ 안에 근을 갖지 않는다.

**2.** $D = z^2 - 3$은 $\mathbb{Q}$ 위에서 기약이므로 제곱 인수가 없다. $\mathbb{R}$에서 근은 $\sqrt{3}$, $-\sqrt{3}$이고 $D' = 2z$이므로 유수는 $\frac{1}{2\sqrt{3}} = \frac{\sqrt{3}}{6}$과 $-\frac{\sqrt{3}}{6}$이다. $X^2 - 3$이 $\mathbb{Q}$ 안에 근을 갖지 않으므로 $\sqrt{3} \notin \mathbb{Q}$이고 유수도 $\mathbb{Q}$에 속하지 않는다. (판정)에 의해 첫 주장이 성립한다. 등식은 [[rational-functions-with-elementary-form|유리함수의 유수와 로그 미분의 합]]의 (2)이다.

**3.** $\mathbb{R}$를 $\mathbb{C}$의 부분체로 본다([[complex-field|복소수체]]). $z^2 + 1$은 근이 없는 이차식이므로 $\mathbb{R}$ 위에서 기약이고 제곱 인수가 없다. $\mathbb{C}$에서 근은 $i$, $-i$이고 유수는 $\frac{1}{2i}$, $-\frac{1}{2i}$이다. $\frac{1}{2i} = -\frac{i}{2}$는 실수가 아니므로 (판정)에 의해 첫 주장이 성립한다. 등식은 유리함수의 유수와 로그 미분의 합의 (2)이다. 마지막 주장은 [[integrals-of-real-rational-functions|아크탄젠트와 실계수 유리함수의 원시함수]]의 (1)의 (iii)이다.

**4.** $D = z^3 - 2$와 $D' = 3z^2$에서 $z \cdot \frac{1}{3}D' - D = 2$이므로 $D$와 $D'$은 서로소이고, [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수와 로그 미분]]의 (5)의 (iii)에 의해 $D$는 제곱 인수가 없다. 유리함수의 유수와 로그 미분의 합의 (2)에 의해, $F$를 부분체로 갖고 $X^3 - 2 = (X - \alpha_1)(X - \alpha_2)(X - \alpha_3)$으로 분해되는 체 $E$가 있다. $\alpha_j^3 = 2$이므로 $\alpha_j$에서의 유수는 $\frac{1}{3\alpha_j^2} = \frac{\alpha_j}{3\alpha_j^3} = \frac{\alpha_j}{6}$이다. 이것이 모두 $F$에 속하는 것은 정확히 모든 $\alpha_j \in F$일 때, 곧 $X^3 - 2$가 $F$에서 분해될 때이다.

$X^3 - 2$가 $\mathbb{R}$에서 분해되면 위의 (5)의 (iii)에 의해 서로 다른 세 실수 $\alpha_j$가 있고 $\alpha_j^3 = 2$이다. 그런데 $x < y$인 실수에서 $x^3 < y^3$이므로 이런 실수는 많아야 하나이다. 따라서 $\mathbb{R}$에서 분해되지 않고, $\mathbb{R}$의 부분체 $\mathbb{Q}$에서도 분해되지 않는다.

**5.** $(x^2 + 2 + 2x)(x^2 + 2 - 2x) = (x^2 + 2)^2 - 4x^2 = x^4 + 4$이고 $x^2 \pm 2x + 2 = (x \pm 1)^2 + 1$이다. 또
$$
\begin{aligned}
&(x + 2)(x^2 - 2x + 2) \\
&\quad - (x - 2)(x^2 + 2x + 2) \\
&= (x^3 - 2x + 4) - (x^3 - 2x - 4) \\
&= 8
\end{aligned}
$$
이므로
$$
\begin{aligned}
\frac{1}{x^4 + 4} &= \frac{1}{8} \cdot \frac{(x + 1) + 1}{(x + 1)^2 + 1} \\
&\quad - \frac{1}{8} \cdot \frac{(x - 1) - 1}{(x - 1)^2 + 1}
\end{aligned}
$$
이다. 아크탄젠트와 실계수 유리함수의 원시함수의 (2)의 (ii)와 (iii)을 $b = 1$, $a = -1$과 $a = 1$에 쓰면 $G$가 원시함수이다.
:::

## 예시와 반례

:::example[에르미트 환원과 로그를 함께 쓰는 계산]
$f = \dfrac{z^2 + 2}{(z^2 + 1)^2} \in \mathbb{Q}(z)$라 합시다. $f = \dfrac{1}{z^2 + 1} + \dfrac{1}{(z^2 + 1)^2}$이고 둘째 항은 $\Bigl(\dfrac{z}{2(z^2 + 1)}\Bigr)' + \dfrac{1}{2} \cdot \dfrac{1}{z^2 + 1}$이므로
$$
f = \Bigl(\frac{z}{2(z^2 + 1)}\Bigr)' + \frac{3}{2} \cdot \frac{1}{z^2 + 1}
$$
입니다. 남은 항의 유수는 $\dfrac{3}{4i}$과 $-\dfrac{3}{4i}$이므로 $f$는 실수의 계수로 로그 꼴을 갖지 않습니다. 실함수로는 $\dfrac{x}{2(x^2 + 1)} + \dfrac{3}{2}\arctan x$가 원시함수입니다.
:::

:::example[로그를 하나로 묶기]
(5)의 두 로그는 [[laws-of-logarithm|로그의 성질]]에 의해 $\dfrac{1}{16}\ln\Bigl(\dfrac{x^2 + 2x + 2}{x^2 - 2x + 2}\Bigr)$로 묶입니다. 분자와 분모는 모든 실수에서 양수입니다.
:::

:::counterexample[분모의 근이 상수체에 없어도 로그 꼴이 있을 수 있다]
"분모가 상수체에서 분해되지 않으면 로그 꼴이 없다"는 거짓입니다. (1)의 분모는 $\mathbb{Q}$에서 분해되지 않지만 로그 꼴이 있습니다. 판정하는 것은 분모의 근이 아니라 유수입니다.
:::

## 확인 질문

:::check[유리함수 z/(z² + 1) 은 ℝ 의 계수로 로그 꼴을 갖습니까?]
갖습니다. $\dfrac{z}{z^2 + 1} = \dfrac{1}{2} \cdot \dfrac{(z^2 + 1)'}{z^2 + 1}$입니다. $i$와 $-i$에서의 유수가 둘 다 $\dfrac{1}{2}$이므로 실수입니다.
:::

:::check[(2)에서 상수체를 늘리지 않고 u 와 v 만 더 넓게 고르면 ℚ 의 계수로 쓸 수 있습니까?]
없습니다. $E = \mathbb{R}$로 두고 $u_i, v \in \mathbb{R}(z)$를 허락해도, $c_i$가 모두 $\mathbb{Q}$에 속하면 유수가 모두 $\mathbb{Q}$에 속해야 합니다. $\dfrac{\sqrt{3}}{6}$은 유리수가 아닙니다.
:::
