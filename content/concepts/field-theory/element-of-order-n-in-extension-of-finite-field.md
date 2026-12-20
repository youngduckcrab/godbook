---
title: 유한체의 확대에서 위수가 n인 원소
title_en: Elements of Order n in an Extension of a Finite Field
aliases: [위수가 n인 원소, 1의 n제곱근의 군, element of order n, roots of X^n - 1, n-th roots of unity in a finite field]
kind: theorem
field: field-theory
msc: ["12E20", "12F05"]
level: undergrad
summary: 체의 곱셈군에서 위수가 n인 원소가 있으면 Xⁿ − 1 의 근이 정확히 그 원소의 거듭제곱 n개이고 Xⁿ − 1 이 그 근들의 일차식으로 분해되며, 이때 n·1 은 0 이 아니라는 것을 보인다. 거꾸로 n·1 이 0 이 아니고 Xⁿ − 1 이 분해되는 체에는 위수가 n인 원소가 있고, 유한체 위에서 n·1 이 0 이 아니면 그런 원소를 갖는 유한체로 넓힐 수 있다는 것을 증명한다.
requires: [set, function, finite-set, injective-surjective-bijective, subset-of-finite-set, image-of-finite-set, ring, field, integral-domain, ring-homomorphism, characteristic-of-a-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, factor-theorem-for-polynomials, formal-derivative, multiple-roots-and-derivative, finite-products-in-a-commutative-ring, product-over-a-finite-set-in-a-commutative-ring, group, subgroup, cyclic-subgroup, power-in-a-group, order-of-an-element, subfield, extension-field, splitting-field, order-of-a-finite-field, finite-multiplicative-subgroup-is-cyclic, number-of-elements-of-finite-vector-space, integers-modulo-n, ring-examples, finite-integral-domain-is-a-field]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "23장 Galois Theory, 23.3절 Applications, p.303; 22장 Finite Fields, 22.1절 Structure of a Finite Field 의 Theorem 22.10 과 Corollary 22.11, p.281; 22.2절 Polynomial Codes 의 Theorem 22.21, p.286; 22.1절 Structure of a Finite Field 의 Lemma 22.5, p.279, Theorem 22.6 의 증명, p.280; 21장 Fields, 21.1절 Extension Fields 의 Example 21.2, p.261; 4장 Cyclic Groups, 4.2절 Multiplicative Group of Complex Numbers, p.52; 찾아보기 Primitive nth root of unity"
    checked: original
    note: "출처 23.3절(p.303)은 xⁿ − 1 의 근이 그 분해체의 곱셈군의 유한 부분군을 이루므로 Corollary 22.11 에 의해 순환군이라 하고, 그 생성원을 원시 n제곱근(primitive nth root of unity)이라 부른다. 출처 4장(p.52)의 같은 이름은 복소수에서의 정의이고, 22.2절 Theorem 22.21(p.286)은 'primitive nth root of unity over Z2' 를 쓴다(출처의 찾아보기는 이 이름에 pp.52, 303 을 적는다). 이 항목은 유한체 쪽에서 이 이름을 쓰지 않고 '위수가 n인 원소'라 부른다. 이 항목의 (3)은 n·1 ≠ 0 이면 근이 서로 다르고 정확히 n개라는 것을 도함수로 보이고, (2)의 (iv)는 위수가 n인 원소가 있으면 n·1 ≠ 0 이라는 것을 같은 방법으로 보인다. 이것은 출처 22.1절의 Lemma 22.5(p.279, f(x) 가 separable 인 것은 f(x) 와 f′(x) 가 서로소일 때)와, Theorem 22.6 의 증명(p.280)이 f′(x) = −1 로 x^{pⁿ} − x 의 근이 pⁿ 개로 서로 다르다고 하는 것과 같은 발상이다. 예시 '법 2의 정수를 넓혀 위수가 3인 원소 얻기'의 ω 는 출처 Example 21.2(p.261)가 ℤ₂[x]/⟨x² + x + 1⟩ 으로 만든, 원소가 넷인 체 안의 x² + x + 1 의 근 α 와 같은 대상이다. 순환군이라는 부분은 출처 Theorem 22.10(p.281, 체의 곱셈군의 유한 부분군은 순환군)과 같은 내용이며 이 사이트의 finite-multiplicative-subgroup-is-cyclic (3)을 인용한다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$E$가 [[field|체]]이고 $n$이 자연수라 하자. 가역원의 군 $E^{\times}$는 [[field|가역원과 체]]의 것이고 체에서는 $E^{\times} = E - \{0\}$이다. 군에서의 원소의 위수 $\operatorname{ord}$는 [[order-of-an-element|원소의 위수]]의 것이고, $\langle a \rangle$와 순환군은 [[cyclic-subgroup|순환 부분군]]의 것이며, 거듭제곱 $x^k$($k \ge 0$)는 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다. $E^{\times}$의 원소 $\omega$가 군 $E^{\times}$에서 위수가 유한하고 $\operatorname{ord}(\omega) = n$일 때 $\omega$를 $E$의 **위수가 $n$인 원소**라 한다. 정수배 $n \cdot 1$과 표수 $\operatorname{char}$는 [[characteristic-of-a-ring|환의 표수]]의 것이다. 다항식환 $E[X]$, 차수, 대입한 값, 근은 [[polynomial-ring|다항식환]], [[degree-of-a-polynomial|다항식의 차수]], [[evaluation-homomorphism|대입 준동형]]의 것이고, 분해된다와 분해체는 [[splitting-field|분해체]]의 것이며, 유한집합 위의 곱 $\prod_{x \in A}$는 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 것이다.

1. ($n \cdot 1$이 $0$이 아닐 조건) $n \cdot 1 \ne 0$인 것은 정확히 $\operatorname{char} E \nmid n$일 때이다. $\operatorname{char} E = 0$이면 늘 $n \cdot 1 \ne 0$이고, $\operatorname{char} E = p$가 소수이면 $n \cdot 1 \ne 0$인 것은 정확히 $p \nmid n$일 때이다. $F$가 $E$의 부분체이면 $n \cdot 1$은 $F$에서 계산하든 $E$에서 계산하든 같고 $\operatorname{char} F = \operatorname{char} E$이다. 특히 $F$가 유한체이면 $\operatorname{char} F$는 소수이다.
2. (위수가 $n$인 원소가 있을 때) $\omega$가 $E$의 위수가 $n$인 원소이고 $G = \{x \in E : x^n = 1\}$이라 하자.
   - (i) 정수 $i$, $j$에 대하여 $\omega^i = \omega^j$인 것은 정확히 $i \equiv j \pmod n$일 때이다. 특히 $\omega^0, \omega^1, \dots, \omega^{n-1}$은 서로 다르다.
   - (ii) $G = \{\omega^i : 0 \le i \le n - 1\} = \langle \omega \rangle$이고, $G$는 원소가 정확히 $n$개인 유한집합이며 군 $E^{\times}$의 부분군이다.
   - (iii) $E[X]$에서 $X^n - 1 = \prod_{x \in G} (X - x)$이다. 따라서 $X^n - 1$은 $E$에서 분해되고, $F$가 $E$의 부분체이면 $X^n - 1 \in F[X]$는 $E$에서 분해된다.
   - (iv) $n \cdot 1 \ne 0$이다.
3. ($X^n - 1$이 분해되는 체) $n \cdot 1 \ne 0$이고 $X^n - 1$이 $E$에서 분해된다고 하자. $G = \{x \in E : x^n = 1\}$이라 하면 다음이 성립한다.
   - (i) $X^n - 1$의 일차식 분해 $X^n - 1 = a(X - c_1) \cdots (X - c_k)$에서 $a = 1$, $k = n$이고 $c_1, \dots, c_n$은 서로 다르며 $G = \{c_1, \dots, c_n\}$이다. 따라서 $G$는 원소가 정확히 $n$개이다.
   - (ii) $G$는 군 $E^{\times}$의 부분군이고 순환군이다. $E$에는 위수가 $n$인 원소가 있다.
   - (iii) $\omega \in E^{\times}$에 대하여 $\omega$의 위수가 $n$인 것은 정확히 $\omega \in G$이고 $G = \langle \omega \rangle$일 때이다.
4. (유한체의 확대) $F$가 유한체이고 $F$에서 $n \cdot 1 \ne 0$이라 하자. 그러면 유한체 $E$와 $\iota(1) = 1$인 단사인 환 준동형 $\iota : F \to E$가 있어, $\iota(F)$는 $E$의 부분체이고 $E$는 $\iota(F)$ 위에서 $X^n - 1$의 분해체이며, $E$에는 위수가 $n$인 원소가 있다.
5. (표수가 $n$을 나누면 없다) $\operatorname{char} E \mid n$이면 $E$에는 위수가 $n$인 원소가 없다. 특히 $\operatorname{char} E = p$가 소수이고 $p \mid n$이면 그렇다.
:::

:::english
Let $E$ be a field and $n$ a natural number. The multiplicative group $E^{\times} = E - \{0\}$, the order $\operatorname{ord}$ of a group element and cyclic groups $\langle a \rangle$ are those of the entries on fields, orders of elements and cyclic groups. An element $\omega \in E^{\times}$ of finite order with $\operatorname{ord}(\omega) = n$ in the group $E^{\times}$ is called an **element of order $n$** of $E$. Integer multiples $n \cdot 1$ and the characteristic are those of the entry on characteristic; polynomials, degree, values, roots, splitting and splitting fields, and products $\prod_{x \in A}$ over finite sets are those of the corresponding entries.

1. (When $n \cdot 1 \ne 0$) $n \cdot 1 \ne 0$ exactly when $\operatorname{char} E \nmid n$. If $\operatorname{char} E = 0$ then always $n \cdot 1 \ne 0$; if $\operatorname{char} E = p$ is prime then $n \cdot 1 \ne 0$ exactly when $p \nmid n$. If $F$ is a subfield of $E$, then $n \cdot 1$ is the same whether computed in $F$ or in $E$, and $\operatorname{char} F = \operatorname{char} E$. In particular the characteristic of a finite field is prime.
2. (When there is an element of order $n$) Let $\omega$ be an element of order $n$ of $E$ and $G = \{x \in E : x^n = 1\}$.
   - (i) For integers $i$, $j$, $\omega^i = \omega^j$ exactly when $i \equiv j \pmod n$. In particular $\omega^0, \dots, \omega^{n-1}$ are distinct.
   - (ii) $G = \{\omega^i : 0 \le i \le n - 1\} = \langle \omega \rangle$; $G$ is a finite set with exactly $n$ elements and a subgroup of $E^{\times}$.
   - (iii) In $E[X]$, $X^n - 1 = \prod_{x \in G}(X - x)$. Hence $X^n - 1$ splits in $E$, and if $F$ is a subfield of $E$, then $X^n - 1 \in F[X]$ splits in $E$.
   - (iv) $n \cdot 1 \ne 0$.
3. (Fields in which $X^n - 1$ splits) Suppose $n \cdot 1 \ne 0$ and $X^n - 1$ splits in $E$, and let $G = \{x \in E : x^n = 1\}$.
   - (i) In a linear factorization $X^n - 1 = a(X - c_1) \cdots (X - c_k)$ we have $a = 1$, $k = n$, the $c_1, \dots, c_n$ are distinct and $G = \{c_1, \dots, c_n\}$. Hence $G$ has exactly $n$ elements.
   - (ii) $G$ is a cyclic subgroup of $E^{\times}$, and $E$ has an element of order $n$.
   - (iii) For $\omega \in E^{\times}$, $\omega$ has order $n$ exactly when $\omega \in G$ and $G = \langle \omega \rangle$.
4. (Extensions of finite fields) Let $F$ be a finite field with $n \cdot 1 \ne 0$ in $F$. Then there are a finite field $E$ and an injective ring homomorphism $\iota : F \to E$ with $\iota(1) = 1$ such that $\iota(F)$ is a subfield of $E$, $E$ is a splitting field of $X^n - 1$ over $\iota(F)$, and $E$ has an element of order $n$.
5. (None when the characteristic divides $n$) If $\operatorname{char} E \mid n$, then $E$ has no element of order $n$. In particular this holds when $\operatorname{char} E = p$ is prime and $p \mid n$.
:::

## 직관

복소수에서는 $\exp(2\pi i/n)$이 위수가 $n$인 원소이고 그 거듭제곱이 $1$의 $n$제곱근을 모두 줍니다. 유한체에서도 위수가 $n$인 원소 $\omega$가 하나 있으면 같은 그림이 됩니다. $\omega$의 거듭제곱 $n$개는 서로 다르고 모두 $x^n = 1$을 만족하는데, 차수가 $n$인 다항식의 근은 $n$개를 넘지 못하므로 이것이 근의 전부입니다((2)).

차이는 표수입니다. 표수 $2$인 체에서는 $X^2 - 1 = (X - 1)^2$이어서 $x^2 = 1$의 근이 $1$ 하나뿐입니다. 일반적으로 $n \cdot 1 = 0$이면 $X^n - 1$의 도함수 $n \cdot X^{n-1}$이 $0$이 되어, 근이 모두 겹친 근이 됩니다. 그래서 $n \cdot 1 = 0$인 체에는 위수가 $n$인 원소가 없고((5)), 반대로 $n \cdot 1 \ne 0$이면 근이 겹치지 않아 분해되는 체에서 근이 정확히 $n$개 생기고, 그 근들의 군이 순환군이라 생성원이 위수가 $n$인 원소가 됩니다((3)).

유한체 $F$ 자체에는 위수가 $n$인 원소가 없을 수 있습니다(예: $\mathbb{Z}_2$에서 $n = 3$). 그럴 때는 $X^n - 1$의 분해체로 넓히면 되고, 그 체도 유한체입니다((4)). 부호 이론의 순환 부호와 BCH 부호는 이렇게 넓힌 체의 원소로 다항식의 근을 적습니다.

## 증명

:::idea
위수가 $n$인 원소의 거듭제곱 $n$개가 $X^n - 1$의 근을 다 채우고, 근의 개수는 차수를 넘지 못한다. 근이 겹치는지는 도함수 $n \cdot X^{n-1}$이 가른다. 근 전체가 곱셈군의 유한 부분군이므로 순환군이다.
:::

:::hint
(2)의 (iii)은 $X^n - 1$과 $\prod_{x \in G}(X - x)$가 둘 다 차수 $n$인 모닉 다항식이라 그 차가 $0$이거나 차수가 $n - 1$ 이하이고, $G$의 $n$개 점에서 $0$이라는 것으로 보인다.
:::

:::hint
(2)의 (iv)는 귀류로 한다. $n \cdot 1 = 0$이면 $1$이 $X^n - 1$의 중근인데, (iii)의 곱에서 $X - 1$을 떼어 낸 나머지 곱은 $1$에서 $0$이 아니다.
:::

:::proof
**쓰는 사실.** [[order-of-an-element|원소의 위수]]를 "위수 항목", [[characteristic-of-a-ring|환의 표수]]를 "표수 항목", [[polynomial-ring|다항식환]]을 "다항식환 항목", [[degree-of-a-polynomial|다항식의 차수]]를 "차수 항목", [[evaluation-homomorphism|대입 준동형]]을 "대입 항목", [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]를 "인수 정리 항목", [[formal-derivative|형식적 도함수]]를 "도함수 항목", [[multiple-roots-and-derivative|중근과 도함수]]를 "중근 항목", [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]을 "곱 항목", [[splitting-field|분해체]]를 "분해체 항목", [[finite-multiplicative-subgroup-is-cyclic|체의 곱셈군의 유한 부분군은 순환군이다]]를 "순환 항목"으로 줄여 부르고 그 번호로 인용한다. 체는 [[integral-domain|정역]]이므로([[field|체]]의 (3)) 다항식환 $E[X]$도 정역이다(차수 항목의 (6)). 다항식 $X^n - 1$은 차수 항목의 (2), (3)에 의해 차수가 $n$인 모닉 다항식이다.

**보조 사실 (가).** $E[X]$에서 $(X^n - 1)' = n \cdot X^{n-1}$이고, 모든 $c \in E$에서 $(X^n - 1)'(c) = (n \cdot 1)\,c^{n-1}$이다. 도함수 항목의 (2)에 의해 $(X^n)' = n \cdot X^{n-1}$이고, 도함수 항목의 (1)에 의해 상수 다항식 $1$의 도함수는 $0$이므로 앞 등식이 나온다. 표수 항목의 (1)을 환 $E[X]$에 쓰면 $n \cdot X^{n-1} = (n \cdot 1)X^{n-1}$이고, 다항식환 항목의 (3)의 (i)에 의해 $\kappa$가 $1$을 $1$로 보내는 환 준동형이므로 $E[X]$의 $n \cdot 1$은 상수 다항식 $\kappa(n \cdot 1)$이다. 대입 항목의 (1), (2)에 의해 그 $c$에서의 값은 $(n \cdot 1)c^{n-1}$이다.

**1의 증명.** 첫 문장은 표수 항목의 (1)이다. $\operatorname{char} E = 0$이면 $0 \mid n$은 $n = 0$일 때뿐인데 $n$이 자연수이므로 $0 \nmid n$이다. 소수 $p$인 경우는 첫 문장 그대로이다. $F$가 $E$의 부분체이면 $F$는 $1 \in F$인 부분환이므로 정수배는 같은 덧셈으로 계산되고, 표수 항목의 (5)의 (iii)에 의해 $\operatorname{char} F = \operatorname{char} E$이다. 마지막 문장은 [[order-of-a-finite-field|유한체의 원소 개수]]의 (1)이다.

**2의 증명.** (i) 위수 항목의 (3)이다. $0 \le i < j \le n - 1$이면 $0 < j - i < n$이므로 $n \nmid j - i$이고, $\omega^i \ne \omega^j$이다.

(ii) $0 \le i \le n - 1$이면 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (iii)에 의해 $(\omega^i)^n = (\omega^n)^i = 1^i = 1$이므로 $\omega^i \in G$이다. $H = \{\omega^i : 0 \le i \le n - 1\}$이라 하면 (i)에 의해 $i$에 $\omega^i$를 대응시키는 함수 $\{0, \dots, n - 1\} \to H$는 전단사이므로 $H$는 원소가 $n$개이다. 한편 $G$는 다항식 $X^n - 1 \ne 0$의 $E$ 안의 근 전체의 집합이므로(대입 항목의 (1), (2)) 인수 정리 항목의 (4)에 의해 원소가 $n$개 이하인 유한집합이다. $H \subseteq G$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $n = |H| \le |G| \le n$, 곧 $|G| = n$이고, 같은 항목의 (2)에 의해 $H = G$이다. 지수가 $0$ 이상이면 군 $E^{\times}$의 거듭제곱은 환 $E$의 거듭제곱과 같다([[power-in-a-group|군의 거듭제곱]]의 (5), [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (8)). 순환 부분군의 정의에 의해 $\langle \omega \rangle$의 원소는 군의 거듭제곱 $\omega^k$(정수 $k$)이고, $k$를 $n$으로 나눈 나머지 $i$에서 $\omega^k = \omega^i$이므로 $\langle \omega \rangle = H$이다. 순환군 $\langle \omega \rangle$는 $E^{\times}$의 부분군이다.

(iii) $P = \prod_{x \in G}(X - x)$라 하자. 곱 항목의 (10)의 (i)에 의해 $P$는 차수가 $|G| = n$인 모닉 다항식이다. $D = (X^n - 1) - P$라 하면 두 다항식의 $n$차 계수가 둘 다 $1$이고 $n$보다 큰 차수의 계수가 $0$이므로, 다항식환 항목의 (2)에 의해 $D$는 $k \ge n$인 모든 $k$에서 $\operatorname{coef}_k(D) = 0$이고, 차수 항목의 (1)에 의해 $0$이거나 차수가 $n - 1$ 이하이다. 모든 $x \in G$에서 $D(x) = (x^n - 1) - P(x) = 0 - 0 = 0$이다(대입 항목의 (2), 곱 항목의 (10)의 (iii)). $G$는 원소가 $n$개이므로 인수 정리 항목의 (5)를 $n - 1$, $D$, $0$에 쓰면 $D = 0$이다. 따라서 $X^n - 1 = P$이다. $G$의 나열 $h : \{1, \dots, n\} \to G$를 잡으면 곱의 정의에 의해 $P = (X - h(1)) \cdots (X - h(n))$이므로 이것은 일차식 분해이고, $X^n - 1$은 $E$에서 분해된다. $F$가 부분체이면 $X^n - 1 \in F[X]$를 $E[X]$의 원소로 보고 말하는 것이므로 같다(분해체 항목의 정의).

(iv) $n \cdot 1 = 0$이라 하자. 보조 사실 (가)에 의해 $(X^n - 1)'(1) = 0$이고, $1^n - 1 = 0$이므로 중근 항목의 (2)에 의해 $1$은 $X^n - 1$의 중근, 곧 $E[X]$에서 $(X - 1)^2 \mid X^n - 1$이다. (ii)에 의해 $1 = \omega^0 \in G$이므로 곱 항목의 (6)의 (iii)과 (iii)에 의해
$$
\begin{gathered}
X^n - 1 = Q\,(X - 1), \\
Q = \prod_{x \in G - \{1\}} (X - x)
\end{gathered}
$$
이다. $(X - 1)^2 u = Q(X - 1)$인 $u$가 있으므로 $\bigl((X - 1)u - Q\bigr)(X - 1) = 0$이고, $E[X]$가 정역이며 $X - 1 \ne 0$이므로 $Q = (X - 1)u$이다. 대입 항목의 (2)에 의해 $Q(1) = (1 - 1)u(1) = 0$이다. 그런데 곱 항목의 (10)의 (ii)에 의해 $Q(1) = \prod_{x \in G - \{1\}}(1 - x)$이고, $x \ne 1$이면 $1 - x \ne 0$이므로 곱 항목의 (8)에 의해 $Q(1) \ne 0$이다($G - \{1\}$이 공집합이면 빈 곱 $1$이다). 모순이므로 $n \cdot 1 \ne 0$이다.

**3의 증명.** (i) 분해체 항목의 (1)의 (i)에 의해 $k = \deg(X^n - 1) = n$이고 $a$는 최고차계수 $1$이다. 분해체 항목의 (1)의 (ii)에 의해 $G = \{c_1, \dots, c_n\}$이다. $k \ne l$이고 $c_k = c_l = c$라 하자. 곱 항목의 (2)의 (i)에 의해 $X^n - 1 = \prod_{j \in \{1, \dots, n\}}(X - c_j)$이고, 곱 항목의 (6)의 (ii)를 $\{k, l\}$에, (6)의 (iii)과 (1)의 (iii)을 $\{k, l\}$에 쓰면
$$
\begin{gathered}
X^n - 1 = (X - c)(X - c)\, h, \\
h = \prod_{j \in \{1, \dots, n\} - \{k, l\}} (X - c_j)
\end{gathered}
$$
이다. 곧 $c$는 $X^n - 1$의 중근이고, 중근 항목의 (1)과 보조 사실 (가)에 의해 $(n \cdot 1)c^{n-1} = 0$이다. $c^n = 1$이므로 $c \ne 0$이고 $c^{n-1} \ne 0$이며, $n \cdot 1 \ne 0$이므로 체에서 그 곱은 $0$이 아니다. 모순이므로 $c_1, \dots, c_n$은 서로 다르고, $j$에 $c_j$를 대응시키는 함수는 $\{1, \dots, n\}$에서 $G$로의 전단사이다.

(ii) $x \in G$이면 $x^n = 1$이므로 $x \ne 0$, 곧 $G \subseteq E^{\times}$이다. $1 \in G$이고, $x, y \in G$이면 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (iv)에 의해 $(xy)^n = x^n y^n = 1$이며, $x^{-1}$에 대해서는 $(x^{-1})^n x^n = (x^{-1}x)^n = 1$에서 $(x^{-1})^n = 1$이다. 따라서 $G$는 $E^{\times}$의 부분군이고 (i)에 의해 유한집합이다. 순환 항목의 (3)에 의해 $G = \langle \omega \rangle$인 $\omega \in G$가 있고 $\operatorname{ord}(\omega) = |G| = n$이다.

(iii) $\omega$의 위수가 $n$이면 (2)의 (ii)에 의해 $\omega \in G$이고 $G = \langle \omega \rangle$이다. 거꾸로 $\omega \in G$이고 $G = \langle \omega \rangle$이면 순환 항목의 (3)의 마지막 문장에 의해 $\operatorname{ord}(\omega) = |G| = n$이다.

**4의 증명.** $X^n - 1 \in F[X]$는 영다항식이 아니고 차수가 $n \ge 1$이다. 분해체 항목의 (10)에 의해 체 $E$와 $\iota(1) = 1$인 단사인 환 준동형 $\iota : F \to E$가 있어 $\iota(F)$는 $E$의 부분체이고 $E$는 $\iota(F)$ 위에서 $(X^n - 1)^{\iota}$의 분해체이다. 대입 항목의 (3)에 의해 $(X^n - 1)^{\iota} = X^n - \iota(1) = X^n - 1$이다. 분해체의 정의에 의해 $X^n - 1$은 $E$에서 분해된다.

$E$가 유한체임: $\iota(F)$는 유한집합 $F$의 상이므로 유한집합이다([[image-of-finite-set|유한집합의 상]]). 분해체 항목의 (6)의 (iii)에 의해 $E$는 $\iota(F)$의 유한 확대, 곧 $\iota(F)$ 위의 유한차원 벡터공간이므로 [[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (3)에 의해 $E$는 유한집합이다.

$E$에서 $n \cdot 1 \ne 0$임: 표수 항목의 (5)의 (ii)에 의해 $\operatorname{char} E = \operatorname{char} F$이므로 (1)에 의해 $E$에서도 $n \cdot 1 \ne 0$이다. 이제 (3)의 (ii)에 의해 $E$에는 위수가 $n$인 원소가 있다.

**5의 증명.** $\operatorname{char} E \mid n$이면 (1)에 의해 $n \cdot 1 = 0$이다. 위수가 $n$인 원소가 있다면 (2)의 (iv)에 의해 $n \cdot 1 \ne 0$이어야 하므로 그런 원소는 없다.
:::

## 예시와 반례

:::example[법 7의 정수에서 위수가 3인 원소]
$\mathbb{Z}_7$은 체이다([[finite-integral-domain-is-a-field|유한 정역은 체이다]], [[integers-modulo-n|법 n의 정수]]). $[2]$의 거듭제곱은 $[2]^1 = [2]$, $[2]^2 = [4]$, $[2]^3 = [8] = [1]$이므로 $[2]$는 위수가 $3$인 원소이다. (2)에 의해 $x^3 = [1]$의 근은 정확히 $[1], [2], [4]$이고, $\mathbb{Z}_7[X]$에서
$$
\begin{aligned}
X^3 - 1 = {} & (X - [1]) \\
& (X - [2])(X - [4])
\end{aligned}
$$
이다. 실제로 $(X - [2])(X - [4]) = X^2 - [6]X + [8] = X^2 + X + [1]$이고 여기에 $X - [1]$을 곱하면 $X^3 - [1]$이다. 이 경우는 넓힐 필요 없이 $E = \mathbb{Z}_7$이다.
:::

:::example[법 2의 정수를 넓혀 위수가 3인 원소 얻기]
$\mathbb{Z}_2$에서 $3 \cdot [1] = [1] \ne [0]$이므로 (4)에 의해 위수가 $3$인 원소를 갖는 유한체 $E$와 $\iota : \mathbb{Z}_2 \to E$가 있다. $\mathbb{Z}_2^{\times} = \{[1]\}$이므로 $\mathbb{Z}_2$ 자신에는 위수가 $3$인 원소가 없다. $\mathbb{Z}_2[X]$에서 $X^3 - 1 = (X + [1])(X^2 + X + [1])$이고(곱하면 $X^3 + [2]X^2 + [2]X + [1] = X^3 + [1]$), $X^2 + X + [1]$은 $[0]$, $[1]$에서 값이 $[1]$이어서 $\mathbb{Z}_2$ 안에 근이 없다. $E$ 안에서는 $X^3 - 1$이 분해되므로 $X^2 + X + 1$의 근 $\omega$가 있고, $\omega^3 - 1 = (\omega - 1)(\omega^2 + \omega + 1) = 0$, $\omega \ne 1$(값 $1 + 1 + 1 = 1 \ne 0$)이므로 [[order-of-an-element|원소의 위수]]의 (2)에 의해 $\operatorname{ord}(\omega)$는 $3$을 나누고 $1$이 아니어서 $3$이다. 이 $\omega$로 $x^3 = 1$의 근은 $1, \omega, \omega^2$이다.
:::

:::counterexample[표수 2인 체에서 위수가 2인 원소]
표수가 $2$인 체 $E$에서는 $2 \cdot 1 = 0$이므로 (5)에 의해 위수가 $2$인 원소가 없다. 직접 보면 $x^2 = 1$이면 $(x - 1)^2 = x^2 - 2 \cdot x + 1 = x^2 + 1 = 1 + 1 = 0$이므로 $x = 1$이고, $x^2 = 1$의 근은 $1$ 하나뿐이다. $X^2 - 1 = (X - 1)^2$은 분해되지만 근이 겹친다. "$X^n - 1$이 분해되는 체에는 위수가 $n$인 원소가 있다"는 $n \cdot 1 \ne 0$이라는 가정 없이는 거짓이다.
:::

## 확인 질문

:::check[$n = 1$이면 위수가 $1$인 원소는 무엇이고, 어느 체에나 있는가?]
$1$ 하나뿐이고 어느 체에나 있다([[order-of-an-element|원소의 위수]]의 (1)). (1)에 의해 $1 \cdot 1 = 1 \ne 0$이므로 (5)와도 어긋나지 않는다.
:::

:::check[$\mathbb{Z}_3$을 넓힌 유한체에 위수가 $8$인 원소가 있을 수 있는가? 위수가 $6$인 원소는?]
위수가 $8$인 원소는 있을 수 있다. $\operatorname{char} \mathbb{Z}_3 = 3$이고 $3 \nmid 8$이므로 (1)에 의해 $8 \cdot [1] \ne [0]$이고, (4)에 의해 그런 원소를 갖는 유한체가 있다. 위수가 $6$인 원소는 표수가 $3$인 어느 체에도 없다. 확대체의 표수는 $3$이고((1)) $3 \mid 6$이므로 (5)에 의해서이다.
:::

:::check[$\omega$의 위수가 $n$이면 $\omega^i$($0 \le i \le n - 1$)도 모두 위수가 $n$인가?]
아니다. 예를 들어 $i = 0$이면 $\omega^0 = 1$의 위수는 $1$이다. (3)의 (iii)에 의해 $\omega^i$의 위수가 $n$인 것은 정확히 $\omega^i$가 $G$를 생성할 때이다.
:::
