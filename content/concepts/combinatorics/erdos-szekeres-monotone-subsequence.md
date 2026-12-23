---
title: 에르되시–세케레시의 단조 부분열 정리
title_en: The Erdős–Szekeres Theorem on Monotone Subsequences
aliases: [단조 부분열 정리, 에르되시–세케레시 정리, Erdős–Szekeres lemma, monotone subsequence theorem]
kind: theorem
field: combinatorics
msc: ["05D10", "05A05"]
level: undergrad
summary: "서로 다른 실수 mn + 1 개를 늘어놓으면 길이 m + 1 인 순증가 부분열이나 길이 n + 1 인 순감소 부분열이 있다. mn 개로는 그렇지 않을 수 있다. 항마다 그 항에서 끝나는 가장 긴 부분열의 길이 둘을 적고 비둘기집 원리를 쓴다."
requires: [function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, pigeonhole-principle, generalized-pigeonhole-principle, cartesian-product, sum-over-a-finite-set, prime-number, well-ordering-principle, division-theorem, order-properties-of-reals, sequence, subsequence, basis-over-a-field, recursion-theorem]
proof: full
sources:
  - ref: keller-trotter-applied-combinatorics
    loc: "The Pigeon Hole Principle, Theorem (Erdős/Szekeres Theorem)와 그 증명, source/s_basics_pigeonhole.ptx:21–35; Exact Versus Approximate, source/s_basics_exact.ptx:6–7"
    checked: original
    note: "Theorem 은 (1)과 같은 진술이고 길이가 정확히 mn + 1 이며 m, n 이 0 이어도 된다. 출처의 증명은 한 항에서 시작하는 증가 부분열의 최대 길이와 그 항에서 끝나는 감소 부분열의 최대 길이를 짝지어 비둘기집 원리를 쓴다(출처의 말로는 'the first term' 과 'the last term'). 이 항목은 둘 다 그 항에서 끝나는 부분열로 잰다. s_basics_exact.ptx:6–7 은 이 정리를 'exact' 한 결과의 예로 들며, 길이 mn 인 열을 연속한 정수 n 개씩의 토막 m 개로 만든다. 토막 안에서는 감소하고 토막끼리는 증가하는 열이어서 (3)의 열과 방향이 반대이다. 출처가 적은 토막의 식 {j + (m − 1)i : 1 ≤ j ≤ n} 은 m = 2, n = 3 이면 두 토막이 겹친다."
  - ref: gasarch-termination-and-ramsey
    loc: "부록 D.1 A Common Math Competition Problem, p.46–47; D.2 View in terms of Colorings, p.47; D.3 The Transitive Ramsey Theorem, Theorem D.4, p.47–48"
    checked: original
    note: "서로 다른 실수 2014 개의 열에 길이 45 인 단조 부분열이 있다는 문제의 풀이로, 항에서 끝나는 가장 긴 증가 부분열과 감소 부분열의 길이를 짝짓는다. (1)의 m = n = 44 인 경우이고 증명의 길이 같다. 이어서 길이가 45 인 토막 45 개로 만든 열을 들고, p.46–47 은 길이가 (k − 1)² + 1 일 때와 (k − 1)² 일 때의 두 결과를 증명 없이 적는다. p.47 의 D.2 는 쌍 {i, j} 를 두 색으로 칠해 보는 관점을 적는다. 직관의 마지막 문단이 그것이다. Theorem D.4 는 {i, j} 와 {j, k} 의 색이 같으면 {i, k} 도 그 색인 c 가지 색의 색칠로 이 정리를 넓히고, 색마다 그 점에서 끝나는 가장 긴 길이를 이름표로 쓰는 같은 방법으로 증명한다."
  - ref: mathlib4-ramsey-and-extremal
    loc: "AscendingDescendingSequences.lean:15–23(머리말), 39–73(끝나는 부분열의 길이), 84, 110, 118–125, 142(erdos_szekeres)"
    checked: original
    note: "형식 증명이다. 142 의 erdos_szekeres 는 원소의 개수가 r·s 보다 큰 유한 순서집합 위의 단사 f 에 대한 진술이고, 길이가 r 보다 큰 순증가 부분이나 s 보다 큰 순감소 부분이 있다고 적는다. 118–125 의 짝이 단사라는 것이 이 항목의 증명과 같은 단계이다."
  - ref: moshkovitz-shapira-erdos-szekeres
    loc: "1.1 Some historical background, p.1–2"
    checked: original
    note: "p.2 가 서로 다른 실수의 열에서 길이 a 인 증가 부분열이나 길이 b 인 감소 부분열을 갖게 하는 가장 작은 길이 f(a, b) 를 정하고, 항에서 끝나는 두 길이를 붙이는 증명을 Seidenberg 의 것이라고 적으며, f(a, b) ≤ (a − 1)(b − 1) + 1 과 이 상한이 정확하다는 것을 적는다. a = m + 1, b = n + 1 이면 (1)과 (3)이다. 역사 절의 말은 모두 이 두 쪽에서 왔다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
함수와 단사는 [[function|함수]]와 [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이고 $\{1, \dots, N\}$은 [[finite-set]]의 것이다. $N$이 자연수일 때 **길이 $N$인 실수의 열** $x_1, \dots, x_N$은 함수 $x : \{1, \dots, N\} \to \mathbb{R}$이고 $x_i = x(i)$이다. $i \ne j$이면 $x_i \ne x_j$일 때 그 항들이 **서로 다르다**고 한다.

**부분열.** $k$가 자연수이고 $s : \{1, \dots, k\} \to \{1, \dots, N\}$이 **순증가**, 곧 $a < b$이면 $s(a) < s(b)$인 함수일 때, 열 $x_{s(1)}, \dots, x_{s(k)}$를 $x_1, \dots, x_N$의 길이 $k$인 **부분열**(subsequence)이라 한다. [[basis-over-a-field|체 위의 기저와 좌표]]에서 벡터의 열의 부분열을 정한 것과 같은 방식이다. 무한한 [[sequence|수열]]의 [[subsequence|부분수열]]과 달리 여기서는 모든 열이 유한하다. 부분열 $x_{s(1)}, \dots, x_{s(k)}$는, $a < b$인 모든 $a, b \in \{1, \dots, k\}$에서

- $x_{s(a)} < x_{s(b)}$이면 **순증가 부분열**, $x_{s(a)} \le x_{s(b)}$이면 **단조증가 부분열**이라 하고,
- $x_{s(a)} > x_{s(b)}$이면 **순감소 부분열**, $x_{s(a)} \ge x_{s(b)}$이면 **단조감소 부분열**이라 한다.

길이가 $1$인 부분열은 네 가지 모두이다.

$m$, $n$, $N$이 자연수일 때 다음이 성립한다.

1. (서로 다른 실수) $N \ge mn + 1$이고 $x_1, \dots, x_N$이 서로 다른 실수의 열이면, 길이 $m + 1$인 순증가 부분열이 있거나 길이 $n + 1$인 순감소 부분열이 있다.
2. (같은 수가 있어도 되는 꼴) $N \ge mn + 1$이고 $x_1, \dots, x_N$이 실수의 열이면 다음 둘이 모두 성립한다.
   - (i) 길이 $m + 1$인 순증가 부분열이 있거나 길이 $n + 1$인 단조감소 부분열이 있다.
   - (ii) 길이 $m + 1$인 단조증가 부분열이 있거나 길이 $n + 1$인 순감소 부분열이 있다.
3. ($mn$개로는 모자란다) $0 \le i < n$이고 $1 \le j \le m$인 정수 $i$, $j$에 대하여 $(im + j)$번째 항이 $(n - 1 - i)m + j$인 길이 $mn$인 열이 정해진다. 이 열의 항은 서로 다르고, 이 열에는 길이 $m + 1$인 순증가 부분열도 길이 $n + 1$인 순감소 부분열도 없다. $N < mn$이면 이 열의 처음 $N$개의 항으로 된 열도 그렇다.
:::

:::english
Functions and injections are as in the entries on functions and on injections, surjections and bijections, and $\{1, \dots, N\}$ is as in the entry on finite sets. When $N$ is a natural number, a **sequence of real numbers of length $N$**, $x_1, \dots, x_N$, is a function $x : \{1, \dots, N\} \to \mathbb{R}$, and $x_i = x(i)$. Its terms are said to be **distinct** when $x_i \ne x_j$ for $i \ne j$.

**Subsequences.** When $k$ is a natural number and $s : \{1, \dots, k\} \to \{1, \dots, N\}$ is **strictly increasing**, that is, $s(a) < s(b)$ whenever $a < b$, the sequence $x_{s(1)}, \dots, x_{s(k)}$ is called a **subsequence** of $x_1, \dots, x_N$ of length $k$. This is the way in which subsequences of sequences of vectors were defined in the entry on bases and coordinates over a field. Unlike for subsequences of infinite sequences, all sequences here are finite. A subsequence $x_{s(1)}, \dots, x_{s(k)}$ is called

- **strictly increasing** if $x_{s(a)} < x_{s(b)}$, and **monotone increasing** if $x_{s(a)} \le x_{s(b)}$,
- **strictly decreasing** if $x_{s(a)} > x_{s(b)}$, and **monotone decreasing** if $x_{s(a)} \ge x_{s(b)}$,

for all $a, b \in \{1, \dots, k\}$ with $a < b$. A subsequence of length $1$ is all four.

Let $m$, $n$, $N$ be natural numbers. The following hold.

1. (Distinct reals) If $N \ge mn + 1$ and $x_1, \dots, x_N$ is a sequence of distinct real numbers, then there is a strictly increasing subsequence of length $m + 1$ or a strictly decreasing subsequence of length $n + 1$.
2. (Repeated values allowed) If $N \ge mn + 1$ and $x_1, \dots, x_N$ is a sequence of real numbers, then both of the following hold.
   - (i) There is a strictly increasing subsequence of length $m + 1$ or a monotone decreasing subsequence of length $n + 1$.
   - (ii) There is a monotone increasing subsequence of length $m + 1$ or a strictly decreasing subsequence of length $n + 1$.
3. ($mn$ terms are not enough) There is a well-defined sequence of length $mn$ whose $(im + j)$-th term is $(n - 1 - i)m + j$ for integers $i$, $j$ with $0 \le i < n$ and $1 \le j \le m$. Its terms are distinct, and it has neither a strictly increasing subsequence of length $m + 1$ nor a strictly decreasing subsequence of length $n + 1$. If $N < mn$, the same is true of the sequence formed by its first $N$ terms.
:::

## 직관

카드 열 장에 서로 다른 수를 적고 섞어서 한 줄로 늘어놓습니다. 몇 장을 빼서 남은 카드가 왼쪽에서 오른쪽으로 커지기만 하거나 작아지기만 하게 만들고 싶습니다. 이 정리에 $m = n = 3$을 넣으면, 어떻게 섞였더라도 네 장은 남길 수 있습니다.

증명은 항마다 이름표를 붙입니다. 이름표에는 그 항에서 끝나는 가장 긴 순증가 부분열의 길이와 가장 긴 단조감소 부분열의 길이를 적습니다. 뒤에 오는 항은 앞의 항보다 크거나, 앞의 항 이하입니다. 크면 앞의 항에서 끝나던 순증가 부분열에 이어 붙일 수 있어 첫째 수가 늘고, 크지 않으면 단조감소 부분열에 이어 붙일 수 있어 둘째 수가 늡니다. 그래서 두 항의 이름표는 늘 다릅니다. 긴 부분열이 없다면 이름표로 쓸 수 있는 짝은 $mn$가지뿐이므로, 항이 $mn + 1$개이면 모자랍니다.

$mn$개로 모자란다는 예는 이름표 $mn$가지를 모두 한 번씩 쓰는 열입니다. 길이가 $m$인 증가하는 토막 $n$개를 만들고, 뒤의 토막일수록 작은 수를 쓰게 합니다. 순증가 부분열은 한 토막을 벗어나지 못하고, 순감소 부분열은 토막마다 한 항밖에 쓰지 못합니다.

이 정리는 쌍의 색칠에 관한 정리로도 볼 수 있습니다. 번호 $i < j$의 쌍을 $x_i < x_j$이면 한 색으로, $x_i > x_j$이면 다른 색으로 칠하면, 안의 쌍이 모두 한 색인 번호의 집합이 단조 부분열입니다. 아무렇게나 칠한 색칠과 달리 여기서는 색이 순서에서 나온다는 것을 증명이 이용합니다. 이름표를 늘릴 때, 바로 앞 항보다 크면 그 앞의 항들보다도 크다는 것을 쓰기 때문입니다.

## 증명

:::idea
항마다 그 항에서 끝나는 가장 긴 순증가 부분열과 가장 긴 단조감소 부분열의 길이를 짝지으면 단사 함수가 된다. 긴 부분열이 없으면 이 함수의 값이 원소가 $mn$개인 집합에 들어가므로 비둘기집 원리와 어긋난다.
:::

:::hint
$i < j$이고 $x_i < x_j$이면, $x_i$에서 끝나는 순증가 부분열의 끝에 $x_j$를 붙일 수 있습니다. $x_i \ge x_j$이면 무엇을 할 수 있습니까?
:::

:::hint
(3)에서 앞 토막의 가장 작은 수와 뒤 토막의 가장 큰 수를 견주어 보세요.
:::

:::proof
정수의 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)을, 실수의 순서에 관하여 [[order-properties-of-reals]]의 (1)과 (3)을 쓴다.

**(2)의 (i)의 증명.** $N \ge mn + 1$이고 $x_1, \dots, x_N$이 실수의 열이라 하자. 길이 $m + 1$인 순증가 부분열도 길이 $n + 1$인 단조감소 부분열도 없다고 가정하고 모순을 이끌어 낸다.

$i \in \{1, \dots, N\}$라 하자. $s(k) = i$인 순증가 함수 $s : \{1, \dots, k\} \to \{1, \dots, N\}$이 정하는 부분열을 "$i$에서 끝난다"고 하자. $i$에서 끝나는 순증가 부분열의 길이 전체의 집합은 $1$을 원소로 갖는다($s(1) = i$인 길이 $1$의 부분열). 순증가인 $s$는 단사이므로 [[pigeonhole-principle|비둘기집 원리]]의 1에 의해 그 길이는 $N$ 이하이다. 따라서 정렬 원리 항목의 4에 의해 이 집합은 최대 원소를 갖고, 그것을 $a_i$라 하자. 마찬가지로 $i$에서 끝나는 단조감소 부분열의 길이 가운데 가장 큰 것을 $b_i$라 하자. $a_i, b_i \ge 1$이다.

$a_i \le m$이다. $a_i \ge m + 1$이면 길이 $a_i$인 순증가 부분열을 정하는 $s$의 $\{1, \dots, m + 1\}$로의 제한이 길이 $m + 1$인 순증가 부분열을 정하여 가정에 어긋나기 때문이다. 같은 까닭으로 $b_i \le n$이다. 따라서 [[recursion-theorem|재귀 정리]]의 (1)에 의해 함수
$$
\begin{gathered}
f : \{1, \dots, N\} \to \\
\{1, \dots, m\} \times \{1, \dots, n\}, \\
f(i) = (a_i, b_i)
\end{gathered}
$$
가 있다.

$i, j \in \{1, \dots, N\}$이고 $i < j$라 하자. $x_i < x_j$이거나 $x_i \ge x_j$이다.

- $x_i < x_j$인 경우. $i$에서 끝나는 길이 $a_i$인 순증가 부분열을 정하는 함수를 $s$라 하고, $s^+(c) = s(c)$($1 \le c \le a_i$), $s^+(a_i + 1) = j$로 두자. $c \le a_i$이면 $s(c) \le s(a_i) = i < j$이므로 $s^+$는 순증가이고, $x_{s(c)} \le x_i < x_j$이므로 $s^+$는 $j$에서 끝나는 순증가 부분열을 정한다. 따라서 $a_j \ge a_i + 1$이다.
- $x_i \ge x_j$인 경우. $i$에서 끝나는 길이 $b_i$인 단조감소 부분열에 같은 방법으로 $j$를 붙인다. $c \le b_i$이면 $x_{s(c)} \ge x_i \ge x_j$이므로 $j$에서 끝나는 단조감소 부분열이 된다. 따라서 $b_j \ge b_i + 1$이다.

두 경우 모두 $f(i) \ne f(j)$이므로 $f$는 단사이다. 그런데 [[sum-over-a-finite-set|유한집합 위의 합]]의 (7)에 의해 [[cartesian-product|곱집합]] $\{1, \dots, m\} \times \{1, \dots, n\}$의 [[number-of-elements-is-unique|원소의 개수]]는 $mn$이고 $N > mn$이므로, [[generalized-pigeonhole-principle|일반화한 비둘기집 원리]]의 (5)에 의해 $f$의 값이 같은 서로 다른 두 번호가 있다. 이것은 모순이다.

**(2)의 (ii)의 증명.** $y_i = -x_i$로 둔 열 $y_1, \dots, y_N$에 $m$과 $n$을 바꾼 (i)을 쓴다. $N \ge nm + 1$이므로 $y$에는 길이 $n + 1$인 순증가 부분열이 있거나 길이 $m + 1$인 단조감소 부분열이 있다. $y_i < y_j$인 것은 정확히 $x_i > x_j$일 때이고 $y_i \ge y_j$인 것은 정확히 $x_i \le x_j$일 때이므로, 같은 $s$가 $x$의 길이 $n + 1$인 순감소 부분열이나 길이 $m + 1$인 단조증가 부분열을 정한다.

**(1)의 증명.** (2)의 (i)에 의해 길이 $m + 1$인 순증가 부분열이 있거나 길이 $n + 1$인 단조감소 부분열이 있다. 항이 서로 다르고 $s$가 단사이므로 $a < b$이면 $x_{s(a)} \ne x_{s(b)}$이다. 따라서 그 단조감소 부분열은 순감소 부분열이다.

**(3)의 증명.** $t \in \{1, \dots, mn\}$이라 하자. [[division-theorem|나눗셈 정리]]에 의해 $t - 1 = im + r$, $0 \le r < m$인 정수 $i$, $r$이 정확히 한 쌍 있다. $j = r + 1$로 두면 $t = im + j$이고 $1 \le j \le m$이다. $0 \le t - 1 < mn$이므로 $0 \le i < n$이다($i \le -1$이면 $im + r \le -m + r < 0$이고, $i \ge n$이면 $im + r \ge mn$이다). 거꾸로 $0 \le i < n$, $1 \le j \le m$이면 $1 \le im + j \le mn$이다. 따라서 항 $x_t = (n - 1 - i)m + j$가 $t$마다 하나씩 정해진다.

$t = im + j$와 $t' = i'm + j'$이 $\{1, \dots, mn\}$의 두 번호이고 $t < t'$이라 하자. $i > i'$이면 $t \ge (i' + 1)m + 1 > i'm + j' = t'$이므로 $i \le i'$이다.

- $i = i'$이면 $j < j'$이고 $x_{t'} - x_t = j' - j > 0$이므로 $x_t < x_{t'}$이다.
- $i < i'$이면 $n - 1 - i \ge (n - 1 - i') + 1$이므로
  $$
  \begin{aligned}
  x_t &\ge (n - 1 - i')m + m + j \\
  &> (n - 1 - i')m + m \\
  &\ge x_{t'}
  \end{aligned}
  $$
  이다.

어느 경우에도 $x_t \ne x_{t'}$이므로 항은 서로 다르다. $s$가 순증가 부분열을 정하면 $s(1), \dots, s(k)$에서의 $i$의 값은 모두 같고, 따라서 $j$의 값은 서로 다르다. $j$의 값은 $\{1, \dots, m\}$에 드므로 비둘기집 원리의 2에 의해 $k \le m$이다. $s$가 순감소 부분열을 정하면 $s(1), \dots, s(k)$에서의 $i$의 값은 서로 다르고, $i + 1 \in \{1, \dots, n\}$이므로 $k \le n$이다.

$N < mn$이면 처음 $N$개의 항으로 된 열의 부분열은 원래 열의 부분열이므로 같은 결론이 성립한다.
:::

## 예시와 반례

:::example[길이 5 인 열의 이름표]
$m = n = 2$이고 열이 $4, 1, 5, 2, 3$이라 합시다. 증명의 $a_i$와 $b_i$는 다음과 같습니다.

| $i$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|
| $x_i$ | $4$ | $1$ | $5$ | $2$ | $3$ |
| $a_i$ | $1$ | $1$ | $2$ | $2$ | $3$ |
| $b_i$ | $1$ | $2$ | $1$ | $2$ | $2$ |

다섯 짝 $(a_i, b_i)$가 모두 다릅니다. $1$과 $2$로 만들 수 있는 짝은 네 가지이므로 어느 항에는 $3$이 나타나야 합니다. 여기서는 $a_5 = 3$이고, 순증가 부분열 $1, 2, 3$이 그것입니다.
:::

:::counterexample[길이 6 이고 m = 3, n = 2 인 열]
(3)에 $m = 3$, $n = 2$를 넣으면 열 $4, 5, 6, 1, 2, 3$을 얻습니다. 길이 $4$인 순증가 부분열도 길이 $3$인 순감소 부분열도 없습니다. 뒤에 어떤 실수를 하나 더 붙이면 길이가 $7 = 3 \cdot 2 + 1$이 되므로 (2)의 (i)에 의해 길이 $4$인 순증가 부분열이나 길이 $3$인 단조감소 부분열이 생깁니다. 이를테면 $3.5$를 붙이면 $1, 2, 3, 3.5$가 나타나고, $0$을 붙이면 $4, 1, 0$이 나타납니다.
:::

:::counterexample[모든 항이 같은 열]
$1, 1, 1, 1, 1$에는 길이 $2$인 순증가 부분열도 순감소 부분열도 없습니다. 그래서 (1)에서 항이 서로 다르다는 가정을 뺄 수 없습니다. $m = n = 2$에서 (2)는 성립합니다. 길이 $3$인 부분열 $1, 1, 1$이 단조감소이면서 단조증가이기 때문입니다.
:::

## 역사와 맥락

Moshkovitz 와 Shapira 는 이 정리를 Erdős 와 Szekeres 의 1935년 논문에서 나온 것으로 소개하고 Erdős–Szekeres Lemma 라 부릅니다. 원래의 증명은 점화식을 세우는 것이었고, 항에서 끝나는 두 길이를 이름표로 붙이는 증명은 Seidenberg 의 것이라고 적습니다. Steele 이 이 정리의 증명 일곱 가지를 모았다는 것도 적습니다.

## 확인 질문

:::check[m = 1 이면 (1)은 무엇을 말하는가?]
서로 다른 실수가 $n + 1$개 이상 늘어서 있으면, 뒤의 항이 앞의 항보다 큰 두 항이 있거나 길이 $n + 1$인 순감소 부분열이 있다는 말입니다. 앞의 것이 없으면 열 전체가 순감소이므로 당연한 말이기도 합니다.
:::

:::check[서로 다른 실수 열 개의 열에는 길이가 얼마인 단조 부분열이 늘 있는가?]
길이 $4$입니다. $10 = 3 \cdot 3 + 1$이므로 (1)에 $m = n = 3$을 쓰면 길이 $4$인 순증가 부분열이나 순감소 부분열이 있습니다. 길이 $5$는 보장되지 않습니다. $10 \le 4 \cdot 4$이므로 (3)에 $m = n = 4$, $N = 10$을 쓰면 그런 부분열이 없는 열이 있습니다. 그 열은 $13, 14, 15, 16, 9, 10, 11, 12, 5, 6$입니다.
:::

:::check[(2)의 (i)에서 '단조감소'를 '순감소'로 바꾸어도 되는가?]
안 됩니다. 모든 항이 같은 길이 $mn + 1$인 열에는 길이 $2$인 순증가 부분열도 순감소 부분열도 없는데, $m + 1$과 $n + 1$은 $2$ 이상입니다.
:::
