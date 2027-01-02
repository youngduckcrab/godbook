---
title: 비교 정렬의 하한
title_en: The Lower Bound for Comparison Sorting
aliases: [정렬의 하한, 비교 정렬의 정보 이론 하한, 최댓값 찾기의 하한, lower bound for sorting, information-theoretic lower bound, finding the maximum]
kind: theorem
field: computer-science
msc: ["68P10", "68Q17"]
level: undergrad
summary: 비교만으로 정렬하는 절차는 어떤 입력에서 n! 의 정수 로그 이상 비교해야 하고, 모든 순열에 대한 평균도 그보다 작을 수 없다는 것을 증명한다. 병합 정렬은 이 한계와 n 의 상수배만큼만 차이 난다. 가장 큰 값의 자리를 찾으려면 모든 입력에서 n − 1 번 이상 비교해야 한다는 것도 증명한다.
requires: [sorting-problem, comparison-procedure, merge-sort, quicksort, integer-logarithm, growth-of-powers-and-exponentials, asymptotic-notation, number-of-injections]
proof: full
sources:
  - ref: morin-open-data-structures
    loc: "A Lower-Bound for Comparison-Based Sorting, latex/sorting.tex:375–517; Counting Sort and Radix Sort, latex/sorting.tex:523–535; Discussion and Exercises, latex/sorting.tex:766–779"
    checked: original
    note: "출처는 비교 나무의 잎이 n! 개 이상이어야 하므로 비교가 log(n!) 번 이상인 입력이 있다는 것을 증명하고, log(n!) = n log n − O(n) 은 연습문제로 둔다. 무작위로 고른 순열에서 비교 횟수의 기댓값도 log(n!) 이상이라는 것은, 잎이 k 개인 이진 나무에서 무작위로 고른 잎의 깊이의 기댓값이 log k 이상이라는 연습문제로 얻는다. 이 항목은 실수 로그 대신 정수 로그를 쓰고 평균의 한계를 비교 절차의 (2)의 (ii)에서 얻는다. 병합 정렬과의 차이를 적은 (1)의 (iii)과 (3)은 이 사이트가 적은 것이다. 값을 자리 번호로 쓰는 정렬은 이 한계에 걸리지 않는다는 설명(523–535줄)은 반례 '비교가 아닌 정보를 쓰면 한계가 사라진다'와 같은 생각이다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Sorting, source/s_induction_recursion.ptx:315–381; 귀납법 장의 연습문제, source/s_induction_exercises.ptx:219–226; Linear Extensions of Partially Ordered Sets, source/s_posets_sorting.ptx:41–52"
    checked: original
    note: "출처는 병합 정렬이 가장 좋은 정렬 가운데 하나라고 적고, 그 증명은 연습문제라고 한다. 연습문제는 어떤 정렬 알고리즘이든 가장 나쁠 때 cn log n 걸음 이상 걸린다는 것을 보이라고 하고, t 번의 조작으로 정렬하려면 2^t ≥ n! 이어야 한다는 것과 스털링의 어림을 힌트로 준다. (1)과 같은 논법이다. s_posets_sorting 은 정렬을 물음으로 전체 순서를 알아내는 문제로 적고, 부분순서를 미리 아는 경우를 따로 묻는다. 나올 수 있는 순열이 n! 개보다 적은 경우의 확인 질문이 이런 경우이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 1$은 정수이다. 비교 절차와 그 답, 비교의 횟수는 [[comparison-procedure|비교 절차]]의 것이고, $S_n$은 [[sorting-problem|배열과 정렬]]의 것이다. $L$은 [[integer-logarithm|정수 로그]], $W$는 [[merge-sort|병합 정렬]]의 가장 많을 때의 비교의 횟수이다.

길이 $n$인 배열의 비교 절차가 **길이 $n$을 정렬한다**는 것은 정확히 모든 순열 $\sigma \in S_n$에서, $\sigma$를 정수의 배열로 보았을 때의 답이 $\sigma$를 정렬하는 순열이라는 것이다. $n! \le 2^c$인 가장 작은 정수 $c \ge 0$을 $c_n$으로 쓴다.

1. (가장 많을 때) 길이 $n$을 정렬하는 비교 절차에서 $\sigma \in S_n$에 대한 비교의 횟수의 가장 큰 값을 $T$라 하자.
   - (i) $T \ge c_n$이다.
   - (ii) $c_n \ge L(n!) \ge nL(n) - 2n$이다.
   - (iii) $T \ge W(n) - 3n$이다. 그러므로 $n \ge 1$마다 길이 $n$을 정렬하는 비교 절차가 하나씩 정해져 있을 때 그 $T$를 $T_n$이라 하면, $n$에서의 값이 $T_n$인 함수는 $\Omega(n L(n))$에 속한다([[asymptotic-notation|큰 O, Ω, Θ]]).
2. (평균) 길이 $n$을 정렬하는 비교 절차에서 모든 $\sigma \in S_n$에 대한 비교의 횟수의 평균은 $L(n!)$ 이상이다.
3. (가장 큰 값 찾기) 길이 $n$인 배열의 비교 절차가 모든 $\sigma \in S_n$에서 $\sigma(m) = n$인 자리 $m$을 답한다고 하자. 그러면 모든 $\sigma \in S_n$에서 비교의 횟수는 $n - 1$ 이상이다.
:::

:::english
Let $n \ge 1$ be an integer. Comparison procedures, their answers and their numbers of comparisons are as in the entry on comparison procedures, $L$ is the integer logarithm, and $W$ is the worst-case number of comparisons of merge sort.

A comparison procedure for arrays of length $n$ **sorts length $n$** if, for every permutation $\sigma \in S_n$ regarded as an array of integers, its answer is a permutation that sorts $\sigma$. Let $c_n$ be the least integer $c \ge 0$ with $n! \le 2^c$.

1. Let $T$ be the largest number of comparisons over $\sigma \in S_n$ of a comparison procedure that sorts length $n$. (i) $T \ge c_n$. (ii) $c_n \ge L(n!) \ge nL(n) - 2n$. (iii) $T \ge W(n) - 3n$. Hence, if for every $n \ge 1$ a comparison procedure that sorts length $n$ is fixed and $T_n$ is its $T$, then the function with value $T_n$ at $n$ belongs to $\Omega(n L(n))$.
2. The average of the number of comparisons over all $\sigma \in S_n$ of a comparison procedure that sorts length $n$ is at least $L(n!)$.
3. Suppose that a comparison procedure for arrays of length $n$ answers, for every $\sigma \in S_n$, the position $m$ with $\sigma(m) = n$. Then its number of comparisons is at least $n - 1$ for every $\sigma \in S_n$.
:::

## 직관

병합 정렬은 값 $5$개를 많아야 $8$번의 비교로 정렬합니다. 더 좋은 방법을 생각해 내면 $6$번으로 될까요? 안 됩니다. 순열 $120$개는 정렬하는 방법이 모두 다르므로 절차는 $120$개를 전부 구별해야 하는데, 예와 아니요로 답하는 질문 $6$개로 구별할 수 있는 것은 $2^6 = 64$가지뿐입니다. 어떤 영리한 방법을 쓰든 마찬가지입니다.

이 논증은 방법을 하나하나 살피지 않습니다. 비교만 쓰는 방법이라면 어느 것이든 [[comparison-procedure|비교 절차]]로 적히고, 답의 가짓수만 셉니다. $n!$의 정수 로그는 $nL(n)$과 기껏해야 $2n$쯤 차이 나므로, 병합 정렬의 횟수에서 $n$의 상수배보다 많이 줄이는 것은 누구도 할 수 없습니다.

평균을 줄이는 길도 막혀 있습니다. 어떤 입력에서 빨리 끝나는 절차는 그만큼 다른 입력에서 오래 걸립니다. 앞 항목에서 물을 나누어 흘린 셈이 이것을 수로 나타낸 것입니다.

(3)은 다른 종류의 논증입니다. 가장 큰 값을 찾는 문제에서는 답이 $n$가지뿐이므로 답의 가짓수로는 $L(n)$번 이상이라는 것밖에 나오지 않습니다. 대신 이렇게 생각합니다. 토너먼트에서 우승자를 정하려면 나머지 선수가 모두 한 번은 져야 합니다. 경기마다 진 사람은 하나이므로 경기는 $n - 1$번 이상입니다. 한 번도 지지 않은 사람이 둘이면 그중 누가 우승자인지 알 수 없습니다. 증명은 이 마지막 문장을 정확하게 만듭니다.

:::figure{name="comparison-sorting-lower-bound" alt="가로는 배열의 길이 n, 세로는 비교의 횟수이다. 삽입 정렬의 가장 많을 때의 곡선은 빠르게 치솟고, 병합 정렬의 가장 많을 때와 퀵 정렬의 평균은 거의 붙어 있으며, 그 조금 아래에 n 계승의 정수 로그가 있다. n = 10에서 값은 차례로 45, 25, 약 24.44, 21이다."}
비교의 횟수를 길이 $n$마다 견준 것입니다. 길이 $n$을 정렬하는 비교 절차라면 어느 것이든, 가장 많을 때의 횟수는 (1)에 의해 $c_n$ 이상이고 평균은 (2)에 의해 $L(n!)$ 이상입니다. 그래서 어느 쪽도 회색 부분의 안쪽으로 내려가지 못합니다. $n$을 키우면 [[insertion-sort|삽입 정렬]]은 한계에서 멀어지고, 병합 정렬과 퀵 정렬의 평균은 이 범위에서 한계 가까이에 머뭅니다. 길이 사이의 선은 보기 쉽게 이은 것입니다.
:::

## 증명

:::idea
(1)과 (2)는 순열 $n!$개에서 답이 모두 다르다는 것만 쓴다. (3)은 한 번도 작은 쪽이 되지 않은 자리의 값을 가장 크게 바꾸어도 절차가 알아채지 못한다는 것이다.
:::

:::hint
(3)에서 비교가 $n - 2$번 이하이면 한 번도 작은 쪽이 되지 않은 자리가 둘 이상이다. 그 가운데 가장 큰 값의 자리가 아닌 것을 하나 고르라.
:::

:::proof
**(1).** (i) $\sigma \in S_n$은 단사이므로 [[sorting-problem|배열과 정렬]]의 (2)의 (i), (iii)에 의해 $\sigma$를 정렬하는 순열은 $\sigma^{-1}$ 하나뿐이다. 그러므로 길이 $n$을 정렬하는 비교 절차의 답은 $\sigma$에서 $\sigma^{-1}$이고, 서로 다른 $\sigma$에서 서로 다르다. $|S_n| = n!$이므로([[number-of-injections|단사의 개수와 순열의 수]]의 (5), (8)) [[comparison-procedure|비교 절차]]의 (2)의 (i)에 의해 비교의 횟수가 $c_n$ 이상인 $\sigma$가 있다.

(ii) 앞 부등식은 같은 (2)의 (i)에, 뒤 부등식은 [[growth-of-powers-and-exponentials|거듭제곱, 지수, 계승의 크기]]의 (5)에 있다.

(iii) 병합 정렬의 (3)의 (iii)에 의해 $W(n) \le nL(n) + n$이므로, (i)과 (ii)에서 $T \ge nL(n) - 2n \ge W(n) - 3n$이다. $n \ge 16$이면 $L(n) \ge 4$이므로 $2n \le \frac{1}{2} nL(n)$이고 $T_n \ge \frac{1}{2} nL(n)$이다. 곧 $nL(n) \le 2T_n$이므로 $\Omega$의 정의에 의해 마지막 문장이 나온다.

**(2).** (1)의 (i)에서 본 대로 $n!$개의 순열에서 답이 모두 다르므로 비교 절차의 (2)의 (ii)에 의해 평균은 $L(n!)$ 이상이다.

**(3).** $\sigma \in S_n$에서 비교의 횟수가 $n - 2$ 이하라고 가정하자. 그러면 $n \ge 2$이다. $\sigma$의 진행에서 서로 다른 두 자리를 견줄 때마다 값이 더 작은 자리가 하나 있다. 이렇게 한 번이라도 작은 쪽이 된 자리는 $n - 2$개 이하이므로, 한 번도 작은 쪽이 되지 않은 자리가 둘 이상 있다. 그 가운데 $\sigma(m) = n$인 자리 $m$이 아닌 것을 하나 골라(번호가 가장 작은 것) $i$라 하자.

배열 $y$를 $y(i) = n + 1$, $j \ne i$이면 $y(j) = \sigma(j)$로 정한다. $y$는 단사이다. $\sigma$의 진행에서 나온 물음마다 $\sigma$에서의 답과 $y$에서의 답이 같다. 두 자리가 같거나 둘 다 $i$가 아니면 분명하고, $i$와 다른 자리 $j$를 견주는 물음이면 $i$가 작은 쪽이 아니었으므로 $\sigma(j) < \sigma(i)$인데 $y(j) < y(i)$이기도 하기 때문이다. 그러므로 두 진행은 같은 끝에 이른다.

$\rho$를 $y$의 순위 배열이라 하자. 배열과 정렬의 (2)의 (ii)에 의해 $\rho \in S_n$은 어느 두 자리를 견주어도 $y$와 답이 같으므로 $\rho$의 진행도 같은 끝에 이른다. 따라서 $\rho$에서의 답은 $\sigma$에서의 답 $m$이다. 그런데 $y$의 가장 큰 값은 자리 $i$에 있으므로 $\rho(i) = n$이고, 가정에 의해 $\rho$에서의 답은 $i \ne m$이다. 이것은 모순이다.
:::

## 예시와 반례

:::example[하한과 병합 정렬의 횟수]
$c_n$은 어떤 비교 절차도 내려갈 수 없는 수이고, $W(n)$은 병합 정렬로 이룰 수 있는 수입니다.

| $n$ | $n!$ | $c_n$ | $W(n)$ |
|---|---|---|---|
| $2$ | $2$ | $1$ | $1$ |
| $3$ | $6$ | $3$ | $3$ |
| $4$ | $24$ | $5$ | $5$ |
| $5$ | $120$ | $7$ | $8$ |
| $6$ | $720$ | $10$ | $11$ |
| $8$ | $40320$ | $16$ | $17$ |
| $10$ | $3628800$ | $22$ | $25$ |
| $12$ | $479001600$ | $29$ | $33$ |

$n \le 4$이면 두 수가 같으므로 병합 정렬은 가장 많을 때의 횟수를 더 줄일 수 없는 방법입니다. $n = 5$에서 처음으로 두 수가 다릅니다.
:::

:::example[가장 큰 값을 n − 1번에 찾기]
$1$번부터 차례로 보면서 지금까지의 가장 큰 값의 자리를 기억하고, 새 자리와 견주어 더 크면 바꿉니다. 비교는 정확히 $n - 1$번이므로 (3)의 한계는 더 높일 수 없습니다. $(5, 2, 8, 1, 9, 3)$에서 기억하는 값은 $5, 5, 8, 8, 9, 9$이고 비교는 다섯 번입니다.
:::

:::counterexample[비교가 아닌 정보를 쓰면 한계가 사라진다]
배열의 값이 $1, 2, \dots, n$의 순열이라는 것을 안다면, 값 $v$를 읽어 바로 $v$번째에 놓으면 됩니다. 견주기는 한 번도 하지 않습니다. 이 방법은 값을 자리의 번호로 쓰므로 비교 절차가 아니고, (1)은 이런 방법에 대해 아무 말도 하지 않습니다.
:::

## 확인 질문

:::check[정렬된 두 줄을 합칠 때처럼 나올 수 있는 순열이 n!개보다 적으면 한계는 어떻게 되는가?]
(1)의 증명은 답의 가짓수만 쓰므로 $n!$ 자리에 가능한 순열의 수 $N$을 넣으면 됩니다. 길이 $2$인 정렬된 두 줄을 병합하면 나올 수 있는 결과는 네 자리에서 첫째 줄의 두 자리를 고르는 방법의 수 $C(4, 2) = 6$가지이므로 $6 \le 2^c$인 가장 작은 $c = 3$번 이상 비교하는 경우가 있습니다. 병합의 $p + q - 1 = 3$번과 같습니다.
:::

:::check[퀵 정렬은 정렬된 배열이 아닌 어떤 순열에서는 아주 적게 비교한다. (2)와 어긋나지 않는가?]
어긋나지 않습니다. (2)는 평균에 대한 것입니다. $n = 7$에서 [[quicksort|퀵 정렬]]은 가장 적을 때 $10$번 비교하지만 $L(7!) = L(5040) = 12$이고 평균은 $472/35$, 곧 $13.49$쯤으로 $12$보다 큽니다.
:::
