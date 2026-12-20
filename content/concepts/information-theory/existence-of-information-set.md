---
title: 정보 자리가 있다
title_en: Existence of an Information Set
aliases: [정보 자리의 존재, 생성 행렬의 행으로 보는 정보 자리, existence of an information set, information sets and rows of a generator matrix]
kind: theorem
proof: full
field: information-theory
msc: ["94B05"]
level: undergrad
summary: 생성 행렬 G 의 행 가운데 순증가 함수 s 로 고른 k 개의 행으로 만든 정사각행렬 G_s 가 가역인 것은 정확히 그 행 번호의 집합이 정보 자리일 때이다. 생성 행렬의 열은 일차독립이므로 그런 s 가 늘 있고, 따라서 모든 선형 부호에는 정보 자리가 있다. 정보 자리에서 부호어를 되찾는 생성 행렬도 G 와 G_s 로 적을 수 있다.
requires: [set, function, finite-set, field, finite-sums-in-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, invertible-matrix-over-a-field, rank-of-transpose-over-a-field, linear-code, generator-matrix, information-set]
sources:
  - ref: judson-abstract-algebra
    loc: "8.3절 Parity-Check and Generator Matrices 첫 문단(canonical parity-check matrix 와 standard generator matrix), p.101; Theorem 8.25 뒤 문단(information bits), p.103; Theorem 8.26 과 그 증명, p.103; 8.2절 Example 8.20, p.100; 8.5절 Reading Question 4, p.109; 8.6절 Exercise 7, p.110; Exercise 26(b)(c), p.112"
    checked: original
    note: "출처는 ℤ₂ 에서 위 n − m 행이 I_{n−m} 인 standard generator matrix G 로 처음 n − m 비트를 information bits 라 부르고, Theorem 8.26 의 증명은 G(x − y) 의 처음 k 좌표가 '단위행렬 I_k 부분이 정하므로' x − y 의 좌표 그대로라는 것으로 Gx = Gy 이면 x = y 임을 보인다. 이 항목의 (1)은 그 좌표 읽기를 아무 순증가 함수 s 로 고른 행으로 넓힌 것이고, (2)는 G_s 가 I_k 인 경우에 출처의 그 관찰이 된다. 정보 자리가 늘 있다는 (3)과 G_s 의 가역성 판정 (2)는 출처에 없다(검색어 'information set', 'information position', 'information bit', 'systematic', 'permut' 로 8장과 22장을 찾았고, 8.6절 연습문제 1–26 을 읽었다). 출처의 정리들은 표준형을 처음부터 가정한다. 표준형이 아닌 행렬로 정한 선형 부호는 8.2절 Example 8.20(p.100)과 8.5절 Reading Question 4(p.109)의 H, Exercise 7 이 null space 의 생성 행렬을 '꼭 standard generator matrix 가 아니어도 된다' 며 구하라고 하는 것, Exercise 26 의 해밍 부호(i 번째 열이 i 의 이진 표기)에 나오고, Exercise 26(c) 는 그 부호의 check positions 와 information positions 를 묻는다. 증명은 체 위의 행렬과 전치의 계수의 (3)으로 이 사이트가 썼다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
선형 부호와 그 차원은 [[linear-code|선형 부호]]의 것, 생성 행렬은 [[generator-matrix|생성 행렬]]의 것, 정보 자리는 [[information-set|정보 자리]]의 것이다. $M_{m \times n}(F)$, 성분, 행, $I_k$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고 행렬의 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것이며, 가역과 역행렬은 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 것이다. 순증가 함수와 기저는 [[basis-over-a-field|체 위의 기저와 좌표]]의 것이다.

아래에서 $F$는 유한체, $n$과 $k$는 자연수이다. $G \in M_{n \times k}(F)$의 $(j, l)$ 성분을 $g_{j,l}$로 쓴다. 순증가인 $s : \{1, \dots, k\} \to \{1, \dots, n\}$에 대하여, 모든 $i, l \in \{1, \dots, k\}$에서 $(i, l)$ 성분이 $g_{s(i), l}$인 $k \times k$ 행렬, 곧 $i$번째 행이 $G$의 $s(i)$번째 행인 행렬을 이 항목에서 $G_s$로 쓰고, $J_s = \{s(1), \dots, s(k)\}$로 쓴다. [[information-set|정보 자리]]의 (1)의 (ii)에 의해 $J_s$는 원소를 $k$개 갖는다.

1. (고른 행으로 읽는 좌표) $G \in M_{n \times k}(F)$이고 $s : \{1, \dots, k\} \to \{1, \dots, n\}$가 순증가라 하자.
   - (i) 모든 $y \in F^k$와 $i \in \{1, \dots, k\}$에서 $(Gy)_{s(i)} = (G_s y)_i$이다.
   - (ii) 모든 $P \in M_{k \times k}(F)$에서 $(GP)_s = G_s P$이다.
2. (정보 자리의 판정) $C$가 $F$ 위의 길이 $n$인 선형 부호로서 차원이 $k$이고, $G$가 $C$의 생성 행렬이며, $s : \{1, \dots, k\} \to \{1, \dots, n\}$가 순증가라 하자. 다음 셋은 서로 같다.
   - (가) $J_s$는 $C$의 정보 자리이다.
   - (나) $G_s$는 가역이다.
   - (다) $G$의 $s(1), \dots, s(k)$번째 행은 $F^k$의 기저이다.
3. (존재) $F$ 위의 길이 $n$인 모든 선형 부호에는 정보 자리가 있다. 더 자세히, 차원 $k$가 $1$ 이상인 선형 부호 $C$의 생성 행렬 $G$마다, $G_s$가 가역인 순증가 함수 $s : \{1, \dots, k\} \to \{1, \dots, n\}$가 있다.
4. (정보 자리에서 부호어 되찾기) (2)의 상황에서 $G_s$가 가역이라 하고 $G' = G G_s^{-1}$로 두자. 그러면 $G'$은 $C$의 생성 행렬이고 $G'_s = I_k$이다. 또 모든 $u \in F^k$에 대하여, 모든 $i \in \{1, \dots, k\}$에서 $c_{s(i)} = u_i$인 $c \in C$는 $c = G'u$ 하나뿐이다.
:::

:::english
For $G \in M_{n \times k}(F)$ and strictly increasing $s : \{1, \dots, k\} \to \{1, \dots, n\}$, let $G_s$ be the $k \times k$ matrix whose $i$-th row is the $s(i)$-th row of $G$, and $J_s = \{s(1), \dots, s(k)\}$.

1. (Reading coordinates) $(Gy)_{s(i)} = (G_s y)_i$ for all $y \in F^k$, and $(GP)_s = G_s P$ for all $P \in M_{k \times k}(F)$.
2. (Criterion) If $G$ is a generator matrix of a linear code $C$ of dimension $k$, the following are equivalent: (a) $J_s$ is an information set of $C$; (b) $G_s$ is invertible; (c) the $s(1)$-th, …, $s(k)$-th rows of $G$ form a basis of $F^k$.
3. (Existence) Every linear code over $F$ has an information set. More precisely, for every generator matrix $G$ of a linear code of dimension $k \ge 1$ there is a strictly increasing $s$ with $G_s$ invertible.
4. (Recovering codewords) If $G_s$ is invertible and $G' = G G_s^{-1}$, then $G'$ is a generator matrix of $C$ with $G'_s = I_k$, and for every $u \in F^k$ the only $c \in C$ with $c_{s(i)} = u_i$ for all $i$ is $c = G'u$.
:::

## 직관

생성 행렬 $G$로 메시지 $y$를 부호어 $Gy$로 바꿀 때, 부호어의 $s(i)$번째 좌표는 $G$의 $s(i)$번째 행과 $y$로 계산됩니다((1)). 그러니 고른 자리 $k$개의 값만 보면 $G_s y$가 보이고, 그 자리가 정보 자리라는 것은 $G_s y$에서 $y$를 되찾을 수 있다는 것, 곧 $G_s$가 가역이라는 것입니다((2)).

$G$의 열 $k$개는 일차독립이므로 $G$의 계수는 $k$이고, 전치의 계수도 $k$입니다. 그래서 $n$개의 행 가운데 $k$개를 골라 $F^k$의 기저를 만들 수 있고, 그 행 번호가 정보 자리입니다((3)). 어떤 행을 골라야 하는지는 부호에 따라 다르고, 정보 자리가 하나뿐일 까닭도 없습니다.

$G_s$가 가역이면 $G$의 오른쪽에 $G_s^{-1}$을 곱한 $G'$도 같은 선형 부호의 생성 행렬인데, 이번에는 고른 자리에서 단위행렬처럼 보입니다((4)). 그 자리에 적고 싶은 값 $u$를 그대로 넣으면 $G'u$가 그 값을 정보 자리에 갖는 부호어입니다.

## 증명

:::idea
(1)은 곱의 성분이다. (2)는 $Gy$가 부호어 전체를 한 번씩 지나므로 "정보 자리에서 모두 $0$이면 $0$"이 "$G_s y = 0$이면 $y = 0$"이 된다는 것이다. (3)은 열이 일차독립인 행렬에서 가역인 정사각 부분을 행으로 고를 수 있다는 것이다.
:::

:::proof
**(1)의 증명.** (i) [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 정의에 의해
$$
(Gy)_{s(i)} = \sum_{l=1}^{k} g_{s(i), l}\, y_l
$$
이고, $G_s$의 $(i, l)$ 성분이 $g_{s(i), l}$이므로 이것은 $(G_s y)_i$이다.

(ii) $GP$의 $(s(i), l)$ 성분은 $\sum_{m=1}^{k} g_{s(i), m}\, p_{m, l}$이고, 이것은 $G_s P$의 $(i, l)$ 성분이다. $(GP)_s$의 $(i, l)$ 성분은 정의에 의해 $GP$의 $(s(i), l)$ 성분이므로 두 행렬은 같다.

**(2)의 증명.** (가)와 (나)가 같다는 것: [[information-set|정보 자리]]의 (3)에 의해 (가)는 "$c \in C$이고 모든 $i$에서 $c_{s(i)} = 0$이면 $c = 0$"과 같다. [[generator-matrix|생성 행렬]]의 (2)에 의해 $C = \{Gy : y \in F^k\}$이고, $Gy = 0$인 것은 정확히 $y = 0$일 때이다. (1)의 (i)에 의해 $c = Gy$의 $s(i)$번째 좌표는 $(G_s y)_i$이므로 "모든 $i$에서 $c_{s(i)} = 0$"은 $G_s y = 0$과 같다([[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 (i)). 따라서 (가)는 "$y \in F^k$이고 $G_s y = 0$이면 $y = 0$"과 같고, $G_s$가 정사각행렬이므로 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)에 의해 이것은 (나)와 같다.

(나)와 (다)가 같다는 것: $G$의 열은 일차독립이므로 [[rank-of-transpose-over-a-field|체 위의 행렬과 전치의 계수]]의 (3)을 $m = n$, 열의 개수 $k$인 $G$에 쓸 수 있다. 그 (3)의 마지막 문장에 의해, $i$번째 행이 $G$의 $s(i)$번째 행인 $k \times k$ 행렬, 곧 $G_s$가 가역인 것은 정확히 그 행들이 $F^k$의 기저일 때이다.

**(3)의 증명.** 차원이 $0$인 선형 부호는 정보 자리의 (4)의 (i)에 의해 정보 자리 $\emptyset$을 갖는다. 차원 $k \ge 1$인 선형 부호 $C$에는 생성 행렬의 (3)에 의해 생성 행렬 $G$가 있다. 생성 행렬의 정의에 의해 $G$의 열은 일차독립이므로, 체 위의 행렬과 전치의 계수의 (3)의 (가)에서 (바)를 얻는다: 순증가인 $s : \{1, \dots, k\} \to \{1, \dots, n\}$가 있어 $i$번째 행이 $G$의 $s(i)$번째 행인 $k \times k$ 행렬, 곧 $G_s$가 가역이다. (2)에 의해 $J_s$는 $C$의 정보 자리이다.

**(4)의 증명.** $G_s^{-1}$은 가역이므로 생성 행렬의 (4)에 의해 $G' = G G_s^{-1}$은 $C$의 생성 행렬이다. (1)의 (ii)에 의해 $G'_s = G_s G_s^{-1} = I_k$이다. $u \in F^k$이면 $G'u \in C$이고, (1)의 (i)를 $G'$에 쓰면 $(G'u)_{s(i)} = (I_k u)_i = u_i$이다. (2)에 의해 $J_s$는 정보 자리이므로, 정보 자리의 (3)의 (나)에 의해 모든 $i$에서 $c_{s(i)} = u_i$인 $c \in C$는 하나뿐이고 그것은 $G'u$이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$의 원소 $[0], [1], \dots$을 $0, 1, \dots$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[행이 넷인 이진 생성 행렬의 정보 자리]
$F = \mathbb{Z}_2$에서
$$
G = \begin{pmatrix} 0 & 1 \\ 1 & 0 \\ 1 & 1 \\ 0 & 1 \end{pmatrix}
$$
의 열은 일차독립이므로 $G$는 $C = \{0000, 0110, 1011, 1101\}$의 생성 행렬입니다. 원소가 둘인 자리의 집합 여섯 개 가운데 $\{1, 4\}$만 정보 자리가 아닙니다. 첫째 행과 넷째 행이 $(0, 1)$로 같아서 그 둘로 만든 $2 \times 2$ 행렬은 가역이 아니고, 실제로 부호어 $0110$은 첫째와 넷째 자리가 모두 $0$입니다. 나머지 다섯 쌍에서는 두 행이 $(0, 1)$, $(1, 0)$, $(1, 1)$ 가운데 서로 다른 둘이므로 가역입니다.
:::

:::example[정보 자리에서 단위행렬이 되게 바꾸기]
바로 앞 예시에서 $s(1) = 1$, $s(2) = 2$로 두면
$$
G_s = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}
$$
은 가역이고 $G_s^{-1} = G_s$입니다. (4)의 $G' = G G_s^{-1}$은 $G$의 두 열을 맞바꾼 행렬로, 행이 차례로 $(1, 0)$, $(0, 1)$, $(1, 1)$, $(1, 0)$입니다. $G'_s = I_2$이고, 예를 들어 처음 두 자리에 $10$을 적은 부호어는 $G'$의 첫째 열 $1011$입니다.
:::

:::counterexample[정보 자리가 아닌 행 번호]
(2)에서 행 번호의 개수가 $k$라는 것만으로는 부족합니다. 첫 예시의 $\{1, 4\}$처럼 같은 행 둘을 고르면 $G_s$가 가역이 아니고, 그 자리의 값을 $10$으로 주는 부호어도 없습니다. 부호어의 첫째와 넷째 좌표는 늘 같기 때문입니다.
:::

## 확인 질문

:::check[$F = \mathbb{Z}_2$, $n = 3$, $k = 2$이고 생성 행렬의 행이 차례로 $(1, 0)$, $(1, 0)$, $(0, 1)$이면 정보 자리는 무엇인가?]
(2)에 의해 고른 두 행이 $F^2$의 기저인 쌍을 찾으면 됩니다. $\{1, 3\}$과 $\{2, 3\}$은 두 행이 $(1, 0)$, $(0, 1)$이므로 정보 자리이고, $\{1, 2\}$는 같은 두 행이라 정보 자리가 아닙니다.
:::

:::check[(3)의 증명에서 차원이 $0$인 선형 부호를 따로 다루는 까닭은 무엇인가?]
차원이 $0$인 선형 부호 $\{0\}$에는 생성 행렬을 정하지 않기 때문입니다. 그 경우는 [[information-set|정보 자리]]의 (4)의 (i)이 정보 자리 $\emptyset$을 줍니다.
:::
