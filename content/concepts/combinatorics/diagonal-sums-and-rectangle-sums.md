---
title: 대각선의 합과 직사각형의 합
title_en: Diagonal Sums and Rectangle Sums
aliases: [테두리 칸, 직사각형의 합, 역평면분할의 크기와 훅 길이, border box, rectangle sum]
kind: theorem
field: combinatorics
msc: ["05A17", "05A19"]
level: undergrad
summary: 정수표를 토글로 역평면분할에 옮기면, 영 그림의 테두리에 있는 칸마다 그 대각선 위의 새 값의 합이 왼쪽 위 직사각형 안의 처음 값의 합과 같다. 이것을 칸의 개수에 대한 귀납법으로 증명하고, 옮긴 표의 크기가 처음 값에 훅 길이를 곱해 더한 것임을 끌어낸다.
requires: [function, mathematical-induction, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, even-and-odd, sum-over-a-finite-set-in-an-abelian-group, integer-partition, young-diagram, hook-lengths-in-a-row, rim-hooks, plane-partition, toggle-on-diagonals, local-transformation-bijection]
proof: full
sources:
  - ref: hopkins-rsk-via-local-transformations
    loc: "1. Introduction, Definition 3 (p. 3)과 성질 (b) (p. 4); 2. The RSK algorithm via toggles, Definition 7 과 그 뒤 (p. 5), Proposition 11 (p. 8); 3. An application: hook-length formulas, Proposition 13 (p. 9)"
    checked: original
    note: "Definition 7 의 'border box' 가 테두리 칸, 'rectangle sum' 이 직사각형의 합이고, 대각선의 합은 Definition 3 의 것을 옮겨 쓴 것이다. (2)는 Proposition 11 이다. 출처는 직사각형의 합을 행의 합과 열의 합으로 고쳐 적어 귀납하고, 이 항목은 직사각형 넷의 포함과 배제로 귀납한다. 새 칸의 대각선의 합을 이웃한 세 대각선의 합으로 적는 식은 출처와 같다. (4)는 Proposition 13 에 해당한다. (3)의 개수는 출처가 Proposition 13 의 증명에서 쓰는 말, 곧 t_ij 가 드는 직사각형의 합이 훅 길이만큼 있다는 것이다. '직사각형 모양에서 읽는 열의 합과 행의 합'은 출처의 성질 (b)와 p. 5 의 설명에 있는 내용이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
수의 분할 $\lambda$와 크기 $|\lambda|$는 [[integer-partition|수의 분할과 합성열]]의 것이고, 영 그림 $[\lambda]$와 떼어 낼 수 있는 칸은 [[young-diagram|영 그림과 켤레 분할]]의 것이다. 정수표의 집합 $\operatorname{Arr}(\lambda)$, 정수표의 크기 $|T|$는 [[plane-partition|평면 분할]]의 것이고, 대각선 $t$와 그 위의 합 $\operatorname{ds}_t(T)$는 [[toggle-on-diagonals|대각선의 토글]]의 것이다. $\Psi_\lambda$는 [[local-transformation-bijection|표와 역평면분할의 전단사]]의 것이다. $\lambda \ne \emptyset$일 때 칸 $c$의 훅 길이 $\operatorname{h}_\lambda(c)$는 [[hook-lengths-in-a-row|한 행의 훅 길이]]의 것이고, 칸 $(i, j)$에서 정한 띠 $R_\lambda(i, j)$는 [[rim-hooks|테두리 띠]]의 것이다. 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]을 $\mathbb{Z}$에서 쓴 것이다.

**테두리 칸.** $(a, b) \in [\lambda]$이고 $(a + 1, b + 1) \notin [\lambda]$인 칸 $(a, b)$를 $\lambda$의 **테두리 칸**(border cell)이라 하고, 그 전체의 집합을 $\operatorname{Rim}(\lambda)$로 쓴다.

**직사각형의 합.** $T \in \operatorname{Arr}(\lambda)$이고 $a, b \ge 0$이 정수일 때
$$
\operatorname{rs}_{a,b}(T) = \sum_{\substack{(s, u) \in [\lambda] \\ s \le a,\ u \le b}} T(s, u)
$$
로 둔다. $a = 0$이거나 $b = 0$이면 빈 합이므로 $0$이다.

$T \in \operatorname{Arr}(\lambda)$이고 $U = \Psi_\lambda(T)$라 하자. 다음이 성립한다.

1. (대각선과 테두리) $\lambda$의 칸이 있는 대각선에는 테두리 칸이 정확히 하나 있다. 그 칸이 $(a, b)$이면 대각선은 $0 \le k < \min(a, b)$인 칸 $(a - k, b - k)$ 전체이다. 모든 $V \in \operatorname{Arr}(\lambda)$에 대하여 $|V| = \sum_{(a, b) \in \operatorname{Rim}(\lambda)} \operatorname{ds}_{b-a}(V)$이다.
2. (대각선의 합) 모든 테두리 칸 $(a, b)$에서
   $$
   \operatorname{ds}_{b-a}(U) = \operatorname{rs}_{a,b}(T)
   $$
   이다.
3. (칸을 덮는 직사각형) $\lambda \ne \emptyset$이고 $(i, j) \in [\lambda]$이면, $i \le a$이고 $j \le b$인 테두리 칸 $(a, b)$ 전체의 집합은 $R_\lambda(i, j)$이고 그 개수는 $\operatorname{h}_\lambda(i, j)$이다.
4. (크기) $\lambda \ne \emptyset$이면
   $$
   \begin{aligned}
   |U| &= \sum_{(a, b) \in \operatorname{Rim}(\lambda)} \operatorname{rs}_{a,b}(T) \\
   &= \sum_{c \in [\lambda]} \operatorname{h}_\lambda(c)\, T(c)
   \end{aligned}
   $$
   이다. $\lambda = \emptyset$이면 $|U| = 0$이다.

증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1), [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z8)을 쓰고, 정수끼리의 합과 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Partitions $\lambda$ and the size $|\lambda|$ are those of the entry on partitions of integers, and the Young diagram $[\lambda]$ and removable cells are those of the entry on Young diagrams. The set $\operatorname{Arr}(\lambda)$ of integer arrays and the size $|T|$ of an integer array are those of the entry on plane partitions, and the diagonal $t$ and the sum $\operatorname{ds}_t(T)$ on it are those of the entry on toggling along a diagonal. $\Psi_\lambda$ is that of the entry on the bijection between integer arrays and reverse plane partitions. For $\lambda \ne \emptyset$, the hook length $\operatorname{h}_\lambda(c)$ of a cell $c$ is that of the entry on hook lengths in a row, and the rim hook $R_\lambda(i, j)$ determined by a cell $(i, j)$ is that of the entry on rim hooks. Sums over finite sets are taken in $\mathbb{Z}$.

**Border cells.** A cell $(a, b)$ with $(a, b) \in [\lambda]$ and $(a + 1, b + 1) \notin [\lambda]$ is called a border cell of $\lambda$, and the set of all of them is written $\operatorname{Rim}(\lambda)$.

**Rectangle sums.** For $T \in \operatorname{Arr}(\lambda)$ and integers $a, b \ge 0$ put
$$
\operatorname{rs}_{a,b}(T) = \sum_{\substack{(s, u) \in [\lambda] \\ s \le a,\ u \le b}} T(s, u).
$$
If $a = 0$ or $b = 0$, this is an empty sum and hence $0$.

Let $T \in \operatorname{Arr}(\lambda)$ and $U = \Psi_\lambda(T)$. The following hold.

1. (Diagonals and the border) Every diagonal containing a cell of $\lambda$ contains exactly one border cell. If that cell is $(a, b)$, the diagonal consists of all the cells $(a - k, b - k)$ with $0 \le k < \min(a, b)$. For all $V \in \operatorname{Arr}(\lambda)$ we have $|V| = \sum_{(a, b) \in \operatorname{Rim}(\lambda)} \operatorname{ds}_{b-a}(V)$.
2. (Diagonal sums) For every border cell $(a, b)$
   $$
   \operatorname{ds}_{b-a}(U) = \operatorname{rs}_{a,b}(T).
   $$
3. (Rectangles covering a cell) If $\lambda \ne \emptyset$ and $(i, j) \in [\lambda]$, the set of all border cells $(a, b)$ with $i \le a$ and $j \le b$ is $R_\lambda(i, j)$, and their number is $\operatorname{h}_\lambda(i, j)$.
4. (Size) If $\lambda \ne \emptyset$, then
   $$
   \begin{aligned}
   |U| &= \sum_{(a, b) \in \operatorname{Rim}(\lambda)} \operatorname{rs}_{a,b}(T) \\
   &= \sum_{c \in [\lambda]} \operatorname{h}_\lambda(c)\, T(c).
   \end{aligned}
   $$
   If $\lambda = \emptyset$, then $|U| = 0$.

For computations and inequalities of integers the proof uses (Z1), the rules of computation and (Z5)–(Z8) accepted in the statement of the well-ordering principle, and the accepted fact that sums and products of integers are integers.
:::

## 직관

한 행짜리 표에서는 모든 칸이 테두리 칸이고 대각선마다 칸이 하나뿐입니다. 이때 (2)는 옮긴 표의 $j$번째 값이 처음 $j$개의 합이라는 말이고, 이미 아는 부분합입니다. (2)는 이것을 두 방향으로 넓힌 것입니다. 부분합 대신 왼쪽 위 직사각형의 합이 나오고, 그 값은 대각선에 있는 칸들에 나뉘어 들어 있습니다.

직사각형의 합은 네 직사각형 사이의 식으로 하나씩 늘려 갈 수 있습니다. 오른쪽 아래 구석의 값에, 위쪽을 뺀 직사각형과 왼쪽을 뺀 직사각형의 합을 더하고, 두 번 센 부분을 뺍니다. 칸을 하나 더할 때 대각선의 합이 바뀌는 식이 이것과 똑같은 모양입니다. 토글이 하는 일은 두 식을 맞추는 것입니다.

(4)는 이 결과를 테두리 전체에 걸쳐 더한 것입니다. 처음 표의 칸 $c$에 적힌 $1$은 $c$를 덮는 직사각형마다 한 번씩 세어지고, 그런 직사각형은 훅 길이만큼 있습니다. 그래서 칸 $c$에 $1$을 더하면 옮긴 표의 크기는 언제나 $\operatorname{h}_\lambda(c)$만큼 늘어납니다.

## 증명

:::idea
마지막 칸 하나를 뺀 모양에서 성립한다고 하고 칸을 더한다. 다른 테두리 칸에서는 양쪽이 모두 그대로이다. 새 칸에서는 대각선의 합의 변화식에 나오는 세 대각선의 끝이 위쪽, 왼쪽, 왼쪽 위 이웃이고, 귀납 가정이 이 셋을 직사각형의 합으로 바꾸어 준다.
:::

:::hint
$(i, j)$가 떼어 낼 수 있는 칸일 때 $(i - 1, j - 1)$은 $\lambda$의 테두리 칸이 아니다. $\lambda - (i, j)$에서는 어떤가?
:::

:::hint
$(i, j)$를 뺀 $i \times j$ 직사각형은 어떤 두 직사각형의 합집합이고, 그 교집합은 무엇인가?
:::

:::proof
**(1)의 증명.** 대각선 $t$에 $\lambda$의 칸이 있다고 하자. $[\lambda]$는 유한집합이므로 그 가운데 행의 번호 $a$가 가장 큰 칸 $(a, b)$가 있다(정렬 원리의 4). $(a + 1, b + 1)$은 같은 대각선의 자리이므로 칸이 아니고, $(a, b)$는 테두리 칸이다. 영 그림은 왼쪽과 위쪽으로 닫혀 있으므로(영 그림과 켤레 분할의 (2)) $0 \le k < \min(a, b)$인 $(a - k, b - k)$는 모두 칸이고, $a$가 가장 크므로 대각선의 칸은 이것이 전부이다. 이 가운데 $k \ge 1$인 칸은 $(a - k + 1, b - k + 1)$이 칸이므로 테두리 칸이 아니다. 따라서 테두리 칸은 하나이다.

칸 $(s, u)$에 그 대각선의 테두리 칸을 대응시키는 함수로 $[\lambda]$를 조각으로 나누면 $(a, b)$의 조각은 대각선 $b - a$이다. 아벨군 값의 유한집합 위의 합의 (8)에서 $|V|$의 식이 나온다.

**(2)의 증명.** $N = |\lambda|$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $N = 0$이면 테두리 칸이 없다. $N \ge 1$이라 하고, $c = (i, j)$를 마지막 행의 마지막 칸, $\mu = \lambda - c$, $T' = T|_{[\mu]}$, $S = \Psi_\mu(T')$이라 하자. 표와 역평면분할의 전단사의 (2)에 의해 $c$는 떼어 낼 수 있는 칸이고 $U = \operatorname{Tog}_{c}(S, T(c))$이다. $\mu$에서는 (2)가 성립한다고 하자. 다음 두 가지를 쓴다.

- $a \ge i$, $b \ge j$인 $\lambda$의 칸 $(a, b)$는 $c$뿐이다. 다른 칸이 있으면 $(i + 1, j)$나 $(i, j + 1)$이 칸이 되어 $c$를 떼어 낼 수 있다는 것(영 그림과 켤레 분할의 (4))과 어긋난다. 특히 $(i + 1, j + 1)$은 칸이 아니므로 $c$는 $\lambda$의 테두리 칸이다.
- $a < i$이거나 $b < j$이면 $\operatorname{rs}_{a,b}(T)$에 $c$에서의 값이 들지 않으므로 $\operatorname{rs}_{a,b}(T) = \operatorname{rs}_{a,b}(T')$이다.

*$(a, b) \ne c$인 테두리 칸.* $(a, b)$는 $\mu$의 칸이고 $(a + 1, b + 1)$은 $[\mu]$의 칸도 아니므로 $\mu$의 테두리 칸이다. (1)에 의해 $(a, b)$와 $c$는 다른 대각선에 있으므로 대각선의 토글의 (3)에 의해 $\operatorname{ds}_{b-a}(U) = \operatorname{ds}_{b-a}(S)$이다. 위의 첫째 사실에서 $a < i$이거나 $b < j$이므로 귀납 가정과 둘째 사실에 의해 이것은 $\operatorname{rs}_{a,b}(T') = \operatorname{rs}_{a,b}(T)$이다.

*$(a, b) = c$일 때.* $t = j - i$라 하자. 먼저 다음을 보인다.
$$
\begin{aligned}
\operatorname{ds}_{t+1}(S) &= \operatorname{rs}_{i-1,j}(T), \\
\operatorname{ds}_{t-1}(S) &= \operatorname{rs}_{i,j-1}(T), \\
\operatorname{ds}_t(S) &= \operatorname{rs}_{i-1,j-1}(T)
\end{aligned}
$$

- 첫째 식. $i \ge 2$이면 $(i - 1, j)$는 $\mu$의 칸이고 $(i, j + 1)$은 칸이 아니므로 $(i - 1, j)$는 대각선 $t + 1$에 있는 $\mu$의 테두리 칸이다. 귀납 가정을 쓴다. $i = 1$이면 대각선 $t + 1$의 칸 $(a, b)$는 $a \ge 1 = i$이고 $b = a + t + 1 \ge j + 1$이어야 하는데 그런 칸은 없으므로 양쪽이 $0$이다.
- 둘째 식. $j \ge 2$이면 $(i, j - 1)$은 $\mu$의 칸이고 $(i + 1, j)$는 칸이 아니므로 $(i, j - 1)$은 대각선 $t - 1$에 있는 $\mu$의 테두리 칸이다. $j = 1$이면 대각선 $t - 1$의 칸은 $b \ge 1 = j$이고 $a = b - t + 1 \ge i + 1$이어야 하므로 없고, 양쪽이 $0$이다.
- 셋째 식. $i, j \ge 2$이면 $(i - 1, j - 1)$은 $\mu$의 칸이고 $(i, j) = c$는 $\mu$의 칸이 아니므로 $(i - 1, j - 1)$은 대각선 $t$에 있는 $\mu$의 테두리 칸이다. $i = 1$이거나 $j = 1$이면 대각선 $t$의 칸 $(a, b)$는 $a \ge i$이고 $b \ge j$이므로 $c$뿐이고, $\mu$에서는 비어 있어 양쪽이 $0$이다.

귀납 가정이 주는 것은 $\operatorname{rs}(T')$의 값이고, 둘째 사실에 의해 $\operatorname{rs}(T)$의 값과 같다. 이제 $s \le i$, $u \le j$인 칸 $(s, u) \ne c$는 $s \le i - 1$이거나 $u \le j - 1$이다. 첫째 조건의 칸과 둘째 조건의 칸이 겹치는 부분은 $s \le i - 1$, $u \le j - 1$인 칸이다. 아벨군 값의 유한집합 위의 합의 (7)로 합집합을 나누어 세면
$$
\begin{aligned}
\operatorname{rs}_{i,j}(T) ={}& T(c) + \operatorname{rs}_{i-1,j}(T) \\
&+ \operatorname{rs}_{i,j-1}(T) \\
&- \operatorname{rs}_{i-1,j-1}(T)
\end{aligned}
$$
이다. 앞의 세 식을 넣으면 오른쪽은 $T(c) + \operatorname{ds}_{t+1}(S) + \operatorname{ds}_{t-1}(S) - \operatorname{ds}_t(S)$이고, 대각선의 토글의 (3)에 의해 $\operatorname{ds}_t(U)$와 같다.

**(3)의 증명.** 테두리 띠의 정의에서 $R_\lambda(i, j)$는 $a \ge i$, $b \ge j$, $(a + 1, b + 1) \notin [\lambda]$인 칸 $(a, b)$ 전체의 집합이다. 이것이 진술의 집합이고, 원소의 개수는 테두리 띠의 (1)에 의해 $\operatorname{h}_\lambda(i, j)$이다.

**(4)의 증명.** $\lambda = \emptyset$이면 $U$는 빈 함수이므로 $|U| = 0$이다. $\lambda \ne \emptyset$이라 하자. 첫 등식은 $V = U$로 둔 (1)과 (2)에서 나온다. 테두리 칸 $e = (a, b)$와 칸 $c = (i, j)$에 대하여 $i \le a$이고 $j \le b$이면 $w(e, c) = T(c)$, 아니면 $w(e, c) = 0$으로 둔다. $c$에 대하여 더하면 $\operatorname{rs}_{a,b}(T)$이고, $e$에 대하여 더하면 (3)에 의해 $\operatorname{h}_\lambda(c)\,T(c)$이다. 아벨군 값의 유한집합 위의 합의 (9)로 두 합의 차례를 바꾸면 둘째 등식이 나온다.
:::

## 예시와 반례

:::example[$2 \times 3$ 모양에서 네 테두리 칸을 모두 확인하기]
$\lambda = (3, 3)$이고 왼쪽이 $T$, 오른쪽이 $U = \Psi_\lambda(T)$입니다.
$$
\begin{array}{ccc}
1 & 0 & 2 \\
0 & 3 & 1
\end{array}
\qquad
\begin{array}{ccc}
0 & 2 & 3 \\
1 & 4 & 5
\end{array}
$$
테두리 칸은 $(1, 3)$, $(2, 1)$, $(2, 2)$, $(2, 3)$입니다. $U$의 대각선의 합은 차례로 $3$, $1$, $0 + 4 = 4$, $2 + 5 = 7$입니다. $T$의 직사각형의 합은 $1 + 0 + 2 = 3$, $1 + 0 = 1$, $1 + 0 + 0 + 3 = 4$, 그리고 전체의 합 $7$로 같습니다.

훅 길이는 첫째 행이 $4, 3, 2$, 둘째 행이 $3, 2, 1$이므로 (4)의 마지막 합은 $4 \cdot 1 + 2 \cdot 2 + 2 \cdot 3 + 1 \cdot 1 = 15$입니다. $U$의 여섯 값의 합도 $15$입니다.
:::

:::example[직사각형 모양에서 읽는 열의 합과 행의 합]
$\lambda = (b^a)$이면 테두리 칸은 마지막 행과 마지막 열의 칸입니다. $(a, u)$에서 $\operatorname{rs}_{a,u}(T)$는 처음 $u$개의 열에 있는 값의 합이고, $(s, b)$에서 $\operatorname{rs}_{s,b}(T)$는 처음 $s$개의 행에 있는 값의 합입니다. 따라서 $T$의 열의 합과 행의 합은 $U$의 대각선의 합에서 이웃한 것끼리의 차로 읽힙니다. 앞의 예에서 $T$의 열의 합 $1, 3, 3$은 $1$, $4 - 1$, $7 - 4$입니다.
:::

:::counterexample[테두리 칸이 아닌 칸에서 끊은 대각선의 합]
$\lambda = (2, 2)$이고 $T$의 첫째 행이 $1, 0$, 둘째 행이 $0, 0$이면 $U$의 첫째 행은 $0, 1$, 둘째 행은 $1, 1$입니다. $(1, 1)$은 테두리 칸이 아닙니다. 그 칸에서 끊어 $U(1, 1)$만 보면 $0$이고 $\operatorname{rs}_{1,1}(T) = 1$과 다릅니다. 대각선을 끝까지 더한 $U(1, 1) + U(2, 2) = 1$은 $\operatorname{rs}_{2,2}(T) = 1$과 같습니다.
:::

:::counterexample[같은 대각선의 합을 갖는 다른 역평면분할]
(2)의 값만으로는 $T$나 $U$가 정해지지 않습니다. $\lambda = (2, 2)$에서 첫째 행이 $0, 1$, 둘째 행이 $1, 2$인 역평면분할과 모든 값이 $1$인 역평면분할은 대각선 $-1, 0, 1$의 합이 모두 $1, 2, 1$입니다. 두 역평면분할에 대응하는 정수표는 각각 $(a, b, c, d) = (1, 0, 0, 1)$과 $(0, 1, 1, 0)$입니다.
:::

## 확인 질문

:::check[모양이 $(4, 2, 1)$인 영 그림의 테두리 칸은 무엇인가요?]
$(1, 2)$, $(1, 3)$, $(1, 4)$, $(2, 1)$, $(2, 2)$, $(3, 1)$의 여섯 개입니다. $(1, 1)$은 $(2, 2)$가 칸이므로 테두리 칸이 아닙니다. 대각선의 번호는 차례로 $1, 2, 3, -1, 0, -2$로 모두 다르고, 개수 $6$은 $(1, 1)$의 훅 길이 $4 + 3 - 1$과 같습니다.
:::

:::check[$T$가 칸 $c$ 하나에서만 $1$이고 나머지에서 $0$이면 $\Psi_\lambda(T)$의 크기는 얼마인가요?]
(4)에 의해 $\operatorname{h}_\lambda(c)$입니다. 예를 들어 $\lambda = (2, 2)$이고 $c = (1, 2)$이면 $\Psi_\lambda(T)$의 첫째 행은 $0, 1$, 둘째 행은 $0, 1$이고 크기 $2$는 $(1, 2)$의 훅 길이입니다.
:::
