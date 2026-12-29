---
title: 아다마르 설계
title_en: Hadamard Designs
aliases: [Hadamard design, Hadamard designs, 아다마르 2-설계, 아다마르 3-설계, Hadamard 3-design]
kind: theorem
field: combinatorics
msc: ["05B20", "05B05"]
level: undergrad
summary: 위수가 4m인 정규형 아다마르 행렬에서 첫 행과 첫 열을 떼면 점이 4m − 1개인 대칭 설계가 되고, 거꾸로 그런 대칭 설계에서 아다마르 행렬을 되찾는다. 첫 행만 떼면 세 점마다 담은 블록의 수가 같은 설계가 된다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, cartesian-product, finite-set, number-of-elements-is-unique, disjoint-union-count, matrix, matrix-product, transpose, sum-over-a-finite-set, prime-number, prime-power-divisors, congruence-modulo-n, block-design, t-design, symmetric-design, block-design-examples, hadamard-matrix, kronecker-product-and-sylvester-matrices, paley-hadamard-matrices]
proof: full
sources:
  - ref: potapov-perfect-combinatorial-structures
    loc: "18.4절 Proposition 18.12 와 그 증명, 그 뒤의 문단, p.199. 18.5절 Problems, 158, p.200"
    checked: original
    note: "Proposition 18.12 와 그 뒤의 문단이 (1)의 두 방향이다. 출처의 m 은 이 항목의 m − 1 이고, 출처는 행을 블록으로 한다. 이 항목은 열을 블록으로 하고 m ≥ 2 인 까닭을 밝힌다. 문제 158 은 아다마르 행렬의 행과 거기에 −1 을 곱한 행을 함께 모아 직교 배열을 얻으라는 것이고, (2)가 한 행에서 두 부호의 블록을 모두 잡는 것과 같은 발상이다. (2)의 증명은 아다마르 행렬의 세 열이 같은 부호를 갖는 행의 개수에서 나온다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.1절, Example 1.5, p.9. 1.3.2절, Example 1.9, 1.10, p.12"
    checked: original
    note: "Example 1.5 와 1.9 의 3-(8, 4, 1) 설계는 예시 '위수 8'에서 (2)로 얻는 설계와 매개변수가 같다. Example 1.10 은 2-(11, 5, 2) 설계를 Hadamard 의 이름을 붙여 부르고, 예시 '위수 12'의 매개변수와 같다."
  - ref: nica-spectral-graph-theory
    loc: "Theorem 6.14, p. 35–36; 두 족의 매개변수와 Proposition 6.16, p. 36"
    checked: original
    note: "Theorem 6.14 의 이분그래프의 매개변수가 (3)의 (ii)의 대칭 설계의 것이고, p. 36 의 I_n(2)의 매개변수 (2ⁿ − 1, 2ⁿ⁻¹ − 1, 2ⁿ⁻² − 1)이 (3)의 (i)의 것이다. 출처는 유한체에서 바로 만들고, 이 항목은 아다마르 행렬에서 (1)로 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$m \ge 2$가 정수라 하자. 위수 $4m$인 아다마르 행렬과 정규형은 [[hadamard-matrix|아다마르 행렬]]의 것이고, $H$의 $(i, j)$ 성분을 $h_{i,j}$로 쓴다. $2$-$(v, k, \lambda)$ 설계는 [[block-design|블록 설계]], $3$-설계와 슈타이너계는 [[t-design|t-설계]], 대칭 설계는 [[symmetric-design|대칭 설계]]의 것이다. $N_0 = \{1, 2, \dots, 4m\}$, $N_1 = \{2, 3, \dots, 4m\}$이라 하자.

1. (정규형과 대칭 설계)
   - (i) $H$가 위수 $4m$인 정규형 아다마르 행렬이면, $j \in N_1$마다
     $$
     B_j = \{i \in N_1 : h_{i,j} = 1\}
     $$
     로 둘 때 $(N_1, (B_j)_{j \in N_1})$은 대칭 $2$-$(4m - 1, 2m - 1, m - 1)$ 설계이다.
   - (ii) 거꾸로 $(N_1, (B_j)_{j \in N_1})$이 대칭 $2$-$(4m - 1, 2m - 1, m - 1)$ 설계이면, 첫째 행과 첫째 열의 성분이 모두 $1$이고 $i, j \in N_1$에서 $i \in B_j$이면 $h_{i,j} = 1$, 아니면 $h_{i,j} = -1$인 행렬 $H$는 위수 $4m$인 정규형 아다마르 행렬이다.
   - (iii) (i)과 (ii)는 서로 역이다. 따라서 위수 $4m$인 아다마르 행렬이 있는 것은 정확히 대칭 $2$-$(4m - 1, 2m - 1, m - 1)$ 설계가 있을 때이다.
2. ($3$-설계) $H$가 위수 $4m$인 아다마르 행렬이고 첫째 행의 성분이 모두 $1$이라 하자. $i \in N_1$과 $\varepsilon \in \{1, -1\}$마다
   $$
   B_{i, \varepsilon} = \{j \in N_0 : h_{i,j} = \varepsilon\}
   $$
   로 두면, $N_1 \times \{1, -1\}$로 첨수가 붙은 이 족은 $N_0$ 위의 $3$-$(4m, 2m, m - 1)$ 설계이다. 블록은 $2(4m - 1)$개이고 서로 다르며, 블록의 여집합도 블록이다.
3. (있는 경우)
   - (i) $k \ge 3$이 정수이면 대칭 $2$-$(2^k - 1, 2^{k-1} - 1, 2^{k-2} - 1)$ 설계와 $3$-$(2^k, 2^{k-1}, 2^{k-2} - 1)$ 설계가 있다.
   - (ii) $p$가 [[prime-number|소수]]이고 $r$이 자연수이며 $q = p^r$이 $q \equiv 3 \pmod 4$이고 $q \ge 7$이면, 대칭 $2$-$\left(q, \frac{q - 1}{2}, \frac{q - 3}{4}\right)$ 설계와 $3$-$\left(q + 1, \frac{q + 1}{2}, \frac{q - 3}{4}\right)$ 설계가 있다.

$m = 1$이면 (1)의 $B_j$는 원소가 하나이고 어느 두 점도 한 블록에 함께 들지 않는다. 블록 설계는 $k \ge 2$이고 $\lambda \ge 1$일 때만 정하므로 $m \ge 2$로 둔다.
:::

:::english
Let $m \ge 2$ be an integer. Hadamard matrices of order $4m$ and the normalized form are those of the item on Hadamard matrices, and $h_{i,j}$ denotes the $(i, j)$ entry of $H$. $2$-$(v, k, \lambda)$ designs, $3$-designs and Steiner systems, and symmetric designs are those of the respective items. Let $N_0 = \{1, 2, \dots, 4m\}$ and $N_1 = \{2, 3, \dots, 4m\}$.

1. (Normalized matrices and symmetric designs)
   - (i) If $H$ is a normalized Hadamard matrix of order $4m$ and
     $$
     B_j = \{i \in N_1 : h_{i,j} = 1\}
     $$
     for $j \in N_1$, then $(N_1, (B_j)_{j \in N_1})$ is a symmetric $2$-$(4m - 1, 2m - 1, m - 1)$ design.
   - (ii) Conversely, if $(N_1, (B_j)_{j \in N_1})$ is a symmetric $2$-$(4m - 1, 2m - 1, m - 1)$ design, then the matrix $H$ whose first row and first column consist of $1$ and which has, for $i, j \in N_1$, $h_{i,j} = 1$ if $i \in B_j$ and $h_{i,j} = -1$ otherwise, is a normalized Hadamard matrix of order $4m$.
   - (iii) (i) and (ii) are inverse to each other. Hence a Hadamard matrix of order $4m$ exists if and only if a symmetric $2$-$(4m - 1, 2m - 1, m - 1)$ design exists.
2. ($3$-designs) Let $H$ be a Hadamard matrix of order $4m$ whose first row consists of $1$. For $i \in N_1$ and $\varepsilon \in \{1, -1\}$ put
   $$
   B_{i, \varepsilon} = \{j \in N_0 : h_{i,j} = \varepsilon\}.
   $$
   This family, indexed by $N_1 \times \{1, -1\}$, is a $3$-$(4m, 2m, m - 1)$ design on $N_0$. It has $2(4m - 1)$ blocks, they are distinct, and the complement of a block is a block.
3. (Existence)
   - (i) If $k \ge 3$ is an integer, there are a symmetric $2$-$(2^k - 1, 2^{k-1} - 1, 2^{k-2} - 1)$ design and a $3$-$(2^k, 2^{k-1}, 2^{k-2} - 1)$ design.
   - (ii) If $p$ is a prime, $r$ is a natural number, and $q = p^r$ satisfies $q \equiv 3 \pmod 4$ and $q \ge 7$, there are a symmetric $2$-$\left(q, \frac{q - 1}{2}, \frac{q - 3}{4}\right)$ design and a $3$-$\left(q + 1, \frac{q + 1}{2}, \frac{q - 3}{4}\right)$ design.

If $m = 1$, each $B_j$ in (1) has one element and no two points lie together in a block. Since block designs are defined only for $k \ge 2$ and $\lambda \ge 1$, we take $m \ge 2$.
:::

## 직관

설문지에 그렇다와 아니다로 답하는 물음이 여러 개 있다고 합시다. 행은 응답자, 열은 물음이고 $1$은 그렇다, $-1$은 아니다입니다. 아다마르 행렬이라는 것은 어느 두 응답자도 물음의 꼭 절반에서 답이 같다는 뜻입니다. 물음마다 "그렇다"고 답한 사람을 모으면 블록이 하나씩 생깁니다.

정규형에서는 첫 응답자가 모두 그렇다고 답하고 첫 물음에는 모두가 그렇다고 답합니다. 이 둘은 아무것도 가려내지 않으므로 떼어 냅니다. 남은 응답자 $4m - 1$명 가운데 두 사람이 함께 "그렇다"고 답한 물음은 원래 $m$개이고, 떼어 낸 첫 물음을 빼면 $m - 1$개입니다. 어느 두 사람에서나 같으므로 설계입니다.

(2)에서는 "아니다"라고 답한 사람들도 블록으로 칩니다. 부호를 가리지 않게 되면서 두 점이 아니라 세 점까지 고르게 됩니다. 아다마르 행렬에서 세 행의 답이 모두 같은 자리의 수가 언제나 전체의 $\frac{1}{4}$이라는 사실이 그대로 설계의 $\lambda$가 됩니다.

## 증명

:::idea
정규형의 두 행이 함께 $1$인 열의 개수와 세 열의 성분이 모두 같은 행의 개수를 아다마르 행렬의 (4)와 (5)에서 읽는다. 거꾸로는 두 행의 곱의 합을 네 종류의 열로 나누어 센다.
:::

:::hint
(1)의 (ii)에서 두 점 $x$, $y$에 대하여 둘 다 담은 블록, $x$만 담은 블록, $y$만 담은 블록, 둘 다 담지 않은 블록은 몇 개씩입니까?
:::

:::proof
**(1)의 (i).** 아다마르 행렬의 (5)를 열에 쓰면 $j \in N_1$인 열에는 $1$이 $2m$개 있고, $h_{1,j} = 1$이므로 $|B_j| = 2m - 1$이다. $i, i' \in N_1$이 서로 다르면 같은 (5)에 의해 $h_{i,j} = h_{i',j} = 1$인 $j \in N_0$은 $m$개이고, $j = 1$이 그 가운데 하나이므로 $j \in N_1$은 $m - 1$개이다. $m \ge 2$에서 $4m - 1 > 2m - 1 \ge 2$이고 $m - 1 \ge 1$이므로 $2$-$(4m - 1, 2m - 1, m - 1)$ 설계이다. 첨수의 개수가 $|N_1| = 4m - 1$이므로 대칭 설계이다.

**(1)의 (ii).** $H$의 성분은 모두 $1$이거나 $-1$이다. 서로 다른 두 행의 곱의 합이 $0$임을 보이면 아다마르 행렬의 (1)에 의해 충분하다. 대칭 설계의 (1)에 의해 한 점을 담은 블록은 $2m - 1$개이다. $i \in N_1$이면 첫째 행과 $i$번째 행의 곱의 합은
$$
\begin{aligned}
&1 + (2m - 1) \\
&\quad - \bigl((4m - 1) - (2m - 1)\bigr) = 0
\end{aligned}
$$
이다. $i, i' \in N_1$이 서로 다르다고 하자. 두 점을 모두 담은 블록은 $m - 1$개, $i$만 담은 블록과 $i'$만 담은 블록은 저마다 $(2m - 1) - (m - 1) = m$개이고, 둘 다 담지 않은 블록은 $(4m - 1) - (m - 1) - 2m = m$개이다. 따라서 두 행의 곱의 합은
$$
1 + (m - 1) - 2m + m = 0
$$
이다. $H$의 첫째 행과 첫째 열은 모두 $1$이므로 정규형이다.

**(1)의 (iii).** 정규형 $H$의 성분은 첫째 행과 첫째 열이 $1$이고 나머지는 $i \in B_j$인지로 정해지므로 두 대응은 서로 역이다. 위수 $4m$인 아다마르 행렬이 있으면 아다마르 행렬의 (3)에 의해 정규형이 있다. 또 대칭 $2$-$(4m - 1, 2m - 1, m - 1)$ 설계가 있으면 점과 첨수가 $4m - 1$개씩이므로, 블록 설계의 (6)에 의해 이름을 바꾸어 점의 집합과 첨수의 집합을 모두 $N_1$로 할 수 있다.

**(2).** $i \in N_1$이면 첫째 행과 $i$번째 행의 곱의 합이 $0$이므로 $i$번째 행에는 $1$과 $-1$이 $2m$개씩 있고, $|B_{i, \varepsilon}| = 2m$이다. $j$, $j'$, $j''$이 $N_0$의 서로 다른 세 원소라 하자. 세 점을 모두 담은 $B_{i, \varepsilon}$이 있는 것은 $h_{i,j} = h_{i,j'} = h_{i,j''}$인 것이고, 그때 $\varepsilon$은 그 공통의 값 하나이다. $H^T$에 아다마르 행렬의 (4)의 (ii)를 쓰면 세 열의 성분이 모두 같은 행은 $\frac{4m}{4} = m$개이고, 첫째 행이 그 가운데 하나이므로 $i \in N_1$은 $m - 1$개이다. $m \ge 2$이므로 $1 \le 3 \le 2m < 4m$이고 $m - 1 \ge 1$이다. 따라서 $3$-$(4m, 2m, m - 1)$ 설계이다.

첨수는 $2(4m - 1)$개이고 $N_0 - B_{i, \varepsilon} = B_{i, -\varepsilon}$이다. $B_{i, \varepsilon} = B_{i', \varepsilon'}$이고 $i \ne i'$이면 $i$번째 행과 $i'$번째 행이 같거나 부호만 다르므로 곱의 합이 $4m$이거나 $-4m$이 되어 $0$이 아니다. 이것은 어긋나므로 $i = i'$이고, $B_{i, 1}$과 $B_{i, -1}$은 서로소이고 공집합이 아니므로 $\varepsilon = \varepsilon'$이다.

**(3).** (i) $4m = 2^k$으로 두면 $k \ge 3$에서 $m = 2^{k-2} \ge 2$이다. [[kronecker-product-and-sylvester-matrices|크로네커 곱과 실베스터의 아다마르 행렬]]의 (2)에 의해 위수 $2^k$인 정규형 아다마르 행렬이 있으므로 (1)과 (2)를 쓴다. (ii) $4m = q + 1$로 두면 $q \ge 7$에서 $m \ge 2$이고, [[paley-hadamard-matrices|페일리의 아다마르 행렬]]의 (5)에 의해 위수 $q + 1$인 아다마르 행렬이 있다. 정규형으로 바꾸어 (1)과 (2)를 쓴다. $2m - 1 = \frac{q - 1}{2}$이고 $m - 1 = \frac{q - 3}{4}$이다.
:::

## 예시와 반례

:::example[위수 8]
$m = 2$이면 (1)은 대칭 $2$-$(7, 3, 1)$ 설계, 곧 위수 $2$인 유한 사영평면을 줍니다. (2)는 $3$-$(8, 4, 1)$ 설계, 곧 슈타이너계 $S(3, 4, 8)$이고 블록이 $14$개입니다. 여덟 점 가운데 어느 세 점을 골라도 그것을 담은 네 점짜리 블록이 꼭 하나입니다.
:::

:::example[위수 12]
$q = 11$이면 $m = 3$이고 대칭 $2$-$(11, 5, 2)$ 설계와 $3$-$(12, 6, 2)$ 설계를 얻습니다. 앞의 매개변수는 [[block-design-examples|블록 설계의 예]]의 (5)에 있는 설계의 것입니다. 거꾸로 그 설계의 점과 첨수에 $2$부터 $12$까지의 이름을 붙이고 (1)의 (ii)를 쓰면 위수 $12$인 아다마르 행렬이 나옵니다.
:::

:::counterexample[위수 4]
$m = 1$이면 위수 $4$인 정규형에서 첫 행과 첫 열을 뗀 $3 \times 3$ 부분은 행마다, 열마다 $1$이 하나씩입니다. $B_j$는 모두 한 점이고 어느 두 점도 한 블록에 함께 들지 않습니다. 행렬은 있지만 (1)이 말하는 설계는 없습니다.
:::

:::counterexample[정규형이 아니면]
정규형의 둘째 행에 $-1$을 곱해도 아다마르 행렬이지만, 첫째 열에 $-1$이 생겨 정규형이 아닙니다. $m = 2$이면 이때 (1)의 $B_j$ 가운데 일부는 원소가 $2$개, 일부는 $4$개가 되어 크기가 일정하지 않습니다. 첫 행과 첫 열을 모두 $1$로 맞춘 다음에 떼어야 합니다.
:::

## 확인 질문

:::check[(2)의 설계에서 두 점을 모두 담은 블록은 몇 개입니까?]
[[t-design|t-설계]]의 (2)의 (ii)에 의해 $(2m - 2)\lambda_2 = (4m - 2)(m - 1)$이므로 $\lambda_2 = 2m - 1$개입니다. 두 열의 성분이 같은 행이 $2m$개이고 첫째 행을 뺀 것과 맞습니다.
:::

:::check[대칭 $2$-$(15, 7, 3)$ 설계가 있습니까?]
있습니다. $4m - 1 = 15$에서 $m = 4$이고 $2m - 1 = 7$, $m - 1 = 3$입니다. (3)의 (i)에서 $k = 4$로 둔 것입니다.
:::
