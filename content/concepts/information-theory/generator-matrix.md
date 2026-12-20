---
title: 생성 행렬
title_en: Generator Matrix
aliases: [선형 부호의 생성 행렬, generator matrix, generator matrix of a linear code]
kind: definition
field: information-theory
msc: ["94B05"]
level: undergrad
summary: 차원 k 가 1 이상인 선형 부호 C 의 생성 행렬은 열들이 C 의 기저인 n × k 행렬 G 이다. 그러면 C 는 Gx 꼴의 단어 전체이고 x 에서 값이 Gx 인 함수는 F^k 에서 C 로의 전단사여서 부호화 함수가 된다. 생성 행렬은 늘 있고, 다른 생성 행렬은 가역행렬 P 로 GP 꼴이다.
requires: [set, subset, function, injective-surjective-bijective, finite-set, field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, rank-nullity-over-a-field, invertible-matrix-over-a-field, rank-of-transpose-over-a-field, block-code-and-minimum-distance, linear-code]
sources:
  - ref: judson-abstract-algebra
    loc: "8.3절 Parity-Check and Generator Matrices 의 standard generator matrix 의 정의, p.101; Theorem 8.26, p.103; 8.6절 Exercise 7, p.110; 22.2절 Example 22.14, p.282; Example 22.15, p.283; Example 22.17 뒤 문단, p.284–285; 부록 B 힌트 8.6.7, p.324"
    checked: original
    note: "출처는 생성 행렬을 따로 정의하지 않는다. 22.2절의 Example 22.15(p.283)와 Example 22.17 뒤의 문단(p.284–285)은 'generator matrix' 를 정의 없이 쓴다. 8.3절은 위 n − m 행이 단위행렬인 n × (n − m) 행렬만 standard generator matrix 라 부르고, Theorem 8.26 은 그런 G 가 정하는 {y : Gx = y} 가 group code 이고 x 에서 Gx 로 가는 함수가 단사임을 보인다(G(x − y) 의 처음 k 좌표가 x − y 의 좌표라는 것으로). 이 항목은 열이 일차독립인 아무 n × k 행렬을 생성 행렬로 두고, 단사라는 것을 (1)의 (다)로 진술한다. Exercise 7 은 네 행렬의 null space 마다 그것을 생성하는 행렬(꼭 standard generator matrix 가 아니어도 된다)을 찾고 '생성 행렬이 하나뿐인가' 를 묻는다. 이 항목의 (4)와 (5)가 그 물음에 대한 답이다. 부록 B 의 힌트 8.6.7(p.324)은 (a)의 null space 를 (00000) (00101) (10011) (10110) 으로 적고 위 두 행이 단위행렬이 아닌 5 × 2 생성 행렬 G 를 준다. Example 22.14 는 이진 (6, 3)-선형 부호를 생성하는 두 행렬 G₁ 과 G₂ 를 들고 각각의 부호화 표를 적는다. G₂ 는 위 세 행이 단위행렬이 아니다. 예시 '위 세 행이 단위행렬이 아닌 이진 생성 행렬' 은 G₂ 와 그 부호화 표를 쓴다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
선형 부호와 그 차원은 [[linear-code|선형 부호]]의 것이고, 부호화 함수는 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 (5)의 것이다. $M_{n \times k}(F)$, $k$번째 열, $e_k$, $I_k$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 행렬의 곱 $Gx$, $GP$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것이며, $T_G$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다. 생성, 일차독립, 기저는 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]과 [[basis-over-a-field|체 위의 기저와 좌표]]의 것이고, 계수 $\operatorname{rank}$는 [[rank-nullity-over-a-field|체 위의 차원 정리]]의 것이며, 가역은 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 것이다.

**생성 행렬.** $F$가 유한체, $n$이 자연수이고, $C$가 $F$ 위의 길이 $n$인 선형 부호로서 차원 $k$가 $k \ge 1$이라 하자. $G \in M_{n \times k}(F)$의 열 $\mathbf{g}_1, \dots, \mathbf{g}_k$가 $C$의 기저일 때, 곧 모든 열이 $C$에 속하고 열의 생성이 $C$이며 열이 일차독립일 때, $G$를 $C$의 **생성 행렬**(generator matrix)이라 한다. 차원이 $0$인 선형 부호 $\{0\}$에는 생성 행렬을 정하지 않는다.

다음이 성립한다. 아래에서 $F$는 유한체, $q = |F|$, $n$과 $k$는 자연수이다.

1. (어떤 행렬이 생성 행렬인가) $G \in M_{n \times k}(F)$라 하자. 다음 넷은 서로 같다.
   - (가) $G$는 선형 부호 $\operatorname{Ran} T_G$의 생성 행렬이다.
   - (나) $G$의 열은 일차독립이다.
   - (다) $T_G : F^k \to F^n$은 단사이다. 곧 $Gx = 0$인 $x \in F^k$는 $x = 0$뿐이다.
   - (라) $\operatorname{rank} G = k$이다.

   이때 $\operatorname{Ran} T_G$의 차원은 $k$이고 $k \le n$이다.
2. (부호화) $G$가 $C$의 생성 행렬이면 $C = \operatorname{Ran} T_G = \{Gx : x \in F^k\}$이고, 각 $c \in C$에 대하여 $Gx = c$인 $x \in F^k$가 정확히 하나 있다. 따라서 $T_G : F^k \to F^n$은 단사이고 그 상은 $C$이므로, $T_G$는 $C$의 부호화 함수이다. 특히 $|C| = q^k$이다.
3. (존재) 차원이 $1$ 이상인 모든 선형 부호에는 생성 행렬이 있다.
4. (생성 행렬끼리의 관계) $G$가 $C$의 생성 행렬이고 $G' \in M_{n \times k}(F)$라 하자. $G'$이 $C$의 생성 행렬인 것은 정확히 $G' = GP$인 가역행렬 $P \in M_{k \times k}(F)$가 있을 때이다. 이때 $P$는 하나뿐이다.
5. (생성 행렬이 하나뿐인 경우) 차원 $k \ge 1$인 선형 부호 $C$의 생성 행렬이 하나뿐인 것은 정확히 $q = 2$이고 $k = 1$일 때이다.
:::

:::english
Linear codes and their dimension are as in the entry on linear codes, and encoding functions are as in (5) of the entry on block codes and minimum distance. Matrices, columns, $e_k$, $I_k$, matrix products, $T_G$, span, linear independence, bases, rank and invertibility are as in the corresponding entries over a field.

**Generator matrix.** Let $F$ be a finite field, $n$ a natural number and $C$ a linear code of length $n$ over $F$ of dimension $k \ge 1$. A matrix $G \in M_{n \times k}(F)$ whose columns $\mathbf{g}_1, \dots, \mathbf{g}_k$ form a basis of $C$ is called a **generator matrix** of $C$. No generator matrix is defined for the linear code $\{0\}$ of dimension $0$.

Below $F$ is a finite field, $q = |F|$, and $n$, $k$ are natural numbers.

1. (Which matrices are generator matrices) For $G \in M_{n \times k}(F)$ the following are equivalent: (a) $G$ is a generator matrix of the linear code $\operatorname{Ran} T_G$; (b) the columns of $G$ are linearly independent; (c) $T_G : F^k \to F^n$ is injective; (d) $\operatorname{rank} G = k$. In that case $\operatorname{Ran} T_G$ has dimension $k$ and $k \le n$.
2. (Encoding) If $G$ is a generator matrix of $C$, then $C = \operatorname{Ran} T_G = \{Gx : x \in F^k\}$, and each $c \in C$ equals $Gx$ for exactly one $x \in F^k$. Hence $T_G$ is injective with image $C$, so it is an encoding function of $C$. In particular $|C| = q^k$.
3. (Existence) Every linear code of dimension at least $1$ has a generator matrix.
4. (Relation between generator matrices) Let $G$ be a generator matrix of $C$ and $G' \in M_{n \times k}(F)$. Then $G'$ is a generator matrix of $C$ exactly when $G' = GP$ for some invertible $P \in M_{k \times k}(F)$, and then $P$ is unique.
5. (When the generator matrix is unique) A linear code $C$ of dimension $k \ge 1$ has exactly one generator matrix exactly when $q = 2$ and $k = 1$.
:::

## 직관

생성 행렬은 선형 부호의 기저를 열로 늘어놓은 행렬입니다. 보낼 정보를 $F^k$의 원소 $x$로 적으면 부호어는 $Gx$, 곧 기저의 일차결합 $x_1\mathbf{g}_1 + \dots + x_k\mathbf{g}_k$입니다. 기저이므로 서로 다른 정보는 서로 다른 부호어가 되고(단사), 모든 부호어가 이렇게 얻어집니다(상이 $C$). 그래서 부호화는 행렬 하나를 곱하는 일이 됩니다.

기저는 하나가 아니므로 생성 행렬도 하나가 아닙니다. 두 기저 사이에는 가역인 좌표 바꿈이 있고, 그것이 (4)의 $P$입니다. 부호어의 집합은 같지만, 어느 정보가 어느 부호어로 가는지는 생성 행렬마다 다릅니다.

(5)의 예외는 원소가 둘인 체 위의 차원 $1$인 선형 부호입니다. 이때 부호어는 $0$과 $0$이 아닌 $c$ 둘뿐이고, 기저가 될 수 있는 것은 $c$ 하나뿐입니다. 스칼라가 $0$과 $1$뿐이라 $c$를 다른 스칼라로 늘일 수도 없습니다.

## 증명

:::idea
(1)–(3)은 기저와 계수의 사실을 옮긴 것이다. (4)는 $G'$의 각 열을 $C$의 기저인 $G$의 열로 나타낸 계수를 열로 모아 $P$를 만들고, $G'$의 열이 일차독립이라는 것에서 $P$가 가역임을 얻는다.
:::

:::proof
**(1)의 증명.** [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (3)의 (ii)에 의해 $\operatorname{Ran} T_G$는 $G$의 열의 생성이고, $G$의 모든 열은 그 안에 속한다. [[linear-code|선형 부호]]의 (2)의 (ii)에 의해 $\operatorname{Ran} T_G$는 선형 부호이다. (가)이면 생성 행렬의 정의에 의해 열이 일차독립이다. 거꾸로 (나)이면 $G$의 열 $k$개는 $\operatorname{Ran} T_G$를 생성하고 일차독립이므로 그 기저이고, [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 $\operatorname{Ran} T_G$의 차원은 $k \ge 1$이다. 따라서 $\operatorname{Ran} T_G$의 생성 행렬이 정해지고 $G$가 그것이다. 이것으로 (가)와 (나)가 같다. (나), (다), (라)가 서로 같다는 것은 [[rank-of-transpose-over-a-field|체 위의 행렬과 전치의 계수]]의 (3)의 (가), (다), (나)를 $m$을 $n$으로, $n$을 $k$로 두고 쓴 것이다. 이때 위에서 본 대로 $\operatorname{Ran} T_G$의 차원은 $k$이고, 선형 부호의 (1)의 (ii)에 의해 $k \le n$이다.

**(2)의 증명.** $G$의 열의 생성은 $C$이므로, 체 위의 행렬과 선형사상의 (3)의 (ii)에 의해 $C = \operatorname{Ran} T_G = \{Gx : x \in F^k\}$이다. $G$의 열은 일차독립이므로 (1)에 의해 $T_G$는 단사이고, 따라서 각 $c \in C$에 대하여 $Gx = c$인 $x$는 정확히 하나이다. [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 (5)에 의해 단사인 $T_G$는 그 상 $C$의 부호화 함수이다. $|C| = q^k$는 선형 부호의 (1)의 (iii)이다.

**(3)의 증명.** $C$의 차원이 $k \ge 1$이면 [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 길이 $k$인 $C$의 기저 $b_1, \dots, b_k$가 있다. [[matrix-over-a-ring|환 위의 행렬]]의 (3)에 의해 $j$번째 열이 $b_j$인 $G \in M_{n \times k}(F)$가 있고, 이것이 $C$의 생성 행렬이다.

**(4)의 증명.** $G$와 $G'$의 $j$번째 열을 $\mathbf{g}_j$, $\mathbf{g}'_j$라 하자.

먼저 $P$가 가역이고 $G' = GP$라 하자. [[rank-of-transpose-over-a-field|체 위의 행렬과 전치의 계수]]의 (5)의 (iii)에 의해 $\operatorname{Ran} T_{GP} = \operatorname{Ran} T_G = C$이고 $\operatorname{rank}(GP) = \operatorname{rank} G = k$이다. (1)에 의해 $G'$의 열은 일차독립이고, 그 생성은 체 위의 행렬과 선형사상의 (3)의 (ii)에 의해 $\operatorname{Ran} T_{G'} = C$이다. 따라서 $G'$은 $C$의 생성 행렬이다.

거꾸로 $G'$이 $C$의 생성 행렬이라 하자. 각 $j \in \{1, \dots, k\}$에서 $\mathbf{g}'_j \in C$이므로 (2)에 의해 $G\mathbf{p}_j = \mathbf{g}'_j$인 $\mathbf{p}_j \in F^k$가 정확히 하나 있다. 환 위의 행렬의 (3)에 의해 $j$번째 열이 $\mathbf{p}_j$인 $P \in M_{k \times k}(F)$가 있고, [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (1)에 의해 $GP$의 $j$번째 열은 $G\mathbf{p}_j = \mathbf{g}'_j$이므로 $GP = G'$이다. $Px = 0$이면 같은 항목의 (3)에 의해 $G'x = (GP)x = G(Px) = 0$이고, $G'$의 열이 일차독립이므로 (1)에 의해 $x = 0$이다. 따라서 $T_P$는 단사이고, [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)에 의해 정사각행렬 $P$는 가역이다.

$P$가 하나뿐인 것: $GP = GP'$이면 각 $j$에서 $GP$와 $GP'$의 $j$번째 열 $G\mathbf{p}_j$와 $G\mathbf{p}'_j$가 같고, $T_G$가 단사이므로 $\mathbf{p}_j = \mathbf{p}'_j$이다. 따라서 $P = P'$이다.

**(5)의 증명.** $G$가 $C$의 생성 행렬이고 그 열이 $\mathbf{g}_1, \dots, \mathbf{g}_k$라 하자. [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (3)의 (i)에 의해 각 열은 $0$이 아니다.

$q = 2$이고 $k = 1$이면 선형 부호의 (1)의 (iii)에 의해 $|C| = 2$이므로 $C = \{0, c\}$인 $c \ne 0$이 있다. 생성 행렬의 유일한 열은 $C$에 속하고 $0$이 아니므로 $c$이다. 따라서 생성 행렬은 $c$를 열로 갖는 $n \times 1$ 행렬 하나뿐이다.

$q \ge 3$이면 $F$에 $0$도 $1$도 아닌 $\alpha$가 있다. 첫째 열만 $\alpha\mathbf{g}_1$로 바꾼 행렬 $G'$은 $G' = GP$이고, 여기서 $P$는 $I_k$의 $(1, 1)$ 성분을 $\alpha$로 바꾼 행렬이다. $P$의 열 $\alpha e_1, e_2, \dots, e_k$는 일차독립이므로(일차결합 $a_1\alpha e_1 + a_2 e_2 + \dots + a_k e_k$의 $j$번째 좌표는 $j = 1$이면 $a_1\alpha$, $j \ge 2$이면 $a_j$이고, $\alpha \ne 0$이다) 체 위의 가역행렬의 (4)에 의해 $P$는 가역이고, (4)에 의해 $G'$은 $C$의 생성 행렬이다. $\alpha\mathbf{g}_1 = \mathbf{g}_1$이면 $(\alpha - 1)\mathbf{g}_1 = 0$이고 $\alpha - 1 \ne 0$이므로 [[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (ii)에 의해 $\mathbf{g}_1 = 0$이 되어 모순이다. 따라서 $G' \ne G$이다.

$k \ge 2$이면 첫째 열만 $\mathbf{g}_1 + \mathbf{g}_2$로 바꾼 행렬 $G'$은 $G' = GP$이고, 여기서 $P$는 $I_k$의 $(2, 1)$ 성분을 $1$로 바꾼 행렬이다. $P$의 열 $e_1 + e_2, e_2, \dots, e_k$는 일차독립이므로(일차결합 $a_1(e_1 + e_2) + a_2 e_2 + \dots + a_k e_k$의 첫째 좌표는 $a_1$, 둘째 좌표는 $a_1 + a_2$, $j \ge 3$번째 좌표는 $a_j$이다) $P$는 가역이고, $G'$은 $C$의 생성 행렬이다. $\mathbf{g}_2 \ne 0$이므로 $\mathbf{g}_1 + \mathbf{g}_2 \ne \mathbf{g}_1$이고 $G' \ne G$이다.

어느 경우든 (3)에 의해 생성 행렬 $G$가 있으므로, $q = 2$이고 $k = 1$이 아니면 생성 행렬이 둘 이상이다.
:::

## 예시와 반례

단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 쓰고, $\mathbb{Z}_p$의 원소 $[0], [1], \dots$을 $0, 1, \dots$로 줄여 씁니다.

:::example[위 세 행이 단위행렬이 아닌 이진 생성 행렬]
$F = \mathbb{Z}_2$에서
$$
G = \begin{pmatrix}
1 & 0 & 0 \\ 1 & 1 & 0 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1
\end{pmatrix}
$$
의 세 열은 일차독립입니다. $Gx = 0$이면 첫째 행에서 $x_1 = 0$, 둘째 행에서 $x_1 + x_2 = 0$이므로 $x_2 = 0$, 셋째 행에서 $x_3 = 0$이기 때문입니다. (1)에 의해 $G$는 차원 $3$인 선형 부호 $C = \operatorname{Ran} T_G$의 생성 행렬이고, (2)에 의해 여덟 정보가 서로 다른 여덟 부호어로 갑니다:
$$
\begin{aligned}
&000 \to 000000, \ 001 \to 001111, \\
&010 \to 011110, \ 011 \to 010001, \\
&100 \to 111100, \ 101 \to 110011, \\
&110 \to 100010, \ 111 \to 101101.
\end{aligned}
$$
여기서 화살표는 정보 $x$와 부호어 $Gx$의 짝을 적은 것입니다.
:::

:::example[원소가 셋인 체 위의 두 생성 행렬]
$F = \mathbb{Z}_3$에서 열이 $1011$, $0112$인 $4 \times 2$ 행렬 $G$와 열이 $1011$, $1120$인 $G'$은 같은 선형 부호의 생성 행렬입니다. $1120 = 1011 + 0112$이므로
$$
G' = GP, \qquad P = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}
$$
이고, $P$의 두 열 $(1, 0)$, $(1, 1)$은 일차독립이어서 $P$는 가역입니다. (4)에 의해 $G'$도 생성 행렬입니다. 정보 $(0, 1)$은 $G$로는 $0112$로, $G'$으로는 $1120$으로 갑니다.
:::

:::counterexample[열이 일차종속인 이진 행렬]
$F = \mathbb{Z}_2$에서 열이 $110$, $011$, $101$인 $3 \times 3$ 행렬 $G$는 $\operatorname{Ran} T_G$의 생성 행렬이 아닙니다. 세 열의 합이 $000$이므로 $G(1, 1, 1) = 000$이고, (1)에 의해 $T_G$는 단사가 아닙니다. 실제로 $\operatorname{Ran} T_G = \{000, 011, 101, 110\}$은 부호어가 $4 = 2^2$개이어서 차원이 $2$이고, 정보 $8$개가 부호어 $4$개로 가므로 부호화 함수가 되지 못합니다.
:::

## 확인 질문

:::check[이진 선형 부호 $\{000, 111\}$의 생성 행렬은 몇 개인가?]
하나입니다. 이 선형 부호는 원소가 둘인 체 위의 차원 $1$인 선형 부호이므로 (5)에 의해 생성 행렬이 하나뿐이고, 그것은 열이 $111$인 $3 \times 1$ 행렬입니다.
:::

:::check[$F = \mathbb{Z}_3$ 위의 선형 부호 $\{000, 111, 222\}$의 생성 행렬은 몇 개인가?]
둘입니다. 생성 행렬의 열은 $0$이 아닌 부호어 하나이고, 그런 부호어는 $111$과 $222$입니다. (5)에 의해 하나뿐이 아니라는 것과 맞습니다.
:::
