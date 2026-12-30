---
title: 경로 대수의 예
title_en: Examples of Path Algebras
aliases: [고리 퀴버의 경로 대수, 크로네커 퀴버의 경로 대수, 한 줄 퀴버의 경로 대수, path algebra examples, Kronecker algebra]
kind: theorem
field: ring-theory
msc: ["16G20", "15A21"]
level: undergrad
summary: 화살표가 없는 퀴버의 경로 대수는 체의 직곱이고, 고리 하나의 경로 대수는 다항식환이며, 한 방향인 한 줄 퀴버의 경로 대수는 삼각행렬 전체의 대수이다. 고리 하나의 표현을 동형을 빼고 나누는 일은 행렬을 닮음으로 나누는 일과 같다. 크로네커 퀴버의 표현은 같은 두 공간 사이의 선형사상의 쌍이고, 고리 둘의 표현은 한 공간 위의 선형사상의 쌍이다.
requires: [field, matrices-and-linear-maps-over-a-field, polynomial-ring, direct-product-of-rings, matrix-ring-over-a-ring, invariant-subspace-over-a-field, module-of-a-linear-map, jacobson-radical-examples, quiver, representation-of-a-quiver, subrepresentation-and-quotient-representation, path-algebra, representations-as-modules-over-the-path-algebra]
sources:
  - ref: krause-quivers-reflection-functors
    loc: "1.4 Some special quivers, p.3; 9.3 Kronecker quiver representations, p.31, Lemma 9.3.3 의 증명, p.32"
    checked: original
    note: "출처는 고리 퀴버의 표현이 한 공간의 자기준동형이고 분류가 조르당 블록으로 적힌다는 것, 크로네커 퀴버의 표현이 동시에 켤레를 취하는 것을 빼고 본 선형사상의 쌍이라는 것을 적는다. (2)와 (4)의 표현에 관한 부분이 이것이다. 경로 대수를 구하는 부분은 이 항목이 경로를 세어 계산한 것이다. 9.3 은 크로네커 퀴버의 표현 R_{p,λ} 를 사영직선의 점 λ 로 매긴다. 예시 '크로네커 퀴버의 1차원 문제'의 직선들이 p = 1 인 경우의 λ 에 해당한다. Lemma 9.3.3 의 증명은 한 사상이 전단사이면 그것을 항등사상으로 놓을 수 있다고 하고, 크로네커 퀴버에서 한 사상이 동형사상인 경우를 묻는 확인 질문의 답이 같은 방법이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Example 1.10 의 4, p.8; Definition 1.31, p.13; Problem 1.38 (b), (d), p.14–15; Example 2.14 의 2, p.27"
    checked: original
    note: "경로 대수의 정의는 Definition 1.31 의 것이다. Example 1.10 의 4 는 자유 대수의 표현이 한 공간 위의 아무 선형사상들의 모임이라는 것이고, 생성원이 둘이면 (5)의 (ii)의 앞부분이다. Problem 1.38 은 낱말의 길이로 등급을 준 자유 대수와 경로의 길이로 등급을 준 경로 대수의 차원의 생성함수를 묻는다. (5)의 (i)에서 센 경로의 개수가 생성원이 둘인 경우의 계수이다. Example 2.14 의 2 는 위삼각행렬의 대수를 다루지만 거기서는 퀴버와 잇지 않는다."
proof: full
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 거짓이던 직관 문장 하나와 너무 넓던 단원 글의 문장들을 좁혔다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $FQ$는 [[quiver|퀴버]] $Q$의 [[path-algebra|경로 대수]]이다. 고리 퀴버, 크로네커 퀴버, 한 방향인 한 줄 퀴버는 그 퀴버 항목의 것이고, $\mathsf{M}(V)$는 [[representations-as-modules-over-the-path-algebra|표현은 경로 대수의 가군이다]]의 것이다. 꼭짓점이 하나인 퀴버에서는 $\mathsf{M}(V)$를 벡터공간 $V_1$과 같은 것으로 본다. $n$은 자연수이고, $E_{i,j}$는 [[matrix-ring-over-a-ring|행렬환]] $M_{n \times n}(F)$에서 $(i, j)$ 성분이 $1$이고 나머지 성분이 $0$인 행렬이다. $L(V, W)$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다.

1. (화살표가 없는 퀴버) $Q_1 = \emptyset$이고 $i_1, \dots, i_n$이 $Q_0$의 나열이면, $x$를 $l$번째 성분이 $\varepsilon_{i_l}$-계수인 원소로 보내는 함수는 $FQ$에서 $F$를 $n$개 곱한 [[direct-product-of-rings|직곱]]으로의 $F$-대수의 동형사상이다.
2. (고리 하나) $Q$가 화살표가 $a$인 고리 퀴버라 하자.
   - (i) $\varepsilon_1$을 $1$로, $a$를 $X$로 보내는 $F$-대수의 동형사상 $\Theta : FQ \to F[X]$가 정확히 하나 있다. 여기서 $F[X]$는 [[polynomial-ring|다항식환]]이다.
   - (ii) $V$가 $Q$의 표현이고 $T = V_a$이면, $\Theta$로 본 $F[X]$-가군 $\mathsf{M}(V)$는 [[module-of-a-linear-map|선형사상이 정하는 가군]] $(V_1)_T$이다. 곧 $x \in FQ$, $v \in V_1$에서 $xv = \Theta(x)(T)v$이다.
   - (iii) $V$, $W$가 $Q$의 표현이고 $T = V_a$, $S = W_a$이면, 선형사상 $\varphi : V_1 \to W_1$이 사상 $V \to W$인 것은 정확히 $\varphi \circ T = S \circ \varphi$일 때이다. $V_1$의 부분공간이 $V$의 부분표현인 것은 정확히 [[invariant-subspace-over-a-field|T-불변]]일 때이다. $A, B \in M_{n \times n}(F)$이면 $T_A$와 $T_B$가 주는 두 표현이 동형인 것은 정확히 $B = gAg^{-1}$인 가역행렬 $g$가 있을 때이다.
3. (한 방향인 한 줄) $Q$의 꼭짓점이 $1, \dots, n$이고 화살표가 $a_1, \dots, a_{n-1}$이라 하자.
   - (i) 모든 $k$에서 $a_k : k + 1 \to k$이면, $j$에서 $i$로 가는 경로는 $i \le j$일 때 정확히 하나이고 $i > j$일 때 없다. 이 경로를 $E_{i,j}$로 보내는 선형사상은 $FQ$에서 위삼각행렬 전체의 대수 $\mathcal{T}_n$([[jacobson-radical-examples|제이컵슨 근기의 예]]의 (1))으로의 $F$-대수의 동형사상이다.
   - (ii) 모든 $k$에서 $a_k : k \to k + 1$이면, $j$에서 $i$로 가는 경로는 $j \le i$일 때 정확히 하나이고 $j > i$일 때 없다. 이 경로를 $E_{i,j}$로 보내는 선형사상은 $FQ$에서 아래삼각행렬 전체, 곧 $i < j$이면 $(i, j)$ 성분이 $0$인 행렬 전체의 대수로의 $F$-대수의 동형사상이다.

   어느 경우나 $\dim_F FQ = \frac{n(n + 1)}{2}$이다.
4. (크로네커 퀴버) $Q$가 화살표가 $a, b : 1 \to 2$인 크로네커 퀴버라 하자.
   - (i) $FQ$는 $\varepsilon_1$, $\varepsilon_2$, $a$, $b$를 기저로 하는 $4$차원 대수이고, 이 네 원소끼리의 곱 가운데 $0$이 아닌 것은 $\varepsilon_1\varepsilon_1 = \varepsilon_1$, $\varepsilon_2\varepsilon_2 = \varepsilon_2$, $a\varepsilon_1 = \varepsilon_2a = a$, $b\varepsilon_1 = \varepsilon_2b = b$뿐이다.
   - (ii) $Q$의 표현은 두 벡터공간 $V_1$, $V_2$와 $L(V_1, V_2)$의 원소의 쌍 $(V_a, V_b)$이다. 자연수 $m$, $l$과 $A, B, A', B' \in M_{m \times l}(F)$에 대하여, 두 쌍 $(T_A, T_B)$와 $(T_{A'}, T_{B'})$이 주는 표현이 동형인 것은 정확히 $A' = hAg^{-1}$, $B' = hBg^{-1}$인 가역행렬 $h \in M_{m \times m}(F)$, $g \in M_{l \times l}(F)$가 있을 때이다.
5. (고리 둘) $Q$의 꼭짓점이 $1$ 하나이고 화살표가 서로 다른 두 고리 $a$, $b$라 하자.
   - (i) $FQ$는 $F$ 위에서 유한차원이 아니고 가환환이 아니다. 길이가 $k$인 경로는 $2^k$개이다.
   - (ii) $Q$의 표현은 벡터공간 $V_1$과 $L(V_1, V_1)$의 원소의 쌍 $(V_a, V_b)$이다. $A, B, A', B' \in M_{n \times n}(F)$이면 두 쌍 $(T_A, T_B)$와 $(T_{A'}, T_{B'})$이 주는 표현이 동형인 것은 정확히 $A' = gAg^{-1}$, $B' = gBg^{-1}$인 가역행렬 $g$가 있을 때이다.
:::

:::english
$F$ is a field and $FQ$ is the path algebra of a quiver $Q$. The loop quiver, the Kronecker quiver and the linear quiver with all arrows in one direction are as in the item on quivers, and $\mathsf{M}(V)$ is as in the item on representations as modules over the path algebra. For a quiver with one vertex, $\mathsf{M}(V)$ is identified with the vector space $V_1$. $n$ is a positive integer, and $E_{i,j}$ is the matrix in the matrix ring $M_{n \times n}(F)$ with $(i, j)$ entry $1$ and all other entries $0$. $L(V, W)$ is as in the item on matrices and linear maps over a field.

1. (No arrows) If $Q_1 = \emptyset$ and $i_1, \dots, i_n$ is an enumeration of $Q_0$, the function sending $x$ to the element whose $l$-th component is the $\varepsilon_{i_l}$-coefficient of $x$ is an isomorphism of $F$-algebras from $FQ$ to the direct product of $n$ copies of $F$.
2. (One loop) Let $Q$ be the loop quiver with arrow $a$.
   - (i) There is exactly one isomorphism of $F$-algebras $\Theta : FQ \to F[X]$ sending $\varepsilon_1$ to $1$ and $a$ to $X$. Here $F[X]$ is the polynomial ring.
   - (ii) If $V$ is a representation of $Q$ and $T = V_a$, then $\mathsf{M}(V)$, viewed as an $F[X]$-module through $\Theta$, is the module $(V_1)_T$ of the linear map $T$. That is, $xv = \Theta(x)(T)v$ for $x \in FQ$ and $v \in V_1$.
   - (iii) If $V$, $W$ are representations of $Q$ with $T = V_a$, $S = W_a$, a linear map $\varphi : V_1 \to W_1$ is a morphism $V \to W$ if and only if $\varphi \circ T = S \circ \varphi$. A subspace of $V_1$ is a subrepresentation of $V$ if and only if it is $T$-invariant. For $A, B \in M_{n \times n}(F)$, the representations given by $T_A$ and $T_B$ are isomorphic if and only if $B = gAg^{-1}$ for some invertible matrix $g$.
3. (A line in one direction) Let $Q$ have vertices $1, \dots, n$ and arrows $a_1, \dots, a_{n-1}$.
   - (i) If $a_k : k + 1 \to k$ for all $k$, there is exactly one path from $j$ to $i$ when $i \le j$ and none when $i > j$. The linear map sending this path to $E_{i,j}$ is an isomorphism of $F$-algebras from $FQ$ to the algebra $\mathcal{T}_n$ of all upper triangular matrices, as in (1) of the item on examples of Jacobson radicals.
   - (ii) If $a_k : k \to k + 1$ for all $k$, there is exactly one path from $j$ to $i$ when $j \le i$ and none when $j > i$. The linear map sending this path to $E_{i,j}$ is an isomorphism of $F$-algebras from $FQ$ to the algebra of all lower triangular matrices, that is, of all matrices whose $(i, j)$ entry is $0$ whenever $i < j$.

   In either case $\dim_F FQ = \frac{n(n + 1)}{2}$.
4. (The Kronecker quiver) Let $Q$ be the Kronecker quiver with arrows $a, b : 1 \to 2$.
   - (i) $FQ$ is a $4$-dimensional algebra with basis $\varepsilon_1$, $\varepsilon_2$, $a$, $b$, and the only nonzero products among these four elements are $\varepsilon_1\varepsilon_1 = \varepsilon_1$, $\varepsilon_2\varepsilon_2 = \varepsilon_2$, $a\varepsilon_1 = \varepsilon_2a = a$ and $b\varepsilon_1 = \varepsilon_2b = b$.
   - (ii) A representation of $Q$ consists of two vector spaces $V_1$, $V_2$ and a pair $(V_a, V_b)$ of elements of $L(V_1, V_2)$. For positive integers $m$, $l$ and $A, B, A', B' \in M_{m \times l}(F)$, the representations given by the pairs $(T_A, T_B)$ and $(T_{A'}, T_{B'})$ are isomorphic if and only if $A' = hAg^{-1}$ and $B' = hBg^{-1}$ for some invertible matrices $h \in M_{m \times m}(F)$ and $g \in M_{l \times l}(F)$.
5. (Two loops) Let $Q$ have the single vertex $1$ and two different loops $a$, $b$ as its arrows.
   - (i) $FQ$ is neither finite-dimensional over $F$ nor commutative. There are $2^k$ paths of length $k$.
   - (ii) A representation of $Q$ consists of a vector space $V_1$ and a pair $(V_a, V_b)$ of elements of $L(V_1, V_1)$. For $A, B, A', B' \in M_{n \times n}(F)$, the representations given by the pairs $(T_A, T_B)$ and $(T_{A'}, T_{B'})$ are isomorphic if and only if $A' = gAg^{-1}$ and $B' = gBg^{-1}$ for some invertible matrix $g$.
:::

## 직관

경로를 다 적어 보면 경로 대수의 모양이 보입니다. 고리 하나에서는 경로가 몇 바퀴 돌았는지로만 구별되고, 이어 붙이면 바퀴 수가 더해집니다. $X^k$와 $X^l$을 곱하면 지수가 더해지는 것과 같습니다. 그래서 다항식환이 나옵니다. "선형사상 $T$ 하나가 있는 공간은 $F[X]$-가군이다"라는 사실은 고리 퀴버의 표현이 그 경로 대수의 가군이라는 말의 한 경우입니다.

한 줄로 이어진 화살표에서는 두 점을 정하면 경로가 많아야 하나입니다. $j$에서 $i$로 가는 경로를 $E_{i,j}$에 맞추면, $k$에서 $j$로 갔다가 $j$에서 $i$로 가는 것이 $E_{i,j}E_{j,k} = E_{i,k}$와 맞습니다. 행렬의 첨자를 오른쪽에서 왼쪽으로 읽는 것과 경로를 오른쪽에서 왼쪽으로 읽는 것이 같은 약속입니다. 삼각행렬의 $0$인 자리는 갈 수 없는 길입니다.

고리를 하나 더 붙이면 사정이 크게 달라집니다. $ab$와 $ba$가 다른 경로이므로 곱의 순서가 살아 있고, 표현은 행렬 두 개를 같은 기저 변환으로 한꺼번에 바꾸는 문제가 됩니다. 행렬 하나의 닮음은 정리된 답이 있지만, 하나를 간단한 꼴로 만들면 다른 하나를 바꿀 자유가 줄어듭니다.

## 증명

:::idea
어느 경우나 경로를 모두 적고, 경로의 상이 상대편의 기저와 하나씩 맞는지 본다. 곱을 보존하는 것은 경로 대수의 보편 성질의 세 조건을 확인하면 된다. 동형의 조건은 표현의 사상을 꼭짓점마다 행렬로 적은 것이다.
:::

:::hint
(2)에서 $a$를 $k$번 되풀이한 경로의 상은 $X^k$이다. 다항식이 $X^k$들의 일차결합으로 한 가지로만 적힌다는 것을 쓴다.
:::

:::hint
(3)에서 $E_{k,k+1}$은 $a_k : k + 1 \to k$의 상이다. $E_{i,i+1}E_{i+1,i+2} \cdots E_{j-1,j}$를 계산해 본다.
:::

:::proof
**(1).** 화살표가 없으면 경로는 $\varepsilon_{i_1}, \dots, \varepsilon_{i_n}$뿐이고 이것이 $FQ$의 기저이므로 주어진 함수는 선형인 전단사이다. [[path-algebra|경로 대수]]의 (2)의 (i)에 의해 두 원소의 곱의 $\varepsilon_{i_l}$-계수는 두 $\varepsilon_{i_l}$-계수의 곱이고, $1$의 모든 계수는 $1$이다. 따라서 $F$-대수의 동형사상이다.

**(2)의 (i).** $F$-대수 $F[X]$에서 $e_1 = 1$, $x_a = X$는 경로 대수의 (5)의 조건 (가), (나), (다)를 만족하므로 $\Theta(\varepsilon_1) = 1$, $\Theta(a) = X$인 $F$-대수 준동형 $\Theta : FQ \to F[X]$가 정확히 하나 있다. $a$를 $k$번 되풀이한 경로를 $a^k$로, $\varepsilon_1$을 $a^0$으로 쓰면 $\Theta(a^k) = X^k$이다. $Q$의 경로는 $a^0, a^1, a^2, \dots$이고 이들은 서로 다르므로, $FQ$의 원소는 $\sum_{k=0}^{N} c_k a^k$ 꼴이고 그 상은 $\sum_{k=0}^{N} c_k X^k$이다. [[polynomial-ring|다항식환]]의 (5)의 (ii)에 의해 $\Theta$는 전사이고 (5)의 (iii)에 의해 단사이다.

**(2)의 (ii).** $x = \sum_{k=0}^{N} c_k a^k$이면 $xv = \sum_{k=0}^{N} c_k T^k v$이고, 이것은 다항식 $\Theta(x) = \sum_{k=0}^{N} c_k X^k$에 $T$를 대입한 것의 $v$에서의 값이다.

**(2)의 (iii).** 앞의 두 문장은 [[representation-of-a-quiver|퀴버의 표현과 사상]]과 [[subrepresentation-and-quotient-representation|퀴버의 부분표현과 몫표현]]의 정의를 화살표가 $a$ 하나인 퀴버에 쓴 것이다. 셋째 문장은 퀴버의 표현과 사상의 (5)의 (ii)에서 $d_1 = n$, $M_a = A$, $M'_a = B$로 둔 것이다. $Bg = gA$와 $B = gAg^{-1}$은 같은 조건이다.

**(3)의 (i).** 모든 화살표가 번호를 $1$만큼 줄이므로, $j$에서 $i$로 가는 경로의 길이는 $j - i$이고 따라서 $i > j$이면 그런 경로가 없다. $i \le j$이면 $j$에서 나가는 화살표가 $a_{j-1}$ 하나, 그 끝점에서 나가는 화살표가 $a_{j-2}$ 하나인 식으로 정해지므로 경로는 $a_i a_{i+1} \cdots a_{j-1}$ 하나이다($i = j$이면 $\varepsilon_i$이다). $M_{n \times n}(F)$의 부분대수 $\mathcal{T}_n$에서 $e_i = E_{i,i}$, $x_{a_k} = E_{k,k+1}$로 두자. [[matrix-ring-over-a-ring|행렬환]]의 (2)의 (i)에 의해 $\sum_{i=1}^{n} E_{i,i} = I_n$, $E_{i,i}E_{i,i} = E_{i,i}$, $i \ne j$이면 $E_{i,i}E_{j,j} = O$이고, $E_{k,k}E_{k,k+1} = E_{k,k+1} = E_{k,k+1}E_{k+1,k+1}$이다. $\mathsf{t}(a_k) = k$, $\mathsf{s}(a_k) = k + 1$이므로 경로 대수의 (5)의 세 조건이 성립한다. 그 준동형 $\Theta : FQ \to \mathcal{T}_n$은 $i < j$일 때 $j$에서 $i$로 가는 경로를
$$
E_{i,i+1}E_{i+1,i+2} \cdots E_{j-1,j} = E_{i,j}
$$
로 보내고 $\varepsilon_i$를 $E_{i,i}$로 보낸다. $i \le j$인 $E_{i,j}$ 전체는 $\mathcal{T}_n$의 기저이므로 $\Theta$는 $FQ$의 기저를 $\mathcal{T}_n$의 기저로 하나씩 보내고, 따라서 동형사상이다.

**(3)의 (ii).** 모든 화살표가 번호를 $1$만큼 늘리므로, $j$에서 $i$로 가는 경로는 $j > i$이면 없고 $j \le i$이면 $a_{i-1}a_{i-2} \cdots a_j$ 하나이다($i = j$이면 $\varepsilon_i$이다). $i < j$이면 $(i, j)$ 성분이 $0$인 행렬 전체를 $\mathcal{T}'_n$이라 하자. $i \ge l$이고 $l \ge j$이면 $i \ge j$이므로 $\mathcal{T}'_n$은 곱에 대하여 닫혀 있고, $I_n$을 포함하는 부분대수이다. $e_i = E_{i,i}$, $x_{a_k} = E_{k+1,k}$로 두면 $E_{k+1,k+1}E_{k+1,k} = E_{k+1,k} = E_{k+1,k}E_{k,k}$이고 $\mathsf{t}(a_k) = k + 1$, $\mathsf{s}(a_k) = k$이므로 세 조건이 성립한다. $j < i$일 때 $j$에서 $i$로 가는 경로의 상은 $E_{i,i-1}E_{i-1,i-2} \cdots E_{j+1,j} = E_{i,j}$이다. $i \ge j$인 $E_{i,j}$ 전체가 $\mathcal{T}'_n$의 기저이므로 이 준동형은 동형사상이다.

두 경우 모두 기저의 원소는 $1 + 2 + \cdots + n = \frac{n(n+1)}{2}$개이다.

**(4)의 (i).** 두 화살표가 모두 $1$에서 $2$로 가고 $2$에서 나가는 화살표가 없으므로 길이가 $2$ 이상인 경로가 없다. 경로는 넷이고, 곱은 경로 대수의 (1)의 (ii)로 계산한다. $b$의 끝점이 $2$이고 $a$의 시작점이 $1$이므로 $ab = 0$이고, $ba$, $aa$, $bb$도 끝점이 $2$인 경로 뒤에 시작점이 $1$인 경로를 놓은 것이므로 $0$이다. $\varepsilon_1a$, $\varepsilon_1b$, $a\varepsilon_2$, $b\varepsilon_2$, $\varepsilon_1\varepsilon_2$, $\varepsilon_2\varepsilon_1$도 두 점이 맞지 않아 $0$이다.

**(4)의 (ii).** 첫 문장은 표현의 정의이다. 둘째 문장은 퀴버의 표현과 사상의 (5)의 (ii)에서 $d_1 = l$, $d_2 = m$으로 두고 $g_1 = g$, $g_2 = h$로 쓴 것이다. 조건 $A'g = hA$, $B'g = hB$는 $A' = hAg^{-1}$, $B' = hBg^{-1}$과 같다.

**(5).** 두 고리의 시작점이 같으므로 경로 대수의 (4)에 의해 $FQ$는 가환환이 아니고, 고리가 있어 $Q$가 비순환이 아니므로 (3)에 의해 유한차원이 아니다. 꼭짓점이 하나이므로 화살표의 열은 모두 경로이고, 길이가 $k$인 열은 자리마다 $a$와 $b$ 가운데 하나를 고르므로 $2^k$개이다. (ii)는 퀴버의 표현과 사상의 (5)의 (ii)에서 $d_1 = n$, $g_1 = g$로 둔 것이다.
:::

## 예시와 반례

:::example[두 점짜리 줄과 2 × 2 삼각행렬]
$a : 2 \to 1$이면
$$
\begin{aligned}
&\Theta(\alpha\varepsilon_1 + \beta\varepsilon_2 + \gamma a) \\
&\quad = \begin{pmatrix} \alpha & \gamma \\ 0 & \beta \end{pmatrix}
\end{aligned}
$$
입니다. 이 퀴버의 표현은 선형사상 $V_2 \to V_1$ 하나이므로, $2 \times 2$ 위삼각행렬의 대수의 가군은 선형사상 하나와 같은 것입니다.
:::

:::example[크로네커 퀴버의 1차원 문제]
$V_1 = V_2 = F$이면 표현은 수의 쌍 $(\alpha, \beta) \in F^2$입니다. (4)의 (ii)에 의해 $0$이 아닌 수를 두 성분에 똑같이 곱한 쌍끼리만 동형입니다. 그래서 $(0, 0)$을 빼면 동형인 것끼리의 묶음은 원점을 지나는 $F^2$의 직선과 하나씩 맞습니다. $F$의 원소가 $q$개이면 $q + 1$가지입니다. 화살표가 하나일 때는 $(0)$과 $(1)$ 두 가지뿐입니다.
:::

:::counterexample[따로따로 닮아도 쌍으로는 동형이 아닐 수 있다]
고리가 둘이고 $n = 2$일 때 $A = B = E_{1,2}$인 쌍과 $A' = E_{1,2}$, $B' = E_{2,1}$인 쌍을 봅시다. $A$와 $A'$은 같고, $B$와 $B'$은 두 기저의 순서를 바꾸면 서로 닮습니다. 그러나 $A - B = O$이고 $A' - B' \ne O$이므로 하나의 $g$로 두 행렬을 함께 옮길 수 없습니다.
:::

:::counterexample[방향이 섞인 줄은 삼각행렬 전체가 아니다]
$n = 3$에서 $1 \to 2 \leftarrow 3$이면 경로는 $\varepsilon_1$, $\varepsilon_2$, $\varepsilon_3$과 화살표 둘이어서 $FQ$는 $5$차원입니다. (3)의 두 방향에서는 $6$차원이고, 늘어난 하나는 길이가 $2$인 경로입니다.
:::

## 확인 질문

:::check[고리 퀴버의 표현 V 에서 V₁ 이 유한차원이 아니어도 (2)가 성립할까요?]
(i)과 (ii), 그리고 (iii)의 앞의 두 문장은 그렇습니다. 차원을 쓰지 않았기 때문입니다. $V = \mathsf{V}(FQ)$이면 $V_1$은 $F[X]$이고 $T$는 $X$를 곱하는 사상입니다. (iii)의 셋째 문장만 행렬로 적은 것입니다.
:::

:::check[크로네커 퀴버의 표현에서 V_a 가 동형사상이면 표현은 무엇으로 정해질까요?]
$V_a$로 $V_1$과 $V_2$를 같은 공간으로 보면 $V_b$는 그 공간 위의 선형사상 $T = V_a^{-1} \circ V_b$가 됩니다. (4)의 (ii)에서 $A = A' = I_n$으로 두면 $h = g$이고 $B' = gBg^{-1}$이므로, 이런 표현을 나누는 일은 고리 하나의 표현을 나누는 일과 같습니다.
:::
