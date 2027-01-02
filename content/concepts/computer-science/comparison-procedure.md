---
title: 비교 절차
title_en: Comparison Procedures
aliases: [비교만 쓰는 알고리즘, 비교에 기초한 알고리즘, 비교 나무, 비교 결정 나무, comparison procedure, comparison tree, comparison-based algorithm]
kind: definition
field: computer-science
msc: ["68P10", "68Q17"]
level: undergrad
summary: 배열의 두 자리를 견준 답만 보고 다음에 견줄 두 자리를 정하는 방법을 0 과 1 의 열로 적어 비교 절차라 한다. 답이 N 가지로 나와야 하는 절차는 어떤 입력에서 N 의 정수 로그 이상 비교해야 한다는 것을 증명하고, 삽입 정렬, 병합 정렬, 퀵 정렬이 모두 비교 절차임을 보인다.
requires: [sorting-problem, insertion-sort, merge-sort, quicksort, algorithm-and-step-count, integer-logarithm, finite-set, sum-over-a-finite-set, power-of-a-real-number, bernoulli-inequality, strong-induction]
sources:
  - ref: morin-open-data-structures
    loc: "A Lower-Bound for Comparison-Based Sorting, latex/sorting.tex:375–455; Counting Sort and Radix Sort, latex/sorting.tex:523–535; Discussion and Exercises, latex/sorting.tex:770–779"
    checked: original
    note: "출처는 비교에 기초한 알고리즘을 비교 나무로 나타낸다. 안쪽 꼭짓점마다 견줄 두 자리의 번호가, 잎마다 순열이 적힌 이진 나무이다. 이 항목은 같은 것을 나무라는 말 없이 0 과 1 의 열의 집합으로 적고, 잎의 답으로 순열뿐 아니라 아무 것이나 허락한다. 출처의 연습문제는 잎이 k 개인 이진 나무의 높이가 log k 이상임을 묻고, 이것이 (2)의 (i)에 해당한다. 무작위로 고른 잎의 깊이의 기댓값이 log k 이상이라는 다음 연습문제는 (2)의 (ii)에 해당한다. 길이 3 을 정렬하는 비교 나무의 그림이 있어 예시 '길이 3을 정렬하는 비교 절차'와 견줄 수 있다. 값을 자리 번호로 쓰는 명령은 이진 나무로 나타낼 수 없다는 설명(523–535줄)은 반례 '비교 절차가 아닌 것: 값을 자리 번호로 쓰기'와 같은 생각이다. (1)의 (ii)의 합과 (3)은 이 사이트가 적은 것이다."
  - ref: erickson-algorithms
    loc: "1장 Recursion 의 Exercises, 18번과 Figure 1.21, p.53"
    checked: original
    note: "안쪽 꼭짓점에 두 자리의 비교를, 잎에 배열의 자리 번호를 적은 이진 나무를 'decision tree' 라 하고, 값이 세 개일 때와 다섯 개일 때의 가운데 값을 찾는 데 쓴다. 잎의 답이 순열이 아닌 예이고, 예시 '가장 작은 값의 자리를 찾는 비교 절차'와 같은 꼴이다. Figure 1.21 은 자리 1 과 2, 1 과 3, 2 와 3 의 차례로 비교하며, 예시 '길이 3을 정렬하는 비교 절차'의 물음의 차례와 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
배열, 자리, 비교, $\sigma_x$, $S_n$, 유한한 열, 길이가 $0$인 열 $\varepsilon$, 이어 붙이기 $\frown$는 [[sorting-problem|배열과 정렬]]의 것이다. 모든 항이 $0$이나 $1$인 유한한 열을 **$0$과 $1$의 열**이라 하고, 그 길이를 $\operatorname{len}(u)$로 쓴다. 이런 열은 항을 붙여 $011$처럼 적고, $b$가 $0$이나 $1$일 때 $ub = u \frown \langle b \rangle$, $bu = \langle b \rangle \frown u$로 줄여 쓴다. $L$은 [[integer-logarithm|정수 로그]]이다. $n \ge 0$은 정수이다.

**비교 절차.** 길이 $n$인 배열의 **비교 절차**(comparison procedure) $\mathcal{D}$는 다음 세 가지로 이루어진다.

- $0$과 $1$의 열의 유한집합 $U$. $\varepsilon \in U$이고, $0$과 $1$의 열 $u$에 대해 $u0$과 $u1$ 가운데 하나라도 $U$에 속하면 $u$, $u0$, $u1$이 모두 $U$에 속한다. $U$의 원소를 **마디**라 하고, $u0 \notin U$인 마디 $u$를 **끝**이라 한다.
- 끝이 아닌 마디 $u$마다 정한 자리의 쌍 $(i_u, j_u)$, $i_u, j_u \in \{1, \dots, n\}$. 이것을 $u$의 **물음**이라 한다.
- 끝 $e$마다 정한 **답** $d(e)$. 답은 어떤 정해진 집합의 원소이다.

**진행.** $x$가 전순서집합의 값을 갖는 길이 $n$인 배열이라 하자. 마디 $\varepsilon$에서 시작한다. 끝이 아닌 마디 $u$에서는 "$x(j_u) < x(i_u)$인가?"를 비교하여, 그러면 $u1$로, 아니면 $u0$으로 간다. 끝에 이르면 멈춘다. 이르는 끝을 $e(x)$로 쓰고, $d(e(x))$를 $x$에서의 **답**, $\operatorname{len}(e(x))$를 $x$에서의 **비교의 횟수**라 한다.

다음이 성립한다. $\mathcal{D}$는 길이 $n$인 배열의 비교 절차이다.

1. (끝의 개수)
   - (i) 모든 배열 $x$에서 진행은 끝에서 멈추고, 그때까지 비교를 정확히 $\operatorname{len}(e(x))$번 한다.
   - (ii) 끝 전체의 집합을 $E$라 하면 $\sum_{e \in E} \left(\frac{1}{2}\right)^{\operatorname{len}(e)} = 1$이다.
   - (iii) 정수 $k \ge 0$에 대하여 길이가 $k$ 이하인 끝은 $2^k$개 이하이다.
2. (답의 가짓수) $N \ge 1$이 정수이고, 길이 $n$인 배열 $x_1, \dots, x_N$에서 $\mathcal{D}$의 답이 모두 서로 다르다고 하자.
   - (i) $N \le 2^c$인 가장 작은 정수 $c \ge 0$에 대하여, 비교의 횟수가 $c$ 이상인 $x_m$이 있다. 이때 $c \ge L(N)$이다.
   - (ii) $x_1, \dots, x_N$에서의 비교의 횟수의 평균은 $L(N)$ 이상이다.
3. (만드는 법)
   - (i) $\mathcal{D}$의 끝 $e$마다 길이 $n$인 배열의 비교 절차 $\mathcal{D}_e$가 정해져 있으면, 모든 배열 $x$에서 답이 $\mathcal{D}_{e(x)}$의 답과 같고 비교의 횟수가 $\mathcal{D}$와 $\mathcal{D}_{e(x)}$의 횟수의 합인 비교 절차가 있다.
   - (ii) 길이 $n$인 배열의 비교 절차 셋이 있어, 전순서집합의 값을 갖는 길이 $n$인 모든 배열 $x$에서 답은 셋 다 $\sigma_x$이고 비교의 횟수는 각각 [[insertion-sort|삽입 정렬]]의 $I(x)$, [[merge-sort|병합 정렬]]의 $M(x)$, [[quicksort|퀵 정렬]]의 $Q(x)$이다.
:::

:::english
Arrays, positions, comparisons, $\sigma_x$ and $S_n$ are as in the entry on arrays and sorting, as are finite sequences, the sequence $\varepsilon$ of length $0$ and concatenation $\frown$. A finite sequence all of whose entries are $0$ or $1$ is called a **sequence of $0$s and $1$s**, and its length is $\operatorname{len}(u)$. We write such a sequence without separators, as in $011$, and put $ub = u \frown \langle b \rangle$ and $bu = \langle b \rangle \frown u$ for $b \in \{0, 1\}$. $L$ is the integer logarithm. Let $n \ge 0$ be an integer.

A **comparison procedure** $\mathcal{D}$ for arrays of length $n$ consists of: a finite set $U$ of sequences of $0$s and $1$s with $\varepsilon \in U$ such that if at least one of $u0$, $u1$ is in $U$, then $u$, $u0$, $u1$ are all in $U$ (elements of $U$ are nodes, and a node $u$ with $u0 \notin U$ is an end); for each node $u$ that is not an end, a pair of positions $(i_u, j_u)$, the question at $u$; and for each end $e$ an answer $d(e)$ in some fixed set.

Let $x$ be an array of length $n$ with values in a totally ordered set. Start at the node $\varepsilon$. At a node $u$ that is not an end, compare whether $x(j_u) < x(i_u)$; if so, go to $u1$, and otherwise to $u0$. Stop at an end. The end reached is $e(x)$, the answer on $x$ is $d(e(x))$, and the number of comparisons on $x$ is $\operatorname{len}(e(x))$.

Let $\mathcal{D}$ be a comparison procedure for arrays of length $n$.

1. (i) The run on every array $x$ stops after $\operatorname{len}(e(x))$ comparisons. (ii) If $E$ is the set of ends, then $\sum_{e \in E} (1/2)^{\operatorname{len}(e)} = 1$. (iii) For every integer $k \ge 0$ there are at most $2^k$ ends of length at most $k$.
2. Let $N \ge 1$ be an integer and let $x_1, \dots, x_N$ be arrays of length $n$ on which the answers of $\mathcal{D}$ are pairwise different. (i) Let $c \ge 0$ be the least integer with $N \le 2^c$. Then the number of comparisons on some $x_m$ is at least $c$, and $c \ge L(N)$. (ii) The average of the numbers of comparisons on $x_1, \dots, x_N$ is at least $L(N)$.
3. (i) If for each end $e$ of $\mathcal{D}$ a comparison procedure $\mathcal{D}_e$ for arrays of length $n$ is given, there is a comparison procedure whose answer on every array $x$ is that of $\mathcal{D}_{e(x)}$ and whose number of comparisons is the sum of those of $\mathcal{D}$ and $\mathcal{D}_{e(x)}$. (ii) There are three comparison procedures for arrays of length $n$ such that, on every array $x$ of length $n$ with values in a totally ordered set, the answer of each is $\sigma_x$ and the numbers of comparisons are $I(x)$ for insertion sort, $M(x)$ for merge sort and $Q(x)$ for quicksort, respectively.
:::

## 직관

값 세 개 $x(1), x(2), x(3)$을 비교만으로 정렬한다고 합시다. 먼저 $1$번과 $2$번을 견줍니다. 답에 따라 다음에 견줄 두 자리를 정하고, 그 답에 따라 또 정합니다. 가능한 답을 "예"는 $1$, "아니요"는 $0$으로 적으면 지금까지의 사정은 $0$과 $1$의 열 하나로 적힙니다. 예컨대 $01$은 첫 답이 "아니요", 둘째 답이 "예"였다는 뜻입니다. 열마다 다음 질문이나 마지막 답을 적어 두면 방법이 통째로 적힌 것입니다. 이것이 비교 절차입니다. 그림으로 그리면 가지가 둘씩 갈라지는 나무가 되어서 비교 나무나 결정 나무라고도 부릅니다.

이 정의는 값을 들여다볼 수 없게 합니다. 절차가 배열에 대해 아는 것은 지금까지의 답뿐입니다. 그래서 스무고개와 같은 셈이 통합니다. 질문을 $k$번 하면 답의 열은 $2^k$가지뿐이므로, 구별해야 할 것이 그보다 많으면 $k$번으로는 모자랍니다. 이것이 (2)의 (i)입니다.

(1)의 (ii)는 같은 생각을 길이가 서로 다른 끝에도 통하게 한 것입니다. 마디 $\varepsilon$에 물 $1$리터를 붓고 갈림길마다 반씩 나누어 흘려 보내면, 길이가 $l$인 끝에는 $(1/2)^l$리터가 모입니다. 물은 사라지지 않으므로 합은 $1$입니다. 짧은 끝이 하나 있으면 물을 많이 가져가므로 다른 끝은 길어져야 합니다. 그래서 (ii)에서는 몇몇 입력에서 빨리 끝나더라도 평균은 낮출 수 없습니다.

(3)은 이 정의가 앞에서 본 정렬들을 실제로 담고 있음을 확인합니다. 세 정렬은 모두 비교의 답만 보고 다음 행동을 정했습니다. 그래서 길이 $n$을 정하면 답의 열마다 다음에 무엇을 견줄지가 미리 정해져 있고, 그것을 모두 적은 것이 비교 절차입니다.

## 증명

:::idea
첫 항이 $0$인 마디와 $1$인 마디로 나누면 비교 절차는 첫 물음 하나와 더 작은 비교 절차 둘이 된다.
:::

:::hint
(1)의 (ii)는 마디의 개수에 대한 귀납이다. 첫 항를 떼면 끝의 길이가 $1$ 줄고 $(1/2)^{\operatorname{len}}$은 두 배가 된다.
:::

:::hint
(2)의 (ii)에서는 정수 $t$와 $\lambda = L(N)$에 대하여 $\left(\frac{1}{2}\right)^t \ge \left(\frac{1}{2}\right)^\lambda (1 - t + \lambda)$임을 쓴다.
:::

:::proof
**첫 물음으로 나누기.** $U \ne \{\varepsilon\}$이라 하자. $U$에는 길이가 $1$ 이상인 열이 있고, 정의의 조건에 의해 그 열에서 맨 끝 항을 떼어 낸 열도 $U$에 속한다. 이것을 되풀이하면 그 열의 첫 항만으로 된 길이 $1$인 열이 $U$에 속하므로 $0$이나 $1$이, 따라서 둘 다 $U$에 속한다. $b \in \{0, 1\}$에 대하여 $U_b = \{v : bv \in U\}$로 두면 $\varepsilon \in U_b$이고 $U_b$도 정의의 조건을 만족하며, $v$가 $U_b$의 끝인 것은 정확히 $bv$가 $U$의 끝일 때이다. $U$는 $\{\varepsilon\}$과 $b$로 시작하는 두 부분으로 나뉘므로 $U_0$, $U_1$의 원소의 개수는 $U$의 것보다 작다. $U_b$의 마디 $v$에 $bv$의 물음이나 답을 주면 비교 절차가 되고, 이것을 $\mathcal{D}^{(b)}$라 하자. 거꾸로 자리의 쌍 하나와 비교 절차 $\mathcal{D}^{(0)}$, $\mathcal{D}^{(1)}$을 주면, 그 쌍을 $\varepsilon$의 물음으로 하고 답이 $b$일 때 $\mathcal{D}^{(b)}$를 따르는 비교 절차가 하나 정해진다. 그 비교의 횟수는 $1$에 $\mathcal{D}^{(b)}$의 횟수를 더한 것이다. 이 절차를 "**먼저 묻고 $\mathcal{D}^{(0)}$이나 $\mathcal{D}^{(1)}$**"이라 부르자.

**(1).** (i) 끝이 아닌 마디 $u$에서는 $u0$, $u1$이 모두 $U$에 속하므로 진행이 이어지고, 한 걸음마다 길이가 $1$ 는다. $U$가 유한집합이어서 길이에 한계가 있으므로 진행은 끝에서 멈추고, 그때까지 한 비교의 횟수는 그 끝의 길이이다.

(ii) $|U|$에 대한 [[strong-induction|강한 귀납법]]이다. $U = \{\varepsilon\}$이면 끝은 $\varepsilon$ 하나이고 합은 $\left(\frac{1}{2}\right)^0 = 1$이다. 아니면 $E$는 $b = 0, 1$에 대해 $U_b$의 끝 앞에 $b$를 붙인 것들로 나뉘므로, 귀납 가정과 [[sum-over-a-finite-set|유한집합 위의 합]]의 (3), (4), (6)에 의해 합은 $\frac{1}{2} \cdot 1 + \frac{1}{2} \cdot 1 = 1$이다.

(iii) 길이가 $k$ 이하인 끝이 $K$개라 하자. 이런 끝 $e$에서 $\left(\frac{1}{2}\right)^{\operatorname{len}(e)} \ge \left(\frac{1}{2}\right)^k$이고 나머지 항은 양수이므로 (ii)에 의해 $K \left(\frac{1}{2}\right)^k \le 1$, 곧 $K \le 2^k$이다.

**(2).** 답이 서로 다르므로 끝 $e(x_1), \dots, e(x_N)$은 서로 다르다. (i) $c = 0$이면 분명하다. $c \ge 1$이고 모든 $x_m$에서 비교가 $c - 1$번 이하라면 (1)의 (iii)에 의해 $N \le 2^{c-1}$이 되어 $c$가 가장 작다는 것에 어긋난다. $c \ge L(N)$은 [[integer-logarithm|정수 로그]]의 (4)이다.

(ii) $\lambda = L(N)$, $t_m = \operatorname{len}(e(x_m))$으로 둔다. 모든 정수 $t \ge 0$에서
$$
\left(\tfrac{1}{2}\right)^{t} \ge \left(\tfrac{1}{2}\right)^{\lambda} (1 - t + \lambda)
$$
이다. 실제로 $t < \lambda$이면 [[bernoulli-inequality|베르누이 부등식]]에 의해 $2^{\lambda - t} \ge 1 + (\lambda - t)$이고, $t = \lambda$이면 등호이며, $t > \lambda$이면 오른쪽이 $0$ 이하이다. $t = t_m$을 넣어 더하면 (1)의 (ii)에 의해
$$
1 \ge \left(\tfrac{1}{2}\right)^{\lambda} \sum_{m=1}^{N} (1 - t_m + \lambda)
$$
이다. 따라서 $N + N\lambda - \sum_m t_m \le 2^\lambda \le N$이고, $\sum_m t_m \ge N\lambda$이다.

**(3)의 (i).** $\mathcal{D}$의 마디의 개수에 대한 강한 귀납법이다. $U = \{\varepsilon\}$이면 $\mathcal{D}_\varepsilon$이 그 절차이다. 아니면 $b = 0, 1$마다 $\mathcal{D}^{(b)}$와 절차 $\mathcal{D}_{bv}$($v$는 $U_b$의 끝)에 귀납 가정을 써서 절차 $\mathcal{D}'^{(b)}$를 얻고, 먼저 $\mathcal{D}$의 첫 물음을 묻고 $\mathcal{D}'^{(0)}$이나 $\mathcal{D}'^{(1)}$을 따르면 된다.

**(3)의 (ii).** 세 정렬에서 묻는 것은 모두 두 자리 $a$, $b$에 대한 "$x(b) < x(a)$인가?" 꼴이다. 아래의 절차는 배열 $x$와 상관없이 만든다.

퀵 정렬: 자리의 열 $u$마다, 모든 $x$에서 답이 $\operatorname{QS}(u)$이고 횟수가 $Q(u)$인 절차가 있다는 것을 $u$의 길이 $k$에 대한 강한 귀납법으로 보인다. $k \le 1$이면 마디가 $\varepsilon$뿐인 절차이다. $k \ge 2$라 하자. 길이가 $k - 1$ 이하인 $0$과 $1$의 열 전체를 마디로 하고 길이 $j - 2$인 마디($2 \le j \le k$)의 물음을 $(u(1), u(j))$로 하는 절차는 비교를 $k - 1$번 하고, 끝에서 답의 열로 $u^-$와 $u^+$를 안다. 끝마다 (i)을 두 번 써서 $u^-$의 절차와 $u^+$의 절차를 잇고, 끝의 답을 $\operatorname{QS}(u^-) \frown \langle u(1) \rangle \frown \operatorname{QS}(u^+)$로 한다.

병합 정렬: 자리의 열 $s$, $t$마다 모든 $x$에서 답이 $\operatorname{merge}(s, t)$이고 횟수가 $\kappa(s, t)$인 절차가 있다. 한쪽이 비면 마디가 $\varepsilon$뿐인 절차이고, 아니면 두 맨 앞 항의 물음을 먼저 묻고 길이의 합이 하나 작은 병합의 절차를 따른 뒤 답의 앞에 꺼낸 자리를 붙인다. 자리의 열 $u$의 정렬은 $u'$의 절차, $u''$의 절차, 그리고 두 답 $s$, $t$로 정해지는 병합의 절차를 (i)로 이은 것이다.

두 경우에 $u = \langle 1, \dots, n \rangle$으로 두면 각 항목의 정당성에 의해 답은 $\sigma_x$를 늘어놓은 열이므로, 끝의 답을 그 순열로 바꿔 적는다.

삽입 정렬: 상태 $(i, j, w)$마다, 모든 $x$에서 답과 횟수가 그 상태에서 시작한 진행의 멈춘 상태의 $w$와 비교의 횟수인 절차가 있다는 것을, 그 항목의 (1)의 증명에서 줄어드는 양으로 쓴 정수에 대한 강한 귀납법으로 보인다. 끝난 상태이면 마디가 $\varepsilon$뿐이고 답이 $w$인 절차이다. $j = 1$이면 다음 상태가 하나이므로 그 상태의 절차를 그대로 쓴다. $j \ge 2$이면 $(w(j - 1), w(j))$를 먼저 묻고 두 다음 상태의 절차를 따른다. [[algorithm-and-step-count|알고리즘과 걸음 수]]의 (5)에 의해 횟수가 맞다. 처음 상태의 절차가 구하는 것이다.
:::

## 예시와 반례

:::example[길이 3을 정렬하는 비교 절차]
퀵 정렬을 $n = 3$에서 풀어 적습니다. 물음 $(i, j)$는 "$x(j) < x(i)$인가?"입니다. 답은 작은 값부터 자리의 번호를 늘어놓은 순열입니다.

| 마디 | 물음 | 마디 | 답 |
|---|---|---|---|
| $\varepsilon$ | $(1, 2)$ | $000$ | $1, 2, 3$ |
| $0$ | $(1, 3)$ | $001$ | $1, 3, 2$ |
| $1$ | $(1, 3)$ | $01$ | $3, 1, 2$ |
| $00$ | $(2, 3)$ | $10$ | $2, 1, 3$ |
| $11$ | $(2, 3)$ | $110$ | $2, 3, 1$ |
| | | $111$ | $3, 2, 1$ |

배열 $(5, 2, 8)$에서는 $2 < 5$이므로 $1$, $8 < 5$가 아니므로 $10$에 이르러 답이 $2, 1, 3$입니다. 끝 여섯 개의 길이는 $3, 3, 2, 2, 3, 3$이고 $4 \cdot \frac{1}{8} + 2 \cdot \frac{1}{4} = 1$로 (1)의 (ii)와 맞습니다. 길이의 평균은 $16/6 = 8/3$입니다.
:::

:::example[가장 작은 값의 자리를 찾는 비교 절차]
길이 $3$에서 먼저 $(1, 2)$를 묻습니다. "아니요"이면 $(1, 3)$, "예"이면 $(2, 3)$을 묻습니다. 둘째 답이 "예"이면 답은 $3$이고, "아니요"이면 먼저 이긴 쪽입니다. 끝은 네 개이지만 답은 $1$, $2$, $3$ 세 가지입니다. 서로 다른 끝에 같은 답을 적어도 됩니다. (2)의 (i)은 비교가 두 번 이상인 입력이 있다는 것을 알려 줍니다($3 \le 2^c$인 가장 작은 $c$가 $2$).
:::

:::counterexample[비교 절차가 아닌 것: 값을 자리 번호로 쓰기]
값이 $1$이나 $2$인 배열에서 값을 직접 읽어 "자리 $1$의 값이 $2$이면 …"처럼 정하는 방법은 비교 절차가 아닙니다. 두 배열 $(1, 1)$과 $(2, 2)$는 어떤 두 자리를 견주어도 답이 모두 "아니요"이므로, 비교 절차는 두 배열에서 같은 끝에 이르고 같은 답을 냅니다. 값을 읽는 방법은 둘을 구별합니다.
:::

## 확인 질문

:::check[비교를 많아야 3번 하는 비교 절차로 답을 9가지 낼 수 있는가?]
없습니다. 길이가 $3$ 이하인 끝은 $2^3 = 8$개 이하이므로 답도 $8$가지 이하입니다.
:::

:::check[끝의 길이가 1, 2, 2, 2인 비교 절차가 있는가?]
없습니다. $\frac{1}{2} + 3 \cdot \frac{1}{4} = \frac{5}{4}$로 (1)의 (ii)의 합이 $1$이 아닙니다. 길이가 $1, 2, 2$이거나 $2, 2, 2, 2$이면 있습니다.
:::
