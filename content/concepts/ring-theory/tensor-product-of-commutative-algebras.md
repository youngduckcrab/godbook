---
title: 가환 대수의 텐서곱
title_en: Tensor Product of Commutative Algebras
aliases: [대수의 텐서곱, 환의 텐서곱, 가환환의 텐서곱, 대수의 밑환 바꾸기, tensor product of algebras, tensor product of rings, base change of an algebra, coproduct of commutative algebras]
kind: definition
field: ring-theory
msc: ["13B02", "13C05"]
level: undergrad
summary: "두 가환 R-대수의 텐서곱에는 자리마다 곱하는 곱셈이 있다. 이 환이 영환이 아니면 두 대수에서 나가는 준동형의 짝을 하나로 묶는 가환 R-대수가 된다. 다항식환의 스칼라를 넓히면 계수만 바뀐 다항식환이고, 몫을 텐서곱하면 텐서곱의 몫이다. 두 체의 텐서곱이 정역이 아닌 예로 실수 위에서 복소수체끼리의 텐서곱을 계산한다."
requires: [integers-modulo-n, complex-field, complex-conjugate, ring, field, integral-domain, ideal, ideal-generated-by-finitely-many-elements, quotient-ring, homomorphism-through-a-quotient-ring, direct-product-of-rings, comaximal-ideals, chinese-remainder-theorem-for-rings, substitution-in-several-variables, module, module-homomorphism, kernel-and-image-of-module-homomorphism, independence-and-basis-of-modules, free-module, finitely-generated-algebra, bilinear-map-of-modules, tensor-product-of-modules, tensor-product-of-module-homomorphisms, tensor-product-with-a-quotient-ring, tensor-product-of-free-modules, symmetry-and-associativity-of-tensor-product, right-exactness-of-tensor-product, extension-of-scalars]
proof: full
sources:
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "6장 3절, The tensor product of two k-algebras, Theorem 3.9, p.318–319; Fact 3.11, p.320"
    checked: original
    note: "출처는 두 대수의 직합을 보편 성질로 정하고, 다항식환의 몫으로 적는 방법과 텐서곱에 (x ⊗ a)(y ⊗ b) = xy ⊗ ab 로 곱을 주는 방법을 나란히 적은 뒤 증명을 독자에게 맡긴다. (3)의 보편 성질과 (6)의 몫의 계산이 여기에 해당하고, Fact 3.11 의 유한생성에 관한 부분이 (7)이다. Theorem 3.9 의 B 는 텐서곱을 스칼라를 확대한 대수로 보는 것으로 (5)의 (i)이다. 정리 뒤의 설명은 k 가 A 에 들어 있어도 B 가 텐서곱에 들어 있지 않을 수 있다고 하며, 반례 '$j_A$가 단사가 아닌 경우'가 그런 예이다. 이 사이트의 가환 R-대수는 1 ≠ 0 이므로 텐서곱이 영환인 경우를 (2)에서 따로 다룬다."
  - ref: stacks-project-algebra
    loc: "Base change 절(Section 05G3), Definition 05G4 와 이어지는 설명, Lemma 05G5 의 (3), algebra.tex:2414–2467"
    checked: original
    note: "출처는 S = R[x_i]/(f_j) 이면 S ⊗ R′ 이 R′[x_i]/(f′_j) 라는 것을 밑환을 바꾸는 일의 요점으로 적는다. (5)와 (6)의 (ii)는 부정원이 유한 개인 경우를 증명한 것이다."
  - ref: mathlib4-modules
    loc: "Mathlib/LinearAlgebra/TensorProduct/RightExactness.lean:621"
    checked: original
    note: "Algebra.TensorProduct.map_ker 가 (6)의 (i)의 핵이다. 파일은 전사인 두 대수 준동형의 텐서곱의 핵을 두 핵의 상이 생성한 아이디얼의 합으로 적고, 이 항목은 순수 텐서가 생성한 부분가군으로 적은 뒤 그것이 아이디얼임을 보인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $A$, $B$, $C$가 [[finitely-generated-algebra|가환환 위의 유한생성 대수]]의 뜻에서 가환 $R$-대수라 하자. 그 구조 사상을 $\eta_A$, $\eta_B$, $\eta_C$로 쓴다. 단위원은 $0$과 다르고, 구조 사상은 $1$을 $1$로 보낸다. $A$는 $r$과 $a$의 스칼라배가 $\eta_A(r)a$인 $R$-가군이고 $B$, $C$도 같다. $R$-대수 준동형과, 대수가 원소의 열로 생성된다는 말도 그 항목의 것이다. 환과 영환은 [[ring|환]]의 것이고, 아이디얼은 [[ideal|아이디얼]]의 것, 몫환은 [[quotient-ring|몫환]]의 것이다. 텐서곱은 [[tensor-product-of-modules|가군의 텐서곱]]의 것, 준동형의 텐서곱은 [[tensor-product-of-module-homomorphisms|준동형의 텐서곱]]의 것이다. $R$-준동형은 [[module-homomorphism|가군 준동형]]의 것이고, $\operatorname{Ker}$는 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것이다.

**텐서곱의 곱셈.** (1)에 의해 $A \otimes_R B$ 위에는 모든 $a, a' \in A$, $b, b' \in B$에서
$$
(a \otimes b)(a' \otimes b') = aa' \otimes bb'
$$
인 $R$-[[bilinear-map-of-modules|쌍선형사상]]인 곱셈이 정확히 하나 있다. 앞으로 $A \otimes_R B$는 늘 이 곱셈으로 환으로 본다. 이 환이 영환이 아닐 때 그것을 $A$와 $B$의 **가환 대수의 텐서곱**(tensor product of commutative algebras)이라 한다.

다음이 성립한다.

1. (곱셈) $A \otimes_R B$ 위의 곱셈으로서 $R$-쌍선형사상이고 모든 $a$, $a'$, $b$, $b'$에서 위의 등식을 만족하는 것이 정확히 하나 있다. $A \otimes_R B$는 텐서곱의 덧셈과 이 곱셈으로 가환환이고, $1 \otimes 1$은 곱셈의 항등원이다.
2. (영환인지와 구조 사상)
   - (i) $A \otimes_R B$가 영환인 것은 정확히 $1 \otimes 1 = 0$일 때이다. $\mathbb{Z}$ 위의 가환 대수 $\mathbb{Z}_2$, $\mathbb{Z}_3$에 대하여 $\mathbb{Z}_2 \otimes_{\mathbb{Z}} \mathbb{Z}_3$은 영환이다.
   - (ii) $A \otimes_R B$가 영환이 아니면, $r$을 $\eta_A(r) \otimes 1 = 1 \otimes \eta_B(r)$로 보내는 함수를 구조 사상으로 하여 $A \otimes_R B$는 가환 $R$-대수이다. 이 구조 사상이 주는 스칼라배는 텐서곱의 스칼라배이다. 이때 $j_A(a) = a \otimes 1$인 $j_A : A \to A \otimes_R B$와 $j_B(b) = 1 \otimes b$인 $j_B : B \to A \otimes_R B$는 $R$-대수 준동형이고 $a \otimes b = j_A(a)j_B(b)$이다.
   - (iii) $B$가 $R$-가군으로 길이가 유한한 [[independence-and-basis-of-modules|기저]]를 갖거나 $R$가 [[field|체]]이면 $A \otimes_R B$는 영환이 아니다.
3. (보편 성질) $f : A \to C$와 $g : B \to C$가 $R$-대수 준동형이면 $A \otimes_R B$는 영환이 아니고, $h \circ j_A = f$, $h \circ j_B = g$인 $R$-대수 준동형 $h : A \otimes_R B \to C$가 정확히 하나 있으며, $h(a \otimes b) = f(a)g(b)$이다. 따라서 $A \otimes_R B$가 영환이 아닌 것은 정확히, 어떤 가환 $R$-대수 $C$에 대하여 $R$-대수 준동형 $A \to C$와 $B \to C$가 함께 있을 때이다.
4. (준동형과 자리 바꾸기) $A'$, $B'$도 가환 $R$-대수라 하자.
   - (i) $f : A \to A'$과 $g : B \to B'$이 $R$-대수 준동형이면 $f \otimes g$는 곱셈을 보존하고 $1 \otimes 1$을 $1 \otimes 1$로 보낸다. $A' \otimes_R B'$이 영환이 아니면 $A \otimes_R B$도 영환이 아니고 $f \otimes g$는 $R$-대수 준동형이다.
   - (ii) [[symmetry-and-associativity-of-tensor-product|텐서곱의 교환과 결합]]의 $c_{A,B} : A \otimes_R B \to B \otimes_R A$는 환 동형사상이다. $A \otimes_R B$와 $B \otimes_R C$가 영환이 아니면 $a_{A,B,C} : (A \otimes_R B) \otimes_R C \to A \otimes_R (B \otimes_R C)$는 환 동형사상이다.
5. (스칼라의 확대와 다항식환) $S$가 구조 사상이 $\eta$인 가환 $R$-대수이고 $n \ge 0$이라 하자.
   - (i) $S \otimes_R B$가 영환이 아니면, $s$를 $s \otimes 1$로 보내는 함수를 구조 사상으로 하여 $S \otimes_R B$는 가환 $S$-대수이고, 그 $S$-가군 구조는 [[extension-of-scalars|스칼라의 확대]]의 것이다.
   - (ii) $s \otimes f$를 $s f^{\eta}$로 보내는 $S$-대수 준동형
     $$
     \begin{aligned}
     &S \otimes_R R[X_1, \dots, X_n] \\
     &\quad \to S[X_1, \dots, X_n]
     \end{aligned}
     $$
     이 정확히 하나 있고, 그것은 환 동형사상이다. 여기서 $f^{\eta}$는 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것, 곧 계수를 $\eta$로 옮긴 다항식이다.
   - (iii) $m \ge 0$이면 $f \otimes g$를 $f(X_1, \dots, X_m)$과 $g(X_{m+1}, \dots, X_{m+n})$의 곱으로 보내는 $R$-대수 준동형
     $$
     \begin{aligned}
     &R[X_1, \dots, X_m] \\
     &\qquad \otimes_R R[X_1, \dots, X_n] \\
     &\quad \to R[X_1, \dots, X_{m+n}]
     \end{aligned}
     $$
     이 정확히 하나 있고, 그것은 환 동형사상이다.
6. (몫) $I$가 $A$의, $J$가 $B$의 진아이디얼이고 $\pi : A \to A/I$, $\rho : B \to B/J$가 표준 준동형이라 하자.
   - (i) $\pi \otimes \rho : A \otimes_R B \to (A/I) \otimes_R (B/J)$는 곱셈을 보존하는 전사이고, 그 핵은 $a \in I$이거나 $b \in J$인 $a \otimes b$ 전체가 생성한 $R$-부분가군이다. 이 핵은 환 $A \otimes_R B$의 아이디얼이다.
   - (ii) $S$가 구조 사상이 $\eta$인 가환 $R$-대수이고 $K$가 $R[X_1, \dots, X_n]$의 진아이디얼이라 하자. $K^e$를 $s f^{\eta}$($s \in S$, $f \in K$) 꼴의 원소의 유한 합 전체라 하면 $K^e$는 $S[X_1, \dots, X_n]$의 아이디얼이고, $f_1, \dots, f_r$이 $K$를 [[ideal-generated-by-finitely-many-elements|생성]]하면 $f_1^{\eta}, \dots, f_r^{\eta}$이 $K^e$를 생성한다. $s f^{\eta} + K^e$를 $s \otimes (f + K)$로 보내는 환 동형사상
     $$
     \begin{aligned}
     &S[X_1, \dots, X_n]/K^e \\
     &\quad \to S \otimes_R (R[X_1, \dots, X_n]/K)
     \end{aligned}
     $$
     가 정확히 하나 있다. $K^e = S[X_1, \dots, X_n]$이면 두 쪽은 모두 영환이다.
7. (유한생성) $A \otimes_R B$가 영환이 아니라 하자. $a_1, \dots, a_m$이 가환 $R$-대수 $A$를, $b_1, \dots, b_n$이 가환 $R$-대수 $B$를 생성하면 $a_1 \otimes 1, \dots, a_m \otimes 1, 1 \otimes b_1, \dots, 1 \otimes b_n$이 가환 $R$-대수 $A \otimes_R B$를 생성한다. 또 $1 \otimes b_1, \dots, 1 \otimes b_n$은 $a$를 $a \otimes 1$로 보내는 구조 사상의 가환 $A$-대수 $A \otimes_R B$를 생성한다.
8. ($\mathbb{C} \otimes_{\mathbb{R}} \mathbb{C}$) $\mathbb{C}$를 실수를 복소수로 옮기는 함수([[complex-field]]의 (2))를 구조 사상으로 하는 가환 $\mathbb{R}$-대수로 보자. $z \otimes w$를 $(zw, z\overline{w})$로 보내는 $\mathbb{R}$-준동형
   $$
   \mathbb{C} \otimes_{\mathbb{R}} \mathbb{C} \to \mathbb{C} \times \mathbb{C}
   $$
   이 정확히 하나 있고, 그것은 [[direct-product-of-rings|환의 직곱]]으로의 환 동형사상이다. 따라서 $\mathbb{C} \otimes_{\mathbb{R}} \mathbb{C}$는 [[integral-domain|정역]]이 아니다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules, and let $A$, $B$, $C$ be commutative $R$-algebras in the sense of finitely generated algebras over a commutative ring. Their structure maps are written $\eta_A$, $\eta_B$, $\eta_C$. Identities differ from $0$, and structure maps send $1$ to $1$. $A$ is the $R$-module in which the scalar multiple of $a$ by $r$ is $\eta_A(r)a$, and likewise for $B$, $C$. $R$-algebra homomorphisms and the generation of an algebra by a sequence of elements are also those of that entry. Rings and the zero ring are those of rings, ideals are those of ideals, and quotient rings are those of quotient rings. Tensor products are those of the tensor product of modules, and the tensor product of homomorphisms is that of the tensor product of module homomorphisms. $R$-homomorphisms are those of module homomorphisms, and $\operatorname{Ker}$ is that of the kernel and image of a module homomorphism.

**Multiplication on the tensor product.** By (1) there is exactly one multiplication on $A \otimes_R B$ that is an $R$-bilinear map and satisfies
$$
(a \otimes b)(a' \otimes b') = aa' \otimes bb'
$$
for all $a, a' \in A$, $b, b' \in B$. From now on $A \otimes_R B$ is always regarded as a ring with this multiplication. When this ring is not the zero ring, it is called the **tensor product of the commutative algebras** $A$ and $B$.

The following hold.

1. (Multiplication) There is exactly one multiplication on $A \otimes_R B$ that is an $R$-bilinear map and satisfies the equation above for all $a$, $a'$, $b$, $b'$. With the addition of the tensor product and this multiplication, $A \otimes_R B$ is a commutative ring, and $1 \otimes 1$ is a multiplicative identity.
2. (Whether it is the zero ring, and the structure map)
   - (i) $A \otimes_R B$ is the zero ring if and only if $1 \otimes 1 = 0$. For the commutative algebras $\mathbb{Z}_2$, $\mathbb{Z}_3$ over $\mathbb{Z}$, the ring $\mathbb{Z}_2 \otimes_{\mathbb{Z}} \mathbb{Z}_3$ is the zero ring.
   - (ii) If $A \otimes_R B$ is not the zero ring, it is a commutative $R$-algebra whose structure map sends $r$ to $\eta_A(r) \otimes 1 = 1 \otimes \eta_B(r)$. The scalar multiplication given by this structure map is that of the tensor product. In this case $j_A : A \to A \otimes_R B$ with $j_A(a) = a \otimes 1$ and $j_B : B \to A \otimes_R B$ with $j_B(b) = 1 \otimes b$ are $R$-algebra homomorphisms, and $a \otimes b = j_A(a)j_B(b)$.
   - (iii) If $B$ has a basis of finite length as an $R$-module, or if $R$ is a field, then $A \otimes_R B$ is not the zero ring.
3. (Universal property) If $f : A \to C$ and $g : B \to C$ are $R$-algebra homomorphisms, then $A \otimes_R B$ is not the zero ring, there is exactly one $R$-algebra homomorphism $h : A \otimes_R B \to C$ with $h \circ j_A = f$ and $h \circ j_B = g$, and $h(a \otimes b) = f(a)g(b)$. Hence $A \otimes_R B$ is not the zero ring if and only if, for some commutative $R$-algebra $C$, there are both an $R$-algebra homomorphism $A \to C$ and an $R$-algebra homomorphism $B \to C$.
4. (Homomorphisms and exchange of places) Let $A'$, $B'$ also be commutative $R$-algebras.
   - (i) If $f : A \to A'$ and $g : B \to B'$ are $R$-algebra homomorphisms, then $f \otimes g$ preserves multiplication and sends $1 \otimes 1$ to $1 \otimes 1$. If $A' \otimes_R B'$ is not the zero ring, then neither is $A \otimes_R B$, and $f \otimes g$ is an $R$-algebra homomorphism.
   - (ii) The map $c_{A,B} : A \otimes_R B \to B \otimes_R A$ of the commutativity and associativity of tensor products is a ring isomorphism. If $A \otimes_R B$ and $B \otimes_R C$ are not zero rings, then $a_{A,B,C} : (A \otimes_R B) \otimes_R C \to A \otimes_R (B \otimes_R C)$ is a ring isomorphism.
5. (Extension of scalars and polynomial rings) Let $S$ be a commutative $R$-algebra with structure map $\eta$ and let $n \ge 0$.
   - (i) If $S \otimes_R B$ is not the zero ring, it is a commutative $S$-algebra whose structure map sends $s$ to $s \otimes 1$, and its $S$-module structure is that of extension of scalars.
   - (ii) There is exactly one $S$-algebra homomorphism
     $$
     \begin{aligned}
     &S \otimes_R R[X_1, \dots, X_n] \\
     &\quad \to S[X_1, \dots, X_n]
     \end{aligned}
     $$
     sending $s \otimes f$ to $s f^{\eta}$, and it is a ring isomorphism. Here $f^{\eta}$ is that of substitution homomorphisms in several variables, that is, the polynomial obtained by carrying the coefficients along $\eta$.
   - (iii) If $m \ge 0$, there is exactly one $R$-algebra homomorphism
     $$
     \begin{aligned}
     &R[X_1, \dots, X_m] \\
     &\qquad \otimes_R R[X_1, \dots, X_n] \\
     &\quad \to R[X_1, \dots, X_{m+n}]
     \end{aligned}
     $$
     sending $f \otimes g$ to the product of $f(X_1, \dots, X_m)$ and $g(X_{m+1}, \dots, X_{m+n})$, and it is a ring isomorphism.
6. (Quotients) Let $I$ be a proper ideal of $A$ and $J$ a proper ideal of $B$, and let $\pi : A \to A/I$, $\rho : B \to B/J$ be the canonical homomorphisms.
   - (i) $\pi \otimes \rho : A \otimes_R B \to (A/I) \otimes_R (B/J)$ is a surjection preserving multiplication, and its kernel is the $R$-submodule generated by all $a \otimes b$ with $a \in I$ or $b \in J$. This kernel is an ideal of the ring $A \otimes_R B$.
   - (ii) Let $S$ be a commutative $R$-algebra with structure map $\eta$ and $K$ a proper ideal of $R[X_1, \dots, X_n]$. Let $K^e$ be the set of all finite sums of elements of the form $s f^{\eta}$ ($s \in S$, $f \in K$). Then $K^e$ is an ideal of $S[X_1, \dots, X_n]$, and if $f_1, \dots, f_r$ generate $K$, then $f_1^{\eta}, \dots, f_r^{\eta}$ generate $K^e$. There is exactly one ring isomorphism
     $$
     \begin{aligned}
     &S[X_1, \dots, X_n]/K^e \\
     &\quad \to S \otimes_R (R[X_1, \dots, X_n]/K)
     \end{aligned}
     $$
     sending $s f^{\eta} + K^e$ to $s \otimes (f + K)$. If $K^e = S[X_1, \dots, X_n]$, both sides are the zero ring.
7. (Finite generation) Suppose $A \otimes_R B$ is not the zero ring. If $a_1, \dots, a_m$ generate the commutative $R$-algebra $A$ and $b_1, \dots, b_n$ generate the commutative $R$-algebra $B$, then $a_1 \otimes 1, \dots, a_m \otimes 1, 1 \otimes b_1, \dots, 1 \otimes b_n$ generate the commutative $R$-algebra $A \otimes_R B$. Moreover $1 \otimes b_1, \dots, 1 \otimes b_n$ generate the commutative $A$-algebra $A \otimes_R B$ whose structure map sends $a$ to $a \otimes 1$.
8. ($\mathbb{C} \otimes_{\mathbb{R}} \mathbb{C}$) Regard $\mathbb{C}$ as the commutative $\mathbb{R}$-algebra whose structure map is the function carrying real numbers to complex numbers ((2) of the field of complex numbers). There is exactly one $\mathbb{R}$-homomorphism
   $$
   \mathbb{C} \otimes_{\mathbb{R}} \mathbb{C} \to \mathbb{C} \times \mathbb{C}
   $$
   sending $z \otimes w$ to $(zw, z\overline{w})$, and it is a ring isomorphism onto the direct product of rings. Hence $\mathbb{C} \otimes_{\mathbb{R}} \mathbb{C}$ is not an integral domain.
:::

## 직관

$a \otimes b$를 "$a$와 $b$를 곱한 것"으로 읽으면 두 원소를 곱하는 방법은 하나뿐입니다. $ab \cdot a'b'$을 $aa' \cdot bb'$으로 묶는 것입니다. 이렇게 만든 환 안에서 $A$의 원소와 $B$의 원소는 서로 교환되고, $R$의 원소는 어느 쪽에서 온 것이든 같습니다. 그 밖의 관계는 없습니다. (3)의 보편 성질이 그 말입니다. $A$와 $B$를 함께 받아들이는 가환 $R$-대수 $C$에는 $A \otimes_R B$가 정확히 한 가지로 들어갑니다. 들어간다는 것이 단사라는 뜻은 아닙니다.

두 대수를 함께 받아들이는 $C$가 없을 수도 있습니다. $\mathbb{Z}_2$에서는 $2 = 0$이고 $\mathbb{Z}_3$에서는 $3 = 0$이므로 둘을 함께 받아들이면 $1 = 3 - 2 = 0$이 됩니다. 이때 텐서곱은 영환이고, 이 사이트의 가환 대수는 $1 \ne 0$을 요구하므로 대수라고 부르지 않습니다.

생성원과 관계식으로 보면 계산이 쉽습니다. $R[X_1, \dots, X_n]/K$의 스칼라를 $S$로 넓히는 것은 같은 부정원과 같은 관계식을 두고 계수만 $S$에서 읽는 것입니다. (6)의 (ii)가 이것입니다. 다항식 $X^2 + 1$은 $\mathbb{R}$에서는 인수분해되지 않지만 $\mathbb{C}$에서는 $(X - i)(X + i)$입니다. 체 $\mathbb{C}$의 스칼라를 $\mathbb{R}$에서 $\mathbb{C}$로 넓혔을 때 두 조각으로 갈라지는 것은 이 인수분해 때문입니다.

## 증명

:::idea
곱셈은 가운데 맞바꾸기 $(A \otimes B) \otimes (A \otimes B) \to (A \otimes A) \otimes (B \otimes B)$와 두 대수의 곱셈을 합성하여 만든다. 환의 법칙은 순수 텐서에서 확인한다. 다항식환과 몫의 계산은 보편 성질과 오른쪽 완전성에서 나온다.
:::

:::hint
$A$의 곱셈은 $R$-쌍선형사상이므로 $m_A : A \otimes_R A \to A$를 준다. $m_A \otimes m_B$의 정의역은 $A \otimes_R B$의 두 원소의 텐서곱과 어떻게 이어지는가?
:::

:::hint
(5)의 (ii)에서 반대 방향의 준동형은 $X_k$를 $1 \otimes X_k$로 보내는 대입 준동형이다. 대입할 환이 영환이 아니라는 것은 (3)에서 나온다.
:::

:::hint
(8)에서 $\mathbb{C} \otimes_{\mathbb{R}} \mathbb{C}$를 왼쪽 자리로 $\mathbb{C}$ 위의 벡터공간으로 보면 $1 \otimes 1$, $1 \otimes i$가 기저이다. 이 둘은 어디로 가는가?
:::

:::proof
아래에서 순수 텐서는 $A \otimes_R B$를 덧셈으로 생성한다는 것(가군의 텐서곱의 (3))을 되풀이해 쓴다. 쌍선형사상끼리의 등식, 또는 변수마다 $R$-준동형인 식끼리의 등식은 모든 변수에 순수 텐서를 넣어 확인하면 된다.

**(1)** $A$의 곱셈은 $R$-쌍선형사상이다. $(\eta_A(r)a)a' = \eta_A(r)(aa') = a(\eta_A(r)a')$이고 분배법칙이 성립하기 때문이다. 따라서 $m_A(a \otimes a') = aa'$인 $R$-준동형 $m_A : A \otimes_R A \to A$가 있고, 같은 방법으로 $m_B : B \otimes_R B \to B$가 있다. 텐서곱의 교환과 결합의 (4)의 동형사상과 $m_A \otimes m_B$를 합성한
$$
\begin{aligned}
&(A \otimes_R B) \otimes_R (A \otimes_R B) \\
&\quad \to (A \otimes_R A) \otimes_R (B \otimes_R B) \\
&\quad \to A \otimes_R B
\end{aligned}
$$
은 $(a \otimes b) \otimes (a' \otimes b')$을 $aa' \otimes bb'$으로 보낸다. $uv$를 $u \otimes v$의 상으로 정하면 $(u, v)$에서의 값이 $uv$인 함수는 쌍선형사상이고 진술의 등식을 만족한다. 순수 텐서에서의 값이 정해졌으므로 하나뿐이다.

쌍선형사상이므로 분배법칙이 성립한다. $(uv)w = u(vw)$는 양쪽이 변수마다 $R$-준동형이므로 순수 텐서에서 확인하면 되고, 그때 양쪽은 $aa'a'' \otimes bb'b''$이다. $uv = vu$와 $(1 \otimes 1)u = u$도 순수 텐서에서 $A$와 $B$의 교환법칙과 단위원의 성질이다.

**(2)** (i) $1 \otimes 1 = 0$이면 모든 $u$에서 $u = (1 \otimes 1)u = 0$이다. 거꾸로는 분명하다. [[tensor-product-with-a-quotient-ring|R/I 와의 텐서곱]]의 (5)에 의해 $\mathbb{Z}_2 \otimes_{\mathbb{Z}} \mathbb{Z}_3$은 영가군이다. $\mathbb{Z}_2$와 $\mathbb{Z}_3$은 [[integers-modulo-n|법 n의 정수]]이다.

(ii) $1 \otimes 1 \ne 0$이면 (1)에 의해 $A \otimes_R B$는 단위원 $1 \otimes 1$을 갖는 가환환이다. $j_A(a)j_A(a') = aa' \otimes 1 = j_A(aa')$이고 $j_A$는 덧셈을 보존하며 $j_A(1) = 1 \otimes 1$이다. $j_B$도 같다. $\eta_A(r) \otimes 1 = r(1 \otimes 1) = 1 \otimes \eta_B(r)$이므로 $j_A \circ \eta_A = j_B \circ \eta_B$이고, 이것을 구조 사상으로 하면 $j_A$와 $j_B$는 $R$-대수 준동형이다. $(\eta_A(r) \otimes 1)u = (r(1 \otimes 1))u = ru$이므로 스칼라배가 같다. $(a \otimes 1)(1 \otimes b) = a \otimes b$이다.

(iii) $B$에 길이 $n$인 기저가 있으면 $B$는 영가군이 아니므로 $n \ge 1$이고, [[tensor-product-of-free-modules|자유 가군의 텐서곱]]의 (1)에서 자리를 바꾸면 $A \otimes_R B \cong A^n$은 영가군이 아니다. $R$가 체라 하고 $1 \otimes 1 = 0$이라 하자. 가군의 텐서곱의 (7)의 (i)에 의해 $1$을 품는 $A$의 유한생성 부분가군 $A_0$과 $1$을 품는 $B$의 유한생성 부분가군 $B_0$이 있어 $A_0 \otimes_R B_0$에서 $1 \otimes 1 = 0$이다. [[free-module|자유 가군과 기저의 보편 성질]]의 (6)에 의해 $A_0$과 $B_0$에 길이가 유한한 기저가 있으므로 자유 가군의 텐서곱의 (5)에 의해 $1_A = 0$이거나 $1_B = 0$이다. 이것은 $A$와 $B$의 단위원이 $0$과 다르다는 데 모순이다.

**(3)** $(a, b)$에서의 값이 $f(a)g(b)$인 함수 $A \times B \to C$는 $R$-쌍선형사상이다. $f(\eta_A(r)a) = \eta_C(r)f(a)$이고 $g(\eta_B(r)b) = \eta_C(r)g(b)$이기 때문이다. 따라서 $h(a \otimes b) = f(a)g(b)$인 $R$-준동형 $h : A \otimes_R B \to C$가 있다. $h(1 \otimes 1) = 1 \ne 0$이므로 $1 \otimes 1 \ne 0$이다. $h(uv)$와 $h(u)h(v)$는 변수마다 $R$-준동형이고, 순수 텐서에서 $f(aa')g(bb') = f(a)g(b)f(a')g(b')$이므로 같다. 따라서 $h$는 $1$을 $1$로 보내는 환 준동형이고, $h(r(1 \otimes 1)) = \eta_C(r)$이므로 $R$-대수 준동형이다. $h(a \otimes 1) = f(a)$, $h(1 \otimes b) = g(b)$이다. 조건을 만족하는 준동형의 $a \otimes b = j_A(a)j_B(b)$에서의 값은 $f(a)g(b)$이므로 하나뿐이다. $A \otimes_R B$가 영환이 아니면 $C = A \otimes_R B$와 $j_A$, $j_B$를 쓸 수 있다.

**(4)** (i) $(f \otimes g)(uv)$와 $(f \otimes g)(u)(f \otimes g)(v)$는 변수마다 $R$-준동형이고 순수 텐서에서 모두 $f(aa') \otimes g(bb')$이다. $1 \otimes 1$은 $1 \otimes 1$로 간다. 따라서 $A' \otimes_R B'$에서 $1 \otimes 1 \ne 0$이면 $A \otimes_R B$에서도 그렇고, $f \otimes g$는 $R$-준동형이므로 $r(1 \otimes 1)$을 $r(1 \otimes 1)$로 보내어 $R$-대수 준동형이다.

(ii) $c_{A,B}$와 $a_{A,B,C}$는 전단사인 $R$-준동형이다. 순수 텐서에서 $c_{A,B}(aa' \otimes bb') = (b \otimes a)(b' \otimes a')$이고, $a_{A,B,C}$는 $(aa' \otimes bb') \otimes cc'$을 $aa' \otimes (bb' \otimes cc') = (a \otimes (b \otimes c))(a' \otimes (b' \otimes c'))$으로 보낸다. 영환이 아니라는 가정은 $A \otimes_R B$와 $B \otimes_R C$가 가환 $R$-대수여서 바깥의 텐서곱에 곱셈이 정해지게 하는 데 쓴다.

**(5)** (i) (2)의 (ii)의 $j_S$는 $1$을 $1$로 보내는 환 준동형이므로 이것을 구조 사상으로 하는 가환 $S$-대수이다. 그 스칼라배는 $(s \otimes 1)(t \otimes b) = st \otimes b$이고, 스칼라의 확대의 (1)의 유일성에 의해 그 항목의 구조이다.

(ii) $P = R[X_1, \dots, X_n]$, $P_S = S[X_1, \dots, X_n]$이라 하고 $S$의 원소 $s$를 상수 다항식으로 보내는 준동형을 $\kappa_S : S \to P_S$라 하자. $P_S$는 $\kappa_S \circ \eta$를 구조 사상으로 하는 가환 $R$-대수이고, $\kappa_S$와 $f$를 $f^{\eta}$로 보내는 계수 사상은 $R$-대수 준동형이다(여러 변수의 대입 준동형의 (3)). (3)에 의해 $S \otimes_R P$는 영환이 아니고 $h(s \otimes f) = s f^{\eta}$인 $R$-대수 준동형 $h : S \otimes_R P \to P_S$가 정확히 하나 있다. $h(s \otimes 1) = \kappa_S(s)$이므로 $h$는 $S$-대수 준동형이다.

$S \otimes_R P$는 가환 $S$-대수이므로 유한생성 대수의 (1)에 의해 모든 $k$에서 $X_k$를 $1 \otimes X_k$로 보내는 $S$-대수 준동형 $g : P_S \to S \otimes_R P$가 있다. $h \circ g$는 모든 $X_k$를 $X_k$로 보내는 $S$-대수 준동형이므로 같은 번호의 유일성에 의해 항등함수이다. 한편 $f$를 $g(f^{\eta})$로 보내는 함수와 $f$를 $1 \otimes f$로 보내는 함수는 모두 $P \to S \otimes_R P$인 $R$-대수 준동형이고 $X_k$를 $1 \otimes X_k$로 보내므로 같다. 그래서
$$
\begin{aligned}
g(h(s \otimes f)) &= g(\kappa_S(s))\,g(f^{\eta}) \\
&= (s \otimes 1)(1 \otimes f) = s \otimes f
\end{aligned}
$$
이고 $g \circ h$는 항등함수이다. 따라서 $h$는 전단사이다.

(iii) $Q = R[X_1, \dots, X_{m+n}]$이라 하자. 유한생성 대수의 (1)에 의해 $f$를 $f(X_1, \dots, X_m)$으로, $g$를 $g(X_{m+1}, \dots, X_{m+n})$으로 보내는 $R$-대수 준동형이 있고, (3)에 의해 진술의 $R$-대수 준동형 $h$가 정확히 하나 있다. 거꾸로 $1 \le k \le m$이면 $X_k$를 $X_k \otimes 1$로, $1 \le k \le n$이면 $X_{m+k}$를 $1 \otimes X_k$로 보내는 $R$-대수 준동형 $g : Q \to R[X_1, \dots, X_m] \otimes_R R[X_1, \dots, X_n]$이 있다. $h \circ g$는 부정원을 움직이지 않으므로 항등함수이다. $g \circ h \circ j$는 $j$가 두 구조 사상 $j_A$, $j_B$ 가운데 어느 것이어도 부정원에서 $j$와 같은 $R$-대수 준동형이므로 $j$와 같고, (3)의 유일성에 의해 $g \circ h$는 항등함수이다.

**(6)** (i) $\pi$와 $\rho$는 $R$-대수 준동형이므로 (4)의 (i)에 의해 $\pi \otimes \rho$는 곱셈을 보존한다. 전사인 것과 핵은 [[right-exactness-of-tensor-product|텐서곱의 오른쪽 완전성]]의 (2)이다. 곱셈을 보존하고 덧셈을 보존하는 함수의 핵이므로 아이디얼이다([[ideal|아이디얼]]의 (5)).

(ii) $P$, $P_S$, $h$를 (5)의 (ii)의 것이라 하고 $\sigma : P \to P/K$를 표준 준동형이라 하자. (4)의 (i)과 준동형의 텐서곱의 (4)에 의해 $i_S \otimes \sigma : S \otimes_R P \to S \otimes_R (P/K)$는 곱셈을 보존하는 전사이고, 텐서곱의 오른쪽 완전성의 (1)의 (i)에서 자리를 바꾸면 그 핵은 $s \otimes f$($s \in S$, $f \in K$)가 생성한 $R$-부분가군이다. $r(s \otimes f) = \eta(r)s \otimes f$이므로 이것은 이런 원소의 유한 합 전체이고, $h$에 의한 상이 $K^e$이다. 따라서 $\theta = (i_S \otimes \sigma) \circ h^{-1} : P_S \to S \otimes_R (P/K)$는 덧셈과 곱셈을 보존하는 전사이고 핵이 $K^e$이며 $\theta(s f^{\eta}) = s \otimes (f + K)$이다. 그래서 $K^e$는 아이디얼이고, [[homomorphism-through-a-quotient-ring|몫환을 거치는 환 준동형]]의 (1)과 (2)에 의해 $\theta$는 진술의 환 동형사상을 유도한다. $P_S$의 원소는 모두 $s f^{\eta}$ 꼴의 유한 합($h$가 전사)이므로 하나뿐이다. $K^e = P_S$이면 왼쪽이 영환이므로 오른쪽도 그렇다.

$f_1, \dots, f_r$이 $K$를 생성한다고 하자. $f_i^{\eta} \in K^e$이므로 $f_1^{\eta}P_S + \cdots + f_r^{\eta}P_S \subseteq K^e$이다. $f = \sum_i f_i p_i \in K$이면 $s f^{\eta} = \sum_i f_i^{\eta}(s p_i^{\eta})$이므로 거꾸로의 포함도 성립한다.

**(7)** $a \in A$, $b \in B$이면 $a = p(a_1, \dots, a_m)$, $b = q(b_1, \dots, b_n)$인 $R$ 위의 다항식 $p$, $q$가 있고, 유한생성 대수의 (1)에 의해
$$
\begin{aligned}
a \otimes b &= j_A(a)\,j_B(b) \\
&= p(j_A(a_1), \dots, j_A(a_m)) \\
&\quad \cdot q(j_B(b_1), \dots, j_B(b_n))
\end{aligned}
$$
이다. 이것은 진술의 열이 생성한 부분환에 속하고, 그런 원소의 유한 합이 전체이다. 둘째 문장은 $a \otimes b = j_A(a)\,q(j_B(b_1), \dots, j_B(b_n))$이 $j_A(A)$를 포함하고 모든 $j_B(b_k)$를 원소로 갖는 모든 부분환에 속한다는 데서 나온다. 같은 (1)에 의해 $A$ 위에서 $j_B(b_1), \dots, j_B(b_n)$이 생성한 부분환이 그런 부분환이다.

**(8)** $\mathbb{C} \times \mathbb{C}$는 환의 직곱의 (1)과 (2)에 의해 단위원 $(1, 1)$을 갖는 가환환이고, 실수 $r$을 $(r, r)$로 보내는 함수를 구조 사상으로 하는 가환 $\mathbb{R}$-대수이다. $f(z) = (z, z)$와 $g(w) = (w, \overline{w})$는 $\mathbb{R}$-대수 준동형이다. $g$에서는 [[complex-conjugate|켤레복소수]]의 (6)을 쓴다. (3)에 의해 $h(z \otimes w) = (zw, z\overline{w})$인 $\mathbb{R}$-대수 준동형 $h$가 있고, 순수 텐서에서의 값이 정해졌으므로 이런 $\mathbb{R}$-준동형은 하나뿐이다.

$1$, $i$는 $\mathbb{R}$-가군 $\mathbb{C}$의 기저(복소수체의 (4))이므로 스칼라의 확대의 (5)에 의해 $\mathbb{C} \otimes_{\mathbb{R}} \mathbb{C}$의 모든 원소는 $\alpha, \beta \in \mathbb{C}$로 $\alpha \otimes 1 + \beta \otimes i$로 정확히 한 가지로 쓰인다. 그 상은 $(\alpha + \beta i, \alpha - \beta i)$이다. 주어진 $(u, v) \in \mathbb{C} \times \mathbb{C}$에 대하여 $\alpha + \beta i = u$, $\alpha - \beta i = v$인 $\alpha$, $\beta$는
$$
\alpha = \frac{u + v}{2}, \qquad \beta = \frac{u - v}{2i}
$$
로 정확히 하나씩 있다. 따라서 $h$는 전단사이다. 환의 직곱의 (7)에 의해 $\mathbb{C} \times \mathbb{C}$는 정역이 아니고, 환 동형사상은 $0$이 아닌 두 원소의 곱이 $0$이라는 것을 보존하므로 $\mathbb{C} \otimes_{\mathbb{R}} \mathbb{C}$도 정역이 아니다.
:::

## 예시와 반례

:::example[$\mathbb{C} \otimes_{\mathbb{R}} \mathbb{C}$ 안의 영인자]
(8)의 준동형은 $\frac{1}{2}(1 \otimes 1 - i \otimes i)$를 $\frac{1}{2}(1 - i^2, 1 + i^2) = (1, 0)$으로, $\frac{1}{2}(1 \otimes 1 + i \otimes i)$를 $(0, 1)$로 보냅니다. 두 원소는 $0$이 아니지만 곱은 $0$입니다. 직접 계산하면
$$
\begin{aligned}
&(1 \otimes 1 - i \otimes i)(1 \otimes 1 + i \otimes i) \\
&\quad = 1 \otimes 1 - i^2 \otimes i^2 \\
&\quad = 1 \otimes 1 - (-1) \otimes (-1) = 0
\end{aligned}
$$
입니다.
:::

:::example[관계식의 계수만 바꾸기]
$K$가 $\mathbb{Z}[X_1]$에서 $X_1^2 + 1$이 생성한 아이디얼이고 $B = \mathbb{Z}[X_1]/K$라 합시다. (6)의 (ii)에 의해 소수 $p$마다 $\mathbb{Z}_p \otimes_{\mathbb{Z}} B$는 $\mathbb{Z}_p[X_1]$을 $X_1^2 + 1$이 생성한 아이디얼로 나눈 환입니다.

$p = 5$이면 $X_1^2 + 1 = (X_1 - [2])(X_1 - [3])$입니다. $X_1 - [2]$와 $X_1 - [3]$이 생성한 두 아이디얼은 합이 차 $[1]$을 품으므로 서로소이고, [[comaximal-ideals|서로소인 아이디얼]]의 (2)에 의해 교집합이 곱, 곧 $X_1^2 + 1$이 생성한 아이디얼입니다. 따라서 [[chinese-remainder-theorem-for-rings|환의 중국인의 나머지 정리]]의 (3)에 의해 이 환은 $\mathbb{Z}_5 \times \mathbb{Z}_5$와 동형입니다. $p = 2$이면 $X_1^2 + 1 = (X_1 + [1])^2$이므로 $X_1 + [1]$의 류는 $0$이 아니고 제곱하면 $0$입니다. 같은 $B$에서 나온 환이지만 $p$에 따라 모양이 다릅니다.
:::

:::counterexample[$j_A$가 단사가 아닌 경우]
$A = \mathbb{Z}$, $B = \mathbb{Z}_2$이면 $\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2 \cong \mathbb{Z}_2$는 영환이 아니지만 $j_A(2) = 2 \otimes [1] = 1 \otimes [2] = 0$이므로 $j_A$는 단사가 아닙니다. $A$를 $A \otimes_R B$의 부분환으로 볼 수 있는 것은 $j_A$가 단사일 때뿐입니다.
:::

:::counterexample[두 체의 텐서곱이 영환인 경우]
(2)의 (iii)은 $R$가 체라는 가정을 씁니다. $\mathbb{Z}$ 위의 가환 대수 $\mathbb{Q}$와 $\mathbb{Z}_2$는 둘 다 체이지만 $1 \otimes [1] = \frac{1}{2} \otimes 2[1] = 0$이므로 $\mathbb{Q} \otimes_{\mathbb{Z}} \mathbb{Z}_2$는 영환입니다. (3)으로 읽으면, $\mathbb{Q}$와 $\mathbb{Z}_2$에서 함께 환 준동형을 받는 $1 \ne 0$인 가환환이 없다는 뜻입니다. 그런 환에서는 $2$가 가역원이면서 $0$이어야 합니다.
:::

## 확인 질문

:::check[$A$가 가환 $R$-대수이면 $a \otimes a'$을 $aa'$으로 보내는 함수 $A \otimes_R A \to A$는 $R$-대수 준동형인가?]
그렇습니다. (3)에서 $B = C = A$이고 $f$와 $g$가 모두 항등함수인 경우입니다. 이런 $f$, $g$가 있으므로 $A \otimes_R A$는 영환이 아닙니다. $\mathbb{C} \otimes_{\mathbb{R}} \mathbb{C}$에서 이 준동형은 (8)의 동형사상 다음에 첫째 성분을 취한 것입니다.
:::

:::check[$K^e = S[X_1, \dots, X_n]$이 되는 예는 무엇인가?]
$R = \mathbb{Z}$, $S = \mathbb{Z}_3$, $n = 0$이고 $K$가 $2$가 생성한 아이디얼이면 $K^e$는 $\mathbb{Z}_3$에서 $[2]$가 생성한 아이디얼이고 $[2][2] = [1]$이므로 전체입니다. 양쪽은 모두 영환이고, $\mathbb{Z}_3 \otimes_{\mathbb{Z}} \mathbb{Z}_2 = 0$과 맞습니다.
:::
