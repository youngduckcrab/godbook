---
title: 대수의 스칼라 확대
title_en: Base Change of an Algebra
aliases: [대수의 계수 확대, 대수의 밑체 바꾸기, 구조상수, 스칼라를 확대한 대수, base change of an algebra over a field, scalar extension of an algebra, structure constants]
kind: definition
field: ring-theory
msc: ["16S35", "16K20"]
level: undergrad
summary: 체 k 위의 대수를 더 큰 체 K 위의 대수로 바꾸는 방법을 정의한다. 기저와 구조상수는 그대로 옮겨지고, 텐서곱, 반대환, 행렬대수, 중심화, 중심을 만드는 일과 순서를 바꿀 수 있다. 바탕 체보다 큰 나눗셈대수에 최소다항식의 근을 갖는 체로 스칼라를 확대하면 영인자가 생긴다는 것과, 표수가 0이면 반단순성이 확대 앞뒤에서 같다는 것을 보인다.
requires: [field, ring-homomorphism, tensor-algebra, center-and-opposite-ring, tensor-product-of-algebras, minimal-polynomial-in-a-finite-dimensional-algebra, evaluation-homomorphism, extension-of-scalars, extension-field, characteristic-of-a-ring, semisimple-ring, matrix-ring-over-a-ring, basis-of-quotient-of-polynomial-ring, homomorphism-through-a-quotient-ring, factor-theorem-for-polynomials, kronecker-theorem, trace-of-linear-map-over-a-field, trace-form-criterion, determinant-over-a-commutative-ring, quaternion, tensor-product-of-commutative-algebras, division-ring]
proof: full
sources:
  - ref: stacks-project-brauer
    loc: "Lemma 074H, brauer.tex:347–356"
    checked: original
    note: "출처의 보조정리는 중심 단순 대수의 스칼라를 확대해도 중심 단순 대수라는 것이다. 이 항목은 그 앞에 필요한 스칼라 확대의 계산을 따로 모은 것이다."
  - ref: coquand-lombardi-neuwirth-central-simple-algebras
    loc: "1절의 Basic definitions, p.3–4; Corollary 3.9, Remark 3.12, p.8"
    checked: original
    note: "출처는 A 의 구조상수를 그대로 두고 계수만 B 로 바꾼 대수로 B ⊗ A 를 설명한다. (1)의 (i)이 여기에 해당한다. Corollary 3.9 의 K 는 F 를 품는 체이고, 이 항목에서는 체 사이의 준동형 η 를 쓴다. 반례 '체를 확대하면 체가 아닐 수 있다'에서 0 이 되는 곱의 한 인수는 Remark 3.12 의 원소 x ⊗ 1 − 1 ⊗ x 와 같은 발상이다."
  - ref: schulze-pillot-quadratic-forms
    loc: "7.1절 Quaternion Algebras and Brauer group, Remark 7.5 c), p.84–85"
    checked: original
    note: "출처는 사원수 나눗셈대수를 이차 확대체 위의 2 × 2 행렬환 안에 넣는다. 예시 '사원수를 복소수로 확대하기'에서 𝐇 가 복소 행렬의 환에 들어 있는 것은 그 가운데 (−1, −1) 인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$와 $K$가 [[field|체]]이고 $\eta : k \to K$가 $\eta(1) = 1$인 [[ring-homomorphism|환 준동형]]이라 하자. $A$와 $B$는 [[tensor-algebra|텐서 대수]]의 뜻에서 $k$-대수이고 유한차원이 아니어도 된다. 부분대수, 중심화, 중심, 반대환, 유한차원 대수에 관한 약속은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이고, 대수의 텐서곱과 부분공간의 텐서곱은 [[tensor-product-of-algebras|체 위의 대수의 텐서곱]]의 것이다. 원소의 최소다항식 $m_a$와 대입한 값 $f(a)$는 [[minimal-polynomial-in-a-finite-dimensional-algebra|유한차원 대수의 원소와 최소다항식]]의 것이고, 계수를 옮긴 다항식 $f^{\eta}$는 [[evaluation-homomorphism|대입 준동형]]의 것이다. $K$는 $\eta$를 구조 사상으로 하는 $k$-대수로 본다.

**스칼라 확대.** 대수의 텐서곱 $K \otimes_k A$에서 $s \otimes 1$($s \in K$)은 모든 원소와 교환한다. 그래서 $K \otimes_k A$는 $s$를 $s \otimes 1$로 보내는 함수를 구조 사상으로 하는 $K$-대수이다. 이 $K$-대수를 $A_K$로 쓰고 $A$의 ($\eta$에 의한) **스칼라 확대**(base change)라 한다. 그 $K$ 위의 벡터공간 구조는 [[extension-of-scalars|스칼라의 확대]]의 것이다. $X$가 $A$의 부분공간이면 $A_K$의 부분집합 $K \otimes_k X$를 $X_K$로 쓴다. $A_K$는 $K$뿐 아니라 $\eta$에도 달려 있다.

**구조상수.** $a_1, \dots, a_n$이 $A$의 기저일 때 모든 $i, j$에서 $a_ia_j = \sum_{l=1}^{n} c_{i,j,l}\,a_l$인 $c_{i,j,l} \in k$를 이 기저에 관한 $A$의 **구조상수**(structure constants)라 한다.

다음이 성립한다.

1. (기저와 준동형)
   - (i) $A$가 유한차원이고 $a_1, \dots, a_n$이 $A$의 기저이며 구조상수가 $c_{i,j,l}$이면, $1 \otimes a_1, \dots, 1 \otimes a_n$은 $K$ 위의 $A_K$의 기저이고 그 구조상수는 $\eta(c_{i,j,l})$이다. 특히 $\dim_K A_K = \dim_k A$이다.
   - (ii) $a$를 $1 \otimes a$로 보내는 함수 $A \to A_K$는 $1$을 $1$로 보내는 단사 환 준동형이고, $c \in k$이면 $1 \otimes c = \eta(c)(1 \otimes 1)$이다. $k$ 위에서 일차독립인 $A$의 원소의 열은 $K$ 위에서 일차독립인 열로 간다.
   - (iii) $C$가 $K$-대수이고 $f : A \to C$가 $f(1) = 1$이고 모든 $c \in k$, $a \in A$에서 $f(ca) = \eta(c)f(a)$인 환 준동형이면, $g(s \otimes a) = s\,f(a)$인 $K$-대수 준동형 $g : A_K \to C$가 정확히 하나 있다.
   - (iv) $\theta : A \to B$가 $k$-대수 준동형이면 $s \otimes a$를 $s \otimes \theta(a)$로 보내는 $\theta_K : A_K \to B_K$는 $K$-대수 준동형이다. $\theta$가 단사이면 $\theta_K$도 단사이고, $\theta$가 동형사상이면 $\theta_K$도 동형사상이다.
   - (v) $B$가 $A$의 부분대수이면 $B_K$는 $A_K$의 부분대수이다. $I$가 $A$의 양쪽 아이디얼이면 $I_K$는 $A_K$의 양쪽 아이디얼이고, $I \ne A$이면 $K$-대수로서 $A_K/I_K \cong (A/I)_K$이다.
2. (다른 구성과의 순서)
   - (i) $(s \otimes a) \otimes (t \otimes b)$를 $st \otimes (a \otimes b)$로 보내는 $K$-대수의 동형사상 $A_K \otimes_K B_K \to (A \otimes_k B)_K$가 있다.
   - (ii) $(A^{\mathrm{op}})_K = (A_K)^{\mathrm{op}}$이다.
   - (iii) $n$이 자연수이면 $s \otimes (a_{i,j})$를 $(i, j)$ 성분이 $s \otimes a_{i,j}$인 행렬로 보내는 $K$-대수의 동형사상 $M_{n \times n}(A)_K \to M_{n \times n}(A_K)$가 있다. $A = k$이면 $s \otimes E$를 $s\,\eta(E)$로 보내는 $K$-대수의 동형사상 $M_{n \times n}(k)_K \to M_{n \times n}(K)$이 된다.
   - (iv) $h$가 자연수이고 $A_1, \dots, A_h$가 $k$-대수의 열이면 $K$-대수로서 $\bigl(\prod_{i=1}^{h} A_i\bigr)_K \cong \prod_{i=1}^{h} (A_i)_K$이다.
   - (v) $K'$이 체이고 $\eta' : K \to K'$이 $\eta'(1) = 1$인 환 준동형이면, $s' \otimes (s \otimes a)$를 $s'\eta'(s) \otimes a$로 보내는 $K'$-대수의 동형사상 $(A_K)_{K'} \to A_{K'}$이 있다. 오른쪽은 $\eta' \circ \eta$에 의한 스칼라 확대이다.
3. (다항식환의 몫) $f \in k[X]$가 영다항식이 아니고 $\deg f \ge 1$이면, $s \otimes (g + fk[X])$를 $s\,g^{\eta} + f^{\eta}K[X]$로 보내는 $K$-대수의 동형사상
   $$
   \begin{aligned}
   &(k[X]/fk[X])_K \\
   &\quad \to K[X]/f^{\eta}K[X]
   \end{aligned}
   $$
   가 있다.
4. (중심화와 중심) $S \subseteq A$이면 $A_K$에서 $\{1 \otimes s : s \in S\}$의 중심화는 $C_A(S)_K$이다. $B$가 $A$의 부분대수이면 $C_{A_K}(B_K) = C_A(B)_K$이고, 특히 $Z(A_K) = Z(A)_K$이다.
5. (최소다항식과 영인자) $A$가 유한차원이고 $a \in A$라 하자.
   - (i) $A_K$의 원소 $1 \otimes a$의 $K$ 위의 최소다항식은 $m_a^{\eta}$이다.
   - (ii) $\deg m_a \ge 2$이고 $m_a^{\eta}$가 $K$ 안에 근을 가지면, $A_K$에는 $uv = 0$이고 $u \ne 0$, $v \ne 0$인 $u$, $v$가 있다.
   - (iii) $m_a$가 $k$ 위에서 기약이고 $\deg m_a \ge 2$이면, 체 $K = k[X]/m_ak[X]$와 $c$를 $c + m_ak[X]$로 보내는 $\eta$에 대하여 (ii)의 결론이 성립한다. 이때 $K$는 $\eta(k)$의 [[extension-field|유한 확대]]이고 $[K : \eta(k)] = \deg m_a$이다.
6. (표수 $0$에서의 반단순성) $k$의 [[characteristic-of-a-ring|표수]]가 $0$이고 $A$가 유한차원이면, $A$가 [[semisimple-ring|반단순환]]인 것은 정확히 $A_K$가 반단순환일 때이다.
:::

:::english
Let $k$ and $K$ be fields and let $\eta : k \to K$ be a ring homomorphism with $\eta(1) = 1$. Let $A$ and $B$ be $k$-algebras in the sense of the entry on the tensor algebra; they need not be finite-dimensional. Conventions on subalgebras, centralizers, centers, opposite rings and finite-dimensional algebras are those of the entry on the center and the opposite ring, and tensor products of algebras and of subspaces are those of the entry on tensor products of algebras over a field. The minimal polynomial $m_a$ and the value $f(a)$ are those of the entry on minimal polynomials in finite-dimensional algebras, and $f^{\eta}$ is the polynomial obtained by applying $\eta$ to the coefficients. We regard $K$ as a $k$-algebra with structure map $\eta$.

**Base change.** In the tensor product of algebras $K \otimes_k A$ the elements $s \otimes 1$ ($s \in K$) commute with everything. Hence $K \otimes_k A$ is a $K$-algebra whose structure map sends $s$ to $s \otimes 1$. This $K$-algebra is written $A_K$ and called the **base change** of $A$ (along $\eta$). Its structure of a vector space over $K$ is that of extension of scalars. If $X$ is a subspace of $A$, we write $X_K$ for the subset $K \otimes_k X$ of $A_K$. The algebra $A_K$ depends on $\eta$ and not only on $K$.

**Structure constants.** If $a_1, \dots, a_n$ is a basis of $A$, the elements $c_{i,j,l} \in k$ with $a_ia_j = \sum_{l=1}^{n} c_{i,j,l}\,a_l$ for all $i, j$ are called the **structure constants** of $A$ in this basis.

The following hold.

1. (Bases and homomorphisms)
   - (i) If $A$ is finite-dimensional and $a_1, \dots, a_n$ is a basis of $A$ with structure constants $c_{i,j,l}$, then $1 \otimes a_1, \dots, 1 \otimes a_n$ is a basis of $A_K$ over $K$ with structure constants $\eta(c_{i,j,l})$. In particular $\dim_K A_K = \dim_k A$.
   - (ii) The map $A \to A_K$ sending $a$ to $1 \otimes a$ is an injective ring homomorphism sending $1$ to $1$, and $1 \otimes c = \eta(c)(1 \otimes 1)$ for $c \in k$. A sequence of elements of $A$ that is linearly independent over $k$ goes to a sequence linearly independent over $K$.
   - (iii) If $C$ is a $K$-algebra and $f : A \to C$ is a ring homomorphism with $f(1) = 1$ and $f(ca) = \eta(c)f(a)$ for all $c \in k$, $a \in A$, then there is exactly one $K$-algebra homomorphism $g : A_K \to C$ with $g(s \otimes a) = s\,f(a)$.
   - (iv) If $\theta : A \to B$ is a $k$-algebra homomorphism, then $\theta_K : A_K \to B_K$ sending $s \otimes a$ to $s \otimes \theta(a)$ is a $K$-algebra homomorphism. If $\theta$ is injective, so is $\theta_K$, and if $\theta$ is an isomorphism, so is $\theta_K$.
   - (v) If $B$ is a subalgebra of $A$, then $B_K$ is a subalgebra of $A_K$. If $I$ is a two-sided ideal of $A$, then $I_K$ is a two-sided ideal of $A_K$, and if $I \ne A$, then $A_K/I_K \cong (A/I)_K$ as $K$-algebras.
2. (Compatibility with other constructions)
   - (i) There is an isomorphism of $K$-algebras $A_K \otimes_K B_K \to (A \otimes_k B)_K$ sending $(s \otimes a) \otimes (t \otimes b)$ to $st \otimes (a \otimes b)$.
   - (ii) $(A^{\mathrm{op}})_K = (A_K)^{\mathrm{op}}$.
   - (iii) If $n$ is a natural number, there is an isomorphism of $K$-algebras $M_{n \times n}(A)_K \to M_{n \times n}(A_K)$ sending $s \otimes (a_{i,j})$ to the matrix with $(i, j)$ entry $s \otimes a_{i,j}$. For $A = k$ this becomes an isomorphism of $K$-algebras $M_{n \times n}(k)_K \to M_{n \times n}(K)$ sending $s \otimes E$ to $s\,\eta(E)$.
   - (iv) If $h$ is a natural number and $A_1, \dots, A_h$ are $k$-algebras, then $\bigl(\prod_{i=1}^{h} A_i\bigr)_K \cong \prod_{i=1}^{h} (A_i)_K$ as $K$-algebras.
   - (v) If $K'$ is a field and $\eta' : K \to K'$ is a ring homomorphism with $\eta'(1) = 1$, there is an isomorphism of $K'$-algebras $(A_K)_{K'} \to A_{K'}$ sending $s' \otimes (s \otimes a)$ to $s'\eta'(s) \otimes a$. The right-hand side is the base change along $\eta' \circ \eta$.
3. (Quotients of polynomial rings) If $f \in k[X]$ is not the zero polynomial and $\deg f \ge 1$, there is an isomorphism of $K$-algebras
   $$
   \begin{aligned}
   &(k[X]/fk[X])_K \\
   &\quad \to K[X]/f^{\eta}K[X]
   \end{aligned}
   $$
   sending $s \otimes (g + fk[X])$ to $s\,g^{\eta} + f^{\eta}K[X]$.
4. (Centralizers and center) If $S \subseteq A$, the centralizer of $\{1 \otimes s : s \in S\}$ in $A_K$ is $C_A(S)_K$. If $B$ is a subalgebra of $A$, then $C_{A_K}(B_K) = C_A(B)_K$, and in particular $Z(A_K) = Z(A)_K$.
5. (Minimal polynomials and zero divisors) Let $A$ be finite-dimensional and $a \in A$.
   - (i) The minimal polynomial over $K$ of the element $1 \otimes a$ of $A_K$ is $m_a^{\eta}$.
   - (ii) If $\deg m_a \ge 2$ and $m_a^{\eta}$ has a root in $K$, then there are $u \ne 0$ and $v \ne 0$ in $A_K$ with $uv = 0$.
   - (iii) If $m_a$ is irreducible over $k$ and $\deg m_a \ge 2$, then the conclusion of (ii) holds for the field $K = k[X]/m_ak[X]$ and the map $\eta$ sending $c$ to $c + m_ak[X]$. In this case $K$ is a finite extension of $\eta(k)$ and $[K : \eta(k)] = \deg m_a$.
6. (Semisimplicity in characteristic $0$) If $k$ has characteristic $0$ and $A$ is finite-dimensional, then $A$ is a semisimple ring exactly when $A_K$ is a semisimple ring.
:::

## 직관

유한차원 대수는 기저와 구조상수로 적을 수 있습니다. 구조상수는 $k$의 원소이므로, 같은 표를 $K$의 원소로 읽으면 $K$ 위의 대수가 됩니다. 이것이 스칼라 확대입니다. 기저를 고르지 않고 말하려고 텐서곱을 쓰지만, 계산할 때는 "같은 기저, 같은 곱셈표, 더 많은 계수"라고 생각하면 됩니다.

체를 넓히면 잃는 것도 있습니다. 실수 위의 나눗셈대수 $\mathbb{C}$를 $\mathbb{C}$ 위로 확대하면 영인자가 생깁니다. $a$의 최소다항식이 $k$ 위에서는 더 나누어지지 않다가 $K$ 위에서는 나누어지기 때문입니다. 나눗셈대수를 넓은 체에서 보면 행렬대수가 되는 일이 여기서 시작됩니다.

그대로 남는 것은 선형방정식으로 정해지는 것들입니다. 중심은 $xa_i = a_ix$라는 연립일차방정식의 해이고, 연립일차방정식의 해공간은 체를 넓혀도 차원이 바뀌지 않습니다.

## 증명

:::idea
구조를 옮기는 함수들은 [[tensor-product-of-algebras|체 위의 대수의 텐서곱]]과 [[extension-of-scalars|스칼라의 확대]]에 이미 있다. 순수 텐서에서 곱을 보존하는지만 보면 된다. 중심화는 $K$ 쪽에 $k$ 위에서 일차독립인 열을 놓고 계수를 견준다.
:::

:::hint
(5)에서 근 $\xi \in K$로 $m_a^{\eta} = (X - \xi)q$라 쓰고 $1 \otimes a$를 대입한다. 두 인수가 $0$이 아닌지는 $1 \otimes 1, 1 \otimes a, \dots, 1 \otimes a^{d-1}$의 일차독립으로 본다. 여기서 $d = \deg m_a$이다.
:::

:::proof
**정의의 확인.** $(s \otimes 1)(t \otimes a) = st \otimes a = (t \otimes a)(s \otimes 1)$이므로 $s \otimes 1$은 모든 원소와 교환하고, 대수의 텐서곱의 (2)의 (ii)에 의해 $s$를 $s \otimes 1$로 보내는 함수는 $1$을 $1$로 보내는 환 준동형이다. $s$의 스칼라배가 $t \otimes a$를 $st \otimes a$로 보내므로 스칼라의 확대의 (1)에 의해 $K$ 위의 벡터공간 구조는 그 항목의 것이다. $K$-준동형이라는 것과 순수 텐서에서 곱을 보존한다는 것을 보이면, 두 쪽이 각 변수에 관하여 덧셈을 보존하므로 모든 원소에서 곱을 보존한다. 아래에서 이것을 되풀이하지 않는다.

**1의 증명.** (i) 스칼라의 확대의 (5)에 의해 $1 \otimes a_i$는 기저이다. $(1 \otimes a_i)(1 \otimes a_j) = 1 \otimes a_ia_j = \sum_l \eta(c_{i,j,l})(1 \otimes a_l)$이다.

(ii) 대수의 텐서곱의 (2)의 (ii)에 의해 단사 환 준동형이고, $1 \otimes c = \eta(c) \otimes 1$이다. $x_1, \dots, x_r$이 일차독립이고 $\sum_i s_i(1 \otimes x_i) = \sum_i s_i \otimes x_i = 0$이면 대수의 텐서곱의 (1)의 (iv)에 의해 모든 $s_i$가 $0$이다.

(iii) $C$를 $\eta$를 따라 $k$-대수로 본다. $f$는 $k$-대수 준동형이고, $C$의 구조 사상 $K \to C$도 그렇다. $K$의 상은 $C$의 중심에 속하므로 대수의 텐서곱의 (3)에 의해 $g(s \otimes a) = s\,f(a)$인 $k$-대수 준동형 $g$가 정확히 하나 있다. $g(s(t \otimes a)) = st\,f(a) = s\,g(t \otimes a)$이므로 $g$는 $K$-대수 준동형이다.

(iv) $\theta_K = i_K \otimes \theta$이므로 스칼라의 확대의 (2)와 대수의 텐서곱의 (4)의 (i)에서 나온다.

(v) 대수의 텐서곱의 (2)의 (iii)에 의해 $B_K = K \otimes_k B$는 $A_K$의 부분환이고 $s \otimes 1$을 모두 품는다. $I$에 대한 것은 그 항목의 (4)의 (v)이다. 거기의 전사 준동형 $A_K \to (A/I)_K$는 $K$-대수 준동형이고 핵이 $I_K$이다.

**2의 증명.** (i) 스칼라의 확대의 (10)의 $K$-동형사상이다. $(st \otimes (a \otimes b))(s't' \otimes (a' \otimes b')) = ss'tt' \otimes (aa' \otimes bb')$이므로 순수 텐서에서 곱을 보존한다.

(ii) $K^{\mathrm{op}} = K$이므로 대수의 텐서곱의 (4)의 (iii)이다. 두 쪽에서 $s$의 스칼라배도 같다.

(iii) $f : M_{n \times n}(A) \to M_{n \times n}(A_K)$를 $(i, j)$ 성분을 $1 \otimes a_{i,j}$로 보내는 함수라 하면, [[matrix-ring-over-a-ring|환 위의 행렬환]]의 (4)의 (i)에 의해 환 준동형이고 (1)의 (iii)의 조건을 만족한다. 따라서 진술의 $K$-대수 준동형 $g$가 있다. $k$-가군으로 $M_{n \times n}(A)$는 $A$를 $n^2$번 늘어놓은 직합이고, 이 눈으로 보면 $g$는 스칼라의 확대의 (4)의 동형사상이므로 전단사이다. $A = k$이면 $s \otimes c$를 $s\eta(c)$로 보내는 동형사상 $k_K \to K$를 성분마다 합성한다.

(iv) 대수의 텐서곱의 (4)의 (iv)에서 자리를 바꾼 것이다. $s \otimes (a_1, \dots, a_h)$를 $(s \otimes a_1, \dots, s \otimes a_h)$로 보내므로 $K$-준동형이다.

(v) 스칼라의 확대의 (9)의 $K'$-동형사상이다. 순수 텐서의 곱 $s't' \otimes (st \otimes ab)$가 $s't'\eta'(st) \otimes ab$로 가므로 곱을 보존한다.

**3의 증명.** $C = K[X]/f^{\eta}K[X]$라 하자. $\eta$는 단사이므로([[extension-field|확대체]]의 (3)의 (ii)) 대입 준동형의 (3)의 (i)에 의해 $\deg f^{\eta} = \deg f = d \ge 1$이고, [[basis-of-quotient-of-polynomial-ring|다항식으로 나눈 몫환의 기저]]의 (3)에 의해 $C$는 $K$ 위에서 $d$차원이므로 $K$-대수이다. $g$를 $g^{\eta} + f^{\eta}K[X]$로 보내는 환 준동형 $k[X] \to C$는 $fk[X]$의 원소를 $0$으로 보내므로 [[homomorphism-through-a-quotient-ring|몫환을 거치는 환 준동형]]의 (1)에 의해 환 준동형 $k[X]/fk[X] \to C$를 유도한다. (1)의 (iii)에 의해 진술의 $K$-대수 준동형이 있다. 이것은 $0 \le j \le d - 1$에서 $1 \otimes (X^j + fk[X])$를 $X^j + f^{\eta}K[X]$로 보낸다. 다항식으로 나눈 몫환의 기저의 (3)과 (1)의 (i)에 의해 두 열은 각각 기저이므로 동형사상이다.

**4의 증명.** $b \in S$, $x \in C_A(S)$이면 $s \otimes x$는 $1 \otimes b$와 교환하므로 $C_A(S)_K$는 중심화에 포함된다. 거꾸로 $w = \sum_{j=1}^{r} t_j \otimes y_j \in A_K$가 모든 $1 \otimes b$($b \in S$)와 교환한다고 하자. $t_1, \dots, t_r$이 생성한 $k$ 위의 $K$의 부분공간의 기저를 $s_1, \dots, s_m$이라 하고, $t_j$를 이 기저로 써서 $w = \sum_{i=1}^{m} s_i \otimes x_i$로 고쳐 쓴다. $b \in S$이면
$$
\begin{aligned}
0 &= (1 \otimes b)w - w(1 \otimes b) \\
&= \sum_{i=1}^{m} s_i \otimes (bx_i - x_ib)
\end{aligned}
$$
이므로 대수의 텐서곱의 (1)의 (iv)에 의해 $bx_i = x_ib$이다. 곧 $x_i \in C_A(S)$이고 $w \in C_A(S)_K$이다. $s \otimes b = (s \otimes 1)(1 \otimes b)$이고 $s \otimes 1$은 모든 원소와 교환하므로, $B_K$의 중심화는 $\{1 \otimes b : b \in B\}$의 중심화와 같다.

**5의 증명.** (i) $d = \deg m_a$라 하자. $f \in k[X]$이면 $f^{\eta}(1 \otimes a) = 1 \otimes f(a)$이다. 두 쪽이 모두 $\sum_j \eta(\operatorname{coef}_j(f))(1 \otimes a^j)$이기 때문이다. 따라서 $m_a^{\eta}$는 $1 \otimes a$를 대입하면 $0$이 되는 차수 $d$인 모닉 다항식이다. 유한차원 대수의 원소와 최소다항식의 (3)에 의해 $1, a, \dots, a^{d-1}$은 $k$ 위에서 일차독립이므로 (1)의 (ii)에 의해 $1 \otimes 1, 1 \otimes a, \dots, 1 \otimes a^{d-1}$은 $K$ 위에서 일차독립이다. 그러므로 차수가 $d$보다 작은 영이 아닌 다항식에 $1 \otimes a$를 대입한 값은 $0$이 아니다. $1 \otimes a$의 최소다항식은 $m_a^{\eta}$를 나누는 모닉 다항식이고 차수가 $d$ 이상이므로 $m_a^{\eta}$이다.

(ii) $\xi \in K$가 $m_a^{\eta}$의 근이라 하자. [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (2)와 (3)에 의해 $m_a^{\eta} = (X - \xi)q$이고 $\deg q = d - 1$인 $q \in K[X]$가 있다. $u = 1 \otimes a - \xi(1 \otimes 1)$, $v = q(1 \otimes a)$로 두면 최소다항식 항목의 (1)의 (iii)에 의해 $uv = m_a^{\eta}(1 \otimes a) = 0$이다. $X - \xi$와 $q$는 차수가 $1$과 $d - 1$이고 $d \ge 2$이므로 둘 다 차수가 $d$보다 작은 영이 아닌 다항식이다. (i)의 증명에서 본 것에 의해 $u \ne 0$, $v \ne 0$이다.

(iii) $m_a$가 기약이므로 [[kronecker-theorem|크로네커 정리]]의 (1)의 (i), (ii)에 의해 $K$는 체이고 $\eta$는 $1$을 $1$로 보내는 환 준동형이며, 같은 항목의 (1)의 (iv)에 의해 $X + m_ak[X]$는 $m_a^{\eta}$의 근이다. 그래서 (ii)를 쓸 수 있다. 차수는 같은 항목의 (2)의 (iii)이다.

**6의 증명.** $\eta$는 단사이므로 [[characteristic-of-a-ring|환의 표수]]의 (5)의 (ii)에 의해 $K$의 표수도 $0$이다. $a_1, \dots, a_n$을 $A$의 기저라 하고 $x \in A$라 하자. $xa_j = \sum_i h_{i,j}a_i$이면 $(1 \otimes x)(1 \otimes a_j) = \sum_i \eta(h_{i,j})(1 \otimes a_i)$이므로, [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 정의에 의해 $\operatorname{tr} L_{1 \otimes x} = \sum_i \eta(h_{i,i}) = \eta(\operatorname{tr} L_x)$이다. $x = a_ia_j$로 두면 [[trace-form-criterion|대각합 형식에 의한 반단순 판정]]의 $\delta$에 대하여, $A_K$의 기저 $1 \otimes a_1, \dots, 1 \otimes a_n$으로 만든 행렬은 $a_1, \dots, a_n$으로 만든 행렬의 성분을 $\eta$로 옮긴 것이다. [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4)에 의해
$$
\begin{aligned}
&\delta(1 \otimes a_1, \dots, 1 \otimes a_n) \\
&\quad = \eta(\delta(a_1, \dots, a_n))
\end{aligned}
$$
이고, $\eta$가 단사이므로 한쪽이 $0$인 것은 정확히 다른 쪽이 $0$일 때이다. 대각합 형식에 의한 반단순 판정의 (2)를 $A$와 $A_K$에 쓰면 된다.
:::

## 예시와 반례

:::example[사원수를 복소수로 확대하기]
[[quaternion|사원수]] 전체 $\mathbf{H}$는 $M_{2 \times 2}(\mathbb{C})$의 부분환이고 $\mathbf{1}, \mathbf{i}, \mathbf{j}, \mathbf{k}$가 $\mathbb{R}$ 위의 기저입니다. 실수를 복소수로 보는 $\eta : \mathbb{R} \to \mathbb{C}$에 대하여, (1)의 (iii)에 의해 $s \otimes q$를 $sq$로 보내는 $\mathbb{C}$-대수 준동형 $\mathbf{H}_{\mathbb{C}} \to M_{2 \times 2}(\mathbb{C})$가 있습니다. 그런데
$$
\begin{aligned}
\mathbf{1} - i\,\mathbf{i} &= 2E_{1,1}, & \mathbf{1} + i\,\mathbf{i} &= 2E_{2,2}, \\
\mathbf{j} - i\,\mathbf{k} &= 2E_{1,2}, & \mathbf{j} + i\,\mathbf{k} &= -2E_{2,1}
\end{aligned}
$$
이므로 이 준동형은 전사입니다. 두 쪽 모두 $\mathbb{C}$ 위에서 $4$차원이므로 $\mathbf{H}_{\mathbb{C}} \cong M_{2 \times 2}(\mathbb{C})$입니다. 나눗셈대수가 행렬대수로 바뀌었습니다.
:::

:::counterexample[체를 확대하면 체가 아닐 수 있다]
$k = \mathbb{R}$, $K = A = \mathbb{C}$라 하겠습니다. $a = i$의 최소다항식 $X^2 + 1$은 $\mathbb{C}$에서 $(X - i)(X + i)$이고, (5)의 (ii)에서
$$
\begin{aligned}
&(1 \otimes i - i \otimes 1)(1 \otimes i + i \otimes 1) \\
&\quad = 1 \otimes i^2 - i^2 \otimes 1 = 0
\end{aligned}
$$
입니다. (3)으로 보면 $\mathbb{C}_{\mathbb{C}} \cong \mathbb{C}[X]/(X^2 + 1)\mathbb{C}[X]$이고, 이것은 [[tensor-product-of-commutative-algebras|가환 대수의 텐서곱]]의 (8)에서 $\mathbb{C} \times \mathbb{C}$와 동형임을 본 환입니다.
:::

:::counterexample[확대한 뒤 동형이라도 처음부터 동형인 것은 아니다]
$\mathbf{H}$와 $M_{2 \times 2}(\mathbb{R})$은 동형이 아닙니다. 앞의 것은 나눗셈환이고 뒤의 것에는 $E_{1,2}E_{1,2} = O$인 원소가 있기 때문입니다. 그러나 $\mathbb{C}$로 확대하면 둘 다 $M_{2 \times 2}(\mathbb{C})$와 동형입니다. $\mathbb{R}$ 위의 서로 다른 두 곱셈표가 $\mathbb{C}$ 위에서는 기저를 바꾸면 같은 표가 됩니다.
:::

## 확인 질문

:::check[$A_K$가 나눗셈환이면 $A$도 나눗셈환인가? $A$는 유한차원이다.]
그렇습니다. (1)의 (ii)에 의해 $A$는 $A_K$의 부분환과 동형이므로 $xy = 0$이고 $x \ne 0$, $y \ne 0$인 $x, y \in A$가 없습니다. [[division-ring|나눗셈환]]의 (4)에 의해 $A$는 나눗셈환입니다.
:::

:::check[$A_K$가 가환환이면 $A$도 가환환인가? 그 역은?]
둘 다 그렇습니다. (4)에 의해 $Z(A_K) = Z(A)_K$이므로, $A = Z(A)$이면 $A_K = Z(A_K)$입니다. 거꾸로 $A$는 $A_K$의 부분환과 동형이므로 $A_K$가 가환환이면 $A$도 가환환입니다.
:::
