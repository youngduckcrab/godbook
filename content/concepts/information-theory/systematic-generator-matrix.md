---
title: 표준형 생성 행렬
title_en: Standard Generator Matrix
aliases: [생성 행렬의 표준형, standard generator matrix, systematic generator matrix, generator matrix in standard form]
kind: definition
field: information-theory
msc: ["94B05"]
level: undergrad
summary: 차원 k 인 선형 부호의 생성 행렬 가운데 처음 k 개의 행이 단위행렬 I_k 를 이루는 것을 표준형 생성 행렬이라 한다. 그 꼴은 I_k 와 A 를 위아래로 붙인 행렬이고, 메시지의 k 개 좌표가 부호어의 앞 k 자리에 그대로 나타난다. 표준형 생성 행렬은 처음 k 자리가 정보 자리일 때만 있고, 있으면 하나뿐이다.
requires: [set, function, finite-set, field, finite-sums-in-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, invertible-matrix-over-a-field, linear-code, generator-matrix, parity-check-matrix, information-set, existence-of-information-set]
sources:
  - ref: judson-abstract-algebra
    loc: "8.3절 Parity-Check and Generator Matrices 첫 문단(standard generator matrix 의 정의), p.101; Example 8.23 과 Table 8.24, p.101–102; Theorem 8.26 과 그 증명, p.103; Theorem 8.25 뒤 문단, p.103; 8.6절 Exercises 7, 11, 22, p.110–112; 부록 B 힌트 8.6.7, p.324"
    checked: original
    note: "출처는 ℤ₂ 에서 canonical parity-check matrix H = (A | I_m) 마다 위 n − m 행이 I_{n−m} 이고 아래가 A 인 n × (n − m) 행렬을 standard generator matrix 라 부르고(8.3절 첫 문단), Theorem 8.26 은 n × k standard generator matrix G 가 정하는 {Gx} 가 (n, k)-block code 이자 group code 라는 것을, 'G(x − y) 의 처음 k 좌표는 I_k 부분이 정하므로 x₁ − y₁, …, x_k − y_k' 라는 것으로 보인다. 출처의 정의는 검사 행렬에서 출발하고, 이 항목은 일반 유한체 위의 생성 행렬 가운데 처음 k 행이 I_k 인 것으로 정의한다. 표준형 생성 행렬이 있을 조건 (4)와 그 유일성은 출처에 없다(검색어 'standard generator', 'unique', 'information position', 'systematic' 로 8장을 찾았고, 8.6절 연습문제 1–26 을 읽었다). Exercise 7 은 생성 행렬이 '꼭 standard generator matrix 가 아니어도 된다' 며 구하고 그것이 하나뿐인지 묻고, Exercise 11 과 22 는 주어진 canonical parity-check matrix 에 대응하는 standard generator matrix 를 구하라고 한다. (3)의 성분 꼴 (Gx)_{k+j} = Σ a_{j,l} x_l 은 Example 8.23 의 연립방정식에서 x₄, x₅, x₆ 이 x₁, x₂, x₃ 으로 정해지는 것과 같은 발상이다. 확인 질문 '표준형 생성 행렬 $G$로 부호화한 단어 $Gx$에서 메시지 $x$를 어떻게 읽는가?' 의 답은 Theorem 8.25 뒤 문단(p.103)이 처음 n − m 비트를 information bits 라 부르는 것과 같다. 부록 B 의 힌트 8.6.7(p.324)이 Exercise 7 (a)의 null space 로 적는 (00000) (00101) (10011) (10110) 은 둘째 좌표가 늘 0 이어서 앞 두 자리가 정보 자리가 아니고, 반례 '표준형 생성 행렬이 없는 이진 선형 부호' 와 같은 현상을 보인다. 그 힌트가 주는 생성 행렬도 위 두 행이 단위행렬이 아니다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
선형 부호와 그 차원은 [[linear-code|선형 부호]]의 것, 생성 행렬은 [[generator-matrix|생성 행렬]]의 것, 정보 자리는 [[information-set|정보 자리]]의 것이고, $G_s$는 [[existence-of-information-set|정보 자리가 있다]]의 것이다. $M_{m \times n}(F)$, 성분, 행, 열, $I_k$, $e_l$은 [[matrix-over-a-ring|환 위의 행렬]]의 것, 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것, 가역은 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 것이고, 위아래로 붙인 행렬은 [[parity-check-matrix|검사 행렬]]의 (6)의 것이다.

**표준형 생성 행렬.** $F$가 유한체, $n$과 $k$가 $1 \le k \le n$인 정수이고, $C$가 $F$ 위의 길이 $n$인 선형 부호로서 차원이 $k$라 하자. $C$의 생성 행렬 $G \in M_{n \times k}(F)$의 $i$번째 행이 모든 $i \in \{1, \dots, k\}$에서 $I_k$의 $i$번째 행일 때, 곧 $i, l \in \{1, \dots, k\}$이면 $g_{i,l}$이 $i = l$일 때 $1$이고 $i \ne l$일 때 $0$일 때, $G$를 $C$의 **표준형 생성 행렬**(standard generator matrix)이라 한다. 차원이 $0$인 선형 부호에는 생성 행렬을 정하지 않으므로 표준형 생성 행렬도 정하지 않는다.

다음이 성립한다. 아래에서 $F$는 유한체, $n$과 $k$는 $1 \le k \le n$인 정수, $C$는 $F$ 위의 길이 $n$이고 차원이 $k$인 선형 부호이다.

1. (꼴) $k < n$이면, $G \in M_{n \times k}(F)$의 처음 $k$개의 행이 $I_k$의 행인 것은 정확히 $G$가 $I_k$와 어떤 $A \in M_{(n-k) \times k}(F)$를 위아래로 붙인 행렬일 때이다. 이때 $A$는 $j$번째 행이 $G$의 $(k + j)$번째 행인 행렬로 하나로 정해진다. $k = n$이면 처음 $n$개의 행이 $I_n$의 행인 $n \times n$ 행렬은 $I_n$뿐이다.
2. (어떤 행렬이 표준형 생성 행렬인가) $k < n$이고 $A \in M_{(n-k) \times k}(F)$이면, $I_k$와 $A$를 위아래로 붙인 행렬 $G$의 열은 일차독립이고, $G$는 차원이 $k$인 선형 부호 $\operatorname{Ran} T_G$의 표준형 생성 행렬이다. $I_n$은 $F^n$의 표준형 생성 행렬이다.
3. (부호화의 성분) $k < n$이고 $G$가 $I_k$와 $A$를 위아래로 붙인 행렬이며 $A$의 $(j, l)$ 성분이 $a_{j,l}$이라 하자. $x \in F^k$이면 $1 \le i \le k$인 모든 $i$에서 $(Gx)_i = x_i$이고, $1 \le j \le n - k$인 모든 $j$에서
   $$
   (Gx)_{k+j} = \sum_{l=1}^{k} a_{j,l}\, x_l
   $$
   이다. 따라서 $\operatorname{Ran} T_G$의 원소는 정확히, 처음 $k$개의 좌표 $x_1, \dots, x_k$가 아무것이고 $(k + j)$번째 좌표가 $\sum_{l=1}^{k} a_{j,l}\, x_l$인 단어이다.
4. (존재와 유일)
   - (i) $C$에 표준형 생성 행렬이 있는 것은 정확히 $\{1, \dots, k\}$가 $C$의 정보 자리일 때이다.
   - (ii) $C$의 표준형 생성 행렬은 많아야 하나이다.
   - (iii) $\{1, \dots, k\}$가 $C$의 정보 자리이고 $G'$이 $C$의 생성 행렬이면, $G'$의 처음 $k$개의 행으로 만든 $k \times k$ 행렬 $M$은 가역이고 $G' M^{-1}$이 $C$의 표준형 생성 행렬이다.
:::

:::english
**Standard generator matrix.** Let $1 \le k \le n$ and let $C$ be a linear code of length $n$ and dimension $k$ over a finite field $F$. A generator matrix $G$ of $C$ whose first $k$ rows are the rows of $I_k$ is called a **standard generator matrix** of $C$. None is defined for the code $\{0\}$.

1. (Shape) For $k < n$, the first $k$ rows of $G$ are those of $I_k$ exactly when $G$ is $I_k$ stacked on top of some $A \in M_{(n-k) \times k}(F)$, and $A$ is unique. For $k = n$ the only such matrix is $I_n$.
2. (Which matrices) For every $A$, the stacked matrix $G$ has independent columns and is the standard generator matrix of $\operatorname{Ran} T_G$, of dimension $k$. $I_n$ is the standard generator matrix of $F^n$.
3. (Encoding) $(Gx)_i = x_i$ for $i \le k$ and $(Gx)_{k+j} = \sum_{l} a_{j,l} x_l$.
4. (Existence and uniqueness) $C$ has a standard generator matrix exactly when $\{1, \dots, k\}$ is an information set of $C$; it has at most one; and if $\{1, \dots, k\}$ is an information set and $G'$ is any generator matrix, the matrix $M$ formed by the first $k$ rows of $G'$ is invertible and $G' M^{-1}$ is the standard generator matrix.
:::

## 직관

표준형 생성 행렬로 부호화하면 메시지가 부호어의 앞 $k$자리에 그대로 실리고, 뒤의 $n - k$자리에 메시지로 계산한 검사 값이 붙습니다((3)). 받은 단어에 오류가 없으면 앞 $k$자리를 읽는 것만으로 메시지가 나오니, 부호화와 복호화가 모두 간단해집니다.

그런데 모든 선형 부호에 이런 생성 행렬이 있지는 않습니다. 앞 $k$자리에 메시지를 그대로 실으려면 앞 $k$자리의 값마다 부호어가 정확히 하나여야 하고, 이것이 바로 $\{1, \dots, k\}$가 정보 자리라는 조건입니다((4)의 (i)). 정보 자리는 늘 있지만 그것이 앞 $k$자리라는 보장은 없습니다. 이 사이트는 좌표의 순서를 바꾸지 않으므로, 앞 $k$자리가 정보 자리가 아니면 그 선형 부호에는 표준형 생성 행렬이 없습니다.

앞 $k$자리가 정보 자리이면, 아무 생성 행렬 $G'$을 가져와 앞 $k$개의 행으로 만든 가역행렬 $M$의 역을 오른쪽에 곱하면 됩니다((4)의 (iii)). 오른쪽에 가역행렬을 곱하는 것은 같은 선형 부호의 기저를 바꾸는 일이므로 부호어 전체는 그대로입니다.

## 증명

:::idea
(1)은 위아래로 붙인 행렬의 정의이고, (2)와 (3)은 그 열의 일차독립과 곱의 성분이다. (4)는 [[existence-of-information-set|정보 자리가 있다]]를 $s(i) = i$인 순증가 함수에 쓴 것이다.
:::

:::proof
아래에서 $s : \{1, \dots, k\} \to \{1, \dots, n\}$는 $s(i) = i$로 정한 함수이다. $i < j$이면 $s(i) < s(j)$이므로 $s$는 순증가이고, $J_s = \{1, \dots, k\}$이며, $G \in M_{n \times k}(F)$이면 $G_s$는 $G$의 처음 $k$개의 행으로 만든 $k \times k$ 행렬이다. 따라서 $G$의 처음 $k$개의 행이 $I_k$의 행인 것은 정확히 $G_s = I_k$일 때이다.

**(1)의 증명.** $k < n$이라 하자. $G$의 처음 $k$개의 행이 $I_k$의 행이면, $j$번째 행이 $G$의 $(k + j)$번째 행인 $A \in M_{(n-k) \times k}(F)$를 [[matrix-over-a-ring|환 위의 행렬]]의 (3)으로 정할 수 있고, [[parity-check-matrix|검사 행렬]]의 (6)의 위아래로 붙인 행렬의 정의에 의해 $I_k$와 $A$를 위아래로 붙인 행렬의 행은 차례로 $G$의 행과 같으므로 그 행렬은 $G$이다. 거꾸로 $G$가 $I_k$와 $A$를 위아래로 붙인 행렬이면, 같은 정의에 의해 $G$의 $j$번째 행($j \le k$)은 $I_k$의 $j$번째 행이고 $(k + j)$번째 행은 $A$의 $j$번째 행이다. 뒤의 것에서 $A$의 행이 모두 $G$로 정해지므로 $A$는 하나뿐이다. $k = n$이면 처음 $n$개의 행이 곧 모든 행이므로 그런 행렬은 행이 모두 $I_n$의 행인 $I_n$뿐이다.

**(2)의 증명.** $k < n$이면 검사 행렬의 (6)의 (iii)에 의해 $G$의 열은 일차독립이다. [[generator-matrix|생성 행렬]]의 (1)에 의해 $G$는 $\operatorname{Ran} T_G$의 생성 행렬이고 $\operatorname{Ran} T_G$의 차원은 $k$이다. (1)에 의해 $G$의 처음 $k$개의 행은 $I_k$의 행이므로 $G$는 표준형 생성 행렬이다. $I_n$의 열은 표준기저 $e_1, \dots, e_n$이므로([[basis-over-a-field|체 위의 기저와 좌표]]의 (4)) 일차독립이고, $I_n x = x$이므로 $\operatorname{Ran} T_{I_n} = F^n$이다. 따라서 $I_n$은 $F^n$의 생성 행렬이고, 그 행은 $I_n$의 행이다.

**(3)의 증명.** [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 정의에 의해 $(Gx)_i = \sum_{l=1}^{k} g_{i,l}\, x_l$이다. $i \le k$이면 $g_{i,l}$은 $l = i$에서만 $1$이고 나머지에서 $0$이므로, [[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (v)에 의해 이 합은 $1 \cdot x_i = x_i$이다. $i = k + j$이면 (1)에 의해 $g_{k+j, l} = a_{j,l}$이므로 둘째 등식이 나온다.

마지막 문장: $\operatorname{Ran} T_G = \{Gx : x \in F^k\}$이므로 그 원소는 위의 꼴이다. 거꾸로 $y \in F^n$의 $(k + j)$번째 좌표가 모든 $j$에서 $\sum_{l=1}^{k} a_{j,l}\, y_l$이면, $x = (y_1, \dots, y_k)$에 대하여 $Gx$와 $y$는 모든 좌표가 같으므로 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 (i)에 의해 $y = Gx \in \operatorname{Ran} T_G$이다.

**(4)의 증명.** (i) $G$가 $C$의 표준형 생성 행렬이면 $G_s = I_k$는 가역이므로, [[existence-of-information-set|정보 자리가 있다]]의 (2)에 의해 $J_s = \{1, \dots, k\}$는 정보 자리이다. 거꾸로 $\{1, \dots, k\}$가 정보 자리라 하자. 생성 행렬의 (3)에 의해 $C$에는 생성 행렬 $G'$이 있다. 정보 자리가 있다의 (2)에 의해 $M = G'_s$는 가역이고, 그 (4)에 의해 $G' M^{-1}$은 $C$의 생성 행렬로서 $(G' M^{-1})_s = I_k$이다. 곧 $G' M^{-1}$은 표준형 생성 행렬이다. 이것은 (iii)의 증명이기도 하다.

(ii) $G_1$, $G_2$가 $C$의 표준형 생성 행렬이면 생성 행렬의 (4)에 의해 $G_2 = G_1 P$인 가역행렬 $P \in M_{k \times k}(F)$가 있다. 정보 자리가 있다의 (1)의 (ii)에 의해 $(G_2)_s = (G_1)_s P$이고, 두 쪽의 $(G_1)_s$, $(G_2)_s$는 모두 $I_k$이므로 $I_k = I_k P = P$이다. 따라서 $G_2 = G_1 I_k = G_1$이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$의 원소 $[0], [1], \dots$을 $0, 1, \dots$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[메시지가 앞 두 자리에 실리는 이진 선형 부호]
$F = \mathbb{Z}_2$, $n = 5$, $k = 2$에서 $A$의 행이 차례로 $(0, 1)$, $(1, 1)$, $(0, 1)$이면 $G$는 $I_2$와 $A$를 위아래로 붙인 $5 \times 2$ 행렬이고, (2)에 의해 $\operatorname{Ran} T_G$의 표준형 생성 행렬입니다. (3)에 의해 메시지 $x = (x_1, x_2)$의 부호어는
$$
(x_1,\ x_2,\ x_2,\ x_1 + x_2,\ x_2)
$$
이므로 부호어는 $00000$, $10010$, $01111$, $11101$입니다.
:::

:::example[생성 행렬을 표준형으로 바꾸기]
같은 선형 부호의 다른 생성 행렬로 열이 $11101$, $01111$인 $G'$을 봅시다. 앞 두 행으로 만든 행렬은
$$
M = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}
$$
이고, $\mathbb{Z}_2$에서 $M^2 = I_2$이므로 $M^{-1} = M$입니다. $G' M$의 첫째 열은 $G'$의 두 열의 합 $10010$이고 둘째 열은 $01111$이어서, 바로 앞 예시의 $G$와 같습니다. (4)의 (ii)에 의해 이 선형 부호의 표준형 생성 행렬은 이것 하나뿐입니다.
:::

:::counterexample[표준형 생성 행렬이 없는 이진 선형 부호]
$F = \mathbb{Z}_2$에서 $C = \{0000, 1100, 0011, 1111\}$은 차원이 $2$이지만, 부호어 $0011$이 앞 두 자리에서 $0$이므로 $\{1, 2\}$는 정보 자리가 아닙니다. (4)의 (i)에 의해 $C$에는 표준형 생성 행렬이 없습니다. 실제로 생성 행렬의 첫째 행과 둘째 행은 늘 같습니다. 모든 부호어의 첫째 좌표와 둘째 좌표가 같기 때문입니다.
:::

## 확인 질문

:::check[$k = n$이면 표준형 생성 행렬은 무엇인가?]
$k = n$이면 $C = F^n$이고, (1)과 (2)에 의해 표준형 생성 행렬은 $I_n$ 하나입니다. $\{1, \dots, n\}$은 $F^n$의 정보 자리이므로 (4)와도 맞습니다.
:::

:::check[표준형 생성 행렬 $G$로 부호화한 단어 $Gx$에서 메시지 $x$를 어떻게 읽는가?]
(3)에 의해 $Gx$의 처음 $k$개의 좌표가 차례로 $x_1, \dots, x_k$입니다.
:::
