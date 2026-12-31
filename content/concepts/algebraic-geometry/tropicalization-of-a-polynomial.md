---
title: 다항식의 열대화
title_en: Tropicalization of a Polynomial
aliases: [열대화, 다항식의 트로피컬화, tropicalization of a polynomial]
kind: theorem
field: algebraic-geometry
msc: ["14T10", "12J25"]
level: undergrad
summary: 값매김이 있는 체의 다항식에서 계수를 그 값매김으로 바꾸면 열대 다항식을 얻는다. 곱의 열대화가 정하는 함수는 두 함수의 합이고, 영이 아닌 근의 값매김은 열대 근이다.
requires: [valuation-on-a-field, tropical-semiring, tropical-polynomial-in-one-variable, field, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, integral-domain]
proof: full
sources:
  - ref: maclagan-introduction-to-tropical-geometry
    loc: "2절 Tropical varieties, Definition 2.2와 Example 2.3, 그 뒤의 설명 (p.4)"
    checked: original
    note: "정의는 출처의 것에서 변수가 하나이고 지수가 $0$ 이상인 경우이다. 출처는 단항식을 곱하는 경우의 (1)만 적는다. (1)의 일반적인 경우의 증명은 가우스 보조정리의 증명을 본떠 이 사이트에서 썼다. 예시 '2진 값매김으로 본 이차식'은 변수가 둘인 이차식을 2진 값매김으로 열대화한 Example 2.3 과 같은 발상이다."
  - ref: einsiedler-kapranov-lind-amoebas
    loc: "2.1절, 식 (2.1.1) (p.3), Lemma 2.1.4의 증명과 식 (2.1.2) (p.4)"
    checked: original
    note: "(2)의 증명은 출처의 이 증명을 변수가 하나인 경우에 적은 것이다. (4)처럼 변수를 상수배하여 열대 근의 자리를 옮기는 것은 식 (2.1.2)에서 쓴다."
  - ref: gathmann-tropical-algebraic-geometry
    loc: "1.3절 Tropical curves as varieties over the max-plus semiring (p.4–5)"
    checked: original
    note: "출처는 최댓값 규약이고 부호를 바꾸어 읽는다. 변수가 둘인 다항식에서 항들의 값매김의 최소가 두 번 이상 나와야 서로 지워진다고 설명한다. (2)와 같은 논법이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$K$가 [[field|체]]이고 $\operatorname{val}$이 $K$의 [[valuation-on-a-field|값매김]]이라 하자. $K[X]$와 $\operatorname{coef}_i$는 [[polynomial-ring|다항식환]]의 것이고, $f(z)$와 근은 [[evaluation-homomorphism|대입 준동형]]의 것이다. 열대 다항식, 함수로서 같다는 말, $A_F(x)$, 열대 근과 중복도, 곱 $F \odot G$는 [[tropical-polynomial-in-one-variable|한 변수 열대 다항식과 열대 근]]의 것이고, 이 강의에서 $\oplus$, $\odot$는 [[tropical-semiring|열대 연산]]이다.

**열대화.** $f \in K[X]$, $f \ne 0$이고 $a_i = \operatorname{coef}_i(f)$라 하자. 지수 집합이 $\{i : a_i \ne 0\}$이고 $i$의 계수가 $\operatorname{val}(a_i)$인 한 변수 열대 다항식을 $f$의 **열대화**(tropicalization)라 하고 $\operatorname{trop} f$로 쓴다. 곧 실수 $x$에서
$$
(\operatorname{trop} f)(x) = \min_{a_i \ne 0}\,(\operatorname{val}(a_i) + ix)
$$
이다. 영다항식의 열대화는 정하지 않는다.

다음이 성립한다. $f, g \in K[X]$는 영다항식이 아니다.

1. (곱) $\operatorname{trop}(fg)$와 $(\operatorname{trop} f) \odot (\operatorname{trop} g)$는 함수로서 같다. 곧 모든 실수 $x$에서
   $$
   \begin{aligned}
   &(\operatorname{trop}(fg))(x) \\
   &\quad = (\operatorname{trop} f)(x) + (\operatorname{trop} g)(x)
   \end{aligned}
   $$
   이다. 따라서 $\operatorname{trop}(fg)$에서 $x$의 중복도는 $\operatorname{trop} f$와 $\operatorname{trop} g$에서의 중복도의 합이다.
2. (근의 값매김) $z \in K$, $z \ne 0$이고 $f(z) = 0$이면 $\operatorname{val}(z)$는 $\operatorname{trop} f$의 열대 근이다.
3. (값의 값매김) $z \in K$, $z \ne 0$이라 하자.
   - (i) $f(z) \ne 0$이면 $\operatorname{val}(f(z)) \ge (\operatorname{trop} f)(\operatorname{val}(z))$이다.
   - (ii) $\operatorname{val}(z)$가 $\operatorname{trop} f$의 열대 근이 아니면 $f(z) \ne 0$이고 (i)에서 등호가 성립한다.
4. (변수의 배율) $u \in K$, $u \ne 0$이고 $f_u$가 $\operatorname{coef}_i(f_u) = a_iu^i$인 다항식, 곧 $f(uX)$이면, 모든 실수 $x$에서 $(\operatorname{trop} f_u)(x) = (\operatorname{trop} f)(x + \operatorname{val}(u))$이다. $\operatorname{trop} f_u$에서 $x$의 중복도는 $\operatorname{trop} f$에서 $x + \operatorname{val}(u)$의 중복도이다.
:::

:::english
Let $K$ be a field with a valuation $\operatorname{val}$. Tropical polynomials, equality as functions, the active set $A_F(x)$, tropical roots, multiplicities and the product $F \odot G$ are as defined for tropical polynomials in one variable; $\oplus$ and $\odot$ are the tropical operations.

**Tropicalization.** Let $f \in K[X]$, $f \ne 0$, with coefficients $a_i$. The tropical polynomial with exponent set $\{i : a_i \ne 0\}$ and coefficients $\operatorname{val}(a_i)$ is called the **tropicalization** of $f$ and written $\operatorname{trop} f$. Thus $(\operatorname{trop} f)(x) = \min_{a_i \ne 0}(\operatorname{val}(a_i) + ix)$ for real $x$. The zero polynomial has no tropicalization.

Let $f, g \in K[X]$ be nonzero.

1. (Products) $\operatorname{trop}(fg)$ and $(\operatorname{trop} f) \odot (\operatorname{trop} g)$ are equal as functions: $(\operatorname{trop}(fg))(x) = (\operatorname{trop} f)(x) + (\operatorname{trop} g)(x)$ for all real $x$. Hence the multiplicity of $x$ in $\operatorname{trop}(fg)$ is the sum of its multiplicities in $\operatorname{trop} f$ and $\operatorname{trop} g$.
2. (Valuations of roots) If $z \in K$, $z \ne 0$ and $f(z) = 0$, then $\operatorname{val}(z)$ is a tropical root of $\operatorname{trop} f$.
3. (Valuations of values) Let $z \in K$, $z \ne 0$.
   - (i) If $f(z) \ne 0$, then $\operatorname{val}(f(z)) \ge (\operatorname{trop} f)(\operatorname{val}(z))$.
   - (ii) If $\operatorname{val}(z)$ is not a tropical root of $\operatorname{trop} f$, then $f(z) \ne 0$ and equality holds in (i).
4. (Rescaling the variable) Let $u \in K$, $u \ne 0$, and let $f_u = f(uX)$ be the polynomial with coefficients $a_iu^i$. Then $(\operatorname{trop} f_u)(x) = (\operatorname{trop} f)(x + \operatorname{val}(u))$ for all real $x$, and the multiplicity of $x$ in $\operatorname{trop} f_u$ is the multiplicity of $x + \operatorname{val}(u)$ in $\operatorname{trop} f$.
:::

## 직관

값매김은 수의 크기를 재는 눈금입니다. $f(z) = a_0 + a_1z + \cdots + a_nz^n$에서 각 항의 값매김은 $\operatorname{val}(a_i) + i\operatorname{val}(z)$이고, 이것은 $\operatorname{val}(z)$만 알면 계산됩니다. 열대화는 $z$를 몰라도 $z$의 크기만으로 각 항의 크기를 적어 두는 표입니다.

항들을 더해 $0$이 되려면 가장 큰 항이 혼자일 수 없습니다. 값매김이 작은 쪽이 크다고 보면, 최솟값을 주는 항이 둘 이상이어야 서로 지울 수 있습니다. 이것이 (2)입니다. 줄다리기에서 가장 힘센 사람이 한쪽에만 있으면 비길 수 없는 것과 같습니다. 거꾸로 비길 수 있는 자리에 정말로 근이 있는지는 체에 달려 있고, 그 답은 다음 항목들에서 나옵니다.

(1)은 조금 뜻밖입니다. $fg$의 계수를 만들 때 항이 지워질 수 있으므로 계수마다의 등식은 성립하지 않습니다. 그래도 최솟값을 정하는 자리의 계수는 지워지지 않아서 함수는 언제나 맞습니다.

## 증명

:::idea
(1)은 $x$를 하나 고정하고, $f$와 $g$에서 최솟값을 주는 지수 가운데 가장 큰 것 $i_+$와 $j_+$를 잡아 $fg$의 $i_+ + j_+$차 계수를 본다. 이 계수를 이루는 합에서 $i_+$와 $j_+$가 만드는 항만 가장 작은 값을 갖는다. (2)와 (3)은 값매김에서 유한 합의 성질을 옮겨 적은 것이다.
:::

:::hint
$i + j = i_+ + j_+$이고 $(i, j) \ne (i_+, j_+)$이면 $i > i_+$이거나 $j > j_+$이다.
:::

:::proof
$F = \operatorname{trop} f$, $G = \operatorname{trop} g$로 쓴다.

**(1)** $f$와 $g$의 계수를 $a_i$, $b_j$라 하고 $fg$의 $k$차 계수를 $e_k = \sum_{i+j=k} a_ib_j$라 하자. $K[X]$는 [[integral-domain|정역]]이므로 $fg \ne 0$이다. 실수 $x$를 고정한다.

$e_k \ne 0$이면 $a_ib_j \ne 0$이고 $i + j = k$인 $(i, j)$가 있고, [[valuation-on-a-field|체의 값매김]]의 (3)의 (i)에 의해 $\operatorname{val}(e_k)$는 그런 $(i, j)$ 가운데 하나에서의 $\operatorname{val}(a_i) + \operatorname{val}(b_j)$ 이상이다. 따라서
$$
\begin{aligned}
&\operatorname{val}(e_k) + kx \\
&\quad \ge (\operatorname{val}(a_i) + ix) + (\operatorname{val}(b_j) + jx) \\
&\quad \ge F(x) + G(x)
\end{aligned}
$$
이고, $(\operatorname{trop}(fg))(x) \ge F(x) + G(x)$이다.

$A_F(x)$의 가장 큰 원소를 $i_+$, $A_G(x)$의 가장 큰 원소를 $j_+$라 하고 $k = i_+ + j_+$라 하자. $a_ib_j \ne 0$, $i + j = k$이고 $(i, j) \ne (i_+, j_+)$이면 $i > i_+$이거나 $j > j_+$이다. $i > i_+$이면 $\operatorname{val}(a_i) + ix > F(x)$이고 $\operatorname{val}(b_j) + jx \ge G(x)$이며, $j > j_+$일 때도 마찬가지이다. 따라서 어느 경우에나
$$
\begin{aligned}
&\operatorname{val}(a_ib_j) + kx > F(x) + G(x) \\
&\quad = \operatorname{val}(a_{i_+}b_{j_+}) + kx
\end{aligned}
$$
이다. 곧 $e_k$를 이루는 합에서 가장 작은 값매김을 갖는 항은 $a_{i_+}b_{j_+}$ 하나이다. 값매김의 (3)의 (ii)에 의해 $e_k \ne 0$이고 $\operatorname{val}(e_k) + kx = F(x) + G(x)$이다. 따라서 $(\operatorname{trop}(fg))(x) \le F(x) + G(x)$이다.

[[tropical-polynomial-in-one-variable|한 변수 열대 다항식과 열대 근]]의 (4)의 (i)에 의해 $F \odot G$의 $x$에서의 값은 $F(x) + G(x)$이므로 두 열대 다항식은 함수로서 같다. 함수로서 같으면 중복도가 같고(같은 항목의 (3)의 (ii)), $F \odot G$의 중복도는 두 중복도의 합이다(같은 항목의 (4)의 (ii)).

**(2)와 (3)** $f(z) = \sum_{i} a_iz^i$이고 $a_i \ne 0$이면 $\operatorname{val}(a_iz^i) = \operatorname{val}(a_i) + i\operatorname{val}(z)$이다. 이 값들의 최소는 $F(\operatorname{val}(z))$이고, 최소를 주는 $i$의 집합은 $A_F(\operatorname{val}(z))$이다. $f \ne 0$이고 $z \ne 0$이므로 합의 항 가운데 $0$이 아닌 것이 있다. 값매김의 (3)의 (i), (ii), (iii)이 차례로 여기의 (3)의 (i), (3)의 (ii), (2)를 준다.

**(4)** $a_i \ne 0$인 것과 $a_iu^i \ne 0$인 것은 같고,
$$
\begin{aligned}
&\operatorname{val}(a_iu^i) + ix \\
&\quad = \operatorname{val}(a_i) + i(x + \operatorname{val}(u))
\end{aligned}
$$
이다. 따라서 두 함수의 값이 같고 최솟값을 주는 지수의 집합도 같다.
:::

## 예시와 반례

:::example[2진 값매김으로 본 이차식]
$K = \mathbb{Q}$에 $\operatorname{val}_2$를 주고 $f = X^2 - 6X + 8$이라 합시다. $\operatorname{val}_2(8) = 3$, $\operatorname{val}_2(-6) = 1$, $\operatorname{val}_2(1) = 0$이므로
$$
(\operatorname{trop} f)(x) = \min\{3, 1 + x, 2x\}
$$
입니다. 열대 근은 $3 = 1 + x$인 $x = 2$와 $1 + x = 2x$인 $x = 1$입니다. $f = (X - 2)(X - 4)$의 두 근 $2$, $4$의 값매김이 $1$, $2$입니다.
:::

:::counterexample[계수마다의 등식은 성립하지 않는 예]
$f = X + 1$, $g = X - 1$이면 $fg = X^2 - 1$입니다. $\operatorname{trop}(fg)$의 지수 집합은 $\{0, 2\}$이고 $(\operatorname{trop} f) \odot (\operatorname{trop} g)$의 지수 집합은 $\{0, 1, 2\}$입니다. 두 열대 다항식은 서로 다르지만, 계수가 모두 $0$이므로 함수로는 둘 다 $\min\{0, 2x\}$입니다.
:::

:::counterexample[열대 근의 자리에 근이 없는 예]
$\mathbb{Q}$에 $\operatorname{val}_2$를 주면 $X^2 - 2$의 열대화는 $\min\{1, 2x\}$이고 열대 근은 $\frac{1}{2}$입니다. $\operatorname{val}_2$의 값은 정수이므로 값매김이 $\frac{1}{2}$인 유리수는 없습니다. (2)의 역은 체에 조건을 더해야 합니다.
:::

## 확인 질문

:::check[자명한 값매김을 주면 열대화는 무엇을 알려 줄까요?]
계수의 값매김이 모두 $0$이므로 $(\operatorname{trop} f)(x)$는 $0$이 아닌 계수의 지수 $i$에 걸친 $ix$의 최소입니다. 항이 둘 이상이면 열대 근은 $0$ 하나이고 중복도는 지수의 최댓값에서 최솟값을 뺀 것입니다. $0$이 아닌 근의 값매김이 모두 $0$이라는 것과 맞고, 그보다 많은 것은 알려 주지 않습니다.
:::

:::check[f 가 단항식이면 (2)는 무엇을 말할까요?]
$f = aX^k$이고 $a \ne 0$이면 열대화의 지수가 하나뿐이므로 열대 근이 없습니다. 따라서 $f$는 $0$이 아닌 근을 갖지 않습니다. $k \ge 1$이면 $0$은 근이지만 (2)는 $0$이 아닌 근만 말합니다.
:::
