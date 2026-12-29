---
title: 페일리의 아다마르 행렬
title_en: Paley's Hadamard Matrices
aliases: [페일리 구성, 페일리 행렬, Paley construction, Paley matrix, 야콥스탈 행렬, Jacobsthal matrix]
kind: theorem
field: combinatorics
msc: ["05B20", "11T24", "15B34"]
level: undergrad
summary: 원소의 개수 q가 홀수인 유한체의 원소로 행과 열을 매기고 차의 제곱 판정값을 적은 행렬에서 아다마르 행렬을 만든다. q를 4로 나눈 나머지가 3이면 위수 q + 1인 것을, 1이면 위수 2(q + 1)인 것을 얻는다.
requires: [real-number-arithmetic, field, ring, integers-modulo-n, congruence-modulo-n, prime-number, prime-power-divisors, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, matrix, matrix-product, matrix-product-properties, matrix-over-a-ring, matrix-product-over-a-ring, transpose, tensor-product-of-free-modules, order-of-a-finite-field, existence-and-uniqueness-of-finite-fields, squares-in-a-finite-field, quadratic-character-autocorrelation, hadamard-matrix]
proof: full
sources:
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.4절 The Assmus-Mattson Theorem and analogues, 식 (1.1)과 Paley matrix 의 정의, p.16"
    checked: original
    note: "Q 와 C 의 정의가 같다. 출처는 C 를 Paley matrix 라 부르고 R. A. Paley 가 1933년에 만들었다고 적는다. 출처는 행렬을 정의한 뒤 부호를 만드는 데 쓰고, 행렬의 곱에 관한 식은 원소가 3개인 체 위의 것을 증명 없이 적는다. 이 항목은 (1)–(4)의 계산을 제곱 판정값의 합에서 직접 했다."
  - ref: nica-spectral-graph-theory
    loc: "6절 Squares in finite fields, Lemma 6.4, p. 29"
    checked: original
    note: "(1)의 계산에 쓰는 제곱 판정값의 합의 근거이다."
  - ref: nunez-ponasso-maximal-determinant-matrices
    loc: "5.2.3절 Generalised Paley cores, Proposition 5.2.3, p.135–136 과 Theorem 5.2.13, p.136. 4.4절 Corollary 4.4.2 의 증명, p.93. 5.1절의 위수 목록, p.115"
    checked: original
    note: "Proposition 5.2.3 이 (1)의 QQᵀ = qI − J 와 QJ = O 이고, 출처는 1의 거듭제곱근을 값으로 갖는 더 넓은 지표에서 증명한다. Theorem 5.2.13 은 첫 행과 첫 열을 모두 1로 붙인 행렬에서 (2)의 곱의 식을 얻는다. 이 항목의 C 는 첫 열에 −1 의 제곱 판정값을 붙인다. Corollary 4.4.2 의 증명은 q 를 4로 나눈 나머지가 3일 때 Q + I 에 1로 된 행과 −1로 된 열을 붙여 (3)의 행렬을 얻고, 아다마르 행렬이라는 확인은 다른 문헌으로 미룬다. 위수 q + 1 과 2(q + 1) 은 p.115 의 목록에 Paley 의 것으로 적혀 있다. (4)의 계산은 이 항목에서 직접 했다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F$가 [[order-of-a-finite-field|유한체]]이고 원소의 개수 $q = |F|$가 홀수라 하자. $s_F$는 [[squares-in-a-finite-field|유한체의 제곱인 원소]]의 제곱 판정값이다. $q$는 홀수이므로 $q \equiv 1 \pmod 4$이거나 $q \equiv 3 \pmod 4$이다. 행렬은 실수를 성분으로 하고, $I_n$은 단위행렬, $J_n$은 모든 성분이 $1$인 $n \times n$ 행렬이며, $O$는 영행렬이다. $\otimes$는 [[tensor-product-of-free-modules|자유 가군의 텐서곱]]에서 정한 크로네커 곱이다. [[hadamard-matrix|아다마르 행렬]]과 그 위수는 앞 항목의 것이다.

**행렬 $Q$와 $C$.** $F$의 원소를 겹치지 않게 $x_1, \dots, x_q$로 늘어놓자. $q \times q$ 행렬 $Q$를 모든 $i$, $j$에서
$$
Q_{i,j} = s_F(x_j - x_i)
$$
로 정한다. $(q+1) \times (q+1)$ 행렬 $C$를 $1 \le i, j \le q$에서
$$
\begin{aligned}
C_{1,1} &= 0, & C_{1,j+1} &= 1, \\
C_{i+1,1} &= s_F(-1), & C_{i+1,j+1} &= Q_{i,j}
\end{aligned}
$$
로 정한다. 원소를 다른 순서로 늘어놓으면 $Q$의 행과 열이 같은 방식으로 함께 옮겨질 뿐이다. $Q$와 $C$는 이 항목 안에서 쓰는 이름이다.

다음이 성립한다.

1. ($Q$의 성질) $Q$의 대각성분은 $0$이고 나머지 성분은 $1$이거나 $-1$이다. $Q^T = s_F(-1)Q$이고
   $$
   \begin{aligned}
   QQ^T &= Q^TQ = qI_q - J_q, \\
   QJ_q &= J_qQ = O
   \end{aligned}
   $$
   이다.
2. ($C$의 성질) $C$의 대각성분은 $0$이고 나머지 성분은 $1$이거나 $-1$이다. $C^T = s_F(-1)C$이고 $CC^T = qI_{q+1}$이다.
3. ($q \equiv 3 \pmod 4$) 이때 $C^T = -C$이고, $I_{q+1} + C$는 위수 $q + 1$인 아다마르 행렬이다.
4. ($q \equiv 1 \pmod 4$) 이때 $C^T = C$이고,
   $$
   \begin{aligned}
   A_1 &= \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}, \\
   A_2 &= \begin{pmatrix} 1 & -1 \\ -1 & -1 \end{pmatrix}
   \end{aligned}
   $$
   이라 하면 $2(q+1) \times 2(q+1)$ 행렬
   $$
   K = A_1 \otimes C + A_2 \otimes I_{q+1}
   $$
   은 $K^T = K$인 위수 $2(q + 1)$인 아다마르 행렬이다. $I = I_{q+1}$로 쓰고 $(q+1) \times (q+1)$ 행렬 넷을 이어 붙인 꼴로 쓰면
   $$
   K = \begin{pmatrix} C + I & C - I \\ C - I & -C - I \end{pmatrix}
   $$
   이다.
5. (위수) $p$가 [[prime-number|소수]]이고 $r$이 자연수라 하자. $p^r \equiv 3 \pmod 4$이면 위수 $p^r + 1$인 아다마르 행렬이 있다. $p^r \equiv 1 \pmod 4$이면 위수 $2(p^r + 1)$인 아다마르 행렬이 있다.
:::

:::english
Let $F$ be a finite field whose number of elements $q = |F|$ is odd, and let $s_F$ be its quadratic character. Since $q$ is odd, $q \equiv 1 \pmod 4$ or $q \equiv 3 \pmod 4$. Matrices have real entries, $I_n$ is the identity matrix, $J_n$ is the $n \times n$ matrix all of whose entries are $1$, and $O$ is a zero matrix. The symbol $\otimes$ denotes the Kronecker product defined in the item on tensor products of free modules. Hadamard matrices and their order are those of the earlier item.

**The matrices $Q$ and $C$.** List the elements of $F$ without repetition as $x_1, \dots, x_q$. Define a $q \times q$ matrix $Q$ by
$$
Q_{i,j} = s_F(x_j - x_i)
$$
for all $i$, $j$. Define a $(q+1) \times (q+1)$ matrix $C$ by
$$
\begin{aligned}
C_{1,1} &= 0, & C_{1,j+1} &= 1, \\
C_{i+1,1} &= s_F(-1), & C_{i+1,j+1} &= Q_{i,j}
\end{aligned}
$$
for $1 \le i, j \le q$. Listing the elements in another order only moves the rows and the columns of $Q$ together in the same way. The names $Q$ and $C$ are used within this item.

The following hold.

1. (Properties of $Q$) The diagonal entries of $Q$ are $0$ and all other entries are $1$ or $-1$. We have $Q^T = s_F(-1)Q$ and
   $$
   \begin{aligned}
   QQ^T &= Q^TQ = qI_q - J_q, \\
   QJ_q &= J_qQ = O.
   \end{aligned}
   $$
2. (Properties of $C$) The diagonal entries of $C$ are $0$ and all other entries are $1$ or $-1$. We have $C^T = s_F(-1)C$ and $CC^T = qI_{q+1}$.
3. ($q \equiv 3 \pmod 4$) In this case $C^T = -C$, and $I_{q+1} + C$ is a Hadamard matrix of order $q + 1$.
4. ($q \equiv 1 \pmod 4$) In this case $C^T = C$, and with
   $$
   \begin{aligned}
   A_1 &= \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}, \\
   A_2 &= \begin{pmatrix} 1 & -1 \\ -1 & -1 \end{pmatrix}
   \end{aligned}
   $$
   the $2(q+1) \times 2(q+1)$ matrix
   $$
   K = A_1 \otimes C + A_2 \otimes I_{q+1}
   $$
   is a Hadamard matrix of order $2(q + 1)$ with $K^T = K$. Writing $I = I_{q+1}$ and putting together four $(q+1) \times (q+1)$ matrices,
   $$
   K = \begin{pmatrix} C + I & C - I \\ C - I & -C - I \end{pmatrix}.
   $$
5. (Orders) Let $p$ be a prime and $r$ a natural number. If $p^r \equiv 3 \pmod 4$, then a Hadamard matrix of order $p^r + 1$ exists. If $p^r \equiv 1 \pmod 4$, then a Hadamard matrix of order $2(p^r + 1)$ exists.
:::

## 직관

[[quadratic-character-autocorrelation|제곱 판정값을 옮겨 곱한 합]]에서 본 부호의 띠를 $F$의 원소마다 그만큼 옮겨 행으로 쌓은 것이 $Q$입니다. 서로 다른 두 행을 곱해 더하면 $0$이 아니라 $-1$입니다. 아다마르 행렬이 되기에는 꼭 $1$만큼 모자랍니다.

모자란 것이 어느 두 행에서나 똑같으므로 한꺼번에 채울 수 있습니다. 모든 행의 맨 앞에 같은 부호를 한 칸씩 붙이면 곱의 합이 $1$씩 늘어 $0$이 됩니다. 높이가 모두 같은 만큼 모자란 책상다리에 같은 두께의 받침을 하나씩 괴는 것과 같습니다. 위쪽에도 $1$로 된 행을 하나 붙여 정사각행렬로 만든 것이 $C$입니다.

남은 흠은 대각선의 $0$입니다. 여기를 $1$로 채우려고 $I$를 더하면 $(I + C)(I + C)^T$에 $C + C^T$가 새로 생깁니다. $q \equiv 3 \pmod 4$이면 $C^T = -C$라서 이것이 저절로 사라집니다. $q \equiv 1 \pmod 4$이면 $C + C^T = 2C$가 남습니다. 그래서 크기를 두 배로 늘리고 네 조각의 부호를 다르게 주어, 남는 것끼리 지워지게 합니다. $A_1A_2 = -A_2A_1$이 그 지워짐을 맡습니다.

## 증명

:::idea
$QQ^T$의 성분은 제곱 판정값을 옮겨 곱한 합이다. $C$를 만들며 붙인 열이 $-J_q$를 지운다. (3)은 $C^T = -C$에서, (4)는 $A_1A_2 = -A_2A_1$에서 섞인 항이 사라지는 것을 쓴다.
:::

:::hint
$QQ^T$의 $(i, j)$ 성분을 $F$ 위의 합으로 쓰면 어떤 식입니까?
:::

:::hint
(4)에서 $A_1^2$, $A_2^2$, $A_1A_2$, $A_2A_1$을 먼저 계산해 보십시오.
:::

:::proof
$j$를 $x_j$로 보내는 함수 $\{1, \dots, q\} \to F$는 전단사이므로, $1$부터 $q$까지의 합을 [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]의 (2)와 (3)에 의해 $F$ 위의 합으로 옮길 수 있다. $\varepsilon = s_F(-1)$로 쓴다. $\varepsilon$은 $1$이거나 $-1$이다.

**(1).** $i = j$이면 $Q_{i,j} = s_F(0) = 0$이고, $i \ne j$이면 $x_j - x_i \ne 0$이므로 $Q_{i,j}$는 $1$이거나 $-1$이다. [[squares-in-a-finite-field|유한체의 제곱인 원소]]의 (3)에 의해
$$
\begin{aligned}
Q_{j,i} &= s_F\bigl((-1)(x_j - x_i)\bigr) \\
&= \varepsilon Q_{i,j}
\end{aligned}
$$
이므로 $Q^T = \varepsilon Q$이다. 또
$$
\begin{aligned}
&(QQ^T)_{i,j} \\
&\quad = \sum_{k=1}^{q} s_F(x_k - x_i)\, s_F(x_k - x_j) \\
&\quad = \sum_{x \in F} s_F(x - x_i)\, s_F(x - x_j)
\end{aligned}
$$
이고, 제곱 판정값을 옮겨 곱한 합의 (2)에 의해 이것은 $i = j$이면 $q - 1$, $i \ne j$이면 $-1$이다. 곧 $QQ^T = qI_q - J_q$이다. $Q^TQ = \varepsilon QQ = QQ^T$이다.

$QJ_q$의 $(i, j)$ 성분은 $\sum_{x \in F} s_F(x - x_i)$이다. $x$를 $x - x_i$로 보내는 함수가 전단사이므로 유한체의 제곱인 원소의 (5)에 의해 이것은 $0$이다. $J_q^T = J_q$이므로 [[transpose|전치행렬]]의 (4)에 의해 $J_qQ = (Q^TJ_q)^T = (\varepsilon QJ_q)^T = O$이다.

**(2).** 성분에 관한 문장은 정의와 (1)에서 나온다. $1 \le i \le q$이면 $C_{i+1,1} = \varepsilon = \varepsilon C_{1,i+1}$이고 $C_{1,i+1} = 1 = \varepsilon^2 = \varepsilon C_{i+1,1}$이므로, (1)의 $Q^T = \varepsilon Q$와 함께 $C^T = \varepsilon C$를 얻는다.

$CC^T$의 성분을 구하자. $(1, 1)$ 성분은 $0 + q = q$이다. $(1, i+1)$ 성분은 $0 \cdot \varepsilon + \sum_{k=1}^{q} Q_{i,k}$이고, 이 합은 $QJ_q$의 성분이므로 $0$이다. $CC^T$는 자신의 전치와 같으므로 $(i+1, 1)$ 성분도 $0$이다. $(i+1, j+1)$ 성분은
$$
\varepsilon^2 + (QQ^T)_{i,j} = 1 + (QQ^T)_{i,j}
$$
이고, (1)에 의해 $i = j$이면 $q$, $i \ne j$이면 $0$이다. 따라서 $CC^T = qI_{q+1}$이다.

**(3).** 제곱 판정값을 옮겨 곱한 합의 (1)에 의해 $\varepsilon = -1$이므로 $C^T = -C$이다. $H = I_{q+1} + C$의 대각성분은 $1$이고 나머지 성분은 $C$의 것이므로 모두 $1$이거나 $-1$이다. $C + C^T = O$이므로
$$
\begin{aligned}
HH^T &= (I_{q+1} + C)(I_{q+1} + C^T) \\
&= I_{q+1} + C + C^T + CC^T \\
&= (q + 1)I_{q+1}
\end{aligned}
$$
이다. 따라서 $H$는 위수 $q + 1$인 아다마르 행렬이다.

**(4).** 같은 항목의 (1)에 의해 $\varepsilon = 1$이므로 $C^T = C$이고 $C^2 = CC^T = qI_{q+1}$이다. $I = I_{q+1}$로 쓴다. 크로네커 곱의 성분 식에 의해 $K$를 이어 붙인 꼴로 쓴 것은 진술의 것과 같다. 네 조각 $\pm C \pm I$의 대각성분은 $1$이거나 $-1$이고, 대각선 밖의 성분은 $C$의 성분이거나 거기에 $-1$을 곱한 것이므로, $K$의 성분은 모두 $1$이거나 $-1$이다.

실행렬의 곱과 전치는 [[matrix-over-a-ring|환 위의 행렬]]의 (7)과 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (7)에 의해 $R = \mathbb{R}$에서의 것과 같으므로 자유 가군의 텐서곱의 (3)의 (ii)를 쓸 수 있다. $A_1$, $A_2$, $C$, $I$가 모두 대칭이므로 $K^T = K$이다. 직접 곱하면
$$
\begin{aligned}
A_1^2 &= A_2^2 = 2I_2, \\
A_1A_2 &= \begin{pmatrix} 0 & -2 \\ 2 & 0 \end{pmatrix} = -A_2A_1
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
KK^T &= K^2 \\
&= A_1^2 \otimes C^2 + (A_1A_2) \otimes C \\
&\quad + (A_2A_1) \otimes C + A_2^2 \otimes I
\end{aligned}
$$
이다. $A_2A_1 = -A_1A_2$이므로 가운데 두 행렬은 성분마다 부호가 반대이고 합이 $O$이다. $A_1^2 \otimes C^2 = (2I_2) \otimes (qI)$의 성분은 $I_2 \otimes I = I_{2(q+1)}$의 성분의 $2q$배이고, $A_2^2 \otimes I = (2I_2) \otimes I$의 성분은 $2$배이다. 그러므로 $KK^T = 2(q + 1)I_{2(q+1)}$이다.

**(5).** [[existence-and-uniqueness-of-finite-fields|유한체의 존재와 유일성]]의 (2)에 의해 원소가 $p^r$개인 체가 있다. $4$로 나눈 나머지가 $1$이나 $3$인 수는 홀수이므로 (3)과 (4)를 $q = p^r$에 쓴다.
:::

## 예시와 반례

:::example[원소가 셋인 체에서 위수 4]
$F = \mathbb{Z}_3$의 원소를 $[0]$, $[1]$, $[2]$의 순서로 놓습니다. $s_F([1]) = 1$, $s_F([2]) = -1$이므로
$$
\begin{aligned}
Q &= \begin{pmatrix} 0 & 1 & -1 \\ -1 & 0 & 1 \\ 1 & -1 & 0 \end{pmatrix}, \\
I_4 + C &= \begin{pmatrix} 1 & 1 & 1 & 1 \\ -1 & 1 & 1 & -1 \\ -1 & -1 & 1 & 1 \\ -1 & 1 & -1 & 1 \end{pmatrix}
\end{aligned}
$$
입니다. 둘째 행과 셋째 행의 곱의 합은 $1 - 1 + 1 - 1 = 0$입니다. 둘째, 셋째, 넷째 행에 $-1$을 곱하면 정규형이 됩니다.
:::

:::example[위수 12는 두 가지로 얻는다]
$q = 11$이면 $11 \equiv 3 \pmod 4$이므로 (3)에서 위수 $11 + 1 = 12$를 얻습니다. $q = 5$이면 $5 \equiv 1 \pmod 4$이므로 (4)에서 위수 $2(5 + 1) = 12$를 얻습니다. 소수가 아닌 $q$도 씁니다. $27 = 3^3 \equiv 3 \pmod 4$에서 위수 $28$을, $9 = 3^2 \equiv 1 \pmod 4$에서 위수 $20$을 얻습니다. $20$은 $q = 19$에서도 나옵니다.
:::

:::counterexample[나머지가 1인 q에 (3)의 식을 쓰면]
$q = 5$이면 $C^T = C$이므로
$$
\begin{aligned}
(I_6 + C)(I_6 + C)^T &= I_6 + 2C + 5I_6 \\
&= 6I_6 + 2C
\end{aligned}
$$
이고, $C \ne O$이므로 이것은 $6I_6$이 아닙니다. [[hadamard-matrix|아다마르 행렬]]의 (6)에 의해 위수 $6$인 아다마르 행렬은 없으므로, 다른 식을 쓰더라도 $q = 5$에서 위수 $q + 1$을 얻을 수는 없습니다.
:::

:::counterexample[원소가 아홉인 체 대신 법 9의 정수를 쓰면]
$\mathbb{Z}_9$에서 $0$이 아닌 제곱 $[1]$, $[4]$, $[7]$에 $1$, 나머지 다섯 원소에 $-1$, $[0]$에 $0$을 주고 같은 방법으로 $9 \times 9$ 행렬을 만들면 행마다 성분의 합이 $3 - 5 = -2$입니다. 그래서 (2)의 증명에서 $CC^T$의 첫째 행이 $0$이 되던 단계가 깨집니다. 위수 $20$을 얻으려면 원소가 $9$개인 체를 써야 하고, 그런 체는 $\mathbb{Z}_9$가 아닙니다.
:::

## 역사와 맥락

Huber 의 글은 행렬 $C$를 페일리 행렬(Paley matrix)이라 부르고, R. A. Paley 가 1933년에 만들었다고 적습니다. 같은 글은 이런 행렬이 conference matrix 의 한 종류이고, conference matrix 는 회의용 전화 회로에 응용한 데서 비롯했다고 설명합니다.

## 확인 질문

:::check[$q = 7$, $q = 13$, $q = 25$에서 이 항목의 방법으로 얻는 아다마르 행렬의 위수는 각각 얼마인가?]
$7 \equiv 3 \pmod 4$이므로 $7 + 1 = 8$입니다. $13 \equiv 1 \pmod 4$이므로 $2(13 + 1) = 28$입니다. $25 = 5^2 \equiv 1 \pmod 4$이므로 $2(25 + 1) = 52$입니다.
:::

:::check[$q \equiv 3 \pmod 4$일 때 $C - I_{q+1}$도 아다마르 행렬인가?]
그렇습니다. 대각성분은 $-1$이고 나머지는 $1$이거나 $-1$입니다. $C^T = -C$이므로 $C - I_{q+1} = -(C^T + I_{q+1}) = -(I_{q+1} + C)^T$입니다. [[hadamard-matrix|아다마르 행렬]]의 (1)에 의해 전치행렬이 아다마르 행렬이고, (2)에 의해 모든 행에 $-1$을 곱해도 아다마르 행렬입니다.
:::
