---
title: 에르미트 환원
title_en: Hermite Reduction
aliases: [오스트로그라드스키–에르미트 환원, Hermite reduction, Ostrogradsky–Hermite reduction, additive decomposition]
kind: theorem
field: field-theory
msc: ["12H05", "68W30"]
level: undergrad
summary: 표수가 0 인 체 위의 유리함수는 어떤 유리함수의 미분과, 분모에 제곱 인수가 없고 분자의 차수가 분모보다 작은 유리함수의 합으로 쓰인다. 뒤의 유리함수는 하나로 정해지고, 그것이 0 일 때만 처음의 유리함수가 유리함수의 미분이다.
requires: [field, characteristic-of-a-ring, derivation-of-a-ring, differential-constants, differential-field-examples, derivations-on-a-rational-function-field, partial-fractions-over-a-field, order-at-an-irreducible-polynomial, squarefree-polynomial-test, coprime-polynomials-and-bezout, irreducible-polynomial-and-maximal-ideal, division-algorithm-for-polynomials, degree-of-a-polynomial]
proof: full
sources:
  - ref: chen-kauers-koutschan-creative-telescoping
    loc: "1.2절 Rational Integration: Ostrogradsky–Hermite reduction, Lemma 1 과 그 뒤의 환원 단계, pp. 10–11"
    checked: original
    note: "출처는 분모의 제곱 인수가 없는 분해에 맞추어 지수를 하나씩 줄이고, Lemma 1 에서 남은 유리함수가 유리함수의 미분이면 0 이라는 것을 분모의 근에서 증명한다. 이 항목은 기약 다항식마다 지수를 줄이고, 근 대신 기약 다항식에서의 차수로 같은 것을 증명한다. (2)의 유일성과 (4)의 분모는 같은 차수 계산에서 얻는다."
  - ref: barket-england-gerhard-elementary-integrable
    loc: "3.1절 The Rational Part, Theorem 2 (Hermite Reduction), p. 8"
    checked: original
    note: "출처는 분모의 거듭제곱을 하나 낮추는 식을 더 일반적인 변수에 대하여 적는다. 이 항목의 증명에 나오는 식은 변수의 미분이 1 인 경우의 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 표수와 p∤p' 의 가정이 빠졌던 직관을 고치고 유일성 증명의 끝 경우를 보충했다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$k$가 [[characteristic-of-a-ring|표수]]가 $0$인 [[field|체]]이고 $k(z)$가 $k$ 위의 $z$의 [[derivations-on-a-rational-function-field|유리함수체]]라 하자. $k$의 원소를 [[differential-constants|상수]]로 두고 $z' = 1$로 정한 [[derivation-of-a-ring|미분]]으로 $k(z)$를 미분체로 본다. $k[z]$의 원소의 차수, 모닉, 기약, 서로소와 제곱 인수가 없다는 것, $k(z)$의 원소의 분모는 [[partial-fractions-over-a-field|체 위의 부분분수 분해]]의 것이다.

$f \in k(z)$라 하자. 다음이 성립한다.

1. (에르미트 환원) $g \in k(z)$와 $A, D \in k[z]$가 있어 다음이 성립한다.
   $$
   f = g' + \frac{A}{D}
   $$
   이고, $D$는 모닉이고 제곱 인수가 없으며, $A$와 $D$는 서로소이고, $A = 0$이거나 $\deg A < \deg D$이다. $f$를 이렇게 쓰는 것을 $f$의 **에르미트 환원**(Hermite reduction)이라 한다.
2. (유일성) (1)의 $A$와 $D$는 $f$로 하나로 정해지고, $g$는 $k$의 원소를 더하는 것을 빼고 하나로 정해진다.
3. (유리함수의 미분) $f = w'$인 $w \in k(z)$가 있는 것은 정확히 (1)에서 $A = 0$일 때이다. 특히 $k[z]$의 원소는 모두 $k[z]$의 원소의 미분이다.
4. (분모) $f \ne 0$의 분모가 $\prod_{p \in S} p^{e_p}$($S$는 모닉 기약 다항식의 유한집합, $e_p \ge 1$)이면, $g$의 분모는 $\prod_{p \in S} p^{e_p - 1}$이고 $D$는 $\prod_{p \in S} p$를 나눈다. $e_p = 1$인 $p \in S$는 $D$를 나눈다.
5. (상수를 늘려도 같다) $k$가 체 $E$의 부분체이고 $E(z)$가 $E$ 위의 $z$의 유리함수체이며, $k(z)$가 그 부분체 $k(z)$라 하자. $E$의 원소를 상수로 두고 $z' = 1$로 정하면 $E(z)$는 $k(z)$의 미분 확대체이고, (1)의 $g$, $A$, $D$는 $E(z)$의 원소로 본 $f$의 에르미트 환원이기도 하다.
:::

:::english
Let $k$ be a field of characteristic $0$ and $k(z)$ a field of rational functions in $z$ over $k$, regarded as a differential field in which the elements of $k$ are constants and $z' = 1$. Degrees, monic, irreducible, coprime and squarefree elements of $k[z]$, and denominators in $k(z)$, are those of the item on partial fractions over a field.

Let $f \in k(z)$. The following hold.

1. (Hermite reduction) There are $g \in k(z)$ and $A, D \in k[z]$ such that
   $$
   f = g' + \frac{A}{D},
   $$
   $D$ is monic and squarefree, $A$ and $D$ are coprime, and $A = 0$ or $\deg A < \deg D$. Writing $f$ in this way is called the **Hermite reduction** of $f$.
2. (Uniqueness) The $A$ and $D$ in (1) are determined by $f$, and $g$ is determined up to adding an element of $k$.
3. (Derivatives of rational functions) There is $w \in k(z)$ with $f = w'$ exactly when $A = 0$ in (1). In particular every element of $k[z]$ is the derivative of an element of $k[z]$.
4. (Denominators) If $f \ne 0$ has denominator $\prod_{p \in S} p^{e_p}$, where $S$ is a finite set of monic irreducible polynomials and $e_p \ge 1$, then $g$ has denominator $\prod_{p \in S} p^{e_p - 1}$ and $D$ divides $\prod_{p \in S} p$. Every $p \in S$ with $e_p = 1$ divides $D$.
5. (Enlarging the constants) Let $k$ be a subfield of a field $E$, let $E(z)$ be a field of rational functions in $z$ over $E$, and let $k(z)$ be its subfield $k(z)$. If the elements of $E$ are constants and $z' = 1$, then $E(z)$ is a differential extension field of $k(z)$, and $g$, $A$, $D$ in (1) also give the Hermite reduction of $f$ as an element of $E(z)$.
:::

## 직관

$\frac{1}{x^2}$은 적분하면 $-\frac{1}{x}$이고 유리함수입니다. $\frac{1}{x}$은 적분하면 로그가 나옵니다. 분모에 제곱 이상이 있는 부분은 유리함수로 적분해 덜어 낼 수 있고, 한 번씩만 있는 부분이 로그로 남습니다. 에르미트 환원은 이 덜어 내는 일을 끝까지 한 것입니다.

덜어 내는 방법은 부분적분입니다. 분모가 $p^m$이면 분자를 $up' + vp$로 나누어 씁니다. $\frac{up'}{p^m}$은 $\frac{1}{p^{m-1}}$을 미분한 것에 $u$를 곱한 꼴이므로 부분적분하면 분모의 지수가 하나 줄고, $\frac{vp}{p^m}$은 처음부터 지수가 하나 작습니다. 필요한 것은 다항식의 나눗셈과 베주 항등식뿐입니다. **분모의 근을 구하지 않아도 된다**는 것이 이 방법의 장점입니다.

남은 $\frac{A}{D}$는 더 줄지 않습니다. 유리함수를 미분하면 분모에 제곱 이상이 나오거나 분모가 없기 때문입니다.

## 증명

:::idea
부분분수로 나눈 뒤 $up' + vp = a$를 써서 분모의 지수를 하나씩 줄인다. 유일성과 (3)은 미분이 극의 차수를 정확히 하나 낮춘다는 것에서 나온다.
:::

:::hint
$\Bigl(\dfrac{u}{p^{m-1}}\Bigr)'$을 계산해 $\dfrac{up'}{p^m}$이 나오는지 보세요.
:::

:::hint
두 환원의 차는 $w' = \dfrac{N}{D_1D_2}$ 꼴입니다. $w$에 극이 있으면 $w'$의 극에서 차수는 $-2$ 이하입니다.
:::

:::proof
$k$의 원소가 상수이고 $z' = 1$이며 표수가 $0$이므로 [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수와 로그 미분]]의 (5)의 (ii)에 의해 모든 모닉 기약 $p \in k[z]$에서 $p \nmid p'$이다. 따라서 그 항목의 (3)의 (ii)에 의해 다음이 성립한다. $w \in k(z)$가 $p$에서 극이 있으면 $w'$도 극이 있고 $\operatorname{ord}_p(w') = \operatorname{ord}_p(w) - 1 \le -2$이다. $w$가 $p$에서 극이 없으면 (3)의 (i)에 의해 $w'$도 극이 없다. 이것을 (극)이라 부른다.

**1.** 부분분수 분해의 (2)에 의해 $f$는 다항식 하나와 $\frac{a}{p^m}$($p$는 모닉 기약, $m \ge 1$, $a \in k[z]$) 꼴의 유한 개의 합이다. $n \ge 0$이고 $c \in k$이면 $cz^n = \bigl(\frac{c}{n + 1}z^{n+1}\bigr)'$이므로 다항식은 다항식의 미분이다.

$m \ge 2$라 하자. $p \nmid p'$이므로 [[irreducible-polynomial-and-maximal-ideal|기약 다항식과 극대 아이디얼]]의 (6)에 의해 $bp' + cp = 1$인 $b, c \in k[z]$가 있고, $a$를 곱하면 $up' + vp = a$인 $u, v \in k[z]$를 얻는다. 몫의 법칙에 의해
$$
\begin{aligned}
&\Bigl(\frac{-u}{(m - 1)p^{m-1}}\Bigr)' \\
&\quad = \frac{-u'}{(m - 1)p^{m-1}} + \frac{up'}{p^m}
\end{aligned}
$$
이므로
$$
\begin{aligned}
\frac{a}{p^m} &= \Bigl(\frac{-u}{(m - 1)p^{m-1}}\Bigr)' \\
&\quad + \frac{v + \frac{1}{m-1}u'}{p^{m-1}}
\end{aligned}
$$
이다. $m$에 대한 귀납법으로 $\frac{a}{p^m}$은 $k(z)$의 원소의 미분과 $\frac{b_1}{p}$($b_1 \in k[z]$)의 합이다. $b_1$을 $p$로 나누면([[division-algorithm-for-polynomials|나눗셈 정리]]) $\frac{b_1}{p}$은 다항식과 $\frac{a_1}{p}$의 합이고 $a_1 = 0$이거나 $\deg a_1 < \deg p$이다.

모두 더하면, $f = g' + \sum_{p \in S} \frac{a_p}{p}$이고 $S$는 유한집합이며 모든 $a_p$가 $0$이거나 차수가 $\deg p$보다 작은 $g \in k(z)$가 있다. 이 합을 $\frac{A}{D}$라 하고 $D$를 분모, $A$를 분자로 잡자. $D_0 = \prod_{p \in S} p$로 두면 합은 $\frac{A_0}{D_0}$ 꼴이고, 부분분수 분해의 (2)의 (i)에 의해 $A_0 = 0$이거나 $\deg A_0 < \deg D_0$이다. 그 항목의 (1)에 의해 $D_0 = Dh$인 $h \in k[z]$가 있고 $A_0 = Ah$이므로 $A = 0$이거나 $\deg A < \deg D$이다. $D$는 $D_0$을 나누므로 [[squarefree-polynomial-test|제곱 인수가 없는 다항식의 판정]]의 (2)의 (ii)와 (iii)에 의해 제곱 인수가 없다.

**2.** $f = g_1' + \frac{A_1}{D_1} = g_2' + \frac{A_2}{D_2}$가 둘 다 (1)의 꼴이라 하고 $w = g_2 - g_1$로 두자. $w' = \frac{A_1}{D_1} - \frac{A_2}{D_2}$이다. $D_1$과 $D_2$가 제곱 인수가 없으므로 모든 모닉 기약 $p$에서 $w'$은 $0$이거나 차수가 $-1$ 이상이다. (극)에 의해 $w$는 어디서도 극이 없고, $w'$도 그렇다. 기약 다항식에서의 차수의 (2)의 (i)에 의해 $w' \in k[z]$이다. 한편 $w'D_1D_2 = A_1D_2 - A_2D_1$이고, 오른쪽은 $0$이거나 차수가 $\deg D_1D_2$보다 작다. $w' \ne 0$이면 왼쪽의 차수가 $\deg D_1D_2$ 이상이므로 모순이다. 따라서 $w' = 0$이고, [[differential-field-examples|미분체의 예]]의 (1)에 의해 $w \in k$이다. 또 $\frac{A_1}{D_1} = \frac{A_2}{D_2}$이고 분모와 분자는 하나로 정해지므로 $A_1 = A_2$, $D_1 = D_2$이다. 거꾸로 $g$에 $k$의 원소를 더해도 $g'$은 그대로이다.

**3.** $A = 0$이면 $f = g'$이다. $f = w'$이면 $f = w' + \frac{0}{1}$이 (1)의 꼴이므로 (2)에 의해 $A = 0$이다. 다항식에 대한 주장은 (1)의 증명의 첫 문단이다.

**4.** $p$가 모닉 기약이라 하자. $f \ne 0$이므로 $n = \operatorname{ord}_p(f)$가 있고, 기약 다항식에서의 차수의 (2)의 (i)에 의해 $p \in S$인 것은 정확히 $n < 0$일 때이며 그때 $e_p = -n$이다. $D$는 제곱 인수가 없으므로 $\frac{A}{D}$는 $0$이거나 차수가 $-1$ 이상이다.

- $n \le -2$이면 $g' = f - \frac{A}{D}$의 차수는 $n$이다. (극)에 의해 $g$는 극이 있고 $\operatorname{ord}_p(g) = n + 1 = -(e_p - 1)$이다.
- $n \ge -1$이면 $g'$은 $0$이거나 차수가 $-1$ 이상이므로 (극)에 의해 $g$는 극이 없고 $g'$도 극이 없다. 따라서 $n = -1$이면 $\frac{A}{D} = f - g'$의 차수는 $-1$이고 $p \mid D$이다. $n \ge 0$이면 $\frac{A}{D}$는 $p$에서 극이 없고 $p \nmid D$이다.

$g$의 분모와 $D$는 각각 극이 있는 $p$에 걸친 $p^{-\operatorname{ord}_p}$의 곱이므로 주장이 모두 성립한다($g = 0$이면 $S$의 모든 $e_p$가 $1$이고 분모는 $1$이다).

**5.** $z$는 $E$ 위에서 대수적으로 독립이므로 $k$ 위에서도 그렇고, $E(z)$의 부분체 $k(z)$는 $k$ 위의 $z$의 유리함수체이다. $k$의 원소와 $z$의 미분이 $k(z)$에 속하고 원래의 것과 같으므로 [[derivations-on-a-rational-function-field|유리함수체의 미분]]의 (4)와 (5)의 (ii)에 의해 $E(z)$는 $k(z)$의 미분 확대체이다. $D$는 $k[z]$에서 제곱 인수가 없으므로 기약 다항식에서의 차수의 (5)의 (iii)에 의해 $u_1D + v_1D' = 1$인 $u_1, v_1 \in k[z]$가 있다. 이 등식은 $E[z]$에서도 성립하므로 같은 항목에 의해 $D$는 $E[z]$에서도 제곱 인수가 없다. $A$와 $D$가 서로소라는 것도 [[coprime-polynomials-and-bezout|베주 항등식]]에 의해 $E[z]$에서 성립한다. [[degree-of-a-polynomial|차수]]와 모닉이라는 것은 $E[z]$에서도 같다.
:::

## 예시와 반례

:::example[부분분수에서 바로 읽는 환원]
$f = \dfrac{1}{z^2(z - 1)} \in \mathbb{Q}(z)$의 부분분수 분해는 $-\dfrac{1}{z} - \dfrac{1}{z^2} + \dfrac{1}{z - 1}$입니다. $-\dfrac{1}{z^2} = \Bigl(\dfrac{1}{z}\Bigr)'$이므로
$$
f = \Bigl(\frac{1}{z}\Bigr)' + \frac{1}{z(z - 1)}
$$
입니다. $f$의 분모는 $z^2(z - 1)$이고 $g = \dfrac{1}{z}$의 분모는 $z$, $D = z(z - 1)$입니다. $A = 1 \ne 0$이므로 $f$는 유리함수의 미분이 아닙니다.
:::

:::example[지수를 줄이는 식의 계산]
$f = \dfrac{1}{(z^2 + 1)^2} \in \mathbb{Q}(z)$라 합시다. $p = z^2 + 1$, $m = 2$, $p' = 2z$이고 $-\dfrac{z}{2} \cdot 2z + 1 \cdot (z^2 + 1) = 1$이므로 $u = -\dfrac{z}{2}$, $v = 1$입니다. 증명의 식에 넣으면
$$
f = \Bigl(\frac{z}{2(z^2 + 1)}\Bigr)' + \frac{1}{2} \cdot \frac{1}{z^2 + 1}
$$
입니다. $\mathbb{Q}$ 위에서 $z^2 + 1$의 근을 쓰지 않고 얻었습니다.
:::

:::counterexample[표수가 소수이면 다항식도 미분이 아닐 수 있다]
$k = \mathbb{Z}_3$의 원소를 상수로 두고 $z' = 1$로 정하면, $z^2$은 $k[z]$의 원소의 미분이 아닙니다. $h \in k[X]$의 형식적 도함수에서 $X^2$의 계수는 $h$의 $X^3$의 계수의 $3$배이므로 $0$이기 때문입니다. 표수 $0$에서 쓴 $\dfrac{1}{n + 1}$이 $n = 2$에서 없어집니다.
:::

## 확인 질문

:::check[분모에 제곱 인수가 없고 분자의 차수가 분모보다 작은 0 이 아닌 유리함수는 유리함수의 미분일 수 있습니까?]
없습니다. 그런 $f$를 분자와 분모가 서로소이고 분모가 모닉인 꼴로 쓰면 그 자체가 $g = 0$인 에르미트 환원이고 $A \ne 0$입니다. (3)에 의해 $f$는 유리함수의 미분이 아닙니다.
:::

:::check[유리함수 (z² + 1)/z² 의 에르미트 환원은 무엇입니까?]
$\dfrac{z^2 + 1}{z^2} = 1 + \dfrac{1}{z^2} = \Bigl(z - \dfrac{1}{z}\Bigr)'$입니다. $g = z - \dfrac{1}{z}$, $A = 0$, $D = 1$이므로 이 유리함수는 유리함수의 미분입니다.
:::
