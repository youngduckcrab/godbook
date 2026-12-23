---
title: 타블로로 보는 단조 부분열
title_en: Monotone subsequences from tableaux
aliases: [에르되시–세케레시 정리의 타블로 증명, 단조 부분열과 타블로의 모양, Erdős–Szekeres theorem via tableaux]
kind: corollary
field: combinatorics
msc: ["05A05", "05D10"]
level: undergrad
summary: 단어의 모양은 행이 가장 긴 순감소 부분열의 길이만큼, 열이 가장 긴 단조증가 부분열의 길이만큼인 직사각형 안에 들어간다. 이것으로 에르되시–세케레시의 단조 부분열 정리를 다시 증명하고, 긴 단조 부분열이 없는 가장 긴 치환을 모두 센다.
requires: [integer-partition, standard-young-tableau, robinson-schensted-correspondence, longest-increasing-subsequence-and-first-row, longest-decreasing-subsequence-and-number-of-rows, erdos-szekeres-monotone-subsequence, symmetric-group, number-of-elements-is-unique, prime-number, well-ordering-principle]
proof: full
sources:
  - ref: keller-trotter-applied-combinatorics
    loc: "The Pigeon Hole Principle, Theorem (Erdős/Szekeres Theorem)와 그 증명, source/s_basics_pigeonhole.ptx:21–35"
    checked: original
    note: "출처의 Theorem 은 서로 다른 실수의 열에 대한 (2)의 (iii)이고 m, n 이 0 이어도 된다. 출처는 항마다 두 부분열의 길이를 짝짓고 비둘기집 원리를 쓴다. 이 항목은 같은 진술을 타블로의 칸의 개수로 증명한다."
  - ref: prasad-introduction-to-schur-polynomials
    loc: "17. Greene’s Theorem, Theorem 17.4 (p.26)"
    checked: original
    note: "(1)에 쓰는 첫째 행의 길이와 행의 개수는 Theorem 17.4 의 k = 1 인 경우이다."
  - ref: moshkovitz-shapira-erdos-szekeres
    loc: "1.1절 (p.2)"
    checked: original
    note: "출처는 이런 부분열이 반드시 있게 되는 열의 최소 길이 f(a, b) 를 정하고, 항마다 두 길이를 짝짓는 비둘기집 논법으로 f(a, b) ≤ (a − 1)(b − 1) + 1 을 얻는다. (2)의 (iii)에 해당하고, 출처의 a, b 는 이 항목의 a + 1, b + 1 이다. 출처는 이 한계가 꼭 맞는다는 것이 쉽다고 적는다. (3)은 a, b ≥ 1 일 때 길이가 ab 인 열 가운데 그런 부분열이 없는 치환의 수를 센다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
단어와 그 모양은 [[robinson-schensted-correspondence|로빈슨–셴스테드 대응]], 수의 분할과 $\lambda_1$, $\ell(\lambda)$, 같은 항 $b$개로 된 분할의 표기 $(a^b)$는 [[integer-partition|수의 분할과 합성열]], 표준 타블로의 개수 $f^\lambda$는 [[standard-young-tableau|표준 영 타블로와 그 개수]]의 것이다. 실수의 열과 그 길이, 단조증가, 순증가, 단조감소, 순감소 부분열은 [[erdos-szekeres-monotone-subsequence|에르되시–세케레시의 단조 부분열 정리]]의 것이고, 부분열의 길이는 $1$ 이상이다. $S_n$은 [[symmetric-group|대칭군]]이고, $\sigma \in S_n$을 단어 $(\sigma(1), \dots, \sigma(n))$으로 읽는다.

$a$, $b$는 $0$ 이상인 정수이다. 다음이 성립한다.

1. (모양이 들어가는 직사각형) 길이가 $n$인 단어의 모양이 $\lambda$이면 $n \le \lambda_1 \cdot \ell(\lambda)$이다. 따라서 $w$에 길이가 $a + 1$인 단조증가 부분열도 길이가 $b + 1$인 순감소 부분열도 없으면 $n \le ab$이다.
2. (단조 부분열) $N \ge ab + 1$이고 $x_1, \dots, x_N$이 실수의 열이면 다음이 성립한다.
   - (i) 길이 $a + 1$인 단조증가 부분열이 있거나 길이 $b + 1$인 순감소 부분열이 있다.
   - (ii) 길이 $a + 1$인 순증가 부분열이 있거나 길이 $b + 1$인 단조감소 부분열이 있다.
   - (iii) $x_1, \dots, x_N$이 서로 다르면 길이 $a + 1$인 순증가 부분열이 있거나 길이 $b + 1$인 순감소 부분열이 있다.

   $a$, $b$가 자연수이면 (i), (ii), (iii)은 차례로 에르되시–세케레시의 단조 부분열 정리의 (2)의 (ii), (2)의 (i), (1)에서 $m = a$, $n = b$로 둔 것과 같은 진술이다.
3. (꼭 $ab$개일 때) $a, b \ge 1$이고 $w$가 길이 $ab$인 단어라 하자. 길이가 $a + 1$인 단조증가 부분열도 길이가 $b + 1$인 순감소 부분열도 $w$에 없는 것은 정확히 $w$의 모양이 $(a^b)$일 때이다. $S_{ab}$의 원소 가운데 길이가 $a + 1$인 순증가 부분열도 길이가 $b + 1$인 순감소 부분열도 없는 것은 $(f^{(a^b)})^2$개이다.

증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을 쓴다.
:::

:::english
Words and their shapes are as in the item on the Robinson–Schensted correspondence. Partitions, $\lambda_1$, $\ell(\lambda)$ and the notation $(a^b)$ for the partition with $b$ parts equal to $a$ are as in the item on partitions and weak compositions, and $f^\lambda$ is the number of standard tableaux of shape $\lambda$. Sequences of real numbers, their length, and weakly increasing, strictly increasing, weakly decreasing and strictly decreasing subsequences are as in the item on the Erdős–Szekeres theorem, and subsequences have length at least $1$. $S_n$ is the symmetric group, and $\sigma \in S_n$ is read as the word $(\sigma(1), \dots, \sigma(n))$.

Let $a$, $b$ be integers with $a, b \ge 0$. The following hold.

1. (The rectangle containing the shape) If a word of length $n$ has shape $\lambda$, then $n \le \lambda_1 \cdot \ell(\lambda)$. Hence if $w$ has no weakly increasing subsequence of length $a + 1$ and no strictly decreasing subsequence of length $b + 1$, then $n \le ab$.
2. (Monotone subsequences) Let $N \ge ab + 1$ and let $x_1, \dots, x_N$ be a sequence of real numbers.
   - (i) There is a weakly increasing subsequence of length $a + 1$ or a strictly decreasing subsequence of length $b + 1$.
   - (ii) There is a strictly increasing subsequence of length $a + 1$ or a weakly decreasing subsequence of length $b + 1$.
   - (iii) If $x_1, \dots, x_N$ are distinct, there is a strictly increasing subsequence of length $a + 1$ or a strictly decreasing subsequence of length $b + 1$.

   If $a$ and $b$ are natural numbers, then (i), (ii) and (iii) are the same statements as (2)(ii), (2)(i) and (1) of the item on the Erdős–Szekeres theorem, respectively, with $m = a$ and $n = b$.
3. (Exactly $ab$ terms) Let $a, b \ge 1$ and let $w$ be a word of length $ab$. Then $w$ has neither a weakly increasing subsequence of length $a + 1$ nor a strictly decreasing subsequence of length $b + 1$ if and only if the shape of $w$ is $(a^b)$. Exactly $(f^{(a^b)})^2$ elements of $S_{ab}$ have neither a strictly increasing subsequence of length $a + 1$ nor a strictly decreasing subsequence of length $b + 1$.

In the proof we use (Z1) of the item on prime numbers and the rules of calculation and (Z5)–(Z7) accepted in the statement of the well-ordering principle.
:::

## 직관

단어를 타블로로 바꾸면 가장 긴 단조증가 부분열의 길이가 그림의 폭이 되고, 가장 긴 순감소 부분열의 길이가 그림의 높이가 됩니다. 칸은 글자의 개수만큼 있습니다. 폭이 $a$ 이하이고 높이가 $b$ 이하인 그림에는 칸이 $ab$개까지만 들어가므로, 글자가 그보다 많으면 폭이나 높이 가운데 하나는 넘칩니다. 에르되시–세케레시의 단조 부분열 정리가 직사각형의 넓이에 관한 말이 되었습니다.

항마다 이름표를 붙이는 증명은 긴 부분열이 있다는 것을 더 빨리 보여 줍니다. 타블로로 하는 증명이 더 주는 것은 끝의 경우입니다. 칸이 꼭 $ab$개이면 그림은 직사각형을 가득 채울 수밖에 없고, 그런 치환이 몇 개인지까지 셀 수 있습니다.

## 증명

:::idea
모양의 항은 모두 $\lambda_1$ 이하이고 항은 $\ell(\lambda)$개이므로 칸은 $\lambda_1 \cdot \ell(\lambda)$개 이하이다. 실수의 열은 크기의 차례만 남기고 자연수의 단어로 옮긴다.
:::

:::hint
$x_i$ 이하인 서로 다른 값의 개수를 $w_i$라 하면 $x_i \le x_j$와 $w_i \le w_j$는 어떤 관계인가?
:::

:::hint
(ii)는 열을 거꾸로 적어 (i)에서 얻을 수 있다. 이때 $a$와 $b$는 어떻게 되는가?
:::

:::proof
**(1)의 증명.** $n = \lambda_1 + \cdots + \lambda_{\ell(\lambda)}$이고 모든 항이 $\lambda_1$ 이하이므로, 수의 분할과 합성열의 (1)에 의해 $n \le \ell(\lambda) \cdot \lambda_1$이다($\lambda = \emptyset$이면 양쪽이 $0$이다). $w$에 말한 두 부분열이 없다고 하자. $n = 0$이면 $0 \le ab$이다. $n \ge 1$이면 긴 부분열의 앞쪽 항을 버려 짧은 것을 얻을 수 있으므로, 단조증가 부분열의 길이는 모두 $a$ 이하이고 순감소 부분열의 길이는 모두 $b$ 이하이다. [[longest-increasing-subsequence-and-first-row|가장 긴 증가 부분열과 첫째 행]]의 (3)과 [[longest-decreasing-subsequence-and-number-of-rows|가장 긴 감소 부분열과 행의 개수]]의 (3)에 의해 $\lambda_1 \le a$이고 $\ell(\lambda) \le b$이다. 따라서 $n \le \lambda_1 \cdot \ell(\lambda) \le ab$이다.

**(2)의 증명.** (i) $1 \le i \le N$이면 $x_i$ 이하인 원소가 유한집합 $\{x_1, \dots, x_N\}$에 몇 개 있는지([[number-of-elements-is-unique|원소의 개수]])를 $w_i$라 하자. $x_i$ 자신이 있으므로 $w_i$는 자연수이다. $x_i \le x_j$이면 $x_i$ 이하인 원소는 $x_j$ 이하이므로 $w_i \le w_j$이다. $x_i > x_j$이면 $x_j$ 이하인 원소는 모두 $x_i$ 이하이고 $x_i$는 $x_j$ 이하가 아니므로 $w_i > w_j$이다. 따라서 열 $x_1, \dots, x_N$과 단어 $w = (w_1, \dots, w_N)$에서 같은 자리로 된 부분열은 함께 단조증가이고 함께 순감소이다. $N > ab$이므로 (1)에 의해 $w$에는 길이가 $a + 1$인 단조증가 부분열이나 길이가 $b + 1$인 순감소 부분열이 있다.

(ii) 거꾸로 적은 열 $x_N, \dots, x_1$에 (i)을 $a$와 $b$를 바꾸어 쓴다. $N \ge ba + 1$이므로 거꾸로 적은 열에는 길이가 $b + 1$인 단조증가 부분열이나 길이가 $a + 1$인 순감소 부분열이 있다. 원래 차례로 읽으면 앞의 것은 단조감소, 뒤의 것은 순증가 부분열이다. (iii) 항이 서로 다르면 단조증가 부분열은 순증가 부분열이므로 (i)에서 나온다.

**(3)의 증명.** $w$의 모양을 $\lambda$라 하자. $w$에 두 부분열이 없으면 (1)의 증명에서 본 대로 $\lambda_1 \le a$이고 $\ell(\lambda) \le b$이다. $i > \ell(\lambda)$이면 $\lambda_i = 0$으로 읽어 $ab = \lambda_1 + \cdots + \lambda_b$이고 모든 항은 $a$ 이하이다. 어느 한 항이라도 $a$보다 작으면 이 합은 $ab$보다 작으므로 $\lambda_1 = \cdots = \lambda_b = a$이다. 거꾸로 $\lambda = (a^b)$이면 가장 긴 단조증가 부분열의 길이는 $a$, 가장 긴 순감소 부분열의 길이는 $b$이다.

$S_{ab}$의 원소의 단어는 글자가 서로 다르므로 단조증가와 순증가가 같다. 따라서 세려는 것은 모양이 $(a^b)$인 치환이다. 로빈슨–셴스테드 대응의 (5)에 의해 그런 치환은 모양이 $(a^b)$인 표준 타블로의 순서쌍과 일대일로 맞으므로 $(f^{(a^b)})^2$개이다.
:::

## 예시와 반례

:::example[$a = b = 2$일 때의 네 치환]
$f^{(2, 2)} = 2$이므로 $S_4$에서 길이가 $3$인 순증가 부분열도 순감소 부분열도 없는 치환은 네 개입니다. 단어로 적으면
$$
\begin{gathered}
(2, 1, 4, 3), \quad (2, 4, 1, 3), \\
(3, 1, 4, 2), \quad (3, 4, 1, 2)
\end{gathered}
$$
입니다. $S_4$의 나머지 스무 개에는 그런 부분열이 있습니다.
:::

:::example[$a$나 $b$가 $0$일 때]
$b = 0$이면 (2)는 $N \ge 1$인 열에 대한 말입니다. 길이가 $1$인 부분열은 순감소 부분열이므로 (i)이 바로 성립합니다. $a = 0$이어도 같습니다. $a = 1$이면 (i)은 길이가 $b + 1$ 이상인 열에 길이 $2$인 단조증가 부분열이 있거나 처음 $b + 1$개의 항이 계속 작아진다는 말입니다.
:::

:::counterexample[둘 다 순증가와 순감소로 바꾸면 틀리는 열 $1, 1, 1, 1, 1$]
$a = b = 2$이고 $N = 5$이지만 항이 모두 같으므로 길이가 $3$인 순증가 부분열도 순감소 부분열도 없습니다. (iii)에는 항이 서로 다르다는 가정이 필요합니다. 이 열에는 길이가 $3$인 단조증가 부분열도 단조감소 부분열도 있으므로 (i), (ii)와는 어긋나지 않습니다.
:::

## 확인 질문

:::check[$S_6$에서 길이가 $4$인 순증가 부분열도 길이가 $3$인 순감소 부분열도 없는 치환은 몇 개인가?]
$a = 3$, $b = 2$이므로 모양이 $(3, 3)$인 치환을 셉니다. $(3, 3)$에서 떼어 낼 수 있는 칸은 하나이고 떼면 $(3, 2)$가 남으므로 $f^{(3, 3)} = f^{(3, 2)} = 5$입니다. 따라서 $25$개입니다.
:::

:::check[길이가 $10$인 단어의 모양이 $\lambda_1 = 3$이면 순감소 부분열은 적어도 얼마나 긴가?]
$10 \le 3 \cdot \ell(\lambda)$이므로 $\ell(\lambda) \ge 4$입니다. 길이가 $4$인 순감소 부분열이 있습니다. 모양이 $(3, 3, 3, 1)$이면 가장 긴 것이 꼭 $4$입니다.
:::
