---
title: 대칭 거듭제곱과 대칭 대수
title_en: Symmetric Powers and the Symmetric Algebra of a Module
aliases: [대칭 대수, 대칭 거듭제곱, 대칭인 여러 자리 선형사상, 대칭 대수의 보편 성질, symmetric algebra, symmetric power, symmetric multilinear map]
kind: theorem
field: ring-theory
msc: ["15A69", "13C05"]
level: undergrad
summary: "자리를 바꾸어도 값이 같은 여러 자리 선형사상을 준동형으로 바꾸는 가군이 대칭 거듭제곱이고, 이것을 모두 모은 것이 대칭 대수이다. 대칭 대수는 텐서 대수를 원소끼리 교환되도록 나눈 가환 대수이며, 가환 대수로 가는 준동형의 보편 성질을 갖는다. 유한한 기저가 있으면 다항식환과 같다. 전사의 핵, 직합의 대칭 대수, 스칼라의 확대를 정하고, 복소수 위에서 대칭 텐서의 공간과 비교한다."
requires: [finite-preimages-lemma, symmetric-group, cycle-permutation, product-of-transpositions, number-of-multisets, ring-homomorphism, ideal, integers-modulo-n, finite-products-in-a-commutative-ring, exponent-vectors, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, module, module-homomorphism, kernel-and-image-of-module-homomorphism, quotient-module, first-isomorphism-theorem-for-modules, direct-sum-of-modules, independence-and-basis-of-modules, free-module, exact-sequence-of-modules, finitely-generated-algebra, bilinear-map-of-modules, tensor-product-of-modules, tensor-product-of-vector-spaces, symmetric-and-alternating-tensors, extension-of-scalars, tensor-product-of-commutative-algebras, divisible-module, tensor-power-of-a-module, tensor-algebra]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Tensor algebra 절(Section 00DM)의 대칭 대수의 정의와 자유 가군의 예, algebra.tex:2213–2228; Lemma 00DN, algebra.tex:2230–2238; Lemma 00DO, algebra.tex:2240–2268; Lemma 00DP, algebra.tex:2270–2351"
    checked: original
    note: "출처는 Sym(M) 을 텐서 대수를 x ⊗ y − y ⊗ x 가 생성한 양쪽 아이디얼로 나눈 것으로 정하고, 유한 자유 가군이면 다항식 대수라고 증명 없이 적는다. (2)와 (4)가 그 증명이다. 00DN 은 자유 가군의 대칭 거듭제곱이 자유라는 것이고 증명은 생략한다. 00DP 의 둘째 완전열은 생성원 두 개를 맞바꾼 텐서의 차로 대칭 거듭제곱을 나타내며, 역시 증명을 생략한다. Lemma 00DO 의 완전열은 출처의 증명이 'Omitted.' 이고, (5)의 (ii)에서 전사와 그 핵에 대해 증명한다."
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "4장 4절, 대칭 거듭제곱의 보편 성질의 그림, p.194; Proposition 4.9 와 이어지는 Remark, p.194–195; 스칼라의 확대에 관한 말, p.197"
    checked: original
    note: "출처는 대칭 거듭제곱을 대칭인 여러 자리 선형사상의 보편 성질로 정하고, Remark 에서 외거듭제곱의 완전열의 증명을 줄거리로 적은 뒤 대칭 거듭제곱에서도 'The analogous result is valid' 라고만 적는다. (1)과 (5)의 (ii)가 여기에 해당한다. 스칼라의 확대가 대칭 거듭제곱의 구성과 교환된다는 것은 p.197 에 있고, (7)이 그것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $M$, $N$, $P$가 $R$-가군이라 하자. $R$-준동형, 동형사상, 항등함수는 [[module-homomorphism|가군 준동형]]의 것, $\operatorname{Ker}$는 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, 몫가군은 [[quotient-module|몫가군]]의 것이다. 환 준동형은 [[ring-homomorphism|환 준동형]]의 것, 아이디얼은 [[ideal|아이디얼]]의 것, 쌍선형사상은 [[bilinear-map-of-modules|가군의 쌍선형사상]]의 것이다. 부분집합이 생성한 부분가군은 [[tensor-product-of-modules|가군의 텐서곱]]의 것이다. $k$자리 선형사상, $M^k$, $\mathsf{T}^k(M)$, 순수 텐서, $\mathsf{T}^k(\varphi)$는 [[tensor-power-of-a-module|여러 자리 선형사상과 텐서 거듭제곱]]의 것이고, $R$-대수와 $R$-대수 준동형, 열의 직합 $\bigoplus_{k \ge 0}$과 $\iota_k$, 텐서 대수 $\mathsf{T}(M)$은 [[tensor-algebra|텐서 대수]]의 것이다. 가환 $R$-대수는 [[finitely-generated-algebra|가환환 위의 유한생성 대수]]의 것이다. 치환의 군 $S_{\{1, \dots, k\}}$는 [[symmetric-group|대칭군]]의 것이다. 아래에서 $k$, $l$, $n$은 $0$ 이상인 정수이다.

**대칭인 $k$자리 선형사상.** $k$자리 선형사상 $\gamma : M^k \to P$가 **대칭**(symmetric)인 것은 정확히 모든 $\sigma \in S_{\{1, \dots, k\}}$와 모든 $x \in M^k$에서
$$
\gamma(x_{\sigma(1)}, \dots, x_{\sigma(k)}) = \gamma(x_1, \dots, x_k)
$$
일 때이다. $k \le 1$이면 모든 $k$자리 선형사상이 대칭이다.

**대칭 거듭제곱.** $k \ge 2$일 때, $x \in M^k$와 $1 \le i \le k - 1$인 $i$마다, $x_1 \otimes \cdots \otimes x_k$에서 $x$의 $i$번째 항과 $i + 1$번째 항을 맞바꾼 열의 순수 텐서를 뺀 원소를 생각한다. 이런 원소 전체가 생성한 $\mathsf{T}^k(M)$의 부분가군을 $Q_k(M)$이라 하고
$$
\operatorname{Sym}^k_R(M) = \mathsf{T}^k_R(M)/Q_k(M)
$$
을 $M$의 $k$번째 **대칭 거듭제곱**(symmetric power)이라 한다. $\operatorname{Sym}^0_R(M) = R$, $\operatorname{Sym}^1_R(M) = M$으로 정하고, $k \le 1$이면 $Q_k(M) = \{0\}$으로 둔다. $q_k : \mathsf{T}^k(M) \to \operatorname{Sym}^k_R(M)$은 $k \ge 2$이면 표준 준동형, $k \le 1$이면 항등함수이다. $q_k(x_1 \otimes \cdots \otimes x_k)$를 $x_1 \cdots x_k$로 쓴다. $k = 0$이면 $1 \in R$이다. $M$이 환 $R$이거나 $R$의 아이디얼이어도 이 기호는 $R$에서의 곱이 아니라 $\operatorname{Sym}^k_R(M)$의 원소이다. $R$가 분명하면 $\operatorname{Sym}^k(M)$으로 줄여 쓴다. 복소수체 위의 유한차원 벡터공간 $V$에서 [[symmetric-and-alternating-tensors|대칭 텐서와 교대 텐서]]의 $\operatorname{Sym}^2 V$는 $V \otimes V$의 부분공간이고, 여기의 몫가군 $\operatorname{Sym}^2_{\mathbb{C}}(V)$와는 다른 집합이다. 둘은 (8)에서 비교한다.

**대칭 대수.** $R$-가군
$$
\operatorname{Sym}_R(M) = \bigoplus_{k \ge 0} \operatorname{Sym}^k_R(M)
$$
을 (2)의 곱셈으로 가환 $R$-대수로 본 것을 $M$의 **대칭 대수**(symmetric algebra)라 하고, $\operatorname{Sym}(M)$으로 줄여 쓴다.

다음이 성립한다.

1. (보편 성질)
   - (i) $k \ge 2$이면, $k$자리 선형사상 $\gamma : M^k \to P$가 대칭인 것은 정확히 이웃한 두 자리의 원소를 맞바꾸어도 값이 언제나 같을 때이다.
   - (ii) $x$를 $x_1 \cdots x_k$로 보내는 함수 $M^k \to \operatorname{Sym}^k(M)$은 대칭인 $k$자리 선형사상이고, $x_1 \cdots x_k$ 꼴의 원소 전체는 $\operatorname{Sym}^k(M)$을 생성한다.
   - (iii) $\gamma : M^k \to P$가 대칭인 $k$자리 선형사상이면, 모든 $x \in M^k$에서 $x_1 \cdots x_k$를 $\gamma(x_1, \dots, x_k)$로 보내는 $R$-준동형 $\operatorname{Sym}^k(M) \to P$가 정확히 하나 있다.
2. (가환 대수)
   - (i) 모든 $x \in M^k$, $y \in M^l$에서
     $$
     \begin{aligned}
     &\iota_k(x_1 \cdots x_k)\,\iota_l(y_1 \cdots y_l) \\
     &\quad = \iota_{k+l}(x_1 \cdots x_k\, y_1 \cdots y_l)
     \end{aligned}
     $$
     인 $R$-쌍선형사상 $\operatorname{Sym}(M) \times \operatorname{Sym}(M) \to \operatorname{Sym}(M)$이 정확히 하나 있다. 이것을 곱셈으로 하여 $\operatorname{Sym}(M)$은 단위원이 $\iota_0(1)$이고 구조 사상이 $\iota_0$인 가환 $R$-대수이다. $\iota_0$은 단사이고, $\iota_1(x_1) \cdots \iota_1(x_k) = \iota_k(x_1 \cdots x_k)$이다.
   - (ii) $q(t)_k = q_k(t_k)$로 정한 함수 $q : \mathsf{T}(M) \to \operatorname{Sym}(M)$은 전사인 $R$-대수 준동형이다. 그 핵은 $x, y \in M$에 대한 $\iota_1(x)\iota_1(y) - \iota_1(y)\iota_1(x)$를 모두 품는 $\mathsf{T}(M)$의 가장 작은 아이디얼이다.
3. (대칭 대수의 보편 성질) $A$가 $R$-대수이고 $f : M \to A$가 모든 $x, y \in M$에서 $f(x)f(y) = f(y)f(x)$인 $R$-준동형이면, $\hat{f} \circ \iota_1 = f$인 $R$-대수 준동형 $\hat{f} : \operatorname{Sym}(M) \to A$가 정확히 하나 있고 $\hat{f}\bigl(\iota_k(x_1 \cdots x_k)\bigr) = f(x_1) \cdots f(x_k)$이다. 특히 $A$가 가환 $R$-대수이면 모든 $R$-준동형 $f : M \to A$에 대해 그렇다.
4. (기저가 있을 때) $b_1, \dots, b_n$($n \ge 0$)이 $M$의 [[independence-and-basis-of-modules|기저]]라 하자.
   - (i) 모든 $i$에서 $X_i$를 $\iota_1(b_i)$로 보내는 $R$-대수 준동형 $\rho : R[X_1, \dots, X_n] \to \operatorname{Sym}(M)$이 정확히 하나 있고, 그것은 전단사이다.
   - (ii) $\rho$에 의한 $k$차 [[total-degree-and-homogeneous-polynomials|동차다항식]] 전체의 상은 $\iota_k(\operatorname{Sym}^k(M))$이다.
   - (iii) $|\alpha| = k$인 [[exponent-vectors|지수 벡터]] $\alpha \in \mathbb{Z}_{\ge 0}^n$마다 $\iota_k(b^\alpha) = \iota_1(b_1)^{\alpha_1} \cdots \iota_1(b_n)^{\alpha_n}$인 $b^\alpha \in \operatorname{Sym}^k(M)$이 정확히 하나 있고, 이런 $b^\alpha$ 전체를 한 줄로 늘어놓은 것은 $\operatorname{Sym}^k(M)$의 기저이다. 그 길이는 $n \ge 1$이면 $C(n + k - 1, n - 1)$이다. $n = 0$이면 $k = 0$일 때 $1$, $k \ge 1$일 때 $0$이다.
5. (준동형) $\varphi : M \to N$이 $R$-준동형이라 하자.
   - (i) 모든 $x \in M^k$에서 $x_1 \cdots x_k$를 $\varphi(x_1) \cdots \varphi(x_k)$로 보내는 $R$-준동형 $\operatorname{Sym}^k(\varphi) : \operatorname{Sym}^k(M) \to \operatorname{Sym}^k(N)$이 정확히 하나 있다. 이것을 성분마다 쓴 $\operatorname{Sym}(\varphi) : \operatorname{Sym}(M) \to \operatorname{Sym}(N)$은 $M$의 원소 $x$마다 $\iota_1(x)$를 $\iota_1(\varphi(x))$로 보내는 하나뿐인 $R$-대수 준동형이다. 항등함수에는 항등함수가, 합성에는 합성이 대응한다.
   - (ii) $\varphi$가 전사이고 $K = \operatorname{Ker} \varphi$이며 $k \ge 1$이라 하자. 모든 $x_1 \in K$, $x_2, \dots, x_k \in M$에서 $x_1 \otimes (x_2 \cdots x_k)$를 $x_1x_2 \cdots x_k$로 보내는 $R$-준동형 $K \otimes_R \operatorname{Sym}^{k-1}(M) \to \operatorname{Sym}^k(M)$이 정확히 하나 있고
     $$
     \begin{aligned}
     &K \otimes_R \operatorname{Sym}^{k-1}(M) \\
     &\quad \to \operatorname{Sym}^k(M) \\
     &\quad \xrightarrow{\operatorname{Sym}^k(\varphi)} \operatorname{Sym}^k(N) \to 0
     \end{aligned}
     $$
     은 완전열이다. 곧 $\operatorname{Sym}^k(\varphi)$는 전사이고, 그 핵은 $x_1 \in K$인 $x_1 x_2 \cdots x_k$ 전체가 생성한다. 또 $\operatorname{Sym}(\varphi)$의 핵은 $\iota_1(K)$를 포함하는 $\operatorname{Sym}(M)$의 가장 작은 아이디얼이다.
6. (직합) $\operatorname{Sym}(M) \otimes_R \operatorname{Sym}(N)$은 영환이 아니고, 모든 $x \in M$, $y \in N$에서 $\iota_1((x, y))$를 $\iota_1(x) \otimes 1 + 1 \otimes \iota_1(y)$로 보내는 $R$-대수 준동형
   $$
   \begin{aligned}
   &\operatorname{Sym}(M \oplus N) \\
   &\quad \to \operatorname{Sym}(M) \otimes_R \operatorname{Sym}(N)
   \end{aligned}
   $$
   이 정확히 하나 있다. 이것은 전단사이다. $M \oplus N$은 [[direct-sum-of-modules|가군의 유한 직합]]이고, 오른쪽은 [[tensor-product-of-commutative-algebras|가환 대수의 텐서곱]]이며, $1$은 두 대칭 대수의 단위원이다.
7. (스칼라의 확대) $S$가 단위원을 갖는 가환환이고 $\eta : R \to S$가 $\eta(1) = 1$인 환 준동형이면, 모든 $x \in M^k$에서 $1 \otimes (x_1 \cdots x_k)$를 $(1 \otimes x_1) \cdots (1 \otimes x_k)$로 보내는 $S$-준동형
   $$
   \begin{aligned}
   &S \otimes_R \operatorname{Sym}^k_R(M) \\
   &\quad \to \operatorname{Sym}^k_S(S \otimes_R M)
   \end{aligned}
   $$
   이 정확히 하나 있고, 그것은 $S$-가군의 동형사상이다. 왼쪽과 $S \otimes_R M$은 [[extension-of-scalars|스칼라의 확대]]이다.
8. (대칭 텐서와의 비교) $V$가 복소수체 $\mathbb{C}$ 위의 유한차원 벡터공간이면, 모든 $v, w \in V$에서 $vw$를 $\frac{1}{2}(v \otimes w + w \otimes v)$로 보내는 $\mathbb{C}$-준동형 $\operatorname{Sym}^2_{\mathbb{C}}(V) \to V \otimes V$가 정확히 하나 있다. 이것은 단사이고 그 상은 대칭 텐서의 공간 $\operatorname{Sym}^2 V$이다. 여기서 $V \otimes V$는 [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]이다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules, and let $M$, $N$, $P$ be $R$-modules. $R$-homomorphisms, isomorphisms, and identity functions are those of module homomorphisms, $\operatorname{Ker}$ is that of the kernel and image of a module homomorphism, and quotient modules are those of quotient modules. Ring homomorphisms are those of ring homomorphisms, ideals are those of ideals, and bilinear maps are those of bilinear maps of modules. The submodule generated by a subset is that of the tensor product of modules. Multilinear maps in $k$ variables, $M^k$, $\mathsf{T}^k(M)$, pure tensors, and $\mathsf{T}^k(\varphi)$ are those of multilinear maps and tensor powers of a module, and $R$-algebras, $R$-algebra homomorphisms, the direct sum of a sequence $\bigoplus_{k \ge 0}$ with $\iota_k$, and the tensor algebra $\mathsf{T}(M)$ are those of the tensor algebra. Commutative $R$-algebras are those of finitely generated algebras over a commutative ring. The group of permutations $S_{\{1, \dots, k\}}$ is that of the symmetric group. Below, $k$, $l$, $n$ are integers with value at least $0$.

**Symmetric multilinear maps.** A multilinear map $\gamma : M^k \to P$ in $k$ variables is **symmetric** if and only if
$$
\gamma(x_{\sigma(1)}, \dots, x_{\sigma(k)}) = \gamma(x_1, \dots, x_k)
$$
for all $\sigma \in S_{\{1, \dots, k\}}$ and all $x \in M^k$. If $k \le 1$, every multilinear map in $k$ variables is symmetric.

**Symmetric powers.** Let $k \ge 2$. For each $x \in M^k$ and each $i$ with $1 \le i \le k - 1$, consider the element obtained from $x_1 \otimes \cdots \otimes x_k$ by subtracting the pure tensor of the sequence in which the $i$th and $(i+1)$st terms of $x$ are exchanged. Let $Q_k(M)$ be the submodule of $\mathsf{T}^k(M)$ generated by all such elements. Then
$$
\operatorname{Sym}^k_R(M) = \mathsf{T}^k_R(M)/Q_k(M)
$$
is called the $k$th **symmetric power** of $M$. We put $\operatorname{Sym}^0_R(M) = R$, $\operatorname{Sym}^1_R(M) = M$, and $Q_k(M) = \{0\}$ for $k \le 1$. The map $q_k : \mathsf{T}^k(M) \to \operatorname{Sym}^k_R(M)$ is the canonical homomorphism if $k \ge 2$ and the identity function if $k \le 1$. We write $x_1 \cdots x_k$ for $q_k(x_1 \otimes \cdots \otimes x_k)$. If $k = 0$ this is $1 \in R$. Even if $M$ is the ring $R$ or an ideal of $R$, this symbol denotes an element of $\operatorname{Sym}^k_R(M)$ and not a product in $R$. When $R$ is clear we write $\operatorname{Sym}^k(M)$. For a finite-dimensional vector space $V$ over the field of complex numbers, the $\operatorname{Sym}^2 V$ of symmetric and alternating tensors is a subspace of $V \otimes V$ and is a different set from the quotient module $\operatorname{Sym}^2_{\mathbb{C}}(V)$ here. The two are compared in (8).

**Symmetric algebra.** The $R$-module
$$
\operatorname{Sym}_R(M) = \bigoplus_{k \ge 0} \operatorname{Sym}^k_R(M),
$$
regarded as a commutative $R$-algebra with the multiplication of (2), is called the **symmetric algebra** of $M$ and is abbreviated to $\operatorname{Sym}(M)$.

The following hold.

1. (Universal property)
   - (i) If $k \ge 2$, a multilinear map $\gamma : M^k \to P$ in $k$ variables is symmetric if and only if its value is always unchanged when the elements in two adjacent places are exchanged.
   - (ii) The function $M^k \to \operatorname{Sym}^k(M)$ sending $x$ to $x_1 \cdots x_k$ is a symmetric multilinear map in $k$ variables, and the elements of the form $x_1 \cdots x_k$ generate $\operatorname{Sym}^k(M)$.
   - (iii) If $\gamma : M^k \to P$ is a symmetric multilinear map in $k$ variables, there is exactly one $R$-homomorphism $\operatorname{Sym}^k(M) \to P$ sending $x_1 \cdots x_k$ to $\gamma(x_1, \dots, x_k)$ for all $x \in M^k$.
2. (Commutative algebra)
   - (i) There is exactly one $R$-bilinear map $\operatorname{Sym}(M) \times \operatorname{Sym}(M) \to \operatorname{Sym}(M)$ such that
     $$
     \begin{aligned}
     &\iota_k(x_1 \cdots x_k)\,\iota_l(y_1 \cdots y_l) \\
     &\quad = \iota_{k+l}(x_1 \cdots x_k\, y_1 \cdots y_l)
     \end{aligned}
     $$
     for all $x \in M^k$, $y \in M^l$. With this as multiplication, $\operatorname{Sym}(M)$ is a commutative $R$-algebra whose identity is $\iota_0(1)$ and whose structure map is $\iota_0$. The map $\iota_0$ is injective, and $\iota_1(x_1) \cdots \iota_1(x_k) = \iota_k(x_1 \cdots x_k)$.
   - (ii) The function $q : \mathsf{T}(M) \to \operatorname{Sym}(M)$ defined by $q(t)_k = q_k(t_k)$ is a surjective $R$-algebra homomorphism. Its kernel is the smallest ideal of $\mathsf{T}(M)$ containing all $\iota_1(x)\iota_1(y) - \iota_1(y)\iota_1(x)$ for $x, y \in M$.
3. (Universal property of the symmetric algebra) If $A$ is an $R$-algebra and $f : M \to A$ is an $R$-homomorphism with $f(x)f(y) = f(y)f(x)$ for all $x, y \in M$, there is exactly one $R$-algebra homomorphism $\hat{f} : \operatorname{Sym}(M) \to A$ with $\hat{f} \circ \iota_1 = f$, and $\hat{f}\bigl(\iota_k(x_1 \cdots x_k)\bigr) = f(x_1) \cdots f(x_k)$. In particular, if $A$ is a commutative $R$-algebra, this holds for every $R$-homomorphism $f : M \to A$.
4. (When there is a basis) Let $b_1, \dots, b_n$ ($n \ge 0$) be a basis of $M$.
   - (i) There is exactly one $R$-algebra homomorphism $\rho : R[X_1, \dots, X_n] \to \operatorname{Sym}(M)$ sending $X_i$ to $\iota_1(b_i)$ for all $i$, and it is bijective.
   - (ii) The image under $\rho$ of the set of all homogeneous polynomials of degree $k$ is $\iota_k(\operatorname{Sym}^k(M))$.
   - (iii) For each exponent vector $\alpha \in \mathbb{Z}_{\ge 0}^n$ with $|\alpha| = k$ there is exactly one $b^\alpha \in \operatorname{Sym}^k(M)$ with $\iota_k(b^\alpha) = \iota_1(b_1)^{\alpha_1} \cdots \iota_1(b_n)^{\alpha_n}$, and all these $b^\alpha$ listed in a row form a basis of $\operatorname{Sym}^k(M)$. Its length is $C(n + k - 1, n - 1)$ if $n \ge 1$. If $n = 0$ it is $1$ for $k = 0$ and $0$ for $k \ge 1$.
5. (Homomorphisms) Let $\varphi : M \to N$ be an $R$-homomorphism.
   - (i) There is exactly one $R$-homomorphism $\operatorname{Sym}^k(\varphi) : \operatorname{Sym}^k(M) \to \operatorname{Sym}^k(N)$ sending $x_1 \cdots x_k$ to $\varphi(x_1) \cdots \varphi(x_k)$ for all $x \in M^k$. The map $\operatorname{Sym}(\varphi) : \operatorname{Sym}(M) \to \operatorname{Sym}(N)$ applying these to each component is the only $R$-algebra homomorphism sending $\iota_1(x)$ to $\iota_1(\varphi(x))$ for each element $x$ of $M$. Identity functions correspond to identity functions, and composites to composites.
   - (ii) Let $\varphi$ be surjective, $K = \operatorname{Ker} \varphi$, and $k \ge 1$. There is exactly one $R$-homomorphism $K \otimes_R \operatorname{Sym}^{k-1}(M) \to \operatorname{Sym}^k(M)$ sending $x_1 \otimes (x_2 \cdots x_k)$ to $x_1x_2 \cdots x_k$ for all $x_1 \in K$, $x_2, \dots, x_k \in M$, and
     $$
     \begin{aligned}
     &K \otimes_R \operatorname{Sym}^{k-1}(M) \\
     &\quad \to \operatorname{Sym}^k(M) \\
     &\quad \xrightarrow{\operatorname{Sym}^k(\varphi)} \operatorname{Sym}^k(N) \to 0
     \end{aligned}
     $$
     is an exact sequence. That is, $\operatorname{Sym}^k(\varphi)$ is surjective and its kernel is generated by all $x_1 x_2 \cdots x_k$ with $x_1 \in K$. Moreover, the kernel of $\operatorname{Sym}(\varphi)$ is the smallest ideal of $\operatorname{Sym}(M)$ containing $\iota_1(K)$.
6. (Direct sums) $\operatorname{Sym}(M) \otimes_R \operatorname{Sym}(N)$ is not the zero ring, and there is exactly one $R$-algebra homomorphism
   $$
   \begin{aligned}
   &\operatorname{Sym}(M \oplus N) \\
   &\quad \to \operatorname{Sym}(M) \otimes_R \operatorname{Sym}(N)
   \end{aligned}
   $$
   sending $\iota_1((x, y))$ to $\iota_1(x) \otimes 1 + 1 \otimes \iota_1(y)$ for all $x \in M$, $y \in N$. It is bijective. Here $M \oplus N$ is that of the finite direct sum of modules, the right-hand side is the tensor product of commutative algebras, and $1$ denotes the identities of the two symmetric algebras.
7. (Extension of scalars) If $S$ is a commutative ring with identity and $\eta : R \to S$ is a ring homomorphism with $\eta(1) = 1$, there is exactly one $S$-homomorphism
   $$
   \begin{aligned}
   &S \otimes_R \operatorname{Sym}^k_R(M) \\
   &\quad \to \operatorname{Sym}^k_S(S \otimes_R M)
   \end{aligned}
   $$
   sending $1 \otimes (x_1 \cdots x_k)$ to $(1 \otimes x_1) \cdots (1 \otimes x_k)$ for all $x \in M^k$, and it is an isomorphism of $S$-modules. The left-hand side and $S \otimes_R M$ are extensions of scalars.
8. (Comparison with symmetric tensors) If $V$ is a finite-dimensional vector space over the field $\mathbb{C}$ of complex numbers, there is exactly one $\mathbb{C}$-homomorphism $\operatorname{Sym}^2_{\mathbb{C}}(V) \to V \otimes V$ sending $vw$ to $\frac{1}{2}(v \otimes w + w \otimes v)$ for all $v, w \in V$. It is injective, and its image is the space $\operatorname{Sym}^2 V$ of symmetric tensors. Here $V \otimes V$ is the tensor product of vector spaces.
:::

## 직관

텐서 대수에서 글자의 순서를 잊으면 대칭 대수가 됩니다. $x \otimes y$와 $y \otimes x$의 차를 $0$으로 만드는 것입니다. 이웃한 두 글자를 맞바꾸는 것만 허락해도 되풀이하면 어떤 순서로든 늘어놓을 수 있으므로, 길이 $k$인 낱말에서 남는 정보는 어떤 글자가 몇 번 나오는가뿐입니다. 글자가 $b_1, \dots, b_n$이면 그것은 단항식 $b_1^{\alpha_1} \cdots b_n^{\alpha_n}$이고, 대칭 대수는 다항식환이 됩니다.

그러면 왜 다항식환이라 하지 않고 새 이름을 붙일까요? 기저를 고르지 않아도 되고, 기저가 없는 가군에도 쓸 수 있기 때문입니다. $M$이 생성원과 관계식으로 주어지면 (5)의 (ii)에 의해 $\operatorname{Sym}(M)$은 생성원을 부정원으로 하는 다항식환을 그 관계식, 곧 일차식들로 나눈 환입니다. (3)의 보편 성질은 다항식환의 대입을 기저 없이 말한 것입니다. 부정원에 값을 하나씩 정하는 대신 $M$에서 나가는 준동형 하나를 줍니다.

대칭 텐서와 대칭 거듭제곱은 이름이 비슷하지만 만드는 방향이 반대입니다. 대칭 텐서는 $V \otimes V$ 안에서 자리를 바꾸어도 그대로인 원소를 골라 모은 것이고, 대칭 거듭제곱은 자리를 바꾼 것끼리 같다고 본 몫입니다. $2$로 나눌 수 있는 $\mathbb{C}$ 위에서는 평균 $\frac{1}{2}(v \otimes w + w \otimes v)$이 둘을 이어 주지만, $2 = 0$인 환에서는 이 식을 쓸 수 없습니다.

## 증명

:::idea
(1)은 치환을 이웃한 두 자리의 맞바꿈으로 쪼개는 것이다. (2)에서는 $Q_k(M)$을 이어 붙이기로 $Q_{k+l}(M)$ 안에 머무는 것을 보여 텐서 대수의 차수별 몫으로 곱셈을 얻는다. (3)은 텐서 대수의 보편 성질에서 나오고, (4)와 (6)은 양쪽의 보편 성질로 반대 방향의 준동형을 만들어 합성이 항등함수임을 확인한다.
:::

:::hint
$p < q$이고 $q - p \ge 2$이면 $(p\ q) = (q-1\ \ q)(p\ \ q-1)(q-1\ \ q)$이다.
:::

:::hint
$Q_k(M)$의 생성원의 왼쪽이나 오른쪽에 순수 텐서를 이어 붙이면 무엇이 되는가?
:::

:::hint
(5)의 (ii)에서 $\operatorname{Sym}^k(\varphi)$의 핵의 원소를 $q_k(t)$로 쓰면 $\mathsf{T}^k(\varphi)(t) \in Q_k(N)$이다. $\varphi$가 전사이면 $Q_k(N)$은 $Q_k(M)$의 상이다. $t$를 $Q_k(M)$의 원소만큼 고쳐 보라.
:::

:::proof
$x \in M^k$이고 $\sigma \in S_{\{1, \dots, k\}}$이면 열 $(x_{\sigma(1)}, \dots, x_{\sigma(k)})$는 함수로서 $x \circ \sigma$이다.

**(1)** (i) 대칭이면 이웃한 두 자리를 맞바꾸어도 값이 같다. 거꾸로 모든 $x$에서 $\gamma(x \circ \sigma) = \gamma(x)$인 $\sigma$ 전체를 $H$라 하고, 이웃한 두 수의 호환 $(i\ \ i+1)$이 모두 $H$에 속한다고 하자. 호환은 [[cycle-permutation|순환치환]]의 것이다. $\sigma, \tau \in H$이면 $\gamma(x \circ (\sigma\tau)) = \gamma((x \circ \sigma) \circ \tau) = \gamma(x \circ \sigma) = \gamma(x)$이므로 $\sigma\tau \in H$이다. $1 \le p < q \le k$일 때 $(p\ q) \in H$임을 $q - p$에 대한 귀납법으로 보인다. $q - p = 1$이면 가정이다. $q - p \ge 2$이면 $s = (q-1\ \ q)$에 대하여 $s\,(p\ \ q-1)\,s$는 $p$를 $q$로, $q$를 $p$로 보내고, $q - 1$을 비롯한 나머지를 그대로 두므로 $(p\ q)$와 같다. 귀납 가정에 의해 이것은 $H$에 속한다. [[product-of-transpositions|호환의 곱]]의 (2)에 의해 모든 치환은 호환의 열의 곱이므로 $H$는 $S_{\{1, \dots, k\}}$ 전체이다.

(ii) 이 함수는 $q_k \circ \tau_k$이므로($\tau_k$는 순수 텐서를 주는 함수) $k$자리 선형사상이고, $q_k$가 전사이므로 $x_1 \cdots x_k$ 꼴의 원소는 $\operatorname{Sym}^k(M)$을 생성한다. $k \ge 2$이면 $Q_k(M)$의 정의에 의해 이웃한 두 자리를 맞바꾸어도 값이 같으므로 (i)에 의해 대칭이다.

(iii) 생성원에서의 값이 정해지므로 많아야 하나이다. 텐서 거듭제곱의 (1)이 주는 $\tilde{\gamma} : \mathsf{T}^k(M) \to P$는 $\gamma$가 대칭이므로 $Q_k(M)$의 생성원을 $0$으로 보낸다. 따라서 $Q_k(M) \subseteq \operatorname{Ker} \tilde{\gamma}$이고, [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (1)이 $k \ge 2$일 때의 준동형을 준다. $k \le 1$이면 $\tilde{\gamma}$ 자신이다.

**(2)** $E_k = Q_k(M)$이 텐서 대수의 (7)의 가정을 만족함을 보인다. $Q_0(M) = \{0\}$이다. 같은 번호의 (i)에 의해 $Q_k(M)$의 생성원 $g$와 순수 텐서 $y_1 \otimes \cdots \otimes y_l$에서만 확인하면 되고, $k \le 1$이면 확인할 것이 없다. $g$는 이웃한 두 항을 맞바꾼 두 열의 순수 텐서의 차이고, 여기에 $y_1 \otimes \cdots \otimes y_l$을 왼쪽이나 오른쪽에 이어 붙이면 역시 이웃한 두 항을 맞바꾼 길이 $k + l$인 두 열의 순수 텐서의 차이다. 이것은 $Q_{k+l}(M)$에 속한다.

그러므로 텐서 대수의 (7)의 (ii)에 의해 $\operatorname{Sym}(M)$에는 $q$가 $R$-대수 준동형이 되게 하는 $R$-대수의 곱셈이 있고, 단위원은 $\iota_0(1)$, 구조 사상은 단사인 $\iota_0$이다. $q$는 전사이고 그 핵 $Q$는 모든 $k$에서 $t_k \in Q_k(M)$인 $t$ 전체이다. $\mathsf{T}(M)$에서 $\iota_k(x_1 \otimes \cdots \otimes x_k)\iota_l(y_1 \otimes \cdots \otimes y_l) = \iota_{k+l}(x_1 \otimes \cdots \otimes x_k \otimes y_1 \otimes \cdots \otimes y_l)$이므로 $q$를 적용하면 진술의 등식이 성립한다. $\iota_k(x_1 \cdots x_k)$ 꼴의 원소는 $\operatorname{Sym}(M)$을 생성하므로 그런 쌍선형사상은 하나뿐이다.

(1)의 (ii)에 의해 $x_1 \cdots x_k\, y_1 \cdots y_l = y_1 \cdots y_l\, x_1 \cdots x_k$이다. 오른쪽은 같은 항을 다른 순서로 늘어놓은 것이기 때문이다. 따라서 생성원끼리 교환되고, 곱셈이 쌍선형사상이므로 $\operatorname{Sym}(M)$의 곱셈은 교환법칙을 만족하고, $\operatorname{Sym}(M)$은 가환 $R$-대수이다. $\iota_1(x_1) \cdots \iota_1(x_k)$에 관한 등식은 텐서 대수의 (3)의 (iii)의 $q$에 의한 상이다.

핵 $Q$는 $\iota_1(x)\iota_1(y) - \iota_1(y)\iota_1(x) = \iota_2(x \otimes y - y \otimes x)$를 모두 품는 아이디얼이다. $J$도 그런 아이디얼이라 하자. $x \in M^k$의 $i$번째 항과 $i + 1$번째 항을 맞바꾸어 만든 $Q_k(M)$의 생성원의 $\iota_k$에 의한 상은, $\iota_1(x_i)\iota_1(x_{i+1}) - \iota_1(x_{i+1})\iota_1(x_i)$의 왼쪽에 $\iota_1(x_1) \cdots \iota_1(x_{i-1})$을, 오른쪽에 $\iota_1(x_{i+2}) \cdots \iota_1(x_k)$를 곱한 것이므로 $J$에 속한다. $J$는 $R$-부분가군이고 이 원소들이 $Q$를 생성하므로 $Q \subseteq J$이다.

**(3)** 유일성은 $\iota_k(x_1 \cdots x_k) = \iota_1(x_1) \cdots \iota_1(x_k)$가 $\operatorname{Sym}(M)$을 생성한다는 데서 나온다. 텐서 대수의 (4)가 주는 $R$-대수 준동형을 $F : \mathsf{T}(M) \to A$라 하면, $F$는 $\iota_1(x)\iota_1(y) - \iota_1(y)\iota_1(x)$를 $f(x)f(y) - f(y)f(x) = 0$으로 보낸다. $\operatorname{Ker} F$는 아이디얼이므로 (2)에 의해 $Q \subseteq \operatorname{Ker} F$이고, 텐서 대수의 (7)의 (iii)이 $\hat{f} \circ q = F$인 $R$-대수 준동형 $\hat{f} : \operatorname{Sym}(M) \to A$를 준다. 값의 식은 $F$의 값의 식이다.

**(4)** $P_0 = R[X_1, \dots, X_n]$이라 하자.

(i) $\operatorname{Sym}(M)$은 가환 $R$-대수이므로 유한생성 대수의 (1)에 의해 $\rho$가 정확히 하나 있다. [[free-module|자유 가군과 기저의 보편 성질]]의 (2)에 의해 모든 $i$에서 $f(b_i) = X_i$인 $R$-준동형 $f : M \to P_0$이 있고, (3)이 $R$-대수 준동형 $\hat{f} : \operatorname{Sym}(M) \to P_0$을 준다. $\hat{f} \circ \rho$는 모든 $X_i$를 $X_i$로 보내는 $R$-대수 준동형이므로 유한생성 대수의 (1)의 유일성에 의해 항등함수이다. $\rho \circ \hat{f} \circ \iota_1$과 $\iota_1$은 기저에서 같은 $R$-준동형이므로 같고, (3)의 유일성에 의해 $\rho \circ \hat{f}$는 항등함수이다.

(ii) $k$차 동차다항식 전체를 $H_k$라 하자. $f$의 값은 $X_1, \dots, X_n$의 $R$-일차결합이므로 $1$차 동차다항식이고, 동차다항식의 (2)에 의해 $\hat{f}(\iota_k(x_1 \cdots x_k)) = f(x_1) \cdots f(x_k)$는 $k$차 동차다항식이다($k = 0$이면 $1$이다). $H_k$는 $R$-부분가군이므로 $\hat{f}(\iota_k(\operatorname{Sym}^k(M))) \subseteq H_k$이다. 거꾸로 $|\alpha| = k$이면 $\rho(X^\alpha) = \iota_1(b_1)^{\alpha_1} \cdots \iota_1(b_n)^{\alpha_n}$은 $\iota_1(b_i)$ 꼴의 원소 $k$개의 곱이므로([[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (3)) (2)에 의해 $\iota_k(\operatorname{Sym}^k(M))$에 속하고, $H_k$의 원소는 이런 $X^\alpha$의 $R$-일차결합이므로 $\rho(H_k) \subseteq \iota_k(\operatorname{Sym}^k(M))$이다. $\rho$와 $\hat{f}$는 서로 역함수이므로 $\rho(H_k) = \iota_k(\operatorname{Sym}^k(M))$이다.

(iii) $\iota_k$는 단사이므로 $\iota_k(b^\alpha) = \rho(X^\alpha)$인 $b^\alpha$가 정확히 하나 있다. [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (5)에 의해 $H_k$의 원소는 $|\alpha| = k$인 $X^\alpha$의 $R$-일차결합으로 계수가 하나로 정해지게 쓰인다. $\rho$와 $\iota_k$는 단사인 $R$-준동형이고 (ii)가 성립하므로 $\operatorname{Sym}^k(M)$의 원소도 $b^\alpha$의 일차결합으로 그렇게 쓰인다. $|\alpha| = k$인 $\alpha$는 $0$ 이상인 정수의 길이 $n$인 열 가운데 합이 $k$인 것이므로, 개수는 [[number-of-multisets|중복집합의 개수]]의 (1)과 (2)에서 나온다.

**(5)** (i) $x$를 $\varphi(x_1) \cdots \varphi(x_k)$로 보내는 함수는 대칭인 $k$자리 선형사상이므로 (1)의 (iii)이 $\operatorname{Sym}^k(\varphi)$를 준다. (3)을 $\iota_1 \circ \varphi : M \to \operatorname{Sym}(N)$에 쓰면 조건을 만족하는 $R$-대수 준동형이 정확히 하나 있고, 이것은 $\iota_k(x_1 \cdots x_k)$를 $\iota_k(\varphi(x_1) \cdots \varphi(x_k))$로 보내므로 $\operatorname{Sym}^k(\varphi)$를 성분마다 쓴 것과 같다. 나머지는 유일성에서 나온다.

(ii) $(x, w)$를 $\iota_1(x)\iota_{k-1}(w)$의 $k$차 성분으로 보내는 함수 $K \times \operatorname{Sym}^{k-1}(M) \to \operatorname{Sym}^k(M)$은 쌍선형사상이므로 진술의 준동형이 있고, 값이 정해진 원소들이 텐서곱을 생성하므로 하나뿐이다(가군의 텐서곱의 (4)와 (6)). 그 상은 $x_1 \in K$인 $x_1 x_2 \cdots x_k$ 전체가 생성한 부분가군 $L$이다. $q_k^N \circ \mathsf{T}^k(\varphi)$는 전사이고($q_k^N$은 $N$의 $q_k$) $\operatorname{Sym}^k(\varphi) \circ q_k$와 같으므로 $\operatorname{Sym}^k(\varphi)$는 전사이다. $L \subseteq \operatorname{Ker} \operatorname{Sym}^k(\varphi)$는 분명하다.

$z \in \operatorname{Ker} \operatorname{Sym}^k(\varphi)$이고 $z = q_k(t)$라 하자. $q_k^N(\mathsf{T}^k(\varphi)(t)) = 0$이므로 $\mathsf{T}^k(\varphi)(t) \in Q_k(N)$이다. $\varphi$가 전사이므로 [[finite-preimages-lemma|유한 개의 원상 고르기]]에 의해 $N^k$의 모든 열은 $M^k$의 열의 상이고, 따라서 $Q_k(N)$의 생성원은 모두 $Q_k(M)$의 생성원의 $\mathsf{T}^k(\varphi)$에 의한 상이다. 가군의 텐서곱의 (1)의 (iii)에 의해 $Q_k(N) = \mathsf{T}^k(\varphi)(Q_k(M))$이므로 $\mathsf{T}^k(\varphi)(t') = \mathsf{T}^k(\varphi)(t)$인 $t' \in Q_k(M)$이 있다. 그러면 $z = q_k(t - t')$이고 $t - t' \in \operatorname{Ker} \mathsf{T}^k(\varphi)$이다. 텐서 거듭제곱의 (4)의 (iii)에 의해 $t - t'$은 어떤 $j$에서 $x_j \in K$인 순수 텐서의 $R$-일차결합이다. 그런 $x$에서 $x_1 \cdots x_k$는 대칭이므로 $x_j$를 맨 앞에 적은 것과 같고 $L$에 속한다. 따라서 $z \in L$이고 완전열이다.

$\operatorname{Sym}(\varphi)$의 핵은 모든 $k$에서 $k$차 성분이 $\operatorname{Ker} \operatorname{Sym}^k(\varphi)$에 속하는 원소 전체이고 $\iota_1(K)$를 포함하는 아이디얼이다($k = 0$에서 $\operatorname{Sym}^0(\varphi)$는 항등함수이다). $J$가 $\iota_1(K)$를 포함하는 아이디얼이면, $x_1 \in K$일 때 $\iota_k(x_1 \cdots x_k) = \iota_1(x_1)\iota_{k-1}(x_2 \cdots x_k) \in J$이므로 $J$는 이 핵을 포함한다.

**(6)** 영 준동형 $M \to R$에 (3)을 쓰면 $R$-대수 준동형 $\operatorname{Sym}(M) \to R$가 있고, $N$에서도 같다. 가환 대수의 텐서곱의 (3)에 의해 $E = \operatorname{Sym}(M) \otimes_R \operatorname{Sym}(N)$은 영환이 아니고, 같은 항목의 (2)에 의해 가환 $R$-대수이다. $(x, y)$를 $\iota_1(x) \otimes 1 + 1 \otimes \iota_1(y)$로 보내는 함수 $M \oplus N \to E$는 $R$-준동형이므로 (3)이 진술의 준동형 $g$를 정확히 하나 준다. $j(x) = (x, 0)$, $j'(y) = (0, y)$인 $R$-준동형 $j : M \to M \oplus N$, $j' : N \to M \oplus N$에 대하여, 가환 대수의 텐서곱의 (3)은 $h(a \otimes c) = \operatorname{Sym}(j)(a)\operatorname{Sym}(j')(c)$인 $R$-대수 준동형 $h : E \to \operatorname{Sym}(M \oplus N)$을 준다.

$h(g(\iota_1((x, y)))) = \iota_1((x, 0)) + \iota_1((0, y)) = \iota_1((x, y))$이므로 (3)의 유일성에 의해 $h \circ g$는 항등함수이다. $g(h(\iota_1(x) \otimes 1)) = g(\iota_1((x, 0))) = \iota_1(x) \otimes 1$이고 마찬가지로 $g(h(1 \otimes \iota_1(y))) = 1 \otimes \iota_1(y)$이다. (3)의 유일성에 의해 $g \circ h$는 모든 $a \otimes 1$과 $1 \otimes c$를 그대로 두고, $a \otimes c = (a \otimes 1)(1 \otimes c)$이므로 항등함수이다.

**(7)** $k \le 1$이면 텐서 거듭제곱의 (5)의 $w_k$이다. $k \ge 2$라 하고 $M_S = S \otimes_R M$으로 쓰자. $1 \otimes (x_1 \cdots x_k)$ 꼴의 원소는 $S$-가군 $S \otimes_R \operatorname{Sym}^k_R(M)$을 생성하므로 진술의 준동형은 많아야 하나이다. $j_0 : Q_k(M) \to \mathsf{T}^k_R(M)$이 포함 함수이면 $Q_k(M) \to \mathsf{T}^k_R(M) \to \operatorname{Sym}^k_R(M) \to 0$은 [[exact-sequence-of-modules|완전열]]이므로, 스칼라의 확대의 (2)의 (iii)에 의해 $i_S \otimes q_k$는 전사이고 그 핵은 $i_S \otimes j_0$의 상, 곧 $Q_k(M)$의 생성원 $g$에 대한 $1 \otimes g$ 전체가 생성한 $S$-부분가군이다.

$w_k$는 $1 \otimes g$를, 모든 항이 $1 \otimes x_j$ 꼴인 열에서 이웃한 두 항을 맞바꾸어 만든 $Q_k(M_S)$의 생성원으로 보낸다. 이런 원소가 $Q_k(M_S)$를 생성한다. 실제로 $i$를 고정하면, $y \in M_S^k$를 $y_1 \otimes \cdots \otimes y_k$에서 $i$번째 항과 $i + 1$번째 항을 맞바꾼 것을 뺀 원소로 보내는 함수는 $S$ 위의 $k$자리 선형사상이고, $M_S$의 원소는 $1 \otimes x$ 꼴의 원소의 $S$-일차결합이므로, 텐서 거듭제곱의 (1)과 (3)의 (i)에 의해 그 값은 모든 항이 $1 \otimes x_j$ 꼴인 열에서의 값의 $S$-일차결합이다. 따라서 동형사상 $w_k$는 $i_S \otimes q_k$의 핵을 $Q_k(M_S)$ 위로 옮긴다. 제1 동형 정리의 (3)에 의해 $S \otimes_R \operatorname{Sym}^k_R(M)$은 $S \otimes_R \mathsf{T}^k_R(M)$을 이 핵으로 나눈 것과 동형이므로, 같은 정리의 (4)의 (ii)에 의해 $w_k$는 $1 \otimes (x_1 \cdots x_k)$를 $(1 \otimes x_1) \cdots (1 \otimes x_k)$로 보내는 동형사상을 준다.

**(8)** $(v, w)$를 $\frac{1}{2}(v \otimes w + w \otimes v)$로 보내는 함수 $V \times V \to V \otimes V$는 대칭인 $2$자리 선형사상이므로 (1)의 (iii)이 진술의 준동형 $\theta$를 정확히 하나 준다. $n = \dim_{\mathbb{C}} V$이고 $b_1, \dots, b_n$이 $V$의 기저라 하자. (4)의 (iii)에 의해 $i \le j$인 $b_ib_j$ 전체는 $\operatorname{Sym}^2_{\mathbb{C}}(V)$의 기저이다. $\theta$는 이것을 $\frac{1}{2}(b_i \otimes b_j + b_j \otimes b_i)$로 보내고, 대칭 텐서와 교대 텐서의 (4)의 (i)에 의해 $b_i \otimes b_j + b_j \otimes b_i$($i \le j$)는 $\operatorname{Sym}^2 V$의 기저이다. 기저의 각 항에 $0$이 아닌 수를 곱한 것도 기저이므로 $\theta$는 $\operatorname{Sym}^2_{\mathbb{C}}(V)$에서 $\operatorname{Sym}^2 V$ 위로의 동형사상이다. $n = 0$이면 두 기저가 모두 빈 열이고 양쪽이 영공간이다.
:::

## 예시와 반례

:::example[기저가 둘인 가군의 대칭 거듭제곱]
$b_1, b_2$가 $M$의 기저이면 $\operatorname{Sym}^2(M)$의 기저는 $b_1b_1, b_1b_2, b_2b_2$이고 길이는 $C(3, 1) = 3$입니다. $\mathsf{T}^2(M)$의 기저는 길이가 $4$이고, $b_1 \otimes b_2$와 $b_2 \otimes b_1$이 모두 $b_1b_2$로 갑니다. 다항식으로는 $b_1b_1$, $b_1b_2$, $b_2b_2$가 $X_1^2$, $X_1X_2$, $X_2^2$입니다. 예컨대
$$
\begin{aligned}
&(b_1 + b_2)(b_1 - b_2) \\
&\quad = b_1b_1 - b_1b_2 + b_2b_1 - b_2b_2 \\
&\quad = b_1b_1 - b_2b_2
\end{aligned}
$$
입니다. $\operatorname{Sym}^k(M)$의 기저의 길이는 $k + 1$이고 $\mathsf{T}^k(M)$의 기저의 길이는 $2^k$입니다.
:::

:::example[생성원과 관계식이 있는 가군]
$a_1, a_2 \in R$이고 $M$이 $R^2$를 $(a_1, a_2)$가 생성한 부분가군 $K$로 나눈 몫가군이라 합시다. (4)로 $\operatorname{Sym}(R^2)$를 $R[X_1, X_2]$로 옮기면 $\iota_1(K)$는 $a_1X_1 + a_2X_2$의 배수로 이루어진 $R$-가군으로 옮겨집니다. (5)의 (ii)에 의해 $\operatorname{Sym}(M)$은 $R[X_1, X_2]$를 일차식 $a_1X_1 + a_2X_2$가 생성한 아이디얼로 나눈 환과 동형입니다. 가군의 관계식 하나가 환의 관계식 하나가 됩니다.

$R = \mathbb{Z}$이고 $m \ge 2$일 때 [[integers-modulo-n|법 n의 정수]] $\mathbb{Z}_m$은 생성원이 하나이고 관계식이 $m$ 하나이므로, $\operatorname{Sym}(\mathbb{Z}_m)$은 $\mathbb{Z}[X_1]$을 $mX_1$이 생성한 아이디얼로 나눈 환과 동형입니다. $k \ge 1$이면 $\operatorname{Sym}^k(\mathbb{Z}_m) \cong \mathbb{Z}_m$입니다.
:::

:::counterexample[$2 = 0$인 환에서 (8)의 식을 $2$배 한 준동형]
$R = \mathbb{Z}_2$이고 $b_1, b_2$가 $M$의 기저라 합시다. $xy$를 $x \otimes y + y \otimes x$로 보내는 $R$-준동형 $\operatorname{Sym}^2(M) \to \mathsf{T}^2(M)$은 있지만, $b_1b_1$을 $2(b_1 \otimes b_1) = 0$으로 보내므로 단사가 아닙니다. 상은 $b_1 \otimes b_2 + b_2 \otimes b_1$이 생성하는데, $b_1 \otimes b_1$은 자리를 바꾸어도 그대로이지만 이 상에 속하지 않습니다. $\mathbb{C}$에서는 (8)의 준동형을 $2$배 한 것도 단사이고 상이 같은데, 그것은 $2$가 $\mathbb{C}$의 가역원이기 때문입니다.
:::

:::counterexample[단사인 준동형의 대칭 거듭제곱]
$\varphi : \mathbb{Z}_2 \to \mathbb{Z}_4$가 $[1]$을 $[2]$로 보내는 $\mathbb{Z}$-준동형이면 $\varphi$는 단사입니다. $\operatorname{Sym}^2(\varphi)$는 $[1][1]$을 $[2][2] = 4([1][1]) = 0$으로 보냅니다. $\operatorname{Sym}^2(\mathbb{Z}_2) \cong \mathbb{Z}_2$에서 $[1][1] \ne 0$이므로 $\operatorname{Sym}^2(\varphi)$는 단사가 아닙니다.
:::

## 확인 질문

:::check[$R = M = \mathbb{Z}$이고 $x = 2$, $y = 3$일 때 $\operatorname{Sym}^2(\mathbb{Z})$의 원소 $xy$를 정수 $6$과 같은 것으로 보아도 되는가?]
안 됩니다. $\mathbb{Z}$의 기저 $1$을 $b$로 쓰면 (4)에 의해 $\operatorname{Sym}(\mathbb{Z})$는 다항식환 $\mathbb{Z}[X_1]$과 같고, $x = 2b$, $y = 3b$이므로 $\iota_2(xy)$는 $6X_1^2$에, $\iota_0(6)$은 상수 $6$에 대응합니다. 차수가 다른 원소입니다.
:::

:::check[$M$이 영가군이 아니면 $\operatorname{Sym}^2(M)$도 영가군이 아닌가?]
아닐 수도 있습니다. [[divisible-module|나눌 수 있는 가군]]의 $\mathbb{Z}$-가군 $\mathbb{Q}/\mathbb{Z}$에서는 $x$마다 $mx = 0$인 자연수 $m$이 있고 $y = my'$인 $y'$이 있으므로 $x \otimes y = mx \otimes y' = 0$입니다. $\mathsf{T}^2$이 영가군이므로 $\operatorname{Sym}^2$도 영가군입니다. 이때 $\operatorname{Sym}(\mathbb{Q}/\mathbb{Z})$는 $0$차와 $1$차 성분만 있는 가환환이고, $1$차 원소끼리의 곱은 모두 $0$입니다.
:::
