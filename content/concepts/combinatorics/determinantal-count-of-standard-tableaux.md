---
title: 표준 타블로의 개수의 곱 공식
title_en: Product Formula for the Number of Standard Tableaux
aliases: [프로베니우스–영 공식, 표준 타블로의 개수를 차의 곱으로 쓴 식, Frobenius–Young formula, product formula for standard Young tableaux]
kind: theorem
field: combinatorics
msc: ["05E10", "05A15"]
level: undergrad
summary: "모양이 λ 인 표준 타블로의 개수를 n 의 계승, 수 l_i = λ_i + m − i 들의 차의 곱, l_i 의 계승으로 나타낸다. 가장 큰 글자의 칸을 떼는 점화식과 옮긴 보간 등식으로 증명하고, 칸을 뗄 때 개수가 몇 배가 되는지도 구한다."
requires: [integer-partition, young-diagram, standard-young-tableau, hook-lengths-in-a-row, shifted-interpolation-identity, factorial, factorial-from-zero, real-number-arithmetic, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, product-over-a-finite-set-in-a-commutative-ring, integral-domain, mathematical-induction]
proof: full
sources:
  - ref: grinberg-symmetric-group-algebra
    loc: "5.2.3. The hook length formula, Theorem 5.2.10 (Frobenius–Young formula)과 그 앞의 문단 (p.271)"
    checked: original
    note: "출처의 정리는 m 이 분할의 길이 k 일 때의 (1)이다. 출처는 이 공식이 1902년의 것이고('an older (1902) formula due to Frobenius and Young') 훅 길이 공식은 Frame, Robinson, Thrall 이 1954년에 이 공식에서 끌어냈다고 적는다. 이 항목은 m 을 길이보다 크게 잡는 것을 허락하고, 증명은 이 사이트가 점화식과 옮긴 보간 등식으로 썼다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.17 The hook length formula, 식 (5) (p.63)과 그 뒤의 조건 (p.64 첫 줄)"
    checked: original
    note: "출처는 같은 식을 대칭군의 기약 표현 V_λ 의 차원으로 진술하고 프로베니우스 지표 공식에서 얻는다. l_j = λ_j + N − j 이고 N 은 분할의 항의 개수 이상인 아무 수이다. 이 항목은 표현을 쓰지 않고 표준 타블로의 개수로 진술한다."
  - ref: ciocan-fontanine-weighted-hook-length
    loc: "Introduction, 식 (BR)과 (BRHL) (p.1); 2.1. The algebraic setup, 식 (1), (2) (pp.3–4)"
    checked: original
    note: "출처는 칸을 떼는 점화식이 있으므로 비의 합이 1 이라는 등식 (BRHL)을 보이면 훅 길이 공식이 귀납으로 나온다고 적는다. 귀납의 한 걸음은 2.1절에 식으로 적혀 있다. (1)의 증명이 같은 얼개를 l_i 로 쓴 식에 쓴다."
  - ref: prasad-introduction-to-schur-polynomials
    loc: "7. Schur to Complete and Elementary via Tableaux, Exercise 7.9 (p.10)"
    checked: original
    note: "증명이 쓰는 점화식이 이 연습문제의 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 $0$ 이상인 정수이고 $\lambda$는 $n$의 분할이다. 분할의 항 $\lambda_i$와 길이 $\ell(\lambda)$는 [[integer-partition|수의 분할과 합성열]]의 것이고, 떼어 낼 수 있는 칸 $c$와 $\lambda - c$는 [[young-diagram|영 그림과 켤레 분할]]의 것이다. $f^\lambda$는 모양이 $\lambda$인 [[standard-young-tableau|표준 타블로의 개수]]이다. 계승은 [[factorial-from-zero|0부터의 계승]]의 것이어서 $0! = 1$이다. 곱 $\prod$는 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]을 $\mathbb{R}$에서 쓴 것이고, 빈 집합 위의 곱은 $1$이다.

$m$은 $m \ge 1$이고 $m \ge \ell(\lambda)$인 정수라 하자. $J = \{1, \dots, m\}$, $\Delta = \{(i, j) \in J \times J : i < j\}$로 두고, $i \in J$마다 $l_i = \lambda_i + m - i$로 둔다. [[hook-lengths-in-a-row|한 행의 훅 길이]]의 (3)에 의해 $l_1 > \cdots > l_m \ge 0$이다. 다음이 성립한다.

1. (곱 공식)
   $$
   f^\lambda = n! \cdot \frac{\prod_{(i, j) \in \Delta} (l_i - l_j)}{\prod_{i \in J} l_i!}
   $$
2. ($m$에 무관함) (1)의 오른쪽은 $m \ge 1$이고 $m \ge \ell(\lambda)$인 모든 정수 $m$에서 같은 수이다.
3. (칸 하나를 뗄 때의 비) $n \ge 1$이라 하고, $i \in J$마다
   $$
   w_i = l_i \prod_{j \in J - \{i\}} \frac{l_i - 1 - l_j}{l_i - l_j}
   $$
   로 둔다.
   - (i) $\lambda$에서 떼어 낼 수 있는 칸 $c$가 $i$행에 있으면 $f^{\lambda - c} = \frac{w_i}{n} f^\lambda$이다.
   - (ii) $i$행에 떼어 낼 수 있는 칸이 없으면 $w_i = 0$이다.
:::

:::english
Let $n$ be a non-negative integer and $\lambda$ a partition of $n$. The parts $\lambda_i$ and the length $\ell(\lambda)$ are those of partitions of integers, and removable cells $c$ and $\lambda - c$ are those of Young diagrams. $f^\lambda$ is the number of standard tableaux of shape $\lambda$. Factorials are taken from zero on, so $0! = 1$. Products are products over finite sets taken in $\mathbb{R}$, and the product over the empty set is $1$.

Let $m$ be an integer with $m \ge 1$ and $m \ge \ell(\lambda)$. Put $J = \{1, \dots, m\}$ and $\Delta = \{(i, j) \in J \times J : i < j\}$, and for each $i \in J$ put $l_i = \lambda_i + m - i$. By (3) of hook lengths in a row, $l_1 > \cdots > l_m \ge 0$. The following hold.

1. (Product formula)
   $$
   f^\lambda = n! \cdot \frac{\prod_{(i, j) \in \Delta} (l_i - l_j)}{\prod_{i \in J} l_i!}
   $$
2. (Independence of $m$) The right-hand side of (1) is the same number for every integer $m$ with $m \ge 1$ and $m \ge \ell(\lambda)$.
3. (The ratio when one cell is removed) Let $n \ge 1$, and for each $i \in J$ put
   $$
   w_i = l_i \prod_{j \in J - \{i\}} \frac{l_i - 1 - l_j}{l_i - l_j}.
   $$
   - (i) If a removable cell $c$ of $\lambda$ lies in row $i$, then $f^{\lambda - c} = \frac{w_i}{n} f^\lambda$.
   - (ii) If row $i$ has no removable cell, then $w_i = 0$.
:::

## 직관

칸이 열 개인 분할 $(4, 3, 2, 1)$만 해도 표준 타블로가 $768$개나 되어 하나씩 늘어놓고 셀 수 없습니다. 점화식 $f^\lambda = \sum_c f^{\lambda - c}$을 쓰려면 칸을 뗀 분할의 값을 먼저 알아야 하고, 그것을 알려면 더 작은 분할로 내려가야 합니다. (1)은 $\lambda$의 항만 보고 한 번에 답을 줍니다.

식에 차의 곱이 있으므로 $l_i = l_j$인 두 행이 있으면 값은 $0$이 됩니다. 실제 분할에서는 $l$이 서로 다르므로 그런 일이 없지만, 칸을 떼는 셈에서는 이 $0$이 쓸모 있습니다. 떼어 낼 수 있는 칸이 없는 행에서 억지로 한 칸을 빼면, $l_i - 1$이 다음 행의 $l_{i+1}$과 같아져 식이 저절로 $0$이 됩니다. 칸이 없는 마지막 행에서는 $l_m = 0$이라는 인수가 같은 일을 합니다. 그래서 떼어 낼 수 있는 칸이 있는 행만 골라 더하는 합을 모든 행에 걸친 합으로 바꾸어도 됩니다.

남는 일은 그 합이 맞는지 보는 것이고, 분수가 섞인 합이 $n$ 하나로 정리되는 까닭은 [[shifted-interpolation-identity|옮긴 보간 등식]]이 줍니다.

## 증명

:::idea
오른쪽의 식이 표준 타블로의 개수와 같은 점화식을 만족한다는 것을 보인다. 칸을 떼면 $l_i$ 하나만 $1$ 줄어들므로 식의 비를 쉽게 구할 수 있고, 그 비의 합은 옮긴 보간 등식의 왼쪽이다.
:::

:::hint
$\lambda$에서 $i$행의 칸을 뗀 분할에 같은 $m$으로 식을 쓰면 $n!$, 차의 곱, $l_i!$이 각각 몇 배가 되는가?
:::

:::hint
$i$행에 떼어 낼 수 있는 칸이 없으면 $\lambda_i = \lambda_{i+1}$이다. $i < m$일 때와 $i = m$일 때 $l_i$에 관하여 무엇을 알 수 있는가?
:::

:::proof
$m \ge 1$인 정수 $m$을 하나 고정한다. $\ell(\lambda) \le m$인 수의 분할 $\lambda$에 대하여 $n = |\lambda|$로 두고, (1)의 오른쪽을 $F(\lambda)$로 쓴다. $l_i$가 서로 다르므로 차의 곱은 $0$이 아니고(가환환 값의 유한집합 위의 곱의 (8), $\mathbb{R}$는 [[integral-domain|정역]]이다), 계승도 $0$이 아니다. 따라서 $F(\lambda) \ne 0$이다.

**첫째 걸음: $w_i$가 $0$인 행.** $n \ge 1$이라 하고 $i \in J$라 하자. $i$행에 떼어 낼 수 있는 칸이 있는 것은 정확히 $\lambda_i > \lambda_{i+1}$일 때이다(영 그림과 켤레 분할의 (4)). $i$행에 그런 칸이 없으면 $\lambda_i = \lambda_{i+1}$이다. $i < m$이면 $l_{i+1} = \lambda_{i+1} + m - i - 1 = l_i - 1$이고, $i = m$이면 $\lambda_{m+1} = 0$이므로 $l_m = \lambda_m = 0$이다. 두 경우 모두 옮긴 보간 등식의 (2)에 의해 $w_i = 0$이다. 이것이 (3)의 (ii)이다.

**둘째 걸음: 떼어 낼 때 $F$의 비.** $n \ge 1$이고 $c$가 $\lambda$의 $i$행에 있는 떼어 낼 수 있는 칸이라 하자. $\lambda_i \ge 1$이므로 $i \le \ell(\lambda) \le m$이다. $\lambda - c$의 $i$번째 항은 $\lambda_i - 1$이고 나머지 항은 $\lambda$의 것과 같으므로 $\ell(\lambda - c) \le m$이다. $\lambda - c$에서 만든 수 $l$은 $l_i$만 $l_i - 1$로 바뀌고 나머지는 그대로이다. 식의 세 부분을 견준다.

- $n!$은 $(n - 1)!$이 되므로 $\frac{1}{n}$배가 된다.
- $l_i \ge \lambda_i \ge 1$이므로 $\frac{1}{l_i!}$은 $\frac{1}{(l_i - 1)!}$이 되어 $l_i$배가 된다.
- 차의 곱에서는 $i$가 들어 있는 쌍의 인수만 바뀐다. $j > i$이면 $l_i - l_j$가 $l_i - 1 - l_j$가 된다. $j < i$이면 $l_j - l_i$가 $l_j - l_i + 1$이 되고, 분자와 분모의 부호를 함께 바꾸면 비는 $\frac{l_i - 1 - l_j}{l_i - l_j}$이다. 어느 쪽이든 $j$마다 이 비를 곱한다.

곱하면 $F(\lambda - c) = \frac{w_i}{n} F(\lambda)$이다.

**(1)의 증명.** $\ell(\lambda) \le m$인 $\lambda$에서 $f^\lambda = F(\lambda)$임을 $n = |\lambda|$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $n = 0$이면 $\lambda = \emptyset$이고 $l_i = m - i$이다. $(i, j) \in \Delta$에서 $l_i - l_j = j - i$이다. $\Delta$를 첫째 성분으로 나누어 곱하면(가환환 값의 유한집합 위의 곱의 (7)) $i$마다 $j - i$의 곱이 $1 \cdot 2 \cdots (m - i) = l_i!$이므로 $F(\emptyset) = 1$이다. 표준 타블로의 개수의 (2)에 의해 $f^\emptyset = 1$이다.

$n \ge 1$이고 $n - 1$에서 성립한다고 하자. 표준 타블로의 개수의 (2)의 (iii)과 귀납 가정, 둘째 걸음에 의해
$$
f^\lambda = \sum_{c} f^{\lambda - c} = \sum_{c} \frac{w_{i(c)}}{n} F(\lambda)
$$
이다. 합은 떼어 낼 수 있는 칸 $c$ 전체에 걸치고 $i(c)$는 $c$의 행 번호이다. 한 행에는 떼어 낼 수 있는 칸이 많아야 하나이고, 그런 칸이 없는 행에서는 첫째 걸음에 의해 $w_i = 0$이다. 그러므로 합을 $J$ 전체로 넓혀도 같고([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3), (7)의 (iii)), 옮긴 보간 등식의 (1)과 한 행의 훅 길이의 (3)에 의해
$$
\begin{aligned}
f^\lambda &= \frac{F(\lambda)}{n} \sum_{i=1}^{m} w_i \\
&= \frac{F(\lambda)}{n} \Bigl( \sum_{i=1}^{m} l_i - \frac{m(m-1)}{2} \Bigr) \\
&= \frac{F(\lambda)}{n} \cdot n = F(\lambda)
\end{aligned}
$$
이다.

**(2)의 증명.** (1)의 왼쪽은 $m$과 관계없고, (1)은 조건을 만족하는 모든 $m$에서 성립한다.

**(3)의 (i)의 증명.** 둘째 걸음에 (1)을 $\lambda$와 $\lambda - c$에서 쓴다.
:::

## 예시와 반례

:::example[분할 (4, 2, 1) 의 표준 타블로는 35개이다]
$m = 3$이면 $l$은 $6, 3, 1$이고 차는 $3$, $5$, $2$입니다. $n = 7$이므로
$$
f^{(4, 2, 1)} = \frac{7! \cdot 3 \cdot 5 \cdot 2}{6! \cdot 3! \cdot 1!} = 7 \cdot 5 = 35
$$
입니다. $m = 4$이면 $l$은 $7, 4, 2, 0$이고 차의 곱은 $3 \cdot 5 \cdot 7 \cdot 2 \cdot 4 \cdot 2 = 1680$입니다. 식은 $\frac{7! \cdot 1680}{7! \cdot 4! \cdot 2! \cdot 0!} = \frac{1680}{48} = 35$로 같습니다.
:::

:::example[칸을 하나 뗀 세 분할의 개수]
위의 $m = 3$, $l = 6, 3, 1$에서 (3)의 수를 구하면
$$
\begin{aligned}
w_1 &= 6 \cdot \frac{2}{3} \cdot \frac{4}{5} = \frac{16}{5}, \\
w_2 &= 3 \cdot \frac{-4}{-3} \cdot \frac{1}{2} = 2, \\
w_3 &= 1 \cdot \frac{-6}{-5} \cdot \frac{-3}{-2} = \frac{9}{5}
\end{aligned}
$$
이고 합은 $7$입니다. $\frac{35}{7} = 5$를 곱하면 $f^{(3, 2, 1)} = 16$, $f^{(4, 1, 1)} = 10$, $f^{(4, 2)} = 9$입니다. $16 + 10 + 9 = 35$이므로 점화식과 맞습니다.
:::

:::counterexample[m 이 길이보다 작으면 틀린다]
$\lambda = (1, 1)$에서 $m = 1$로 두면 $l_1 = 1$이고 오른쪽은 $\frac{2!}{1!} = 2$입니다. 실제로는 $f^{(1, 1)} = 1$입니다. $m = 2$이면 $l$은 $2, 1$이고 $\frac{2! \cdot 1}{2! \cdot 1!} = 1$로 맞습니다.
:::

:::counterexample[l_i 대신 분할의 항을 그대로 쓸 수 없다]
$l_i$ 자리에 $\lambda_i$를 넣으면 같은 항이 둘 있는 분할에서는 차의 곱이 $0$이 됩니다. $\lambda = (2, 2)$이면 $0$이 나오지만 $f^{(2, 2)} = 2$입니다. $m - i$를 더하는 것은 같은 항도 서로 다른 수가 되게 하려는 것입니다.
:::

## 확인 질문

:::check[m = 1 로 쓸 수 있는 분할은 무엇이고, 그때 (1)은 무엇을 말하나요?]
길이가 $1$ 이하인 분할, 곧 $\emptyset$과 $(n)$($n \ge 1$)입니다. $l_1 = n$이고 차의 곱은 빈 곱이므로 (1)은 $f^\lambda = \frac{n!}{n!} = 1$입니다.
:::

:::check[분할 (2, 2, 2) 의 표준 타블로는 몇 개인가요?]
$m = 3$이면 $l$은 $4, 3, 2$이고 차의 곱은 $1 \cdot 2 \cdot 1 = 2$입니다. 따라서 $\frac{6! \cdot 2}{4! \cdot 3! \cdot 2!} = \frac{1440}{288} = 5$개입니다.
:::

:::check[m 을 하나 늘려도 식의 값이 같다는 것을 바로 계산해 볼 수 있나요?]
$m + 1$로 쓰면 $l_1, \dots, l_m$은 $l_1 + 1, \dots, l_m + 1$로 바뀌고 $l_{m+1} = 0$이 덧붙습니다. 원래 있던 쌍의 차는 그대로이고, 새 쌍 $(i, m + 1)$의 차 $l_i + 1$이 분자에 곱해집니다. 분모의 $l_i!$은 $(l_i + 1)! = l_i!\,(l_i + 1)$이 되므로 같은 수가 곱해져 지워집니다. $0! = 1$은 값을 바꾸지 않습니다.
:::
