---
title: 아다마르 행렬의 위수
title_en: Orders of Hadamard Matrices
aliases: [orders of Hadamard matrices, 아다마르 추측, Hadamard conjecture, 200 이하의 아다마르 행렬]
kind: theorem
field: combinatorics
msc: ["05B20", "11A41"]
level: undergrad
summary: 페일리의 두 방법으로 얻는 위수와 2를 곱하여 나오는 수를 모두 찾는다. 88 이하의 4의 배수는 모두 나오고, 200 이하의 4의 배수 가운데 나오지 않는 것은 여섯 개이다. 나오지 않는다는 것은 그 위수의 행렬이 없다는 뜻이 아니다.
requires: [set, divisibility, even-and-odd, congruence-modulo-n, prime-number, prime-power-divisors, fundamental-theorem-of-arithmetic, hadamard-matrix, kronecker-product-and-sylvester-matrices, paley-hadamard-matrices]
proof: full
sources:
  - ref: potapov-perfect-combinatorial-structures
    loc: "18.4절의 마지막 문단, p.199–200"
    checked: original
    note: "위수가 4의 배수라는 조건이 아다마르 행렬이 있기에 충분하다는 것을 유명한 추측이라고 적는다. 표와 (3)의 판정은 이 항목에서 적었다."
  - ref: nunez-ponasso-maximal-determinant-matrices
    loc: "5.1.1절 Real Hadamard matrices, p.115"
    checked: original
    note: "알려진 무한한 족의 목록에 2의 거듭제곱, q + 1, 2(q + 1) 이 있고, 이 항목이 쓰는 재료이다. 목록에는 쌍둥이 소수로 만드는 족도 있으며 이 항목은 쓰지 않는다. 있는지 정해지지 않은 가장 작은 위수가 668 이라고 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
[[hadamard-matrix|아다마르 행렬]]과 위수는 그 항목의 것이고, 소수의 거듭제곱 $p^r$은 $p$가 [[prime-number|소수]]이고 $r$이 자연수인 것이다([[prime-power-divisors|소수의 거듭제곱인 약수]]). $1$은 여기에 넣지 않는다.

**재료와 $\mathcal{K}$.** 다음 세 종류의 자연수를 재료라 하자.

- (가) $2$
- (나) $q$가 소수의 거듭제곱이고 $q \equiv 3 \pmod 4$일 때 $q + 1$
- (다) $q$가 소수의 거듭제곱이고 $q \equiv 1 \pmod 4$일 때 $2(q + 1)$

재료를 한 개 이상 곱한 수 전체의 집합을 $\mathcal{K}$라 하자. 같은 재료를 여러 번 써도 된다. 다음이 성립한다.

1. (위수) 모든 $n \in \mathcal{K}$에 대하여 위수 $n$인 아다마르 행렬이 있다. $n \in \mathcal{K}$이면 $n = 2$이거나 $4 \mid n$이다.
2. ($88$ 이하) $88$ 이하인 $4$의 배수는 모두 $\mathcal{K}$에 속한다. 만드는 방법을 하나씩 적으면 다음과 같다. $q + 1$은 (나), $2(q + 1)$은 (다)이고, $2 \cdot n$은 재료 $2$와 앞에서 얻은 $n$의 곱이다.
   $$
   \small
   \begin{array}{r|l|r|l}
   4 & 3 + 1 & 48 & 47 + 1 \\
   8 & 7 + 1 & 52 & 2(25 + 1) \\
   12 & 11 + 1 & 56 & 2 \cdot 28 \\
   16 & 2 \cdot 8 & 60 & 59 + 1 \\
   20 & 19 + 1 & 64 & 2 \cdot 32 \\
   24 & 23 + 1 & 68 & 67 + 1 \\
   28 & 27 + 1 & 72 & 71 + 1 \\
   32 & 31 + 1 & 76 & 2(37 + 1) \\
   36 & 2(17 + 1) & 80 & 79 + 1 \\
   40 & 2 \cdot 20 & 84 & 83 + 1 \\
   44 & 43 + 1 & 88 & 2 \cdot 44
   \end{array}
   $$
3. ($200$ 이하) $200$ 이하인 $4$의 배수 가운데 $\mathcal{K}$에 속하지 않는 것은 정확히
   $$
   92,\ 116,\ 156,\ 172,\ 184,\ 188
   $$
   이다. $92$부터 $200$까지의 나머지 $22$개는 다음과 같이 얻는다.
   $$
   \small
   \begin{array}{r|l|r|l}
   96 & 2 \cdot 48 & 148 & 2(73 + 1) \\
   100 & 2(49 + 1) & 152 & 151 + 1 \\
   104 & 103 + 1 & 160 & 2 \cdot 80 \\
   108 & 107 + 1 & 164 & 163 + 1 \\
   112 & 2 \cdot 56 & 168 & 167 + 1 \\
   120 & 2 \cdot 60 & 176 & 2 \cdot 88 \\
   124 & 2(61 + 1) & 180 & 179 + 1 \\
   128 & 127 + 1 & 192 & 191 + 1 \\
   132 & 131 + 1 & 196 & 2(97 + 1) \\
   136 & 2 \cdot 68 & 200 & 199 + 1 \\
   140 & 139 + 1 & & \\
   144 & 2 \cdot 72 & &
   \end{array}
   $$

(3)은 이 재료의 곱으로 나오지 않는다는 말이다. 위수가 $92$인 아다마르 행렬이 없다는 말이 아니다.
:::

:::english
Hadamard matrices and their orders are those of the respective item, and a prime power is a number $p^r$ with $p$ a prime and $r$ a natural number. The number $1$ is not included.

**Ingredients and $\mathcal{K}$.** Call the following three kinds of natural numbers ingredients.

- (a) $2$
- (b) $q + 1$, where $q$ is a prime power with $q \equiv 3 \pmod 4$
- (c) $2(q + 1)$, where $q$ is a prime power with $q \equiv 1 \pmod 4$

Let $\mathcal{K}$ be the set of all products of one or more ingredients. The same ingredient may be used several times. The following hold.

1. (Orders) For every $n \in \mathcal{K}$ there is a Hadamard matrix of order $n$. If $n \in \mathcal{K}$, then $n = 2$ or $4 \mid n$.
2. (Up to $88$) Every multiple of $4$ up to $88$ belongs to $\mathcal{K}$. One way to obtain each is as follows. Here $q + 1$ is of kind (b), $2(q + 1)$ is of kind (c), and $2 \cdot n$ is the product of the ingredient $2$ and a number $n$ obtained before.
   $$
   \small
   \begin{array}{r|l|r|l}
   4 & 3 + 1 & 48 & 47 + 1 \\
   8 & 7 + 1 & 52 & 2(25 + 1) \\
   12 & 11 + 1 & 56 & 2 \cdot 28 \\
   16 & 2 \cdot 8 & 60 & 59 + 1 \\
   20 & 19 + 1 & 64 & 2 \cdot 32 \\
   24 & 23 + 1 & 68 & 67 + 1 \\
   28 & 27 + 1 & 72 & 71 + 1 \\
   32 & 31 + 1 & 76 & 2(37 + 1) \\
   36 & 2(17 + 1) & 80 & 79 + 1 \\
   40 & 2 \cdot 20 & 84 & 83 + 1 \\
   44 & 43 + 1 & 88 & 2 \cdot 44
   \end{array}
   $$
3. (Up to $200$) The multiples of $4$ up to $200$ that do not belong to $\mathcal{K}$ are exactly
   $$
   92,\ 116,\ 156,\ 172,\ 184,\ 188.
   $$
   The other $22$ from $92$ to $200$ are obtained as follows.
   $$
   \small
   \begin{array}{r|l|r|l}
   96 & 2 \cdot 48 & 148 & 2(73 + 1) \\
   100 & 2(49 + 1) & 152 & 151 + 1 \\
   104 & 103 + 1 & 160 & 2 \cdot 80 \\
   108 & 107 + 1 & 164 & 163 + 1 \\
   112 & 2 \cdot 56 & 168 & 167 + 1 \\
   120 & 2 \cdot 60 & 176 & 2 \cdot 88 \\
   124 & 2(61 + 1) & 180 & 179 + 1 \\
   128 & 127 + 1 & 192 & 191 + 1 \\
   132 & 131 + 1 & 196 & 2(97 + 1) \\
   136 & 2 \cdot 68 & 200 & 199 + 1 \\
   140 & 139 + 1 & & \\
   144 & 2 \cdot 72 & &
   \end{array}
   $$

Statement (3) says that these numbers are not products of the ingredients. It does not say that there is no Hadamard matrix of order $92$.
:::

## 직관

블록 장난감 상자에 정해진 크기의 조각이 있고, 두 조각을 맞붙이면 크기가 곱해진다고 합시다. 조각의 크기는 페일리의 방법이 주는 $q + 1$과 $2(q + 1)$, 그리고 $2$입니다. 이 상자로 어떤 크기까지 만들 수 있을까요?

아다마르 행렬의 크기는 $1$, $2$가 아니면 $4$의 배수입니다. $4$부터 하나씩 올라가 보면 $88$까지는 빠짐없이 만들어집니다. 처음 막히는 곳이 $92$입니다. $91 = 7 \cdot 13$도 $45 = 9 \cdot 5$도 소수의 거듭제곱이 아니어서 한 조각으로는 안 됩니다. 두 조각 이상을 붙이면, $2$가 아닌 조각은 모두 $4$의 배수이므로 크기가 $8$의 배수이거나 $4$인데 $92$는 그렇지 않습니다.

상자로 못 만든다는 것은 상자에 관한 이야기입니다. 다른 조각을 새로 깎으면 만들 수 있을지도 모릅니다.

## 증명

:::idea
재료는 $2$이거나 $4$의 배수이다. 그래서 $8$로 나누어떨어지지 않는 $4$보다 큰 $4$의 배수는 재료 하나로만 나오고, 그것은 소수의 거듭제곱인지로 판정된다.
:::

:::hint
$n = 4m$이고 $m$이 홀수일 때, $n$을 짝수 두 개의 곱으로 쓰면 두 짝수는 $4$로 나누어떨어집니까?
:::

:::proof
**(1).** $2$는 아다마르 행렬의 (6)에 의해, (나)와 (다)는 [[paley-hadamard-matrices|페일리의 아다마르 행렬]]의 (5)에 의해 아다마르 행렬의 위수이다. [[kronecker-product-and-sylvester-matrices|크로네커 곱과 실베스터의 아다마르 행렬]]의 (1)에 의해 두 위수의 곱도 위수이므로, 재료를 하나씩 곱해 가면 모든 $n \in \mathcal{K}$가 위수이다. (나)에서 $q + 1$은 $4$의 배수이고, (다)에서 $q + 1$은 짝수이므로 $2(q + 1)$은 $4$의 배수이다. 따라서 재료는 $2$이거나 $4$의 배수이다. 이것을 (ㄱ)이라 하자. 재료 하나이면 $2$이거나 $4$의 배수이고, 둘 이상을 곱하면 짝수를 둘 이상 곱한 것이므로 $4$의 배수이다.

**(2)와 (3)의 표.** 표의 수가 $\mathcal{K}$에 속하는 것을 보이려면 쓰인 $q$가 소수의 거듭제곱이고 $4$로 나눈 나머지가 맞는지 보면 된다. $q + 1$ 꼴의 줄에서는 왼쪽 수가 $4$의 배수이므로 $q \equiv 3 \pmod 4$이다. $2(q + 1)$ 꼴의 줄에 쓰인 $q$는
$$
17,\ 25,\ 37,\ 49,\ 61,\ 73,\ 97
$$
이고 모두 $4$로 나눈 나머지가 $1$이다. $25 = 5^2$, $49 = 7^2$, $27 = 3^3$이고, 표에 쓰인 그 밖의 $q$는 모두 소수이다. 이것은 다음과 같이 확인한다. $N \ge 2$가 소수가 아니면 $N = de$이고 $1 < d \le e$인 정수 $d$, $e$가 있어 $d^2 \le N$이고, [[fundamental-theorem-of-arithmetic|산술의 기본정리]]에 의해 $d$를 나누는 소수가 있으므로 $N$에는 제곱이 $N$ 이하인 소인수가 있다. $17^2 = 289 > 200$이므로, $200$ 이하인 수는 $2$, $3$, $5$, $7$, $11$, $13$ 가운데 자신보다 작은 어느 것으로도 나누어떨어지지 않으면 소수이다. 표의 $q$ 가운데 가장 큰 것은 $199$이고, 하나씩 나누어 보면 된다. $2 \cdot n$ 꼴의 줄에서 $n$은 표에서 그보다 앞에 나온 수이므로 재료의 곱이고, $2 \cdot n$도 그렇다.

$4$의 배수는 $88$까지 $22$개이고 (2)의 표가 모두 담는다. $92$부터 $200$까지는 $28$개이고, (3)의 표가 $22$개, 따로 적은 것이 $6$개이다.

**(3)의 여섯 수.** 여섯 수가 $\mathcal{K}$에 속하지 않는 것을 보인다.

먼저 $n = 4m$이고 $m$이 $1$보다 큰 홀수이며 $n \in \mathcal{K}$라 하자. $n$이 재료 둘 이상의 곱이면, 재료가 모두 $2$일 때 $n$은 $2$의 거듭제곱이 되어 $m > 1$이 홀수라는 데 어긋난다. $2$가 아닌 재료가 있으면 (ㄱ)에 의해 그것은 $4$의 배수이고, 나머지 재료의 곱은 짝수이므로 $8 \mid n$이 되어 어긋난다. 따라서 $n$은 재료 하나이고, $n \ne 2$이므로 $n - 1$이나 $\frac{n}{2} - 1$이 소수의 거듭제곱이다. 이것을 (ㄴ)이라 하자.

$92$, $116$, $156$, $172$, $188$은 $4$에 차례로 $23$, $29$, $39$, $43$, $47$을 곱한 것이므로 (ㄴ)을 쓸 수 있다.
$$
\begin{array}{r|l|l}
n & n - 1 & \frac{n}{2} - 1 \\ \hline
92 & 91 = 7 \cdot 13 & 45 = 3^2 \cdot 5 \\
116 & 115 = 5 \cdot 23 & 57 = 3 \cdot 19 \\
156 & 155 = 5 \cdot 31 & 77 = 7 \cdot 11 \\
172 & 171 = 3^2 \cdot 19 & 85 = 5 \cdot 17 \\
188 & 187 = 11 \cdot 17 & 93 = 3 \cdot 31
\end{array}
$$
표의 수는 모두 서로 다른 두 소수로 나누어떨어지므로 소수의 거듭제곱의 (3)에 의해 소수의 거듭제곱이 아니다. 따라서 다섯 수는 $\mathcal{K}$에 속하지 않는다.

$184 = 8 \cdot 23$이 $\mathcal{K}$에 속한다고 하자. 재료 하나라면 $183 = 3 \cdot 61$이나 $91 = 7 \cdot 13$이 소수의 거듭제곱이어야 하므로 그럴 수 없다. 재료 둘 이상의 곱이라면 $23$이 소수이므로 $23$으로 나누어떨어지는 재료 $f$가 있다. $f \ne 2$이므로 (ㄱ)에 의해 $4 \mid f$이고 $92 \mid f$이다. 나머지 재료의 곱은 짝수이므로 $f \mid 92$이고, $f = 92$이다. 그러면 $92 \in \mathcal{K}$가 되어 어긋난다.
:::

## 예시와 반례

:::example[위수 40을 만드는 순서]
$19 \equiv 3 \pmod 4$는 소수이므로 페일리의 방법으로 위수 $20$인 행렬 $H$를 얻습니다. 위수 $40$인 행렬은
$$
\begin{pmatrix} H & H \\ H & -H \end{pmatrix}
$$
입니다. $39 = 3 \cdot 13$은 소수의 거듭제곱이 아니고 $19$는 $4$로 나눈 나머지가 $1$이 아니므로, 위수 $40$은 재료 하나로는 나오지 않습니다.
:::

:::counterexample[나머지를 보지 않으면]
$\frac{n}{2} - 1$이 소수인 것만으로는 재료 (다)가 되지 않습니다. $184$에서는 $91$이 소수가 아니어서 안 되고, $n = 40$에서는 $19$가 소수인데도 $19 \equiv 3 \pmod 4$여서 (다)로 $40$을 얻지 못합니다. 다만 $q \equiv 3 \pmod 4$이면 (나)의 $q + 1$에 $2$를 곱해 같은 수를 얻습니다.
:::

:::counterexample[방법의 한계와 존재는 다르다]
위수 $92$가 이 표에 없는 것은 $91$과 $45$가 소수의 거듭제곱이 아니기 때문이지, 위수 $92$인 행렬이 가질 성질에서 모순이 나왔기 때문이 아닙니다. 위수 $6$은 사정이 다릅니다. [[hadamard-matrix|아다마르 행렬]]의 (6)은 어떤 방법으로도 위수 $6$이 없다는 것을 증명합니다.
:::

## 역사와 맥락

모든 $4$의 배수에 대하여 그 위수의 아다마르 행렬이 있다는 것은 추측입니다. Potapov 의 글은 이것을 유명한 추측이라고 적습니다. Nuñez Ponasso 의 학위논문은 있는지 정해지지 않은 가장 작은 위수가 $668$이라고 적습니다. 이에 따르면 (3)의 여섯 위수의 행렬도 다른 방법으로 알려져 있습니다.

## 확인 질문

:::check[위수 $116$을 $4 \cdot 29$로 보고 위수 $4$인 행렬과 위수 $29$인 행렬의 크로네커 곱으로 만들 수 있습니까?]
없습니다. $29$는 $1$도 $2$도 $4$의 배수도 아니므로 위수 $29$인 아다마르 행렬이 없습니다.
:::

:::check[위수 $92$인 아다마르 행렬을 하나 얻는다면 $200$ 이하에서 새로 얻는 위수는 무엇입니까?]
$92$와 $2 \cdot 92 = 184$입니다. $200$ 이하에서 재료와 $92$의 곱은 이 둘뿐입니다. $116$, $156$, $172$, $188$은 $92$의 배수가 아닙니다.
:::
