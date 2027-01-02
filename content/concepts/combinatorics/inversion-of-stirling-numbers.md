---
title: 두 종류의 스털링 수의 반전
title_en: Inversion Between the Two Kinds of Stirling Numbers
aliases: [스털링 반전, 스털링 수의 직교 관계, 스털링 변환, Stirling inversion, orthogonality of Stirling numbers, Stirling transform]
kind: theorem
field: combinatorics
msc: ["05A19", "11B73"]
level: undergrad
summary: 제2종 스털링 수와 부호 있는 제1종 스털링 수를 곱해 더하면 두 번호가 같을 때 1, 다를 때 0 이 된다는 것을 두 차례 모두 증명하고, 그래서 실수의 수열 사이의 관계 b_n = Σ S(n, k)a_k 를 a_n = Σ s(n, k)b_k 로 뒤집을 수 있다는 것을 보인다.
requires: [finite-sums-in-a-ring, rearranging-finite-sums-in-a-ring, polynomial-ring, ring-examples, real-number-arithmetic, number-groups, number-of-subsets-of-given-size, generating-function, falling-power-polynomial, stirling-number-of-the-second-kind, stirling-number-of-the-first-kind]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.8 Stirling numbers, Definition 1.8.5, Theorem 1.8.6, p.40–41, 행렬에 관한 문단, p.42, Exercises 1.8 의 5번과 6번, p.42, 13번, p.43"
    checked: original
    note: "Theorem 1.8.6 은 n ≥ 0, k ≥ 0 에서 s(n, j)S(j, k)의 j 에 대한 합과 S(n, j)s(j, k)의 합이 모두 크로네커 델타라는 것이고, 첫째를 n 에 대한 귀납법과 두 점화식으로 증명한 뒤 둘째를 13번 연습문제로 남긴다. 이 항목의 (2)와 (1)이 차례로 이에 해당한다. 이 항목의 증명은 거듭제곱과 내림 곱 다항식의 전개를 서로 넣는 것으로, 출처의 증명과 다르다. 출처는 정리 뒤의 문단(p.42)에서 두 삼각형을 행렬로 보면 서로 역행렬이라고 적고 크기 6 의 예를 보인다. 그 예는 제1종의 행렬을 왼쪽에 둔 곱이어서 (2)에 해당하고, 예시 '네 줄까지의 표를 곱하기'는 같은 수를 곱하는 순서를 바꾸어 (1)로 적은 것이다. 이 항목이 서로 넣는 두 전개는 5번과 6번 연습문제의 등식이다. (3)은 수열에 대한 말로, (1)과 (2)에서 합의 순서를 바꾸어 얻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
제2종 스털링 수 $S(n, k)$는 [[stirling-number-of-the-second-kind|제2종 스털링 수]]의 것이고 부호 있는 제1종 스털링 수 $s(n, k)$는 [[stirling-number-of-the-first-kind|제1종 스털링 수]]의 것이다. 합의 기호 $\sum_{k=0}^{n}$은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이고, (1)과 (2)에서는 덧셈군 $(\mathbb{Z}, +)$, (3)에서는 덧셈군 $(\mathbb{R}, +)$([[number-groups|수로 이루어진 군]]의 (1), (2))에서의 합이다. $0$부터 번호가 붙은 $\mathbb{R}$의 수열은 [[generating-function|수열의 생성함수]]의 것이다. [[real-number-arithmetic|실수의 계산 법칙]]의 (K7)에 의해 정수는 실수이다.

다음이 성립한다. (1)과 (2)에서 $n$, $m$은 $0$ 이상인 정수이다.

1. (제2종 다음에 제1종)
   $$
   \begin{aligned}
   &\sum_{k=0}^{n} S(n, k)\, s(k, m) \\
   &\quad = \begin{cases} 1 & (n = m), \\ 0 & (n \ne m) \end{cases}
   \end{aligned}
   $$
   이다.
2. (제1종 다음에 제2종)
   $$
   \begin{aligned}
   &\sum_{k=0}^{n} s(n, k)\, S(k, m) \\
   &\quad = \begin{cases} 1 & (n = m), \\ 0 & (n \ne m) \end{cases}
   \end{aligned}
   $$
   이다.
3. (수열의 반전) $a$와 $b$가 $0$부터 번호가 붙은 $\mathbb{R}$의 수열이라 하자. $0$ 이상인 모든 정수 $n$에서
   $$
   b_n = \sum_{k=0}^{n} S(n, k)\, a_k
   $$
   인 것은 정확히 $0$ 이상인 모든 정수 $n$에서
   $$
   a_n = \sum_{k=0}^{n} s(n, k)\, b_k
   $$
   일 때이다.

(1)과 (2)의 합에서 $k < m$인 항은 $0$이다.
:::

:::english
Stirling numbers of the second kind $S(n, k)$ are as in the entry on Stirling numbers of the second kind, and the signed Stirling numbers of the first kind $s(n, k)$ are as in the entry on Stirling numbers of the first kind. The symbol $\sum_{k=0}^{n}$ is that of the entry on finite sums in a ring; in (1) and (2) the sum is taken in the additive group $(\mathbb{Z}, +)$ and in (3) in the additive group $(\mathbb{R}, +)$ (by (1) and (2) of the entry on groups of numbers). Sequences in $\mathbb{R}$ indexed from $0$ are as in the entry on the generating function of a sequence. By (K7) of the entry on real-number arithmetic, integers are real numbers.

The following hold. In (1) and (2), $n$ and $m$ are integers at least $0$.

1. (Second kind followed by first kind)
   $$
   \begin{aligned}
   &\sum_{k=0}^{n} S(n, k)\, s(k, m) \\
   &\quad = \begin{cases} 1 & (n = m), \\ 0 & (n \ne m). \end{cases}
   \end{aligned}
   $$
2. (First kind followed by second kind)
   $$
   \begin{aligned}
   &\sum_{k=0}^{n} s(n, k)\, S(k, m) \\
   &\quad = \begin{cases} 1 & (n = m), \\ 0 & (n \ne m). \end{cases}
   \end{aligned}
   $$
3. (Inversion of sequences) Let $a$ and $b$ be sequences in $\mathbb{R}$ indexed from $0$. Then
   $$
   b_n = \sum_{k=0}^{n} S(n, k)\, a_k
   $$
   for every integer $n \ge 0$ exactly when
   $$
   a_n = \sum_{k=0}^{n} s(n, k)\, b_k
   $$
   for every integer $n \ge 0$.

In the sums in (1) and (2), the terms with $k < m$ are $0$.
:::

## 직관

원화를 달러로 바꾸고 그 달러를 다시 원화로 바꾸면 (수수료가 없다면) 처음 금액으로 돌아옵니다. [[falling-power-polynomial|거듭제곱의 전개]]는 $X^n$을 내림 곱 다항식으로 바꾸는 환산표이고 그 수가 $S(n, k)$입니다. 제1종 스털링 수는 내림 곱 다항식을 거듭제곱으로 바꾸는 환산표입니다. 두 번 바꾸면 처음의 $X^n$으로 돌아와야 하므로, 두 표를 이어 쓴 계수는 $X^n$ 자신의 것만 $1$이고 나머지는 $0$입니다. 이것이 (1)이고, 내림 곱에서 출발하면 (2)입니다.

작은 경우를 손으로 봅시다. $n = 3$, $m = 1$이면
$$
\begin{aligned}
&S(3, 1)s(1, 1) + S(3, 2)s(2, 1) \\
&\qquad + S(3, 3)s(3, 1) \\
&\quad = 1 \cdot 1 + 3 \cdot (-1) + 1 \cdot 2 = 0
\end{aligned}
$$
입니다. 부호가 없다면 $1 + 3 + 2 = 6$이 되어 지워지지 않습니다. 제1종 스털링 수에 부호를 붙여 두는 까닭이 여기서 드러납니다.

두 표를 번호가 $0$부터 $N$까지인 정사각형 배열로 적으면 (1)과 (2)는 두 행렬이 서로의 역행렬이라는 말입니다. (3)은 그 행렬로 연립방정식을 푸는 것에 해당합니다. 수열 $b$를 $a$로 나타낸 식이 있으면 $a$를 $b$로 나타내는 식을 바로 적을 수 있습니다.

## 증명

:::idea
$X^n$을 내림 곱으로 펼치고, 그 내림 곱을 다시 거듭제곱으로 펼쳐 $X^m$의 계수를 비교한다. 거꾸로 하면 내림 곱의 전개의 계수가 하나뿐이라는 것을 쓴다. (3)은 한 식을 다른 식에 넣고 합의 순서를 바꾼다.
:::

:::hint
모든 $m \ge 0$에서 $X^{\underline{k}}$의 $m$차 계수는 $s(k, m)$입니다. $m > k$일 때도 맞는지 확인하고, $X^n = \sum_k S(n, k) X^{\underline{k}}$의 $m$차 계수를 읽으세요.
:::

:::hint
(3)에서 $k$에 대한 합 안에 $j$에 대한 합이 생깁니다. $0 \le j \le k \le n$인 쌍 위의 합으로 보고 $j$를 바깥으로 꺼내면 안쪽의 합이 (2)의 왼쪽이 됩니다.
:::

:::proof
"합의 (n)"은 [[finite-sums-in-a-ring|환의 유한 합]]의 (n), "이중 합의 (n)"은 [[rearranging-finite-sums-in-a-ring|유한 합의 재배열과 이중 합]]의 (n)을 뜻한다. $k < m$이면 제1종 스털링 수의 (2)와 제2종 스털링 수의 (2)에 의해 $s(k, m) = S(k, m) = 0$이므로 진술의 끝 문장이 성립한다.

**(1)의 증명.** [[polynomial-ring|다항식환]]의 (5)의 (i)과 [[stirling-number-of-the-first-kind|제1종 스털링 수]]의 (6)에 의해, $0 \le m \le k$이면 $\operatorname{coef}_m(X^{\underline{k}}) = s(k, m)$이고 $m > k$이면 $\operatorname{coef}_m(X^{\underline{k}}) = 0 = s(k, m)$이다. [[falling-power-polynomial|내림 곱 다항식]]의 (3) $X^n = \sum_{k=0}^{n} S(n, k)\, X^{\underline{k}}$의 양변의 $m$차 계수를 다항식환의 (2)와 (3)의 (iii)으로 계산하면
$$
\operatorname{coef}_m(X^n) = \sum_{k=0}^{n} S(n, k)\, s(k, m)
$$
이다. 다항식환의 (4)의 (iii)에 의해 왼쪽은 $n = m$이면 $1$이고 아니면 $0$이다.

**(2)의 증명.** $m > n$이면 $0 \le k \le n$인 모든 $k$에서 $k < m$이므로 모든 항이 $0$이고 합은 $0$이다. $m \le n$이라 하자. $0 \le k \le n$이면 내림 곱 다항식의 (3)에 의해 $X^k = \sum_{j=0}^{k} S(k, j)\, X^{\underline{j}}$이고, $k < j \le n$에서 $S(k, j) = 0$이므로 합의 (4)와 (6)의 (iv)에 의해 $X^k = \sum_{j=0}^{n} S(k, j)\, X^{\underline{j}}$이다. 이것을 제1종 스털링 수의 (6)에 넣고 합의 (9)와 이중 합의 (4)를 쓰면
$$
\begin{aligned}
X^{\underline{n}} &= \sum_{k=0}^{n} s(n, k) \sum_{j=0}^{n} S(k, j)\, X^{\underline{j}} \\
&= \sum_{j=0}^{n} \Bigl( \sum_{k=0}^{n} s(n, k)\, S(k, j) \Bigr) X^{\underline{j}}
\end{aligned}
$$
이다. 한편 $e_n = 1$이고 $0 \le j < n$에서 $e_j = 0$이라 하면 $X^{\underline{n}} = \sum_{j=0}^{n} e_j X^{\underline{j}}$이다(합의 (6)의 (v)). 내림 곱 다항식의 (4)에 의해 $0 \le j \le n$인 모든 $j$에서 $\sum_{k=0}^{n} s(n, k)\, S(k, j) = e_j$이다. $j = m$으로 두면 (2)이다.

**(3)의 증명.** (1)과 (2)의 합은 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (4)에 의해 $(\mathbb{R}, +)$에서 계산해도 같은 수이다.

모든 $n$에서 $b_n = \sum_{k=0}^{n} S(n, k)\, a_k$라 하자. $n \ge 0$이면 환 $\mathbb{R}$([[ring-examples|환의 예]]의 (2))에서 합의 (9)와 이중 합의 (5)의 (i)에 의해
$$
\begin{aligned}
&\sum_{k=0}^{n} s(n, k)\, b_k \\
&\quad = \sum_{k=0}^{n} \sum_{j=0}^{k} s(n, k)\, S(k, j)\, a_j \\
&\quad = \sum_{j=0}^{n} \Bigl( \sum_{k=j}^{n} s(n, k)\, S(k, j) \Bigr) a_j
\end{aligned}
$$
이다. $k < j$인 항은 $0$이므로 괄호 안의 합은 $\sum_{k=0}^{n} s(n, k)\, S(k, j)$와 같고, (2)에 의해 $j = n$이면 $1$, $j < n$이면 $0$이다. 따라서 오른쪽은 $a_n$이다(합의 (6)의 (v)).

거꾸로 모든 $n$에서 $a_n = \sum_{k=0}^{n} s(n, k)\, b_k$라 하자. 같은 계산에서
$$
\begin{aligned}
&\sum_{k=0}^{n} S(n, k)\, a_k \\
&\quad = \sum_{j=0}^{n} \Bigl( \sum_{k=j}^{n} S(n, k)\, s(k, j) \Bigr) b_j
\end{aligned}
$$
이고, $k < j$인 항이 $0$이므로 (1)에 의해 괄호 안의 합은 $j = n$이면 $1$, $j < n$이면 $0$이다. 따라서 오른쪽은 $b_n$이다.
:::

## 예시와 반례

:::example[네 줄까지의 표를 곱하기]
번호 $0$인 줄과 칸을 빼고 $1$부터 $4$까지만 적으면 (1)은
$$
\begin{aligned}
&\begin{pmatrix} 1 & 0 & 0 & 0 \\ 1 & 1 & 0 & 0 \\ 1 & 3 & 1 & 0 \\ 1 & 7 & 6 & 1 \end{pmatrix} \\
&\quad \cdot \begin{pmatrix} 1 & 0 & 0 & 0 \\ -1 & 1 & 0 & 0 \\ 2 & -3 & 1 & 0 \\ -6 & 11 & -6 & 1 \end{pmatrix} \\
&\quad = \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix}
\end{aligned}
$$
입니다. 넷째 줄을 따라가 보면 첫째 칸은 $1 - 7 + 12 - 6 = 0$, 둘째 칸은 $7 - 18 + 11 = 0$, 셋째 칸은 $6 - 6 = 0$, 넷째 칸은 $1$입니다.
:::

:::example[2 의 거듭제곱을 되돌리기]
$a_0 = 1$, $a_1 = 2$, $a_2 = 2$이고 $k \ge 3$에서 $a_k = 0$이라 합시다. $b_n = \sum_{k=0}^{n} S(n, k)\, a_k$의 처음 몇 항은
$$
\begin{aligned}
b_0 &= 1, \\
b_1 &= 0 + 2 = 2, \\
b_2 &= 0 + 2 + 2 = 4, \\
b_3 &= 0 + 2 + 3 \cdot 2 = 8
\end{aligned}
$$
입니다. (3)으로 되돌리면 $a_2 = -b_1 + b_2 = -2 + 4 = 2$이고 $a_3 = 2b_1 - 3b_2 + b_3 = 4 - 12 + 8 = 0$으로 처음 값이 나옵니다. $a_k$는 $X^{\underline{k}}$에 $2$를 대입한 값이고, $b_n = 2^n$인 것은 [[falling-power-polynomial|내림 곱 다항식]]의 (3)에 $2$를 대입한 것입니다.
:::

:::counterexample[부호 없는 수로 되돌리기]
(3)에서 $s(n, k)$ 대신 $|s(n, k)|$를 쓰면 되돌아오지 않을 수 있습니다. 위의 예시에서 $|s(2, 1)|\, b_1 + |s(2, 2)|\, b_2 = 2 + 4 = 6$이지만 $a_2 = 2$입니다.
:::

## 확인 질문

:::check[n = 3, m = 2 일 때 (1)과 (2)의 합을 각각 계산하라.]
$0$이 아닐 수 있는 항은 $k = 2$, $3$뿐입니다. (1)은 $S(3, 2)s(2, 2) + S(3, 3)s(3, 2) = 3 \cdot 1 + 1 \cdot (-3) = 0$이고, (2)는 $s(3, 2)S(2, 2) + s(3, 3)S(3, 2) = (-3) \cdot 1 + 1 \cdot 3 = 0$입니다.
:::

:::check[모든 n 에서 a_n = 1 이면 b_n = Σ S(n, k)a_k 이다. 이 b 에서 (3)으로 a₃ 을 되찾아라.]
$b_0 = 1$, $b_1 = 1$, $b_2 = 1 + 1 = 2$, $b_3 = 1 + 3 + 1 = 5$입니다. $a_3 = s(3, 1)b_1 + s(3, 2)b_2 + s(3, 3)b_3 = 2 \cdot 1 - 3 \cdot 2 + 5 = 1$입니다.
:::
