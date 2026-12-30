---
title: 환 위의 행렬환
title_en: Matrix Rings over a Ring
aliases: [비가환환 위의 행렬환, 행렬단위, 행렬환의 중심, 행렬환의 양쪽 아이디얼, 행렬환의 반대환, matrix ring, matrix units, center of a matrix ring, ideals of a matrix ring]
kind: definition
field: ring-theory
msc: ["16S50"]
level: undergrad
summary: 성분이 가환이 아닌 환에 속하는 정사각행렬의 환을 정의한다. 중심이 성분의 중심의 스칼라행렬이고 양쪽 아이디얼이 성분의 양쪽 아이디얼과 일대일로 대응하는 것, 전치가 반대환으로 가는 동형인 것, 행렬의 행렬이 큰 행렬인 것을 보인다. 행렬단위를 갖는 환은 언제나 행렬환이다.
requires: [ring, finite-sums-in-a-ring, center-and-opposite-ring, cartesian-product, matrix-over-a-ring, matrix-product-over-a-ring, rearranging-finite-sums-in-a-ring, finite-preimages-lemma, quotient-ring, first-isomorphism-theorem-for-rings, division-theorem, direct-product-of-rings, division-ring]
sources:
  - ref: bresar-wedderburn-artin
    loc: "Examples 2.1 (b), p.2; Example 2.4, p.3; Example 2.11, p.4; 2.6절의 행렬단위의 정의와 Lemma 2.17, p.5–6"
    checked: original
    note: "Examples 2.1 (b)의 식 E_ij A E_kl = a_jk E_il 이 (2)의 (ii)와 (4)의 바탕이다. Lemma 2.17 은 행렬단위 e_ij 를 갖는 환이 e_11 R e_11 위의 행렬환과 동형이라는 것이다. (7)은 행렬단위의 중심화 위의 행렬환으로도 적는다. Example 2.4 는 체 위의 행렬환의 차원이 n² 이라는 것이고 (8)에 해당한다. 반례 '왼쪽 아이디얼에는 (4)의 (ii)가 성립하지 않을 수 있다'의 왼쪽 아이디얼은 Example 2.11 의 것과 같은 대상이다."
  - ref: coquand-lombardi-neuwirth-central-simple-algebras
    loc: "Lemma 1.1, p.3; Basic examples, p.4"
    checked: original
    note: "Lemma 1.1 은 행렬단위를 갖는 환을 e_1 A e_1 위의 행렬환과 행렬단위의 중심화 위의 행렬환으로 두 가지로 적는다. (7)의 (i)과 (ii)가 이 두 가지이다. Basic examples 는 행렬의 행렬이 큰 행렬이라는 것을 증명 없이 적고, (6)의 (i)에서 증명했다."
  - ref: mathlib4-noncommutative-algebra
    loc: "Mathlib/LinearAlgebra/Matrix/Ideal.lean:274, 324, 346; Mathlib/Algebra/Central/Matrix.lean:20"
    checked: original
    note: "Ideal.lean 은 양쪽 아이디얼과 행렬환의 양쪽 아이디얼 사이의 순서를 보존하는 전단사를 주고, Central/Matrix.lean 은 행렬 대수의 중심을 다룬다. (4)의 (ii), (3)과 견주었다."
  - ref: stacks-project-brauer
    loc: "Tag 074D, lemma-matrix-algebras, brauer.tex:259–278"
    checked: original
    note: "출처는 가환이 아닐 수 있는 환 R 위의 행렬환에서 양쪽 아이디얼이 R 의 양쪽 아이디얼에서 나온다는 것과 중심이 R 의 중심과 같다는 것을 적는다. (4)의 (ii)와 (3)에 해당한다. 중심에 관한 것은 증명을 적지 않고 분명하다고만 한다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Theorem 2.6 의 증명, p.24"
    checked: original
    note: "출처는 체 위의 행렬대수가 전치로 자신의 반대 대수와 동형이라는 것을 (BC)^T = C^T B^T 로 보인다. (5)에서 성분의 환이 체인 경우이고, 확인 질문 '$R$이 가환환이면 (5)는 무엇을 말하는가?'와 같은 내용이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원 $1$을 갖는 [[ring|환]]이고 $n$이 자연수라 하자. $R$은 가환환이 아니어도 된다. 합의 기호 $\sum$은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다. 중심 $Z(R)$, 중심화 $C_R(S)$, 반대환 $R^{\mathrm{op}}$, 멱등원 $e$가 주는 환 $eRe$, $k$-대수에 관한 약속은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이다.

**행렬.** [[cartesian-product|곱집합]] $\{1, \dots, n\} \times \{1, \dots, n\}$에서 $R$로의 함수 전체의 집합을 $M_{n \times n}(R)$로 쓰고 그 원소를 $R$ 위의 $n \times n$ **행렬**이라 한다. $A \in M_{n \times n}(R)$의 $(i, j)$에서의 값, 곧 **$(i, j)$ 성분**을 $A_{i,j}$ 또는 소문자로 $a_{i,j}$로 쓴다. $A, B \in M_{n \times n}(R)$과 $r \in R$에 대하여 $A + B$, $AB$, $rA$를 모든 $i, j$에서
$$
\begin{aligned}
(A + B)_{i,j} &= a_{i,j} + b_{i,j}, \\
(AB)_{i,j} &= \sum_{l=1}^{n} a_{i,l}\, b_{l,j}, \\
(rA)_{i,j} &= r\,a_{i,j}
\end{aligned}
$$
인 행렬로 정한다. 곱의 각 항에서 $A$의 성분이 왼쪽에 온다. $O$는 모든 성분이 $0$인 행렬이고, $I_n$은 $(i, i)$ 성분이 $1$, 나머지 성분이 $0$인 행렬이다. $i, j \in \{1, \dots, n\}$에 대하여 $(i, j)$ 성분이 $1$이고 나머지 성분이 $0$인 행렬을 $E_{i,j}$로 쓴다. $\delta_{i,j}$는 $i = j$이면 $1$, $i \ne j$이면 $0$인 $R$의 원소이다.

**행렬단위.** $S$가 단위원을 갖는 환이라 하자. $1 \le i, j \le n$인 모든 $i, j$마다 정해진 $S$의 원소 $e_{i,j}$가
$$
e_{i,j}\,e_{k,l} = \delta_{j,k}\,e_{i,l}, \qquad \sum_{i=1}^{n} e_{i,i} = 1
$$
을 모든 $i, j, k, l$에서 만족할 때 이 $n^2$개의 원소의 모임을 $S$의 $n \times n$ **행렬단위**(matrix units)라 한다.

다음이 성립한다.

1. (환) $M_{n \times n}(R)$은 이 덧셈과 곱셈으로 단위원 $I_n$을 갖는 환이다. $R$이 가환환이면 $M_{n \times n}(R)$과 그 연산은 [[matrix-over-a-ring|환 위의 행렬]]과 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것과 같다. $n = 1$이면 $A$를 $a_{1,1}$로 보내는 함수 $M_{1 \times 1}(R) \to R$은 환 동형사상이다.
2. (행렬단위) $r, s \in R$이고 $i, j, k, l \in \{1, \dots, n\}$이라 하자.
   - (i) $(rE_{i,j})(sE_{k,l}) = \delta_{j,k}\,rs\,E_{i,l}$이다. $E_{i,j}$ 전체는 $M_{n \times n}(R)$의 $n \times n$ 행렬단위이다.
   - (ii) $A = \sum_{i=1}^{n}\sum_{j=1}^{n} a_{i,j}E_{i,j}$이고 $E_{k,i}AE_{j,l} = a_{i,j}E_{k,l}$이다.
   - (iii) $r$을 $rI_n$으로 보내는 함수 $R \to M_{n \times n}(R)$은 단사이고 $1$을 $1$로 보내는 환 준동형이다. $(rI_n)A = rA$이다. $n \ge 2$이면 $M_{n \times n}(R)$은 가환환이 아니다.
3. (중심) $M_{n \times n}(R)$에서 $E_{i,j}$ 전체의 집합의 중심화는 $\{rI_n : r \in R\}$이고, 중심은 $Z(M_{n \times n}(R)) = \{zI_n : z \in Z(R)\}$이다. 따라서 $z$를 $zI_n$으로 보내는 함수는 환 동형사상 $Z(R) \to Z(M_{n \times n}(R))$이다.
4. (성분마다 옮기기와 양쪽 아이디얼) $I \subseteq R$일 때 모든 성분이 $I$에 속하는 행렬 전체의 집합을 $M_{n \times n}(I)$로 쓴다.
   - (i) $R'$이 단위원을 갖는 환이고 $\varphi : R \to R'$이 $\varphi(1) = 1$인 환 준동형이면, $A$를 $(i, j)$ 성분이 $\varphi(a_{i,j})$인 행렬로 보내는 함수 $M_{n \times n}(R) \to M_{n \times n}(R')$은 $1$을 $1$로 보내는 환 준동형이고 그 핵은 $M_{n \times n}(\operatorname{Ker} \varphi)$이다. $\varphi$가 전사이면 이것도 전사이고, $\varphi$가 환 동형사상이면 이것도 환 동형사상이다.
   - (ii) $I$가 $R$의 양쪽 아이디얼이면 $M_{n \times n}(I)$는 $M_{n \times n}(R)$의 양쪽 아이디얼이다. 거꾸로 $M_{n \times n}(R)$의 모든 양쪽 아이디얼은 $R$의 양쪽 아이디얼 $I$에 대하여 $M_{n \times n}(I)$이고, 그 $I$는 하나뿐이다. $I$, $J$가 $R$의 양쪽 아이디얼일 때 $I \subseteq J$인 것은 정확히 $M_{n \times n}(I) \subseteq M_{n \times n}(J)$일 때이다.
   - (iii) $I$가 $R$의 진아이디얼이면 $M_{n \times n}(R)/M_{n \times n}(I) \cong M_{n \times n}(R/I)$이다.
5. (전치) $A$를 $(i, j)$ 성분이 $a_{j,i}$인 행렬 $A^T$로 보내는 함수는 환 동형사상 $M_{n \times n}(R)^{\mathrm{op}} \to M_{n \times n}(R^{\mathrm{op}})$이다.
6. (행렬의 행렬과 직곱)
   - (i) $m$이 자연수이면 $M_{m \times m}(M_{n \times n}(R)) \cong M_{mn \times mn}(R)$이다. $(p, q)$ 성분이 행렬 $A^{(p,q)}$인 원소를, $1 \le p, q \le m$이고 $1 \le i, j \le n$일 때 $((p-1)n + i,\ (q-1)n + j)$ 성분이 $(A^{(p,q)})_{i,j}$인 행렬로 보내는 함수가 환 동형사상이다.
   - (ii) $h$가 자연수이고 $R_1, \dots, R_h$가 단위원을 갖는 환의 열이면 $M_{n \times n}\bigl(\prod_{t=1}^{h} R_t\bigr) \cong \prod_{t=1}^{h} M_{n \times n}(R_t)$이다.
7. (행렬단위로 행렬환 알아보기) $S$가 단위원을 갖는 환이고 $e_{i,j}$($1 \le i, j \le n$)가 $S$의 $n \times n$ 행렬단위라 하자. 이 원소들의 집합의 중심화를 $C$라 하자.
   - (i) $C$의 원소를 성분으로 하는 행렬 $(r_{i,j})$를 $\sum_{i=1}^{n}\sum_{j=1}^{n} r_{i,j}\,e_{i,j}$로 보내는 함수 $M_{n \times n}(C) \to S$는 환 동형사상이다. 그 역함수는 $s \in S$를 $(i, j)$ 성분이 $\sum_{l=1}^{n} e_{l,i}\,s\,e_{j,l}$인 행렬로 보낸다.
   - (ii) $e = e_{1,1}$은 $0$이 아닌 멱등원이고, $r$을 $re$로 보내는 함수 $C \to eSe$는 환 동형사상이다. 따라서 $S \cong M_{n \times n}(eSe)$이다.
8. (체 위의 대수) $k$가 체이고 $R$이 $k$-대수라 하자. $M_{n \times n}(R)$은 $c \in k$를 $cI_n$으로 보내는 함수를 구조 사상으로 하는 $k$-대수이고, 그 스칼라배는 위의 $cA$이다. $R$이 유한차원이면 $\dim_k M_{n \times n}(R) = n^2 \dim_k R$이다. (4)의 (i)에서 $\varphi$가, (7)에서 $S$가, (4)의 (iii), (5), (6)에서 나오는 환이 모두 $k$-대수(또는 $k$-대수 준동형)이면 거기의 사상은 모두 $k$-대수 준동형이다.
:::

:::english
Let $R$ be a ring with identity $1$ and $n$ a natural number. $R$ need not be commutative. The summation sign $\sum$ is that of the entry on finite sums in a ring. The center $Z(R)$, centralizers $C_R(S)$, the opposite ring $R^{\mathrm{op}}$, the ring $eRe$ of an idempotent $e$ and the conventions on $k$-algebras are those of the entry on centers and opposite rings.

**Matrices.** The set of all functions from the product $\{1, \dots, n\} \times \{1, \dots, n\}$ to $R$ is written $M_{n \times n}(R)$, and its elements are called $n \times n$ **matrices** over $R$. The value of $A \in M_{n \times n}(R)$ at $(i, j)$, its **$(i, j)$ entry**, is written $A_{i,j}$, or $a_{i,j}$ in lower case. For $A, B \in M_{n \times n}(R)$ and $r \in R$, the matrices $A + B$, $AB$, $rA$ are defined by $(A + B)_{i,j} = a_{i,j} + b_{i,j}$, $(AB)_{i,j} = \sum_{l=1}^{n} a_{i,l}\, b_{l,j}$, $(rA)_{i,j} = r\,a_{i,j}$ for all $i, j$. In each term of the product the entry of $A$ is on the left. $O$ is the matrix whose entries are all $0$, and $I_n$ is the matrix with $(i, i)$ entries $1$ and all other entries $0$. For $i, j \in \{1, \dots, n\}$, the matrix with $(i, j)$ entry $1$ and all other entries $0$ is written $E_{i,j}$. $\delta_{i,j}$ is the element of $R$ equal to $1$ if $i = j$ and to $0$ if $i \ne j$.

**Matrix units.** Let $S$ be a ring with identity. A family of $n^2$ elements $e_{i,j} \in S$, one for each pair $1 \le i, j \le n$, is a family of $n \times n$ **matrix units** of $S$ if $e_{i,j}e_{k,l} = \delta_{j,k}e_{i,l}$ and $\sum_{i=1}^{n} e_{i,i} = 1$ for all $i, j, k, l$.

The following hold.

1. (The ring) With this addition and multiplication $M_{n \times n}(R)$ is a ring with identity $I_n$. If $R$ is commutative, $M_{n \times n}(R)$ and its operations are those of the entries on matrices over a ring and on their products. For $n = 1$, sending $A$ to $a_{1,1}$ is a ring isomorphism $M_{1 \times 1}(R) \to R$.
2. (Matrix units) Let $r, s \in R$ and $i, j, k, l \in \{1, \dots, n\}$.
   - (i) $(rE_{i,j})(sE_{k,l}) = \delta_{j,k}\,rs\,E_{i,l}$. The $E_{i,j}$ are $n \times n$ matrix units of $M_{n \times n}(R)$.
   - (ii) $A = \sum_{i=1}^{n}\sum_{j=1}^{n} a_{i,j}E_{i,j}$ and $E_{k,i}AE_{j,l} = a_{i,j}E_{k,l}$.
   - (iii) The function $R \to M_{n \times n}(R)$ sending $r$ to $rI_n$ is an injective ring homomorphism sending $1$ to $1$. $(rI_n)A = rA$. If $n \ge 2$, $M_{n \times n}(R)$ is not commutative.
3. (The center) The centralizer in $M_{n \times n}(R)$ of the set of all $E_{i,j}$ is $\{rI_n : r \in R\}$, and the center is $Z(M_{n \times n}(R)) = \{zI_n : z \in Z(R)\}$. Hence sending $z$ to $zI_n$ is a ring isomorphism $Z(R) \to Z(M_{n \times n}(R))$.
4. (Entrywise maps and two-sided ideals) For $I \subseteq R$, write $M_{n \times n}(I)$ for the set of matrices all of whose entries are in $I$.
   - (i) If $R'$ is a ring with identity and $\varphi : R \to R'$ a ring homomorphism with $\varphi(1) = 1$, then the function $M_{n \times n}(R) \to M_{n \times n}(R')$ sending $A$ to the matrix with $(i, j)$ entry $\varphi(a_{i,j})$ is a ring homomorphism sending $1$ to $1$, with kernel $M_{n \times n}(\operatorname{Ker} \varphi)$. It is surjective if $\varphi$ is, and a ring isomorphism if $\varphi$ is.
   - (ii) If $I$ is a two-sided ideal of $R$, then $M_{n \times n}(I)$ is a two-sided ideal of $M_{n \times n}(R)$. Conversely every two-sided ideal of $M_{n \times n}(R)$ is $M_{n \times n}(I)$ for exactly one two-sided ideal $I$ of $R$. For two-sided ideals $I$, $J$ of $R$, $I \subseteq J$ exactly when $M_{n \times n}(I) \subseteq M_{n \times n}(J)$.
   - (iii) If $I$ is a proper ideal of $R$, then $M_{n \times n}(R)/M_{n \times n}(I) \cong M_{n \times n}(R/I)$.
5. (Transposition) The function sending $A$ to the matrix $A^T$ with $(i, j)$ entry $a_{j,i}$ is a ring isomorphism $M_{n \times n}(R)^{\mathrm{op}} \to M_{n \times n}(R^{\mathrm{op}})$.
6. (Matrices of matrices and direct products)
   - (i) If $m$ is a natural number, $M_{m \times m}(M_{n \times n}(R)) \cong M_{mn \times mn}(R)$. A ring isomorphism sends the element with $(p, q)$ entry the matrix $A^{(p,q)}$ to the matrix whose $((p-1)n + i,\ (q-1)n + j)$ entry is $(A^{(p,q)})_{i,j}$ for $1 \le p, q \le m$ and $1 \le i, j \le n$.
   - (ii) If $h$ is a natural number and $R_1, \dots, R_h$ are rings with identity, then $M_{n \times n}\bigl(\prod_{t=1}^{h} R_t\bigr) \cong \prod_{t=1}^{h} M_{n \times n}(R_t)$.
7. (Recognizing matrix rings by matrix units) Let $S$ be a ring with identity and $e_{i,j}$ ($1 \le i, j \le n$) $n \times n$ matrix units of $S$. Let $C$ be the centralizer of the set of these elements.
   - (i) The function $M_{n \times n}(C) \to S$ sending a matrix $(r_{i,j})$ with entries in $C$ to $\sum_{i=1}^{n}\sum_{j=1}^{n} r_{i,j}\,e_{i,j}$ is a ring isomorphism. Its inverse sends $s \in S$ to the matrix with $(i, j)$ entry $\sum_{l=1}^{n} e_{l,i}\,s\,e_{j,l}$.
   - (ii) $e = e_{1,1}$ is a nonzero idempotent, and the function $C \to eSe$ sending $r$ to $re$ is a ring isomorphism. Hence $S \cong M_{n \times n}(eSe)$.
8. (Algebras over a field) Let $k$ be a field and $R$ a $k$-algebra. $M_{n \times n}(R)$ is a $k$-algebra whose structure map sends $c \in k$ to $cI_n$, and its scalar multiplication is the $cA$ above. If $R$ is finite-dimensional, $\dim_k M_{n \times n}(R) = n^2 \dim_k R$. If $\varphi$ in (4)(i), $S$ in (7), and the rings occurring in (4)(iii), (5), (6) are all $k$-algebras (or $k$-algebra homomorphisms), then the maps there are all $k$-algebra homomorphisms.
:::

## 직관

행렬의 곱을 정하는 식 $\sum_l a_{i,l}b_{l,j}$에는 성분의 곱의 순서가 이미 적혀 있습니다. 왼쪽 행렬의 성분이 왼쪽에 옵니다. 이 순서만 지키면 성분이 가환이 아니어도 결합법칙과 분배법칙이 그대로 성립합니다. 가환이어야 했던 것은 $(AB)^T = B^TA^T$나 행렬식 같은 것이고, (5)는 전치에 관한 등식이 반대환을 쓰면 되살아난다는 것입니다.

$E_{k,i}AE_{j,l} = a_{i,j}E_{k,l}$은 "행렬에서 성분 하나를 뽑아 원하는 자리에 놓는" 식입니다. 양쪽에서 마음대로 곱할 수 있으면 성분을 하나씩 꺼낼 수 있으므로, 양쪽 아이디얼은 어떤 성분들이 허락되는지로 정해집니다. 왼쪽에서만 곱하면 행은 섞을 수 있어도 열은 섞을 수 없어서 왼쪽 아이디얼은 이렇게 정해지지 않습니다(아래 반례).

(7)은 행렬이라는 겉모습 없이 행렬환을 알아보는 방법입니다. $E_{i,j}$처럼 곱해지는 원소 $n^2$개가 환 안에 있기만 하면 그 환은 행렬환입니다. 성분이 될 환은 그 원소들과 모두 교환되는 원소들입니다.

## 증명

:::idea
성분을 비교하는 계산이다. 곱의 결합법칙은 이중 합의 순서 바꾸기이고, 나머지는 $E_{i,j}$의 곱의 규칙을 쓴다. (7)에서는 $s$의 $(i, j)$ 성분이 될 원소 $\sum_l e_{l,i}se_{j,l}$이 모든 행렬단위와 교환되는 것을 먼저 본다.
:::

:::hint
(4)의 (ii)에서 $J$가 양쪽 아이디얼이면 $I = \{a \in R : aE_{1,1} \in J\}$로 둔다.
:::

:::hint
(7)에서 $s_{i,j} = \sum_l e_{l,i}se_{j,l}$로 두고 $e_{p,q}s_{i,j}$와 $s_{i,j}e_{p,q}$를 각각 계산하면 둘 다 $e_{p,i}se_{j,q}$이다.
:::

:::proof
**1의 증명.** 덧셈은 성분마다의 것이므로 $M_{n \times n}(R)$은 $O$를 영원으로 하는 아벨군이다. $A, B, C \in M_{n \times n}(R)$이면 [[finite-sums-in-a-ring|환의 유한 합]]의 (9)와 [[rearranging-finite-sums-in-a-ring|유한 합의 재배열과 이중 합]]의 (4)에 의해
$$
\begin{aligned}
((AB)C)_{i,j} &= \sum_{q=1}^{n} \sum_{l=1}^{n} (a_{i,l}b_{l,q})c_{q,j} \\
&= \sum_{l=1}^{n} \sum_{q=1}^{n} a_{i,l}(b_{l,q}c_{q,j}) \\
&= (A(BC))_{i,j}
\end{aligned}
$$
이다. 환의 유한 합의 (6)의 (i)에 의해 분배법칙도 성분마다 성립한다. $(I_nA)_{i,j} = \sum_l \delta_{i,l}a_{l,j} = a_{i,j}$이고 $(AI_n)_{i,j} = \sum_l a_{i,l}\delta_{l,j} = a_{i,j}$이다(환의 유한 합의 (6)의 (v)). $R$에서 $1 \ne 0$이므로 $I_n \ne O$이다. 가환환이면 [[matrix-over-a-ring|환 위의 행렬]]과 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 정의가 같은 식이다. $n = 1$이면 $(AB)_{1,1} = a_{1,1}b_{1,1}$이므로 마지막 문장이 성립한다.

**2의 증명.** (i) $(rE_{i,j})(sE_{k,l})$의 $(p, q)$ 성분은 $\sum_{t} (rE_{i,j})_{p,t}(sE_{k,l})_{t,q}$이다. $p = i$, $q = l$이고 $t = j = k$일 때가 아니면 항이 $0$이고, $j = k$이면 $(i, l)$ 성분이 $rs$이다. $\sum_i E_{i,i} = I_n$이므로 $E_{i,j}$ 전체는 행렬단위이다.

(ii) 첫 등식은 양쪽의 성분이 같다. 둘째는 첫 등식과 (i), 분배법칙으로
$$
\begin{aligned}
&E_{k,i}AE_{j,l} \\
&\quad = \sum_{p=1}^{n}\sum_{q=1}^{n} E_{k,i}(a_{p,q}E_{p,q})E_{j,l} \\
&\quad = a_{i,j}E_{k,l}
\end{aligned}
$$
이다.

(iii) $(rI_n)A$의 $(i, j)$ 성분은 $\sum_l r\delta_{i,l}a_{l,j} = ra_{i,j}$이다. $A = sI_n$으로 두면 $(rI_n)(sI_n) = (rs)I_n$이고, 덧셈은 성분마다이므로 $r$을 $rI_n$으로 보내는 함수는 $1$을 $I_n$으로 보내는 환 준동형이다. $rI_n = O$이면 $r = 0$이므로 단사이다. $n \ge 2$이면 $E_{1,1}E_{1,2} = E_{1,2}$이고 $E_{1,2}E_{1,1} = O$이다.

**3의 증명.** $rI_n$은 (2)의 (iii)과 (i)에 의해 $(rI_n)E_{i,j} = rE_{i,j} = E_{i,j}(rI_n)$이므로 모든 $E_{i,j}$와 교환된다. 거꾸로 $A$가 모든 $E_{i,j}$와 교환된다고 하자. $E_{1,i}AE_{j,1} = a_{i,j}E_{1,1}$이고 왼쪽은 $AE_{1,i}E_{j,1} = \delta_{i,j}AE_{1,1}$이다. $i \ne j$이면 $a_{i,j} = 0$이고, $i = j$이면 $(1, 1)$ 성분을 견주어 $a_{i,i} = a_{1,1}$이다. 따라서 $A = a_{1,1}I_n$이다.

중심의 원소는 모든 $E_{i,j}$와 교환되므로 $rI_n$ 꼴이고, 모든 $s \in R$에서 $(rs)I_n = (rI_n)(sI_n) = (sI_n)(rI_n) = (sr)I_n$이므로 $r \in Z(R)$이다. 거꾸로 $z \in Z(R)$이면 $(zI_n)A$와 $A(zI_n)$의 $(i, j)$ 성분은 $za_{i,j}$와 $a_{i,j}z$로 같다. (2)의 (iii)에 의해 $z$를 $zI_n$으로 보내는 함수는 단사인 환 준동형이고 그 상이 중심이므로 마지막 문장이 성립한다.

**4의 증명.** (i) $\varphi$는 합과 곱을 보존하므로 $\varphi\bigl(\sum_l a_{i,l}b_{l,j}\bigr) = \sum_l \varphi(a_{i,l})\varphi(b_{l,j})$이고 $\varphi(\delta_{i,j}) = \delta_{i,j}$이다. 핵은 모든 성분이 $\operatorname{Ker} \varphi$에 속하는 행렬 전체이다. $\varphi$가 전사이면, 성분 $n^2$개의 원상을 [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (2)로 한꺼번에 잡는다. $\varphi$가 동형사상이면 핵이 $\{O\}$이고 전사이다.

(ii) $I$가 양쪽 아이디얼이면 $M_{n \times n}(I)$는 덧셈의 부분군이고, $A \in M_{n \times n}(I)$, $B \in M_{n \times n}(R)$이면 $\sum_l b_{i,l}a_{l,j}$와 $\sum_l a_{i,l}b_{l,j}$가 $I$에 속하므로 양쪽 아이디얼이다. 거꾸로 $J$가 $M_{n \times n}(R)$의 양쪽 아이디얼이라 하고 $I = \{a \in R : aE_{1,1} \in J\}$로 두자. $aE_{1,1} - bE_{1,1} = (a - b)E_{1,1}$, $(rI_n)(aE_{1,1}) = raE_{1,1}$, $(aE_{1,1})(rI_n) = arE_{1,1}$이므로 $I$는 $R$의 양쪽 아이디얼이다.

$A \in J$이면 (2)의 (ii)에 의해 $a_{i,j}E_{1,1} = E_{1,i}AE_{j,1} \in J$이므로 $A \in M_{n \times n}(I)$이다. $A \in M_{n \times n}(I)$이면 $a_{i,j}E_{i,j} = E_{i,1}(a_{i,j}E_{1,1})E_{1,j} \in J$이므로 그 합 $A$도 $J$에 속한다. 따라서 $J = M_{n \times n}(I)$이다. $M_{n \times n}(I) \subseteq M_{n \times n}(J')$이면 $a \in I$에 대하여 $aE_{1,1} \in M_{n \times n}(J')$이므로 $a \in J'$이다. 거꾸로는 분명하다. 이 동치에서 $I$가 하나뿐이라는 것도 나온다.

(iii) $I$가 진아이디얼이면 [[quotient-ring|몫환]]의 (4)의 (ii)에 의해 $R/I$는 단위원을 갖는 환이고 표준 준동형 $R \to R/I$는 $1$을 $1$로 보내는 전사 준동형이며 핵이 $I$이다. (i)과 [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]의 (3)을 쓴다.

**5의 증명.** 이 함수는 덧셈을 보존하는 전단사이고 $I_n$을 $I_n$으로 보낸다. $M_{n \times n}(R)^{\mathrm{op}}$에서 $A$와 $B$의 곱은 $BA$이고, $(BA)^T$의 $(i, j)$ 성분은 $\sum_l b_{j,l}a_{l,i}$이다. $M_{n \times n}(R^{\mathrm{op}})$에서 $A^T$와 $B^T$의 곱의 $(i, j)$ 성분은 $R^{\mathrm{op}}$의 곱 $\ast$로 $\sum_l a_{l,i} \ast b_{j,l} = \sum_l b_{j,l}a_{l,i}$이다. 둘은 같다.

**6의 증명.** (i) $1$부터 $mn$까지의 정수 $t$는 $1 \le q \le m$, $1 \le s \le n$인 $(q, s)$에 의해 $t = (q-1)n + s$로 한 가지로 쓰인다. $t - 1$을 $n$으로 나눈 몫이 $q - 1$, 나머지가 $s - 1$이다([[division-theorem|나눗셈 정리]]). 따라서 진술의 함수 $\theta$는 잘 정해진 전단사이고 덧셈과 단위원을 보존한다. $R$의 원소 $x_1, \dots, x_{mn}$에 대하여 환의 유한 합의 (4), (5)를 $m$에 대한 귀납법으로 쓰면
$$
\sum_{t=1}^{mn} x_t = \sum_{q=1}^{m} \sum_{s=1}^{n} x_{(q-1)n+s}
$$
이다. $U$, $V$의 $(p, q)$ 성분을 $A^{(p,q)}$, $B^{(p,q)}$라 하면 $\theta(U)\theta(V)$의 $((p-1)n + i, (p'-1)n + j)$ 성분은
$$
\begin{aligned}
&\sum_{q=1}^{m} \sum_{s=1}^{n} (A^{(p,q)})_{i,s}(B^{(q,p')})_{s,j} \\
&\quad = \Bigl(\sum_{q=1}^{m} A^{(p,q)}B^{(q,p')}\Bigr)_{i,j}
\end{aligned}
$$
이고 이것은 $\theta(UV)$의 그 성분이다.

(ii) $t$번째 성분을 취하는 함수 $\prod_{t=1}^{h} R_t \to R_t$는 $1$을 $1$로 보내는 환 준동형이다. (4)의 (i)로 얻는 $M_{n \times n}\bigl(\prod_t R_t\bigr) \to M_{n \times n}(R_t)$를 [[direct-product-of-rings|환의 직곱]]의 (8)의 (iv)로 모으면 환 준동형이다. 행렬의 모든 성분의 모든 $t$번째 성분을 정하는 것은 각 $t$에서 행렬을 하나씩 정하는 것과 같으므로 이 준동형은 전단사이다.

**7의 증명.** (i) $C$는 $1$을 품는 부분환이므로 $M_{n \times n}(C)$는 (1)의 환이다. 진술의 함수를 $\Phi$라 하자. $\Phi$는 덧셈을 보존하고 $\Phi(I_n) = \sum_i e_{i,i} = 1$이다. $C$의 원소는 $e_{i,j}$와 교환되므로
$$
\begin{aligned}
&\Bigl(\sum_{i,j} r_{i,j}e_{i,j}\Bigr)\Bigl(\sum_{p,l} r'_{p,l}e_{p,l}\Bigr) \\
&\quad = \sum_{i,j,p,l} r_{i,j}r'_{p,l}\,e_{i,j}e_{p,l} \\
&\quad = \sum_{i,l} \Bigl(\sum_{j} r_{i,j}r'_{j,l}\Bigr) e_{i,l}
\end{aligned}
$$
이고 $\Phi$는 곱을 보존한다. 여기서 첨자는 모두 $1$부터 $n$까지이다.

$s \in S$에 대하여 $s_{i,j} = \sum_{l} e_{l,i}\,s\,e_{j,l}$로 두자. $e_{p,q}s_{i,j} = e_{p,i}\,s\,e_{j,q}$이고 $s_{i,j}e_{p,q} = e_{p,i}\,s\,e_{j,q}$이므로 $s_{i,j} \in C$이다. $e_{j,l}e_{i,j} = \delta_{l,i}e_{j,j}$이므로
$$
\begin{aligned}
\sum_{i,j} s_{i,j}e_{i,j} &= \sum_{i,j} e_{i,i}\,s\,e_{j,j} \\
&= \Bigl(\sum_i e_{i,i}\Bigr) s \Bigl(\sum_j e_{j,j}\Bigr) \\
&= s
\end{aligned}
$$
이다. 또 $s = \sum_{p,q} r_{p,q}e_{p,q}$($r_{p,q} \in C$)이면 $s_{i,j} = \sum_l \sum_{p,q} r_{p,q}\,e_{l,i}e_{p,q}e_{j,l} = \sum_l r_{i,j}e_{l,l} = r_{i,j}$이다. 따라서 $s$를 $(s_{i,j})$로 보내는 함수가 $\Phi$의 역함수이다.

(ii) $ee = e_{1,1}e_{1,1} = e$이다. $e = 0$이면 모든 $i$에서 $e_{i,i} = e_{i,1}ee_{1,i} = 0$이고 $1 = 0$이 되어 모순이다. $r, r' \in C$이면 $r$은 $e$와 교환되므로 $re = e(re)e \in eSe$이고 $(re)(r'e) = rr'e$이며, $1$은 $eSe$의 단위원 $e$로 간다. $re = 0$이면 모든 $i$에서 $re_{i,i} = e_{i,1}(re)e_{1,i} = 0$이므로 $r = \sum_i re_{i,i} = 0$이다. $x \in eSe$이면 $r = \sum_l e_{l,1}\,x\,e_{1,l}$은 (i)의 $s_{1,1}$($s = x$) 꼴이므로 $C$에 속하고 $re = e_{1,1}\,x\,e_{1,1} = exe = x$이다. 따라서 $C \cong eSe$이고, (i)과 (4)의 (i)에 의해 $S \cong M_{n \times n}(C) \cong M_{n \times n}(eSe)$이다.

**8의 증명.** 구조 사상 $k \to R$과 $r$을 $rI_n$으로 보내는 준동형을 합성하면 $c$를 $cI_n$으로 보내는 환 준동형이고, $c \in Z(R)$이므로 (3)에 의해 그 값은 중심에 속한다. $(cI_n)A = cA$이다. $u_1, \dots, u_d$가 $R$의 기저이면 (2)의 (ii)에 의해 모든 $A$는 $u_tE_{i,j}$($1 \le t \le d$, $1 \le i, j \le n$)의 일차결합으로 꼭 한 가지로 쓰인다. 이 $n^2d$개를 한 줄로 늘어놓은 열이 기저이므로 $\dim_k M_{n \times n}(R) = n^2d$이다.

환 준동형이 $k$-대수 준동형인 것은 $c$의 상을 $c$의 상으로 보낸다는 것이다. (4)의 (i)과 (iii)에서는 $\varphi(c) = c$이므로 $cI_n$이 $cI_n$으로, (5)와 (6)에서는 스칼라행렬이 스칼라행렬로 간다. (7)에서는 $k \subseteq Z(S) \subseteq C$이고 $\Phi(cI_n) = c$, $c$는 $ce$로 간다.
:::

## 예시와 반례

:::example[$4 \times 4$ 행렬환을 $2 \times 2$ 행렬환으로 보기]
$k$가 체이고 $S = M_{4 \times 4}(k)$라 하겠습니다. $i, j \in \{1, 2\}$에 대하여
$$
\begin{aligned}
e_{i,j} = {}& E_{2i-1,\,2j-1} \\
&+ E_{2i,\,2j}
\end{aligned}
$$
로 두면 $e_{i,j}e_{p,l} = \delta_{j,p}e_{i,l}$이고 $e_{1,1} + e_{2,2} = I_4$이므로 $2 \times 2$ 행렬단위입니다. 이것은 $4 \times 4$ 행렬을 $2 \times 2$ 토막 넷으로 나누었을 때 $(i, j)$ 토막이 $I_2$이고 나머지 토막이 영행렬인 것입니다. 이 원소들과 모두 교환되는 행렬은 $B \in M_{2 \times 2}(k)$를 대각선에 두 번 놓은
$$
\begin{pmatrix} B & O \\ O & B \end{pmatrix}
$$
꼴이고, $C \cong M_{2 \times 2}(k)$입니다. (7)은 $M_{4 \times 4}(k) \cong M_{2 \times 2}(M_{2 \times 2}(k))$를 다시 주는데, 이것은 (6)의 (i)에서 $m = n = 2$인 경우입니다.
:::

:::example[사원수 성분의 행렬환의 중심]
$\mathbb{R}$ 위의 나눗셈대수 $\mathbf{H}$([[division-ring|나눗셈환]]의 (5))에서 $M_{2 \times 2}(\mathbf{H})$의 중심은 (3)에 의해 $t\mathbf{1}I_2$($t \in \mathbb{R}$) 전체입니다. $\mathbf{i}I_2$는 스칼라행렬 꼴이지만 $\mathbf{j}I_2$와 교환되지 않으므로 중심에 속하지 않습니다. 차원은 (8)에 의해 $\dim_{\mathbb{R}} M_{2 \times 2}(\mathbf{H}) = 4 \cdot 4 = 16$입니다. 또 $\mathbf{H}$의 양쪽 아이디얼은 $\{0\}$과 $\mathbf{H}$뿐이므로 (4)의 (ii)에 의해 $M_{2 \times 2}(\mathbf{H})$의 양쪽 아이디얼도 둘뿐입니다.
:::

:::counterexample[성분이 가환이 아니면 $(AB)^T = B^TA^T$가 깨질 수 있다]
$n = 1$에서 이미 깨집니다. $A = (\mathbf{i})$, $B = (\mathbf{j})$가 $\mathbf{H}$ 위의 $1 \times 1$ 행렬이면 전치는 아무것도 바꾸지 않으므로 $(AB)^T = (\mathbf{i}\mathbf{j}) = (\mathbf{k})$이고 $B^TA^T = (\mathbf{j}\mathbf{i}) = (-\mathbf{k})$입니다. (5)에서 오른쪽의 성분을 $R^{\mathrm{op}}$에서 곱하는 것이 이 차이를 메웁니다.
:::

:::counterexample[왼쪽 아이디얼에는 (4)의 (ii)가 성립하지 않을 수 있다]
$k$가 체이면 $k$의 왼쪽 아이디얼은 $\{0\}$과 $k$뿐입니다. 그런데 $M_{2 \times 2}(k)$에서 둘째 열이 $0$인 행렬 전체는 왼쪽 아이디얼이고 $M_{2 \times 2}(\{0\})$도 $M_{2 \times 2}(k)$도 아닙니다. $k$의 왼쪽 아이디얼 $L$에 대한 $M_{2 \times 2}(L)$로는 이것을 얻을 수 없습니다.
:::

## 확인 질문

:::check[$M_{n \times n}(R)$이 나눗셈환일 수 있는가?]
$n = 1$이고 $R$이 나눗셈환일 때뿐입니다. $n \ge 2$이면 $E_{1,2}E_{1,2} = O$이고 $E_{1,2} \ne O$이므로 [[division-ring|나눗셈환]]의 (3)의 (i)에 어긋납니다. $n = 1$이면 (1)에 의해 $M_{1 \times 1}(R) \cong R$입니다.
:::

:::check[$R$이 가환환이면 (5)는 무엇을 말하는가?]
$R^{\mathrm{op}} = R$이므로 전치는 $M_{n \times n}(R)^{\mathrm{op}}$에서 $M_{n \times n}(R)$로 가는 환 동형사상입니다. 곧 행렬환이 자신의 반대환과 동형이고, 곱을 보존한다는 조건은 $(BA)^T = A^TB^T$입니다.
:::
