---
title: 초기하분포
title_en: Hypergeometric Distribution
aliases: [초기하분포, 비복원 추출, hypergeometric distribution, sampling without replacement]
kind: definition
field: probability
msc: ["60E05"]
level: undergrad
summary: 원소가 N 개이고 그 가운데 K 개가 표시된 집합에서 원소 n 개를 한꺼번에 고를 때 표시된 원소의 개수의 분포인 초기하분포 h_{N,K,n}(x) = C(K, x) C(N − K, n − x) / C(N, n) 을 정의한다. 방데르몽드 항등식으로 이것이 확률 질량 함수임을 보이고, 원소가 n 개인 부분집합 위의 균등 확률공간에서 표시된 원소의 개수가 이 분포를 따른다는 것과 n = 1 이면 베르누이 분포라는 것을 증명한다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, cartesian-product, power-set, finite-set, number-of-elements-is-unique, subset-of-finite-set, operations-on-countable-sets, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, binomial-coefficient, binomial-coefficient-identities, number-of-subsets-of-given-size, discrete-probability-space, uniform-distribution, random-variable-and-its-distribution, binomial-distribution]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 5.1절 Important Distributions, 소절 Hypergeometric Distribution (p.193); 5.1절 연습문제 35 (p.202), 38, 39, 44 (p.203)
    checked: original
    note: "출처 5.1절 소절 Hypergeometric Distribution(p.193)은 N 개의 공 가운데 k 개가 빨간 공일 때 n 개를 비복원으로 골라 빨간 공의 개수 X 의 분포를 초기하분포라 하고, 'There does not seem to be a standard notation for this distribution' 이라며 h(N, k, n, x) 로 쓴다. 출처는 크기 n 인 표본이 C(N, n) 개이고 빨간 공이 x 개인 표본의 수가 C(k, x) C(N − k, n − x) 라는 셈으로 식을 얻는다. 이 항목은 빨간 공의 개수를 K 로, 기호를 h_{N,K,n}(x) 로 쓰고, '비복원으로 고른다'를 원소가 n 개인 부분집합 전체 위의 균등 확률공간으로 두어 (2)에서 그 셈을 전단사로 증명한다. 값의 합이 1 이라는 (1)은 출처 5.1절 연습문제 35(p.202)의 (b)가 'Euler's formula' 라 부르며 증명하라고 하는 항등식이고, 같은 연습문제의 (a)는 불량품의 개수가 초기하분포를 따른다는 것을 보이라고 한다. 출처 p.193 과 연습문제 39(p.203)는 N 과 k 가 k/N 을 일정하게 두고 커지면 초기하분포가 이항분포 b(n, k/N, x) 로 간다고 적고, 연습문제 44(p.203)는 k/N 이 0 과 1 사이의 실수 p 로 다가갈 때 모수가 n, p 인 이항분포로 간다는 것을 보이라고 한다. 이 항목은 그 극한을 진술하지 않고, (3)에서 n = 1 인 경우가 베르누이 분포와 같다는 것만 진술한다. 예시 '열 개 가운데 네 개가 표시된 집합에서 셋을 고르기'가 같은 비율의 이항분포와 값을 견주는 것은 출처 5.1절 연습문제 38(p.203)이 복원 추출과 비복원 추출의 확률을 견주라고 하는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(합성곱의 결합 법칙 증명 통독, 포아송 극한의 λ ≤ n 경계). 독립 검토 없음."
added: 2026-12-03
---

:::statement
이산 확률공간, 균등 확률공간은 [[discrete-probability-space|이산 확률공간]], [[uniform-distribution|균등 분포]]의 것이고, 분포를 따른다는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이며, 베르누이 분포 $b_{1,p}$는 [[binomial-distribution|베르누이 분포와 이항분포]]의 것이다. 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이고 실수로 본다. 원소가 $k$개인 부분집합 전체의 집합 $\mathscr{P}_k(A)$와 정수 구간 $\{r, \dots, s\}$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 것이고, 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이며 실수로도 본다.

**초기하분포.** $N$, $K$, $n$을 $0 \le K \le N$이고 $0 \le n \le N$인 정수라 하자. 이항계수의 (2)에 의해 $C(N, n)$은 자연수이다. $x \in \{0, \dots, n\}$에서의 값이
$$
\begin{aligned}
&h_{N,K,n}(x) \\
&\quad = \frac{C(K, x)\,C(N - K, n - x)}{C(N, n)}
\end{aligned}
$$
인 함수 $h_{N,K,n} : \{0, \dots, n\} \to \mathbb{R}$를 생각한다. 아래 (1)에 의해 $(\{0, \dots, n\}, h_{N,K,n})$은 이산 확률공간이고, 이것을 모수가 $N$, $K$, $n$인 **초기하분포**(hypergeometric distribution)라 한다. 이산 확률공간 위의 함수 $X : \Omega \to S$($\{0, \dots, n\} \subseteq S$)가 $(\{0, \dots, n\}, h_{N,K,n})$을 따를 때 "$X$는 초기하분포 $h_{N,K,n}$을 따른다"고 한다.

다음이 성립한다. 아래에서 $N$, $K$, $n$은 위와 같다.

1. (확률 질량 함수) $h_{N,K,n}$의 값은 $0$ 이상이고, $x \in \{0, \dots, n\}$에서 $h_{N,K,n}(x) = 0$인 것은 정확히 $x > K$이거나 $n - x > N - K$일 때이다. $\{0, \dots, n\}$ 위의 유한 합 $\sum_{x \in \{0, \dots, n\}} h_{N,K,n}(x)$는 $1$이고, $(\{0, \dots, n\}, h_{N,K,n})$은 이산 확률공간이다.
2. (부분집합을 고르는 모형) $A$가 원소를 $N$개 갖는 집합이고 $R \subseteq A$가 원소를 $K$개 갖는다고 하자. $\mathscr{P}_n(A)$는 원소를 $C(N, n)$개 갖는 공집합이 아닌 유한집합이다. $\mathscr{P}_n(A)$ 위의 균등 확률공간에서 $S \in \mathscr{P}_n(A)$에서의 값이 $|S \cap R|$인 확률변수를 $X$라 하면, $X$는 초기하분포 $h_{N,K,n}$을 따른다. 또 $x \in \{0, \dots, n\}$이면 $S$에 $(S \cap R, S - R)$를 대응시키는 함수
   $$
   \begin{aligned}
   &\{X = x\} \\
   &\quad \to \mathscr{P}_x(R) \times \mathscr{P}_{n-x}(A - R)
   \end{aligned}
   $$
   는 전단사이다.
3. (하나를 고를 때) $N \ge 1$이고 $n = 1$이면 $h_{N,K,1}(1) = K/N$, $h_{N,K,1}(0) = (N - K)/N$이고, $h_{N,K,1} = b_{1,K/N}$이다. 곧 모수가 $N$, $K$, $1$인 초기하분포는 성공 확률이 $K/N$인 베르누이 분포와 같다.
:::

:::english
Discrete probability spaces and uniform probability spaces are as in the entries on discrete probability spaces and the uniform distribution, having a given distribution is as in the entry on random variables and their distributions, and the Bernoulli distribution $b_{1,p}$ is as in the entry on Bernoulli and binomial distributions. The binomial coefficient $C(n, k)$ is as in the entry on binomial coefficients and is regarded as a real number. The set $\mathscr{P}_k(A)$ of all subsets with $k$ elements and the integer interval $\{r, \dots, s\}$ are as in the entry on the number of subsets of a given size, and the number of elements $|A|$ is as in the entry on uniqueness of the number of elements and is also regarded as a real number.

**Hypergeometric distribution.** Let $N$, $K$, $n$ be integers with $0 \le K \le N$ and $0 \le n \le N$. By (2) of the entry on binomial coefficients, $C(N, n)$ is a natural number. Consider the function $h_{N,K,n} : \{0, \dots, n\} \to \mathbb{R}$ whose value at $x \in \{0, \dots, n\}$ is
$$
\begin{aligned}
&h_{N,K,n}(x) \\
&\quad = \frac{C(K, x)\,C(N - K, n - x)}{C(N, n)}.
\end{aligned}
$$
By (1) below, $(\{0, \dots, n\}, h_{N,K,n})$ is a discrete probability space; it is called the **hypergeometric distribution** with parameters $N$, $K$, $n$. When a function $X : \Omega \to S$ ($\{0, \dots, n\} \subseteq S$) on a discrete probability space has distribution $(\{0, \dots, n\}, h_{N,K,n})$, we say "$X$ has the hypergeometric distribution $h_{N,K,n}$".

The following hold. Below, $N$, $K$, $n$ are as above.

1. (Probability mass function) The values of $h_{N,K,n}$ are nonnegative, and for $x \in \{0, \dots, n\}$, $h_{N,K,n}(x) = 0$ exactly when $x > K$ or $n - x > N - K$. The finite sum $\sum_{x \in \{0, \dots, n\}} h_{N,K,n}(x)$ over $\{0, \dots, n\}$ equals $1$, and $(\{0, \dots, n\}, h_{N,K,n})$ is a discrete probability space.
2. (Model of choosing a subset) Let $A$ be a set with $N$ elements and $R \subseteq A$ a subset with $K$ elements. Then $\mathscr{P}_n(A)$ is a nonempty finite set with $C(N, n)$ elements. On the uniform probability space on $\mathscr{P}_n(A)$, let $X$ be the random variable whose value at $S \in \mathscr{P}_n(A)$ is $|S \cap R|$. Then $X$ has the hypergeometric distribution $h_{N,K,n}$. Moreover, for $x \in \{0, \dots, n\}$, the function sending $S$ to $(S \cap R, S - R)$,
   $$
   \begin{aligned}
   &\{X = x\} \\
   &\quad \to \mathscr{P}_x(R) \times \mathscr{P}_{n-x}(A - R),
   \end{aligned}
   $$
   is a bijection.
3. (Choosing one element) If $N \ge 1$ and $n = 1$, then $h_{N,K,1}(1) = K/N$, $h_{N,K,1}(0) = (N - K)/N$, and $h_{N,K,1} = b_{1,K/N}$. That is, the hypergeometric distribution with parameters $N$, $K$, $1$ is the Bernoulli distribution with success probability $K/N$.
:::

## 직관

빨간 공 $K$개와 파란 공 $N - K$개가 든 상자에서 공 $n$개를 한꺼번에 꺼내면, 꺼낸 공들의 집합은 원소가 $n$개인 부분집합 하나이고 어느 것이나 똑같이 그럴듯하다고 봅니다. 빨간 공이 $x$개인 부분집합은 빨간 공 $x$개를 고르는 방법과 파란 공 $n - x$개를 고르는 방법을 짝지은 것이므로 $C(K, x)\,C(N - K, n - x)$개이고, 전체 $C(N, n)$개로 나눈 것이 초기하분포입니다.

한 개씩 꺼내 다시 넣는다면 매번 빨간 공일 확률이 $K/N$인 서로 독립인 시행이 되어 이항분포 $b_{n,K/N}$을 얻습니다. 다시 넣지 않으면 앞에서 꺼낸 공이 뒤의 확률을 바꾸므로 두 분포가 다를 수 있고(아래 예시), 하나만 꺼낼 때는 같습니다((3)).

## 증명

:::idea
(1)은 분자의 합이 방데르몽드 항등식으로 $C(N, n)$이라는 것이다. (2)는 고른 집합을 빨간 부분과 파란 부분으로 나누는 전단사로 $\{X = x\}$의 원소를 센다.
:::

:::proof
[[binomial-coefficient|이항계수]]의 번호를 "이항계수의 (2)"처럼, [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 번호를 "부분집합의 개수의 (1)"처럼, [[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "유한 합의 (4)"처럼 쓴다. 실수의 계산과 순서는 [[real-number-arithmetic]], [[order-properties-of-reals]]의 것이다.

**1의 증명.** $x \in \{0, \dots, n\}$이면 $x \ge 0$이고 $n - x \ge 0$이다. 이항계수의 (2)에 의해 $C(K, x)$는 $x > K$이면 $0$이고 $x \le K$이면 자연수이며, $C(N - K, n - x)$는 $n - x > N - K$이면 $0$이고 그렇지 않으면 자연수이다. 두 수의 곱은 $0$ 이상이고, $0$인 것은 정확히 둘 가운데 하나가 $0$일 때이다. $C(N, n) > 0$이므로 $h_{N,K,n}(x)$에 대해서도 같다.

[[binomial-coefficient-identities|이항계수의 항등식]]의 (3)(방데르몽드 항등식)의 $m$, $n$, $k$ 자리에 $K$, $N - K$, $n$을 넣으면 $(\mathbb{Z}, +)$에서
$$
\begin{aligned}
&\sum_{x=0}^{n} C(K, x)\,C(N - K, n - x) \\
&\quad = C(N, n)
\end{aligned}
$$
이다. 부분집합의 개수의 (4)에 의해 왼쪽은 $\{0, \dots, n\}$ 위의 유한 합 $\sum_{x \in \{0, \dots, n\}} C(K, x)\,C(N - K, n - x)$와 같은 수이다. 유한 합의 (4)의 (i)로 상수 $C(N, n)^{-1}$을 곱하면 $\sum_{x \in \{0, \dots, n\}} h_{N,K,n}(x) = 1$이다. $\{0, \dots, n\}$은 유한집합이므로 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (6)에 의해 가산이고, 값이 $0$ 이상이므로 [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 $(\{0, \dots, n\}, h_{N,K,n})$은 이산 확률공간이다.

**2의 증명.** 부분집합의 개수의 (1)과 이항계수의 (2)에 의해 $\mathscr{P}_n(A)$는 원소를 $C(N, n) \ge 1$개 갖는 유한집합이므로 그 위의 균등 확률공간이 있다. $S \in \mathscr{P}_n(A)$이면 $S \cap R \subseteq R$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $S \cap R$은 유한집합이고 $X(S) = |S \cap R|$이 정해진다. $R$와 $A - R$는 서로소이고 합집합이 $A$이므로 유한집합의 부분집합의 (1)과 유한 합의 (5)의 (i)에 의해 $|A - R| = N - K$이다.

$x \in \{0, \dots, n\}$이라 하고 위의 함수를 $\Phi$라 하자. $S \in \{X = x\}$이면 $|S \cap R| = x$이고, $S$는 서로소인 두 집합 $S \cap R$와 $S - R$의 합집합이므로 유한 합의 (5)의 (i)에 의해 $|S - R| = n - x$이며 $S - R \subseteq A - R$이다. 따라서 $\Phi(S) \in \mathscr{P}_x(R) \times \mathscr{P}_{n-x}(A - R)$이다. 거꾸로 $(U, V)$가 그 곱집합의 원소이면 $U \subseteq R$, $V \subseteq A - R$이어서 $U \cap V = \emptyset$이고, 유한 합의 (5)의 (i)에 의해 $|U \cup V| = x + (n - x) = n$이다. 또 $(U \cup V) \cap R = U$이고 $(U \cup V) - R = V$이므로 $U \cup V \in \{X = x\}$이고 $\Phi(U \cup V) = (U, V)$이다. $S \in \{X = x\}$이면 $(S \cap R) \cup (S - R) = S$이다. 따라서 $(U, V)$에 $U \cup V$를 대응시키는 함수가 $\Phi$의 역함수이고 $\Phi$는 전단사이다([[injective-surjective-bijective|단사, 전사, 전단사]]).

부분집합의 개수의 (1)과 유한 합의 (7)에 의해 곱집합 $\mathscr{P}_x(R) \times \mathscr{P}_{n-x}(A - R)$는 원소를 $C(K, x)\,C(N - K, n - x)$개 갖는 유한집합이다. $\{X = x\}$는 유한집합 $\mathscr{P}_n(A)$의 부분집합이므로 유한집합이고, [[number-of-elements-is-unique]]의 (2)에 의해 $|\{X = x\}| = C(K, x)\,C(N - K, n - x)$이다. [[uniform-distribution|균등 분포]]의 (2)에 의해
$$
\begin{aligned}
P(X = x) &= \frac{|\{X = x\}|}{|\mathscr{P}_n(A)|} \\
&= h_{N,K,n}(x)
\end{aligned}
$$
이고, 이것이 모든 $x \in \{0, \dots, n\}$에서 성립하므로 $X$는 $(\{0, \dots, n\}, h_{N,K,n})$을 따른다.

**3의 증명.** 이항계수의 (2)에 의해 $C(K, 1) = K$, $C(K, 0) = 1$, $C(N - K, 0) = 1$, $C(N - K, 1) = N - K$, $C(N, 1) = N$이므로 $h_{N,K,1}(1) = K/N$, $h_{N,K,1}(0) = (N - K)/N = 1 - K/N$이다. $0 \le K \le N$이므로 $0 \le K/N \le 1$이고, [[binomial-distribution|베르누이 분포와 이항분포]]의 (1)에 의해 $b_{1,K/N}(1) = K/N$, $b_{1,K/N}(0) = 1 - K/N$이다. 두 함수는 정의역 $\{0, 1\}$의 모든 점에서 값이 같으므로 같다.
:::

## 예시와 반례

:::example[열 개 가운데 네 개가 표시된 집합에서 셋을 고르기]
$N = 10$, $K = 4$, $n = 3$이면 $C(10, 3) = 120$이고
$$
\begin{aligned}
&h_{10,4,3}(0) = \tfrac{1 \cdot 20}{120} = \tfrac{1}{6}, \\
&h_{10,4,3}(1) = \tfrac{4 \cdot 15}{120} = \tfrac{1}{2}, \\
&h_{10,4,3}(2) = \tfrac{6 \cdot 6}{120} = \tfrac{3}{10}, \\
&h_{10,4,3}(3) = \tfrac{4 \cdot 1}{120} = \tfrac{1}{30}
\end{aligned}
$$
입니다. 분자의 합 $20 + 60 + 36 + 4 = 120$은 (1)과 맞습니다. 같은 비율 $K/N = 2/5$의 이항분포는 $b_{3,2/5}(0) = 27/125$, $b_{3,2/5}(1) = 54/125$, $b_{3,2/5}(2) = 36/125$, $b_{3,2/5}(3) = 8/125$이므로, 예를 들어 표시된 원소를 셋 모두 고를 확률은 초기하분포에서 $1/30$, 이항분포에서 $8/125$로 다릅니다.
:::

## 확인 질문

:::check[$n = N$이면 초기하분포 $h_{N,K,N}$은 어떤 분포인가?]
$K$에 질량 $1$을 둡니다. $x \in \{0, \dots, N\}$에서 $C(N, N) = 1$이고, (1)에 의해 $h_{N,K,N}(x) \ne 0$인 것은 정확히 $x \le K$이고 $N - x \le N - K$, 곧 $x = K$일 때이며, $h_{N,K,N}(K) = C(K, K)\,C(N - K, N - K) = 1$입니다. (2)의 모형에서 원소가 $N$개인 부분집합은 $A$ 하나뿐이고 $|A \cap R| = K$인 것과 맞습니다.
:::

:::check[표시된 원소와 표시되지 않은 원소의 역할을 바꾸면 $h_{N,K,n}$과 $h_{N,N-K,n}$은 어떤 관계인가?]
모든 $x \in \{0, \dots, n\}$에서 $h_{N,N-K,n}(n - x) = h_{N,K,n}(x)$입니다. 정의에 의해 $h_{N,N-K,n}(n - x)$의 분자는 $C(N - K, n - x)\,C(N - (N - K), n - (n - x)) = C(N - K, n - x)\,C(K, x)$이고, 이것은 $h_{N,K,n}(x)$의 분자와 같습니다.
:::
