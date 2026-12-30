---
title: 분수체로 늘인 미분
title_en: Extending a Derivation to the Field of Fractions
aliases: [분수체의 미분, 미분의 분수체로의 확장, 몫의 법칙, extension of a derivation to the field of fractions, quotient rule]
kind: theorem
field: field-theory
msc: ["12H05"]
level: undergrad
summary: 정역의 미분은 몫의 법칙으로 분수체에 하나로 늘어난다. 미분체 안에서는, 부분환의 원소를 미분한 것이 그 분수들의 체에 들어 있으면 그 분수들의 체가 미분 부분체이다.
requires: [derivation-of-a-ring, integral-domain, subfield, ring-homomorphism, field-of-fractions, universal-property-of-field-of-fractions, ring-of-fractions, universal-property-of-the-ring-of-fractions, polynomial-ring, formal-derivative]
proof: full
sources:
  - ref: dyckerhoff-inverse-differential-galois
    loc: "2절 Basic Picard-Vessiot theory, p.3"
    checked: original
    note: "출처는 미분이 몫의 법칙으로 국소화에 늘어난다는 것을 증명 없이 적는다. 이 항목은 환의 미분의 (6)을 분수체 꼴의 쌍으로 옮겨 증명한다."
  - ref: mathlib4-differential-fields
    loc: "Mathlib/RingTheory/Derivation/Basic.lean:498–503 (leibniz_inv, leibniz_div)"
    checked: original
    note: "체의 미분에 대한 역원과 몫의 식이다. (1)의 식은 이것과 같다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 표수와 0 이 아니라는 가정이 빠진 설명 문장, 출처의 쪽수를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
미분, 미분환, 미분체, 미분 부분환, 미분 부분체, 준동형을 따르는 미분은 [[derivation-of-a-ring|환의 미분]]의 것이고, 부분체는 [[subfield|부분체]]의 뜻이다. $D$가 [[integral-domain|정역]]이고 $(K, j)$가 [[universal-property-of-field-of-fractions|분수체의 보편 성질]]의 (4)의 뜻에서 $D$의 분수체 꼴의 쌍이라 하자. 곧 $K$는 체이고 $j : D \to K$는 단사인 [[ring-homomorphism|환 준동형]]이며, $K$의 모든 원소가 $a, b \in D$, $b \ne 0$에 대하여 $j(a)j(b)^{-1}$의 꼴이다. [[field-of-fractions|분수체]] $\operatorname{Frac} D$와 $\iota_D$가 그런 쌍이다.

1. (늘이기) $D$가 미분환이면, 모든 $a \in D$에서 $j(a)' = j(a')$인 $K$의 미분이 정확히 하나 있다. 이 미분에서 $a, b \in D$이고 $b \ne 0$이면
   $$
   \begin{aligned}
   &\bigl(j(a)j(b)^{-1}\bigr)' \\
   &\quad = j(a'b - ab')\,j(b)^{-2}
   \end{aligned}
   $$
   이다.
2. (준동형을 따르는 미분) $B$가 단위원을 갖는 가환환이고 $\theta : K \to B$가 $\theta(1) = 1$인 환 준동형이며 $\partial : D \to B$가 $\theta \circ j$를 따르는 미분이라 하자. 모든 $a \in D$에서 $\tilde{\partial}(j(a)) = \partial(a)$인, $\theta$를 따르는 미분 $\tilde{\partial} : K \to B$가 정확히 하나 있다. 특히 $\theta$를 따르는 두 미분 $K \to B$가 $j(D)$에서 같으면 둘은 같다.
3. (미분체 안의 분수체) $E$가 미분체이고 $A$가 $1 \in A$인 $E$의 부분환이며 $Q = \{ab^{-1} : a, b \in A,\ b \ne 0\}$이라 하자. $Q$는 $A$를 포함하는 $E$의 부분체 가운데 가장 작은 것이다. 모든 $a \in A$에서 $a' \in Q$이면 $Q$는 $E$의 미분 부분체이다. 특히 $A$가 $E$의 미분 부분환이면 $Q$는 $E$의 미분 부분체이다.
:::

:::english
Derivations, differential rings and fields, differential subrings and subfields, and derivations along a homomorphism are those of derivations of a ring. Let $D$ be an integral domain and let $(K, j)$ be a pair of the form of a field of fractions of $D$: $K$ is a field, $j : D \to K$ is an injective ring homomorphism, and every element of $K$ has the form $j(a)j(b)^{-1}$ with $a, b \in D$, $b \ne 0$. The field of fractions $\operatorname{Frac} D$ with $\iota_D$ is such a pair.

1. (Extension) If $D$ is a differential ring, there is exactly one derivation of $K$ with $j(a)' = j(a')$ for all $a \in D$. For this derivation, if $a, b \in D$ and $b \ne 0$, then
   $$
   \begin{aligned}
   &\bigl(j(a)j(b)^{-1}\bigr)' \\
   &\quad = j(a'b - ab')\,j(b)^{-2}.
   \end{aligned}
   $$
2. (Derivations along a homomorphism) Let $B$ be a commutative ring with unity, $\theta : K \to B$ a ring homomorphism with $\theta(1) = 1$, and $\partial : D \to B$ a derivation along $\theta \circ j$. There is exactly one derivation $\tilde{\partial} : K \to B$ along $\theta$ with $\tilde{\partial}(j(a)) = \partial(a)$ for all $a \in D$. In particular two derivations $K \to B$ along $\theta$ that agree on $j(D)$ are equal.
3. (Fields of fractions inside a differential field) Let $E$ be a differential field, $A$ a subring of $E$ with $1 \in A$, and $Q = \{ab^{-1} : a, b \in A,\ b \ne 0\}$. Then $Q$ is the smallest subfield of $E$ containing $A$. If $a' \in Q$ for all $a \in A$, then $Q$ is a differential subfield of $E$. In particular, if $A$ is a differential subring of $E$, then $Q$ is a differential subfield of $E$.
:::

## 직관

분수를 미분하는 데 새 약속은 필요하지 않습니다. $q = \dfrac{a}{b}$이면 $a = qb$이고, 곱의 법칙은 $a' = q'b + qb'$을 줍니다. 이 식을 $q'$에 대해 풀면 몫의 법칙입니다. 분자와 분모의 미분을 알면 분수의 미분은 이미 정해져 있습니다.

확인할 것은 같은 분수를 다른 분자와 분모로 적어도 답이 같다는 것입니다. $\dfrac{1}{2}$과 $\dfrac{3}{6}$에 같은 규칙을 써서 다른 답이 나오면 규칙이 아닙니다. 그 확인은 [[derivation-of-a-ring|환의 미분]]의 (6)에서 분수환에 대해 했고, 여기서는 그것을 분수체로 옮깁니다.

(3)은 이미 큰 미분체가 있을 때 쓰는 판정법입니다. 분수를 하나하나 미분해 볼 필요 없이, 분자와 분모로 쓰는 원소들의 미분만 살피면 됩니다. 이때 그 미분이 $A$에 남을 필요는 없고 분수들의 체 $Q$에 들어 있으면 충분합니다.

## 증명

:::idea
$0$이 아닌 원소 전체를 분모로 하는 분수환은 $K$와 동형이다. 그 동형사상으로 환의 미분의 (6)을 옮기면 (2)이고, (1)은 $\theta$가 항등함수인 경우이다. (3)은 미분이 $Q$에 남는 원소들의 모임이 부분체라는 것을 쓴다.
:::

:::hint
(3)에서 $\{x \in Q : x' \in Q\}$가 어떤 집합인지 먼저 보세요. 이것이 부분체이고 $A$를 포함하면 무엇이 따라 나옵니까?
:::

:::proof
**2.** $S = D - \{0\}$이라 하자. $D$가 정역이므로 $S$는 곱셈에 닫힌 집합이고 $0 \notin S$이다. 분수환 $S^{-1}D$와 $\lambda_S$는 [[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 것이다. $j$가 단사이므로 $s \in S$이면 $j(s) \ne 0$은 $K$의 가역원이다. $K$의 모든 원소가 $j(a)j(s)^{-1}$의 꼴이고, $j(a) = 0$이면 $a = 0$이라 $1 \cdot a = 0$이다. 그러므로 [[universal-property-of-the-ring-of-fractions|분수환의 보편 성질]]의 (2)의 (i)에 의해, $\frac{a}{s}$를 $j(a)j(s)^{-1}$로 보내는 환 동형사상 $g : S^{-1}D \to K$가 있다. $g \circ \lambda_S = j$이다.

$\psi = \theta \circ g$로 두면 $\psi \circ \lambda_S = \theta \circ j$이다. [[derivation-of-a-ring|환의 미분]]의 (6)의 (i)에 의해 $D_1\bigl(\frac{a}{1}\bigr) = \partial(a)$인, $\psi$를 따르는 미분 $D_1 : S^{-1}D \to B$가 정확히 하나 있다. $\tilde{\partial} = D_1 \circ g^{-1}$로 두자. $x, y \in K$이고 $u = g^{-1}(x)$, $v = g^{-1}(y)$이면 $\psi(u) = \theta(x)$, $\psi(v) = \theta(y)$이므로
$$
\begin{aligned}
\tilde{\partial}(xy) &= D_1(uv) \\
&= \theta(x)\tilde{\partial}(y) + \theta(y)\tilde{\partial}(x)
\end{aligned}
$$
이고, $\tilde{\partial}$은 합을 합으로 보낸다. $\tilde{\partial}(j(a)) = D_1\bigl(\frac{a}{1}\bigr) = \partial(a)$이다.

$\tilde{\partial}$이 조건을 만족하는 미분이면 $\tilde{\partial} \circ g$는 $\psi$를 따르고 $\frac{a}{1}$을 $\partial(a)$로 보내므로 $D_1$이다. 따라서 $\tilde{\partial}$은 하나뿐이다. $\theta$를 따르는 미분 $K \to B$를 $j$와 합성하면 $\theta \circ j$를 따르는 미분이므로 마지막 주장은 하나뿐이라는 것에서 나온다.

**1.** (2)를 $B = K$, $\theta$는 항등함수, $\partial(a) = j(a')$으로 쓴다. $j$가 준동형이므로 $\partial(ab) = j(a)j(b') + j(b)j(a')$이고 $\partial$은 $j$를 따르는 미분이다. 식은 환의 미분의 (2)의 (ii)이다.

**3.** 포함 함수 $A \to E$는 단사인 환 준동형이고, 체의 부분환인 $A$는 정역이다. 분수체의 보편 성질의 (6)을 이 준동형에 쓰면 $Q$는 $A$를 포함하는 $E$의 부분체이고, $A$를 포함하는 모든 부분체에 포함된다.

모든 $a \in A$에서 $a' \in Q$라 하자. 환의 미분의 (7)의 (ii)에 의해 $\{x \in Q : x' \in Q\}$는 $E$의 부분체이고, $A$를 포함하므로 $Q$를 포함한다. 곧 $Q$는 미분 부분체이다. $A$가 미분 부분환이면 $a' \in A \subseteq Q$이다.
:::

## 예시와 반례

:::example[유리함수의 미분]
$k$가 체이고 [[polynomial-ring|다항식환]] $D = k[X]$에 $f$를 [[formal-derivative|형식적 도함수]] $f'$으로 보내는 미분을 줍시다. (1)에 의해 이 미분은 $\operatorname{Frac} k[X]$로 하나로 늘어납니다. 예컨대
$$
\Bigl(\frac{X}{X^2 + 1}\Bigr)' = \frac{1 - X^2}{(X^2 + 1)^2}
$$
입니다. 분자는 $1 \cdot (X^2 + 1) - X \cdot 2X = 1 - X^2$입니다.
:::

:::example[약분하기 전과 뒤]
같은 체에서 $\dfrac{X^2}{X} = X$입니다. 왼쪽을 몫의 법칙으로 미분하면 분자가 $2X \cdot X - X^2 \cdot 1 = X^2$이고 분모가 $X^2$이므로 $1$입니다. 오른쪽을 미분해도 $1$입니다.
:::

:::example[부분환이 미분으로 닫히지 않아도 되는 경우]
$E = \operatorname{Frac} \mathbb{Q}[X]$에 $X' = 1$인 위의 미분을 주고 $\mathbb{Q}[X]$를 $E$의 부분환으로 봅시다. $X^2$과 $X^3$의 유리수 계수 다항식으로 쓰이는 원소 전체를 $A$라 하면, $A$는 일차항의 계수가 $0$인 다항식 전체입니다. $(X^2)' = 2X$는 $A$에 속하지 않으므로 $A$는 미분 부분환이 아닙니다.

그러나 $X = X^3(X^2)^{-1}$이므로 $A$의 분수들의 체 $Q$는 $X$를 원소로 갖고, $Q = E$입니다. $A$의 원소의 미분은 당연히 $Q$에 속합니다. (3)이 요구하는 것은 이 소속뿐입니다.
:::

:::counterexample[미분이 분수들의 체를 벗어나는 부분환]
$E = \operatorname{Frac} \mathbb{Q}[X]$에 $X' = 1$인 미분을 주고, $X^2$의 유리수 계수 다항식으로 쓰이는 원소 전체를 $A$라 합시다. $(X^2)' = 2X$입니다. $A$의 분수들의 체 $Q$의 원소는 모두 $X$를 $-X$로 보내는 $E$의 자기동형에서 움직이지 않지만 $2X$는 $-2X$로 움직입니다. 그러므로 $2X \notin Q$이고 $Q$는 미분 부분체가 아닙니다.
:::

## 확인 질문

:::check[정역 D 의 미분이 영함수이면 분수체로 늘인 미분은 무엇인가?]
영함수입니다. (1)의 식에서 $a' = b' = 0$이면 분자가 $0$입니다. 영함수가 조건을 만족하는 미분이고 그런 미분은 하나뿐이라고 말해도 됩니다.
:::

:::check[분수 q 의 분자와 분모에 같은 원소 c ≠ 0 을 곱하면 몫의 법칙의 결과가 바뀌는가?]
바뀌지 않습니다. 분자가 $(ac)'bc - ac(bc)' = c^2(a'b - ab') + (abcc' - abcc') = c^2(a'b - ab')$이 되고, 분모는 $c^2b^2$이 되어 $c^2$이 지워집니다.
:::
