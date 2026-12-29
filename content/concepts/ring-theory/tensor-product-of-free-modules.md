---
title: 자유 가군의 텐서곱
title_en: Tensor Product of Free Modules
aliases: [기저의 텐서곱, 크로네커 곱, 행렬의 텐서곱, tensor product of free modules, Kronecker product, basis of a tensor product, A ⊗ B]
kind: proposition
field: ring-theory
msc: ["13C05", "15A69"]
level: undergrad
summary: "길이가 유한한 기저 b_i, c_j 를 갖는 두 가군의 텐서곱에서는 b_i ⊗ c_j 가 기저이다. 기저가 하나만 있어도 원소를 Σ b_i ⊗ y_i 로 하나로 쓸 수 있다. 준동형의 텐서곱의 행렬이 크로네커 곱임을 보이고, 체 위의 유한차원 벡터공간에서 앞서 정의한 벡터공간의 텐서곱과 맞추어 본다."
requires: [field, integral-domain, vector-space-over-a-field, dimension-over-a-field, module, module-homomorphism, direct-sum-of-modules, independence-and-basis-of-modules, free-module, matrix-over-a-ring, matrix-product-over-a-ring, matrix-of-homomorphism-of-free-modules, modules-vector-spaces-and-abelian-groups, module-of-homomorphisms, tensor-product-of-vector-spaces, universal-property-of-tensor-product, tensor-product-of-linear-maps, bilinear-map-of-modules, bilinear-map-over-a-field, tensor-product-of-modules, tensor-product-of-module-homomorphisms, tensor-product-with-a-quotient-ring]
proof: full
sources:
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "4장 4절, Proposition 4.6 의 2, Fact 4.7 의 2, p.192; 5장 2절, p.247; 5장 5절, Proposition 5.2, p.261, Proposition 5.4 의 1, p.262"
    checked: original
    note: "출처는 M 과 N 이 자유 가군이면 두 기저의 원소를 묶은 것이 텐서곱의 기저라고 두 번 적고, 증명을 독자에게 맡긴다. 이것이 (2)이다. 출처의 기저는 첨수의 집합이 유한하다고 가정하지 않지만, 이 항목은 길이가 유한한 기저만 다룬다. (4)의 준동형은 p.247 의 θ_{M,N} 이고, Proposition 5.4 의 1 은 두 가군 가운데 하나가 유한생성 사영 가군이면 그것이 동형사상이라는 더 넓은 진술이다. Proposition 5.2 는 두 사영 행렬의 텐서곱을 크로네커 곱(Kronecker product)으로 적으며, 성분을 정하는 식이 (3)과 같다."
  - ref: stacks-project-algebra
    loc: "Tensor products 절(Section 00CV), Lemma 00CY, algebra.tex:1778–1802"
    checked: original
    note: "출처의 둘째와 셋째 동형사상, 곧 직합과 텐서곱을 바꾸는 것과 R ⊗ M → M 을 되풀이해 쓰면 Rⁿ ⊗ N 이 N 을 n 번 늘어놓은 직합과 동형이라는 것을 얻는다. 출처의 증명은 생략되어 있다. (1)은 이것을 기저가 있는 가군에서 직접 증명한 것이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "Theorem 8.1.11, p. 165"
    checked: original
    note: "자유 아벨군 둘의 기저를 묶은 것이 텐서곱의 기저라는 것으로 R = ℤ 인 경우의 (2)이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $M$, $M'$, $N$, $N'$이 $R$-가군이라 하자. $R$-준동형과 동형사상은 [[module-homomorphism|가군 준동형]]의 것, 기저와 일차독립은 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것이다. $n$이 $0$ 이상인 정수이면 $N^n$은 $N$을 $n$번 늘어놓은 열의 [[direct-sum-of-modules|직합]]이다($N^0$은 영가군이다). 텐서곱과 순수 텐서는 [[tensor-product-of-modules|가군의 텐서곱]]의 것이고, 준동형의 텐서곱은 [[tensor-product-of-module-homomorphisms|준동형의 텐서곱]]의 것이다. 행렬은 [[matrix-over-a-ring|가환환 위의 행렬]]의 것, 행렬의 곱과 전치 $A^T$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것, 기저에 관한 행렬 $[\varphi]_{\mathcal{B}'\mathcal{B}}$는 [[matrix-of-homomorphism-of-free-modules|자유 가군 사이의 준동형의 행렬]]의 것이다.

**텐서 기저의 순서.** $m$, $n$이 $0$ 이상인 정수이고 $\mathcal{B} = b_1, \dots, b_m$이 $M$의 원소의 열, $\mathcal{C} = c_1, \dots, c_n$이 $N$의 원소의 열이라 하자. $1 \le i \le m$, $1 \le j \le n$인 모든 $i$, $j$에서 $(i-1)n + j$번째 항이 $b_i \otimes c_j$인 $M \otimes_R N$의 원소의 길이 $mn$인 열을 $\mathcal{B} \otimes \mathcal{C}$로 쓴다. 곧 $b_1 \otimes c_1, \dots, b_1 \otimes c_n$, $b_2 \otimes c_1, \dots$의 순서이다.

**크로네커 곱.** $m$, $n$, $p$, $q$가 자연수이고 $A \in M_{p \times m}(R)$, $D \in M_{q \times n}(R)$라 하자. $1 \le i \le p$, $1 \le j \le q$, $1 \le k \le m$, $1 \le l \le n$인 모든 $i$, $j$, $k$, $l$에서 $((i-1)q + j,\ (k-1)n + l)$ 성분이
$$
a_{i,k}\, d_{j,l}
$$
인 $M_{pq \times mn}(R)$의 원소를 $A$와 $D$의 **크로네커 곱**(Kronecker product)이라 하고 $A \otimes D$로 쓴다. 곧 $A$의 성분 $a_{i,k}$마다 그 자리에 $q \times n$ 행렬 $a_{i,k}D$를 놓은 행렬이다.

다음이 성립한다.

1. (한쪽에 기저가 있을 때) $b_1, \dots, b_n$이 $M$의 길이 $n \ge 0$인 기저이면, $(y_1, \dots, y_n)$을 $\sum_{i=1}^{n} b_i \otimes y_i$로 보내는 함수 $N^n \to M \otimes_R N$은 동형사상이다. 따라서 $M \otimes_R N$의 모든 원소는 $y_1, \dots, y_n \in N$으로 $\sum_{i=1}^{n} b_i \otimes y_i$로 정확히 한 가지로 쓰이고, 특히 이 합이 $0$인 것은 정확히 모든 $y_i$가 $0$일 때이다. $M = R^n$($n \ge 1$)이고 $b_i = e_i$이면 역함수는 $a \otimes y$를 $(a_1y, \dots, a_ny)$로 보낸다.
2. (텐서 기저) $\mathcal{B} = b_1, \dots, b_m$이 $M$의 기저이고 $\mathcal{C} = c_1, \dots, c_n$이 $N$의 기저이면 $\mathcal{B} \otimes \mathcal{C}$는 $M \otimes_R N$의 기저이다. $x = \sum_{i=1}^{m} r_i b_i$, $y = \sum_{j=1}^{n} s_j c_j$이면 $x \otimes y$의 $b_i \otimes c_j$의 계수는 $r_i s_j$이다. 특히 $R^m \otimes_R R^n \cong R^{mn}$이다.
3. (준동형의 텐서곱의 행렬) $m$, $n$, $p$, $q$가 자연수이고 $\mathcal{B}$, $\mathcal{C}$, $\mathcal{B}'$, $\mathcal{C}'$이 차례로 $M$, $N$, $M'$, $N'$의 길이 $m$, $n$, $p$, $q$인 기저라 하자.
   - (i) $\varphi : M \to M'$, $\psi : N \to N'$이 $R$-준동형이고 $A = [\varphi]_{\mathcal{B}'\mathcal{B}}$, $D = [\psi]_{\mathcal{C}'\mathcal{C}}$이면, $\mathcal{B} \otimes \mathcal{C}$와 $\mathcal{B}' \otimes \mathcal{C}'$에 관한 $\varphi \otimes \psi$의 행렬은 $A \otimes D$이다.
   - (ii) $A$, $A_1$, $D$, $D_1$이 $R$ 위의 행렬이고 곱 $AA_1$과 $DD_1$이 정의되면 $(A \otimes D)(A_1 \otimes D_1) = (AA_1) \otimes (DD_1)$이다. 또 $I_m \otimes I_n = I_{mn}$이고 $(A \otimes D)^T = A^T \otimes D^T$이다.
4. (쌍대 가군과의 텐서곱) $M^\vee = \operatorname{ModHom}_R(M, R)$는 [[module-of-homomorphisms|준동형의 가군]]의 쌍대 가군이다. $f \otimes y$를, $x$를 $f(x)\,y$로 보내는 준동형 $M \to N$으로 보내는 $R$-준동형
   $$
   M^\vee \otimes_R N \to \operatorname{ModHom}_R(M, N)
   $$
   이 정확히 하나 있다. $M$에 길이가 유한한 기저가 있으면 이것은 동형사상이다.
5. (정역 위에서) $R$가 [[integral-domain|정역]]이고 $M$과 $N$에 길이가 유한한 기저가 있다고 하자. $x \in M$, $y \in N$이면 $x \otimes y = 0$인 것은 정확히 $x = 0$이거나 $y = 0$일 때이다.
6. (체 위의 벡터공간의 텐서곱과의 일치) $F$가 [[field|체]]이고 $V$, $W$가 $F$ 위의 유한차원 [[vector-space-over-a-field|벡터공간]]이라 하자. $V \otimes_F W$는 $V$, $W$를 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)로 $F$-가군으로 본 가군의 텐서곱이고, $V \otimes W$는 [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]이다.
   - (i) 모든 $v \in V$, $w \in W$에서 $V \otimes_F W$의 순수 텐서 $v \otimes w$를 $V \otimes W$의 순수 텐서 $v \otimes w$로 보내는 $F$-준동형 $\theta_{V,W} : V \otimes_F W \to V \otimes W$가 정확히 하나 있고, 그것은 동형사상이다. 따라서 $\dim_F(V \otimes_F W) = \dim_F V \cdot \dim_F W$이다.
   - (ii) $V_1$, $W_1$도 $F$ 위의 유한차원 벡터공간이고 $P : V \to V_1$, $Q : W \to W_1$이 선형사상이면, $V \otimes_F W$에서 나가는 준동형의 텐서곱 $P \otimes Q$와 $V \otimes W$에서 나가는 [[tensor-product-of-linear-maps|선형사상의 텐서곱]] $P \otimes Q$ 사이에
     $$
     \begin{aligned}
     &\theta_{V_1,W_1} \circ (P \otimes Q) \\
     &\quad = (P \otimes Q) \circ \theta_{V,W}
     \end{aligned}
     $$
     가 성립한다. 왼쪽의 $P \otimes Q$가 앞의 것, 오른쪽의 $P \otimes Q$가 뒤의 것이다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules, and let $M$, $M'$, $N$, $N'$ be $R$-modules. $R$-homomorphisms and isomorphisms are those of module homomorphisms, and bases and linear independence are those of modules. For an integer $n \ge 0$, $N^n$ is the direct sum of the sequence in which $N$ is repeated $n$ times ($N^0$ is a zero module). Tensor products and pure tensors are those of the tensor product of modules, and the tensor product of homomorphisms is that of the tensor product of module homomorphisms. Matrices are matrices over a commutative ring, matrix products and the transpose $A^T$ are those of matrix products over a ring, and the matrix $[\varphi]_{\mathcal{B}'\mathcal{B}}$ with respect to bases is that of a homomorphism between free modules.

**The order of the tensor basis.** Let $m$, $n$ be integers $\ge 0$, $\mathcal{B} = b_1, \dots, b_m$ a sequence of elements of $M$ and $\mathcal{C} = c_1, \dots, c_n$ a sequence of elements of $N$. We write $\mathcal{B} \otimes \mathcal{C}$ for the sequence of length $mn$ of elements of $M \otimes_R N$ whose $((i-1)n + j)$-th term is $b_i \otimes c_j$ for all $1 \le i \le m$, $1 \le j \le n$. That is, the order is $b_1 \otimes c_1, \dots, b_1 \otimes c_n$, $b_2 \otimes c_1, \dots$.

**The Kronecker product.** Let $m$, $n$, $p$, $q$ be natural numbers, $A \in M_{p \times m}(R)$ and $D \in M_{q \times n}(R)$. The element of $M_{pq \times mn}(R)$ whose $((i-1)q + j,\ (k-1)n + l)$ entry is
$$
a_{i,k}\, d_{j,l}
$$
for all $1 \le i \le p$, $1 \le j \le q$, $1 \le k \le m$, $1 \le l \le n$ is called the **Kronecker product** of $A$ and $D$ and written $A \otimes D$. That is, it is the matrix with the $q \times n$ matrix $a_{i,k}D$ in the place of each entry $a_{i,k}$ of $A$.

The following hold.

1. (A basis on one side) If $b_1, \dots, b_n$ is a basis of $M$ of length $n \ge 0$, the function $N^n \to M \otimes_R N$ sending $(y_1, \dots, y_n)$ to $\sum_{i=1}^{n} b_i \otimes y_i$ is an isomorphism. Hence every element of $M \otimes_R N$ can be written in exactly one way as $\sum_{i=1}^{n} b_i \otimes y_i$ with $y_1, \dots, y_n \in N$, and in particular this sum is $0$ exactly when all $y_i$ are $0$. If $M = R^n$ ($n \ge 1$) and $b_i = e_i$, the inverse sends $a \otimes y$ to $(a_1y, \dots, a_ny)$.
2. (Tensor basis) If $\mathcal{B} = b_1, \dots, b_m$ is a basis of $M$ and $\mathcal{C} = c_1, \dots, c_n$ is a basis of $N$, then $\mathcal{B} \otimes \mathcal{C}$ is a basis of $M \otimes_R N$. If $x = \sum_{i=1}^{m} r_i b_i$ and $y = \sum_{j=1}^{n} s_j c_j$, the coefficient of $b_i \otimes c_j$ in $x \otimes y$ is $r_i s_j$. In particular $R^m \otimes_R R^n \cong R^{mn}$.
3. (The matrix of a tensor product of homomorphisms) Let $m$, $n$, $p$, $q$ be natural numbers and let $\mathcal{B}$, $\mathcal{C}$, $\mathcal{B}'$, $\mathcal{C}'$ be bases of $M$, $N$, $M'$, $N'$ of lengths $m$, $n$, $p$, $q$ respectively.
   - (i) If $\varphi : M \to M'$ and $\psi : N \to N'$ are $R$-homomorphisms and $A = [\varphi]_{\mathcal{B}'\mathcal{B}}$, $D = [\psi]_{\mathcal{C}'\mathcal{C}}$, then the matrix of $\varphi \otimes \psi$ with respect to $\mathcal{B} \otimes \mathcal{C}$ and $\mathcal{B}' \otimes \mathcal{C}'$ is $A \otimes D$.
   - (ii) If $A$, $A_1$, $D$, $D_1$ are matrices over $R$ for which the products $AA_1$ and $DD_1$ are defined, then $(A \otimes D)(A_1 \otimes D_1) = (AA_1) \otimes (DD_1)$. Also $I_m \otimes I_n = I_{mn}$ and $(A \otimes D)^T = A^T \otimes D^T$.
4. (Tensor product with the dual module) $M^\vee = \operatorname{ModHom}_R(M, R)$ is the dual module of the module of homomorphisms. There is exactly one $R$-homomorphism
   $$
   M^\vee \otimes_R N \to \operatorname{ModHom}_R(M, N)
   $$
   sending $f \otimes y$ to the homomorphism $M \to N$ that sends $x$ to $f(x)\,y$. If $M$ has a basis of finite length, it is an isomorphism.
5. (Over an integral domain) Let $R$ be an integral domain and suppose $M$ and $N$ have bases of finite length. For $x \in M$ and $y \in N$, $x \otimes y = 0$ exactly when $x = 0$ or $y = 0$.
6. (Agreement with the tensor product of vector spaces over a field) Let $F$ be a field and $V$, $W$ finite-dimensional vector spaces over $F$. $V \otimes_F W$ is the tensor product of modules, with $V$, $W$ regarded as $F$-modules by (1) of modules, vector spaces and abelian groups, and $V \otimes W$ is the tensor product of vector spaces.
   - (i) There is exactly one $F$-homomorphism $\theta_{V,W} : V \otimes_F W \to V \otimes W$ sending the pure tensor $v \otimes w$ of $V \otimes_F W$ to the pure tensor $v \otimes w$ of $V \otimes W$ for all $v \in V$, $w \in W$, and it is an isomorphism. Hence $\dim_F(V \otimes_F W) = \dim_F V \cdot \dim_F W$.
   - (ii) If $V_1$, $W_1$ are also finite-dimensional vector spaces over $F$ and $P : V \to V_1$, $Q : W \to W_1$ are linear maps, then between the tensor product $P \otimes Q$ of homomorphisms on $V \otimes_F W$ and the tensor product $P \otimes Q$ of linear maps on $V \otimes W$ we have
     $$
     \begin{aligned}
     &\theta_{V_1,W_1} \circ (P \otimes Q) \\
     &\quad = (P \otimes Q) \circ \theta_{V,W}.
     \end{aligned}
     $$
     The $P \otimes Q$ on the left is the former and the one on the right is the latter.
:::

## 직관

일반적인 가군의 텐서곱에서는 원소를 순수 텐서의 합으로 쓰는 방법이 여럿이어서, 두 합이 같은지 알기가 어렵습니다. 기저가 있으면 이 어려움이 사라집니다. $M$의 원소를 기저로 쓰고 계수를 오른쪽 자리로 옮기면 $\sum b_i \otimes y_i$의 꼴이 되고, 이 꼴은 하나뿐입니다. 그래서 $M \otimes_R N$은 $N$을 기저의 길이만큼 늘어놓은 것입니다.

두 쪽에 모두 기저가 있으면 $b_i \otimes c_j$의 계수를 직사각형으로 적을 수 있습니다. 길이 $m$과 $n$이 직합에서는 더해지고 텐서곱에서는 곱해집니다. 순수 텐서 $x \otimes y$의 계수는 $x$의 좌표와 $y$의 좌표를 곱한 표입니다.

준동형의 행렬을 적으려면 직사각형으로 놓인 $b_i \otimes c_j$를 한 줄로 세워야 합니다. $i$를 먼저 고정하고 $j$를 끝까지 돌리는 순서로 세우면 행렬은 $A$의 성분마다 $D$를 한 벌씩 놓은 모양이 됩니다. 순서를 바꾸면 같은 준동형이라도 행렬의 모양이 달라지므로 순서를 미리 정해 둡니다. 행은 도착하는 쪽의 기저를, 열은 출발하는 쪽의 기저를 셉니다.

체 위에서는 벡터공간의 텐서곱을 쌍선형 범함수로 이미 만들었습니다. 만든 방법은 다르지만 두 가군 모두 쌍선형사상을 준동형으로 바꾸어 줍니다. 그 성질이 가군을 정하므로 둘은 같은 것으로 다룰 수 있고, (6)은 순수 텐서와 준동형의 텐서곱까지 서로 맞는다는 것을 말합니다.

## 증명

:::idea
(1)의 역함수를 좌표를 읽는 쌍선형사상에서 얻는다. 나머지는 (1)에서 계수를 비교하는 일이고, (6)은 보편 성질이 텐서곱을 하나로 정한다는 사실이다.
:::

:::hint
(1)에서 $x \in M$의 좌표를 $r_1, \dots, r_n$이라 할 때 $(x, y)$에 $(r_1y, \dots, r_ny)$를 대응시키는 함수는 쌍선형사상인가?
:::

:::hint
(3)의 (i)에서는 $\mathcal{B} \otimes \mathcal{C}$의 $(k-1)n + l$번째 항 $b_k \otimes c_l$의 상을 $b'_i \otimes c'_j$로 전개해 보라. 그 계수가 행렬의 몇째 열인가?
:::

:::hint
(6)에서는 벡터공간의 텐서곱이 어떤 보편 성질을 갖는지 먼저 확인하라. 그 성질은 모든 $F$-가군으로 가는 쌍선형사상에 대한 것인가?
:::

:::proof
*자리의 순서.* $m$, $n$이 $0$ 이상인 정수일 때 $\{1, \dots, mn\}$의 모든 번호는 $1 \le i \le m$, $1 \le j \le n$인 $(i, j)$로 $(i-1)n + j$로 정확히 한 가지로 쓰인다. 이것은 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (8)의 (iv)에서 $p = m$이고 모든 $d_k$가 $n$인 경우이다. 따라서 $\mathcal{B} \otimes \mathcal{C}$와 $A \otimes D$는 정확히 하나씩 정해진다.

**(1)** 함수를 $\lambda : N^n \to M \otimes_R N$이라 하자. $i$마다 $y$를 $b_i \otimes y$로 보내는 함수 $N \to M \otimes_R N$은 $R$-준동형이므로, [[direct-sum-of-modules|가군의 유한 직합]]의 (5)의 (i)에 의해 $\lambda$는 $R$-준동형이다. $x \in M$의 기저 $b_1, \dots, b_n$에 관한 좌표를 $r_1(x), \dots, r_n(x)$라 하자. 가군의 일차독립과 기저의 (3)에 의해 각 $r_i : M \to R$는 $R$-준동형이다. 따라서 $(x, y)$에서의 값이 $(r_1(x)y, \dots, r_n(x)y)$인 함수 $M \times N \to N^n$은 성분마다 쌍선형이고, 곧 쌍선형사상이다. [[tensor-product-of-modules|가군의 텐서곱]]의 (4)에 의해 $x \otimes y$를 이 값으로 보내는 $R$-준동형 $\kappa : M \otimes_R N \to N^n$이 있다.

$r_i(b_i) = 1$이고 $k \ne i$이면 $r_k(b_i) = 0$이므로 $\kappa(b_i \otimes y_i)$는 $i$번째 성분이 $y_i$이고 나머지 성분이 $0$인 원소이다. 더하면 $\kappa(\lambda(y_1, \dots, y_n)) = (y_1, \dots, y_n)$이다. 또
$$
\begin{aligned}
\lambda(\kappa(x \otimes y)) &= \sum_{i=1}^{n} b_i \otimes (r_i(x)y) \\
&= \Bigl(\sum_{i=1}^{n} r_i(x)b_i\Bigr) \otimes y \\
&= x \otimes y
\end{aligned}
$$
이므로 가군의 텐서곱의 (4)에 의해 $\lambda \circ \kappa$는 항등함수이다. 따라서 $\lambda$는 동형사상이고 $\kappa$가 역함수이다. 둘째 문장은 $\lambda$가 전단사라는 것이고, $M = R^n$, $b_i = e_i$이면 $r_i(a) = a_i$이다.

**(2)** (1)에 의해 $M \otimes_R N$의 원소는 $\sum_{i=1}^{m} b_i \otimes y_i$로 정확히 한 가지로 쓰이고, 각 $y_i$는 $r_{ij} \in R$로 $y_i = \sum_{j=1}^{n} r_{ij}c_j$로 정확히 한 가지로 쓰인다. 따라서 원소는 $r_{ij} \in R$로
$$
\sum_{i=1}^{m} \sum_{j=1}^{n} r_{ij}\,(b_i \otimes c_j)
$$
로 정확히 한 가지로 쓰인다. 자리의 순서에 의해 이것은 열 $\mathcal{B} \otimes \mathcal{C}$의 $R$-일차결합이고, 가군의 일차독립과 기저의 (2)에 의해 $\mathcal{B} \otimes \mathcal{C}$는 기저이다. $x \otimes y$의 계수는 [[bilinear-map-of-modules|가군의 쌍선형사상]]의 (1)의 전개에서 읽는다. $R^m$과 $R^n$에는 길이 $m$, $n$인 기저가 있으므로 $R^m \otimes_R R^n$에 길이 $mn$인 기저가 있고, [[free-module|자유 가군]]의 (1)에 의해 $R^{mn}$과 동형이다.

**(3)** (i) 자유 가군 사이의 준동형의 행렬의 (2)에 의해 $\varphi(b_k) = \sum_{i=1}^{p} a_{i,k}b'_i$이고 $\psi(c_l) = \sum_{j=1}^{q} d_{j,l}c'_j$이다. 따라서
$$
\begin{aligned}
&(\varphi \otimes \psi)(b_k \otimes c_l) \\
&\quad = \varphi(b_k) \otimes \psi(c_l) \\
&\quad = \sum_{i=1}^{p} \sum_{j=1}^{q} a_{i,k}d_{j,l}\,(b'_i \otimes c'_j)
\end{aligned}
$$
이다. $b_k \otimes c_l$은 $\mathcal{B} \otimes \mathcal{C}$의 $(k-1)n + l$번째 항이고 $b'_i \otimes c'_j$는 $\mathcal{B}' \otimes \mathcal{C}'$의 $(i-1)q + j$번째 항이므로, 구하는 행렬의 $((i-1)q + j, (k-1)n + l)$ 성분은 $a_{i,k}d_{j,l}$이다. 이것은 $A \otimes D$의 성분이다.

(ii) $A \in M_{p \times m}(R)$, $A_1 \in M_{m \times s}(R)$, $D \in M_{q \times n}(R)$, $D_1 \in M_{n \times t}(R)$라 하자. 행렬이 정하는 준동형 $T_A$, $T_{A_1}$, $T_D$, $T_{D_1}$의 표준기저에 관한 행렬은 각각 $A$, $A_1$, $D$, $D_1$이다(자유 가군 사이의 준동형의 행렬의 (4)의 (ii)). [[tensor-product-of-module-homomorphisms|준동형의 텐서곱]]의 (2)와 자유 가군 사이의 준동형의 행렬의 (1)의 (iii)에 의해
$$
\begin{aligned}
&(T_A \otimes T_D) \circ (T_{A_1} \otimes T_{D_1}) \\
&\quad = (T_A \circ T_{A_1}) \otimes (T_D \circ T_{D_1}) \\
&\quad = T_{AA_1} \otimes T_{DD_1}
\end{aligned}
$$
이다. 양쪽의 텐서 기저에 관한 행렬을 (i)과 자유 가군 사이의 준동형의 행렬의 (4)의 (i)로 읽으면 첫 식을 얻는다. $I_m \otimes I_n$은 $i_{R^m} \otimes i_{R^n} = i_{R^m \otimes_R R^n}$의 행렬이므로 $I_{mn}$이다. $(A \otimes D)^T$의 $((k-1)n + l,\ (i-1)q + j)$ 성분은 $a_{i,k}d_{j,l} = (A^T)_{k,i}(D^T)_{l,j}$이고, 이것은 $A^T \otimes D^T$의 같은 자리의 성분이다.

**(4)** [[module-of-homomorphisms|준동형의 가군]]의 (7)의 (iv)에 의해 $x$를 $f(x)\,y$로 보내는 함수는 $R$-준동형 $\kappa(f, y) : M \to N$이고, 두 등식에 의해 $(f, y)$에서의 값이 $\kappa(f, y)$인 함수는 쌍선형사상이다. 가군의 텐서곱의 (4)에 의해 진술의 $R$-준동형이 정확히 하나 있다. 이것을 $\mu$라 하자. $b_1, \dots, b_n$이 $M$의 기저라 하자. 같은 항목의 (7)의 (i)에 의해 쌍대기저 $b_1^\vee, \dots, b_n^\vee$는 $M^\vee$의 기저이므로, (1)에 의해 $M^\vee \otimes_R N$의 원소는 $t = \sum_{i=1}^{n} b_i^\vee \otimes y_i$로 정확히 한 가지로 쓰인다. 모든 $k$에서 $\mu(t)(b_k) = \sum_{i=1}^{n} b_i^\vee(b_k)\,y_i = y_k$이다. 자유 가군의 (2)에 의해 $R$-준동형 $\alpha : M \to N$은 $\alpha(b_1), \dots, \alpha(b_n)$으로 정해지고 이 값은 $N$의 아무 열이나 될 수 있으므로, $\mu$는 전단사이다.

**(5)** $x = 0$이거나 $y = 0$이면 $x \otimes y = 0$이다. 거꾸로 $x \ne 0$이고 $y \ne 0$이라 하자. 기저로 쓴 $x = \sum_i r_i b_i$, $y = \sum_j s_j c_j$에서 $r_i \ne 0$인 $i$와 $s_j \ne 0$인 $j$가 있다. $R$가 정역이므로 $r_i s_j \ne 0$이고, (2)에 의해 이것은 $x \otimes y$의 $b_i \otimes c_j$의 계수이므로 $x \otimes y \ne 0$이다.

**(6)** (i) $F$-가군은 $F$ 위의 벡터공간이고, 그 사이의 $F$-준동형은 선형사상이다(가군 준동형의 (6)). 쌍선형사상의 두 뜻도 같다(가군의 쌍선형사상의 (7)). $(v, w)$에서의 값이 $V \otimes W$의 $v \otimes w$인 함수 $\sigma : V \times W \to V \otimes W$는 벡터공간의 텐서곱의 (1)에 의해 쌍선형사상이다. [[universal-property-of-tensor-product|벡터공간의 텐서곱의 보편 성질]]의 (1)에 의해, $F$ 위의 모든 벡터공간 $U$와 모든 [[bilinear-map-over-a-field|쌍선형사상]] $\beta : V \times W \to U$에 대하여 $T \circ \sigma = \beta$인 선형사상 $T : V \otimes W \to U$가 정확히 하나 있다. 그 항목에서 $U$는 유한차원이 아니어도 된다. 따라서 $(V \otimes W, \sigma)$는 가군의 텐서곱의 (5)의 가정을 만족하고, 그 결론이 첫 문장이다. $V$와 $W$에는 [[dimension-over-a-field|차원]]만큼의 길이를 갖는 기저가 있으므로 (2)에 의해 $V \otimes_F W$에 길이 $\dim_F V \cdot \dim_F W$인 기저가 있다.

(ii) 두 합성은 $V \otimes_F W$에서 나가는 $F$-준동형이다. 순수 텐서 $v \otimes w$에서의 값은 둘 다 $V_1 \otimes W_1$의 $Pv \otimes Qw$이다. 왼쪽은 준동형의 텐서곱의 (1)과 (i)에서, 오른쪽은 (i)과 선형사상의 텐서곱의 (1)의 (i)에서 나온다. 가군의 텐서곱의 (4)에 의해 두 합성은 같다.
:::

## 예시와 반례

:::example[크로네커 곱의 계산]
$A = \begin{pmatrix} 1 & 2 \\ 0 & 3 \end{pmatrix}$, $D = \begin{pmatrix} 1 & 1 \\ 4 & 0 \end{pmatrix}$이면
$$
A \otimes D = \begin{pmatrix} 1 & 1 & 2 & 2 \\ 4 & 0 & 8 & 0 \\ 0 & 0 & 3 & 3 \\ 0 & 0 & 12 & 0 \end{pmatrix}
$$
입니다. 셋째 열은 $k = 2$, $l = 1$인 열, 곧 $e_2 \otimes e_1$의 상입니다. $(2e_1 + 3e_2) \otimes (e_1 + 4e_2)$를 전개한 계수 $2, 8, 3, 12$가 $e_1 \otimes e_1$, $e_1 \otimes e_2$, $e_2 \otimes e_1$, $e_2 \otimes e_2$의 순서로 놓여 있습니다. $D \otimes A$는 첫 행이 $1, 2, 1, 2$이므로 $A \otimes D$와 다른 행렬입니다.
:::

:::example[몫가군을 늘어놓기]
$I$가 $R$의 아이디얼이면 (1)에 의해 $R^n \otimes_R R/I \cong (R/I)^n$입니다. 한편 [[tensor-product-with-a-quotient-ring|R/I 와의 텐서곱]]의 (2)는 $R/I \otimes_R R^n \cong R^n/IR^n$이라고 합니다. $IR^n$은 모든 성분이 $I$에 속하는 원소 전체이므로 두 답은 맞습니다.
:::

:::counterexample[정역이 아니면 (5)가 깨진다]
$R = \mathbb{Z}_6$이고 $M = N = R$라 합시다. 둘 다 $[1]$을 기저로 갖습니다. $[2] \ne [0]$이고 $[3] \ne [0]$이지만 $[2] \otimes [3] = [6]([1] \otimes [1]) = 0$입니다. $[1] \otimes [1]$의 계수가 $[2][3] = [0]$이기 때문입니다.
:::

:::counterexample[기저가 없으면 (4)가 깨진다]
$R = \mathbb{Z}$, $M = N = \mathbb{Z}_2$라 합시다. $\mathbb{Z}_2$에서 $\mathbb{Z}$로 가는 준동형은 영 준동형뿐이므로 $M^\vee \otimes_{\mathbb{Z}} N$은 영가군입니다. 그런데 $\operatorname{ModHom}_{\mathbb{Z}}(\mathbb{Z}_2, \mathbb{Z}_2)$에는 항등함수가 있으므로 영가군이 아닙니다. (4)의 준동형은 있지만 전사가 아닙니다.
:::

## 확인 질문

:::check[$M$과 $N$에 길이가 유한한 기저가 있을 때, (4)에서 $M^\vee \otimes_R N$의 순수 텐서는 어떤 행렬에 대응하는가?]
$f = \sum_k f_k b_k^\vee$, $y = \sum_j y_j c_j$이면 $f \otimes y$는 $b_k$를 $f_k y$로 보내는 준동형으로 갑니다. 그 행렬의 $(j, k)$ 성분은 $y_j f_k$입니다. 곧 열 하나와 행 하나를 곱한 행렬입니다. 모든 행렬은 성분 하나만 남긴 행렬들의 합이므로 순수 텐서의 합으로 쓰이지만, 모든 행렬이 순수 텐서에서 오지는 않습니다.
:::

:::check[$A$가 $1 \times 1$ 행렬 $(a)$이면 $A \otimes D$와 $D \otimes A$는 무엇인가?]
둘 다 $aD$입니다. $p = m = 1$이면 $A \otimes D$의 $(j, l)$ 성분은 $a\,d_{j,l}$이고, $D \otimes A$에서는 $q = n = 1$의 자리에 $A$가 놓이므로 $(i, k)$ 성분이 $d_{i,k}\,a$입니다.
:::
