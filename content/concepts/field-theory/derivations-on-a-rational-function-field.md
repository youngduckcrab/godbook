---
title: 유리함수체의 미분
title_en: Derivations on a Field of Rational Functions
aliases: [유리함수체, 원소를 붙인 체, 초월적인 원소를 붙인 체, 부분체로 바꾸기, field of rational functions, rational function field, adjunction of elements]
kind: theorem
field: field-theory
msc: ["12H05", "12F20"]
level: undergrad
summary: 체에 대수적으로 독립인 원소들을 붙인 유리함수체를 정하고, 미분체 위의 유리함수체에서는 붙인 원소의 미분을 마음대로 정할 수 있으며 정하고 나면 미분이 하나로 정해진다는 것을 증명한다. 미분체 안에서 원소를 붙인 체가 언제 미분 부분체인지도 정한다.
requires: [derivation-of-a-ring, derivation-on-a-field-of-fractions, subfield, extension-field, ring-homomorphism, integral-domain, field-of-fractions, universal-property-of-field-of-fractions, polynomial-ring-in-several-variables, substitution-in-several-variables, properties-of-polynomial-rings-in-several-variables, formal-partial-derivatives, dimension-and-algebraic-independence, algebraic-element-and-minimal-polynomial, finite-extension-is-algebraic]
proof: full
sources:
  - ref: khovanskii-comments-on-ritt
    loc: "2.2.2.1절 Abstract differential fields; 2.2.2.2절 Generalized elementary extensions; 2.2.2.3절 Extensions by generalized quadratures, p.4"
    checked: original
    note: "출처는 미분체에 원소를 붙여 얻는 가장 작은 미분체를 정하고, 지수, 로그, 적분을 붙이는 확대를 다룬다. (4)는 그 확대를 실제로 만드는 데 쓰는 존재와 유일성이다."
  - ref: mathlib4-differential-fields
    loc: "Mathlib/RingTheory/Derivation/MapCoeffs.lean:130–150 (implicitDeriv, implicitDeriv_C, implicitDeriv_X, deriv_aeval_eq_implicitDeriv)"
    checked: original
    note: "한 변수의 다항식환에서 부정원의 미분을 정해 만든 미분이다. (4)는 여러 변수로 하고 분수체까지 늘인다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 표수와 0 이 아니라는 가정이 빠진 설명 문장, 출처의 쪽수를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
미분환, 미분체, 미분 부분환, 미분 부분체, 미분 확대체, $a'$, 계수를 미분한 다항식 $f^{\delta}$는 [[derivation-of-a-ring|환의 미분]]의 것이다. 부분체와 확대체는 [[subfield|부분체]]와 [[extension-field|확대체]]의 것이고, 다항식환과 대입한 값은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]과 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것이며, $\partial_j$는 [[formal-partial-derivatives|형식적 편도함수]]이다. "$K$ 위에서 대수적으로 독립"은 [[dimension-and-algebraic-independence|유한생성 대수의 크룰 차원과 대수적 독립]]의 뜻이다. $n$은 자연수이다.

**원소를 붙인 환과 체.** $E$가 체이고 $K$가 $E$의 부분체이며 $t = (t_1, \dots, t_n) \in E^n$이라 하자.
$$
\begin{aligned}
&K[t_1, \dots, t_n] \\
&\quad = \{f(t) : f \in K[X_1, \dots, X_n]\}, \\
&K(t_1, \dots, t_n) \\
&\quad = \{ab^{-1} : a, b \in K[t_1, \dots, t_n], \\
&\qquad\qquad b \ne 0\}
\end{aligned}
$$
로 쓴다. 줄여서 $K[t]$, $K(t)$로도 쓰고, $K(t)$를 **$K$에 $t_1, \dots, t_n$을 붙인 체**라 한다. $n = 1$이면 $K[X]$의 한 변수의 다항식을 대입한다고 해도 같은 집합이다. 빈 열을 붙인 체는 $K$로 둔다.

**유리함수체.** $K$가 체 $M$의 부분체이고, $t_1, \dots, t_n \in M$이 $K$ 위에서 대수적으로 독립이며 $M = K(t_1, \dots, t_n)$일 때, $M$을 $K$ 위의 $t_1, \dots, t_n$의 **유리함수체**(field of rational functions)라 한다.

다음이 성립한다.

1. (가장 작은 부분체) $E$, $K$, $t$가 위와 같다고 하자. $K[t]$는 $E$의 부분환이고, $K(t)$는 $K$를 포함하고 $t_1, \dots, t_n$을 원소로 갖는 $E$의 부분체 가운데 가장 작은 것이다. $n \ge 2$이면 $K(t_1, \dots, t_n) = K(t_1, \dots, t_{n-1})(t_n)$이다. $t_1, \dots, t_n$이 모두 $K$ 위에서 [[algebraic-element-and-minimal-polynomial|대수적]]이면 $K(t)$는 [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 $K(t_1, \dots, t_n)$과 같다.
2. (부분체로 바꾸기) $K$와 $M$이 체이고 $j : K \to M$이 단사인 [[ring-homomorphism|환 준동형]]이면, $K$를 부분체로 갖는 체 $M'$과 환 동형사상 $g : M \to M'$으로서 모든 $a \in K$에서 $g(j(a)) = a$인 것이 있다.
3. (유리함수체가 있고 하나뿐이다) $K$가 체라 하자.
   - (i) $K$ 위의 어떤 $t_1, \dots, t_n$의 유리함수체 $M$이 있다. 이때 $M$은, $f$를 $f(t)$로 보내는 준동형 $K[X_1, \dots, X_n] \to M$과 함께 $K[X_1, \dots, X_n]$의 [[universal-property-of-field-of-fractions|분수체 꼴의 쌍]]이다.
   - (ii) $M$이 $K$ 위의 $t_1, \dots, t_n$의 유리함수체이고 $M^*$가 $K$ 위의 $t_1^*, \dots, t_n^*$의 유리함수체이면, $K$의 원소를 고정하고 모든 $j$에서 $t_j$를 $t_j^*$로 보내는 환 준동형 $M \to M^*$가 정확히 하나 있고, 그것은 환 동형사상이다.
4. (유리함수체의 미분) $K$가 미분체이고 $M$이 $K$ 위의 $t_1, \dots, t_n$의 유리함수체이며 $h_1, \dots, h_n \in M$이라 하자. $K$의 미분을 늘이고 모든 $j$에서 $t_j' = h_j$인 $M$의 미분이 정확히 하나 있다. 이 미분에서 $f \in K[X_1, \dots, X_n]$이면
   $$
   f(t)' = f^{\delta}(t) + \sum_{j=1}^{n} \partial_j f(t)\,h_j
   $$
   이다. $n = 1$이고 $f \in K[X]$이면 $f(t)' = f^{\delta}(t) + f'(t)\,h_1$이다. 모든 $h_j$가 $K[t]$에 속하면 $K[t]$는 $M$의 미분 부분환이다.
5. (미분 확대체 안에서) $K$가 미분체이고 $L$이 $K$의 미분 확대체이며 $u = (u_1, \dots, u_n) \in L^n$이라 하자.
   - (i) 모든 $j$에서 $u_j' \in K[u]$이면 $K[u]$는 $L$의 미분 부분환이다.
   - (ii) 모든 $j$에서 $u_j' \in K(u)$이면 $K(u)$는 $L$의 미분 부분체이다.
   - (iii) $u_1, \dots, u_n$이 $K$ 위에서 대수적으로 독립이고, $M$과 그 미분이 (4)의 것이며, (3)의 (ii)의 동형사상 $\sigma : M \to K(u)$, $\sigma(t_j) = u_j$가 모든 $j$에서 $\sigma(h_j) = u_j'$을 만족한다고 하자. 그러면 모든 $x \in M$에서 $\sigma(x') = \sigma(x)'$이다.
:::

:::english
Differential rings and fields, differential subrings and subfields, differential extension fields, $a'$ and the polynomial $f^{\delta}$ with differentiated coefficients are those of derivations of a ring. Subfields, extension fields, polynomial rings and values obtained by substitution have their usual meaning, and $\partial_j$ is the formal partial derivative. "Algebraically independent over $K$" is meant in the usual sense. Let $n$ be a natural number.

**The ring and the field obtained by adjoining elements.** Let $E$ be a field, $K$ a subfield of $E$ and $t = (t_1, \dots, t_n) \in E^n$. We write
$$
\begin{aligned}
&K[t_1, \dots, t_n] \\
&\quad = \{f(t) : f \in K[X_1, \dots, X_n]\}, \\
&K(t_1, \dots, t_n) \\
&\quad = \{ab^{-1} : a, b \in K[t_1, \dots, t_n], \\
&\qquad\qquad b \ne 0\}.
\end{aligned}
$$
We also write $K[t]$ and $K(t)$, and call $K(t)$ the **field obtained by adjoining $t_1, \dots, t_n$ to $K$**. For $n = 1$ the same sets are obtained by substituting into polynomials in one variable from $K[X]$. Adjoining the empty sequence gives $K$.

**Fields of rational functions.** If $K$ is a subfield of a field $M$, the elements $t_1, \dots, t_n \in M$ are algebraically independent over $K$, and $M = K(t_1, \dots, t_n)$, then $M$ is a **field of rational functions** in $t_1, \dots, t_n$ over $K$.

The following hold.

1. (Smallest subfield) Let $E$, $K$, $t$ be as above. Then $K[t]$ is a subring of $E$, and $K(t)$ is the smallest subfield of $E$ containing $K$ and having $t_1, \dots, t_n$ as elements. If $n \ge 2$, then $K(t_1, \dots, t_n) = K(t_1, \dots, t_{n-1})(t_n)$. If $t_1, \dots, t_n$ are all algebraic over $K$, then $K(t)$ is the field $K(t_1, \dots, t_n)$ of finite extensions.
2. (Replacing by a subfield) If $K$ and $M$ are fields and $j : K \to M$ is an injective ring homomorphism, there are a field $M'$ having $K$ as a subfield and a ring isomorphism $g : M \to M'$ with $g(j(a)) = a$ for all $a \in K$.
3. (Fields of rational functions exist and are unique) Let $K$ be a field.
   - (i) There is a field $M$ of rational functions in some $t_1, \dots, t_n$ over $K$. Then $M$, together with the homomorphism $K[X_1, \dots, X_n] \to M$ sending $f$ to $f(t)$, is a pair of the form of a field of fractions of $K[X_1, \dots, X_n]$.
   - (ii) If $M$ is a field of rational functions in $t_1, \dots, t_n$ over $K$ and $M^*$ is one in $t_1^*, \dots, t_n^*$ over $K$, there is exactly one ring homomorphism $M \to M^*$ fixing the elements of $K$ and sending $t_j$ to $t_j^*$ for all $j$, and it is a ring isomorphism.
4. (Derivations of a field of rational functions) Let $K$ be a differential field, $M$ a field of rational functions in $t_1, \dots, t_n$ over $K$, and $h_1, \dots, h_n \in M$. There is exactly one derivation of $M$ extending that of $K$ with $t_j' = h_j$ for all $j$. For this derivation, if $f \in K[X_1, \dots, X_n]$, then
   $$
   f(t)' = f^{\delta}(t) + \sum_{j=1}^{n} \partial_j f(t)\,h_j.
   $$
   If $n = 1$ and $f \in K[X]$, then $f(t)' = f^{\delta}(t) + f'(t)\,h_1$. If all $h_j$ belong to $K[t]$, then $K[t]$ is a differential subring of $M$.
5. (Inside a differential extension field) Let $K$ be a differential field, $L$ a differential extension field of $K$, and $u = (u_1, \dots, u_n) \in L^n$.
   - (i) If $u_j' \in K[u]$ for all $j$, then $K[u]$ is a differential subring of $L$.
   - (ii) If $u_j' \in K(u)$ for all $j$, then $K(u)$ is a differential subfield of $L$.
   - (iii) Suppose $u_1, \dots, u_n$ are algebraically independent over $K$, $M$ and its derivation are as in (4), and the isomorphism $\sigma : M \to K(u)$, $\sigma(t_j) = u_j$ of (3)(ii) satisfies $\sigma(h_j) = u_j'$ for all $j$. Then $\sigma(x') = \sigma(x)'$ for all $x \in M$.
:::

## 직관

미분체에 새 원소를 하나 들여놓는다고 합시다. 새 원소가 기존 원소들과 아무 대수적 관계도 없다면 그 미분을 무엇으로 정하든 앞뒤가 맞습니다. (4)가 그 말입니다. 새로 이사 온 사람에게는 정해진 이력이 없으므로 첫 줄을 마음대로 적을 수 있지만, 그 줄을 적고 나면 나머지는 규칙에 따라 채워지는 것과 비슷합니다.

그래서 "미분하면 $\dfrac{1}{z}$이 되는 원소"나 "미분하면 자기 자신이 되는 원소"가 필요하면 유리함수체에 그런 미분을 주어 만들 수 있습니다. 로그나 지수를 해석학의 함수로 찾아올 필요가 없습니다.

(5)는 방향이 반대입니다. 이미 큰 미분체 안에 있는 원소 $u_j$를 붙일 때는 미분을 우리가 정할 수 없고, $K(u)$가 미분에 닫혀 있는지 확인해야 합니다. 붙인 원소의 미분만 $K(u)$에 들어 있으면 충분합니다.

(2)는 "$K$와 같은 모양의 체를 품은 체"를 "정말로 $K$를 품은 체"로 바꾸는 일입니다. 분수체를 만들면 $K$의 원소 $a$ 대신 $a$에 해당하는 분수가 들어 있습니다. 그 자리의 이름표를 $a$로 바꾸어 붙이면 됩니다.

## 증명

:::idea
$K(t)$는 정역 $K[t]$의 분수들의 체이고, 유리함수체는 다항식환의 분수체와 같은 것이다. 그래서 미분은 두 단계로 만든다. 다항식환에서 $M$으로 가는 미분은 [[derivation-of-a-ring|환의 미분]]의 (4)로, 그것을 분수로 늘이는 것은 [[derivation-on-a-field-of-fractions|분수체로 늘인 미분]]의 (2)로 얻는다.
:::

:::hint
(2)에서는 $j(K)$에 속하지 않는 $M$의 원소 $y$를 $K$에 없는 새 원소로 바꾸면 됩니다. 순서쌍 $(p, y)$가 $K$의 원소가 되지 않게 $p$를 고를 수 있습니까?
:::

:::proof
**1.** $K[t]$는 대입 준동형 $K[X_1, \dots, X_n] \to E$의 상이므로 $E$의 부분환이고, 상수 다항식과 부정원의 값인 $K$의 원소와 $t_j$를 원소로 갖는다. [[derivation-on-a-field-of-fractions|분수체로 늘인 미분]]의 (3)의 앞부분을 $A = K[t]$에 쓰면 $K(t)$는 $K[t]$를 포함하는 가장 작은 부분체이다($E$의 미분은 영함수로 둔다). $K$를 포함하고 모든 $t_j$를 갖는 부분체는 $f(t)$를 모두 가지므로 $K[t]$를 포함하고, 따라서 $K(t)$를 포함한다.

$n \ge 2$이면 두 체는 모두 "$K$를 포함하고 $t_1, \dots, t_n$을 갖는 가장 작은 부분체"이다. $t_j$가 모두 대수적이면 유한 확대와 대수적 확대의 (1)의 (ii)의 두 성질을 $K(t)$가 가지므로 둘은 같다.

**2.** $Y = \{y \in M : y \notin j(K)\}$라 하고
$$
\begin{aligned}
&p = \{a \in K : \\
&\quad a = (q, y) \text{이고 } a \notin q \text{인} \\
&\quad \text{집합 } q \text{와 } y \in Y \text{가 있다}\}
\end{aligned}
$$
로 두자. 순서쌍은 두 성분을 하나로 정하므로 $a = (q, y)$인 $q$는 $a$마다 많아야 하나이다. $y \in Y$이면 $(p, y) \notin K$이다. $(p, y) \in K$라 하자. $(p, y) \in p$이면 $p$의 정의에 의해 $(p, y) \notin p$이다. $(p, y) \notin p$이면 $q = p$가 조건을 만족하므로 $(p, y) \in p$이다. 어느 쪽이든 모순이다.

$M' = K \cup \{(p, y) : y \in Y\}$로 두고, $a \in K$에서 $g(j(a)) = a$, $y \in Y$에서 $g(y) = (p, y)$로 $g : M \to M'$을 정한다. $j$가 단사이고 $(p, y) \notin K$이므로 $g$는 전단사이다. $M'$의 합과 곱을 $g(x) + g(x_1) = g(x + x_1)$, $g(x)g(x_1) = g(xx_1)$로 정하면 $M'$은 환이고 $g$는 환 동형사상이며, 확대체의 (6)에 의해 $M'$은 체이다. $a, b \in K$이면 $M'$에서 $a + b$는 $g(j(a) + j(b)) = g(j(a + b))$이므로 $K$에서의 합이고, 곱도 같다. $g(j(1)) = 1$이 $M'$의 단위원이므로 $K$는 $M'$의 부분체이다.

**3.** (i) $P = K[X_1, \dots, X_n]$은 [[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (1)에 의해 [[integral-domain|정역]]이다. $\iota_P : P \to \operatorname{Frac} P$를 [[field-of-fractions|분수체]]의 준동형이라 하자. $c$를 $\iota_P(c)$로 보내는 $K \to \operatorname{Frac} P$는 단사인 환 준동형이므로 (2)에 의해 $K$를 부분체로 갖는 체 $M$과 환 동형사상 $g : \operatorname{Frac} P \to M$으로서 $g(\iota_P(c)) = c$인 것이 있다. $t_j = g(\iota_P(X_j))$로 두자. $g \circ \iota_P$는 상수 $c$를 $c$로, $X_j$를 $t_j$로 보내므로 여러 변수의 대입 준동형의 (6)에 의해 $f$를 $f(t)$로 보낸다. 이 준동형은 단사이므로 $t_1, \dots, t_n$은 $K$ 위에서 대수적으로 독립이다. $\operatorname{Frac} P$의 원소는 $\iota_P(a)\iota_P(b)^{-1}$의 꼴이므로 $M$의 원소는 $a(t)b(t)^{-1}$의 꼴이고 $M = K(t)$이다.

$M$이 $K$ 위의 $t_1, \dots, t_n$의 유리함수체이면 $f$를 $f(t)$로 보내는 준동형은 대수적 독립에 의해 단사이고, $M = K(t)$이므로 분수체 꼴의 쌍의 조건이 성립한다.

(ii) 분수체의 보편 성질의 (5)에 의해 모든 $f \in P$에서 $f(t)$를 $f(t^*)$로 보내는 환 준동형 $M \to M^*$가 정확히 하나 있고 그것은 동형사상이다. $1$을 $1$로 보내는 환 준동형이 모든 $f(t)$를 $f(t^*)$로 보내는 것은, 여러 변수의 대입 준동형의 (6)에 의해 정확히 $K$의 원소를 고정하고 $t_j$를 $t_j^*$로 보낼 때이다.

**4.** $\varepsilon : P \to M$이 $f$를 $f(t)$로 보내는 준동형이라 하자. $c \in K$를 $c' \in M$으로 보내는 함수는 포함 함수 $K \to M$을 따르는 미분이다. [[derivation-of-a-ring|환의 미분]]의 (4)에 의해 상수 $c$를 $c'$으로, $X_j$를 $h_j$로 보내는, $\varepsilon$을 따르는 미분 $D_1 : P \to M$이 정확히 하나 있고
$$
D_1(f) = f^{\delta}(t) + \sum_{j=1}^{n} \partial_j f(t)\,h_j
$$
이다. (3)의 (i)과 분수체로 늘인 미분의 (2)를 $K$ 대신 $M$, $j$ 대신 $\varepsilon$, $\theta$는 항등함수 $M \to M$에 쓰면, 모든 $f$에서 $f(t)$를 $D_1(f)$로 보내는 $M$의 미분이 정확히 하나 있다. 이것은 $K$의 미분을 늘이고 $t_j$를 $h_j$로 보낸다. $n = 1$인 경우의 식은 환의 미분의 (5)의 (i)이다.

거꾸로 $M$의 미분 $\partial$가 $K$의 미분을 늘이고 $\partial(t_j) = h_j$이면 $\partial \circ \varepsilon$은 $\varepsilon$을 따르는 미분이고 상수 $c$를 $c'$으로, $X_j$를 $h_j$로 보내므로 $D_1$이다. 따라서 $\partial$는 위의 미분이다. $h_j \in K[t]$이면 식의 오른쪽이 $K[t]$에 속한다.

**5.** 환의 미분의 (5)의 (i)에 의해, $f \in K[X_1, \dots, X_n]$이면
$$
f(u)' = f^{\delta}(u) + \sum_{j=1}^{n} \partial_j f(u)\,u_j'
$$
이다($K$는 $L$의 미분 부분체이므로 $f^{\delta}$의 계수는 $K$에 속한다). (i)의 가정에서는 오른쪽이 $K[u]$에, (ii)의 가정에서는 $K(u)$에 속한다. (ii)는 분수체로 늘인 미분의 (3)을 $A = K[u]$에 쓴 것이다.

(iii) $x$를 $\sigma(x')$으로 보내는 함수와 $\sigma(x)'$으로 보내는 함수는 둘 다 $\sigma : M \to L$을 따르는 미분이다. 둘은 $K$의 원소와 $t_1, \dots, t_n$에서 같다. 환의 미분의 (7)의 (i)에 의해 둘이 같은 원소의 모임은 $M$의 부분체이고, $K$와 모든 $t_j$를 가지므로 (1)에 의해 $K(t) = M$이다.
:::

## 예시와 반례

:::example[로그와 지수를 닮은 원소]
$k(z)$가 표수가 $0$인 체 $k$ 위의 $z$의 유리함수체이고, $k$의 원소는 상수이며 $z' = 1$이라 합시다. $k(z)$ 위의 $t$의 유리함수체에 $t' = \dfrac{1}{z}$인 미분을 주면 $t$는 $\log z$처럼 미분됩니다. 예컨대 $(zt - z)' = t + z \cdot \dfrac{1}{z} - 1 = t$입니다.

같은 체에 $t' = t$인 미분을 주면 $t$는 $e^z$처럼 미분됩니다. 이때 $(zt - t)' = t + zt - t = zt$입니다.
:::

:::example[두 원소를 한꺼번에 붙이기]
$K$가 미분체이고 $M = K(s, t)$가 $K$ 위의 $s, t$의 유리함수체라 합시다. $s' = t$, $t' = -s$로 정하면 $(s^2 + t^2)' = 2st - 2ts = 0$입니다. 사인과 코사인이 만족하는 미분방정식의 해를 미분체 안에 만들었고, $s^2 + t^2$은 상수입니다. $s^2 + t^2$이 $1$일 필요는 없습니다.
:::

:::counterexample[대수적인 원소에 마음대로 미분을 정하려 할 때]
$K = \mathbb{Q}$이고 $\alpha = \sqrt{2}$라 합시다. $\mathbb{Q}(\alpha)$에 $\alpha' = 1$인 미분은 없습니다. 있다면 $0 = 2' = (\alpha^2)' = 2\alpha$이어야 하기 때문입니다. $\alpha$는 $\mathbb{Q}$ 위에서 대수적으로 독립이 아니므로 (4)를 쓸 수 없습니다.
:::

:::counterexample[붙인 원소의 미분이 바깥으로 나가는 경우]
$K = \mathbb{Q}$의 원소를 상수로 두고 $L$을 $\mathbb{Q}$ 위의 $s, t$의 유리함수체에 $s' = t$, $t' = 0$인 미분을 준 것이라 합시다. $\mathbb{Q}(s)$는 $L$의 부분체이지만 미분 부분체가 아닙니다. $t \in \mathbb{Q}(s)$이면 $b(s)t = a(s)$이고 $b \ne 0$인 유리수 계수 다항식 $a$, $b$가 있는데, 이것은 $s$와 $t$가 대수적으로 독립이라는 것에 어긋납니다.
:::

## 확인 질문

:::check[K 위의 t 의 유리함수체에서 t′ = 0 으로 정하면 다항식 f(t) 의 미분은 무엇인가?]
$f^{\delta}(t)$입니다. 곧 계수만 미분합니다. (4)의 식에서 $h_1 = 0$이므로 둘째 항이 없어집니다.
:::

:::check[K 위의 t 의 유리함수체에 t′ = t² 인 미분을 주면 K[t] 와 K(1/t) 은 미분에 닫혀 있는가?]
둘 다 닫혀 있습니다. $t^2 \in K[t]$이므로 (4)에 의해 $K[t]$는 미분 부분환입니다. $u = \dfrac{1}{t}$이면 $u' = -\dfrac{t^2}{t^2} = -1$이 $K$에 속하므로 $K(u)$는 (5)의 (ii)에 의해 미분 부분체입니다. 사실 $K(u) = K(t)$입니다.
:::
