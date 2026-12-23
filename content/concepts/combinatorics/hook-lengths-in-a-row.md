---
title: 한 행의 훅 길이
title_en: Hook Lengths in a Row
aliases: [훅, 훅 길이, 영 그림의 훅, 훅 모양 분할, hook, hook length, hook of a cell, hook partition]
kind: lemma
field: combinatorics
msc: ["05E10", "05A17"]
level: undergrad
summary: "영 그림의 칸마다 그 칸과 오른쪽, 아래쪽의 칸을 모은 것이 훅이고 그 개수가 훅 길이이다. 분할의 항에 행 번호만큼을 더한 수 l_i 로 한 행의 훅 길이 전체를 적을 수 있고, 그 곱은 l_i 의 계승을 l 들의 차의 곱으로 나눈 것이다."
requires: [integer-partition, young-diagram, natural-numbers-are-infinite, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, injective-surjective-bijective, factorial, factorial-from-zero, real-number-arithmetic, integral-domain, finite-sums-in-a-ring, product-over-a-finite-set-in-a-commutative-ring, prime-number, well-ordering-principle, even-and-odd]
proof: full
sources:
  - ref: grinberg-symmetric-group-algebra
    loc: "5.2.3. The hook length formula, Theorem 5.2.8 (pp.269–270), Exercise 5.2.4 (p.271); 5.1.3. Some notations regarding partitions, Definition 5.1.9 (p.261); 5.24.2. Arms, legs and hooks, Proposition 5.24.8 (pp.673–675)"
    checked: original
    note: "훅의 정의는 Theorem 5.2.8 안에 있는 것이다. 출처는 훅을 칸의 집합 H_λ(c) 로 두고 그 개수를 |H_λ(c)| 로 쓴다. 훅의 개수가 행에서 센 λ_i − j + 1 과 열에서 센 λᵗ_j − i 의 합이라는 것은 Proposition 5.24.8 이고, (1)의 (i)과 같은 셈이다. Definition 5.1.9 의 'hook partition' 이 (2)의 (iv)에 나오는 훅 모양 분할이다. Exercise 5.2.4 는 훅 길이 공식과 l_i 로 쓴 공식이 동치임을 보이라는 문제이며, (5)를 모든 행에 대하여 곱하면 그 문제의 답이 된다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.17 The hook length formula, Theorem 4.53 의 증명 (p.64)"
    checked: original
    note: "출처의 증명은 l₁! 을 l₁ − l_j 들의 곱으로 나눈 것이 l₁ − l_j 와 다른 k 들의 곱이고, 그 인수가 첫 행의 훅 길이라고 적은 뒤('It is easy to see that the factors in this product are exactly the hooklengths h(i, 1)') 첫 행을 지우고 되풀이한다. (4)의 (ii)와 (5)가 그 문장을 모든 행에서 증명한 것이다. 출처는 칸 (i, j) 를 i ≤ λ_j 로 정하므로 행과 열의 번호의 순서가 이 사이트와 반대이다."
  - ref: ciocan-fontanine-weighted-hook-length
    loc: "1. Definitions and notations (p.3)"
    checked: original
    note: "출처도 훅 길이를 λ_i + λ′_j − i − j + 1 로 적고, 훅 길이가 1 인 것과 모서리인 것이 같다고 말한다. (2)의 (ii)이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 $0$ 이상인 정수이고 $\lambda$는 $n$의 분할이다. 항 $\lambda_i$($i > \ell(\lambda)$이면 $0$)와 길이 $\ell(\lambda)$는 [[integer-partition|수의 분할과 합성열]]의 것이고, 영 그림 $[\lambda]$와 칸, 켤레 분할 $\lambda'$, 떼어 낼 수 있는 칸은 [[young-diagram|영 그림과 켤레 분할]]의 것이다. 계승 $l!$은 [[factorial-from-zero|0부터의 계승]]의 것이어서 $0! = 1$이다. 유한집합과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 것이다. 합 $\sum$은 [[finite-sums-in-a-ring|환의 유한 합]], 곱 $\prod$는 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]을 $\mathbb{R}$에서 쓴 것이다. $\prod_{j=1}^{a}$는 $\{1, \dots, a\}$ 위의 곱이고 $a = 0$이면 $1$이다.

**훅.** 칸 $c = (i, j) \in [\lambda]$에 대하여, $c$와 $i$행에서 $c$의 오른쪽에 있는 칸 전체, $j$열에서 $c$의 아래쪽에 있는 칸 전체를 모은 집합을 $\lambda$에서 $c$의 **훅**(hook)이라 한다. 정수
$$
\operatorname{h}_\lambda(i, j) = (\lambda_i - j) + (\lambda'_j - i) + 1
$$
을 $c$의 **훅 길이**(hook length)라 하고 $\operatorname{h}_\lambda(c)$로도 쓴다.

다음이 성립한다.

1. (개수와 켤레) $(i, j) \in [\lambda]$이라 하자.
   - (i) $(i, j)$의 훅의 원소는 $\operatorname{h}_\lambda(i, j)$개이다. 특히 $\operatorname{h}_\lambda(i, j) \ge 1$이다.
   - (ii) $\operatorname{h}_{\lambda'}(j, i) = \operatorname{h}_\lambda(i, j)$이다.
2. (크기) $(i, j) \in [\lambda]$이라 하자.
   - (i) $(r, s) \in [\lambda]$이고 $r \ge i$, $s \ge j$, $(r, s) \ne (i, j)$이면 $\operatorname{h}_\lambda(r, s) < \operatorname{h}_\lambda(i, j)$이다.
   - (ii) $\operatorname{h}_\lambda(i, j) = 1$인 것은 정확히 $(i, j)$가 $\lambda$에서 떼어 낼 수 있는 칸일 때이다.
   - (iii) $\operatorname{h}_\lambda(1, 1) = \lambda_1 + \ell(\lambda) - 1$이고 $\operatorname{h}_\lambda(i, j) \le \operatorname{h}_\lambda(1, 1) \le n$이다.
   - (iv) $\operatorname{h}_\lambda(i, j) = n$인 것은 정확히 $(i, j) = (1, 1)$이고 $\lambda = (n - k, 1^k)$인 정수 $k$($0 \le k \le n - 1$)가 있을 때이다. 이때 $k = \ell(\lambda) - 1$이다. 이런 꼴의 분할을 **훅 모양 분할**이라 한다.

$m$은 $m \ge 1$이고 $m \ge \ell(\lambda)$인 정수라 하자. $1 \le i \le m$인 정수 $i$마다 $l_i = \lambda_i + m - i$로 두고 $M = \{l_1, \dots, l_m\}$으로 둔다.

3. (수 $l_i$) $l_1 > l_2 > \cdots > l_m \ge 0$이고 $\sum_{i=1}^{m} l_i = n + \frac{m(m-1)}{2}$이다. $l_i = 0$인 것은 정확히 $i = m$이고 $\lambda_m = 0$일 때이다.
4. (한 행의 훅 길이) $1 \le i \le m$이라 하자.
   - (i) $1 \le j < j' \le \lambda_i$이면 $\operatorname{h}_\lambda(i, j) > \operatorname{h}_\lambda(i, j')$이다. 곧 $i$행의 훅 길이 $\lambda_i$개는 서로 다르다.
   - (ii) $i$행의 훅 길이 전체의 집합은 다음과 같다.
     $$
     \begin{aligned}
     &\{\operatorname{h}_\lambda(i, j) : 1 \le j \le \lambda_i\} \\
     &\quad = \{l_i - p : 0 \le p < l_i, \\
     &\qquad\quad p \notin M\}
     \end{aligned}
     $$
     여기서 $p$는 정수이다. $\lambda_i = 0$이면 두 집합은 공집합이다.
   - (iii) $1 \le j \le \lambda_i$이면, $l_i - \operatorname{h}_\lambda(i, j) < l_k < l_i$인 $k$($1 \le k \le m$)는 정확히 $i < k \le \lambda'_j$인 정수이다. 그런 $k$는 $\lambda'_j - i$개이다.
5. (한 행의 곱) $1 \le i \le m$이고 $J_i = \{k \in \mathbb{Z} : i < k \le m\}$이면
   $$
   \prod_{j=1}^{\lambda_i} \operatorname{h}_\lambda(i, j) = \frac{l_i!}{\prod_{k \in J_i} (l_i - l_k)}
   $$
   이다.

증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1), [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을 쓰고, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Let $n$ be a non-negative integer and $\lambda$ a partition of $n$. The parts $\lambda_i$ (zero for $i > \ell(\lambda)$) and the length $\ell(\lambda)$ are those of partitions of integers, and the Young diagram $[\lambda]$, its cells, the conjugate partition $\lambda'$ and removable cells are those of Young diagrams. Factorials $l!$ are taken from zero on, so $0! = 1$. Finite sets and the number of elements $|A|$ are as usual. Sums are finite sums in a ring and products are products over finite sets, both taken in $\mathbb{R}$. The product $\prod_{j=1}^{a}$ is over $\{1, \dots, a\}$ and equals $1$ if $a = 0$.

**Hooks.** For a cell $c = (i, j) \in [\lambda]$, the set consisting of $c$, all cells of row $i$ to the right of $c$, and all cells of column $j$ below $c$ is called the **hook** of $c$ in $\lambda$. The integer
$$
\operatorname{h}_\lambda(i, j) = (\lambda_i - j) + (\lambda'_j - i) + 1
$$
is called the **hook length** of $c$ and is also written $\operatorname{h}_\lambda(c)$.

The following hold.

1. (Size and conjugation) Let $(i, j) \in [\lambda]$.
   - (i) The hook of $(i, j)$ has $\operatorname{h}_\lambda(i, j)$ elements. In particular $\operatorname{h}_\lambda(i, j) \ge 1$.
   - (ii) $\operatorname{h}_{\lambda'}(j, i) = \operatorname{h}_\lambda(i, j)$.
2. (Magnitude) Let $(i, j) \in [\lambda]$.
   - (i) If $(r, s) \in [\lambda]$ with $r \ge i$, $s \ge j$ and $(r, s) \ne (i, j)$, then $\operatorname{h}_\lambda(r, s) < \operatorname{h}_\lambda(i, j)$.
   - (ii) $\operatorname{h}_\lambda(i, j) = 1$ if and only if $(i, j)$ is a removable cell of $\lambda$.
   - (iii) $\operatorname{h}_\lambda(1, 1) = \lambda_1 + \ell(\lambda) - 1$ and $\operatorname{h}_\lambda(i, j) \le \operatorname{h}_\lambda(1, 1) \le n$.
   - (iv) $\operatorname{h}_\lambda(i, j) = n$ if and only if $(i, j) = (1, 1)$ and $\lambda = (n - k, 1^k)$ for some integer $k$ with $0 \le k \le n - 1$. In that case $k = \ell(\lambda) - 1$. A partition of this form is called a **hook partition**.

Let $m$ be an integer with $m \ge 1$ and $m \ge \ell(\lambda)$. For each integer $i$ with $1 \le i \le m$ put $l_i = \lambda_i + m - i$, and put $M = \{l_1, \dots, l_m\}$.

3. (The numbers $l_i$) $l_1 > l_2 > \cdots > l_m \ge 0$ and $\sum_{i=1}^{m} l_i = n + \frac{m(m-1)}{2}$. Moreover $l_i = 0$ if and only if $i = m$ and $\lambda_m = 0$.
4. (Hook lengths in a row) Let $1 \le i \le m$.
   - (i) If $1 \le j < j' \le \lambda_i$, then $\operatorname{h}_\lambda(i, j) > \operatorname{h}_\lambda(i, j')$. Thus the $\lambda_i$ hook lengths in row $i$ are distinct.
   - (ii) The set of all hook lengths in row $i$ is as follows.
     $$
     \begin{aligned}
     &\{\operatorname{h}_\lambda(i, j) : 1 \le j \le \lambda_i\} \\
     &\quad = \{l_i - p : 0 \le p < l_i, \\
     &\qquad\quad p \notin M\}
     \end{aligned}
     $$
     Here $p$ is an integer. If $\lambda_i = 0$, both sets are empty.
   - (iii) If $1 \le j \le \lambda_i$, then the $k$ with $1 \le k \le m$ and $l_i - \operatorname{h}_\lambda(i, j) < l_k < l_i$ are exactly the integers with $i < k \le \lambda'_j$. There are $\lambda'_j - i$ of them.
5. (Product over a row) If $1 \le i \le m$ and $J_i = \{k \in \mathbb{Z} : i < k \le m\}$, then
   $$
   \prod_{j=1}^{\lambda_i} \operatorname{h}_\lambda(i, j) = \frac{l_i!}{\prod_{k \in J_i} (l_i - l_k)}.
   $$

In the proof we use, for integer arithmetic and inequalities, (Z1) of prime numbers and the laws and (Z5)–(Z7) accepted in the well-ordering principle, and the fact accepted in even and odd integers that sums and differences of integers are integers.
:::

## 직관

칸 하나에서 오른쪽 끝까지, 또 아래쪽 끝까지 뻗은, ㄱ자를 좌우로 뒤집은 모양이 훅입니다. 훅 길이는 이 모양에 들어가는 칸의 수입니다. 오른쪽으로 가거나 아래로 가면 남은 칸이 줄어드니 훅 길이도 줄고, 더 갈 곳이 없는 칸, 곧 떼어 낼 수 있는 칸에서 $1$이 됩니다.

한 행의 훅 길이를 왼쪽부터 읽으면 줄어들기는 하는데 수를 건너뛸 때가 있습니다. 열의 길이가 짧아지는 곳에서 아래쪽으로 뻗은 부분이 한꺼번에 짧아지기 때문입니다. (4)의 (ii)는 어떤 수를 건너뛰는지를 말합니다. $i$행의 훅 길이는 $1$부터 $l_i$까지의 수에서 아래 행들과의 차 $l_i - l_k$를 뺀 나머지입니다.

$l_i = \lambda_i + m - i$는 분할의 항에 행마다 다른 수를 더해 같은 항도 서로 다르게 만든 것입니다. 이웃한 두 항이 같으면 $l$은 정확히 $1$ 차이 나고, 이웃한 두 항이 $d$만큼 차이 나면 $l$은 $d + 1$만큼 차이 납니다. $m$은 $\ell(\lambda)$보다 크게 잡아도 됩니다. 그러면 $l_i$가 모두 같은 만큼 커지고 뒤에 작은 수가 덧붙는데, 새로 생기는 $1$부터 $l_i$까지의 수는 덧붙은 행과의 차로 모두 지워져 훅 길이의 집합은 그대로입니다.

## 증명

:::idea
$i$행 $j$열의 훅 길이를 $l_i$에서 뺀 수 $p_j$는 $m + j - 1 - \lambda'_j$이다. 이 수가 $l_1, \dots, l_{\lambda'_j}$보다 작고 $l_{\lambda'_j + 1}, \dots, l_m$보다 크다는 것을 보이면 $p_j \notin M$이다. 그다음은 개수를 견준다.
:::

:::hint
$k \le \lambda'_j$이면 $\lambda_k \ge j$이고, $k > \lambda'_j$이면 $\lambda_k \le j - 1$이다. 두 경우에 $l_k$를 $p_j$와 견주어 보아라.
:::

:::hint
$0 \le p < l_i$인 정수 가운데 $M$에 속하는 것은 몇 개인가?
:::

:::proof
**쓰는 사실.** 자연수 $a$, $b$에 대하여 $b \le \lambda_a$인 것과 $a \le \lambda'_b$인 것이 동치이다(영 그림과 켤레 분할의 (3)의 (i)). 이것을 이 증명에서 **행과 열의 조건**이라 한다. $a \le b$이면 $\lambda_a \ge \lambda_b$이고 $\lambda'_a \ge \lambda'_b$이다(수의 분할과 합성열의 (2)).

**(1)의 증명.** (i) $i$행의 칸은 $1 \le s \le \lambda_i$인 $(i, s)$이므로 $c$의 오른쪽에 있는 것은 $\lambda_i - j$개이다. 행과 열의 조건에 의해 $j$열의 칸은 $1 \le r \le \lambda'_j$인 $(r, j)$이므로 $c$의 아래쪽에 있는 것은 $\lambda'_j - i$개이다. 두 집합과 $\{c\}$는 둘씩 서로소이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 훅의 원소는 $\operatorname{h}_\lambda(i, j)$개이다. 훅은 $c$를 원소로 가지므로 이 수는 $1$ 이상이다. (ii) $(j, i) \in [\lambda']$이고 $(\lambda')' = \lambda$이므로 $\operatorname{h}_{\lambda'}(j, i) = (\lambda'_j - i) + (\lambda_i - j) + 1$이다.

**(2)의 증명.** (i) $r \ge i$, $s \ge j$이므로 $\lambda_r - s \le \lambda_i - j$이고 $\lambda'_s - r \le \lambda'_j - i$이다. $s > j$이면 앞의 부등식이, $r > i$이면 뒤의 부등식이 $<$이다. 둘 가운데 하나는 성립하므로 더하면 된다.

(ii) $\lambda_i - j \ge 0$이고 $\lambda'_j - i \ge 0$이므로, $\operatorname{h}_\lambda(i, j) = 1$인 것은 정확히 $\lambda_i = j$이고 $\lambda'_j = i$일 때이다. $(i, j) \in [\lambda]$이므로 이것은 $(i, j + 1) \notin [\lambda]$이고 $(i + 1, j) \notin [\lambda]$인 것과 같은 말이고, 영 그림과 켤레 분할의 (4)를 쓴다.

(iii) $\lambda'_1 = \ell(\lambda)$이므로(영 그림과 켤레 분할의 (3)의 (iii)) 첫 등식이 성립한다. 둘째는 (i)에서 나온다. $[\lambda]$는 왼쪽과 위로 닫혀 있으므로(영 그림과 켤레 분할의 (2)) $(1, 1) \in [\lambda]$이고, $(1, 1)$의 훅은 원소가 $n$개인 집합 $[\lambda]$의 부분집합이므로 $\operatorname{h}_\lambda(1, 1) \le n$이다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)).

(iv) $\operatorname{h}_\lambda(i, j) = n$이라 하자. $(i, j)$의 훅은 $[\lambda]$의 부분집합이고 원소의 개수가 같으므로 $[\lambda]$ 전체이다(유한집합의 부분집합의 (2)). 그러므로 $(1, 1)$이 훅에 속한다. 훅의 칸은 행 번호가 $i$ 이상이고 열 번호가 $j$ 이상이므로 $(i, j) = (1, 1)$이다. $[\lambda]$의 칸은 모두 $1$행이나 $1$열에 있으므로 $r \ge 2$이면 $(r, 2) \notin [\lambda]$, 곧 $\lambda_r \le 1$이다. $k = \ell(\lambda) - 1$로 두면 $\lambda_2 = \cdots = \lambda_{k+1} = 1$이고, 항의 합이 $n$이므로 $\lambda_1 = n - k$이다. $\lambda_1 \ge 1$에서 $k \le n - 1$이다. 거꾸로 $\lambda = (n - k, 1^k)$이고 $0 \le k \le n - 1$이면 $\ell(\lambda) = k + 1$이고 (iii)에 의해 $\operatorname{h}_\lambda(1, 1) = (n - k) + (k + 1) - 1 = n$이다.

**(3)의 증명.** $1 \le i < m$이면 $l_i - l_{i+1} = \lambda_i - \lambda_{i+1} + 1 \ge 1$이고, $l_m = \lambda_m \ge 0$이다. $i < m$이면 $l_i > l_m \ge 0$이므로 $l_i = 0$인 것은 $i = m$이고 $\lambda_m = 0$일 때뿐이고, 그때는 $l_m = 0$이다. $m \ge \ell(\lambda)$이므로 $\sum_{i=1}^{m} \lambda_i = n$이고, $m - i$는 $i$가 $1$부터 $m$까지일 때 $m - 1, \dots, 1, 0$이므로 그 합은 $\frac{m(m-1)}{2}$이다.

**(4)의 증명.** $1 \le j \le \lambda_i$인 정수 $j$마다
$$
p_j = l_i - \operatorname{h}_\lambda(i, j) = m + j - 1 - \lambda'_j
$$
로 둔다. $j < j'$이면 $\lambda'_j \ge \lambda'_{j'}$이므로 $p_j < p_{j'}$이다. 이것이 (i)이다. $\lambda'_j \le \lambda'_1 = \ell(\lambda) \le m$이고 $j \ge 1$이므로 $p_j \ge 0$이고, (1)의 (i)에 의해 $p_j < l_i$이다.

$1 \le k \le m$이라 하자. $k \le \lambda'_j$이면 행과 열의 조건에 의해 $\lambda_k \ge j$이므로
$$
\begin{aligned}
l_k &\ge j + m - k \\
&\ge j + m - \lambda'_j \\
&= p_j + 1
\end{aligned}
$$
이다. $k > \lambda'_j$이면 $\lambda_k \le j - 1$이고 $k \ge \lambda'_j + 1$이므로
$$
\begin{aligned}
l_k &\le (j - 1) + m - k \\
&\le (j - 1) + m - \lambda'_j - 1 \\
&= p_j - 1
\end{aligned}
$$
이다. 따라서 $p_j \notin M$이고, $l_k > p_j$인 것은 정확히 $k \le \lambda'_j$일 때이다. (3)에 의해 $l_k < l_i$인 것은 정확히 $k > i$일 때이므로 (iii)이 성립한다. $j \le \lambda_i$에서 $i \le \lambda'_j \le m$이므로 그런 $k$는 $\lambda'_j - i$개이다.

(ii) $P = \{p \in \mathbb{Z} : 0 \le p < l_i\}$로 두면 $|P| = l_i$이다. (3)에 의해 $P \cap M = \{l_k : k \in J_i\}$이고 이 집합의 원소는 $m - i$개이다. 따라서 $|P - M| = l_i - (m - i) = \lambda_i$이다(서로소인 합집합의 원소의 개수의 (2)). $\{p_j : 1 \le j \le \lambda_i\}$는 $P - M$의 부분집합이고 원소가 $\lambda_i$개이므로 $P - M$과 같다(유한집합의 부분집합의 (2)). $\operatorname{h}_\lambda(i, j) = l_i - p_j$이므로 (ii)이다. $\lambda_i = 0$일 때에도 이 셈은 그대로 맞고 두 집합은 공집합이다.

**(5)의 증명.** (4)의 증명의 $P$와 $M$을 쓴다. $p$에 $l_i - p$를 대응시키는 함수는 $P$에서 $\{1, \dots, l_i\}$로의 전단사이다. [[factorial|계승]]의 (3)과 가환환 값의 유한집합 위의 곱의 (2)의 (ii), (3)에 의해 $\prod_{p \in P} (l_i - p) = l_i!$이다($l_i = 0$이면 두 쪽은 $1$이다). 같은 항목의 (6)의 (ii)로 $P$를 $P - M$과 $P \cap M$으로 나누면
$$
\begin{aligned}
l_i! &= \prod_{p \in P - M} (l_i - p) \prod_{p \in P \cap M} (l_i - p) \\
&= \prod_{j=1}^{\lambda_i} \operatorname{h}_\lambda(i, j) \prod_{k \in J_i} (l_i - l_k)
\end{aligned}
$$
이다. 둘째 등식은 $j$에 $p_j$를 대응시키는 $\{1, \dots, \lambda_i\}$에서 $P - M$으로의 전단사와, $k$에 $l_k$를 대응시키는 $J_i$에서 $P \cap M$으로의 전단사로 곱을 옮긴 것이다. $k \in J_i$이면 $l_i - l_k \ne 0$이고 $\mathbb{R}$는 [[integral-domain|정역]]이므로 뒤의 곱은 $0$이 아니다(가환환 값의 유한집합 위의 곱의 (8)). 양쪽을 그것으로 나눈다.
:::

## 예시와 반례

:::example[분할 (4, 2, 1) 의 훅 길이]
칸마다 훅 길이를 적으면
$$
\begin{array}{cccc} 6 & 4 & 2 & 1 \\ 3 & 1 \\ 1 \end{array}
$$
입니다. 예를 들어 $(1, 1)$에서는 오른쪽에 세 칸, 아래쪽에 두 칸이 있어 $3 + 2 + 1 = 6$이고, $1$이 적힌 세 칸이 떼어 낼 수 있는 칸입니다.

$m = 3$이면 $l_1 = 6$, $l_2 = 3$, $l_3 = 1$입니다. $1$행에서는 $1$부터 $6$까지의 수에서 $6 - 3 = 3$과 $6 - 1 = 5$를 빼면 $6, 4, 2, 1$이 남고, 곱은 $\frac{6!}{3 \cdot 5} = 48$입니다.
:::

:::example[m 을 길이보다 크게 잡아도 같은 답이 나온다]
같은 분할 $(4, 2, 1)$에서 $m = 4$로 두면 $l$은 $7, 4, 2, 0$입니다. $1$행에서는 $1$부터 $7$까지의 수에서 $7 - 4 = 3$, $7 - 2 = 5$, $7 - 0 = 7$을 빼므로 다시 $6, 4, 2, 1$이 남습니다. 넷째 행에는 칸이 없고 $l_4 = 0$이며, (5)의 두 쪽은 $1$입니다.
:::

:::counterexample[m 이 길이보다 작으면 틀린다]
$\lambda = (2, 1)$이면 $1$행의 훅 길이는 $3$과 $1$입니다. $m = 1$로 두면 $l_1 = 2$이고 (4)의 (ii)의 오른쪽은 $\{2, 1\}$이 되어 맞지 않습니다. 둘째 행이 $1$행의 훅에 들어 있는데 $l$에는 나타나지 않기 때문입니다. 증명에서는 $p_j \ge 0$을 보일 때 $\ell(\lambda) \le m$을 씁니다.
:::

:::counterexample[오른쪽 위와 왼쪽 아래의 칸은 견줄 수 없다]
(2)의 (i)은 한 칸이 다른 칸의 오른쪽이나 아래쪽(또는 둘 다)에 있을 때만 말합니다. $(4, 2, 1)$에서 $\operatorname{h}_\lambda(1, 2) = 4 > 3 = \operatorname{h}_\lambda(2, 1)$이지만, 켤레 분할 $(3, 2, 1, 1)$에서는 (1)의 (ii)에 의해 같은 두 자리의 훅 길이가 $3$과 $4$로 뒤바뀝니다.
:::

## 확인 질문

:::check[분할 (3, 3, 1) 의 2행의 훅 길이를 l 로 구하면 무엇인가요?]
$m = 3$이면 $l$은 $5, 4, 1$입니다. $1$부터 $4$까지의 수에서 $4 - 1 = 3$을 빼면 $4, 2, 1$이 남습니다. $(2, 1)$에서 직접 세면 오른쪽에 두 칸, 아래쪽에 한 칸이 있어 $4$이고, $(2, 2)$에서는 $2$, $(2, 3)$에서는 $1$입니다.
:::

:::check[훅 길이를 모두 알면 분할을 알 수 있나요?]
어느 칸의 것인지를 모르면 알 수 없습니다. $(3, 1)$의 훅 길이는 $4, 2, 1, 1$이고, 켤레 분할 $(2, 1, 1)$의 훅 길이도 $4, 2, 1, 1$입니다. (1)의 (ii)에 의해 켤레인 두 분할은 훅 길이를 크기순으로 적은 것이 늘 같습니다.
:::

:::check[n ≥ 1 일 때 가장 큰 훅 길이가 l₁ 과 같은 것은 언제인가요?]
$m = \ell(\lambda)$일 때뿐입니다. 가장 큰 훅 길이는 $\operatorname{h}_\lambda(1, 1) = \lambda_1 + \ell(\lambda) - 1$이고 $l_1 = \lambda_1 + m - 1$이기 때문입니다.
:::
