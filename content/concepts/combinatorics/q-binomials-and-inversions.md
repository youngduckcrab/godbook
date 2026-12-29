---
title: q-이항계수와 역전
title_en: q-binomial coefficients and inversions
aliases: [단어의 역전, 격자 경로 아래의 칸, 부분집합의 원소의 합과 q-이항계수, inversions of words, area under a lattice path, generating function of inversions]
kind: theorem
field: combinatorics
msc: ["05A30", "05A05", "05A15"]
level: undergrad
summary: q-이항계수의 다른 두 얼굴을 증명한다. 두 글자로 된 단어를 역전의 수로 센 다항식, 곧 격자 경로를 그 아래 칸의 수로 센 것과, 원소가 k 개인 부분집합을 원소의 합으로 센 것이다. 순열을 역전의 수로 센 다항식이 곱으로 쓰인다는 것도 함께 보인다.
requires: [mathematical-induction, integer-partition, increasing-listing-of-finite-set, sum-of-integers-and-squares, words-with-prescribed-letter-counts, number-of-subsets-of-given-size, number-of-functions, inversion-code-of-permutation, sum-over-a-finite-set-in-an-abelian-group, q-shifted-factorial, q-binomial-coefficient, q-binomial-product-formula]
proof: full
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "4.4.1. Motivation, pp. 242–243; 4.4.3. Basic properties, Proposition 4.4.7 (a), (b), pp. 246–247, Example 4.4.8, p. 247; 5.3.1. Inversions and lengths, Definition 5.3.1, p. 282, Proposition 5.3.3 (c), p. 283, Example 5.3.4, Proposition 5.3.5, p. 284; 5.3.2. Lehmer codes, Proposition 5.3.5 의 증명, p. 291; A.4.4. V-permutations, Exercise A.4.4.3, p. 563"
    checked: original
    note: "(3)은 출처 Proposition 4.4.7 (b)이다. 출처는 양변에 q^{1+2+⋯+k} 를 곱하지 않고 지수에서 뺀 꼴로 적는다. (1)의 h_1 ≤ ⋯ ≤ h_a 에 걸친 합은 Proposition 4.4.7 (a)의 꼴이다. 출처 4.4.1 은 분할의 영 그림의 아래 경계를 격자 경로로 보아 분할을 센다. (4)는 Proposition 5.3.5 이고, 출처는 역전의 수를 순열의 길이라 부르며 레머 부호의 전단사로 증명한다. 이 항목이 쓰는 역전표는 자리마다 앞쪽의 더 큰 값을 센다. Exercise A.4.4.3 은 처음 p 개의 값이 감소하고 나머지 값이 증가하는 순열을 역전의 수로 세는 합이 q-이항계수에 q^{k(k−1)/2} 을 곱한 것의 합과 같음을 묻는다. 예시 '다섯 개에서 두 개를 고른 부분집합의 합'의 다항식은 Example 4.4.8 의 셈과 같은 것이다. 첫 확인 질문에서 역전이 가장 많은 순열이 하나뿐이라는 것은 Proposition 5.3.3 (c)이고, 둘째 확인 질문은 Example 5.3.4 와 같은 셈이다."
  - ref: kahle-stump-inversions-descents
    loc: "2 Probability distributions from Coxeter group statistics, Theorem 2.3 의 식 (2.2), p.4"
    checked: original
    note: "유한 콕세터 군에서 역전의 수의 생성함수가 차수마다 1 + z + ⋯ 꼴의 다항식을 곱한 것이라는 진술이다. 대칭군의 경우가 (4)이다. 출처는 다른 문헌을 가리키고 증명을 적지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
q-이항계수 $\genfrac{[}{]}{0pt}{}{n}{k}$와 $\operatorname{Part}(a, b)$는 [[q-binomial-coefficient|q-이항계수]]의 것이고, $\mathbb{Z}[q]$의 합은 [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]의 것이다. $a$, $b$는 $0$ 이상인 정수이다. $W(a, b)$는 글자 $1$이 $a$번, 글자 $2$가 $b$번 나오는 길이 $a + b$인 [[words-with-prescribed-letter-counts|단어]]의 집합이고, 그 원소는 $(0, 0)$에서 $(a, b)$로 가는 격자 경로이다(글자 $1$은 $x$ 방향, 글자 $2$는 $y$ 방향의 걸음).

**단어의 역전.** $w \in W(a, b)$라 하자. $1 \le i < j \le a + b$이고 $w(i) > w(j)$인 정수의 순서쌍 $(i, j)$를 $w$의 **역전**(inversion)이라 하고, 그 개수를 $\operatorname{inv}(w)$로 쓴다.

1. (격자 경로와 분할) $w \in W(a, b)$이고, $a \ge 1$이면 $w(p) = 1$인 자리 $p$를 크기순으로 $p_1 < \cdots < p_a$라 하자. $1 \le r \le a$에서 $h_r = p_r - r$로 둔다.
   - (i) $h_r$은 $i < p_r$이고 $w(i) = 2$인 $i$의 개수, 곧 경로의 $r$번째 $x$ 방향 걸음의 높이이다. $0 \le h_1 \le \cdots \le h_a \le b$이고 $\operatorname{inv}(w) = \sum_{r=1}^{a} h_r$이다. 곧 $\operatorname{inv}(w)$는 경로 아래에 있는 단위 칸의 개수이다.
   - (ii) $w$에 $1 \le i \le a$에서 $\lambda_i = h_{a+1-i}$인 분할 $\lambda \in \operatorname{Part}(a, b)$를 대응시키는 함수 $W(a, b) \to \operatorname{Part}(a, b)$는 전단사이고, $|\lambda| = \operatorname{inv}(w)$이다.
2. (단어의 역전의 수) $\displaystyle \sum_{w \in W(a, b)} q^{\operatorname{inv}(w)} = \genfrac{[}{]}{0pt}{}{a+b}{a}$이다.
3. (부분집합의 원소의 합) $0 \le k \le n$인 정수 $k$, $n$과 원소가 $k$개인 부분집합 $J \in \mathscr{P}_k(\{1, \dots, n\})$([[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합]])에 대하여 $s(J) = \sum_{x \in J} x$로 쓰면
   $$
   \sum_{J \in \mathscr{P}_k(\{1, \dots, n\})} q^{s(J)} = q^{k(k+1)/2} \genfrac{[}{]}{0pt}{}{n}{k}
   $$
   이다.
4. (순열의 역전의 수) $n$이 자연수이고 $\operatorname{inv}(\sigma)$가 $\sigma \in S_n$의 [[inversion-code-of-permutation|역전의 수]]이면
   $$
   \begin{aligned}
   &\sum_{\sigma \in S_n} q^{\operatorname{inv}(\sigma)} = g_1 g_2 \cdots g_n, \\
   &g_i = \sum_{j=0}^{i-1} q^j
   \end{aligned}
   $$
   이다. 따라서 $(1 - q)^n \sum_{\sigma \in S_n} q^{\operatorname{inv}(\sigma)} = (q; q)_n$이다. $(q; q)_n$은 [[q-shifted-factorial|q-포흐하머 기호]]의 것이다.
:::

:::english
The q-binomial coefficients $\genfrac{[}{]}{0pt}{}{n}{k}$ and $\operatorname{Part}(a, b)$ are as in the entry on q-binomial coefficients, and sums in $\mathbb{Z}[q]$ are sums over finite sets as in that entry. $a$ and $b$ are integers with $a, b \ge 0$. $W(a, b)$ is the set of words of length $a + b$ in which the letter $1$ occurs $a$ times and the letter $2$ occurs $b$ times; its elements are the lattice paths from $(0, 0)$ to $(a, b)$ (the letter $1$ is a step in the $x$ direction and the letter $2$ a step in the $y$ direction).

**Inversions of words.** Let $w \in W(a, b)$. An ordered pair $(i, j)$ of integers with $1 \le i < j \le a + b$ and $w(i) > w(j)$ is called an **inversion** of $w$, and the number of inversions is written $\operatorname{inv}(w)$.

1. (Lattice paths and partitions) Let $w \in W(a, b)$, and if $a \ge 1$ let $p_1 < \cdots < p_a$ be the positions $p$ with $w(p) = 1$ in increasing order. For $1 \le r \le a$ put $h_r = p_r - r$.
   - (i) $h_r$ is the number of $i$ with $i < p_r$ and $w(i) = 2$, that is, the height of the $r$th step of the path in the $x$ direction. We have $0 \le h_1 \le \cdots \le h_a \le b$ and $\operatorname{inv}(w) = \sum_{r=1}^{a} h_r$. In other words, $\operatorname{inv}(w)$ is the number of unit cells below the path.
   - (ii) The function $W(a, b) \to \operatorname{Part}(a, b)$ that sends $w$ to the partition $\lambda \in \operatorname{Part}(a, b)$ with $\lambda_i = h_{a+1-i}$ for $1 \le i \le a$ is a bijection, and $|\lambda| = \operatorname{inv}(w)$.
2. (Inversions of words) $\displaystyle \sum_{w \in W(a, b)} q^{\operatorname{inv}(w)} = \genfrac{[}{]}{0pt}{}{a+b}{a}$.
3. (Sums of elements of subsets) For integers $k$, $n$ with $0 \le k \le n$ and a subset $J \in \mathscr{P}_k(\{1, \dots, n\})$ with $k$ elements, write $s(J) = \sum_{x \in J} x$. Then
   $$
   \sum_{J \in \mathscr{P}_k(\{1, \dots, n\})} q^{s(J)} = q^{k(k+1)/2} \genfrac{[}{]}{0pt}{}{n}{k} .
   $$
4. (Inversions of permutations) If $n$ is a natural number and $\operatorname{inv}(\sigma)$ is the number of inversions of $\sigma \in S_n$, then
   $$
   \begin{aligned}
   &\sum_{\sigma \in S_n} q^{\operatorname{inv}(\sigma)} = g_1 g_2 \cdots g_n, \\
   &g_i = \sum_{j=0}^{i-1} q^j .
   \end{aligned}
   $$
   Hence $(1 - q)^n \sum_{\sigma \in S_n} q^{\operatorname{inv}(\sigma)} = (q; q)_n$, where $(q; q)_n$ is as in the entry on q-shifted factorials.
:::

## 직관

$(0, 0)$에서 $(a, b)$까지 오른쪽과 위로만 걷는 길을 그리면, 길과 $x$축과 오른쪽 벽 사이에 칸이 몇 개 갇힙니다. 오른쪽으로 가는 걸음 하나하나는 그 걸음의 높이만큼 칸을 밑에 둡니다. 그 높이는 그때까지 위로 간 걸음의 수이고, 단어로 말하면 그 글자 $1$보다 앞에 있는 글자 $2$의 개수입니다. 그래서 칸의 수가 역전의 수입니다.

걸음의 높이는 줄어들지 않으므로 거꾸로 읽으면 분할이 됩니다. 길을 고르는 것과 상자에 드는 영 그림을 고르는 것이 같은 일이고, 칸의 수까지 같습니다. $q$에 $1$을 넣으면 길의 개수, 곧 이항계수가 남습니다.

부분집합도 같은 그림에서 나옵니다. 글자 $1$이 놓인 자리의 집합을 $J$라 하면, $r$번째로 작은 자리는 적어도 $r$이고 넘는 만큼이 높이 $h_r$입니다. 가장 작은 합 $1 + 2 + \cdots + k$에서 얼마나 늘었는지가 바로 칸의 수입니다.

순열에서는 사정이 더 단순합니다. 자리 $i$에 올 수 있는 역전표의 값은 $0$부터 $i - 1$까지이고 다른 자리와 상관없이 고를 수 있습니다. 서로 상관없는 선택은 다항식의 곱이 됩니다.

## 증명

:::idea
글자 $1$의 자리 $p_r$과 높이 $h_r = p_r - r$은 서로를 정한다. 높이의 열을 거꾸로 놓으면 상자에 드는 분할이므로 (1)과 (2)를 얻는다. (3)은 같은 전단사로 $p_r$의 합을 계산한 것이고, (4)는 역전표의 전단사로 합을 곱으로 바꾼 것이다.
:::

:::hint
$p_r$보다 앞에 있는 자리는 $p_r - 1$개이고, 그 가운데 글자 $1$의 자리는 $r - 1$개이다.
:::

:::hint
(3)에서 $J$의 원소의 자리에 글자 $1$을, 나머지 자리에 글자 $2$를 놓은 단어를 생각한다.
:::

:::proof
**(1)의 증명.** $a = 0$이면 $W(0, b)$의 원소는 모든 글자가 $2$인 단어 하나이고 역전이 없으며, $\operatorname{Part}(0, b) = \{\emptyset\}$이므로 성립한다. $a \ge 1$이라 하자.

(i) [[increasing-listing-of-finite-set|유한집합을 크기순으로 늘어놓기]]의 (4)에 의해 $p_r$ 이하의 자리 가운데 글자가 $1$인 것은 $r$개이다. 따라서 $p_r$보다 앞의 $p_r - 1$개의 자리 가운데 글자가 $1$인 것은 $r - 1$개, $2$인 것은 $p_r - r = h_r$개이다. $r < a$이면 $p_r < p_{r+1}$이므로 $p_{r+1} \ge p_r + 1$이고 $h_r \le h_{r+1}$이다. $h_1 \ge 0$이고 글자 $2$는 모두 $b$개이므로 $h_a \le b$이다. 역전 $(i, j)$에서는 $w(i) = 2$이고 $w(j) = 1$이다. $j = p_r$인 역전은 $h_r$개이므로 $\operatorname{inv}(w) = \sum_{r=1}^{a} h_r$이다. $r$번째 $x$ 방향 걸음 아래의 단위 칸도 $h_r$개이다.

(ii) $\lambda_i = h_{a+1-i}$로 두면 $b \ge \lambda_1 \ge \cdots \ge \lambda_a \ge 0$이므로 [[integer-partition|수의 분할과 합성열]]의 (2)에 의해 이 수들을 처음 $a$개의 항으로 갖는 분할 $\lambda \in \operatorname{Part}(a, b)$가 하나 있고 $|\lambda| = \sum_r h_r = \operatorname{inv}(w)$이다. 거꾸로 $\lambda \in \operatorname{Part}(a, b)$가 주어지면 $p_r = \lambda_{a+1-r} + r$($1 \le r \le a$)로 둔다. $\lambda_{a+1-r} \le \lambda_{a-r}$($r < a$)이므로 $p_r < p_{r+1}$이고, $1 \le p_1$, $p_a \le a + b$이다. 자리 $p_1, \dots, p_a$에 $1$을, 나머지 $b$개의 자리에 $2$를 놓은 단어는 $W(a, b)$에 속하고, 그 글자 $1$의 자리의 크기순 나열은 $p_1, \dots, p_a$이다(크기순으로 늘어놓기의 (1)). $h_r = p_r - r = \lambda_{a+1-r}$이므로 두 대응은 서로 역이다.

**(2)의 증명.** (1)의 (ii)와 유한집합 위의 합의 (3)에 의해 왼쪽은 $\sum_{\lambda \in \operatorname{Part}(a, b)} q^{|\lambda|}$이고, $b = (a + b) - a$이므로 정의에 의해 $\genfrac{[}{]}{0pt}{}{a+b}{a}$이다.

**(3)의 증명.** $J \in \mathscr{P}_k(\{1, \dots, n\})$에 $j \in J$이면 $w(j) = 1$, $j \notin J$이면 $w(j) = 2$인 단어 $w$를 대응시키는 함수 $\mathscr{P}_k(\{1, \dots, n\}) \to W(k, n - k)$는 전단사이다. $J = \{j : w(j) = 1\}$로 되찾기 때문이다. $k = 0$이면 $s(\emptyset) = 0$, $\operatorname{inv}(w) = 0$이고, $k \ge 1$이면 (1)의 (i)에 의해
$$
\begin{aligned}
s(J) &= \sum_{r=1}^{k} p_r = \sum_{r=1}^{k} (h_r + r) \\
&= \operatorname{inv}(w) + \frac{k(k+1)}{2}
\end{aligned}
$$
이다([[sum-of-integers-and-squares|1부터 n까지의 합]]의 (1)). 유한집합 위의 합의 (3), (6)의 (i)과 (2)에 의해 등식이 성립한다.

**(4)의 증명.** [[inversion-code-of-permutation|순열의 역전표]]에서처럼 $A_i = \{0, \dots, i - 1\}$로 두고, $1 \le i \le m$에서 $c(i) \in A_i$인 길이 $m$인 열 $c$ 전체의 집합을 $C_m$이라 하자. $\sigma$에 역전표를 대응시키는 함수 $S_n \to C_n$은 그 항목의 (1)의 (ii)에 의해 전단사이고, (3)에 의해 $\operatorname{inv}(\sigma)$는 역전표의 항의 합 $|c| = \sum_{i=1}^{n} c(i)$이다. 따라서 모든 자연수 $m$에서
$$
\sum_{c \in C_m} q^{|c|} = g_1 g_2 \cdots g_m
$$
임을 보이면 된다. $m$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $m = 1$이면 $C_1$의 원소는 항이 $0$ 하나인 열뿐이므로 왼쪽은 $1 = g_1$이다. $m$에서 성립한다고 하자. $c \in C_{m+1}$에 처음 $m$개의 항과 마지막 항의 쌍을 대응시키는 함수는 $C_{m+1}$에서 $C_m \times A_{m+1}$로의 전단사이므로([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (2)를 제한한 것), 유한집합 위의 합의 (3), (10)에 의해
$$
\begin{aligned}
\sum_{c \in C_{m+1}} q^{|c|} &= \Bigl(\sum_{c \in C_m} q^{|c|}\Bigr) \Bigl(\sum_{x \in A_{m+1}} q^x\Bigr) \\
&= (g_1 \cdots g_m)\, g_{m+1}
\end{aligned}
$$
이다. 마지막 문장은 [[q-binomial-product-formula|q-이항계수의 곱셈 공식]]의 (4)를 $S = \mathbb{Z}[q]$, $Q = q$에 쓴 것이다.
:::

## 예시와 반례

:::example[길이가 4인 단어 여섯 개의 역전의 수]
$W(2, 2)$의 단어를 역전의 수와 함께 적습니다.
$$
\begin{array}{c|ccc}
w & 1122 & 1212 & 1221 \\ \hline
\operatorname{inv}(w) & 0 & 1 & 2
\end{array}
$$
$$
\begin{array}{c|ccc}
w & 2112 & 2121 & 2211 \\ \hline
\operatorname{inv}(w) & 2 & 3 & 4
\end{array}
$$
$q^{\operatorname{inv}(w)}$을 더하면 $1 + q + 2q^2 + q^3 + q^4 = \genfrac{[}{]}{0pt}{}{4}{2}$입니다. 단어 $2121$에서 글자 $1$의 자리는 $2$와 $4$이므로 $h_1 = 1$, $h_2 = 2$이고 대응하는 분할은 $(2, 1)$입니다.
:::

:::example[다섯 개에서 두 개를 고른 부분집합의 합]
$\{1, \dots, 5\}$에서 원소를 둘 고르면 합은 $3$부터 $9$까지입니다. 합이 $5$인 것은 $\{1, 4\}$, $\{2, 3\}$의 둘입니다. 합 $3, 4, \dots, 9$가 차례로 $1, 1, 2, 2, 2, 1, 1$번 나오므로 (3)의 왼쪽은
$$
\begin{aligned}
&q^3 + q^4 + 2q^5 + 2q^6 + 2q^7 + q^8 + q^9 \\
&\quad = q^3 \genfrac{[}{]}{0pt}{}{5}{2}
\end{aligned}
$$
입니다. $k(k + 1)/2 = 3$입니다.
:::

:::counterexample[역전 대신 이웃한 역전만 세기]
글자 $2$ 바로 뒤에 글자 $1$이 오는 자리만 세면 다른 다항식이 나옵니다. $W(2, 2)$에서 그 수는 위 표의 순서로 $0, 1, 1, 1, 2, 1$이어서 합은 $1 + 4q + q^2$입니다. 높이를 재려면 떨어져 있는 쌍까지 모두 세어야 합니다.
:::

## 확인 질문

:::check[역전의 수가 가장 큰 단어는 무엇이고 (4)의 어떤 사실과 맞는가?]
$W(a, b)$에서는 글자 $2$를 모두 앞에 놓은 단어이고 역전은 $ab$개입니다. 그런 단어는 하나이므로 $\genfrac{[}{]}{0pt}{}{a+b}{a}$의 최고차항이 $q^{ab}$인 것과 맞습니다. 순열에서도 $n, n - 1, \dots, 1$로 놓은 것 하나가 역전 $n(n - 1)/2$개로 가장 크고, $g_1 \cdots g_n$의 차수도 $0 + 1 + \cdots + (n - 1)$입니다.
:::

:::check[원소가 셋인 순열 여섯 개를 역전의 수로 세면?]
$g_1 g_2 g_3 = (1 + q)(1 + q + q^2) = 1 + 2q + 2q^2 + q^3$입니다. 역전이 없는 것 하나, 하나인 것 둘, 둘인 것 둘, 셋인 것 하나이고 모두 더하면 $6 = 3!$입니다.
:::
