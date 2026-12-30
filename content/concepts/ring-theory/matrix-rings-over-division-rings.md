---
title: 나눗셈환 위의 행렬환
title_en: Matrix Rings over Division Rings
aliases: [나눗셈환 위의 행렬환의 단순가군, 행렬환의 열의 가군, 행렬환의 극소 왼쪽 아이디얼, matrix ring over a division ring, column module, simple module over a matrix ring]
kind: theorem
field: ring-theory
msc: ["16S50", "16D60", "16K20"]
level: undergrad
summary: 나눗셈환 D 위의 n 차 행렬환은 양쪽 아이디얼이 둘뿐인 반단순환이고, 단순가군은 열벡터의 가군 하나뿐이다. 그 자기준동형환은 D 의 반대환이며, 이것으로 행렬환에서 n 과 D 를 되찾는다. 곧 두 행렬환이 동형이면 크기가 같고 나눗셈환이 동형이다.
requires: [ring, division-ring, matrix-ring-over-a-ring, center-and-opposite-ring, left-module, homomorphism-of-left-modules, direct-sum-of-left-modules, endomorphism-ring-of-a-left-module, composition-series-of-a-left-module, simple-left-module, semisimple-module, semisimple-ring, quaternion, modules-over-a-division-ring]
proof: full
sources:
  - ref: bresar-wedderburn-artin
    loc: "Examples 2.1 (b), p.2; Remark 2.2, Examples 2.5 (b), p.3; Example 2.11, p.4"
    checked: original
    note: "출처는 나눗셈환 위의 행렬환의 양쪽 아이디얼이 둘뿐이라는 것을 행렬단위의 곱으로 증명하고, 한 열 말고는 0 인 행렬 전체가 극소 왼쪽 아이디얼이라는 것을 쉬운 연습문제라고 적는다. (1)과 (3)에 해당한다. Remark 2.2 는 n ≥ 2 이면 이 환에 0 도 전체도 아닌 왼쪽 아이디얼이 있다는 것을, Examples 2.5 (b)는 이 환이 왼쪽 아르틴 환이라는 것을 적는다. 이 항목은 길이가 n 이라는 것까지 보인다."
  - ref: stacks-project-brauer
    loc: "Tag 074E (4), brauer.tex:280–318; Tag 074D, brauer.tex:259–278; Tag 074K, lemma-similar 의 증명, brauer.tex:390–414"
    checked: original
    note: "체 위의 유한차원 나눗셈대수 K 위의 행렬대수에서 K^n 이 단순가군이고 그 자기준동형환이 K 라는 것이다. 출처의 가군은 오른쪽 가군이라 반대환이 나오지 않는다. (2)는 왼쪽 가군에서 D^op 이다. Tag 074D 는 행렬환의 양쪽 아이디얼과 중심에 관한 것이고 (3)에 해당한다. Tag 074K 의 증명은 두 행렬대수가 동형이면 단순가군의 자기준동형환을 견주어 나눗셈대수가 동형임을 보이며, (6)에서 나눗셈환을 되찾는 방법과 같다."
  - ref: etingof-introduction-to-representation-theory
    loc: "2.1절의 Example, p.23; Theorem 2.6 과 그 아래의 Exercise, p.24–25"
    checked: original
    note: "출처는 체 위의 행렬대수의 직합의 기약 표현이 열벡터의 공간뿐이라는 것을 쌍대 표현을 써서 증명한다. (1)은 나눗셈환 위에서 행렬환을 열로 나누어 증명한다. 2.1절의 Example 은 행렬대수를 기저의 상으로 읽어 열의 표현 n 개의 직합으로 나누는 것이고, Exercise 의 (b)는 행렬단위로 쌍대 표현 없이 증명하는 길이다. 앞의 것이 (1)의 (ii)에서 D 가 체인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$D$가 [[division-ring|나눗셈환]]이고 $n$이 자연수이며 $R = M_{n \times n}(D)$라 하자. 행렬환과 $E_{i,j}$, $I_n$은 [[matrix-ring-over-a-ring|환 위의 행렬환]]의 것이고, 반대환과 중심, $k$-대수에 관한 약속은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이다. [[left-module|왼쪽 가군]], [[homomorphism-of-left-modules|왼쪽 가군의 준동형]], [[endomorphism-ring-of-a-left-module|왼쪽 가군의 자기준동형환]] $\operatorname{End}_R$을 쓴다. 단순가군과 $\operatorname{len}_R$은 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 것, 극소 왼쪽 아이디얼은 [[semisimple-ring|반단순환]]의 것이다.

**열의 가군.** $Q$가 단위원을 갖는 [[ring|환]]이라 하자. 성분 $x_1, \dots, x_n$이 $Q$에 속하는 열 $x$ 전체의 덧셈군 $Q^n$은 $A \in M_{n \times n}(Q)$에 대하여
$$
(Ax)_i = \sum_{j=1}^{n} a_{i,j}x_j
$$
인 스칼라배로 왼쪽 $M_{n \times n}(Q)$-가군이다. 이것을 $M_{n \times n}(Q)$의 **열의 가군**(column module)이라 한다. $j$번째 성분이 $1$이고 나머지가 $0$인 열을 $e_j$로 쓰고, $d \in Q$에 대하여 $i$번째 성분이 $x_id$인 열을 $xd$로 쓴다.

다음이 성립한다. $D^n$은 $R$의 열의 가군이다.

1. (단순가군과 반단순환)
   - (i) $D^n$은 단순 왼쪽 $R$-가군이다.
   - (ii) $R$은 왼쪽 아이디얼 $RE_{1,1}, \dots, RE_{n,n}$의 내부 직합이다. $RE_{j,j}$는 $j$번째 열 말고는 모든 성분이 $0$인 행렬 전체이고, $j$번째 열을 읽는 함수는 왼쪽 $R$-가군의 동형사상 $RE_{j,j} \to D^n$이다. 따라서 $RE_{j,j}$는 극소 왼쪽 아이디얼이고 왼쪽 $R$-가군으로 $R \cong (D^n)^n$이다.
   - (iii) $R$은 반단순환이고 $\operatorname{len}_R R = n$이다. 모든 단순 왼쪽 $R$-가군은 $D^n$과 동형이고, 유한생성 왼쪽 $R$-가군 $M$은 $m = \operatorname{len}_R M$에 대하여 $(D^n)^m$과 동형이다.
2. (자기준동형환) $d \in D$를 $x$에서의 값이 $xd$인 함수 $D^n \to D^n$으로 보내는 함수는 환 동형사상 $D^{\mathrm{op}} \to \operatorname{End}_R(D^n)$이다. 왼쪽 $\operatorname{End}_R(D^n)$-가군 $D^n$은 유한생성이고 [[modules-over-a-division-ring|나눗셈환 위의 가군]]의 뜻에서 $n$차원이며 $e_1, \dots, e_n$이 기저이다.
3. (양쪽 아이디얼과 중심) $R$의 양쪽 아이디얼은 $\{O\}$과 $R$뿐이다. $Z(R) = \{zI_n : z \in Z(D)\}$이고 이것은 $Z(D)$와 동형인 체이다.
4. (반대환) $R^{\mathrm{op}} \cong M_{n \times n}(D^{\mathrm{op}})$이다.
5. (체 위의 대수) $k$가 체이고 $D$가 $k$ 위의 유한차원 나눗셈대수이면 $\dim_k D^n = n \dim_k D$이고 $\dim_k R = n^2 \dim_k D$이다. (2)와 (4)의 동형사상은 $k$-대수의 동형사상이다.
6. (크기와 나눗셈환을 되찾기) $D'$이 나눗셈환이고 $m$이 자연수이며 $M_{n \times n}(D) \cong M_{m \times m}(D')$이면 $n = m$이고 $D \cong D'$이다. $k$가 체이고 $D$, $D'$이 $k$-대수이며 주어진 동형이 $k$-대수의 동형이면 $D$와 $D'$은 $k$-대수로 동형이다.
:::

:::english
Let $D$ be a division ring, $n$ a natural number and $R = M_{n \times n}(D)$. Matrix rings, $E_{i,j}$ and $I_n$ are those of the entry on matrix rings over a ring, and opposite rings, centers and the conventions on $k$-algebras are those of the entry on the center and the opposite ring. We use left modules, homomorphisms of left modules, and endomorphism rings $\operatorname{End}_R$ of left modules. Simple modules and $\operatorname{len}_R$ are those of the entry on composition series of a left module, and minimal left ideals are those of the entry on semisimple rings.

**The column module.** Let $Q$ be a ring with identity. The additive group $Q^n$ of all columns $x$ with components $x_1, \dots, x_n$ in $Q$ is a left $M_{n \times n}(Q)$-module by the scalar multiplication
$$
(Ax)_i = \sum_{j=1}^{n} a_{i,j}x_j
$$
for $A \in M_{n \times n}(Q)$. It is called the **column module** of $M_{n \times n}(Q)$. We write $e_j$ for the column with $j$th component $1$ and all other components $0$, and for $d \in Q$ we write $xd$ for the column with $i$th component $x_id$.

The following hold. $D^n$ is the column module of $R$.

1. (Simple modules and semisimplicity)
   - (i) $D^n$ is a simple left $R$-module.
   - (ii) $R$ is the internal direct sum of the left ideals $RE_{1,1}, \dots, RE_{n,n}$. $RE_{j,j}$ is the set of all matrices whose entries outside the $j$th column are $0$, and reading the $j$th column is an isomorphism $RE_{j,j} \to D^n$ of left $R$-modules. Hence $RE_{j,j}$ is a minimal left ideal and $R \cong (D^n)^n$ as left $R$-modules.
   - (iii) $R$ is a semisimple ring and $\operatorname{len}_R R = n$. Every simple left $R$-module is isomorphic to $D^n$, and a finitely generated left $R$-module $M$ is isomorphic to $(D^n)^m$ with $m = \operatorname{len}_R M$.
2. (The endomorphism ring) Sending $d \in D$ to the function $D^n \to D^n$ whose value at $x$ is $xd$ is a ring isomorphism $D^{\mathrm{op}} \to \operatorname{End}_R(D^n)$. The left $\operatorname{End}_R(D^n)$-module $D^n$ is finitely generated and $n$-dimensional in the sense of the entry on modules over a division ring, with basis $e_1, \dots, e_n$.
3. (Two-sided ideals and the center) The only two-sided ideals of $R$ are $\{O\}$ and $R$. $Z(R) = \{zI_n : z \in Z(D)\}$, and this is a field isomorphic to $Z(D)$.
4. (The opposite ring) $R^{\mathrm{op}} \cong M_{n \times n}(D^{\mathrm{op}})$.
5. (Algebras over a field) If $k$ is a field and $D$ a finite-dimensional division algebra over $k$, then $\dim_k D^n = n \dim_k D$ and $\dim_k R = n^2 \dim_k D$. The isomorphisms in (2) and (4) are isomorphisms of $k$-algebras.
6. (Recovering the size and the division ring) If $D'$ is a division ring, $m$ a natural number and $M_{n \times n}(D) \cong M_{m \times m}(D')$, then $n = m$ and $D \cong D'$. If $k$ is a field, $D$ and $D'$ are $k$-algebras and the given isomorphism is one of $k$-algebras, then $D$ and $D'$ are isomorphic as $k$-algebras.
:::

## 직관

행렬을 왼쪽에서 곱하면 열마다 따로 작용합니다. $AB$의 $j$번째 열은 $A$에 $B$의 $j$번째 열을 곱한 것입니다. 그래서 행렬환을 왼쪽 가군으로 보면 열의 가군 $D^n$이 $n$개 나란히 놓인 것입니다. $0$이 아닌 열은 행렬을 곱해 아무 열로나 보낼 수 있으므로 $D^n$은 단순가군이고, 다른 단순가군은 없습니다.

(2)에서 반대환이 나오는 까닭은 곱의 순서입니다. $R$의 원소는 열의 왼쪽에 작용하므로 이것과 교환하는 일은 성분의 오른쪽에 $D$의 원소를 곱하는 것입니다. 먼저 $b$를, 다음에 $a$를 곱하면 $xba$이므로 합성의 순서와 곱의 순서가 뒤집힙니다. $D$가 체이면 이 구별은 없어집니다.

(6)은 행렬환이 자신을 만든 재료를 잊지 않는다는 말입니다. 크기 $n$은 가군 $R$의 길이로, 나눗셈환 $D$는 하나뿐인 단순가군의 자기준동형환으로 되찾습니다. 성분의 환이 나눗셈환이 아니면 이런 일이 일어나지 않을 수 있습니다. $M_{2 \times 2}(M_{2 \times 2}(k)) \cong M_{4 \times 4}(k)$이기 때문입니다.

## 증명

:::idea
$x_j \ne 0$이면 $x_j^{-1}$이 있으므로 $j$번째 열만 $0$이 아닌 행렬 하나로 $x$를 아무 열로나 보낸다. 자기준동형 $\varphi$는 $\varphi(e_1)$로 정해지고, $e_1 = E_{1,1}e_1$에서 $\varphi(e_1)$은 첫째 성분만 $0$이 아닐 수 있다.
:::

:::hint
(6)에서 환 동형사상 $\psi : R \to R'$으로 왼쪽 $R'$-가군을 왼쪽 $R$-가군으로 본다. 단순가군은 단순가군으로 간다.
:::

:::proof
$Q^n$이 왼쪽 가군이라는 것은 $(A(Bx))_i = \sum_j a_{i,j}\sum_l b_{j,l}x_l = \sum_l (AB)_{i,l}x_l$과 분배법칙, $I_nx = x$에서 나온다. $(Ax)d = A(xd)$이다.

**1의 증명.** (i) $x \in D^n$이고 $x_j \ne 0$이라 하자. $y \in D^n$에 대하여 $A = \sum_{i=1}^{n} y_ix_j^{-1}E_{i,j}$라 하면 $(Ax)_i = y_ix_j^{-1}x_j = y_i$이다. 따라서 $Rx = D^n$이고, [[simple-left-module|단순가군]]의 (1)에 의해 $D^n$은 단순가군이다.

(ii) $E_{1,1}, \dots, E_{n,n}$은 합이 $I_n$이고 서로 곱하면 $O$인 멱등원이므로 [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (4)의 (ii)에 의해 $R$은 $RE_{1,1}, \dots, RE_{n,n}$의 내부 직합이다. $AE_{j,j} = \sum_i a_{i,j}E_{i,j}$이므로 $RE_{j,j}$는 진술과 같고, $AB$의 $j$번째 열은 $A$와 $B$의 $j$번째 열의 곱이므로 열을 읽는 함수는 $R$-준동형이며 전단사이다.

(iii) (ii)에 의해 $R$은 극소 왼쪽 아이디얼 $n$개의 내부 직합이므로 반단순환이고 [[semisimple-module|반단순가군]]의 (2)에 의해 길이가 $n$이다. 반단순환의 (2)의 (i)에 의해 모든 단순가군은 $D^n$과 동형이고, 나머지는 그 항목의 (2)의 (iii)이다.

**2의 증명.** $x$를 $xd$로 보내는 함수를 $\varphi_d$라 하자. $A(xd) = (Ax)d$이므로 $\varphi_d \in \operatorname{End}_R(D^n)$이다. $\varphi_{d+d'} = \varphi_d + \varphi_{d'}$이고
$$
\varphi_a\varphi_b(x) = (xb)a = x(ba) = \varphi_{ba}(x)
$$
이다. $D^{\mathrm{op}}$에서 $a$와 $b$의 곱은 $ba$이므로 $d$를 $\varphi_d$로 보내는 함수는 환 준동형 $D^{\mathrm{op}} \to \operatorname{End}_R(D^n)$이다. $\varphi_d(e_1) = e_1d$이므로 단사이다. $\varphi \in \operatorname{End}_R(D^n)$이면 $\varphi(e_1) = \varphi(E_{1,1}e_1) = E_{1,1}\varphi(e_1)$이므로 $\varphi(e_1) = e_1d$인 $d \in D$가 있다. $x = Ae_1$인 $A \in R$이 있으므로 $\varphi(x) = A\varphi(e_1) = (Ae_1)d = xd$이다. 곧 $\varphi = \varphi_d$이다.

$x = \sum_i e_ix_i = \sum_i \varphi_{x_i}(e_i)$이고, $\sum_i \varphi_{d_i}(e_i) = 0$이면 $i$번째 성분에서 $d_i = 0$이다. 따라서 $e_1, \dots, e_n$은 $\operatorname{End}_R(D^n)$ 위의 기저이다.

**3의 증명.** 환 위의 행렬환의 (4)의 (ii)에 의해 $R$의 양쪽 아이디얼은 $D$의 양쪽 아이디얼 $I$에 대한 $M_{n \times n}(I)$이고, $D$의 양쪽 아이디얼은 [[division-ring|나눗셈환]]의 (6)에 의해 $\{0\}$과 $D$뿐이다. 중심은 환 위의 행렬환의 (3)이고, $Z(D)$는 나눗셈환의 (3)의 (ii)에 의해 체이다.

**4의 증명.** 환 위의 행렬환의 (5)이다.

**5의 증명.** $D^n$은 $k$ 위의 벡터공간으로 $D$를 $n$개 늘어놓은 직합이므로 왼쪽 가군의 유한 직합의 (6)에 의해 첫 등식이 성립한다. 둘째 등식은 환 위의 행렬환의 (8)이다. $c \in k$이면 $\varphi_{cd} = c\varphi_d$이므로 (2)의 동형사상은 $k$-선형이고, (4)의 것은 환 위의 행렬환의 (8)에 의해 $k$-대수의 동형사상이다.

**6의 증명.** $R' = M_{m \times m}(D')$이고 $\psi : R \to R'$이 환 동형사상이라 하자. $\psi$는 $1$을 $1$로 보낸다. $\psi$로 스칼라를 제한하여 왼쪽 $R'$-가군을 왼쪽 $R$-가군으로 보자. 조성열 항목의 (1)의 (iii)에 의해 길이와 단순가군은 두 쪽에서 같다. $\psi$ 자신은 왼쪽 $R$-가군의 동형사상 $R \to R'$이므로 (1)의 (iii)에 의해 $n = \operatorname{len}_R R = \operatorname{len}_{R'} R' = m$이다. $R'$의 열의 가군 $D'^m$은 단순 왼쪽 $R$-가군이므로 $D^n$과 동형이다. 왼쪽 가군의 준동형의 (7)에 의해 $\operatorname{End}_R(D'^m) = \operatorname{End}_{R'}(D'^m)$이므로 [[endomorphism-ring-of-a-left-module|왼쪽 가군의 자기준동형환]]의 (1)의 (iii)과 (2)에 의해
$$
\begin{aligned}
D^{\mathrm{op}} &\cong \operatorname{End}_R(D^n) \cong \operatorname{End}_R(D'^m) \\
&= \operatorname{End}_{R'}(D'^m) \cong D'^{\mathrm{op}}
\end{aligned}
$$
이다. 환의 중심과 중심화, 반대환의 (3)의 (iv)에 의해 $D \cong D'$이다. $\psi$가 $k$-대수의 동형사상이면 두 쪽의 $k$ 위의 스칼라배가 같으므로 위의 동형은 모두 $k$-대수의 동형이다.
:::

## 예시와 반례

:::example[$M_{2 \times 2}(\mathbf{H})$]
[[quaternion|사원수]]의 환 $\mathbf{H}$ 위의 $R = M_{2 \times 2}(\mathbf{H})$는 $\mathbb{R}$ 위에서 $4 \cdot 4 = 16$차원입니다. 단순가군은 $\mathbf{H}^2$ 하나이고 $\mathbb{R}$ 위에서 $8$차원입니다. 자기준동형은 성분의 오른쪽에 사원수를 곱하는 것뿐입니다. $\mathbb{R}$ 위에서 $16$차원인 $M_{4 \times 4}(\mathbb{R})$과는 (6)에 의해 동형이 아닙니다. 크기가 $2$와 $4$로 다르기 때문입니다. $M_{4 \times 4}(\mathbb{R})$의 단순가군은 $4$차원입니다.
:::

:::example[행렬환의 왼쪽 아이디얼]
$k$가 체이고 $R = M_{2 \times 2}(k)$라 하겠습니다. $R$의 길이는 $2$이므로 $\{O\}$과 $R$이 아닌 왼쪽 아이디얼은 길이가 $1$, 곧 극소 왼쪽 아이디얼이면서 극대 왼쪽 아이디얼입니다. 그런 것은 $u \in k^2$이 $0$이 아닐 때 $\{A \in R : Au = 0\}$ 꼴입니다. 멱등원 $e$로 $Re$라 적으면 $e \ne I_2$이므로 $e$는 가역원이 아니고, $eu = 0$인 $u \ne 0$을 잡으면 $Re \subseteq \{A : Au = 0\}$이며 둘의 길이가 모두 $1$이기 때문입니다. $u$를 스칼라배해도 같은 아이디얼이므로, 원소가 $q$개인 체에서는 이런 왼쪽 아이디얼이 $q + 1$개입니다.
:::

:::counterexample[성분의 환이 나눗셈환이 아니면 열의 가군이 단순가군이 아닐 수 있다]
$Q = \mathbb{Z}$이면 성분이 모두 짝수인 열 전체는 왼쪽 $M_{2 \times 2}(\mathbb{Z})$-가군 $\mathbb{Z}^2$의 부분가군이고 $\{0\}$도 전체도 아닙니다. (1)의 (i)의 증명에서 $x_j^{-1}$을 쓴 곳이 막힙니다.
:::

## 확인 질문

:::check[$n = 1$이면 이 정리는 무엇을 말하는가?]
$M_{1 \times 1}(D)$는 $D$와 동형입니다. 나눗셈환 $D$의 단순 왼쪽 가군은 $D$ 하나이고, 그 자기준동형은 오른쪽에 $D$의 원소를 곱하는 것이며, 양쪽 아이디얼은 $\{0\}$과 $D$뿐이라는 것입니다.
:::

:::check[$x$를 $dx$로 보내는 함수는 왜 자기준동형이 아닐 수 있는가?]
$A(dx)$와 $d(Ax)$의 $i$번째 성분은 $\sum_j a_{i,j}dx_j$와 $\sum_j da_{i,j}x_j$입니다. $d$가 $D$의 중심에 속하지 않으면 $a_{i,j}d \ne da_{i,j}$인 행렬이 있어 둘이 다릅니다. $xd$에서는 $d$가 오른쪽 끝에 있어 이런 일이 없습니다.
:::
