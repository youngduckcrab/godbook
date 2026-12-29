---
title: 대수적으로 닫히지 않은 체의 영점정리 예
title_en: Examples of the Nullstellensatz over Fields That Are Not Algebraically Closed
aliases: [켤레인 점과 극대 아이디얼, 실수 위의 다항식환의 극대 아이디얼, conjugate points and maximal ideals, maximal ideals of real polynomial rings]
kind: proposition
field: algebraic-geometry
msc: ["14A05", "13F20"]
level: undergrad
summary: 유한 확대체의 두 점이 같은 극대 아이디얼을 주는 것은 두 점의 좌표로 생성한 체가 좌표를 맞추어 동형일 때이다. 실수 위에서는 복소수 점과 그 켤레가 짝을 이루고, 실수나 원소가 둘인 체의 점만으로는 근기를 알 수 없는 예를 셈한다.
requires: [field, ideal, irreducible-polynomial, algebraic-element-and-minimal-polynomial, finite-extension-is-algebraic, kronecker-theorem, factorization-of-real-polynomials, division-algorithm-for-polynomials, polynomial-ring-in-several-variables, separating-one-indeterminate, algebraic-set, vanishing-ideal, radical-of-an-ideal, complex-field, complex-conjugate, finitely-generated-algebra, weak-nullstellensatz-over-an-arbitrary-field, strong-nullstellensatz-over-an-arbitrary-field]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "절 Hilbert Nullstellensatz, Theorem 00FV, algebra.tex:6530–6615"
    checked: original
    note: "출처의 정리를 실수체와 원소가 둘인 체에서 셈해 보는 항목이다. (1)은 몫환의 동형에서, (2)는 실계수 다항식의 분해에서 직접 증명했다."
  - ref: mathlib4-commutative-algebra
    loc: "Mathlib/RingTheory/Nullstellensatz.lean, eq_vanishingIdeal_singleton_of_isMaximal 152–163"
    checked: original
    note: "(2)의 앞 문장은 이 정리에서 k 를 실수체, K 를 복소수체로 둔 것과 같은 내용이다."
  - ref: stacks-project-fields
    loc: "절 Finite extensions, Example 09G4, fields.tex:443–448"
    checked: original
    note: "ℂ 가 1, i 를 기저로 갖는 ℝ 위의 2차원 공간이고 따라서 유한 확대라는 예이다. (2)에서 쓰는 사실과 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고, 이 항목들에서 새로 쓴 증명과 끝의 경우(부정원 0 개·1 개, 체, 단위 아이디얼)를 다시 따졌다. 출처의 줄 번호를 원문에서 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $n$이 $0$ 이상인 정수이며 $P = k[X_1, \dots, X_n]$이 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. $k$-대수 준동형, $k$ 위의 유한 확대체와 $k[a_1, \dots, a_n]$은 [[finitely-generated-algebra|가환환 위의 유한생성 대수]]의 것이고, $\mathfrak{m}_a$와 체 $L$ 안의 영점은 [[weak-nullstellensatz-over-an-arbitrary-field|임의의 체 위의 약한 영점정리]]의 것이다. $\mathbf{Z}$, $\operatorname{Van}$, $\operatorname{rad}$는 [[algebraic-set|대수적 집합]], [[vanishing-ideal|점집합의 소멸 아이디얼]], [[radical-of-an-ideal|아이디얼의 근기]]의 것이다. 다음이 성립한다.

1. (같은 극대 아이디얼을 주는 점) $L$, $L'$이 $k$ 위의 유한 확대체이고 $a \in L^n$, $b \in L'^n$이라 하자. $\mathfrak{m}_a = \mathfrak{m}_b$인 것은 정확히, 모든 $i$에서 $\rho(a_i) = b_i$이고 전단사인 $k$-대수 준동형 $\rho : k[a_1, \dots, a_n] \to k[b_1, \dots, b_n]$이 있을 때이다.
2. (실수체) $k = \mathbb{R}$이라 하고, $\mathbb{C}$를 [[complex-field|복소수체]]의 $\iota$를 구조 사상으로 하는 가환 $\mathbb{R}$-대수로 보자. $\mathbb{C}$는 $\mathbb{R}$ 위의 유한 확대체이다. $\mathbb{R}[X_1, \dots, X_n]$의 극대 아이디얼은 정확히 $a \in \mathbb{C}^n$에 대한 $\mathfrak{m}_a$이다. $a, b \in \mathbb{C}^n$일 때 $\mathfrak{m}_a = \mathfrak{m}_b$인 것은 정확히 $b = a$이거나 $b = (\overline{a_1}, \dots, \overline{a_n})$일 때이다.
3. (한 부정원의 실수 다항식) $\mathbb{R}[X_1]$의 극대 아이디얼은 정확히 실수 $r$에 대한 $(X_1 - r)$과, $t > 0$인 실수 $s$, $t$에 대한 $((X_1 - s)^2 + t^2)$이다. 괄호는 그 다항식이 생성한 [[ideal|주 아이디얼]]이다. 앞의 것은 $\mathfrak{m}_{(r)}$이고 뒤의 것은 $\mathfrak{m}_{(s + ti)} = \mathfrak{m}_{(s - ti)}$이다.
4. (실수 점만으로는 모자란다) $P = \mathbb{R}[X, Y]$이고 $I = (X^2 + Y^2)P$라 하자. $\mathbf{Z}(I) = \{(0, 0)\}$이고 $\operatorname{Van}(\mathbf{Z}(I)) = XP + YP$이지만 $X \notin \operatorname{rad} I$이다. $(1, i) \in \mathbb{C}^2$은 $I$의 영점이고 $X$의 영점이 아니다.
5. (원소가 둘인 체) $k = \mathbb{Z}_2$이고 $P = \mathbb{Z}_2[X_1]$이라 하자. $f = X_1^2 + X_1$은 $k^1$의 모든 점에서 $0$이고 $\operatorname{Van}(\mathbf{Z}(\{0\})) = fP \ne \{0\} = \operatorname{rad} \{0\}$이다. $\omega^2 + \omega + 1 = 0$인 $\omega$를 갖고 원소가 $4$개인 $k$ 위의 유한 확대체 $L$이 있으며, $f(\omega) = 1 \ne 0$이다.
:::

:::english
Let $k$ be a field, let $n$ be an integer with $n \ge 0$, and let $P = k[X_1, \dots, X_n]$ be the polynomial ring in several variables. Homomorphisms of $k$-algebras, finite extension fields of $k$ and $k[a_1, \dots, a_n]$ are as in finitely generated algebras over a commutative ring, and $\mathfrak{m}_a$ and zeros in a field $L$ are as in the weak Nullstellensatz over an arbitrary field. $\mathbf{Z}$, $\operatorname{Van}$ and $\operatorname{rad}$ are as in algebraic sets, vanishing ideals and the radical of an ideal. The following hold.

1. (Points giving the same maximal ideal) Let $L$, $L'$ be finite extension fields of $k$, $a \in L^n$ and $b \in L'^n$. Then $\mathfrak{m}_a = \mathfrak{m}_b$ exactly when there is a bijective homomorphism of $k$-algebras $\rho : k[a_1, \dots, a_n] \to k[b_1, \dots, b_n]$ with $\rho(a_i) = b_i$ for all $i$.
2. (The field of real numbers) Let $k = \mathbb{R}$ and regard $\mathbb{C}$ as a commutative $\mathbb{R}$-algebra whose structure map is the $\iota$ of the complex field. Then $\mathbb{C}$ is a finite extension field of $\mathbb{R}$. The maximal ideals of $\mathbb{R}[X_1, \dots, X_n]$ are exactly the $\mathfrak{m}_a$ for $a \in \mathbb{C}^n$. For $a, b \in \mathbb{C}^n$ we have $\mathfrak{m}_a = \mathfrak{m}_b$ exactly when $b = a$ or $b = (\overline{a_1}, \dots, \overline{a_n})$.
3. (Real polynomials in one indeterminate) The maximal ideals of $\mathbb{R}[X_1]$ are exactly the $(X_1 - r)$ for real numbers $r$ and the $((X_1 - s)^2 + t^2)$ for real numbers $s$, $t$ with $t > 0$. The parentheses denote the principal ideal generated by the polynomial. The former is $\mathfrak{m}_{(r)}$ and the latter is $\mathfrak{m}_{(s + ti)} = \mathfrak{m}_{(s - ti)}$.
4. (Real points are not enough) Let $P = \mathbb{R}[X, Y]$ and $I = (X^2 + Y^2)P$. Then $\mathbf{Z}(I) = \{(0, 0)\}$ and $\operatorname{Van}(\mathbf{Z}(I)) = XP + YP$, but $X \notin \operatorname{rad} I$. The point $(1, i) \in \mathbb{C}^2$ is a zero of $I$ and not a zero of $X$.
5. (The field with two elements) Let $k = \mathbb{Z}_2$ and $P = \mathbb{Z}_2[X_1]$. Then $f = X_1^2 + X_1$ is $0$ at all points of $k^1$, and $\operatorname{Van}(\mathbf{Z}(\{0\})) = fP \ne \{0\} = \operatorname{rad} \{0\}$. There is a finite extension field $L$ of $k$ with $4$ elements which has an $\omega$ with $\omega^2 + \omega + 1 = 0$, and $f(\omega) = 1 \ne 0$.
:::

## 직관

실수 계수의 다항식은 $1 + i$와 $1 - i$를 구별하지 못합니다. 한쪽에서 $0$이면 다른 쪽에서도 $0$이기 때문입니다. 실수 계수의 다항식으로만 점을 관찰한다면 두 점은 한 덩어리로 보입니다. 극대 아이디얼은 바로 이 덩어리입니다. $\mathbb{R}[X_1]$의 극대 아이디얼을 모두 그려 보면 복소평면을 실수축을 따라 반으로 접은 모양, 곧 실수축 위의 점과 위쪽 반평면의 점이 됩니다.

(1)은 이 관찰을 아무 체에서나 말한 것입니다. 두 점의 좌표가 $k$의 원소를 계수로 하는 같은 관계식들을 만족하면 $k$에서 보기에 두 점은 같습니다.

(4)와 (5)는 $k$ 안의 점만 세면 정보를 잃는다는 것을 보여 줍니다. $X^2 + Y^2 = 0$의 실수 점은 원점 하나이지만, 복소수까지 보면 원점에서 만나는 두 직선 $X = \pm iY$입니다. 원소가 둘인 체에서는 점이 너무 적어서 $0$이 아닌 다항식이 모든 점에서 $0$이 되기도 합니다.

## 증명

:::idea
$P/\mathfrak{m}_a \cong k[a_1, \dots, a_n]$을 두 점에 쓰고, 실수체의 유한 확대체가 실수체와 복소수체뿐임을 이차식의 분해로 보인다.
:::

:::hint
(2) 실수체 위의 유한 확대체에 실수가 아닌 원소가 있으면 그 최소다항식은 $(X - s)^2 + t^2$ 꼴입니다. 제곱이 $-1$인 원소를 만들어 보세요.
:::

:::proof
**1.** $\rho$가 있으면 모든 $f \in P$에서 $\rho(f(a)) = f(b)$이고 $\rho$가 단사이므로 $f(a) = 0$인 것과 $f(b) = 0$인 것이 같다. 곧 $\mathfrak{m}_a = \mathfrak{m}_b$이다. 거꾸로 $\mathfrak{m}_a = \mathfrak{m}_b$이면 [[weak-nullstellensatz-over-an-arbitrary-field|약한 영점정리]]의 (1)의 두 동형 $P/\mathfrak{m}_a \to k[a_1, \dots, a_n]$과 $P/\mathfrak{m}_b \to k[b_1, \dots, b_n]$은 $f + \mathfrak{m}_a$를 각각 $f(a)$, $f(b)$로 보낸다. 첫째의 역과 둘째의 합성이 $\rho$이다.

**2.** $\mathbb{C}$의 원소는 $x + yi$($x, y \in \mathbb{R}$) 꼴이므로 $\mathbb{C}$는 $\mathbb{R}$ 위에서 $1$, $i$로 생성되고 유한 확대체이다. 따라서 약한 영점정리의 (1)에 의해 $a \in \mathbb{C}^n$마다 $\mathfrak{m}_a$는 극대 아이디얼이다.

거꾸로 $M$이 극대 아이디얼이라 하고 약한 영점정리의 (2)로 $M = \mathfrak{m}_c$인 $\mathbb{R}$ 위의 유한 확대체 $L$과 $c \in L^n$을 잡자. $k$-대수 준동형 $\psi : L \to \mathbb{C}$가 있으면 된다. $\psi$는 체에서 오고 $1$을 $1$로 보내므로 단사이고, $a_i = \psi(c_i)$로 두면 $\psi(f(c)) = f(a)$이므로 $\mathfrak{m}_c = \mathfrak{m}_a$이다. $L = \mathbb{R}$이면 $\iota$를 쓴다. $L$에 $\mathbb{R}$에 속하지 않는 원소 $u$가 있다고 하자. $u$는 [[finite-extension-is-algebraic|유한 확대는 대수적 확대]]의 (3)에 의해 대수적이고, 그 최소다항식은 기약이며 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (6)에 의해 차수가 $1$이 아니다. [[factorization-of-real-polynomials|실계수 다항식의 분해]]의 (2)에 의해 그것은 $t > 0$인 실수 $s$, $t$에 대한 $(X - s)^2 + t^2$이다. $j = t^{-1}(u - s) \in L$로 두면 $j^2 = -1$이다. $x + yi$를 $x + yj$로 보내는 함수 $\chi : \mathbb{C} \to L$은 $j^2 = -1$이므로 $\mathbb{R}$-대수 준동형이고, 체에서 오므로 단사이다. $\chi$가 전사임을 보이자. $v \in L$의 최소다항식 $g$는 $X - r$이거나 $(X - s')^2 + t'^2$이다. 앞이면 $v = r$이고, 뒤이면
$$
\begin{aligned}
0 &= (v - s')^2 + t'^2 \\
&= (v - s' - t'j)(v - s' + t'j)
\end{aligned}
$$
이므로 $v = s' \pm t'j$이다. 어느 쪽이나 $v \in \chi(\mathbb{C})$이다. $\psi = \chi^{-1}$로 둔다.

이제 $a, b \in \mathbb{C}^n$이라 하자. [[complex-conjugate|켤레복소수]]의 (6)에 의해 켤레를 취하는 함수는 $\mathbb{C}$에서 자신으로 가는 $\mathbb{R}$-대수의 동형사상이므로 $f(\overline{a_1}, \dots, \overline{a_n}) = \overline{f(a)}$이고, $a$와 $(\overline{a_1}, \dots, \overline{a_n})$은 같은 극대 아이디얼을 준다. 거꾸로 $\mathfrak{m}_a = \mathfrak{m}_b$라 하고 (1)의 $\rho : \mathbb{R}[a_1, \dots, a_n] \to \mathbb{R}[b_1, \dots, b_n]$을 잡자. 모든 $a_i$가 실수인 복소수이면 $\rho$는 실수인 복소수를 움직이지 않으므로 $b = a$이다. 어떤 $a_i = x + yi$에서 $y \ne 0$이면 $i = y^{-1}(a_i - x) \in \mathbb{R}[a_1, \dots, a_n]$이다. $\rho(i)^2 = \rho(-1) = -1$이므로 $\rho(i)$는 $i$이거나 $-i$이다. 앞이면 $\rho$는 모든 $x + yi$를 움직이지 않으므로 $b = a$이고, 뒤이면 $\rho(x + yi) = x - yi$이므로 $b = (\overline{a_1}, \dots, \overline{a_n})$이다.

**3.** $n = 1$에서 (2)를 쓴다. $a = (r)$, $r$이 실수이면 $\mathfrak{m}_{(r)}$은 $\operatorname{Van}(\{(r)\})$이므로 [[vanishing-ideal|점집합의 소멸 아이디얼]]의 (4)에 의해 $(X_1 - r)$이다. $a = (s + ti)$, $t \ne 0$이라 하자. [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (4)의 (i)로 $\mathbb{R}[X_1]$을 $\mathbb{R}[X]$로 옮기면, 실계수 다항식의 분해의 (4)의 (ii)에 의해 $f(s + ti) = 0$인 것은 정확히 $(X - s)^2 + t^2 \mid f$일 때이다. 따라서 $\mathfrak{m}_a = ((X_1 - s)^2 + t^2)$이다. $t < 0$이면 $t$를 $-t$로 바꾸어도 같은 다항식이다.

**4.** 실수 $x$, $y$에서 $x^2 + y^2 = 0$이면 $x = y = 0$이므로 $\mathbf{Z}(I) = \{(0, 0)\}$이고, 소멸 아이디얼의 (4)에 의해 $\operatorname{Van}(\mathbf{Z}(I)) = XP + YP$이다. $1^2 + i^2 = 0$이므로 $(1, i)$는 $I$의 영점이고 거기서 $X$의 값은 $1$이다. [[strong-nullstellensatz-over-an-arbitrary-field|강한 영점정리]]의 (3)에 의해 $X \notin \operatorname{rad} I$이다.

**5.** $0^2 + 0 = 0$이고 $1^2 + 1 = 0$이므로 $f$는 $k^1$의 두 점에서 $0$이다. 따라서 $fP \subseteq \operatorname{Van}(\mathbf{Z}(\{0\}))$이다. $g$가 두 점에서 $0$이라 하고, $k[X_1]$을 $k[X]$로 옮겨 [[division-algorithm-for-polynomials|다항식의 나눗셈 정리]]의 (2)로 $g = qf + c_0 + c_1X_1$로 쓰자. $0$을 넣으면 $c_0 = 0$이고 $1$을 넣으면 $c_0 + c_1 = 0$이므로 $g \in fP$이다. $P$는 정역이므로 $\operatorname{rad} \{0\} = \{0\}$이다. $h = X^2 + X + 1 \in k[X]$는 $0$과 $1$에서 값이 $1$이므로 근이 없고, [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 기약이다. [[kronecker-theorem|크로네커 정리]]의 (1), (2)와 (4)에 의해 $h$의 근 $\omega$를 갖는 $k$ 위의 유한 확대체 $L$이 있고 $|L| = 2^2 = 4$이다. $f(\omega) = \omega^2 + \omega = -1 = 1$이다.
:::

## 예시와 반례

:::example[실수 위의 극대 아이디얼을 생성원으로 쓰기]
$\mathbb{R}[X, Y]$에서 $a = (1 + i, 2 - i)$라 합시다. 두 좌표의 합은 $3$이고 첫 좌표는 $(X - 1)^2 + 1$의 근이므로 $\mathfrak{m}_a$는 $X + Y - 3$과 $(X - 1)^2 + 1$을 품습니다. 이 둘이 생성하는 아이디얼로 나눈 환은 $\mathbb{R}[X]/((X - 1)^2 + 1)$과 동형인 체이므로, 둘이 생성하는 아이디얼이 이미 극대이고 $\mathfrak{m}_a$와 같습니다. 켤레인 점 $(1 - i, 2 + i)$도 두 식을 만족합니다.
:::

:::example[원소가 둘인 체 위의 작은 극대 아이디얼]
$\mathbb{Z}_2[X_1]$에서 $\mathfrak{m}_{(0)} = (X_1)$, $\mathfrak{m}_{(1)} = (X_1 + 1)$이고, $\mathfrak{m}_{(\omega)} = (X_1^2 + X_1 + 1)$입니다. $L$의 나머지 원소 $\omega + 1$도 $X_1^2 + X_1 + 1$의 근이므로 $\omega$와 같은 극대 아이디얼을 줍니다. 원소가 $4$개인 체의 네 점이 극대 아이디얼 셋을 줍니다.
:::

:::counterexample[좌표마다 따로 켤레를 취하면]
$a = (i, i)$와 $b = (i, -i)$는 좌표마다 켤레이거나 같지만 $\mathfrak{m}_a \ne \mathfrak{m}_b$입니다. $X_1 - X_2$는 $a$에서 $0$이고 $b$에서 $2i$입니다. (2)에서는 모든 좌표에 한꺼번에 켤레를 취해야 합니다.
:::

:::counterexample[체만 동형이고 점은 맞지 않는 경우]
$k = \mathbb{Q}$에서 $a = (\sqrt{2})$, $b = (1 + \sqrt{2})$이면 $\mathbb{Q}[\sqrt{2}] = \mathbb{Q}[1 + \sqrt{2}]$이므로 두 체는 같습니다. 그러나 $X_1^2 - 2$는 $a$에서만 $0$이므로 $\mathfrak{m}_a \ne \mathfrak{m}_b$입니다. (1)의 $\rho$는 좌표를 좌표로 보내야 합니다.
:::

## 확인 질문

:::check[ℝ[X, Y]/(X² + Y² + 1) 에는 극대 아이디얼이 있는가?]
있습니다. $X^2 + Y^2 + 1$은 실수 점을 갖지 않지만 복소수 점 $(i, 0)$을 갖고, $\mathfrak{m}_{(i, 0)}$은 이 다항식을 품는 $\mathbb{R}[X, Y]$의 극대 아이디얼입니다. 이 환의 극대 아이디얼은 모두 실수가 아닌 복소수 점에서 오므로, 나눈 체는 모두 $\mathbb{C}$와 동형입니다.
:::

:::check[ℚ[X₁] 에서 세제곱근 2 를 좌표로 하는 점과 같은 극대 아이디얼을 주는 점은 ℂ 안에 몇 개 있는가?]
셋입니다. 최소다항식이 $X^3 - 2$이므로 극대 아이디얼은 $(X_1^3 - 2)$이고, $\mathbb{C}$ 안의 세 근이 모두 이 아이디얼을 줍니다. 실수체에서는 켤레가 둘이지만 다른 체에서는 더 많을 수 있습니다.
:::
