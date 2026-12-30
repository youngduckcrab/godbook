---
title: 체 위의 대수의 텐서곱
title_en: Tensor Product of Algebras over a Field
aliases: [비가환 대수의 텐서곱, 대수의 텐서곱의 중심화, 대수의 텐서곱의 보편 성질, 행렬대수의 텐서곱, tensor product of algebras over a field, tensor product of noncommutative algebras, centralizer of a tensor product]
kind: definition
field: ring-theory
msc: ["16S35", "16K20"]
level: undergrad
summary: 곱셈이 가환이 아니어도 되는 두 대수의 텐서곱에 자리마다 곱하는 곱셈을 준다. 상이 서로 교환하는 준동형의 짝을 하나로 묶는다는 보편 성질을 증명하고, 행렬대수와의 텐서곱이 행렬대수라는 것, 큰 대수 안에서 텐서곱을 알아보는 방법, 텐서곱의 중심화와 중심이 자리마다 구해진다는 것을 보인다.
requires: [field, tensor-algebra, center-and-opposite-ring, tensor-product-of-modules, tensor-product-of-module-homomorphisms, modules-vector-spaces-and-abelian-groups, matrix-ring-over-a-ring, bilinear-map-of-modules, tensor-product-of-commutative-algebras, tensor-product-of-free-modules, basis-extension-over-a-field, symmetry-and-associativity-of-tensor-product, extension-of-scalars, tensor-product-and-direct-sums, right-exactness-of-tensor-product, linear-maps-over-a-field, division-ring]
proof: full
sources:
  - ref: coquand-lombardi-neuwirth-central-simple-algebras
    loc: "1절의 Basic definitions, p.3; Basic examples, p.4"
    checked: original
    note: "출처는 유한 기저를 갖는 대수만 다루고, 한 대수의 곱셈표를 다른 대수 위의 자유 가군에 그대로 준 것으로 텐서곱을 만든다. 보편 성질은 각주 8 에 있고, B ⊗ M_q(F) 가 M_q(B)라는 것도 p.3 에 있다. 이 항목은 곱셈을 가군의 텐서곱의 보편 성질로 만든다."
  - ref: stacks-project-brauer
    loc: "Lemma 0749, brauer.tex:177–190; Lemma 074A, brauer.tex:192–206"
    checked: original
    note: "0749 는 텐서곱의 중심화가 중심화의 텐서곱이라는 것이고, 074A 는 중심에 관한 것이다. (7)은 이것을 유한차원 대수에서만 진술하고 기저로 증명한다."
  - ref: etingof-introduction-to-representation-theory
    loc: "2.10절 Representations of tensor products, 첫머리의 글과 Exercise, Remark 2.27, p.31"
    checked: original
    note: "출처는 A ⊗ B 의 곱셈을 식으로 적는다. (5)의 (ii)의 동형은 바로 뒤의 Exercise 이다. Remark 2.27 은 A = B = C(x) 일 때 A ⊗ B 가 체가 아니라고 적는다. 둘째 확인 질문의 끝에서 체끼리의 텐서곱이 나눗셈환이 아닐 수 있다고 한 것과 같은 결론이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $A$, $B$, $C$가 [[tensor-algebra|텐서 대수]]의 뜻에서 $k$-대수라 하자. 단위원은 $0$과 다르고, 곱셈은 가환이 아니어도 된다. $k \subseteq Z(A)$로 보는 약속, 부분대수, 중심화 $C_A(S)$, 중심 $Z(A)$, 반대환 $A^{\mathrm{op}}$, 유한차원이라는 말은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이다. 텐서곱 $A \otimes_k B$는 두 $k$-가군의 [[tensor-product-of-modules|가군의 텐서곱]]이고, 준동형의 텐서곱은 [[tensor-product-of-module-homomorphisms|준동형의 텐서곱]]의 것이다. $k$-가군과 $k$ 위의 벡터공간, 부분가군과 부분공간은 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)로 같은 것으로 본다. 행렬환 $M_{n \times n}(A)$는 [[matrix-ring-over-a-ring|환 위의 행렬환]]의 것이다.

**부분공간의 텐서곱.** $X$가 $A$의, $Y$가 $B$의 부분공간이면, $x \in X$, $y \in Y$인 $x \otimes y$ 전체가 생성한 $A \otimes_k B$의 부분공간도 $X \otimes_k Y$로 쓴다. (1)의 (i)에 의해 이것은 $X$와 $Y$의 텐서곱과 같은 것으로 보아도 된다.

**텐서곱의 곱셈.** (2)에 의해 $A \otimes_k B$ 위에는 모든 $a, a' \in A$, $b, b' \in B$에서
$$
(a \otimes b)(a' \otimes b') = aa' \otimes bb'
$$
인 [[bilinear-map-of-modules|쌍선형사상]]인 곱셈이 정확히 하나 있다. 이 곱셈을 준 $A \otimes_k B$를 $A$와 $B$의 **대수의 텐서곱**(tensor product of algebras)이라 한다.

다음이 성립한다.

1. (부분공간) $X$가 $A$의, $Y$가 $B$의 부분공간이라 하자.
   - (i) $x \otimes y$를 $x \otimes y$로 보내는 $k$-준동형 $X \otimes_k Y \to A \otimes_k B$는 단사이다.
   - (ii) $a \in A$, $b \in B$가 모두 $0$이 아니면 $a \otimes b \ne 0$이다.
   - (iii) $X$와 $Y$가 유한차원이면 $\dim_k (X \otimes_k Y) = \dim_k X \cdot \dim_k Y$이다.
   - (iv) $y_1, \dots, y_n$이 $B$의 일차독립인 열이고 $a_1, \dots, a_n \in A$이면, $\sum_{i=1}^{n} a_i \otimes y_i = 0$인 것은 정확히 모든 $a_i$가 $0$일 때이다. 자리를 바꾸어도 같다.
2. (곱셈)
   - (i) 위의 등식을 만족하는 쌍선형사상인 곱셈이 정확히 하나 있다. 이 곱셈으로 $A \otimes_k B$는 단위원이 $1 \otimes 1$이고 $c \in k$를 $c(1 \otimes 1)$로 보내는 함수를 구조 사상으로 하는 $k$-대수이다. 그 스칼라배는 텐서곱의 스칼라배이다.
   - (ii) $j_A(a) = a \otimes 1$인 $j_A : A \to A \otimes_k B$와 $j_B(b) = 1 \otimes b$인 $j_B : B \to A \otimes_k B$는 단사인 $k$-대수 준동형이다. $a \otimes b = j_A(a)j_B(b) = j_B(b)j_A(a)$이다.
   - (iii) $A'$이 $A$의, $B'$이 $B$의 부분대수이면 $A' \otimes_k B'$은 $A \otimes_k B$의 부분대수이고, 그 곱셈은 대수의 텐서곱 $A' \otimes_k B'$의 것이다.
   - (iv) $A$와 $B$가 가환환이면 이것은 [[tensor-product-of-commutative-algebras|가환 대수의 텐서곱]]과 같다. $A \otimes_k B$가 가환환인 것은 정확히 $A$와 $B$가 가환환일 때이다.
3. (보편 성질) $f : A \to C$와 $g : B \to C$가 $k$-대수 준동형이라 하자. $h \circ j_A = f$, $h \circ j_B = g$인 $k$-대수 준동형 $h : A \otimes_k B \to C$가 있는 것은 정확히 모든 $a \in A$, $b \in B$에서 $f(a)g(b) = g(b)f(a)$일 때이다. 이때 $h$는 하나뿐이고 $h(a \otimes b) = f(a)g(b)$이다.
4. (준동형과 동형사상)
   - (i) $A_1$, $B_1$도 $k$-대수이고 $f : A \to A_1$, $g : B \to B_1$이 $k$-대수 준동형이면 $f \otimes g : A \otimes_k B \to A_1 \otimes_k B_1$은 $k$-대수 준동형이다. $f$와 $g$가 모두 단사이면 $f \otimes g$는 단사이고, 모두 동형사상이면 동형사상이다.
   - (ii) $a \otimes b$를 $b \otimes a$로 보내는 $A \otimes_k B \to B \otimes_k A$, $(a \otimes b) \otimes c$를 $a \otimes (b \otimes c)$로 보내는 $(A \otimes_k B) \otimes_k C \to A \otimes_k (B \otimes_k C)$, $c \otimes a$를 $ca$로 보내는 $k \otimes_k A \to A$는 $k$-대수의 동형사상이다.
   - (iii) $(A \otimes_k B)^{\mathrm{op}} = A^{\mathrm{op}} \otimes_k B^{\mathrm{op}}$이다.
   - (iv) $h$가 자연수이고 $A_1, \dots, A_h$가 $k$-대수의 열이면, $a \otimes b$를 $i$번째 성분이 $a_i \otimes b$인 원소로 보내는 $k$-대수의 동형사상 $\bigl(\prod_{i=1}^{h} A_i\bigr) \otimes_k B \to \prod_{i=1}^{h} (A_i \otimes_k B)$가 있다.
   - (v) $I$가 $B$의 양쪽 아이디얼이면 $A \otimes_k I$는 $A \otimes_k B$의 양쪽 아이디얼이다. $I \ne B$이고 $\pi : B \to B/I$가 표준 준동형이면 $i_A \otimes \pi : A \otimes_k B \to A \otimes_k (B/I)$는 전사인 $k$-대수 준동형이고 그 핵은 $A \otimes_k I$이다. $b \in B$에 대하여 $1 \otimes b \in A \otimes_k I$인 것은 정확히 $b \in I$일 때이다. 자리를 바꾸어도 같다.
5. (행렬대수) $m$, $n$이 자연수라 하자.
   - (i) $E \otimes a$를 $(i, j)$ 성분이 $e_{i,j}a$인 행렬로 보내는 $k$-대수의 동형사상 $M_{n \times n}(k) \otimes_k A \to M_{n \times n}(A)$가 있다. 여기서 $e_{i,j}$는 $E$의 $(i, j)$ 성분이다.
   - (ii) $E \otimes F$를 [[tensor-product-of-free-modules|크로네커 곱]] $E \otimes F$로 보내는 $k$-대수의 동형사상 $M_{m \times m}(k) \otimes_k M_{n \times n}(k) \to M_{mn \times mn}(k)$가 있다.
   - (iii) $k$-대수로서 $M_{m \times m}(A) \otimes_k M_{n \times n}(B) \cong M_{mn \times mn}(A \otimes_k B)$이다.
6. (안에서 알아보기) $C$가 유한차원이고 $A$와 $B$가 $C$의 부분대수이며, 모든 $a \in A$, $b \in B$에서 $ab = ba$이고 $\dim_k C = \dim_k A \cdot \dim_k B$라 하자. $a \otimes b$를 $ab$로 보내는 $k$-대수 준동형 $h : A \otimes_k B \to C$에 대하여 다음은 서로 동치이다. (가) $h$는 동형사상이다. (나) $a \in A$, $b \in B$인 $ab$ 전체가 $C$를 생성한다. (다) $h$는 단사이다.
7. (중심화와 중심) $A$와 $B$가 유한차원이고 $A'$이 $A$의, $B'$이 $B$의 부분대수이면
   $$
   \begin{aligned}
   &C_{A \otimes_k B}(A' \otimes_k B') \\
   &\quad = C_A(A') \otimes_k C_B(B')
   \end{aligned}
   $$
   이다. 특히 $Z(A \otimes_k B) = Z(A) \otimes_k Z(B)$이고, $j_A(A)$의 중심화는 $Z(A) \otimes_k B$이다.
:::

:::english
Let $k$ be a field and let $A$, $B$, $C$ be $k$-algebras in the sense of the entry on the tensor algebra. The identity differs from $0$, and multiplication need not be commutative. The convention $k \subseteq Z(A)$, subalgebras, the centralizer $C_A(S)$, the center $Z(A)$, the opposite ring $A^{\mathrm{op}}$ and the term finite-dimensional are those of the entry on the center and the opposite ring. The tensor product $A \otimes_k B$ is the tensor product of the two $k$-modules, and tensor products of homomorphisms are those of the corresponding entry. We identify $k$-modules with vector spaces over $k$, and submodules with subspaces. The matrix ring $M_{n \times n}(A)$ is that of the entry on matrix rings over a ring.

**Tensor products of subspaces.** If $X$ is a subspace of $A$ and $Y$ a subspace of $B$, we also write $X \otimes_k Y$ for the subspace of $A \otimes_k B$ generated by all $x \otimes y$ with $x \in X$, $y \in Y$. By (1)(i) it may be identified with the tensor product of $X$ and $Y$.

**The multiplication.** By (2) there is exactly one multiplication on $A \otimes_k B$ that is a bilinear map and satisfies
$$
(a \otimes b)(a' \otimes b') = aa' \otimes bb'
$$
for all $a, a' \in A$ and $b, b' \in B$. With this multiplication $A \otimes_k B$ is called the **tensor product of the algebras** $A$ and $B$.

The following hold.

1. (Subspaces) Let $X$ be a subspace of $A$ and $Y$ a subspace of $B$.
   - (i) The $k$-homomorphism $X \otimes_k Y \to A \otimes_k B$ sending $x \otimes y$ to $x \otimes y$ is injective.
   - (ii) If $a \in A$ and $b \in B$ are both nonzero, then $a \otimes b \ne 0$.
   - (iii) If $X$ and $Y$ are finite-dimensional, then $\dim_k (X \otimes_k Y) = \dim_k X \cdot \dim_k Y$.
   - (iv) If $y_1, \dots, y_n$ is a linearly independent sequence in $B$ and $a_1, \dots, a_n \in A$, then $\sum_{i=1}^{n} a_i \otimes y_i = 0$ exactly when all $a_i$ are $0$. The same holds with the two places interchanged.
2. (Multiplication)
   - (i) There is exactly one multiplication that is a bilinear map and satisfies the equation above. With it $A \otimes_k B$ is a $k$-algebra with identity $1 \otimes 1$ whose structure map sends $c \in k$ to $c(1 \otimes 1)$. Its scalar multiplication is that of the tensor product.
   - (ii) The maps $j_A : A \to A \otimes_k B$, $j_A(a) = a \otimes 1$, and $j_B : B \to A \otimes_k B$, $j_B(b) = 1 \otimes b$, are injective $k$-algebra homomorphisms, and $a \otimes b = j_A(a)j_B(b) = j_B(b)j_A(a)$.
   - (iii) If $A'$ is a subalgebra of $A$ and $B'$ a subalgebra of $B$, then $A' \otimes_k B'$ is a subalgebra of $A \otimes_k B$, and its multiplication is that of the tensor product of the algebras $A'$ and $B'$.
   - (iv) If $A$ and $B$ are commutative rings, this is the tensor product of commutative algebras. The ring $A \otimes_k B$ is commutative exactly when $A$ and $B$ are commutative.
3. (Universal property) Let $f : A \to C$ and $g : B \to C$ be $k$-algebra homomorphisms. A $k$-algebra homomorphism $h : A \otimes_k B \to C$ with $h \circ j_A = f$ and $h \circ j_B = g$ exists exactly when $f(a)g(b) = g(b)f(a)$ for all $a \in A$, $b \in B$. In that case $h$ is unique and $h(a \otimes b) = f(a)g(b)$.
4. (Homomorphisms and isomorphisms)
   - (i) If $A_1$, $B_1$ are $k$-algebras and $f : A \to A_1$, $g : B \to B_1$ are $k$-algebra homomorphisms, then $f \otimes g : A \otimes_k B \to A_1 \otimes_k B_1$ is a $k$-algebra homomorphism. It is injective if both $f$ and $g$ are injective, and an isomorphism if both are isomorphisms.
   - (ii) The maps $A \otimes_k B \to B \otimes_k A$ sending $a \otimes b$ to $b \otimes a$, $(A \otimes_k B) \otimes_k C \to A \otimes_k (B \otimes_k C)$ sending $(a \otimes b) \otimes c$ to $a \otimes (b \otimes c)$, and $k \otimes_k A \to A$ sending $c \otimes a$ to $ca$ are isomorphisms of $k$-algebras.
   - (iii) $(A \otimes_k B)^{\mathrm{op}} = A^{\mathrm{op}} \otimes_k B^{\mathrm{op}}$.
   - (iv) If $h$ is a natural number and $A_1, \dots, A_h$ are $k$-algebras, there is an isomorphism of $k$-algebras $\bigl(\prod_{i=1}^{h} A_i\bigr) \otimes_k B \to \prod_{i=1}^{h} (A_i \otimes_k B)$ sending $a \otimes b$ to the element whose $i$-th component is $a_i \otimes b$.
   - (v) If $I$ is a two-sided ideal of $B$, then $A \otimes_k I$ is a two-sided ideal of $A \otimes_k B$. If $I \ne B$ and $\pi : B \to B/I$ is the canonical homomorphism, then $i_A \otimes \pi : A \otimes_k B \to A \otimes_k (B/I)$ is a surjective $k$-algebra homomorphism with kernel $A \otimes_k I$. For $b \in B$ we have $1 \otimes b \in A \otimes_k I$ exactly when $b \in I$. The same holds with the two places interchanged.
5. (Matrix algebras) Let $m$ and $n$ be natural numbers.
   - (i) There is an isomorphism of $k$-algebras $M_{n \times n}(k) \otimes_k A \to M_{n \times n}(A)$ sending $E \otimes a$ to the matrix with $(i, j)$ entry $e_{i,j}a$, where $e_{i,j}$ is the $(i, j)$ entry of $E$.
   - (ii) There is an isomorphism of $k$-algebras $M_{m \times m}(k) \otimes_k M_{n \times n}(k) \to M_{mn \times mn}(k)$ sending $E \otimes F$ to the Kronecker product $E \otimes F$.
   - (iii) $M_{m \times m}(A) \otimes_k M_{n \times n}(B) \cong M_{mn \times mn}(A \otimes_k B)$ as $k$-algebras.
6. (Recognition) Let $C$ be finite-dimensional and let $A$, $B$ be subalgebras of $C$ such that $ab = ba$ for all $a \in A$, $b \in B$ and $\dim_k C = \dim_k A \cdot \dim_k B$. For the $k$-algebra homomorphism $h : A \otimes_k B \to C$ sending $a \otimes b$ to $ab$, the following are equivalent. (가) $h$ is an isomorphism. (나) The products $ab$ with $a \in A$, $b \in B$ generate $C$. (다) $h$ is injective.
7. (Centralizers and center) If $A$ and $B$ are finite-dimensional, $A'$ is a subalgebra of $A$ and $B'$ a subalgebra of $B$, then
   $$
   \begin{aligned}
   &C_{A \otimes_k B}(A' \otimes_k B') \\
   &\quad = C_A(A') \otimes_k C_B(B').
   \end{aligned}
   $$
   In particular $Z(A \otimes_k B) = Z(A) \otimes_k Z(B)$, and the centralizer of $j_A(A)$ is $Z(A) \otimes_k B$.
:::

## 직관

두 대수 $A$와 $B$를 한 대수 안에 넣되, $A$의 원소와 $B$의 원소가 서로 간섭하지 않게 하고 싶습니다. $A$의 원소끼리는 $A$의 규칙으로, $B$의 원소끼리는 $B$의 규칙으로 곱하고, $A$의 원소와 $B$의 원소는 순서를 바꾸어도 된다고 정합니다. 그러면 $ab \cdot a'b' = aa' \cdot bb'$이 됩니다. 대수의 텐서곱은 이 규칙 말고는 아무 관계도 더하지 않은 대수입니다.

가환 대수에서는 준동형 $f$와 $g$를 아무렇게나 골라도 하나로 묶을 수 있었습니다. 여기서는 $f(a)$와 $g(b)$가 교환한다는 조건이 필요합니다. 텐서곱 안에서 $a \otimes 1$과 $1 \otimes b$가 교환하기 때문입니다.

행렬대수와의 텐서곱은 성분을 바꾸는 일입니다. $M_{n \times n}(k) \otimes_k A$는 성분이 $A$에 속하는 행렬의 대수이고, 행렬대수끼리의 텐서곱은 행렬을 성분으로 하는 큰 행렬의 대수입니다.

## 증명

:::idea
텐서의 등식을 확인할 때는 한쪽 자리에 일차독립인 열을 놓는다. 그러면 반대쪽 자리의 계수가 하나로 정해지므로 등식을 계수마다 읽을 수 있다.
:::

:::hint
$w \in A \otimes_k B$가 $a \otimes 1$과 교환한다는 조건을 보려면, $B$의 기저 $b_1, \dots, b_n$으로 $w = \sum a_i \otimes b_i$라 쓰고 $(a \otimes 1)w - w(a \otimes 1)$을 계산한다.
:::

:::hint
$b'$을 오른쪽에서 곱하는 일은 자리마다의 선형사상이다. $a'$과 $b'$에 이 사상들의 텐서곱을 대응시키면 쌍선형이다.
:::

:::proof
**1의 증명.** (i) $X \otimes_k Y$의 원소 $t = \sum_{l=1}^{r} x_l \otimes y_l$이 $A \otimes_k B$에서 $0$이라 하자. [[tensor-product-of-modules|가군의 텐서곱]]의 (7)의 (i)에 의해, 모든 $x_l$을 품는 $A$의 유한차원 부분공간 $A_0$과 모든 $y_l$을 품는 $B$의 유한차원 부분공간 $B_0$이 있어 $A_0 \otimes_k B_0$에서 $t = 0$이다. [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)와 (2)에 의해 $X \cap A_0$의 기저를 $A_0$의 기저로, $Y \cap B_0$의 기저를 $B_0$의 기저로 늘린다. [[tensor-product-of-free-modules|자유 가군의 텐서곱]]의 (2)에 의해 $X \cap A_0$과 $Y \cap B_0$의 텐서 기저는 $A_0 \otimes_k B_0$의 텐서 기저의 일부로 간다. 따라서 $(X \cap A_0) \otimes_k (Y \cap B_0) \to A_0 \otimes_k B_0$은 단사이고, $(X \cap A_0) \otimes_k (Y \cap B_0)$에서 $t = 0$이다. 가군의 텐서곱의 (7)의 마지막 문장에 의해 $X \otimes_k Y$에서도 $t = 0$이다.

(ii) $a$는 $ka$의 기저이고 $b$는 $kb$의 기저이므로 자유 가군의 텐서곱의 (2)에 의해 $a \otimes b$는 $ka \otimes_k kb$의 기저이다. 특히 $0$이 아니고, (i)에 의해 $A \otimes_k B$에서도 $0$이 아니다.

(iii) 자유 가군의 텐서곱의 (2)이다.

(iv) $Y$를 $y_1, \dots, y_n$이 생성한 부분공간이라 하면 이 열은 $Y$의 기저이다. [[symmetry-and-associativity-of-tensor-product|텐서곱의 교환과 결합]]의 (1)로 자리를 바꾸고 자유 가군의 텐서곱의 (1)을 쓰면 $A \otimes_k Y$에서 $\sum a_i \otimes y_i = 0$인 것은 정확히 모든 $a_i$가 $0$일 때이다. (i)에 의해 $A \otimes_k B$에서도 같다.

**2의 증명.** (i) $a' \in A$와 $b' \in B$에 대하여 $\rho_{a'}(x) = xa'$, $\sigma_{b'}(y) = yb'$인 $\rho_{a'} : A \to A$와 $\sigma_{b'} : B \to B$는 $k$-준동형이고, $a'$과 $b'$에 관하여 선형이다. 따라서 [[tensor-product-of-module-homomorphisms|준동형의 텐서곱]]의 (3)과 [[bilinear-map-of-modules|가군의 쌍선형사상]]의 (3)의 (i)에 의해 $(a', b')$에 $\rho_{a'} \otimes \sigma_{b'}$을 대응시키는 함수는 쌍선형사상이다. 가군의 텐서곱의 (4)로 이것이 정하는 준동형을 $\Phi$라 하고, $w, w' \in A \otimes_k B$에 대하여 $ww' = \Phi(w')(w)$로 정한다. 이 곱셈은 쌍선형사상이고 $(a \otimes b)(a' \otimes b') = aa' \otimes bb'$이다. 순수 텐서가 $A \otimes_k B$를 생성하므로 쌍선형사상의 (4)에 의해 이런 곱셈은 하나뿐이다.

$(ww')w''$과 $w(w'w'')$은 $w$, $w'$, $w''$ 각각에 관하여 선형이고, 순수 텐서에서 $A$와 $B$의 결합법칙에 의해 같다. 모든 원소가 순수 텐서의 유한 합이므로 언제나 같다. 같은 까닭으로 $(1 \otimes 1)w = w = w(1 \otimes 1)$이다. 분배법칙은 쌍선형이라는 것에서 나오고, (1)의 (ii)에 의해 $1 \otimes 1 \ne 0$이다. 곱셈이 쌍선형사상이므로 [[tensor-algebra|텐서 대수]]의 (1)의 (ii)에 의해 $A \otimes_k B$는 진술의 구조 사상을 갖는 $k$-대수이다.

(ii) $j_A$는 $k$-준동형이고 $j_A(aa') = aa' \otimes 1 = j_A(a)j_A(a')$, $j_A(1) = 1 \otimes 1$이므로 텐서 대수의 (1)의 (iii)에 의해 $k$-대수 준동형이다. $a \ne 0$이면 (1)의 (ii)에 의해 $a \otimes 1 \ne 0$이므로 단사이다. $j_B$도 같다. 마지막 등식은 곱셈의 식이다.

(iii) $A' \otimes_k B'$은 부분공간이고 $1 \otimes 1$을 품으며, 순수 텐서의 곱이 다시 $A' \otimes_k B'$에 속하므로 곱셈에 닫혀 있다. 그 곱셈은 쌍선형사상이고 위의 등식을 만족하므로 (i)의 유일성에 의해 대수의 텐서곱의 것이다.

(iv) $A$와 $B$가 가환환이면 두 곱셈은 같은 등식을 만족하는 쌍선형사상이므로 (i)의 유일성에 의해 같고, [[tensor-product-of-commutative-algebras|가환 대수의 텐서곱]]의 (1)에 의해 $A \otimes_k B$는 가환환이다. 거꾸로 $A \otimes_k B$가 가환환이면 (ii)에 의해 $A$와 $B$는 그 부분환과 동형이므로 가환환이다.

**3의 증명.** $h$가 있으면 $f(a)g(b) = h(j_A(a)j_B(b)) = h(j_B(b)j_A(a)) = g(b)f(a)$이고 $h(a \otimes b) = f(a)g(b)$이다. 순수 텐서가 생성하므로 $h$는 하나뿐이다. 거꾸로 모든 $f(a)$와 $g(b)$가 교환한다고 하자. $(a, b)$에 $f(a)g(b)$를 대응시키는 함수는 쌍선형사상이므로 가군의 텐서곱의 (4)에 의해 $h(a \otimes b) = f(a)g(b)$인 $k$-준동형 $h$가 있다. $h(1 \otimes 1) = 1$이고
$$
\begin{aligned}
&h\bigl((a \otimes b)(a' \otimes b')\bigr) \\
&\quad = f(a)f(a')g(b)g(b') \\
&\quad = f(a)g(b)f(a')g(b') \\
&\quad = h(a \otimes b)h(a' \otimes b')
\end{aligned}
$$
이다. $h(ww')$과 $h(w)h(w')$은 $w$와 $w'$ 각각에 관하여 선형이므로 언제나 같고, 텐서 대수의 (1)의 (iii)에 의해 $h$는 $k$-대수 준동형이다. $h(j_A(a)) = f(a)$, $h(j_B(b)) = g(b)$이다.

**4의 증명.** 이 증명에서 "순수 텐서에서 곱을 보존한다"고 하면, (3)의 증명의 끝에서처럼 쌍선형이라는 것에 의해 모든 원소에서 곱을 보존한다.

(i) $f \otimes g$는 $1 \otimes 1$을 $1 \otimes 1$로 보내고 순수 텐서에서 곱을 보존한다. 둘 다 동형사상이면 준동형의 텐서곱의 (5)의 (ii)에 의해 동형사상이다. 둘 다 단사이면 $f \otimes g$는 동형사상 $A \otimes_k B \to f(A) \otimes_k g(B)$와 (1)의 (i)의 단사 준동형 $f(A) \otimes_k g(B) \to A_1 \otimes_k B_1$의 합성이므로 단사이다.

(ii) 텐서곱의 교환과 결합의 (1)과 (3), [[extension-of-scalars|스칼라의 확대]]의 (7)의 (i)에 의해 세 함수는 $k$-가군의 동형사상이다. 모두 단위원을 단위원으로 보내고 순수 텐서에서 곱을 보존한다.

(iii) $A^{\mathrm{op}}$와 $B^{\mathrm{op}}$는 $A$, $B$와 같은 $k$-가군이므로 두 쪽은 같은 $k$-가군이다. 왼쪽의 곱에서 $a \otimes b$와 $a' \otimes b'$의 곱은 $(a' \otimes b')(a \otimes b) = a'a \otimes b'b$이고 오른쪽의 곱에서도 그렇다. (2)의 (i)의 유일성에 의해 두 곱셈은 같다.

(iv) $k$-가군으로서 직곱은 직합이므로 [[tensor-product-and-direct-sums|텐서곱과 직합]]의 (2)에 의해 이 함수는 $k$-가군의 동형사상이다. 단위원을 보존하고 순수 텐서에서 곱을 보존한다.

(v) $a, a' \in A$, $b' \in B$, $b \in I$이면 $(a' \otimes b')(a \otimes b) = a'a \otimes b'b$와 $(a \otimes b)(a' \otimes b') = aa' \otimes bb'$은 $A \otimes_k I$에 속하므로 $A \otimes_k I$는 양쪽 아이디얼이다. $I \ne B$이면 $i_A \otimes \pi$는 (i)에 의해 $k$-대수 준동형이다. [[right-exactness-of-tensor-product|텐서곱의 오른쪽 완전성]]의 (2)를 $i_A$와 $\pi$에 쓰면 이것은 전사이고 그 핵은 $b \in I$인 $a \otimes b$ 전체가 생성한 부분공간 $A \otimes_k I$이다. $b \notin I$이면 $b + I \ne 0$이고 (1)의 (ii)에 의해 $1 \otimes (b + I) \ne 0$이므로 $1 \otimes b$는 핵에 속하지 않는다. $I = B$이면 마지막 동치는 분명하다. 자리를 바꾼 것은 (ii)의 첫째 동형사상에서 나온다.

**5의 증명.** (i) $f$를 $E$를 $k \subseteq A$의 원소를 성분으로 하는 행렬로 보는 함수 $M_{n \times n}(k) \to M_{n \times n}(A)$, $g$를 $a$를 $aI_n$으로 보내는 함수라 하자. [[matrix-ring-over-a-ring|환 위의 행렬환]]의 (4)의 (i), (2)의 (iii), (8)에 의해 둘은 $k$-대수 준동형이다. $k \subseteq Z(A)$이므로 $f(E)g(a)$와 $g(a)f(E)$의 $(i, j)$ 성분은 둘 다 $e_{i,j}a = ae_{i,j}$이다. (3)에 의해 진술의 $k$-대수 준동형이 있다. $n^2$개의 $E_{i,j}$는 $M_{n \times n}(k)$의 기저이므로 자유 가군의 텐서곱의 (1)에 의해 $M_{n \times n}(k) \otimes_k A$의 모든 원소는 $\sum_{i,j} E_{i,j} \otimes a_{i,j}$로 정확히 한 가지로 쓰이고, 그 상은 $(i, j)$ 성분이 $a_{i,j}$인 행렬이다. 따라서 전단사이다.

(ii) (i)에서 $A = M_{n \times n}(k)$로 둔 동형사상과 환 위의 행렬환의 (6)의 (i)의 동형사상 $M_{m \times m}(M_{n \times n}(k)) \to M_{mn \times mn}(k)$를 합성한다. $E \otimes F$는 $((p-1)n + i,\ (q-1)n + j)$ 성분이 $e_{p,q}f_{i,j}$인 행렬로 가고, 이것은 크로네커 곱이다.

(iii) 텐서곱의 교환과 결합의 (4)의 가운데 맞바꾸기는 순수 텐서에서 곱을 보존하므로 $k$-대수의 동형사상이다. (i), (4)의 (i), (ii)를 함께 쓰면
$$
\begin{aligned}
&M_{m \times m}(A) \otimes_k M_{n \times n}(B) \\
&\ \cong \bigl(M_{m \times m}(k) \otimes_k M_{n \times n}(k)\bigr) \\
&\qquad \otimes_k (A \otimes_k B) \\
&\ \cong M_{mn \times mn}(A \otimes_k B)
\end{aligned}
$$
이다.

**6의 증명.** (3)을 두 포함 함수에 쓰면 $h$가 있다. (1)의 (iii)에 의해 $A \otimes_k B$와 $C$의 차원이 같으므로 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (6)에 의해 $h$가 단사인 것, 전사인 것, 동형사상인 것은 서로 같다. $h$의 상은 $ab$ 전체가 생성한 부분공간이므로 (나)는 $h$가 전사라는 것이다.

**7의 증명.** $a \in A'$, $b \in B'$이고 $x \in C_A(A')$, $y \in C_B(B')$이면 $(a \otimes b)(x \otimes y) = ax \otimes by = xa \otimes yb = (x \otimes y)(a \otimes b)$이므로 오른쪽은 왼쪽에 포함된다.

$w$가 $A' \otimes_k B'$의 모든 원소와 교환한다고 하자. $b_1, \dots, b_n$을 $B$의 기저라 하고 $w = \sum_{i=1}^{n} a_i \otimes b_i$로 쓴다. $a \in A'$이면
$$
\begin{aligned}
0 &= (a \otimes 1)w - w(a \otimes 1) \\
&= \sum_{i=1}^{n} (aa_i - a_ia) \otimes b_i
\end{aligned}
$$
이므로 (1)의 (iv)에 의해 모든 $i$에서 $aa_i = a_ia$이다. 곧 $a_i \in C_A(A')$이다. 이제 $c_1, \dots, c_r$을 $C_A(A')$의 기저라 하고 $w = \sum_{j=1}^{r} c_j \otimes y_j$로 다시 쓴다. $b \in B'$이면
$$
\begin{aligned}
0 &= (1 \otimes b)w - w(1 \otimes b) \\
&= \sum_{j=1}^{r} c_j \otimes (by_j - y_jb)
\end{aligned}
$$
이므로 다시 (1)의 (iv)에 의해 $y_j \in C_B(B')$이다. 따라서 $w \in C_A(A') \otimes_k C_B(B')$이다. $A' = A$, $B' = B$로 두면 중심의 식이 나온다. $A' = A$, $B' = k$로 두면 $C_B(k) = B$이고 $A \otimes_k k = j_A(A)$이므로 마지막 식이 나온다.
:::

## 예시와 반례

:::example[$2 \times 2$ 행렬 둘의 텐서곱]
(5)의 (ii)에서 $m = n = 2$이면 $M_{2 \times 2}(k) \otimes_k M_{2 \times 2}(k) \cong M_{4 \times 4}(k)$입니다. $E_{1,2} \otimes I_2$는 $E_{1,3} + E_{2,4}$로, $I_2 \otimes E_{1,2}$는 $E_{1,2} + E_{3,4}$로 갑니다. 두 상의 곱은
$$
\begin{aligned}
&(E_{1,3} + E_{2,4})(E_{1,2} + E_{3,4}) \\
&\quad = E_{1,4} \\
&\quad = (E_{1,2} + E_{3,4})(E_{1,3} + E_{2,4})
\end{aligned}
$$
로 순서를 바꾸어도 같고, $E_{1,2} \otimes E_{1,2}$의 상입니다.
:::

:::example[차원으로 알아보기]
$C = M_{4 \times 4}(k)$라 하고, $F \in M_{2 \times 2}(k)$에 대한 크로네커 곱 $F \otimes I_2$ 전체를 $A$, $I_2 \otimes F$ 전체를 $B$라 하겠습니다. $(F \otimes I_2)(I_2 \otimes F') = F \otimes F' = (I_2 \otimes F')(F \otimes I_2)$이므로 두 부분대수는 교환하고, 차원은 $16 = 4 \cdot 4$입니다. 크로네커 곱 $E_{p,q} \otimes E_{i,j}$ 전체가 $C$를 생성하므로 (6)의 (나)가 성립합니다. 곱셈표를 견주지 않고, 두 부분대수가 교환하는지와 곱이 전체를 생성하는지만 보면 됩니다.
:::

:::counterexample[교환하지 않는 두 준동형은 묶을 수 없다]
$A = B = C = M_{2 \times 2}(k)$이고 $f$와 $g$가 모두 항등함수이면, $E_{1,2}E_{2,1} = E_{1,1}$이고 $E_{2,1}E_{1,2} = E_{2,2}$이므로 (3)의 조건이 성립하지 않습니다. $a \otimes b$를 $ab$로 보내는 $k$-선형사상 $A \otimes_k A \to A$는 있지만 곱을 보존하지 않습니다. $E_{2,1} \otimes 1$과 $1 \otimes E_{1,2}$는 텐서곱 안에서 교환하지만 그 상 $E_{2,1}$과 $E_{1,2}$는 교환하지 않습니다.
:::

:::counterexample[교환하고 차원이 맞아도 텐서곱이 아닐 수 있다]
$C = k \times k \times k \times k$이고 $A = B$가 $(x, x, y, y)$ 꼴의 원소 전체라 하겠습니다. $C$는 가환환이므로 $A$와 $B$는 교환하고, $\dim_k C = 4 = 2 \cdot 2$입니다. 그러나 $ab$는 모두 $A$에 속하므로 $C$를 생성하지 못하고, $a \otimes b$를 $ab$로 보내는 준동형은 단사도 전사도 아닙니다. $(1, 1, 0, 0) \otimes (0, 0, 1, 1)$은 $0$이 아니지만 $0$으로 갑니다.
:::

## 확인 질문

:::check[$\mathbb{C} \otimes_{\mathbb{R}} M_{2 \times 2}(\mathbb{R})$은 어떤 대수인가?]
(4)의 (ii)로 자리를 바꾸고 (5)의 (i)에서 $k = \mathbb{R}$, $A = \mathbb{C}$로 두면 $M_{2 \times 2}(\mathbb{C})$와 동형입니다. $\mathbb{R}$ 위의 차원은 $2 \cdot 4 = 8$입니다.
:::

:::check[$A \otimes_k B$가 나눗셈환이고 두 대수가 유한차원이면 $A$와 $B$도 나눗셈환인가?]
그렇습니다. (2)의 (ii)에 의해 $A$와 $B$는 유한차원 나눗셈대수의 부분대수와 동형이고, [[division-ring|나눗셈환]]의 (4)에 의해 그런 부분대수는 나눗셈환입니다. 거꾸로는 성립하지 않을 수 있습니다. $\mathbb{C} \otimes_{\mathbb{R}} \mathbb{C}$는 [[tensor-product-of-commutative-algebras|가환 대수의 텐서곱]]의 (8)에 의해 $\mathbb{C} \times \mathbb{C}$와 동형입니다.
:::
