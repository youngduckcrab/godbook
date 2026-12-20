---
title: 표준형 검사 행렬
title_en: Standard Parity-Check Matrix
aliases: [검사 행렬의 표준형, 표준형 생성 행렬과 표준형 검사 행렬, standard parity-check matrix, canonical parity-check matrix]
kind: theorem
proof: full
field: information-theory
msc: ["94B05"]
level: undergrad
summary: 차원 k 가 n 보다 작은 선형 부호의 검사 행렬 가운데 마지막 n − k 개의 열이 단위행렬을 이루는 것이 표준형 검사 행렬이다. 표준형 생성 행렬이 I_k 와 A 를 위아래로 붙인 행렬이면 (−A | I_{n−k}) 가 표준형 검사 행렬이고, 거꾸로 (B | I_{n−k}) 꼴의 행렬은 늘 어떤 선형 부호의 표준형 검사 행렬이다. 표준형 검사 행렬은 처음 k 자리가 정보 자리일 때만 있고, 있으면 하나뿐이다.
requires: [set, function, finite-set, field, finite-sums-in-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, integers-modulo-n, linear-code, generator-matrix, parity-check-matrix, information-set, systematic-generator-matrix]
sources:
  - ref: judson-abstract-algebra
    loc: "8.3절 Parity-Check and Generator Matrices 첫 문단(canonical parity-check matrix), p.101; Example 8.23, p.101–102; Theorem 8.25, p.103; Lemma 8.27 과 그 증명, p.103; Theorem 8.28 과 그 증명, p.103–104; Example 8.32, p.105; 8.4절 Example 8.35, p.106; 8.6절 Exercises 11, 22, 25(c), p.110–112"
    checked: original
    note: "출처는 ℤ₂ 위의 m × n 행렬(n > m)로서 마지막 m 개의 열이 I_m 인 것을 canonical parity-check matrix 라 부르고 H = (A | I_m) 로 쓴다. 이 항목의 표준형 검사 행렬은 일반 유한체에서 같은 꼴의 검사 행렬이다. Lemma 8.27 은 H = (A | I_m) 와 G = (I_{n−m} ; A) 에서 HG = 0 을 크로네커 델타로 쓴 성분 계산으로 보인다. 그 증명의 둘째 합(k = n − m + 1 부터 n 까지)에서 h_{ik} 를 δ_{i−(m−n),k} 로 적은 것은 δ_{i+(n−m),k} 와 같은 값이지만, g_{kj} 는 A 의 (k − (n − m), j) 성분인데 a_{kj} 로 적혀 있다. Theorem 8.28 은 y 가 G 가 생성하는 부호에 속하는 것이 정확히 Hy = 0 일 때임을 보이고, 그 증명의 첫 줄 'Gx = y for some x ∈ ℤ₂ᵐ' 의 x 는 증명의 뒤에서 쓰는 대로 ℤ₂^{n−m} 의 원소여야 한다. Theorem 8.25 는 null space 의 원소의 처음 n − m 비트가 임의이고 마지막 m 비트가 Hx = 0 으로 정해진다고 하고 증명을 연습으로 남긴다. 이 항목의 (1)의 성분 꼴은 그 진술을 일반 유한체에서 적은 것이고, (2)는 출처가 H 에서 G 를 만드는 방향을 일반 유한체의 (B | I_{n−k}) 와 (I_k ; −B) 로 적은 것이다. ℤ₂ 에서는 −A = A 이므로 (−A | I_{n−k}) 가 출처의 (A | I_m) 와 같다((4)). 표준형 검사 행렬이 있을 조건과 유일성 (3)은 출처에 없다(검색어 'canonical parity', 'unique', 'information position', 'standard generator' 로 8장을 찾았고, 8.6절 연습문제 1–26 을 읽었다). Exercise 11 은 주어진 행렬이 canonical parity-check matrix 인지 판정하고 대응하는 standard generator matrix 를 구하게 하고, Exercise 22 는 정보 자리가 셋, 일곱인 짝수 패리티 검사 부호의 canonical parity-check matrix 를, Exercise 25(c) 는 C 와 C^⊥ 의 standard generator matrix 와 parity-check matrix 를 구하게 한다. 예 '표준형 검사 행렬에서 부호어 읽기' 의 H 는 8.3절 Example 8.32(p.105) 의 H₁ 과 같은 크기, 같은 꼴(마지막 세 열이 I₃)이고 셋째 행만 다르다(H₁ 의 셋째 행은 11001). 같은 H 는 8.4절 Example 8.35(p.106)의 H 에서 첫째 열과 둘째 열을 바꾼 것이고, 부호어 11011 은 두 예에 함께 나온다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
선형 부호와 그 차원은 [[linear-code|선형 부호]]의 것, 생성 행렬은 [[generator-matrix|생성 행렬]]의 것, 검사 행렬과 옆으로 붙인 행렬 $(B \mid D)$, 위아래로 붙인 행렬은 [[parity-check-matrix|검사 행렬]]의 것, 정보 자리는 [[information-set|정보 자리]]의 것, 표준형 생성 행렬은 [[systematic-generator-matrix|표준형 생성 행렬]]의 것이다. $M_{m \times n}(F)$, 성분, 열, $I_k$, $e_j$, 영행렬 $O$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 곱과 행렬의 덧셈, $-A$(성분이 $-a_{j,l}$인 행렬)는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]와 환 위의 행렬의 것이며, $T_H$, $\operatorname{Ker}$, $\operatorname{Ran}$은 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다.

**표준형 검사 행렬.** $F$가 유한체, $n$과 $k$가 $1 \le k < n$인 정수이고, $C$가 $F$ 위의 길이 $n$인 선형 부호로서 차원이 $k$라 하자. $C$의 검사 행렬 $H \in M_{(n-k) \times n}(F)$의 $(k + j)$번째 열이 모든 $j \in \{1, \dots, n - k\}$에서 $I_{n-k}$의 $j$번째 열 $e_j$일 때, 곧 $H = (B \mid I_{n-k})$인 $B \in M_{(n-k) \times k}(F)$가 있을 때, $H$를 $C$의 **표준형 검사 행렬**(standard parity-check matrix)이라 한다. 이때 $B$는 $l$번째 열이 $H$의 $l$번째 열($l \le k$)인 행렬로 하나로 정해진다.

다음이 성립한다. 아래에서 $F$는 유한체, $n$과 $k$는 $1 \le k < n$인 정수이고, $C$는 $F$ 위의 길이 $n$이고 차원이 $k$인 선형 부호이다.

1. (표준형 생성 행렬에서 얻는 검사 행렬) $A \in M_{(n-k) \times k}(F)$이고 $I_k$와 $A$를 위아래로 붙인 행렬 $G$가 $C$의 표준형 생성 행렬이라 하자. 그러면 $H = (-A \mid I_{n-k})$는 $C$의 표준형 검사 행렬이고 $HG = O$이다. 또 $A$의 $(j, l)$ 성분을 $a_{j,l}$로 쓰면, $x \in F^n$에 대하여 $x \in C$인 것은 정확히
   $$
   x_{k+j} = \sum_{l=1}^{k} a_{j,l}\, x_l
   $$
   가 $1 \le j \le n - k$인 모든 $j$에서 성립할 때이다.
2. (표준형 검사 행렬에서 얻는 생성 행렬) $B \in M_{(n-k) \times k}(F)$이고 $H = (B \mid I_{n-k})$라 하자. 그러면 $\operatorname{Ker} T_H$는 $F$ 위의 길이 $n$이고 차원이 $k$인 선형 부호이고, $H$는 그 표준형 검사 행렬이며, $I_k$와 $-B$를 위아래로 붙인 행렬은 그 표준형 생성 행렬이다.
3. (존재와 유일) 다음 셋은 서로 같다.
   - (가) $C$에 표준형 검사 행렬이 있다.
   - (나) $C$에 표준형 생성 행렬이 있다.
   - (다) $\{1, \dots, k\}$는 $C$의 정보 자리이다.

   이때 $C$의 표준형 검사 행렬은 하나뿐이고, $C$의 표준형 생성 행렬이 $I_k$와 $A$를 위아래로 붙인 행렬이면 그것은 $(-A \mid I_{n-k})$이다.
4. (이진의 경우) $F = \mathbb{Z}_2$이면 $-A = A$이므로 (1)의 표준형 검사 행렬은 $(A \mid I_{n-k})$이다.
5. (차원이 $0$이거나 $n$인 경우) $k = 0$인 선형 부호 $\{0\}$에는 $I_n$이 검사 행렬이다. $k = n$인 선형 부호 $F^n$에는 검사 행렬이 없다. 두 경우 모두 표준형 검사 행렬은 정하지 않는다.
:::

:::english
**Standard parity-check matrix.** Let $1 \le k < n$ and $C$ a linear code of length $n$ and dimension $k$ over a finite field $F$. A parity-check matrix $H$ of $C$ whose last $n - k$ columns are those of $I_{n-k}$, i.e. $H = (B \mid I_{n-k})$, is called a **standard parity-check matrix** of $C$.

1. If $I_k$ stacked on $A$ is the standard generator matrix of $C$, then $H = (-A \mid I_{n-k})$ is a standard parity-check matrix of $C$, $HG = O$, and $x \in C$ exactly when $x_{k+j} = \sum_l a_{j,l} x_l$ for all $j$.
2. For every $B$, $\operatorname{Ker} T_{(B \mid I_{n-k})}$ is a linear code of dimension $k$ with standard parity-check matrix $(B \mid I_{n-k})$ and standard generator matrix $I_k$ stacked on $-B$.
3. $C$ has a standard parity-check matrix exactly when it has a standard generator matrix, exactly when $\{1, \dots, k\}$ is an information set; it is then unique and equals $(-A \mid I_{n-k})$.
4. Over $\mathbb{Z}_2$, $-A = A$.
5. $I_n$ is a parity-check matrix of $\{0\}$; $F^n$ has none.
:::

## 직관

표준형 생성 행렬로 만든 부호어는 앞 $k$자리에 메시지 $x_1, \dots, x_k$가 있고, $(k + j)$번째 자리에 $\sum_l a_{j,l} x_l$이 있습니다. 그러니 받은 단어가 부호어인지 보려면 각 $j$에서 "$(k + j)$번째 좌표에서 $\sum_l a_{j,l} x_l$을 뺀 값이 $0$인가"를 확인하면 됩니다. 이 검사 $n - k$개를 행으로 적은 것이 $(-A \mid I_{n-k})$입니다. 앞 $k$개의 열에는 $-a_{j,l}$이, 뒤에는 $(k + j)$번째 자리를 하나씩 집어내는 단위행렬이 옵니다.

거꾸로 아무 $B$로 $(B \mid I_{n-k})$를 만들면, 핵에 속하는 단어는 앞 $k$자리를 마음대로 정하면 뒤 자리가 $-B$로 정해지므로 표준형 생성 행렬 $I_k$, $-B$가 나옵니다((2)). 그래서 표준형 생성 행렬의 $A$와 표준형 검사 행렬의 $B$는 $B = -A$로 서로를 정하고, 둘 다 "앞 $k$자리가 정보 자리"라는 같은 조건에서만 있습니다((3)).

이진 부호에서는 $-1 = 1$이어서 부호를 신경 쓸 필요가 없고, $(A \mid I_{n-k})$라는 출처의 꼴이 됩니다. 원소가 셋 이상인 체에서는 $-A$의 부호를 빠뜨리면 검사 행렬이 되지 않습니다.

## 증명

:::idea
(1)과 (2)는 붙인 행렬의 곱 $(-A)I_k + I_{n-k}A = O$와, 검사 행렬의 (3)의 (ii)의 "크기가 맞고 일차독립이며 곱이 $O$이면 생성 행렬과 검사 행렬"이다. (3)은 (2)와 표준형 생성 행렬의 존재·유일성이다.
:::

:::proof
**(1)의 증명.** [[parity-check-matrix|검사 행렬]]의 (6)의 (ii)에 의해
$$
\begin{aligned}
HG &= (-A) I_k + I_{n-k} A \\
&= -A + A = O
\end{aligned}
$$
이다([[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (4)). 검사 행렬의 (6)의 (iii)에 의해 $G$의 열은 일차독립이고, $B = -A$로 두면 $H$의 행도 일차독립이다. $G \in M_{n \times k}(F)$, $H \in M_{(n-k) \times n}(F)$이고 $1 \le k < n$이므로 검사 행렬의 (3)의 (ii)에 의해 $\operatorname{Ran} T_G = \operatorname{Ker} T_H$이고 $H$는 이 선형 부호의 검사 행렬이다. [[generator-matrix|생성 행렬]]의 (2)에 의해 $\operatorname{Ran} T_G = C$이므로 $H$는 $C$의 검사 행렬이고, 옆으로 붙인 행렬의 정의에 의해 $H$의 $(k + j)$번째 열은 $I_{n-k}$의 $j$번째 열이므로 표준형 검사 행렬이다.

성분 꼴: 검사 행렬의 (1)에 의해 $x \in C$인 것은 정확히 $Hx = 0$일 때이다. $H$의 $(j, l)$ 성분은 $l \le k$이면 $-a_{j,l}$이고, $l = k + j'$($1 \le j' \le n - k$)이면 $j' = j$일 때 $1$, 아닐 때 $0$이다. [[finite-sums-in-a-ring|환의 유한 합]]의 (4)로 합을 $l \le k$와 $l > k$로 쪼개고, 뒤의 합에 (5)와 (6)의 (v)를 쓰면
$$
(Hx)_j = \sum_{l=1}^{k} (-a_{j,l})\, x_l + x_{k+j}
$$
이다. (6)의 (ii)에 의해 첫 합은 $-\sum_{l=1}^{k} a_{j,l}\, x_l$이므로, $(Hx)_j = 0$인 것은 정확히 $x_{k+j} = \sum_{l=1}^{k} a_{j,l}\, x_l$일 때이다. [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 (i)에 의해 $Hx = 0$은 모든 $j$에서 $(Hx)_j = 0$인 것과 같다.

**(2)의 증명.** $G$를 $I_k$와 $-B$를 위아래로 붙인 행렬이라 하자. 검사 행렬의 (6)의 (iii)에 의해 $G$의 열과 $H$의 행은 각각 일차독립이고, (6)의 (ii)에 의해
$$
\begin{aligned}
HG &= B I_k + I_{n-k}(-B) \\
&= B - B = O
\end{aligned}
$$
이다. 검사 행렬의 (3)의 (ii)에 의해 $\operatorname{Ran} T_G = \operatorname{Ker} T_H$이고, 이 선형 부호의 차원은 $k$이며, $G$는 그 생성 행렬, $H$는 그 검사 행렬이다. $G$의 처음 $k$개의 행은 $I_k$의 행이므로 $G$는 표준형 생성 행렬이고, $H$의 마지막 $n - k$개의 열은 $I_{n-k}$의 열이므로 $H$는 표준형 검사 행렬이다.

**(3)의 증명.** (나)와 (다)가 같다는 것은 [[systematic-generator-matrix|표준형 생성 행렬]]의 (4)의 (i)이다. (나)이면 (가)이다: 표준형 생성 행렬의 (1)에 의해 표준형 생성 행렬은 $I_k$와 어떤 $A$를 위아래로 붙인 행렬이고, (1)에 의해 $(-A \mid I_{n-k})$가 표준형 검사 행렬이다. (가)이면 (나)이다: $H = (B \mid I_{n-k})$가 $C$의 표준형 검사 행렬이면 $C = \operatorname{Ker} T_H$이고, (2)에 의해 $C$에는 표준형 생성 행렬이 있다.

유일성: $(B \mid I_{n-k})$와 $(B' \mid I_{n-k})$가 모두 $C$의 표준형 검사 행렬이면, 두 행렬의 핵이 모두 $C$이므로 (2)에 의해 $I_k$와 $-B$를 위아래로 붙인 행렬과 $I_k$와 $-B'$을 위아래로 붙인 행렬이 모두 $C$의 표준형 생성 행렬이다. 표준형 생성 행렬의 (4)의 (ii)에 의해 둘은 같고, 표준형 생성 행렬의 (1)에 의해 $-B = -B'$, 곧 $B = B'$이다. 마지막 문장은 (1)과 이 유일성이다.

**(4)의 증명.** [[integers-modulo-n|ℤₙ]]에서 $-[1] = [1]$, $-[0] = [0]$이므로 $\mathbb{Z}_2$의 모든 원소 $a$에서 $-a = a$이고, 따라서 $-A = A$이다.

**(5)의 증명.** [[linear-code|선형 부호]]의 (1)의 (ii)에 의해 $k = 0$이면 $C = \{0\}$이다. $I_n$의 행은 표준기저이므로 일차독립이고, $I_n x = x$이므로 $\operatorname{Ker} T_{I_n} = \{0\}$이다. $0 < n$이므로 검사 행렬의 정의에 의해 $I_n$은 $\{0\}$의 검사 행렬이다. $k = n$이면 검사 행렬의 정의가 $k < n$에서만 검사 행렬을 정하고, 검사 행렬의 (5)에 의해 핵이 $F^n$인 행렬은 영행렬뿐이며 그 행은 일차독립이 아니다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$의 원소 $[0], [1], \dots$을 $0, 1, \dots$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[원소가 셋인 체 위의 길이 5인 표준형]
$F = \mathbb{Z}_3$, $n = 5$, $k = 2$에서 $A$의 행이 차례로 $(1, 0)$, $(1, 1)$, $(0, 1)$이고 $G$가 $I_2$와 $A$를 위아래로 붙인 행렬이라 합시다. $-1 = 2$이므로 $H = (-A \mid I_3)$은
$$
\begin{pmatrix}
2 & 0 & 1 & 0 & 0 \\ 2 & 2 & 0 & 1 & 0 \\ 0 & 2 & 0 & 0 & 1
\end{pmatrix}
$$
이고, (1)에 의해 이것이 $\operatorname{Ran} T_G$의 표준형 검사 행렬입니다. 부호어는 $x_3 = x_1$, $x_4 = x_1 + x_2$, $x_5 = x_2$인 단어 $9$개입니다. 예를 들어 $x_1 = 1$, $x_2 = 2$이면 $x_4 = 0$이고 부호어 $12102$가 나오며, $H$에 곱하면 $(2 + 1,\ 2 + 4 + 0,\ 4 + 2) = (0, 0, 0)$입니다.
:::

:::counterexample[부호를 빠뜨린 행렬]
같은 $A$에 대해 $(A \mid I_3)$을 써 보면 그 첫 행은 $(1, 0, 1, 0, 0)$이고, 부호어 $12102$와 곱하면 $1 + 1 = 2 \ne 0$입니다. 따라서 $(A \mid I_3)$은 $\operatorname{Ran} T_G$의 검사 행렬이 아닙니다. (2)에 의해 그것은 표준형 생성 행렬이 $I_2$와 $-A$를 위아래로 붙인 행렬인 다른 선형 부호의 표준형 검사 행렬입니다. 원소가 둘인 체가 아니면 $-A \ne A$일 수 있으므로 (4)의 꼴을 일반 체에 그대로 옮길 수 없습니다.
:::

:::example[표준형 검사 행렬에서 부호어 읽기]
$F = \mathbb{Z}_2$에서 $B$가 행이 차례로 $(1, 1)$, $(1, 0)$, $(0, 1)$인 $3 \times 2$ 행렬이고 $H = (B \mid I_3)$이라 합시다. (2)에 의해 $\operatorname{Ker} T_H$는 차원이 $2$인 선형 부호이고, $-B = B$이므로 $I_2$와 $B$를 위아래로 붙인 행렬이 그 표준형 생성 행렬입니다. 그 두 열 $10110$과 $01101$, 그리고 $00000$, $11011$이 부호어 전체입니다.
:::

## 확인 질문

:::check[$F = \mathbb{Z}_5$, $n = 3$, $k = 1$이고 표준형 생성 행렬의 열이 $(1, 2, 3)$이면 표준형 검사 행렬은 무엇인가?]
$A$는 성분이 $2$, $3$인 $2 \times 1$ 행렬이고 $-2 = 3$, $-3 = 2$이므로, (1)에 의해
$$
H = \begin{pmatrix} 3 & 1 & 0 \\ 2 & 0 & 1 \end{pmatrix}
$$
입니다. 실제로 $H$에 $(1, 2, 3)$을 곱하면 $(3 + 2,\ 2 + 3) = (0, 0)$입니다.
:::

:::check[앞 $k$자리가 정보 자리가 아닌 선형 부호에 표준형 검사 행렬이 있는가?]
없습니다. (3)에 의해 표준형 검사 행렬이 있는 것은 정확히 $\{1, \dots, k\}$가 정보 자리일 때입니다.
:::
