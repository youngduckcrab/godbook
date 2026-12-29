---
title: 확장 이진 골레이 부호
title_en: Extended Binary Golay Code
aliases: [골레이 부호, 이진 골레이 부호, 확장 골레이 부호, extended binary Golay code, binary Golay code, Golay code]
kind: theorem
field: combinatorics
msc: ["94B05", "05B20"]
level: undergrad
summary: 점이 열한 개인 대칭 설계의 표에 행과 열을 하나씩 붙여 길이가 24이고 차원이 12인 이진 선형 부호를 만든다. 모든 부호어의 해밍 무게가 4의 배수이고 최소 거리가 8이다. 한 자리를 지우면 세 개 이하의 오류를 정정하는 완전 부호가 된다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, disjoint-union-count, mathematical-induction, even-and-odd, divisibility, integers-modulo-n, field, finite-integral-domain-is-a-field, vector-space-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, binomial-coefficient, hamming-distance, hamming-weight, block-code-and-minimum-distance, error-detecting-and-correcting-capability, linear-code, minimum-distance-of-linear-code, standard-bilinear-form-on-fn, dual-code, systematic-generator-matrix, perfect-code, block-design, symmetric-design, block-design-examples]
proof: full
sources:
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.6절 Construction 1.12 의 둘째 구성, p.20. 1.3.3절 Example 1.13과 Remark 1.4, p.14. 1.3.4절 Example 1.15, p.17"
    checked: original
    note: "2-(11, 6, 3) 설계의 결합행렬에 0 과 1 로 된 행과 열을 붙이고 단위행렬과 나란히 놓는 구성이 같다. 출처는 이 행렬이 확장 이진 골레이 부호를 생성한다고만 적고, 증명은 이 항목에서 적었다. 이 항목은 결합행렬이 전치와 같아지도록 점의 순서를 골랐고, 그래서 두 절반을 맞바꾸는 것만으로 증명의 뒤쪽 절반이 끝난다. (5)의 부호가 완전 부호라는 것은 Example 1.13 에 있다. Example 1.15 는 확장 부호가 자기 쌍대이고 부호어의 해밍 무게가 0, 8, 12, 16, 24 라고 적는다. (2)와 (4)이다. Remark 1.4 는 골레이 부호가 동치를 빼면 하나뿐이라고 적는다. 이 항목은 그것을 다루지 않는다."
  - ref: potapov-perfect-combinatorial-structures
    loc: "19.4절 Perfect Codes in Hamming Graphs, p.210"
    checked: original
    note: "길이 23 인 이진 3-완전 부호를 골레이가 선형 부호로 찾았고 등거리변환을 빼면 하나뿐이라고 적는다. (5)의 부호이다. 만드는 법과 증명은 싣지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F = \mathbb{Z}_2$이다. 이진 선형 부호와 그 차원은 [[linear-code|선형 부호]], 최소 거리 $d_{\min}$은 [[block-code-and-minimum-distance|블록 부호와 최소 거리]], 해밍 무게 $\operatorname{wt}$는 [[hamming-weight|해밍 무게]], 자기 쌍대 부호는 [[dual-code|쌍대 부호]], $3$개 이하의 오류를 정정하는 완전 부호는 [[perfect-code|완전 부호]]의 것이다. $x, y \in F^{12}$에 대하여 $x$의 좌표 뒤에 $y$의 좌표를 이어 적은 $F^{24}$의 원소를 $(x \mid y)$로 쓴다.

**행렬 $P$.** $D = \{1, 3, 4, 5, 9\}$라 하자. $P \in M_{12 \times 12}(F)$를 다음과 같이 정한다.

- $P_{1,1} = 0$이고, $2 \le i \le 12$이면 $P_{1,i} = P_{i,1} = 1$이다.
- $2 \le i, j \le 12$이면, $i + j$를 $11$로 나눈 나머지가 $D$에 속하지 않을 때 $P_{i,j} = 1$이고 속할 때 $P_{i,j} = 0$이다.

곧 $P$는 다음 행렬이다. 성분을 띄지 않고 이어 적었고, 선은 첫째 행과 첫째 열을 나눈다.
$$
\begin{array}{c|c}
0 & 11111111111 \\ \hline
1 & 00111011010 \\
1 & 01110110100 \\
1 & 11101101000 \\
1 & 11011010001 \\
1 & 10110100011 \\
1 & 01101000111 \\
1 & 11010001110 \\
1 & 10100011101 \\
1 & 01000111011 \\
1 & 10001110110 \\
1 & 00011101101
\end{array}
$$

**확장 이진 골레이 부호.**
$$
\mathcal{G} = \{(x \mid Px) : x \in F^{12}\}
$$
를 **확장 이진 골레이 부호**(extended binary Golay code)라 한다. $1 \le s \le 24$마다 $\mathcal{G}$의 모든 부호어에서 $s$번째 좌표를 지워 얻는 $F^{23}$의 부분집합을 $\mathcal{G}^{(s)}$로 쓰고 **이진 골레이 부호**(binary Golay code)라 한다.

다음이 성립한다.

1. (행렬) $P^T = P$이고 $P^2 = I_{12}$이다. $P$의 첫째 행의 해밍 무게는 $11$, 나머지 행의 해밍 무게는 $7$이다. 따라서 $x, y \in F^{12}$에 대하여 $(x \mid y) \in \mathcal{G}$인 것은 정확히 $(y \mid x) \in \mathcal{G}$일 때이다.
2. (자기 쌍대) $\mathcal{G}$는 길이가 $24$이고 차원이 $12$인 이진 선형 부호이며 자기 쌍대 부호이다. $|\mathcal{G}| = 2^{12} = 4096$이다.
3. (해밍 무게) $\mathcal{G}$의 모든 부호어의 해밍 무게는 $4$의 배수이다. 모든 좌표가 $1$인 단어는 $\mathcal{G}$에 속한다.
4. (최소 거리) $d_{\min}(\mathcal{G}) = 8$이다. $\mathcal{G}$의 부호어의 해밍 무게는 $0$, $8$, $12$, $16$, $24$ 가운데 하나이다.
5. (한 자리 지우기) 모든 $s$에서 $\mathcal{G}^{(s)}$는 길이가 $23$이고 차원이 $12$인 이진 선형 부호이고, $d_{\min}(\mathcal{G}^{(s)}) = 7$이며, $3$개 이하의 오류를 정정하는 완전 부호이다. $\mathcal{G}$의 부호어에서 $s$번째 좌표를 지우는 함수 $\mathcal{G} \to \mathcal{G}^{(s)}$는 전단사이다.
:::

:::english
Let $F = \mathbb{Z}_2$. Binary linear codes and their dimension, the minimum distance $d_{\min}$, the Hamming weight $\operatorname{wt}$, self-dual codes, and perfect codes correcting $3$ errors are those of the respective items. For $x, y \in F^{12}$, $(x \mid y)$ denotes the element of $F^{24}$ obtained by writing the coordinates of $y$ after those of $x$.

**The matrix $P$.** Let $D = \{1, 3, 4, 5, 9\}$. Define $P \in M_{12 \times 12}(F)$ as follows.

- $P_{1,1} = 0$, and $P_{1,i} = P_{i,1} = 1$ for $2 \le i \le 12$.
- For $2 \le i, j \le 12$, $P_{i,j} = 1$ if the remainder of $i + j$ on division by $11$ is not in $D$, and $P_{i,j} = 0$ if it is.

That is, $P$ is the following matrix. The entries are written without spaces, and the rules separate the first row and the first column.
$$
\begin{array}{c|c}
0 & 11111111111 \\ \hline
1 & 00111011010 \\
1 & 01110110100 \\
1 & 11101101000 \\
1 & 11011010001 \\
1 & 10110100011 \\
1 & 01101000111 \\
1 & 11010001110 \\
1 & 10100011101 \\
1 & 01000111011 \\
1 & 10001110110 \\
1 & 00011101101
\end{array}
$$

**Extended binary Golay code.** The set
$$
\mathcal{G} = \{(x \mid Px) : x \in F^{12}\}
$$
is called the **extended binary Golay code**. For $1 \le s \le 24$, the subset of $F^{23}$ obtained by deleting the $s$-th coordinate from all codewords of $\mathcal{G}$ is denoted by $\mathcal{G}^{(s)}$ and called a **binary Golay code**.

The following hold.

1. (The matrix) $P^T = P$ and $P^2 = I_{12}$. The first row of $P$ has Hamming weight $11$ and the other rows have Hamming weight $7$. Hence, for $x, y \in F^{12}$, $(x \mid y) \in \mathcal{G}$ if and only if $(y \mid x) \in \mathcal{G}$.
2. (Self-duality) $\mathcal{G}$ is a binary linear code of length $24$ and dimension $12$, and it is self-dual. $|\mathcal{G}| = 2^{12} = 4096$.
3. (Hamming weights) The Hamming weight of every codeword of $\mathcal{G}$ is a multiple of $4$. The word all of whose coordinates are $1$ belongs to $\mathcal{G}$.
4. (Minimum distance) $d_{\min}(\mathcal{G}) = 8$. The Hamming weight of a codeword of $\mathcal{G}$ is one of $0$, $8$, $12$, $16$, $24$.
5. (Deleting a coordinate) For every $s$, $\mathcal{G}^{(s)}$ is a binary linear code of length $23$ and dimension $12$, $d_{\min}(\mathcal{G}^{(s)}) = 7$, and it is a perfect code correcting $3$ errors. The map $\mathcal{G} \to \mathcal{G}^{(s)}$ that deletes the $s$-th coordinate is a bijection.
:::

## 직관

편지를 보낼 때 본문 열두 글자 뒤에 확인용 글자 열두 개를 덧붙인다고 생각합니다. 본문이 $x$이고 확인용 글자가 $Px$입니다. 본문을 조금 바꾸면 확인용 글자가 많이 바뀌게 하면, 서로 다른 두 편지는 멀리 떨어집니다.

본문에서 한 글자만 $1$이면 확인용 글자는 $P$의 한 행입니다. $1$이 일곱 개나 열한 개이므로 모두 합쳐 여덟 개 이상입니다. 본문에서 두 글자가 $1$이면 확인용 글자는 $P$의 두 행의 합이고, $1$이 정확히 여섯 개가 되도록 $P$를 골랐습니다. 이렇게 맞추어 주는 것이 점이 열한 개인 대칭 설계입니다. 어느 두 블록도 세 점에서 만난다는 성질이 두 행의 합의 크기를 정합니다.

본문에 $1$이 세 개 이상일 때는 하나씩 따지지 않습니다. 대신 두 가지를 씁니다. 첫째, 본문과 확인용 글자의 역할을 맞바꾸어도 같은 부호입니다. 그래서 확인용 글자에 $1$이 두 개 이하인 경우도 이미 끝나 있습니다. 둘째, $1$의 개수는 언제나 $4$의 배수입니다. $1$이 모두 네 개 이하이면 한쪽 절반에는 두 개 이하이므로, 네 개인 편지는 없고 그다음은 여덟 개입니다.

한 글자를 지우면 거리가 $7$로 줄지만, 길이가 $23$인 단어 $2^{23}$개를 반지름 $3$인 공들이 빈틈없이 나누어 갖습니다. $1 + 23 + 253 + 1771$이 꼭 $2^{11}$이기 때문입니다.

## 증명

:::idea
$P$의 행들의 해밍 무게와 두 행이 함께 $1$인 자리의 개수를 대칭 설계에서 읽는다. 해밍 무게가 $4$의 배수라는 것과 두 절반을 맞바꿀 수 있다는 것으로 해밍 무게 $4$를 없앤다.
:::

:::hint
$P^2 = I_{12}$는 서로 다른 두 행이 함께 $1$인 자리가 짝수 개이고 한 행의 $1$이 홀수 개라는 것입니다.
:::

:::hint
$\operatorname{wt}(c + c')$을 $\operatorname{wt}(c)$, $\operatorname{wt}(c')$과 둘 다 $1$인 자리의 개수로 나타내 보십시오. 그 개수가 짝수이면 어떻습니까?
:::

:::hint
해밍 무게가 $4$인 부호어 $(x \mid y)$가 있다면 $x$와 $y$ 가운데 하나의 해밍 무게는 $2$ 이하입니다.
:::

:::proof
$c, c' \in F^n$에 대하여 $c_i = c'_i = 1$인 $i$의 개수를 $m(c, c')$으로 쓰자. $c + c'$의 $i$번째 좌표가 $1$인 것은 $c_i$와 $c'_i$ 가운데 하나만 $1$인 것이므로
$$
\begin{aligned}
&\operatorname{wt}(c + c') \\
&\quad = \operatorname{wt}(c) + \operatorname{wt}(c') - 2m(c, c')
\end{aligned}
$$
이다. 이 식을 (ㄱ)이라 하자. [[standard-bilinear-form-on-fn|표준 쌍선형 형식]]의 값 $c \cdot c'$은 $1$을 $m(c, c')$번 더한 것이므로, $c \cdot c' = 0$인 것은 정확히 $m(c, c')$이 짝수일 때이다.

**(1).** $P_{i,j}$의 조건은 $i$와 $j$를 맞바꾸어도 같으므로 $P^T = P$이다. $P$의 $i$번째 행을 $p_i$라 하자. $\operatorname{wt}(p_1) = 11$이다.

$2 \le i \le 12$에서 $j$를 $[j] \in \mathbb{Z}_{11}$로 보내면 $\{2, \dots, 12\}$에서 $\mathbb{Z}_{11}$로의 전단사이다. [[block-design-examples|블록 설계의 예]]의 (5)처럼 $D$를 $\mathbb{Z}_{11}$의 부분집합으로도 보고 $D_a = \{d + a : d \in D\}$로 쓰면, $2 \le i, j \le 12$에서 $P_{i,j} = 1$인 것은 $[i] + [j] \notin D$, 곧 $[j] \in \mathbb{Z}_{11} - D_{-[i]}$인 것이다. 그 (5)에 의해 $(\mathbb{Z}_{11}, (D_a)_{a \in \mathbb{Z}_{11}})$은 대칭 $2$-$(11, 5, 2)$ 설계이고, $5 - 2 \ge 2$이므로 [[symmetric-design|대칭 설계]]의 (8)에 의해 $\mathbb{Z}_{11} - D_a$들은 대칭 $2$-$(11, 6, 3)$ 설계의 블록이다. 따라서 $\mathbb{Z}_{11} - D_a$는 원소가 $6$개이고, 대칭 설계의 (4)에 의해 $a \ne a'$이면 두 블록은 원소 $3$개를 함께 갖는다. 첫째 열의 $1$을 더하면 $2 \le i, j \le 12$, $i \ne j$에서
$$
\begin{aligned}
&\operatorname{wt}(p_i) = 7, \\
&m(p_1, p_i) = 6, \quad m(p_i, p_j) = 4
\end{aligned}
$$
이다. $P^2 = PP^T$의 $(i, j)$ 성분은 $p_i \cdot p_j$이다. $i = j$이면 해밍 무게 $11$이나 $7$이 홀수이므로 $1$이고, $i \ne j$이면 $6$이나 $4$가 짝수이므로 $0$이다. 곧 $P^2 = I_{12}$이다.

$(x \mid y) \in \mathcal{G}$인 것은 $y = Px$인 것이고, $P^2 = I_{12}$이므로 이것은 $x = Py$인 것, 곧 $(y \mid x) \in \mathcal{G}$인 것과 같다.

**(2).** $\mathcal{G}$는 $I_{12}$와 $P$를 위아래로 붙인 행렬 $G$에 대한 $\operatorname{Ran} T_G$이므로, [[systematic-generator-matrix|표준형 생성 행렬]]의 (2)에 의해 차원이 $12$인 선형 부호이고 $G$의 열은 $g_l = (e_l \mid p_l)$($1 \le l \le 12$)이다. $P^T = P$이므로 $P$의 $l$번째 열은 $p_l$이다. $k \ne l$이면 $m(g_k, g_l) = m(p_k, p_l)$은 짝수이고, $\operatorname{wt}(g_1) = 12$, $\operatorname{wt}(g_l) = 8$($l \ge 2$)도 짝수이므로 모든 $k$, $l$에서 $g_k \cdot g_l = 0$이다. 쌍대 부호의 (2)의 (i)에 의해 모든 $g_k$는 $\mathcal{G}^{\perp}$에 속하고, $\mathcal{G}^{\perp}$는 선형 부호이므로 $\mathcal{G} \subseteq \mathcal{G}^{\perp}$이다. $24 = 2 \cdot 12$이므로 쌍대 부호의 (6)에 의해 $\mathcal{G}$는 자기 쌍대 부호이다.

**(3).** $\mathcal{G}$의 원소는 $g_1, \dots, g_{12}$ 가운데 서로 다른 몇 개의 합이다. 더한 개수 $r$에 관한 귀납법으로 해밍 무게가 $4$의 배수인 것을 보인다. $r = 0$이면 해밍 무게는 $0$이다. $c$가 $r$개의 합이고 $\operatorname{wt}(c)$가 $4$의 배수라 하자. $g_l$을 하나 더 더하면, $c$와 $g_l$은 자기 쌍대 부호 $\mathcal{G}$의 원소이므로 $c \cdot g_l = 0$이고 $m(c, g_l)$은 짝수이다. $\operatorname{wt}(g_l)$은 $8$이거나 $12$이므로 (ㄱ)에 의해 $\operatorname{wt}(c + g_l)$도 $4$의 배수이다.

모든 좌표가 $1$인 단어를 $\mathbf{1}$이라 하자. $c \in \mathcal{G}$이면 $m(\mathbf{1}, c) = \operatorname{wt}(c)$는 짝수이므로 $\mathbf{1} \cdot c = 0$이다. 따라서 $\mathbf{1} \in \mathcal{G}^{\perp} = \mathcal{G}$이다.

**(4).** $(x \mid y) \in \mathcal{G}$가 영벡터가 아니라 하자. $y = Px$이고 $x = Py$이므로 $x \ne 0$이고 $y \ne 0$이다. $\operatorname{wt}(x) \le 2$이면 다음 가운데 하나이다.

- $x = e_l$: $y = p_l$이므로 해밍 무게의 합은 $1 + 11$이거나 $1 + 7$이다.
- $x = e_1 + e_l$, $l \ge 2$: (ㄱ)에 의해 $\operatorname{wt}(y) = 11 + 7 - 2 \cdot 6 = 6$이고 합은 $8$이다.
- $x = e_k + e_l$, $2 \le k < l$: $\operatorname{wt}(y) = 7 + 7 - 2 \cdot 4 = 6$이고 합은 $8$이다.

어느 경우에나 $\operatorname{wt}(x \mid y) \ge 8$이다. $\operatorname{wt}(y) \le 2$이면 (1)에 의해 $(y \mid x) \in \mathcal{G}$에 같은 말을 할 수 있다. 해밍 무게가 $4$인 부호어에서는 $\operatorname{wt}(x)$와 $\operatorname{wt}(y)$ 가운데 하나가 $2$ 이하이므로 그런 부호어는 없다. (3)에 의해 영벡터가 아닌 부호어의 해밍 무게는 $8$ 이상이고, $\operatorname{wt}(g_2) = 8$이다. [[minimum-distance-of-linear-code|선형 부호의 최소 거리]]의 (1)에 의해 $d_{\min}(\mathcal{G}) = 8$이다.

$c \in \mathcal{G}$이면 $c + \mathbf{1} \in \mathcal{G}$이고 해밍 무게는 $24 - \operatorname{wt}(c)$이다. $\operatorname{wt}(c) = 20$이면 $c + \mathbf{1}$의 해밍 무게가 $4$가 되므로 그런 $c$는 없다. $4$의 배수 가운데 남는 것은 $0$, $8$, $12$, $16$, $24$이다.

**(5).** $s$번째 좌표를 지우는 함수 $\pi : F^{24} \to F^{23}$은 선형사상이므로 $\mathcal{G}^{(s)} = \pi(\mathcal{G})$는 선형 부호이다. $c \in \mathcal{G}$가 영벡터가 아니면 $\operatorname{wt}(\pi(c)) \ge \operatorname{wt}(c) - 1 \ge 7$이다. 특히 $\pi(c) \ne 0$이므로 $\pi$는 $\mathcal{G}$에서 단사이고, $\mathcal{G}^{(s)}$는 원소가 $2^{12}$개이며 차원이 $12$이다. 또 선형 부호의 최소 거리의 (2)에 의해 $d_{\min}(\mathcal{G}^{(s)}) \ge 7$이고, 같은 항목의 (3)에 의해 $\mathcal{G}^{(s)}$는 $3$개 이하의 오류를 정정한다. 이항계수는 $C(23, 1) = 23$, $C(23, 2) = \frac{23 \cdot 22}{2} = 253$, $C(23, 3) = \frac{23 \cdot 22 \cdot 21}{6} = 1771$이고
$$
\begin{aligned}
&2^{12}(1 + 23 + 253 + 1771) \\
&\quad = 2^{12} \cdot 2048 = 2^{23}
\end{aligned}
$$
이므로 완전 부호의 정의가 성립한다. 완전 부호의 (4)의 (i)에 의해 $d_{\min}(\mathcal{G}^{(s)}) = 7$이다.
:::

## 예시와 반례

:::example[부호어 하나를 만들어 보기]
$x = e_2 + e_3 + e_4$이면 $Px$는 $P$의 둘째, 셋째, 넷째 행의 합입니다.
$$
\begin{aligned}
p_2 &= 1\,00111011010 \\
p_3 &= 1\,01110110100 \\
p_4 &= 1\,11101101000 \\
Px &= 1\,10100000110
\end{aligned}
$$
$Px$의 해밍 무게는 $5$이고, 부호어 $(x \mid Px)$의 해밍 무게는 $3 + 5 = 8$입니다. $4$의 배수가 맞습니다.
:::

:::counterexample[한 자리를 지운 부호의 해밍 무게]
(3)은 $\mathcal{G}$의 성질이고 $\mathcal{G}^{(s)}$의 성질이 아닙니다. $s = 2$이면 $g_2$에서 둘째 자리의 $1$이 지워지므로 해밍 무게가 $7$인 부호어가 생깁니다. $24 = 2 \cdot 12$라는 것을 쓴 (2)도 옮겨 오지 않습니다. 자기 쌍대 부호의 길이는 짝수여야 하는데 $23$은 홀수입니다.
:::

:::counterexample[아무 행렬이나 쓰면]
$P$ 대신 $I_{12}$를 써도 전치와 같고 제곱이 $I_{12}$이므로 (1)의 앞부분과 자기 쌍대라는 것은 그대로 성립합니다. 그러나 $(e_1 \mid e_1)$의 해밍 무게가 $2$이므로 최소 거리는 $2$입니다. 최소 거리 $8$은 $P$의 행의 해밍 무게와 두 행의 합의 해밍 무게에서 나옵니다.
:::

## 확인 질문

:::check[$P$의 서로 다른 두 행의 합의 해밍 무게는 얼마입니까?]
언제나 $6$입니다. 첫째 행이 들어 있으면 $11 + 7 - 12 = 6$이고, 아니면 $7 + 7 - 8 = 6$입니다.
:::

:::check[$\mathcal{G}$ 자신은 완전 부호입니까?]
아닙니다. 최소 거리가 $8$로 짝수이고, 부호어가 둘 이상인 완전 부호의 최소 거리는 [[perfect-code|완전 부호]]의 (4)의 (iii)에 의해 홀수입니다.
:::
