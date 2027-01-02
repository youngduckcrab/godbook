---
title: 삽입 정렬
title_en: Insertion Sort
aliases: [끼워 넣기 정렬, 삽입정렬, 배열의 역전의 수, insertion sort, number of inversions of an array]
kind: theorem
field: computer-science
msc: ["68P10", "68W40", "05A05"]
level: undergrad
summary: 값을 앞에서부터 하나씩, 이미 정렬된 앞부분의 알맞은 곳에 끼워 넣는 정렬이 안정하게 정렬한다는 것을 불변식으로 증명한다. 자리를 맞바꾸는 횟수는 역전의 수와 같고, 비교의 횟수를 역전의 수로 정확히 나타내어 가장 적을 때, 가장 많을 때, 모든 순열에 대한 평균을 구한다.
requires: [sorting-problem, binary-search, integer-logarithm, algorithm-and-step-count, asymptotic-notation, symmetric-group, function-composition, number-of-injections, factorial, counting-by-fibres, sum-over-a-finite-set, finite-sum-of-reals]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "Preface, p.ii (이름); 1장 Recursion 의 Exercises, 13번, p.51 (배열의 역전)"
    checked: original
    note: "출처는 삽입 정렬을 독자가 아는 정렬 가운데 하나로 이름만 든다. 배열의 역전을 i < j 이고 A[i] > A[j] 인 쌍으로 정하고, 그 수가 정렬된 배열에서 0, 거꾸로 정렬된 배열에서 n(n − 1)/2 라고 적는 것은 13번이다. 그 문제는 병합 정렬을 고쳐 역전의 수를 빨리 세라고 한다. 알고리즘의 상태와 걸음, (1)–(4)의 진술과 증명은 이 사이트가 적은 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
배열, 자리, 자리의 순서 $\prec_x$, 자리의 열, 비교, 안정한 정렬 $\sigma_x$, $S_n$은 [[sorting-problem|배열과 정렬]]의 것이고, 상태와 걸음은 [[algorithm-and-step-count|알고리즘과 걸음 수]]의 것이다. $n \ge 0$은 정수, $x$는 전순서집합 $(A, \le)$의 값을 갖는 길이 $n$인 배열이다.

**역전의 수와 앞쪽 최소.** $i < j$이고 $x(j) < x(i)$인 자리의 쌍 $(i, j)$의 개수를 $x$의 **역전의 수** $\operatorname{inv}(x)$라 한다. 자리 $i$가 $x$의 **앞쪽 최소**(left-to-right minimum)라는 것은 정확히 $p < i$인 모든 자리 $p$에서 $x(i) < x(p)$라는 것이다. 앞쪽 최소인 자리의 개수를 $\operatorname{lm}(x)$로 쓴다.

**삽입 정렬**(insertion sort). 상태는 $2 \le i \le n + 2$, $1 \le j \le i$인 정수 $i$, $j$와 $w \in S_n$의 세쌍 $(i, j, w)$이다. 처음에는 $i = j = 2$이고 $w$는 항등순열이다. $i > n$이면 끝난 상태이고 답은 $w$이다. $i \le n$이면

- $j = 1$일 때 비교 없이 $(i + 1, i + 1, w)$로 간다.
- $j \ge 2$일 때 $x(w(j)) < x(w(j - 1))$인지 비교한다. 그러면 $w$의 $j - 1$번째와 $j$번째를 맞바꾼 순열 $w'$으로 $(i, j - 1, w')$에 가고, 아니면 $(i + 1, i + 1, w)$로 간다.

비교의 횟수를 $I(x)$로 쓴다.

1. (정렬한다) 삽입 정렬은 멈추고 답은 $\sigma_x$이다. 곧 $x$를 안정하게 정렬한다.
2. (횟수) 맞바꾸는 횟수는 $\operatorname{inv}(x)$이고
   $$
   I(x) = \operatorname{inv}(x) + n - \operatorname{lm}(x)
   $$
   이다. 따라서 $n \ge 1$이면 $\operatorname{inv}(x) \le I(x) \le \operatorname{inv}(x) + n - 1$이다.
3. (가장 적을 때와 가장 많을 때) $n \ge 1$이면
   $$
   n - 1 \le I(x) \le \frac{n(n - 1)}{2}
   $$
   이다. $x$가 정렬되어 있으면 왼쪽이 등호이고, $i < j$인 모든 자리에서 $x(j) < x(i)$이면 오른쪽이 등호이다.
4. (평균) $n \ge 1$이면 순열 $\sigma \in S_n$을 정수의 배열로 보아 구한 비교의 횟수의 평균은
   $$
   \begin{aligned}
   &\frac{1}{n!} \sum_{\sigma \in S_n} I(\sigma) \\
   &\quad = \frac{n(n - 1)}{4} + n - \sum_{k=1}^{n} \frac{1}{k}
   \end{aligned}
   $$
   이다.

따라서 가장 많을 때의 비교의 횟수와 평균은 모두 $\Theta(n^2)$에 속한다([[asymptotic-notation|큰 O, Ω, Θ]]).
:::

:::english
Arrays, positions, the order $\prec_x$, comparisons, the stable sorting permutation $\sigma_x$ and $S_n$ are as in the entry on arrays and sorting. Let $n \ge 0$ and let $x$ be an array of length $n$ with values in a totally ordered set $(A, \le)$.

The number of pairs of positions $(i, j)$ with $i < j$ and $x(j) < x(i)$ is the **number of inversions** $\operatorname{inv}(x)$. A position $i$ is a **left-to-right minimum** of $x$ if $x(i) < x(p)$ for every position $p < i$; the number of these is $\operatorname{lm}(x)$.

**Insertion sort.** A state is a triple $(i, j, w)$ of integers $2 \le i \le n + 2$, $1 \le j \le i$ and a permutation $w \in S_n$. Initially $i = j = 2$ and $w$ is the identity. If $i > n$, the state is final and the answer is $w$. If $i \le n$ and $j = 1$, go to $(i + 1, i + 1, w)$ without a comparison. If $i \le n$ and $j \ge 2$, compare whether $x(w(j)) < x(w(j - 1))$; if so, go to $(i, j - 1, w')$, where $w'$ is $w$ with its entries number $j - 1$ and $j$ exchanged, and otherwise go to $(i + 1, i + 1, w)$. Let $I(x)$ be the number of comparisons.

1. Insertion sort halts with the answer $\sigma_x$; it sorts $x$ stably.
2. The number of exchanges is $\operatorname{inv}(x)$, and $I(x) = \operatorname{inv}(x) + n - \operatorname{lm}(x)$. Hence $\operatorname{inv}(x) \le I(x) \le \operatorname{inv}(x) + n - 1$ for $n \ge 1$.
3. If $n \ge 1$, then $n - 1 \le I(x) \le n(n - 1)/2$. The left inequality is an equality if $x$ is sorted, and the right one if $x(j) < x(i)$ for all positions $i < j$.
4. If $n \ge 1$, the average of $I(\sigma)$ over all permutations $\sigma \in S_n$, regarded as arrays of integers, is $n(n - 1)/4 + n - \sum_{k=1}^{n} 1/k$.

Hence both the maximal and the average number of comparisons belong to $\Theta(n^2)$.
:::

## 직관

카드를 한 장씩 받아 손에 든 카드 사이에 끼워 넣는 일을 떠올리면 됩니다. 손에 든 것은 늘 차례대로 놓여 있습니다. 새 카드는 오른쪽 끝에서 시작해, 왼쪽 이웃이 자기보다 크면 그 이웃과 자리를 바꾸며 왼쪽으로 갑니다. 이웃이 자기 이하이면 멈춥니다.

배열 $(4, 1, 3)$으로 해 봅시다. $4$를 들고 있다가 $1$을 받으면 $4$와 바꾸어 $1, 4$가 됩니다. $3$을 받으면 $4$와 바꾸고, 그다음 이웃 $1$은 $3$보다 작으므로 멈춥니다. 결과는 $1, 3, 4$입니다.

맞바꾸는 일은 언제나 "앞에 있는데 더 큰 것" 하나를 지나가는 일입니다. 그래서 전체 횟수는 처음 배열에서 차례가 뒤집힌 쌍의 수, 곧 역전의 수입니다. 비교는 여기에 조금 더 듭니다. 멈추는 까닭이 "이웃이 나보다 크지 않아서"이면 그것을 확인하는 비교가 한 번 더 있고, "왼쪽 끝에 닿아서"이면 없습니다. 왼쪽 끝까지 가는 것은 앞의 모든 값보다 작을 때, 곧 앞쪽 최소일 때입니다. (2)의 식이 이 셈입니다.

순열에서는 $\operatorname{inv}(x)$가 [[inversion-code-of-permutation|순열의 역전표]]에서 정한 역전의 수와 같은 수입니다. 그 항목의 "기록"은 앞의 모든 값보다 **큰** 자리이므로 앞쪽 최소와는 다릅니다.

거의 정렬된 배열에서는 역전이 적어서 삽입 정렬이 빠릅니다. 그러나 아무렇게나 섞인 배열에서는 쌍의 절반쯤이 뒤집혀 있어서 횟수가 $n^2/4$쯤 됩니다. [[merge-sort|병합 정렬]]은 이것을 훨씬 줄입니다.

## 증명

:::idea
$i$를 끼우는 동안, $i$를 뺀 앞부분은 차례에 맞고 $i$가 이미 지나온 것은 모두 $i$보다 뒤여야 하는 것이다. 이것이 불변식이다. 비교의 횟수는 $i$마다 몇 개를 지나가는지를 더한 것이다.
:::

:::hint
$i$를 끼울 때 지나가는 자리 $p < i$는 $x(i) < x(p)$인 것들이고, 그 밖의 것은 하나도 지나가지 않는다. 비교가 한 번 더 드는 것은 언제인가?
:::

:::hint
(4)에서 역전의 평균은 순열을 거꾸로 읽은 것과 짝지어 구한다. $i$가 앞쪽 최소인 순열의 수는, 앞의 $i$개 가운데 가장 작은 값이 어디에 있는지로 순열을 나누어 구한다.
:::

:::proof
**(1) 멈춤.** 상태 $(i, j, w)$에 $i \le n$이면 $(n + 1 - i)(n + 2) + j$를, $i > n$이면 $0$을 대응시킨다. $0$ 이상의 정수이다. $(i, j - 1, w')$으로 가면 $1$만큼 준다. $(i + 1, i + 1, w)$로 갈 때, $i + 1 \le n$이면 변화는 $-(n + 2) + (i + 1 - j)$이고 $j \ge 1$, $i \le n$이므로 음수이다. $i + 1 > n$이면 양수에서 $0$이 된다. 따라서 [[algorithm-and-step-count|알고리즘과 걸음 수]]의 (1)에 의해 멈춘다.

**(1) 불변식.** $2 \le i \le n$인 상태 $(i, j, w)$에 대한 다음 조건을 생각한다.

- (가) $w(j) = i$이고, $w(1), \dots, w(i)$에 나오는 자리 전체는 $\{1, \dots, i\}$이며, $i < k \le n$이면 $w(k) = k$이다.
- (나) $\langle w(1), \dots, w(i) \rangle$에서 $j$번째 항 $i$를 뺀 자리의 열은 $x$의 차례에 맞다.
- (다) $j < k \le i$이면 $i \prec_x w(k)$이다.

처음 상태 $(2, 2, w)$는 $w$가 항등순열이므로 $n \ge 2$일 때 세 조건을 만족한다.

조건이 성립하는 상태에서 $j \ge 2$라 하고 $p = w(j - 1)$로 둔다. (가)에 의해 $p < i$이므로 [[sorting-problem|배열과 정렬]]의 (1)의 (i)에 의해 $x(i) < x(p)$인 것은 정확히 $i \prec_x p$일 때이다. $x(i) < x(p)$이면 맞바꾼 $w'$에서 $i$는 $j - 1$번째에, $p$는 $j$번째에 있다. (가)는 그대로이고, $i$를 뺀 열은 바뀌지 않으므로 (나)도 성립하며, $i \prec_x p$이므로 (다)도 성립한다.

$x(i) < x(p)$가 아니면 $p \prec_x i$이다. (나)에 의해 $p$보다 앞에 있는 항은 모두 $p$보다 먼저이므로 $i$보다 먼저이고, (다)에 의해 $i$ 뒤의 항은 모두 $i$보다 뒤이다. 그러므로 $\langle w(1), \dots, w(i) \rangle$은 차례에 맞다. $j = 1$일 때도 (나)와 (다)에 의해 그렇다. 두 경우에 다음 상태는 $(i + 1, i + 1, w)$이다. $i + 1 \le n$이면 (가)에 의해 $w(i + 1) = i + 1$이므로 다음 상태에서 (가)가 성립하고, $i + 1$을 뺀 열이 방금 본 열이므로 (나)가 성립하며, (다)는 해당하는 $k$가 없다. $i = n$이면 끝난 상태에 이르고 $\langle w(1), \dots, w(n) \rangle$은 차례에 맞으므로 같은 항목의 (1)의 (iii)에 의해 $w = \sigma_x$이다. $n \le 1$이면 처음 상태가 끝난 상태이고 항등순열은 하나뿐인 순열이므로 $\sigma_x$이다.

**(2).** $2 \le i \le n$인 $i$를 정하고 $c_i$를 $p < i$이고 $x(i) < x(p)$인 자리 $p$의 개수라 하자. $i$를 끼우기 시작할 때 앞에는 $\{1, \dots, i - 1\}$의 자리가 차례에 맞게 놓여 있다. $p < i$일 때 $x(i) < x(p)$는 $i \prec_x p$와 같으므로, 이런 $p$는 이 열의 맨 뒤 $c_i$개이다. 그러므로 $i$는 이 $c_i$개를 하나씩 지나가고, 그때마다 비교 한 번과 맞바꾸기 한 번을 한다. $c_i < i - 1$이면 그다음 이웃과 비교해 멈추므로 비교가 한 번 더 있다. $c_i = i - 1$이면 $j = 1$이 되어 비교가 더 없다. $c_i = i - 1$인 것은 정확히 $i$가 앞쪽 최소일 때이다.

맞바꾼 횟수는 $\sum_{i=2}^{n} c_i = \operatorname{inv}(x)$이다. 비교의 횟수는 여기에 $2 \le i \le n$이고 앞쪽 최소가 아닌 $i$의 개수를 더한 것이다. 자리 $1$은 언제나 앞쪽 최소이므로($n \ge 1$일 때) 이 개수는 $n - \operatorname{lm}(x)$이고, $n = 0$이면 모두 $0$이다. $n \ge 1$이면 $1 \le \operatorname{lm}(x) \le n$이므로 부등식이 나온다.

**(3).** $i$를 끼울 때의 비교의 횟수는 $c_i < i - 1$이면 $c_i + 1$, $c_i = i - 1$이면 $i - 1$이다. $2 \le i$이므로 이것은 $1$ 이상 $i - 1$ 이하이다. $i = 2, \dots, n$에서 더하면 $n - 1$ 이상 $1 + 2 + \cdots + (n - 1) = n(n - 1)/2$ 이하이다. $x$가 정렬되어 있으면 모든 $c_i = 0$이므로 비교가 $i$마다 한 번이다($i = 2$일 때 $c_2 = 0 < 1$이다). 모든 $i < j$에서 $x(j) < x(i)$이면 $c_i = i - 1$이므로 $i$마다 $i - 1$번이다.

**(4) 역전의 평균.** $\sigma \in S_n$에 대해 $\bar\sigma(i) = \sigma(n + 1 - i)$로 두면 $\bar\sigma \in S_n$이고, $\sigma$에 $\bar\sigma$를 대응시키는 함수는 두 번 하면 제자리로 돌아오므로 $S_n$에서 $S_n$으로의 전단사이다. $i < j$인 쌍 $(i, j)$가 $\bar\sigma$의 역전인 것은 $\sigma(n + 1 - j) < \sigma(n + 1 - i)$일 때, 곧 쌍 $(n + 1 - j, n + 1 - i)$가 $\sigma$의 역전이 **아닐** 때이다. 쌍 $(i, j)$를 $(n + 1 - j, n + 1 - i)$로 보내는 것은 $i < j$인 쌍 전체의 집합에서 자신으로의 전단사이고 이런 쌍은 $n(n - 1)/2$개이므로 $\operatorname{inv}(\sigma) + \operatorname{inv}(\bar\sigma) = n(n - 1)/2$이다. 모든 $\sigma$에서 더하고 [[sum-over-a-finite-set|유한집합 위의 합]]의 (3), (4)를 쓰면, $|S_n| = n!$([[number-of-injections|단사의 개수와 순열의 수]]의 (5), (8))이므로
$$
2 \sum_{\sigma \in S_n} \operatorname{inv}(\sigma) = n! \cdot \frac{n(n - 1)}{2}
$$
이다.

**(4) 앞쪽 최소의 평균.** $1 \le i \le n$인 $i$를 정한다. $\sigma \in S_n$에 대해 $\sigma(1), \dots, \sigma(i)$ 가운데 가장 작은 값이 놓인 자리를 $q(\sigma) \in \{1, \dots, i\}$라 하자. 값이 서로 다르므로 $i$가 $\sigma$의 앞쪽 최소인 것은 정확히 $q(\sigma) = i$일 때이다. $1 \le p < i$이고 $\tau$가 $p$와 $i$를 맞바꾸고 나머지를 그대로 두는 순열이면, $\sigma$에 $\sigma \circ \tau$를 대응시키는 함수는 두 번 하면 제자리로 돌아오는 전단사이고, 처음 $i$개 자리에 놓인 값들은 자리 $p$와 $i$의 것만 서로 바뀐다. 그러므로 이 함수는 $q(\sigma) = i$인 순열 전체를 $q(\sigma) = p$인 순열 전체로 옮기는 전단사이다. 따라서 $q$의 섬유 $i$개는 원소의 개수가 모두 같고, [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 그 개수는 $n!/i$이다. $\operatorname{lm}(\sigma)$는 앞쪽 최소인 $i$마다 $1$을 더한 것이므로, 더하는 차례를 바꾸면(같은 합 항목의 (7)) $\sum_{\sigma \in S_n} \operatorname{lm}(\sigma) = \sum_{i=1}^{n} n!/i$이다.

(2)의 식을 모든 $\sigma$에서 더해 $n!$로 나누면 (4)가 나온다.

**마지막 문장.** 가장 많을 때의 횟수는 $n(n - 1)/2$이다. $n \ge 2$이면 $n(n - 1) \ge n^2/2$이므로 이것은 $n^2/4$ 이상 $n^2$ 이하이다. 평균은 (3)에 의해 $n^2$ 이하이고, $\sum_{k=1}^{n} 1/k \le n$이므로 $n(n - 1)/4 \ge n^2/8$ 이상이다.
:::

## 예시와 반례

:::example[배열 (5, 2, 8, 1, 9, 3)의 삽입 정렬]
끼운 뒤의 값을 적습니다.

| 끼우는 값 | 끼운 뒤 | 지나간 것 | 비교 |
|---|---|---|---|
| $2$ | $2, 5$ | $1$ | $1$ |
| $8$ | $2, 5, 8$ | $0$ | $1$ |
| $1$ | $1, 2, 5, 8$ | $3$ | $3$ |
| $9$ | $1, 2, 5, 8, 9$ | $0$ | $1$ |
| $3$ | $1, 2, 3, 5, 8, 9$ | $3$ | $4$ |

지나간 것을 더하면 $7$이고 이것이 역전의 수입니다. 비교는 $10$번입니다. 앞쪽 최소인 자리는 값이 $5, 2, 1$인 세 곳이므로 $7 + 6 - 3 = 10$으로 (2)와 맞습니다. $2$와 $1$은 왼쪽 끝까지 가서 멈추었으므로 확인하는 비교가 더 들지 않았습니다.
:::

:::example[한 칸의 상태까지 적어 보기]
배열 $(4, 1, 3)$에서 $w$를 자리의 번호로 적으면 다음과 같습니다.

| $(i, j)$ | $w$ | 견주는 값 | 답 |
|---|---|---|---|
| $(2, 2)$ | $1, 2, 3$ | $1 < 4$ | 예 |
| $(2, 1)$ | $2, 1, 3$ | 없음 | |
| $(3, 3)$ | $2, 1, 3$ | $3 < 4$ | 예 |
| $(3, 2)$ | $2, 3, 1$ | $3 < 1$ | 아니요 |
| $(4, 4)$ | $2, 3, 1$ | 끝 | |

비교는 세 번이고 답은 $(2, 3, 1)$입니다. 이 자리의 값을 읽으면 $1, 3, 4$입니다.
:::

:::counterexample[비교를 "이하인가?"로 바꾸면: 배열 (2, 2)]
$x(w(j)) \le x(w(j - 1))$일 때 맞바꾸기로 하면 배열 $(2, 2)$에서 두 자리가 바뀌어 답이 $(2, 1)$이 됩니다. 값은 여전히 정렬되어 있지만 안정하지 않습니다. 같을 때 지나가지 않는 것이 안정성을 지킵니다.
:::

## 확인 질문

:::check[배열 (2, 3, 4, 5, 1)에서 삽입 정렬의 비교는 몇 번인가?]
$3, 4, 5$를 끼울 때 한 번씩 세 번, $1$을 끼울 때 네 개를 모두 지나가므로 네 번, 합쳐 일곱 번입니다. 역전은 $1$이 들어간 네 쌍이고 앞쪽 최소는 값이 $2$와 $1$인 두 자리이므로 $4 + 5 - 2 = 7$입니다.
:::

:::check[끼울 곳을 이진 탐색으로 찾으면 비교와 맞바꾸기는 어떻게 되는가?]
앞부분이 정렬되어 있으므로 [[binary-search|이진 탐색]]의 경계 찾기로 끼울 곳을 찾을 수 있고, 값이 $i - 1$개인 앞부분에서 비교는 $L(i - 1) + 1$번 이하입니다($L$은 [[integer-logarithm|정수 로그]]). 그러나 값을 한 칸씩 옮겨 자리를 비우는 일은 그대로 남습니다. 맞바꾸는 횟수는 여전히 역전의 수이므로 가장 많을 때 $n(n - 1)/2$번입니다. 무엇을 세느냐에 따라 결론이 달라집니다.
:::
