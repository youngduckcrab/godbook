---
title: 킹먼 병합 과정의 분할 연쇄
title_en: The Partition Chain of Kingman's Coalescent
aliases: [킹먼 병합 과정, 병합 순서, 병합 경로, 분할의 병합 연쇄, Kingman's coalescent, n-coalescent, merging sequence]
kind: theorem
field: probability
msc: ["60C05", "05A18", "92D15"]
level: undergrad
summary: 원소가 n 개인 집합을 낱개로 나눈 분할에서 시작해 조각 둘을 고르게 골라 합치는 일을 조각이 하나가 될 때까지 되풀이한다. 합치는 순서의 수를 세고, 조각이 k 개일 때의 분할이 정해진 분할과 같을 확률을 조각의 크기의 계승으로 적는다.
requires: [set, subset, set-operations, function, finite-set, number-of-elements-is-unique, partition, real-number-arithmetic, power-of-a-real-number, mathematical-induction, sum-over-a-finite-set, disjoint-union-count, double-counting, factorial-from-zero, binomial-coefficient, number-of-subsets-of-given-size, finite-product-of-reals, uniform-distribution, properties-of-probability, conditional-probability]
proof: full
sources:
  - ref: berestycki-coalescent
    loc: "2.1.1절 Definition (pp.32–33), 2.1.3절의 Corollary 2.3, 식 (27) (pp.40–41)"
    checked: original
    note: "pp.32–33 은 조각 둘마다 비율 1 로 합쳐지는 연속시간 과정으로 n-병합 과정을 정한다. 이 항목은 합쳐지는 순간마다의 분할만 보고, 병합 경로 전체의 집합 위의 균등 확률공간으로 정한다. (2)의 (i)이 조각 둘이 고르게 골라진다는 말이다. p.40 의 식 (27)이 (3)의 식이다. 출처는 뿌리를 정한 조각들로 이루어진 분할의 수를 세어 증명하고, p.41 에서 귀납법으로도 증명할 수 있으며 Kingman 이 그 방법을 택했다고 말한다. 이 항목은 조각의 수에 대한 귀납법을 쓴다."
  - ref: coop-population-genetics
    loc: "Simulating a coalescent genealogy 의 절차 (Chapters/genetic_drift.tex:783–800)"
    checked: original
    note: "계통 i 개 가운데 둘을 고르게 골라 합치고 i 를 하나 줄이는 일을 하나가 남을 때까지 되풀이하는 절차를 적는다. 합치는 시각은 따로 뽑는다. 이 항목은 그 절차에서 시각을 뺀 것이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 유한한 표본공간에서 식을 전수 확인하고 설명의 거짓 문장 둘을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
분할은 [[partition|분할]]의 것이고, 분할의 원소를 그 분할의 **조각**(block)이라 한다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이고, 균등 확률공간은 [[uniform-distribution|균등 분포]]의 것이며, 조건부 확률 $P(E \mid F)$는 [[conditional-probability|조건부 확률]]의 것이다. 계승 $m!$($0! = 1$)은 [[factorial-from-zero|0부터의 계승]]의 것이고, 실수의 열의 곱은 [[finite-product-of-reals|실수의 유한 곱]]의 것이다. 아래에서 $n$은 자연수이고 $V = \{1, \dots, n\}$이다.

**병합.** $1 \le k \le n$인 정수 $k$에 대하여 조각이 꼭 $k$개인 $V$의 분할 전체의 집합을 $\mathcal{K}_k$로 쓴다. $\sigma$가 $V$의 분할이고 $B$, $C$가 $\sigma$의 서로 다른 조각일 때
$$
(\sigma - \{B, C\}) \cup \{B \cup C\}
$$
를 $\sigma$에서 $B$와 $C$를 **병합**한 분할이라 한다. $\sigma$의 서로 다른 두 조각을 병합해 얻는 분할을 통틀어 $\sigma$의 병합이라 한다.

**병합 경로.** $1 \le k \le n$인 정수 $k$마다 $\kappa_k \in \mathcal{K}_k$가 정해져 있고, $1 \le k \le n - 1$인 모든 $k$에서 $\kappa_k$가 $\kappa_{k+1}$의 병합일 때 $\kappa = (\kappa_n, \kappa_{n-1}, \dots, \kappa_1)$을 $V$의 **병합 경로**라 한다. $\kappa_n$은 조각이 모두 원소 하나인 분할이고 $\kappa_1 = \{V\}$이다. 병합 경로 전체의 집합을 $\mathcal{P}$로 쓴다. 아래 (1)에 의해 $\mathcal{P}$ 위의 균등 확률공간이 있고, 이것을 크기가 $n$인 표본의 **킹먼 병합 과정**(Kingman's coalescent)의 분할 연쇄라 한다. 그 확률을 $P$로 쓰고, $\kappa \in \mathcal{P}$에서의 값이 $\kappa_k$인 함수를 $X_k$로 쓴다. 첨자 $k$는 남은 조각의 수이므로 병합이 진행되면 줄어든다.

다음이 성립한다.

1. (경로의 수) $\mathcal{P}$는 유한집합이고
   $$
   |\mathcal{P}| = \frac{n!\,(n-1)!}{2^{n-1}}
   $$
   이다.
2. (한 단계) $1 \le k \le n - 1$이고 $\sigma \in \mathcal{K}_{k+1}$이라 하자. $\sigma$의 병합은 정확히 $\frac{k(k+1)}{2}$개이다. $\pi$를 그 가운데 하나라 하자.
   - (i) $\sigma_{k+1} = \sigma$이고 $k + 1 \le j \le n$에서 $\sigma_j \in \mathcal{K}_j$이며, 그런 모든 $j$에서 $X_j = \sigma_j$인 사건 $F$가 공집합이 아니면
     $$
     P(X_k = \pi \mid F) = \frac{2}{k(k+1)}
     $$
     이다.
   - (ii) $X_{k+1} = \sigma$이고 $X_k = \pi$일 확률은 $\dfrac{2}{k(k+1)}\, P(X_{k+1} = \sigma)$이다.
3. (분포) $1 \le k \le n$이고 $\pi \in \mathcal{K}_k$라 하자. $\pi$의 조각을 어떤 순서로든 겹치지 않게 늘어놓은 것을 $B_1, \dots, B_k$라 하면
   $$
   \begin{aligned}
   &P(X_k = \pi) \\
   &\ = \frac{(n-k)!\, k!\, (k-1)!}{n!\, (n-1)!} \\
   &\qquad \cdot |B_1|! \cdots |B_k|!
   \end{aligned}
   $$
   이다.
:::

:::english
Partitions are those of the entry on partitions, and the elements of a partition are called its **blocks**. The number of elements $|A|$ is that of the entry on the uniqueness of the number of elements, uniform probability spaces are those of the entry on uniform distributions, and the conditional probability $P(E \mid F)$ is that of the entry on conditional probability. The factorial $m!$ ($0! = 1$) is that of the entry on factorials from zero, and the product of a list of real numbers is that of the entry on finite products of real numbers. Below, $n$ is a natural number and $V = \{1, \dots, n\}$.

**Merging.** For an integer $k$ with $1 \le k \le n$, write $\mathcal{K}_k$ for the set of all partitions of $V$ with exactly $k$ blocks. If $\sigma$ is a partition of $V$ and $B$, $C$ are different blocks of $\sigma$, then
$$
(\sigma - \{B, C\}) \cup \{B \cup C\}
$$
is called the partition obtained from $\sigma$ by **merging** $B$ and $C$. The partitions obtained by merging two different blocks of $\sigma$ are called the mergers of $\sigma$.

**Merging paths.** Suppose that for every integer $k$ with $1 \le k \le n$ some $\kappa_k \in \mathcal{K}_k$ is given, and that $\kappa_k$ is a merger of $\kappa_{k+1}$ for every $k$ with $1 \le k \le n - 1$. Then $\kappa = (\kappa_n, \kappa_{n-1}, \dots, \kappa_1)$ is called a **merging path** of $V$. Here $\kappa_n$ is the partition all of whose blocks have one element, and $\kappa_1 = \{V\}$. Write $\mathcal{P}$ for the set of all merging paths. By (1) below there is a uniform probability space on $\mathcal{P}$, and it is called the partition chain of **Kingman's coalescent** for a sample of size $n$. Write $P$ for its probability, and $X_k$ for the function whose value at $\kappa \in \mathcal{P}$ is $\kappa_k$. The index $k$ is the number of remaining blocks, so it decreases as the merging proceeds.

The following hold.

1. (Number of paths) $\mathcal{P}$ is a finite set and
   $$
   |\mathcal{P}| = \frac{n!\,(n-1)!}{2^{n-1}}.
   $$
2. (One step) Let $1 \le k \le n - 1$ and $\sigma \in \mathcal{K}_{k+1}$. There are exactly $\frac{k(k+1)}{2}$ mergers of $\sigma$. Let $\pi$ be one of them.
   - (i) Let $\sigma_{k+1} = \sigma$ and $\sigma_j \in \mathcal{K}_j$ for $k + 1 \le j \le n$, and suppose that the event $F$ that $X_j = \sigma_j$ for all such $j$ is not empty. Then
     $$
     P(X_k = \pi \mid F) = \frac{2}{k(k+1)}.
     $$
   - (ii) The probability that $X_{k+1} = \sigma$ and $X_k = \pi$ is $\dfrac{2}{k(k+1)}\, P(X_{k+1} = \sigma)$.
3. (Distribution) Let $1 \le k \le n$ and $\pi \in \mathcal{K}_k$. If $B_1, \dots, B_k$ is a listing of the blocks of $\pi$ without repetition, in any order, then
   $$
   \begin{aligned}
   &P(X_k = \pi) \\
   &\ = \frac{(n-k)!\, k!\, (k-1)!}{n!\, (n-1)!} \\
   &\qquad \cdot |B_1|! \cdots |B_k|!.
   \end{aligned}
   $$
:::

## 직관

표본 $n$개의 조상을 거슬러 올라간다고 합시다. 처음에는 모두 따로이고, 두 개체의 조상이 같아지면 그 둘을 한 조각으로 묶습니다. 그러면 시간이 갈수록 조각이 합쳐져 마침내 하나가 됩니다. 이 항목은 언제 합쳐지는지는 잊고 **어떤 순서로** 합쳐지는지만 봅니다. 한 번에 꼭 두 조각이 합쳐지고, 어느 두 조각이든 똑같이 골라진다고 정합니다. 조각의 크기는 고르는 데에 아무 영향이 없습니다.

조각이 $k + 1$개이면 둘을 고르는 방법이 언제나 $\frac{k(k+1)}{2}$가지입니다. 지금의 분할이 무엇이든 같은 수입니다. 그래서 단계마다 고르게 고르는 것과 전체 경로를 고르게 고르는 것이 같은 일이 되고, 확률을 구하는 일이 경로를 세는 일로 바뀝니다.

(3)에서 눈에 띄는 것은 조각의 크기의 계승입니다. 어떤 분할에 이르는 경로가 많을수록 그 분할이 자주 나옵니다. 원소가 많은 조각은 그 안에서 합쳐 온 순서가 여러 가지이므로 큰 조각과 작은 조각으로 치우친 분할이 비슷한 크기로 나뉜 분할보다 하나하나의 확률이 큽니다. 이것은 정해진 분할 하나의 확률이고, 크기의 꼴 전체의 확률은 그 꼴의 분할이 몇 개인지까지 세어야 나옵니다.

## 증명

:::idea
앞으로 남은 경로의 수는 지금 조각이 몇 개인지만으로 정해진다. 그래서 (1)과 (2)는 세는 것으로 끝난다. (3)은 $k$를 $n$에서 하나씩 줄이며 귀납법으로 보인다. $\pi$의 바로 앞 분할은 $\pi$의 조각 하나를 둘로 쪼갠 것이고, 쪼개는 방법에 따라 더할 때 이항계수와 계승이 지워진다.
:::

:::hint
병합한 분할만 보고 원래의 분할에서 어느 두 조각을 골랐는지 알 수 있나요?
:::

:::hint
원소가 $b$개인 조각을 크기가 $a$와 $b - a$인 두 조각으로 쪼갤 때 $C(b, a)\, a!\, (b-a)!$은 얼마인가요?
:::

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]을 "유한 합 항목"이라 한다.

**(가) 병합의 수.** $1 \le k \le n - 1$, $\sigma \in \mathcal{K}_{k+1}$이고 $B$, $C$가 $\sigma$의 서로 다른 조각이라 하자. $B$와 $C$는 공집합이 아니고 서로소이므로 $B \cup C$는 $B$나 $C$와 다르다. 또 $B \cup C$는 $B$와 만나므로 $\sigma$의 조각일 수 없다. 따라서 $\sigma$에서 $B$와 $C$를 병합한 것을 $\pi$라 하면 $\pi$는 $V$의 분할이고, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)과 (2)에 의해 조각이 $(k + 1) - 2 + 1 = k$개이다. 그리고 $\sigma - \pi = \{B, C\}$이므로 $\pi$는 어느 두 조각을 병합했는지를 정한다. 그러므로 $\sigma$의 병합의 수는 원소가 $k + 1$개인 집합 $\sigma$의 원소가 둘인 부분집합의 수이고, [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 $C(k + 1, 2)$이다. [[binomial-coefficient|이항계수]]의 (4)와 (2)에 의해 $2\,C(k+1, 2) = (k + 1)\,C(k, 1) = (k+1)k$이므로 이것은 $\frac{k(k+1)}{2}$이다.

**(나) 남은 경로의 수.** $1 \le k \le n$이고 $\sigma \in \mathcal{K}_k$일 때, $\kappa_k = \sigma$이고 $1 \le j \le k - 1$에서 $\kappa_j$가 $\kappa_{j+1}$의 병합인 열 $(\kappa_k, \dots, \kappa_1)$의 개수는 $\sigma$에 상관없이
$$
c_k = \frac{k!\,(k-1)!}{2^{k-1}}
$$
이다. $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $k = 1$이면 열은 $(\sigma)$ 하나이고 $c_1 = 1$이다. $k \le n - 1$에서 성립한다고 하고 $\sigma \in \mathcal{K}_{k+1}$이라 하자. 그런 열은 $\sigma$의 병합 $\pi$와 $\pi$에서 시작하는 열로 정해진다. (가)와 귀납 가정, [[double-counting|두 가지로 세기]]의 (4)에 의해 그 개수는 $\frac{k(k+1)}{2}\, c_k$이고, [[factorial-from-zero|0부터의 계승]]의 (1)에 의해 이것은 $c_{k+1}$이다.

**(1)의 증명.** 조각이 $n$개인 $V$의 분할은 조각이 모두 원소 하나인 것뿐이다. 조각의 원소의 개수는 $1$ 이상이고 그 합이 $n$이기 때문이다. 따라서 $|\mathcal{P}| = c_n$이다.

**(2)의 증명.** 병합의 수는 (가)이다. (i) $F$의 경로는 $\kappa_n, \dots, \kappa_{k+1}$이 정해져 있고 나머지는 $\sigma$에서 시작하는 열이면 무엇이든 되므로 (나)에 의해 $|F| = c_{k+1}$이다. 그 가운데 $\kappa_k = \pi$인 것은 $c_k$개이다. 조건부 확률의 (5)에 의해 구하는 값은 $c_k/c_{k+1} = \frac{2}{k(k+1)}$이다.

(ii) $X_{k+1} = \sigma$인 사건은 $\sigma_{k+1} = \sigma$인 (i)의 꼴의 공집합이 아닌 사건 $F$들의 서로소인 합집합이다. (i)에 의해 그런 $F$마다 $X_k = \pi$인 경로의 확률은 $\frac{2}{k(k+1)} P(F)$이고, [[properties-of-probability|확률의 기본 성질]]의 (3)으로 더하면 된다($F$가 하나도 없으면 양변이 $0$이다).

**(3)의 증명.** $k$를 $n$에서 하나씩 줄이는 귀납법을 쓴다. $k = n$이면 $\pi$는 조각이 모두 원소 하나인 분할이고 $P(X_n = \pi) = 1$이다. $0! = 1! = 1$이므로 오른쪽도 $\frac{n!\,(n-1)!}{n!\,(n-1)!} = 1$이다.

$1 \le k \le n - 1$이고 $k + 1$에서는 모든 분할과 조각의 모든 나열에 대해 성립한다고 하자. $\pi \in \mathcal{K}_k$의 조각을 늘어놓아 $B_1, \dots, B_k$라 하고 $b_j = |B_j|$로 둔다. 경로에서 $X_k = \pi$이면 $X_{k+1}$은 $\pi$를 병합으로 갖는 분할이므로, (2)의 (ii)와 확률의 기본 성질의 (3)에 의해
$$
\begin{aligned}
&P(X_k = \pi) \\
&\quad = \frac{2}{k(k+1)} \sum_{\sigma} P(X_{k+1} = \sigma)
\end{aligned}
$$
이다. 여기서 $\sigma$는 $\pi$를 병합으로 갖는 $\mathcal{K}_{k+1}$의 원소 전체를 움직인다.

그런 $\sigma$를 늘어놓는다. $\pi$가 $\sigma$에서 $B$와 $C$를 병합한 것이면 (가)에서 본 대로 $B \cup C$는 $\sigma$에 들지 않는 $\pi$의 하나뿐인 조각이므로 어느 한 $B_j$이고, $\sigma = (\pi - \{B_j\}) \cup \{B, C\}$이다. 거꾸로 $B_j$를 공집합이 아니고 서로소인 두 집합 $B$, $C$의 합집합으로 쓸 때마다 $(\pi - \{B_j\}) \cup \{B, C\}$는 $\pi$를 병합으로 갖는 $\mathcal{K}_{k+1}$의 원소이다. 번호 $j$와 집합 $\{B, C\}$는 $\sigma$로 정해진다. $B_j$는 $\pi$의 조각 가운데 $\sigma$에 들지 않는 것이고 $\{B, C\} = \sigma - \pi$이기 때문이다.

이 $\sigma$의 조각을 $B_1, \dots, B_k$의 $j$번째를 $B$로 바꾸고 끝에 $C$를 덧붙인 순서로 늘어놓자. $|B_1|!, \dots, |B_k|!$에서 $j$번째 항을 지운 열의 곱을 $q_j$라 하면, 실수의 유한 곱의 (1)과 (6)에 의해 $\sigma$의 조각의 계승의 곱은 $q_j\, |B|!\, |C|!$이고 $|B_1|! \cdots |B_k|! = q_j\, b_j!$이다.

$j$를 정하고 $|B|!\,|C|!$을 모든 $\{B, C\}$에 대해 더한 값을 $u_j$라 하자. $\{B, C\}$마다 $B_j$의 공집합도 전체도 아닌 부분집합이 둘($B$와 $C$) 대응하고, 그런 부분집합은 꼭 한 번씩 나온다. 크기가 $a$인 부분집합은 $C(b_j, a)$개이므로 유한 합 항목의 (6)과 이항계수의 (6)에 의해
$$
\begin{aligned}
2u_j &= \sum_{a=1}^{b_j - 1} C(b_j, a)\, a!\,(b_j - a)! \\
&= (b_j - 1)\, b_j!
\end{aligned}
$$
이다($b_j = 1$이면 쪼갤 수 없고 양변이 $0$이다).

따라서 $\sigma$마다의 조각의 계승의 곱을 모두 더하면 $\sum_{j=1}^{k} q_j u_j$이고, 이것은 $|B_1|! \cdots |B_k|!$에 $\frac{1}{2} \sum_{j=1}^{k} (b_j - 1)$을 곱한 것이다. $V$의 원소는 꼭 한 조각에 들므로 유한 합 항목의 (6)과 (4)에 의해 $\sum_{j=1}^{k} (b_j - 1) = n - k$이다. 귀납 가정을 넣으면 $P(X_k = \pi)$는 $|B_1|! \cdots |B_k|!$에
$$
\begin{aligned}
&\frac{2}{k(k+1)} \cdot \frac{n-k}{2} \\
&\quad \cdot \frac{(n-k-1)!\,(k+1)!\,k!}{n!\,(n-1)!}
\end{aligned}
$$
을 곱한 것이다. $(n-k)\,(n-k-1)! = (n-k)!$, $(k+1)! = (k+1)\,k!$, $k! = k\,(k-1)!$이므로 이 수는 $\frac{(n-k)!\,k!\,(k-1)!}{n!\,(n-1)!}$이다.
:::

## 예시와 반례

:::example[원소 넷이 두 조각이 되었을 때]
$n = 4$이면 병합 경로는 $\frac{4!\,3!}{2^3} = 18$개입니다. $k = 2$일 때 (3)의 계수는 $\frac{2!\,2!\,1!}{4!\,3!} = \frac{1}{36}$입니다. 분할 $\{\{1\}, \{2, 3, 4\}\}$의 확률은 $\frac{1!\,3!}{36} = \frac{1}{6}$이고, $\{\{1, 2\}, \{3, 4\}\}$의 확률은 $\frac{2!\,2!}{36} = \frac{1}{9}$입니다. 앞의 꼴은 넷, 뒤의 꼴은 셋이므로 모두 더하면 $\frac{4}{6} + \frac{3}{9} = 1$입니다. 경로로 세면 앞의 것에 이르는 경로는 셋, 뒤의 것에 이르는 경로는 둘이고, $\frac{3}{18}$과 $\frac{2}{18}$로 같은 값입니다.
:::

:::example[원소 다섯이 두 조각이 되었을 때의 크기]
$n = 5$, $k = 2$이면 계수는 $\frac{3!\,2!\,1!}{5!\,4!} = \frac{1}{240}$입니다. 크기가 $1$과 $4$인 분할은 다섯 개이고 하나의 확률은 $\frac{24}{240} = \frac{1}{10}$이므로 합은 $\frac{1}{2}$입니다. 크기가 $2$와 $3$인 분할은 열 개이고 하나의 확률은 $\frac{12}{240} = \frac{1}{20}$이므로 합은 역시 $\frac{1}{2}$입니다. 하나하나는 치우친 쪽이 두 배이고 개수는 절반이어서 합이 같습니다.
:::

:::counterexample[조각이 둘인 분할이 고르게 나오지 않는 예]
$n = 4$에서 조각이 둘인 분할은 일곱 개이지만 저마다의 확률이 $\frac{1}{7}$이지는 않습니다. 위에서 본 대로 $\frac{1}{6}$이거나 $\frac{1}{9}$입니다. 고르게 골라지는 것은 합칠 두 조각과 경로 전체이고, 도중의 분할이 아닙니다.
:::

:::counterexample[분할이 점점 거칠어져도 병합 경로가 아닌 예]
$n = 4$에서 낱개로 나눈 분할 다음에 바로 $\{\{1, 2\}, \{3, 4\}\}$가 오고 그다음에 $\{V\}$가 오는 열은 병합 경로가 아닙니다. 첫걸음에 병합이 두 번 일어나 조각이 셋인 분할을 건너뛰었습니다. 이 분할에 이르려면 $\{1, 2\}$와 $\{3, 4\}$ 가운데 하나를 먼저 만들어야 하고, 그 순서가 다르면 다른 경로입니다.
:::

## 확인 질문

:::check[원소가 여섯이면 병합 경로는 몇 개인가?]
(1)에 의해 $\frac{6!\,5!}{2^5} = \frac{720 \cdot 120}{32} = 2700$개입니다. 단계마다 고르는 방법의 수 $15$, $10$, $6$, $3$, $1$을 곱해도 $2700$입니다.
:::

:::check[원소 넷이 두 조각이 되었을 때 1과 2가 같은 조각에 있을 확률은?]
$1$과 $2$가 같은 조각에 있는 분할은 $\{\{1, 2\}, \{3, 4\}\}$, $\{\{1, 2, 3\}, \{4\}\}$, $\{\{1, 2, 4\}, \{3\}\}$입니다. (3)으로 구한 확률을 더하면 $\frac{1}{9} + \frac{1}{6} + \frac{1}{6} = \frac{4}{9}$입니다.
:::

:::check[원소가 하나뿐이면 (1)과 (3)은 무엇을 말하는가?]
$n = 1$이면 분할은 $\{\{1\}\}$ 하나이고 합칠 것이 없습니다. 병합 경로는 $\frac{1!\,0!}{2^0} = 1$개이고, (3)은 $k = 1$뿐이며 $\frac{0!\,1!\,0!}{1!\,0!} \cdot 1! = 1$입니다.
:::
