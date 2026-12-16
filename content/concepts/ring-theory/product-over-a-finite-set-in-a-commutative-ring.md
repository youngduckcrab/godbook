---
title: 가환환 값의 유한집합 위의 곱
title_en: Product over a Finite Set with Values in a Commutative Ring
aliases: [유한집합 위의 곱 (가환환), 첨자 집합 위의 곱, 곱 기호, product over a finite set in a commutative ring, product indexed by a finite set]
kind: definition
field: ring-theory
msc: ["13A99", "05A99"]
level: undergrad
summary: 단위원을 갖는 가환환 R 과 유한집합 A 에 대하여 A 에서 R 로의 함수 f 의 곱 ∏_{x∈A} f(x) 를 {1, …, n} 에서 A 로의 전단사로 늘어놓은 열의 곱으로 정의하고, 그 값이 늘어놓는 차례에 무관하다는 것, 정수의 집합 위의 곱과 같다는 것, 전단사로 옮기기, 항별 곱, 환 준동형과 부분환, 서로소인 합집합과 조각으로 나누어 곱하기, 정역에서 곱이 0 일 조건, 각 값이 곱을 나눈다는 것, 그리고 다항식환에서 일차식 X − c(x) 들의 곱이 차수 |A| 인 모닉 다항식이고 정역이면 그 근이 정확히 c(x) 들이라는 것을 증명한다.
requires: [set, set-operations, function, injective-surjective-bijective, inverse-function, function-composition, composition-preserves-injectivity-and-surjectivity, finite-set, mathematical-induction, adding-or-removing-an-element, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, recursion-theorem, ring, ring-examples, subring, integral-domain, ring-homomorphism, finite-product, product-over-a-finite-set, finite-products-in-a-commutative-ring, rearranging-finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "23.2절, Theorem 23.19 의 증명 (3) ⇒ (1) (p.299); 17.5절 Exercises, 연습문제 11, 24 (p.221)"
    checked: original
    note: "출처는 체의 원소에 걸친 곱을 정의 없이 쓴다. Theorem 23.19 의 증명(p.299)은 군 G 의 작용으로 얻은 서로 다른 근 α₁, …, α_n 으로 g(x) = ∏_{i=1}^n (x − α_i) 를 만들고 'Any automorphism σ in G permutes the factors of g(x) since it permutes these roots; hence, when σ acts on g(x), it must fix the coefficients of g(x)' 라고 적는데, 이 문장이 쓰는 두 사실은 (10)의 (ii)(계수를 옮긴 곱)와 (3)(전단사로 옮겨도 곱이 같다)이다. 예시 '법 3 의 정수 전체에 걸친 일차식의 곱'은 연습문제 17.24(p.221)의 x^p − x = x(x − 1)(x − 2) ⋯ (x − (p − 1)) 의 p = 3 경우와 같은 식이다. 반례 '법 6 의 정수에서 두 일차식의 곱' 의 X² + X 는 연습문제 17.11(p.221) 'Prove or disprove: There exists a polynomial p(x) in Z6[x] of degree n with more than n distinct zeros.' 의 답이 되는 예이다."
  - ref: leinster-galois-theory
    loc: "3.3절 Irreducible polynomials, Digression 3.3.17 (p.48)"
    checked: original
    note: "출처는 원분다항식을 Φ_n(t) = ∏_ζ (t − ζ) 로 적고 'the product runs over all primitive nth roots of unity ζ' 라고 하여, 번호가 붙지 않은 유한집합 위의 곱을 정의 없이 쓴다."
  - ref: mathlib4-cyclotomic
    loc: "Mathlib/RingTheory/Polynomial/Cyclotomic/Basic.lean 의 cyclotomic' (Basic.lean:65–66), cyclotomic'.monic (89)"
    checked: original
    note: "형식 증명 라이브러리는 원분다항식을 유한집합 primitiveRoots n R 위의 곱 ∏ μ ∈ primitiveRoots n R, (X − C μ) 로 정의하고(Basic.lean:65–66), 그것이 모닉이라는 것을 따로 증명한다(89). 유한집합 위의 곱은 그 라이브러리의 Finset.prod 이다. 모닉이라는 것은 (10)의 (i)과 같은 내용이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(데데킨트 길의 기약성 증명 통독, Φ_1·Φ_2·n = 4 경계, 앞 강의 네 줄의 word-diff)"
updated: 2026-12-16
---

:::statement
$R$이 단위원 $1$을 갖는 가환환([[ring|환]]의 뜻)이라 하자. $0$, $1$, 곱 $ab$는 [[ring|환]]의 표기이고, 원소의 열, 그 곱 $a_1 \cdots a_n$, 빈 곱 $1$, 거듭제곱 $a^k$는 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이며, 나누어떨어짐 $a \mid b$는 [[polynomial-ring|다항식환]]의 (6)의 것이다. 유한집합, "원소를 $n$개 갖는다", $\{1, \dots, n\}$은 [[finite-set]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 함수와 전단사, 역함수, 합성은 [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[inverse-function|역관계와 역함수]], [[function-composition]]의 것이고, 값으로 정한 함수는 [[recursion-theorem|재귀 정리]]의 (1)의 것이다.

**가환환 값의 유한집합 위의 곱.** $A$를 유한집합, $n = |A|$, $f : A \to R$를 함수라 하자. 전단사 $h : \{1, \dots, n\} \to A$를 $A$의 **나열**이라 한다. 나열 $h$가 있으면 합성 $f \circ h$는 $k$번째 항이 $f(h(k))$인 $R$의 원소의 길이 $n$인 열이므로 그 곱 $f(h(1)) \cdots f(h(n))$이 정해진다($n = 0$이면 빈 곱 $1$이다). 이것을 $f$의 **나열 $h$에 대한 곱**이라 한다. 아래 (1)에 의해 이 원소는 $h$에 따라 달라지지 않는다. 이 원소를 $f$의 $A$ **위의 곱**(product over $A$)이라 하고
$$
\prod_{x \in A} f(x)
$$
로 쓴다. 곱의 첨자 $x$는 기호 안에서만 쓰는 이름이다. 함수 $f$가 $A$를 포함하는 집합 위에서 정의되어 있으면 $\prod_{x \in A} f(x)$는 $f$의 $A$로의 [[adding-or-removing-an-element|제한]]의 곱이다. "$\prod_{x \in A}(x\text{에 대한 식})$"은 $x \in A$마다 그 식의 값을 대응시키는 함수 $A \to R$(재귀 정리의 (1))의 곱이다. 가환환의 원소의 곱에 기호 $\prod$를 쓰는 것은 이 정의에서 처음이다. 정수의 집합 위의 곱 $\prod_{s \in S} s$([[product-over-a-finite-set|유한집합 위의 곱]])와는 아래 (2)의 (ii)로 맞물린다.

다음이 성립한다. 아래에서 $A$, $B$, $E$는 유한집합이고 $f$, $g$는 $A$에서 $R$로의 함수이며 $c \in R$이다.

1. (나열에 무관함, 빈 집합, 원소 하나)
   - (i) $h, h' : \{1, \dots, n\} \to A$가 둘 다 전단사이면 $f(h(1)) \cdots f(h(n)) = f(h'(1)) \cdots f(h'(n))$이다.
   - (ii) $\prod_{x \in \emptyset} f(x) = 1$이다.
   - (iii) $t$가 대상이고 $f$가 $\{t\}$에서 $R$로의 함수이면 $\prod_{x \in \{t\}} f(x) = f(t)$이다.
2. (다른 곱과의 일치)
   - (i) ($\{1, \dots, n\}$ 위의 곱) $n$이 $0$ 이상인 정수이고 $a_1, \dots, a_n$이 $R$의 원소의 열이면 $\prod_{x \in \{1, \dots, n\}} a_x = a_1 \cdots a_n$이다.
   - (ii) (정수) $R$가 [[ring-examples|환의 예]]의 환 $\mathbb{Z}$이고 $S$가 공집합이 아닌 유한한 정수의 집합이면, 이 항목의 $\prod_{x \in S} x$는 [[product-over-a-finite-set|유한집합 위의 곱]]의 $\prod_{s \in S} s$와 같다.
3. (전단사로 옮기기) $\varphi : B \to A$가 전단사이면 $|B| = |A|$이고 $\prod_{y \in B} f(\varphi(y)) = \prod_{x \in A} f(x)$이다.
4. (항별 곱)
   - (i) $\prod_{x \in A} f(x)\,g(x) = \bigl(\prod_{x \in A} f(x)\bigr)\bigl(\prod_{x \in A} g(x)\bigr)$이다.
   - (ii) 모든 $x \in A$에서 $f(x) = c$이면 $\prod_{x \in A} f(x) = c^{|A|}$이다. 특히 모든 값이 $1$이면 곱은 $1$이다.
5. (준동형과 부분환)
   - (i) $R'$이 단위원 $1'$을 갖는 가환환이고 $\psi : R \to R'$이 $\psi(1) = 1'$인 [[ring-homomorphism|환 준동형]]이면 $\psi\bigl(\prod_{x \in A} f(x)\bigr) = \prod_{x \in A} \psi(f(x))$이다.
   - (ii) $R_0$이 $1 \in R_0$인 $R$의 [[subring|부분환]]이고 모든 $x \in A$에서 $f(x) \in R_0$이면 $\prod_{x \in A} f(x) \in R_0$이고, 이 곱은 환 $R_0$에서 같은 함수로 만든 곱과 같다.
6. (서로소인 합집합과 원소 하나 떼기)
   - (i) $A \cap B = \emptyset$이면 $A \cup B$는 유한집합이고 $|A \cup B| = |A| + |B|$이며, $A \cup B$에서 $R$로의 모든 함수 $u$에 대하여 $\prod_{x \in A \cup B} u(x) = \bigl(\prod_{x \in A} u(x)\bigr)\bigl(\prod_{x \in B} u(x)\bigr)$이다.
   - (ii) $E \subseteq A$이면 $\prod_{x \in A} f(x) = \bigl(\prod_{x \in E} f(x)\bigr)\bigl(\prod_{x \in A - E} f(x)\bigr)$이다.
   - (iii) $t \in A$이면 $\prod_{x \in A} f(x) = \bigl(\prod_{x \in A - \{t\}} f(x)\bigr)\,f(t)$이다.
7. (서로소인 조각으로 나누어 곱하기) $J$가 유한집합이고 $p : A \to J$가 함수라 하자. $j \in J$마다 $A_j = \{x \in A : p(x) = j\}$로 두면($A_j$는 공집합일 수 있다)
   $$
   \prod_{x \in A} f(x) = \prod_{j \in J} \prod_{x \in A_j} f(x)
   $$
   이다. 오른쪽은 $j$에서의 값이 $\prod_{x \in A_j} f(x)$인 함수 $J \to R$의 곱이다.
8. (정역) $R$이 [[integral-domain|정역]]이면 $\prod_{x \in A} f(x) = 0$인 것은 정확히 $f(t) = 0$인 $t \in A$가 있을 때이다.
9. (각 값은 곱을 나눈다) $t \in A$이면 $R$에서 $f(t) \mid \prod_{x \in A} f(x)$이다.
10. (일차식의 곱) [[polynomial-ring|다항식환]] $R[X]$의 부정원 $X$, 상수 다항식과 읽는 약속은 그 항목의 것이고, 차수 $\deg$와 모닉은 [[degree-of-a-polynomial|다항식의 차수]]의 것이며, 대입한 값 $P(r)$, 근, 계수를 옮긴 다항식 $P^{\varphi}$는 [[evaluation-homomorphism|대입 준동형]]의 것이다. $c : A \to R$가 함수이고
    $$
    P = \prod_{x \in A} \bigl(X - c(x)\bigr) \in R[X]
    $$
    (환 $R[X]$에서의 곱)라 하자.
    - (i) $P$는 차수가 $|A|$인 모닉 다항식이다.
    - (ii) 모든 $r \in R$에서 $P(r) = \prod_{x \in A} \bigl(r - c(x)\bigr)$이다. $S$가 단위원을 갖는 가환환이고 $\varphi : R \to S$가 $1$을 $1$로 보내는 환 준동형이면 $P^{\varphi} = \prod_{x \in A} \bigl(X - \varphi(c(x))\bigr)$이다(오른쪽은 $S[X]$에서의 곱).
    - (iii) $R$이 정역이면 $P$의 $R$ 안의 근 전체의 집합은 $c$의 치역 $c(A) = \{c(x) : x \in A\}$이다.
:::

:::english
$R$ is a commutative ring with unity $1$ (in the sense of the entry on rings). The symbols $0$, $1$ and products $ab$ are as in the entry on rings; sequences of elements, their products $a_1 \cdots a_n$, the empty product $1$, and powers $a^k$ are those of the entry on finite products in a commutative ring; divisibility $a \mid b$ is that of item (6) of the entry on polynomial rings. Finite sets, "has $n$ elements", and $\{1, \dots, n\}$ are as in the entry on finite sets, and $|A|$ is the number of elements. Functions, bijections, inverse functions, and composition are as in their entries, and functions given by values are those of item (1) of the recursion theorem.

**Product over a finite set with values in a commutative ring.** Let $A$ be a finite set, $n = |A|$, and $f : A \to R$ a function. A bijection $h : \{1, \dots, n\} \to A$ is called a **listing** of $A$. Given a listing $h$, the composite $f \circ h$ is a sequence of length $n$ in $R$ whose $k$-th term is $f(h(k))$, so its product $f(h(1)) \cdots f(h(n))$ is defined (the empty product $1$ if $n = 0$); it is called the **product of $f$ for the listing $h$**. By (1) below this element does not depend on $h$. It is called the **product of $f$ over $A$** and is written
$$
\prod_{x \in A} f(x).
$$
The index $x$ is a name used only inside the symbol. If $f$ is defined on a set containing $A$, then $\prod_{x \in A} f(x)$ is the product of the restriction of $f$ to $A$. "$\prod_{x \in A}(\text{an expression in } x)$" is the product of the function $A \to R$ that assigns to each $x \in A$ the value of that expression (item (1) of the recursion theorem). This definition is the first place where the symbol $\prod$ is used for products of elements of a commutative ring. It agrees with the product $\prod_{s \in S} s$ over a set of integers (the entry on products over a finite set) by (2)(ii) below.

The following hold. Below, $A$, $B$, $E$ are finite sets, $f$, $g$ are functions from $A$ to $R$, and $c \in R$.

1. (Independence of the listing; empty set; one element)
   - (i) If $h, h' : \{1, \dots, n\} \to A$ are both bijections, then $f(h(1)) \cdots f(h(n)) = f(h'(1)) \cdots f(h'(n))$.
   - (ii) $\prod_{x \in \emptyset} f(x) = 1$.
   - (iii) If $t$ is an object and $f$ is a function from $\{t\}$ to $R$, then $\prod_{x \in \{t\}} f(x) = f(t)$.
2. (Agreement with other products)
   - (i) (Products over $\{1, \dots, n\}$) If $n$ is an integer with $n \ge 0$ and $a_1, \dots, a_n$ is a sequence in $R$, then $\prod_{x \in \{1, \dots, n\}} a_x = a_1 \cdots a_n$.
   - (ii) (Integers) If $R$ is the ring $\mathbb{Z}$ of the examples of rings and $S$ is a nonempty finite set of integers, then $\prod_{x \in S} x$ of this entry equals $\prod_{s \in S} s$ of the entry on products over a finite set.
3. (Transport by a bijection) If $\varphi : B \to A$ is a bijection, then $|B| = |A|$ and $\prod_{y \in B} f(\varphi(y)) = \prod_{x \in A} f(x)$.
4. (Termwise products)
   - (i) $\prod_{x \in A} f(x)\,g(x) = \bigl(\prod_{x \in A} f(x)\bigr)\bigl(\prod_{x \in A} g(x)\bigr)$.
   - (ii) If $f(x) = c$ for all $x \in A$, then $\prod_{x \in A} f(x) = c^{|A|}$. In particular, if all values are $1$, the product is $1$.
5. (Homomorphisms and subrings)
   - (i) If $R'$ is a commutative ring with unity $1'$ and $\psi : R \to R'$ is a ring homomorphism with $\psi(1) = 1'$, then $\psi\bigl(\prod_{x \in A} f(x)\bigr) = \prod_{x \in A} \psi(f(x))$.
   - (ii) If $R_0$ is a subring of $R$ with $1 \in R_0$ and $f(x) \in R_0$ for all $x \in A$, then $\prod_{x \in A} f(x) \in R_0$, and this product equals the product of the same function computed in the ring $R_0$.
6. (Disjoint unions; removing one element)
   - (i) If $A \cap B = \emptyset$, then $A \cup B$ is finite, $|A \cup B| = |A| + |B|$, and for every function $u$ from $A \cup B$ to $R$ we have $\prod_{x \in A \cup B} u(x) = \bigl(\prod_{x \in A} u(x)\bigr)\bigl(\prod_{x \in B} u(x)\bigr)$.
   - (ii) If $E \subseteq A$, then $\prod_{x \in A} f(x) = \bigl(\prod_{x \in E} f(x)\bigr)\bigl(\prod_{x \in A - E} f(x)\bigr)$.
   - (iii) If $t \in A$, then $\prod_{x \in A} f(x) = \bigl(\prod_{x \in A - \{t\}} f(x)\bigr)\,f(t)$.
7. (Multiplying over disjoint pieces) Let $J$ be a finite set and $p : A \to J$ a function. For $j \in J$ put $A_j = \{x \in A : p(x) = j\}$ ($A_j$ may be empty). Then
   $$
   \prod_{x \in A} f(x) = \prod_{j \in J} \prod_{x \in A_j} f(x),
   $$
   where the right side is the product of the function $J \to R$ whose value at $j$ is $\prod_{x \in A_j} f(x)$.
8. (Integral domains) If $R$ is an integral domain, then $\prod_{x \in A} f(x) = 0$ if and only if there is $t \in A$ with $f(t) = 0$.
9. (Each value divides the product) If $t \in A$, then $f(t) \mid \prod_{x \in A} f(x)$ in $R$.
10. (Products of linear polynomials) The indeterminate $X$ of the polynomial ring $R[X]$ and the convention for constants are those of the entry on polynomial rings, the degree $\deg$ and monic polynomials are as in the entry on degrees, and values $P(r)$, roots, and transported polynomials $P^{\varphi}$ are as in the entry on evaluation homomorphisms. Let $c : A \to R$ be a function and let
    $$
    P = \prod_{x \in A} \bigl(X - c(x)\bigr) \in R[X]
    $$
    (the product in the ring $R[X]$).
    - (i) $P$ is a monic polynomial of degree $|A|$.
    - (ii) For every $r \in R$, $P(r) = \prod_{x \in A} \bigl(r - c(x)\bigr)$. If $S$ is a commutative ring with unity and $\varphi : R \to S$ is a ring homomorphism sending $1$ to $1$, then $P^{\varphi} = \prod_{x \in A} \bigl(X - \varphi(c(x))\bigr)$ (the product on the right taken in $S[X]$).
    - (iii) If $R$ is an integral domain, then the set of roots of $P$ in $R$ is the image $c(A) = \{c(x) : x \in A\}$ of $c$.
:::

## 직관

번호 $1, 2, \dots, n$이 붙은 원소를 곱하는 $a_1 \cdots a_n$은 이미 있습니다. 원분다항식처럼 "원시 $n$제곱근 $z$ 모두에 걸쳐 $X - z$를 곱한다"고 말하고 싶을 때는 곱할 것들에 번호가 붙어 있지 않습니다. 그럴 때는 먼저 원소에 번호를 붙여 늘어놓고 그 차례로 곱합니다. 가환환에서는 곱하는 차례를 바꾸어도 곱이 같으므로([[rearranging-finite-products-in-a-commutative-ring|가환환의 유한 곱의 재배열]]), 어떤 차례로 늘어놓든 같은 원소가 나옵니다. 그것이 (1)이고, 이 항목의 정의는 그 원소에 이름을 붙인 것입니다.

곱을 이렇게 정해 두면 "곱할 것들을 무리로 나누어 무리마다 곱한 뒤 그 결과를 곱해도 같다"는 (7)을 쓸 수 있습니다. $1$의 $n$제곱근을 위수에 따라 무리로 나누는 원분다항식의 분해가 이것을 씁니다. 무리가 비어 있으면 그 무리의 곱은 빈 곱 $1$이고, 전체에 아무 영향도 주지 않습니다.

(10)은 다항식에 쓰는 꼴입니다. $A$의 원소 $x$마다 일차식 $X - c(x)$를 곱하면 차수가 $A$의 원소의 개수와 같은 모닉 다항식이 되고, 정역에서는 그 근이 정확히 $c(x)$들입니다. 정역이어도 $c$가 단사가 아니면 같은 일차식이 거듭 곱해져서 서로 다른 근의 개수가 차수보다 적습니다. 정역이라는 가정이 빠지면 근이 더 생길 수 있습니다(아래 반례).

## 성질의 증명

:::proof
**정의가 쓰는 사실.** $A$가 유한집합이면 $n = |A|$가 하나로 정해지고([[number-of-elements-is-unique]]), [[finite-set]]의 정의에 의해 전단사 $h : \{1, \dots, n\} \to A$가 적어도 하나 있다. 나열을 하나 쓰는 것은 이 존재 명제에서 하나에 이름을 붙이는 것이다. 아래에서 열의 곱에는 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (1)–(11)을 쓰고, 두 열이 모든 자리에서 같은 항을 가지면 같은 열이므로 곱도 같다는 것을 말없이 쓴다.

**1의 증명.** (i) $h$의 역함수는 [[finite-set]]의 (F3)에 의해 전단사이므로, [[composition-preserves-injectivity-and-surjectivity|합성의 단사·전사]]의 3에 의해 $\sigma = h^{-1} \circ h' : \{1, \dots, n\} \to \{1, \dots, n\}$은 전단사이다. $a = f \circ h$는 $k$번째 항이 $a_k = f(h(k))$인 열이다. [[rearranging-finite-products-in-a-commutative-ring|가환환의 유한 곱의 재배열]]의 (2)에 의해 $a_{\sigma(1)} \cdots a_{\sigma(n)} = a_1 \cdots a_n$이다. 모든 $1 \le k \le n$에서 $a_{\sigma(k)} = f(h(h^{-1}(h'(k)))) = f(h'(k))$이므로 왼쪽은 $f(h'(1)) \cdots f(h'(n))$이고, 오른쪽은 $f(h(1)) \cdots f(h(n))$이다.

(ii) (F2)에 의해 $\emptyset$은 원소를 $0$개 가지므로 곱은 길이 $0$인 열의 곱, 곧 빈 곱 $1$이다.

(iii) $1$에서의 값이 $t$인 함수 $\{1\} \to \{t\}$는 전단사이므로 $\{t\}$는 원소를 $1$개 갖고, 이 나열에 대한 곱은 가환환의 유한 곱의 (1)에 의해 $f(t)$이다.

**2의 증명.** (i) 항등함수 $\{1, \dots, n\} \to \{1, \dots, n\}$은 전단사이므로 $\{1, \dots, n\}$의 나열이고, 이 나열에 대한 곱은 $a_1 \cdots a_n$이다.

(ii) $k = |S| \ge 1$이고 $q : \{1, \dots, k\} \to S$가 나열이라 하자. 이 항목의 곱은 환 $\mathbb{Z}$에서의 열 $q_1, \dots, q_k$의 곱 $q_1 \cdots q_k$이다. 가환환의 유한 곱의 (10)의 (i)에 의해 이것은 [[finite-product|유한 곱]]의 정수의 곱 $q_1 \cdots q_k$와 같고, 그것은 유한집합 위의 곱의 정의에 의해 $S$의 나열 $q$에 대한 곱, 곧 $\prod_{s \in S} s$이다.

**3의 증명.** $h$가 $A$의 나열이고 $n = |A|$라 하자. (F3)에 의해 $\varphi^{-1} : A \to B$는 전단사이고, 합성의 단사·전사의 3에 의해 $g = \varphi^{-1} \circ h : \{1, \dots, n\} \to B$는 전단사이다. 그래서 $B$는 원소를 $n$개 갖고 $g$는 $B$의 나열이다. 정의에 의해 $\prod_{y \in B} f(\varphi(y))$는 $k$번째 항이 $f(\varphi(g(k)))$인 열의 곱이고, $\varphi(g(k)) = \varphi(\varphi^{-1}(h(k))) = h(k)$이므로 이 열은 $f \circ h$이다. 따라서 그 곱은 $\prod_{x \in A} f(x)$이다.

**4의 증명.** $A$의 나열 $h$를 하나 쓰면 각 문장의 모든 곱은 같은 $h$에 대한 곱이다. (i)은 가환환의 유한 곱의 (5)를 열 $f \circ h$, $g \circ h$에 쓴 것이다. (ii) $f \circ h$는 모든 항이 $c$인 길이 $n$인 열이므로 그 곱은 거듭제곱의 정의에 의해 $c^n = c^{|A|}$이다. $c = 1$이면 가환환의 유한 곱의 (6)의 (v)에 의해 $1^{|A|} = 1$이다.

**5의 증명.** (i) 나열 $h$를 하나 쓰면 가환환의 유한 곱의 (9)를 열 $f \circ h$에 쓴 것이다. (ii) [[polynomial-ring|다항식환]]의 (7)에 의해 $R_0$은 단위원 $1$을 갖는 가환환이다. [[subring|부분환]]의 정의에 의해 $R_0$의 연산은 $R$의 연산을 제한한 것이므로, 모든 $a \in R_0$에서 값이 $a$인 포함 함수 $\iota : R_0 \to R$는 $\iota(1) = 1$인 환 준동형이다. 모든 $x \in A$에서 값이 $f(x)$인 함수 $f_0 : A \to R_0$의 환 $R_0$에서의 곱을 $Q$라 하면 $Q \in R_0$이고, (i)에 의해 $\iota(Q) = \prod_{x \in A} \iota(f_0(x)) = \prod_{x \in A} f(x)$이다. $\iota(Q) = Q$이므로 두 주장이 나온다.

**6의 증명.** (i) $|A| = k$, $|B| = l$이고 $h : \{1, \dots, k\} \to A$, $g : \{1, \dots, l\} \to B$가 전단사라 하자. $1 \le i \le k + l$인 정수 $i$는 [[well-ordering-principle]]의 (Z5)에 의해 $i \le k$와 $k < i$ 가운데 정확히 하나에 들고, 뒤의 경우 $1 \le i - k \le l$이다. 그래서 "$i \le k$이면 $h(i)$, $k < i$이면 $g(i - k)$"로 함수 $H : \{1, \dots, k + l\} \to A \cup B$가 정해진다(재귀 정리의 (1)). $H$는 전사이다: $x \in A$이면 $x = h(i)$인 $i$가 있고 $H(i) = x$이며, $y \in B$이면 $y = g(j)$인 $j$가 있고 $H(k + j) = y$이다. $H$는 단사이다: $H(i) = H(i')$이라 하자. 둘 다 $k$ 이하이면 $h$가 단사이므로 $i = i'$이고, 둘 다 $k$보다 크면 $g$가 단사이므로 $i - k = i' - k$이다. 하나가 $k$ 이하이고 다른 하나가 $k$보다 크면 한 값은 $A$에, 다른 값은 $B$에 속하므로 $A \cap B = \emptyset$에 의해 같을 수 없다. 따라서 $H$는 전단사이고 $A \cup B$는 원소를 $k + l$개 갖는다. 열 $u \circ H$는 열 $u \circ h$(길이 $k$)와 열 $u \circ g$(길이 $l$)를 이어 붙인 열이다: $1 \le i \le k$에서 $u(H(i)) = u(h(i))$이고, $1 \le j \le l$에서 $u(H(k + j)) = u(g(j))$이다. 가환환의 유한 곱의 (3)에 의해 $\prod_{x \in A \cup B} u(x) = \bigl(\prod_{x \in A} u(x)\bigr)\bigl(\prod_{x \in B} u(x)\bigr)$이다.

(ii) [[subset-of-finite-set]]의 1에 의해 $E$와 $A - E$는 유한집합이다($A - E \subseteq A$). [[set-operations|집합 연산]]의 정의에 의해 $E \cap (A - E) = \emptyset$이고 $E \cup (A - E) = A$이므로 (i)이다.

(iii) (ii)를 $E = A - \{t\}$에 쓰면 $A - E = \{t\}$이고, (1)의 (iii)에 의해 $\prod_{x \in \{t\}} f(x) = f(t)$이다.

**7의 증명.** $N \ge 0$인 정수에 대한 [[mathematical-induction|수학적 귀납법]]으로 "원소를 $N$개 갖는 모든 집합 $J$와 모든 유한집합 $A$, 모든 함수 $p : A \to J$와 $f : A \to R$에 대하여 등식이 성립한다"를 보인다. 각 $A_j$는 $A$의 부분집합이므로 subset-of-finite-set 의 1에 의해 유한집합이고, 오른쪽의 안쪽 곱이 정해진다.

$N = 0$이면 (F2)에 의해 $J = \emptyset$이고, 함수 $p : A \to \emptyset$가 있으려면 $A$의 원소마다 $\emptyset$의 원소가 있어야 하므로 $A = \emptyset$이다. 양쪽은 (1)의 (ii)에 의해 $1$이다.

$N$에서 성립한다고 하고 $J$가 원소를 $N + 1$개 갖는다고 하자. $J = \emptyset$이면 (F2)에 의해 $J$가 원소를 $0$개 갖게 되어 [[number-of-elements-is-unique]]에 의해 $N + 1 = 0$이 되므로 $J \ne \emptyset$이다. $j_0 \in J$를 하나 쓰면 [[adding-or-removing-an-element]]의 (b)에 의해 $J' = J - \{j_0\}$는 원소를 $N$개 갖는다. $A' = \{x \in A : p(x) \ne j_0\}$로 두면 $A'$은 $A$의 부분집합이므로 유한집합이고, $A' \cap A_{j_0} = \emptyset$이고 $A' \cup A_{j_0} = A$이며, $x \in A'$이면 $p(x) \in J'$이다. 그래서 $x$에서의 값이 $p(x)$인 함수 $p' : A' \to J'$가 정해지고, $j \in J'$에서 $\{x \in A' : p'(x) = j\} = A_j$이다($p(x) = j \ne j_0$이면 $x \in A'$이다). (6)의 (i)과 귀납 가정에 의해
$$
\begin{aligned}
&\prod_{x \in A} f(x) \\
&\quad = \Bigl(\prod_{x \in A'} f(x)\Bigr) \prod_{x \in A_{j_0}} f(x) \\
&\quad = \Bigl(\prod_{j \in J'} \prod_{x \in A_j} f(x)\Bigr) \prod_{x \in A_{j_0}} f(x)
\end{aligned}
$$
이다. $J' \cap \{j_0\} = \emptyset$이고 $J' \cup \{j_0\} = J$이므로 (6)의 (i)과 (1)의 (iii)에 의해 마지막 식은 $\prod_{j \in J} \prod_{x \in A_j} f(x)$이다.

**8의 증명.** 나열 $h$를 하나 쓰면 곱은 열 $f \circ h$의 곱이다. 가환환의 유한 곱의 (7)에 의해 이 곱이 $0$인 것은 정확히 어떤 $k \in \{1, \dots, n\}$에서 $f(h(k)) = 0$일 때이다. $h$는 전사이므로 이것은 $f(t) = 0$인 $t \in A$가 있다는 것과 같다.

**9의 증명.** $t \in A$이므로 $A \ne \emptyset$이고 $n \ge 1$이다. 나열 $h$는 전사이므로 $h(k) = t$인 $k \in \{1, \dots, n\}$가 있다. 가환환의 유한 곱의 재배열의 (3)에 의해 $f(h(k)) \mid f(h(1)) \cdots f(h(n))$이고, 왼쪽은 $f(t)$, 오른쪽은 $\prod_{x \in A} f(x)$이다.

**10의 증명.** (i) 나열 $h$를 하나 쓰고 $n = |A|$라 하자. $0 \le k \le n$인 $k$에 대한 귀납으로 처음 $k$개의 항 $X - c(h(1)), \dots, X - c(h(k))$의 곱 $P_k$가 차수 $k$인 모닉 다항식임을 보인다. $k = 0$이면 $P_0$은 빈 곱, 곧 $R[X]$의 단위원인 상수 다항식 $1$이다. $1 \ne 0$이므로([[ring|환]]의 단위원의 조건) [[degree-of-a-polynomial|다항식의 차수]]의 (2)에 의해 $P_0$은 차수 $0$이고 최고차계수가 $1$, 곧 모닉이다. $k < n$에서 성립하면 가환환의 유한 곱의 (2)에 의해 $P_{k+1} = P_k \bigl(X - c(h(k+1))\bigr)$이다. 다항식의 차수의 (2)에 의해 $X - c(h(k+1))$은 차수 $1$인 모닉 다항식이고, 그 (5)에 의해 두 모닉 다항식의 곱 $P_{k+1}$은 모닉이고 차수가 $k + 1$이다. $P = P_n$이므로 (i)이 나온다.

(ii) [[evaluation-homomorphism|대입 준동형]]의 (2)에 의해 $r$에서의 대입 준동형 $R[X] \to R$는 $1$을 $1$로 보내는 환 준동형이다. (5)의 (i)에 의해 $P(r) = \prod_{x \in A} \bigl(X - c(x)\bigr)(r)$이고, 대입 준동형의 (1)에 의해 $\bigl(X - c(x)\bigr)(r) = r - c(x)$이다. 대입 준동형의 (3)에 의해 $\varphi$의 계수 사상 $R[X] \to S[X]$는 $1$을 $1$로 보내는 환 준동형이고 상수 다항식 $c(x)$를 상수 다항식 $\varphi(c(x))$로, $X$를 $X$로 보내므로 $\bigl(X - c(x)\bigr)^{\varphi} = X - \varphi(c(x))$이다. (5)의 (i)을 이 준동형에 쓰면 둘째 등식이 나온다.

(iii) (ii)에 의해 $r$이 $P$의 근인 것은 $\prod_{x \in A} \bigl(r - c(x)\bigr) = 0$인 것이고, (8)에 의해 이것은 $r - c(t) = 0$, 곧 $r = c(t)$인 $t \in A$가 있다는 것과 같다. 따라서 근 전체의 집합은 $c(A)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[법 3 의 정수 전체에 걸친 일차식의 곱]
[[ring-examples|환의 예]]의 환 $\mathbb{Z}_3$에서 $A = \mathbb{Z}_3$이고 $c$가 항등함수라 합시다. $1, 2, 3$에서 각각 $[0], [1], [2]$인 나열로 곱하면
$$
\begin{aligned}
&\prod_{x \in \mathbb{Z}_3} (X - x) \\
&\quad = X\,(X - [1])(X - [2]) \\
&\quad = X\,(X^2 - [3]X + [2]) \\
&\quad = X^3 + [2]X = X^3 - X
\end{aligned}
$$
입니다. (10)의 (i)대로 차수가 $|\mathbb{Z}_3| = 3$인 모닉 다항식이고, [[integral-domain|영인자와 정역]]의 (3)의 (ii)에 의해 $\mathbb{Z}_3$은 정역이므로 (10)의 (iii)에 의해 $X^3 - X$의 근은 $\mathbb{Z}_3$의 원소 셋 모두입니다. 다른 나열, 예컨대 $[2], [0], [1]$의 차례로 곱해도 (1)에 의해 같은 다항식이 나옵니다.
:::

:::example[짝수와 홀수로 나누어 곱하기]
환 $\mathbb{Z}$에서 $A = \{1, 2, 3, 4, 5, 6\}$, $f(x) = x$라 합시다. (2)의 (i)에 의해 $\prod_{x \in A} f(x) = 1 \cdot 2 \cdot 3 \cdot 4 \cdot 5 \cdot 6 = 720$입니다. $J = \{0, 1\}$이고 $p(x)$가 $x$를 $2$로 나눈 나머지이면 $A_0 = \{2, 4, 6\}$, $A_1 = \{1, 3, 5\}$이고, (7)에 의해 $720 = (2 \cdot 4 \cdot 6)(1 \cdot 3 \cdot 5) = 48 \cdot 15$입니다. $J = \{0, 1, 2\}$로 공역을 넓히면 $A_2 = \emptyset$이고 그 조각의 곱은 빈 곱 $1$이므로 결과는 같습니다.
:::

:::counterexample[법 6 의 정수에서 두 일차식의 곱]
정역이라는 가정은 (8)과 (10)의 (iii)에서 빠질 수 없습니다. 환 $\mathbb{Z}_6$에서 $A = \{1, 2\}$, $c(1) = [2]$, $c(2) = [3]$이라 합시다. $c(1)c(2) = [6] = [0]$이지만 $c(1)$도 $c(2)$도 $[0]$이 아니므로, (8)의 "곱이 $0$이면 어떤 값이 $0$"이 성립하지 않습니다. 또
$$
\begin{aligned}
P &= (X - [2])(X - [3]) \\
&= X^2 - [5]X + [6] = X^2 + X
\end{aligned}
$$
이고, $x \in \mathbb{Z}_6$을 하나씩 넣어 보면 $x^2 + x = [0]$인 것은 $x = [0], [2], [3], [5]$입니다. $P$의 근은 넷이고, $c(A) = \{[2], [3]\}$보다 많습니다. (10)의 (i)은 정역이 아니어도 성립하므로 $P$는 차수 $2$인 모닉 다항식입니다.
:::

## 역사와 맥락

Leinster 의 갈루아 이론 강의록은 원분다항식을 "원시 $n$제곱근 전체에 걸친 곱"으로 정의하면서 늘어놓는 차례를 밝히지 않습니다. 그런 곱이 뜻을 가지는 것은 가환환에서 곱의 값이 차례에 무관하기 때문이고, 이 항목은 그 사실을 (1)로 증명해 기호에 뜻을 줍니다. 형식 증명 라이브러리 mathlib 도 같은 방식으로, 유한집합 위의 곱(`Finset.prod`)을 차례가 없는 대상으로 정의해 원분다항식을 그 곱으로 정의합니다.

## 확인 질문

:::check[$A = \emptyset$이면 $\prod_{x \in A} (X - c(x))$는 무엇이고, (10)의 (i)과 맞는가?]
(1)의 (ii)에 의해 빈 곱, 곧 상수 다항식 $1$입니다. $R$에서 $1 \ne 0$이므로 이것은 차수가 $0 = |\emptyset|$이고 최고차계수가 $1$인 모닉 다항식이고, (10)의 (i)과 맞습니다. 근은 없고, $c(\emptyset) = \emptyset$이므로 (10)의 (iii)과도 맞습니다.
:::

:::check[환 $\mathbb{Z}_7$에서 $A$가 원소를 $3$개 갖고 모든 $x \in A$에서 $f(x) = [2]$이면 $\prod_{x \in A} f(x)$는 무엇인가?]
(4)의 (ii)에 의해 곱은 $[2]^3$이고, 가환환의 유한 곱의 (10)의 (ii)에 의해 $[2]^3 = [8] = [1]$입니다.
:::
