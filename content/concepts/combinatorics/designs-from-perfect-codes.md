---
title: 완전 부호에서 얻는 설계
title_en: Designs from Perfect Codes
aliases: [designs from perfect codes, 부호어의 받침이 이루는 설계, 해밍 부호와 슈타이너 삼중계]
kind: theorem
field: combinatorics
msc: ["05B05", "94B25"]
level: undergrad
summary: e개 이하의 오류를 정정하는 이진 완전 부호가 영벡터를 담으면, 해밍 무게가 2e + 1인 부호어들이 0이 아닌 자리의 집합은 슈타이너계를 이룬다. 이진 해밍 부호에서는 슈타이너 삼중계가 나온다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, disjoint-union-count, integers-modulo-n, field, finite-integral-domain-is-a-field, vector-space-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, binomial-coefficient, number-of-subsets-of-given-size, hamming-distance, hamming-weight, block-code-and-minimum-distance, error-detecting-and-correcting-capability, perfect-code, linear-code, hamming-code, parameters-of-hamming-code, hamming-code-is-perfect, block-design, t-design, steiner-triple-system]
proof: full
sources:
  - ref: potapov-perfect-combinatorial-structures
    loc: "18.2절 Proposition 18.4 와 그 증명, 그 뒤의 문단, p.191–192; 18.3절 Example 18.2, p.195"
    checked: original
    note: "Proposition 18.4 가 (1)과 (2)이고, 원소가 e + 1 개인 집합을 단어로 보아 그 단어를 담은 공을 찾는 증명이 같다. 출처는 길이가 2e + 1 인 경우를 따로 말하지 않는다. 이 항목은 설계의 정의가 블록보다 점이 많을 것을 요구하므로 그 경우를 (3)으로 떼어 놓았다. (4)의 삼중계를 검사 행렬의 두 열과 그 합으로 읽는 것이 p.192 의 설명과 같다. '길이가 7인 해밍 부호'의 일곱 블록은 Example 18.2 의 파노 평면의 일곱 직선과 같다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.3절 Perfect codes and designs, Theorem 1.6, p.13; Example 1.12, p.14; 1.3.2절 Example 1.8, p.12"
    checked: original
    note: "길이 2^m − 1 인 이진 해밍 부호의 해밍 무게 3 인 부호어의 받침이 슈타이너 삼중계를 이룬다고 적는다. (4)의 뒷부분이다. Theorem 1.6 은 영벡터를 품은 이진 부호가 완전 부호인 것이 해밍 무게 2e + 1 인 부호어의 받침이 슈타이너 (e + 1)-(n, 2e + 1, 1) 설계를 이루는 것과 같다는 것이고, 한 방향이 (1)과 (2)이다. 부호가 선형일 것을 요구하지 않는 점도 같다. 증명은 문헌을 가리킨다. Example 1.8 은 길이 7 인 해밍 부호의 해밍 무게 3 인 부호어 일곱 개가 파노 평면의 결합행렬의 행이라고 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F = \mathbb{Z}_2$이고 $n$이 자연수라 하자. $F^n$의 원소의 해밍 거리 $d_{\mathrm{H}}$는 [[hamming-distance|해밍 거리]], 해밍 무게 $\operatorname{wt}$는 [[hamming-weight|해밍 무게]], 블록 부호와 부호어는 [[block-code-and-minimum-distance|블록 부호와 최소 거리]], $e$개 이하의 오류를 정정하는 완전 부호는 [[perfect-code|완전 부호]], 해밍 행렬과 이진 해밍 부호는 [[hamming-code|해밍 부호]]의 것이다. 슈타이너계 $S(t, k, v)$는 [[t-design|t-설계]], $\operatorname{STS}(v)$는 [[steiner-triple-system|슈타이너 삼중계]]의 것이고, $C(n, i)$는 [[binomial-coefficient|이항계수]]이다.

**받침.** $N = \{1, \dots, n\}$이라 하자. $c \in F^n$에 대하여 $\operatorname{supp}(c) = \{i \in N : c_i \ne 0\}$을 $c$의 **받침**(support)이라 한다. $F$의 원소는 $0$과 $1$뿐이므로 $c$는 $\operatorname{supp}(c)$로 정해지고, $\operatorname{wt}(c) = |\operatorname{supp}(c)|$이다.

$e \ge 1$이 정수이고, $C$가 $F$ 위의 길이 $n$인 블록 부호로서 $0 \in C$이고 $|C| \ge 2$이며 $e$개 이하의 오류를 정정하는 완전 부호라 하자.
$$
\begin{aligned}
\mathcal{L} = \{\operatorname{supp}(c) :{}& c \in C, \\
&\operatorname{wt}(c) = 2e + 1\}
\end{aligned}
$$
로 둔다. 다음이 성립한다.

1. (담은 블록) $n \ge 2e + 1$이고, $0$이 아닌 모든 $c \in C$에서 $\operatorname{wt}(c) \ge 2e + 1$이다. 원소가 $e + 1$개인 $N$의 부분집합마다 그것을 포함하는 $L \in \mathcal{L}$이 정확히 하나 있다.
2. ($n > 2e + 1$인 경우) $(N, \mathcal{L})$은 슈타이너계 $S(e + 1, 2e + 1, n)$이고
   $$
   \begin{aligned}
   &C(2e + 1, e + 1) \cdot |\mathcal{L}| \\
   &\quad = C(n, e + 1)
   \end{aligned}
   $$
   이다.
3. ($n = 2e + 1$인 경우) $C$는 영벡터와 모든 좌표가 $1$인 단어로 이루어지고 $\mathcal{L} = \{N\}$이다. 이때는 블록의 크기가 점의 개수와 같으므로 $(N, \mathcal{L})$을 슈타이너계라 부르지 않는다.
4. (해밍 부호) $m \ge 2$이고 $H$가 $F$ 위의 행이 $m$개인 해밍 행렬이며 $l$번째 열이 $\mathbf{h}_l$이라 하자. $n = 2^m - 1$이고, $C = \operatorname{Ker} T_H$는 $e = 1$로 위의 가정을 만족한다. 이때
   $$
   \begin{aligned}
   \mathcal{L} = \bigl\{&\{i, j, l\} : \\
   &i, j, l\text{은 서로 다르고} \\
   &\mathbf{h}_i + \mathbf{h}_j = \mathbf{h}_l\bigr\}
   \end{aligned}
   $$
   이고 $(N, \mathcal{L})$은 $\operatorname{STS}(2^m - 1)$이다.

$e = 0$은 다루지 않는다. 그때 $C = F^n$이고 해밍 무게가 $1$인 부호어의 받침은 점 하나씩이다.
:::

:::english
Let $F = \mathbb{Z}_2$ and let $n$ be a natural number. The Hamming distance $d_{\mathrm{H}}$ and the Hamming weight $\operatorname{wt}$ on $F^n$, block codes and codewords, perfect codes correcting $e$ errors, Hamming matrices and binary Hamming codes are those of the respective items. Steiner systems $S(t, k, v)$ are those of the item on $t$-designs, $\operatorname{STS}(v)$ is a Steiner triple system of order $v$, and $C(n, i)$ is a binomial coefficient.

**Support.** Let $N = \{1, \dots, n\}$. For $c \in F^n$, the set $\operatorname{supp}(c) = \{i \in N : c_i \ne 0\}$ is called the **support** of $c$. Since $0$ and $1$ are the only elements of $F$, $c$ is determined by $\operatorname{supp}(c)$, and $\operatorname{wt}(c) = |\operatorname{supp}(c)|$.

Let $e \ge 1$ be an integer, and let $C$ be a block code of length $n$ over $F$ with $0 \in C$ and $|C| \ge 2$ that is a perfect code correcting $e$ errors. Put
$$
\begin{aligned}
\mathcal{L} = \{\operatorname{supp}(c) :{}& c \in C, \\
&\operatorname{wt}(c) = 2e + 1\}.
\end{aligned}
$$
The following hold.

1. (Blocks containing a set) We have $n \ge 2e + 1$, and $\operatorname{wt}(c) \ge 2e + 1$ for every nonzero $c \in C$. Every subset of $N$ with $e + 1$ elements is contained in exactly one $L \in \mathcal{L}$.
2. (The case $n > 2e + 1$) $(N, \mathcal{L})$ is a Steiner system $S(e + 1, 2e + 1, n)$ and
   $$
   \begin{aligned}
   &C(2e + 1, e + 1) \cdot |\mathcal{L}| \\
   &\quad = C(n, e + 1).
   \end{aligned}
   $$
3. (The case $n = 2e + 1$) $C$ consists of the zero vector and the word all of whose coordinates are $1$, and $\mathcal{L} = \{N\}$. Since the block size then equals the number of points, $(N, \mathcal{L})$ is not called a Steiner system.
4. (Hamming codes) Let $m \ge 2$ and let $H$ be a Hamming matrix over $F$ with $m$ rows and $l$-th column $\mathbf{h}_l$. Then $n = 2^m - 1$, and $C = \operatorname{Ker} T_H$ satisfies the assumptions above with $e = 1$. In this case
   $$
   \begin{aligned}
   \mathcal{L} = \bigl\{&\{i, j, l\} : \\
   &i, j, l \text{ are distinct and} \\
   &\mathbf{h}_i + \mathbf{h}_j = \mathbf{h}_l\bigr\}
   \end{aligned}
   $$
   and $(N, \mathcal{L})$ is an $\operatorname{STS}(2^m - 1)$.

The case $e = 0$ is not considered. Then $C = F^n$, and the supports of the codewords of Hamming weight $1$ are the single points.
:::

## 직관

도시 곳곳에 소방서를 두어 어느 집에서든 정해진 거리 안에 소방서가 꼭 하나 있게 했다고 합시다. 완전 부호가 이런 배치입니다. 집은 $F^n$의 단어이고 소방서는 부호어이며, 거리 $e$ 안에 부호어가 언제나 하나, 둘은 없습니다.

소방서 하나가 $0$에 있다고 하고, $0$의 담당 구역을 막 벗어난 집을 생각합니다. $1$이 $e + 1$개인 단어입니다. 이 집을 맡은 부호어 $c$는 $0$이 아닙니다. 부호어끼리는 $2e + 1$ 이상 떨어져 있고, $c$는 이 집에서 $e$ 안에 있으므로 $0$에서 많아야 $(e + 1) + e = 2e + 1$만큼 떨어져 있습니다. 그러니 거리는 꼭 $2e + 1$입니다. 두 부등식이 맞닿으려면 집은 $0$에서 $c$로 가는 길 위에 있어야 하고, 이것은 집의 $1$이 모두 $c$의 $1$의 자리에 있다는 뜻입니다.

자리 $e + 1$개를 고르는 것이 집을 고르는 것이고, 그 집을 맡은 부호어가 꼭 하나라는 것이 "고른 자리를 모두 담은 블록이 꼭 하나"가 됩니다.

## 증명

:::idea
원소가 $e + 1$개인 집합을 받침으로 하는 단어 $y$를 잡고, 완전 부호의 성질에서 $y$와 거리가 $e$ 이하인 하나뿐인 부호어를 본다.
:::

:::hint
$|A| = e + 1$, $|B| = 2e + 1$일 때, $A$와 $B$ 가운데 하나에만 속하는 원소의 개수가 $e$ 이하이면 $A$와 $B$는 어떤 관계입니까?
:::

:::proof
$x, y \in F^n$에 대하여 $D(x, y)$는 $\operatorname{supp}(x)$와 $\operatorname{supp}(y)$ 가운데 하나에만 속하는 자리의 집합이다. 따라서 $s = |\operatorname{supp}(x) \cap \operatorname{supp}(y)|$라 하면
$$
d_{\mathrm{H}}(x, y) = \operatorname{wt}(x) + \operatorname{wt}(y) - 2s
$$
이다. 이 식을 (ㄱ)이라 하자.

**(1).** 완전 부호의 (4)의 (i)에 의해 $d_{\min}(C) = 2e + 1$이다. $0 \in C$이므로 $0$이 아닌 $c \in C$에서 $\operatorname{wt}(c) = d_{\mathrm{H}}(c, 0) \ge 2e + 1$이다. $|C| \ge 2$이므로 그런 $c$가 있고 $n \ge \operatorname{wt}(c) \ge 2e + 1$이다.

$A \subseteq N$이고 $|A| = e + 1$이라 하자. $\operatorname{supp}(y) = A$인 $y \in F^n$을 잡으면 $\operatorname{wt}(y) = e + 1$이다. 완전 부호의 (1)에 의해 $d_{\mathrm{H}}(c, y) \le e$인 $c \in C$가 정확히 하나 있다.

이 $c$를 보자. $d_{\mathrm{H}}(0, y) = e + 1 > e$이므로 $c \ne 0$이고 $\operatorname{wt}(c) \ge 2e + 1$이다. 한편 해밍 무게의 (5)의 (ii)에 의해 $\operatorname{wt}(c) \le \operatorname{wt}(y) + d_{\mathrm{H}}(c, y) \le 2e + 1$이다. 따라서 $\operatorname{wt}(c) = 2e + 1$이다. $s = |A \cap \operatorname{supp}(c)|$라 하면 (ㄱ)에 의해 $(2e + 1) + (e + 1) - 2s \le e$이므로 $s \ge e + 1 = |A|$이고, $A \subseteq \operatorname{supp}(c)$이다. 곧 $\operatorname{supp}(c)$는 $A$를 포함하는 $\mathcal{L}$의 원소이다.

거꾸로 $c' \in C$이고 $\operatorname{wt}(c') = 2e + 1$이며 $A \subseteq \operatorname{supp}(c')$이면, (ㄱ)에서 $s = e + 1$이므로 $d_{\mathrm{H}}(c', y) = (2e + 1) - (e + 1) = e$이다. 이런 부호어는 하나뿐이므로 $c' = c$이다.

**(2).** $1 \le e + 1 \le 2e + 1 < n$이고 $\mathcal{L}$의 원소는 모두 원소가 $2e + 1$개이므로, (1)에 의해 $(N, \mathcal{L})$은 $S(e + 1, 2e + 1, n)$이다. 개수의 식은 t-설계의 (2)의 (i)에서 $s = 0$, $\lambda = 1$로 둔 것이다.

**(3).** $n = 2e + 1$이면 (1)에 의해 $0$이 아닌 부호어의 해밍 무게는 $n$이므로 그 부호어는 모든 좌표가 $1$인 단어이다. $|C| \ge 2$이므로 이 단어는 $C$에 속한다.

**(4).** 해밍 부호의 매개변수에 관한 [[parameters-of-hamming-code|정리]]의 (2)에 의해 $n = 2^m - 1$이고 $C \ne \{0\}$이다. $C$는 선형 부호이므로 $0 \in C$이고 $|C| \ge 2$이며, [[hamming-code-is-perfect|해밍 부호는 완전 부호이다]]의 (1)에 의해 $1$개 이하의 오류를 정정하는 완전 부호이다. $i$, $j$, $l$이 서로 다르고 $c$의 받침이 $\{i, j, l\}$이면 $Hc = \mathbf{h}_i + \mathbf{h}_j + \mathbf{h}_l$이다. $F$에서는 $1 + 1 = 0$이므로 $Hc = 0$인 것은 $\mathbf{h}_i + \mathbf{h}_j = \mathbf{h}_l$인 것과 같다. 이것이 $\mathcal{L}$의 식이다.

$m = 2$이면 $n = 3$이고, (3)에 의해 $\mathcal{L} = \{N\}$이므로 슈타이너 삼중계의 (1)의 (i)에 의해 $\operatorname{STS}(3)$이다. $m \ge 3$이면 $n \ge 7 > 3$이고, (2)에 의해 $(N, \mathcal{L})$은 $S(2, 3, n)$이므로 슈타이너 삼중계의 (1)의 (ii)에 의해 $\operatorname{STS}(n)$이다.
:::

## 예시와 반례

:::example[길이가 7인 해밍 부호]
$m = 3$이고 $l$번째 열을 $l$의 이진 표기로 잡읍시다. $\mathbf{h}_i + \mathbf{h}_j = \mathbf{h}_l$은 이진 표기를 받아올림 없이 더한 것입니다. $1 = 001$, $2 = 010$이면 $001 + 010 = 011$이므로 $\{1, 2, 3\}$이 블록입니다. 모두 적으면
$$
\begin{aligned}
&\{1, 2, 3\},\ \{1, 4, 5\},\ \{1, 6, 7\}, \\
&\{2, 4, 6\},\ \{2, 5, 7\}, \\
&\{3, 4, 7\},\ \{3, 5, 6\}
\end{aligned}
$$
일곱 개이고, $\operatorname{STS}(7)$의 블록의 개수 $\frac{7 \cdot 6}{6}$과 맞습니다.
:::

:::counterexample[반복 부호]
$n = 5$이고 $C = \{00000, 11111\}$이면 $C$는 $2$개 이하의 오류를 정정하는 완전 부호입니다. $1 + 5 + 10 = 16$이고 $2 \cdot 16 = 2^5$입니다. 이것은 (3)의 경우이고 블록은 점 전체 하나뿐입니다. $5 = 2 \cdot 2 + 1$이어서 $S(3, 5, 5)$라고 쓰고 싶지만, 설계의 정의는 블록이 점 전체인 것을 허락하지 않습니다.
:::

:::counterexample[영벡터가 없으면]
길이 $3$인 해밍 부호 $\{000, 111\}$의 모든 단어에 $100$을 더하면 $\{100, 011\}$입니다. 거리는 그대로이므로 이것도 $1$개 이하의 오류를 정정하는 완전 부호입니다. 그러나 해밍 무게가 $3$인 부호어가 없어 $\mathcal{L}$은 공집합입니다. $0 \in C$라는 가정이 필요합니다.
:::

## 확인 질문

:::check[길이가 $15$인 이진 해밍 부호에는 해밍 무게가 $3$인 부호어가 몇 개 있습니까?]
받침이 $\operatorname{STS}(15)$의 블록이므로 $\frac{15 \cdot 14}{6} = 35$개입니다.
:::

:::check[증명에서 완전 부호라는 가정 대신 $e$개 이하의 오류를 정정한다는 것만 쓰면 무엇이 남습니까?]
원소가 $e + 1$개인 집합을 포함하는 블록이 많아야 하나라는 것이 남습니다. 거리가 $e$ 이하인 부호어가 많아야 하나이기 때문입니다. 하나 이상 있다는 것은 모든 단어가 어떤 부호어에서 $e$ 안에 있다는 것에서 나오고, 이것은 완전 부호의 성질입니다.
:::
