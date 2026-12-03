---
title: 생일 문제
title_en: The Birthday Problem
aliases: [생일 역설, birthday paradox, birthday problem]
kind: proposition
field: probability
msc: ["60C05"]
level: undergrad
summary: 원소가 N 개인 집합에서 값을 갖는 길이 k 인 열 전체 위의 균등 확률공간에서, 열의 값이 모두 다를 확률은 순열의 수를 N 의 k 제곱으로 나눈 것이고 k 가 늘면 줄어든다. 정한 두 자리의 값이 같을 확률은 1/N 이고, N = 365 이면 두 값이 같을 확률이 1/2 을 넘는 가장 작은 k 는 23 이다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, inverse-function, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, subset-of-finite-set, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, finite-product-of-reals, finite-sum-of-reals, sum-over-a-finite-set, sum-of-nonnegative-terms-over-a-set, discrete-probability-space, properties-of-probability, uniform-distribution, number-of-functions, number-of-injections, number-of-subsets-of-given-size, combinations-and-permutations]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 3.1절 Permutations, 소절 Birthday Problem, Example 3.3 (p.77–78), Table 3.1 (p.78), Table 3.2 (p.79), 연습문제 4 (p.88), 7 (p.89), 16–19 (p.90); 3.3절 Card Shuffling, 소절 Connection with the Birthday Problem (p.125–126)
    checked: original
    note: "출처 Example 3.3(p.77–78)은 365 개의 생일의 길이 r 인 열 전체를 표본공간으로 하고, 'assuming that each sequence is equally likely' 라는 가정 아래 생일이 모두 다를 확률을 p_r = (365)_r/365^r 로 얻는다. 출처는 (n)_r 을 곱 n(n − 1)⋯(n − r + 1) 로 정의하는데, 이것은 이 사이트의 순열의 수 P(n, r) 과 같은 곱이다. 이 항목의 (2)의 (i)은 같은 식을 일반 N 으로 적은 것이고, 출처 3.1절 연습문제 19(p.90)의 (a)도 한 해가 n 일인 경우의 같은 식 (n)_d/n^d 를 적는다. 출처 3.3절 소절 Connection with the Birthday Problem(p.125–126)은 생일이 2^s 가지인 경우에 Example 3.3 의 식을 쓴다. 출처는 365^r 을 자리마다 365 가지를 곱해 얻고, 이 항목의 (1)은 같은 수를 실수의 거듭제곱으로 귀납으로 센다. (4)의 두 부등식은 출처 Table 3.1(p.78)의 r = 22, 23 의 값 .5243047, .4927028 과 같은 수에 관한 것이다. 출처는 프로그램 Birthday 의 출력인 그 표로 22 에서 23 으로 갈 때 1/2 을 지난다고 말하고, 이 항목은 (4)를 끝에서 짝지은 곱의 어림으로 증명한다. 출처 Example 3.3 은 183 명쯤이 필요하리라는 짐작을 들고 23 이면 된다고 말하는데, 이 항목의 직관 절도 같은 짐작을 든다. 출처 3.1절 연습문제 4(p.88)와 17(p.90)은 같은 꼴의 물음(대통령의 생일, 같은 달)을 묻고, 연습문제 7(p.89)은 N = 5, k = 5 인 경우(다섯 사람이 다섯 층에서 모두 다른 층에 내릴 확률)를 묻는다. 연습문제 18(p.90)은 생일이 겹치는 일이 둘 이상일 확률(세 사람의 생일이 같거나 두 쌍의 생일이 같은 경우 등)을 계산하는 방법과 프로그램을 묻는다. 그 가운데 두 쌍의 생일이 같은 경우는 반례 '스물세 명에서 생일이 같은 쌍의 개수로 센 어림'이 쌍마다의 확률을 더하면 겹쳐 세어진다고 말하는 경우와 대상이 겹친다. 확인 질문 '$k = N + 1$이면 $P_k(E_k)$는?'의 비둘기집 논법은 출처 3.1절 연습문제 16(p.90)(이니셜이 네 글자 이하이면 애틀랜타에 이니셜이 같은 두 사람이 있음을 보이라는 문제)과 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(생일 문제 p₂₂, p₂₃ 재계산, Grinstead–Snell p.106 의 'first n terms' 원문 대조). 독립 검토 없음."
added: 2026-12-03
---

:::statement
이산 확률공간과 확률은 [[discrete-probability-space|이산 확률공간]]의 것이고, 균등 확률공간은 [[uniform-distribution|균등 분포]]의 것이다. 함수 전체의 집합 $B^A$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이고, 순열의 수 $P(N, k)$는 [[number-of-injections|단사의 개수와 순열의 수]]의 것이다. 순열의 수는 두 정수를 받고 확률은 사건 하나를 받으므로 두 기호는 구별된다. 이항계수 $C(k, 2)$와 $\mathscr{P}_2(\cdot)$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]가 쓰는 것이다. 거듭제곱 $r^k$, $N^k$는 [[power-of-a-real-number|실수의 거듭제곱]]이고, 정수는 [[real-number-arithmetic]]의 (K7)에 의해 실수로 본다.

(2)–(4)에서 $N$은 자연수이고 $B$는 원소를 $N$개 갖는 집합이다. $0$ 이상인 정수 $k$마다 $\Omega_k = B^{\{1, \dots, k\}}$로 둔다. (1)에 의해 $\Omega_k$는 원소를 $N^k$개 갖고 $N^k \ge 1$이므로, $\Omega_k$ 위의 균등 확률공간이 있다. 그 확률을 $P_k$로 쓰고
$$
\begin{aligned}
E_k &= \{g \in \Omega_k : g\text{는 단사가 아니다}\}, \\
p_k &= P_k(\Omega_k - E_k)
\end{aligned}
$$
로 둔다. 곧 $E_k$는 $g(i) = g(j)$인 서로 다른 $i, j \in \{1, \dots, k\}$가 있는 열 전체이다. 기호 $\Omega_k$, $P_k$, $E_k$, $p_k$는 이 항목 안에서 쓰는 이름이다.

다음이 성립한다.

1. (함수의 개수의 실수 꼴) $k$, $r$가 $0$ 이상인 정수이고 $A$가 원소를 $k$개 갖는 집합, $D$가 원소를 $r$개 갖는 집합이면, $D^A$는 원소를 $r^k$개 갖는 유한집합이다.
2. (값이 모두 다를 확률)
   - (i) $p_k = P(N, k)\, (N^k)^{-1}$이고 $P_k(E_k) = 1 - p_k$이다.
   - (ii) $p_0 = p_1 = 1$이고, $0$ 이상인 모든 정수 $k$에서 $p_{k+1} = p_k \cdot (N - k)/N$이다.
   - (iii) $k \le N$이면 $p_k > 0$이고, $k > N$이면 $p_k = 0$, 곧 $P_k(E_k) = 1$이다.
   - (iv) $0$ 이상인 모든 정수 $k$에서 $p_{k+1} \le p_k$이고, $1 \le k \le N$이면 $p_{k+1} < p_k$이다. 따라서 $P_k(E_k) \le P_{k+1}(E_{k+1})$이다.
3. (정한 두 자리의 값이 같을 확률) $k \ge 2$이고 $i$, $j$가 $\{1, \dots, k\}$의 서로 다른 원소이면
   $$
   P_k(\{g \in \Omega_k : g(i) = g(j)\}) = \frac{1}{N}
   $$
   이다. 또 $0$ 이상인 모든 정수 $k$에서 $P_k(E_k) \le C(k, 2)/N$이다.
4. (일 년이 $365$일일 때) $N = 365$이면 $p_{22} > 0.518$이고 $p_{23} < 0.496$이다. 특히 $p_{22} > 1/2 > p_{23}$이다. 따라서 $P_k(E_k) > 1/2$인 가장 작은 $k$는 $23$이다.
:::

:::english
Discrete probability spaces and probabilities are as in the entry on discrete probability spaces, and uniform probability spaces as in the entry on the uniform distribution. The set $B^A$ of all functions is as in the entry on the number of functions, and the number of permutations $P(N, k)$ is as in the entry on the number of injections. The number of permutations takes two integers while a probability takes one event, so the two symbols are distinguished. The binomial coefficient $C(k, 2)$ and $\mathscr{P}_2(\cdot)$ are as used in the entry on the number of subsets of a given size. The powers $r^k$, $N^k$ are powers of real numbers, and integers are regarded as real numbers by (K7).

In (2)–(4), $N$ is a natural number and $B$ is a set with $N$ elements. For each integer $k \ge 0$ put $\Omega_k = B^{\{1, \dots, k\}}$. By (1), $\Omega_k$ has $N^k$ elements and $N^k \ge 1$, so there is the uniform probability space on $\Omega_k$. Write $P_k$ for its probability and put
$$
\begin{aligned}
E_k &= \{g \in \Omega_k : g\text{ is not injective}\}, \\
p_k &= P_k(\Omega_k - E_k).
\end{aligned}
$$
That is, $E_k$ is the set of all sequences for which there are distinct $i, j \in \{1, \dots, k\}$ with $g(i) = g(j)$. The symbols $\Omega_k$, $P_k$, $E_k$, $p_k$ are names used only in this entry.

The following hold.

1. (The number of functions as a real power) If $k$, $r$ are integers with $k, r \ge 0$, $A$ is a set with $k$ elements, and $D$ is a set with $r$ elements, then $D^A$ is a finite set with $r^k$ elements.
2. (The probability that all values are distinct)
   - (i) $p_k = P(N, k)\, (N^k)^{-1}$ and $P_k(E_k) = 1 - p_k$.
   - (ii) $p_0 = p_1 = 1$, and $p_{k+1} = p_k \cdot (N - k)/N$ for every integer $k \ge 0$.
   - (iii) If $k \le N$, then $p_k > 0$; if $k > N$, then $p_k = 0$, that is, $P_k(E_k) = 1$.
   - (iv) $p_{k+1} \le p_k$ for every integer $k \ge 0$, and $p_{k+1} < p_k$ if $1 \le k \le N$. Hence $P_k(E_k) \le P_{k+1}(E_{k+1})$.
3. (The probability that two given positions have the same value) If $k \ge 2$ and $i$, $j$ are distinct elements of $\{1, \dots, k\}$, then
   $$
   P_k(\{g \in \Omega_k : g(i) = g(j)\}) = \frac{1}{N}.
   $$
   Moreover, $P_k(E_k) \le C(k, 2)/N$ for every integer $k \ge 0$.
4. (A year of $365$ days) If $N = 365$, then $p_{22} > 0.518$ and $p_{23} < 0.496$. In particular $p_{22} > 1/2 > p_{23}$. Hence the smallest $k$ with $P_k(E_k) > 1/2$ is $23$.
:::

## 직관

$k$명의 생일을 차례로 적은 것을 원소가 $N$개인 집합 $B$(일 년의 날들)에서 값을 갖는 길이 $k$인 열로 보고, 모든 열이 같은 가능성을 갖는다고 합니다. 생일이 모두 다른 열은 첫째 자리에 $N$가지, 둘째 자리에 남은 $N - 1$가지, …를 고르는 단사이므로 $P(N, k)$개이고, 그래서 모두 다를 확률은 $P(N, k)/N^k$입니다((2)의 (i)). 사람이 한 명 늘 때마다 이 확률에 $(N - k)/N$이 곱해지므로 확률은 늘지 않고, 둘째 사람부터 $(N + 1)$번째 사람이 더해질 때까지는 줄어들며((2)의 (ii), (iv)), 사람이 날보다 많으면 비둘기집 원리처럼 반드시 겹칩니다((2)의 (iii)).

$N = 365$일 때 $23$명이면 벌써 겹칠 확률이 $1/2$을 넘는다는 것이 이 문제가 유명한 까닭입니다((4)). 날의 절반쯤인 $183$명은 있어야 할 것 같지만, 겹치는지는 사람 하나가 아니라 사람의 쌍마다 따지는 일이고, $23$명이면 쌍이 $C(23, 2) = 253$개나 됩니다. 정한 한 쌍의 생일이 같을 확률은 $1/365$뿐이지만((3)), 쌍이 많으니 그 가운데 하나라도 겹칠 가능성이 커집니다. 그렇다고 겹칠 확률이 쌍마다의 확률을 모두 더한 $253/365$인 것은 아닙니다. (3)의 둘째 문장은 그 합이 위로의 어림일 뿐임을 말하고, 쌍들이 같은 사람을 나누어 가지므로 실제 값은 꽤 작습니다(아래 반례).

(1)은 함수의 개수 $|D^A| = |D|^{|A|}$를 실수의 거듭제곱으로 다시 센 것입니다. 확률은 실수의 계산이므로, 열의 개수를 실수의 거듭제곱으로 적어 두면 $N^{k+1} = N^k N$ 같은 실수의 지수법칙을 바로 쓸 수 있습니다.

## 증명

:::idea
(1)은 정의역에서 원소 하나를 빼는 귀납이다. (2)는 단사의 개수를 열의 개수로 나눈 것이고 순열의 수의 점화식에서 나온다. (4)는 확률을 곱 $\frac{365 - 1}{365} \cdots \frac{365 - k + 1}{365}$로 쓰고, 양 끝의 인수를 짝지어 각 쌍을 어림한다.
:::

:::hint
$(365 - i)(344 + i) = 365 \cdot 344 + i\,(21 - i)$이다.
:::

:::hint
정수 $1 \le i \le 11$에서 $132 - i\,(23 - i) = (11 - i)(12 - i) \ge 0$이다.
:::

:::proof
[[power-of-a-real-number|실수의 거듭제곱]]의 번호를 "거듭제곱의 (1)"처럼, [[number-of-injections|단사의 개수와 순열의 수]]의 번호를 "순열의 (7)"처럼, [[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "유한 합의 (7)"처럼, [[finite-product-of-reals|실수의 유한 곱]]의 번호를 "곱의 (1)"처럼 쓴다.

**1의 증명.** $k$에 대한 귀납법으로, "원소를 $k$개 갖는 모든 집합 $A$와 원소를 $r$개 갖는 모든 집합 $D$에서 $D^A$는 원소를 $r^k$개 갖는다"를 보인다. $D^A$가 유한집합인 것은 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]](아래에서 "함수의 개수 항목")의 (3)이다.

$k = 0$이면 [[finite-set]]의 (F2)에 의해 $A = \emptyset$이고, 함수의 개수 항목의 (1)에 의해 $D^\emptyset = \{\emptyset\}$은 원소를 $1 = r^0$개 갖는다.

$k$에서 성립한다 하고 $A$가 원소를 $k + 1$개 갖는다 하자. $A \ne \emptyset$이므로 $x \in A$를 하나 잡으면, [[adding-or-removing-an-element]]의 (b)에 의해 $A' = A - \{x\}$는 원소를 $k$개 갖고, $A = A' \cup \{x\}$, $x \notin A'$이다. 함수의 개수 항목의 (2)에 의해 $D^A$에서 $D^{A'} \times D$로의 전단사가 있다. 귀납 가정에 의해 $D^{A'}$은 원소를 $r^k$개 갖고, 유한 합의 (7)에 의해 $D^{A'} \times D$는 원소를 $r^k \cdot r$개 가지며, 거듭제곱의 (1)에 의해 $r^k \cdot r = r^{k+1}$이다. [[number-of-elements-is-unique]]의 (2)에 의해 $D^A$도 원소를 $r^{k+1}$개 갖는다.

**2의 증명.** (i) $\Omega_k - E_k$는 $\{1, \dots, k\}$에서 $B$로의 단사 전체의 집합이므로 순열의 (7)에 의해 원소를 $P(N, k)$개 갖는다. [[uniform-distribution|균등 분포]]의 (2)에 의해 $p_k = P(N, k)/N^k$이고, [[properties-of-probability|확률의 성질]]의 (2)에 의해 $P_k(E_k) = 1 - p_k$이다.

(ii) 순열의 (1)과 거듭제곱의 (1)에 의해 $p_0 = 1/1 = 1$, $p_1 = N/N = 1$이다. 또 $P(N, k + 1) = P(N, k)\,(N - k)$이고 $N^{k+1} = N^k \cdot N$이므로
$$
\begin{aligned}
p_{k+1} &= \frac{P(N, k)\,(N - k)}{N^k \cdot N} \\
&= p_k \cdot \frac{N - k}{N}
\end{aligned}
$$
이다.

(iii) 순열의 (3)에 의해 $k \le N$이면 $P(N, k) \ge 1$이고, $N^k > 0$(거듭제곱의 (6)의 (i))이므로 $p_k > 0$이다. $k > N$이면 $P(N, k) = 0$이므로 $p_k = 0$이다.

(iv) $k > N$이면 $k + 1 > N$이므로 (iii)에 의해 $p_{k+1} = p_k = 0$이다. $k \le N$이면 $0 \le (N - k)/N \le 1$이고 $p_k > 0$이므로 (ii)에 의해 $p_{k+1} \le p_k$이며, $1 \le k$이면 $(N - k)/N < 1$이어서 $p_{k+1} < p_k$이다. 마지막 문장은 (i)이다.

**3의 증명.** $D = \{g \in \Omega_k : g(i) = g(j)\}$, $I' = \{1, \dots, k\} - \{j\}$라 하자. [[adding-or-removing-an-element]]의 (b)에 의해 $I'$은 원소를 $k - 1$개 갖고 $i \in I'$이다. $g \in D$에 제한 $g|_{I'}$을 대응시키는 함수 $R : D \to B^{I'}$를 생각한다. $h \in B^{I'}$이면 $h \cup \{(j, h(i))\}$는 $\{1, \dots, k\}$에서 $B$로의 함수이고 $j$와 $i$에서 값이 같으므로 $D$의 원소이며, $h$에 이것을 대응시키는 함수가 $R$의 역함수이다(두 합성이 모두 항등함수이다). 따라서 $R$은 전단사이고([[inverse-function|역관계와 역함수]]), (1)과 [[number-of-elements-is-unique]]의 (2)에 의해 $D$는 원소를 $N^{k-1}$개 갖는다. 거듭제곱의 (1)에 의해 $N^k = N^{k-1} \cdot N$이므로 균등 분포의 (2)에 의해 $P_k(D) = N^{k-1}/N^k = 1/N$이다.

둘째 문장. $T \in \mathscr{P}_2(\{1, \dots, k\})$마다 $D_T = \{g \in \Omega_k : \text{모든 } x, y \in T\text{에서 } g(x) = g(y)\}$로 둔다. $T$는 원소를 $2$개 가지므로 서로 다른 $i, j$로 $T = \{i, j\}$이고, $D_T$는 위의 $D$이므로 $P_k(D_T) = 1/N$이다. $g \in E_k$이면 $g(i) = g(j)$인 서로 다른 $i$, $j$가 있고, $T = \{i, j\}$에서 $g \in D_T$이다. 함수 $c_S$를 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 것이라 하면, 모든 $g \in \Omega_k$에서
$$
c_{E_k}(g) \le \sum_{T \in \mathscr{P}_2(\{1, \dots, k\})} c_{D_T}(g)
$$
이다(왼쪽이 $1$이면 오른쪽의 항 하나가 $1$이고 나머지는 $0$ 이상이다. 유한 합의 (5)의 (iii)). 사건 $F$에서 $P_k(F) = \sum_{g \in F} (N^k)^{-1} = \sum_{g \in \Omega_k} c_F(g)\, (N^k)^{-1}$이다([[discrete-probability-space|이산 확률공간]]의 (3)과 유한 합의 (5)의 (iii)). 따라서 유한 합의 (4)의 (i), (ii)와 (7)에 의해
$$
\begin{aligned}
P_k(E_k) &\le \sum_{g \in \Omega_k} \sum_{T} c_{D_T}(g)\, (N^k)^{-1} \\
&= \sum_{T} \sum_{g \in \Omega_k} c_{D_T}(g)\, (N^k)^{-1} \\
&= \sum_{T} P_k(D_T)
\end{aligned}
$$
이고, 유한 합의 (4)의 (iv)와 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 마지막 합은 $C(k, 2)/N$이다. $k \le 1$이면 $\mathscr{P}_2(\{1, \dots, k\}) = \emptyset$이어서 $C(k, 2) = 0$이고, 이때 $E_k = \emptyset$이므로 부등식은 $0 \le 0$이다.

**4의 증명.** $N = 365$이고, 자연수 $i$마다 $a_i = (365 - i)/365$로 둔다.

(가) $k \ge 1$이면 $p_k$는 길이 $k - 1$인 열 $a_1, \dots, a_{k-1}$의 곱이다. $k = 1$이면 $p_1 = 1$은 빈 곱이다. $k$에서 성립하면 (2)의 (ii)와 곱의 (1)에 의해 $p_{k+1} = p_k\, a_k = (a_1 \cdots a_{k-1})\, a_k = a_1 \cdots a_k$이다.

(나) (양 끝 짝짓기) $r \ge 0$이 정수이고 $b_1, \dots, b_{2r}$가 실수의 열이면, $i$번째 항이 $e_i = b_i\, b_{2r+1-i}$인 길이 $r$인 열에 대하여 $b_1 \cdots b_{2r} = e_1 \cdots e_r$이다. $r$에 대한 귀납법으로 보인다. $r = 0$이면 양쪽이 빈 곱 $1$이다. $r$에서 성립한다 하고 $b_1, \dots, b_{2r+2}$가 주어졌다 하자. $c_i = b_{i+1}$($1 \le i \le 2r$)로 두면 귀납 가정에 의해 $c_1 \cdots c_{2r} = f_1 \cdots f_r$, $f_i = b_{i+1}\, b_{2r+2-i}$이다. 곱의 (1)과 (6)($k = 1$)에 의해
$$
\begin{aligned}
b_1 \cdots b_{2r+2} &= (b_1 \cdots b_{2r+1})\, b_{2r+2} \\
&= (c_1 \cdots c_{2r})\, b_1\, b_{2r+2}
\end{aligned}
$$
이다. 한편 길이 $r + 1$인 열 $e_i = b_i\, b_{2r+3-i}$는 $e_1 = b_1 b_{2r+2}$이고 $1 \le i \le r$에서 $e_{i+1} = f_i$이므로, 곱의 (6)($k = 1$)에 의해 $e_1 \cdots e_{r+1} = (f_1 \cdots f_r)\, e_1$이다. 두 식의 오른쪽은 같다.

(다) (곱의 비교) 길이 $r$인 열에서 모든 $i$에서 $0 \le u_i \le v_i$이면 $0 \le u_1 \cdots u_r \le v_1 \cdots v_r$이다. $r$에 대한 귀납법과 곱의 (1), 그리고 $0 \le x \le y$, $0 \le s \le t$이면 $xs \le yt$라는 것([[order-properties-of-reals|실수의 순서의 성질]])으로 보인다.

**아래 어림.** $s = 344/365$로 두자. (가)에 의해 $p_{22} = a_1 \cdots a_{21}$이고, 곱의 (1)에 의해 $p_{22} = (a_1 \cdots a_{20})\, a_{21}$이다. (나)($r = 10$)에 의해 $a_1 \cdots a_{20}$은 $e_i = a_i\, a_{21-i}$($1 \le i \le 10$)의 곱이고,
$$
\begin{aligned}
e_i &= \frac{(365 - i)(344 + i)}{365^2} \\
&= \frac{365 \cdot 344 + i\,(21 - i)}{365^2} \ge s
\end{aligned}
$$
이다($1 \le i \le 10$에서 $i\,(21 - i) > 0$). $a_{21} = s$이므로 (다)와 곱의 (4), 거듭제곱의 (1)에 의해 $p_{22} \ge s^{10} \cdot s = s^{11}$이다. $0.9424 \cdot 365 = 343.976 < 344$이므로 $0.9424 < s$이고, 거듭제곱의 (2), (6)의 (ii)에 의해
$$
\begin{aligned}
s^2 &> 0.9424^2 = 0.88811776 > 0.888, \\
s^4 &> 0.888^2 = 0.788544 > 0.788, \\
s^8 &> 0.788^2 = 0.620944 > 0.62
\end{aligned}
$$
이다. 따라서 $p_{22} \ge s^{11} = s^8\, s^2\, s > 0.62 \cdot 0.888 \cdot 0.9424 = 0.518847744 > 0.518$이다.

**위 어림.** $t = 124962/133225$로 두자($365^2 = 133225$). (가)와 (나)($r = 11$)에 의해 $p_{23} = a_1 \cdots a_{22}$는 $e_i = a_i\, a_{23-i}$($1 \le i \le 11$)의 곱이고,
$$
\begin{aligned}
e_i &= \frac{(365 - i)(342 + i)}{365^2} \\
&= \frac{124830 + i\,(23 - i)}{133225}
\end{aligned}
$$
이다. 정수 $1 \le i \le 11$에서 $132 - i\,(23 - i) = (11 - i)(12 - i) \ge 0$이므로 $0 \le e_i \le t$이고, (다)와 곱의 (4)에 의해 $p_{23} \le t^{11}$이다. $0.938 \cdot 133225 = 124965.05 > 124962$이므로 $0 < t < 0.938$이고
$$
\begin{aligned}
t^2 &< 0.938^2 = 0.879844 < 0.88, \\
t^4 &< 0.88^2 = 0.7744, \\
t^8 &< 0.7744^2 = 0.59969536 < 0.6
\end{aligned}
$$
이다. 따라서 $p_{23} \le t^{11} = t^8\, t^2\, t < 0.6 \cdot 0.88 \cdot 0.938 = 0.495264 < 0.496$이다.

마지막 문장. (2)의 (iv)에 의해 $k \le 22$이면 $p_k \ge p_{22} > 1/2$이므로 $P_k(E_k) = 1 - p_k < 1/2$이고, $P_{23}(E_{23}) = 1 - p_{23} > 1/2$이다.
:::

## 예시와 반례

:::example[주사위를 여러 번 던질 때 같은 눈이 나올 확률]
$N = 6$이고 $B = \{1, \dots, 6\}$이면 $\Omega_k$는 주사위를 $k$번 던진 결과입니다. (2)의 (ii)로 차례로 곱하면
$$
\begin{gathered}
p_0 = p_1 = 1,\quad p_2 = \tfrac{5}{6}, \\
p_3 = \tfrac{5}{9},\quad p_4 = \tfrac{5}{18},\quad p_5 = \tfrac{5}{54}, \\
p_6 = \tfrac{5}{324},\quad p_7 = 0
\end{gathered}
$$
입니다. 예컨대 $p_3 = \frac{5}{6} \cdot \frac{4}{6} = \frac{5}{9}$이고 $p_4 = \frac{5}{9} \cdot \frac{3}{6} = \frac{5}{18}$입니다. 같은 눈이 나올 확률은 세 번이면 $4/9$로 $1/2$보다 작고, 네 번이면 $13/18$로 $1/2$보다 큽니다. 여섯 번 던져 여섯 눈이 모두 나올 확률 $5/324$는 약 $0.015$입니다.
:::

:::counterexample[스물세 명에서 생일이 같은 쌍의 개수로 센 어림]
$N = 365$, $k = 23$이면 [[combinations-and-permutations|조합과 순열]]의 (2)에 의해 $2 \cdot C(23, 2) = P(23, 2) = 23 \cdot 22$이므로 $C(23, 2) = 253$이고, (3)의 어림은 $P_{23}(E_{23}) \le 253/365$, 약 $0.693$입니다. 실제 값 $1 - p_{23}$은 (4)에 의해 $1/2$보다 크고, (2)의 (ii)와 (4)의 $p_{22} > 0.518$에서 $p_{23} = p_{22} \cdot \frac{343}{365} > 0.518 \cdot 0.9397 > 0.4867$이므로 $0.5133$보다 작습니다. 쌍마다의 확률 $1/365$를 쌍의 개수만큼 더한 값은 실제 값보다 $0.17$ 넘게 큽니다. 쌍들이 같은 사람을 나누어 가져 사건들이 겹치기 때문입니다. $k = 28$이면 $C(28, 2) = 378 > 365$여서 이 어림은 $1$보다 커지고 아무것도 말해 주지 않습니다.
:::

## 확인 질문

:::check[$N = 4$, $k = 3$이면 $p_3$은?]
(2)의 (ii)에 의해 $p_3 = 1 \cdot \frac{3}{4} \cdot \frac{2}{4} = \frac{3}{8}$입니다. (2)의 (i)로 세어도 $P(4, 3)/4^3 = 24/64 = 3/8$입니다.
:::

:::check[$k = N + 1$이면 $P_k(E_k)$는?]
$k > N$이므로 (2)의 (iii)에 의해 $1$입니다. 원소가 $N$개인 집합으로 가는 함수는 $N + 1$개의 자리에서 단사일 수 없으므로([[number-of-injections|단사의 개수와 순열의 수]]의 (7)) 모든 결과에서 어떤 두 자리의 값이 같습니다.
:::
