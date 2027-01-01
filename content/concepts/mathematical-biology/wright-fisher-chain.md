---
title: 라이트–피셔 모형
title_en: The Wright–Fisher Model
aliases: [라이트-피셔 모형, 라이트–피셔 연쇄, 유전적 부동, 대립유전자, 정착 확률, Wright-Fisher model, Wright-Fisher chain, genetic drift, fixation probability]
kind: theorem
field: mathematical-biology
msc: ["92D10", "60J10"]
level: undergrad
summary: 크기가 정해진 집단에서 다음 세대의 개체가 저마다 부모를 고르게 고를 때 한 유형의 개체 수가 이루는 마르코프 연쇄를 이항분포로 정하고, 흡수 연쇄라는 것, 개체 수의 평균이 변하지 않는다는 것, 한 유형이 집단 전체를 차지할 확률이 처음 비율과 같다는 것을 보인다.
requires: [set, function, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, sequence, limit-of-sequence, limit-is-unique, basic-limits, limit-of-sum-and-product, mathematical-induction, sum-over-a-finite-set, finite-sum-of-reals, series-indexed-from-zero, binomial-coefficient, matrix, matrix-product, power-of-linear-map, stochastic-matrix, limit-of-matrix-sequence, accessible-states, path-space-of-a-transition-matrix, discrete-probability-space, properties-of-probability, uniform-distribution, random-variable-and-its-distribution, independent-random-variables, binomial-distribution, expectation, expectation-from-distribution, expectations-of-standard-distributions, first-hitting-path-space, absorbing-chain, absorption-is-certain, absorption-probabilities]
proof: full
sources:
  - ref: holsinger-population-genetics
    loc: "A simple example 절 (drift.tex:40–178), General properties of genetic drift 절 (drift.tex:180–251)"
    checked: original
    note: "출처는 먼저 개체가 둘인 반수체 집단을 다루고, 이배체 개체 N 개의 집단을 반수체 개체 2N 개의 집단으로 보아 전이확률을 이항분포의 식으로 적는다(drift.tex:209–216). 이 항목의 M 이 그 2N 이고, 상태의 번호는 1 부터 세므로 개수에 1 을 더한 것이다. 정착 확률이 지금의 비율과 같다는 것은 drift.tex:229–230 에 성질로 적혀 있다. 이 항목의 (4)는 그것을 평균이 변하지 않는다는 것과 흡수 연쇄의 거듭제곱의 극한으로 증명한다. 반례 '평균이 그대로라고 수가 그대로인 것은 아닌 예'의 확률은 개체가 둘인 집단에서 P(p_t = 1/2) 을 적은 출처의 식(drift.tex:135–139)에 p_0 = 1/2 을 넣은 것과 같다."
  - ref: berestycki-coalescent
    loc: "2.2.2절 The Moran and the Wright-Fisher models (p.45), 2.2.4절 Theorem 2.8 의 식 (36)과 그 증명 (pp.51–52)"
    checked: original
    note: "p.45 는 다음 세대의 개체 N 명이 저마다 앞 세대의 개체 N 명 가운데서 부모를 무작위로 고르는 것으로 이 모형을 정한다. 이 항목의 (1)이 그 정의를 개체 수의 연쇄와 잇는다. 식 (36)이 (4)의 정착 확률이고, 출처는 유계인 마팅게일과 선택 정지 정리에서 얻는다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 요약의 과한 어림 표현, 흡수 상태 집합의 정의, 출처 메모의 절 번호를 고쳤다. 지휘자가 진술·증명과 반례의 계산을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
전이행렬과 상태는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, 행렬의 거듭제곱 $P^n$은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이다. 흡수 상태, 흡수 연쇄, $A_P$는 [[absorbing-chain|흡수 상태와 흡수 연쇄]]의 것이고, 첫 도달 경로 공간의 확률 $P_i^{A_P}$와 도달한 상태 $X_T$는 [[first-hitting-path-space|첫 도달 경로 공간]]의 것이다. $n$단계 경로 공간 $\Omega_n$과 그 기댓값 $\mathbb{E}_{i,n}$은 [[path-space-of-a-transition-matrix|유한 시각의 경로 공간]]의 것이다. 이항분포 $b_{n,p}$는 [[binomial-distribution|베르누이 분포와 이항분포]]의 것이고, 서로 독립인 함수는 [[independent-random-variables|독립인 확률변수]]의 것이다. 합 $\sum_{j=0}^{k}$는 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 유한 합이다. 아래에서 $M$은 자연수이다.

**유전학의 낱말.** 개체 $M$개로 이루어진 집단을 생각한다. 개체마다 두 유형 가운데 하나를 갖고, 이것을 유형 $1$과 유형 $2$라 부른다. 유전학에서는 유전자의 한 자리에 올 수 있는 서로 다른 꼴을 **대립유전자**(allele)라 하며, 두 유형은 두 대립유전자에 해당한다. 새로 생기는 개체는 부모가 하나이고 그 부모의 유형을 그대로 물려받는다.

**라이트–피셔 모형.** $(M + 1) \times (M + 1)$ 행렬 $P = (p_{k,l})$을, $i, j \in \{0, \dots, M\}$마다
$$
\begin{aligned}
&p_{i+1,j+1} = b_{M,i/M}(j) \\
&\ = C(M, j) \Bigl(\frac{i}{M}\Bigr)^{j} \Bigl(1 - \frac{i}{M}\Bigr)^{M-j}
\end{aligned}
$$
로 정한다. 이 행렬이 정하는 연쇄를 크기가 $M$인 **라이트–피셔 모형**(Wright–Fisher model)이라 한다. 상태 $i + 1$은 유형 $1$인 개체가 $i$개인 것을 뜻하고, 한 단계는 한 세대를 뜻한다. 상태의 번호는 $1$부터 시작하므로 개수에 $1$을 더한 것이 상태의 번호이다. $0$ 이상인 정수 $n$과 $\omega \in \Omega_n$에 대하여
$$
Y_n(\omega) = \omega(n) - 1
$$
로 쓴다. 곧 $Y_n$은 시각 $n$에 유형 $1$인 개체의 수이다.

다음이 성립한다. 아래에서 $i \in \{0, \dots, M\}$이고 $n$은 $0$ 이상인 정수이다.

1. (부모 고르기) $Z_1, \dots, Z_M$이 이산 확률공간 위의 서로 독립인 함수이고 모두 $\{1, \dots, M\}$ 위의 균등 분포를 따른다고 하자. $S$가 원소를 $i$개 갖는 $\{1, \dots, M\}$의 부분집합이고, $K$가 $Z_k \in S$인 $k \in \{1, \dots, M\}$의 개수이면, $K$는 이항분포 $b_{M,i/M}$을 따른다. 곧 모든 $j \in \{0, \dots, M\}$에서 $K = j$일 확률은 $p_{i+1,j+1}$이다.
2. (흡수 연쇄) $P$는 전이행렬이고 흡수 연쇄이며 $A_P = \{1, M + 1\}$이다. $1 \le i \le M - 1$이면 모든 $j \in \{0, \dots, M\}$에서 $p_{i+1,j+1} > 0$이다.
3. (평균)
   - (i) 모든 함수 $f : \{0, \dots, M\} \to \mathbb{R}$에서
     $$
     \begin{aligned}
     &\mathbb{E}_{i+1,n}(f(Y_n)) \\
     &\quad = \sum_{j=0}^{M} f(j)\, (P^n)_{i+1,j+1}
     \end{aligned}
     $$
     이다.
   - (ii) $f$가 위와 같고 $g(l) = \sum_{j=0}^{M} p_{l+1,j+1}\, f(j)$($0 \le l \le M$)이면 $\mathbb{E}_{i+1,n+1}(f(Y_{n+1})) = \mathbb{E}_{i+1,n}(g(Y_n))$이다.
   - (iii) $\mathbb{E}_{i+1,n}(Y_n) = i$이다.
4. (정착 확률) 유형 $1$인 개체가 $M$개가 되어 흡수되는 것을 유형 $1$의 **정착**(fixation)이라 하고, 그 확률을 **정착 확률**이라 한다. $i$개에서 출발할 때의 정착 확률은
   $$
   P_{i+1}^{A_P}(X_T = M + 1) = \frac{i}{M}
   $$
   이고 $P_{i+1}^{A_P}(X_T = 1) = 1 - \dfrac{i}{M}$이다. 또 자연수 $n$에서의 값이 $(P^n)_{i+1,M+1}$인 수열은 단조증가이고 $\dfrac{i}{M}$으로 수렴한다.
:::

:::english
Transition matrices and states are as in the entry on probability vectors and transition matrices, and matrix powers $P^n$ as in the entry on powers of linear maps and matrices. Absorbing states, absorbing chains and $A_P$ are as in the entry on absorbing states and absorbing chains; the probability $P_i^{A_P}$ on the first-hitting path space and the state reached $X_T$ are as in the entry on first-hitting path spaces. The $n$-step path space $\Omega_n$ and its expectation $\mathbb{E}_{i,n}$ are as in the entry on path spaces over finitely many times. The binomial distribution $b_{n,p}$ is that of the entry on the Bernoulli and binomial distributions, and mutually independent functions are those of the entry on independent random variables. The sum $\sum_{j=0}^{k}$ is the finite sum of the entry on sums of sequences indexed from zero. Below, $M$ is a natural number.

**Words from genetics.** Consider a population of $M$ individuals. Each individual has one of two types, called type $1$ and type $2$. In genetics the different forms that can occur at one place of a gene are called **alleles**; the two types correspond to two alleles. A new individual has one parent and inherits the type of that parent unchanged.

**The Wright–Fisher model.** Define an $(M + 1) \times (M + 1)$ matrix $P = (p_{k,l})$ by
$$
\begin{aligned}
&p_{i+1,j+1} = b_{M,i/M}(j) \\
&\ = C(M, j) \Bigl(\frac{i}{M}\Bigr)^{j} \Bigl(1 - \frac{i}{M}\Bigr)^{M-j}
\end{aligned}
$$
for $i, j \in \{0, \dots, M\}$. The chain given by this matrix is called the **Wright–Fisher model** of size $M$. State $i + 1$ means that there are $i$ individuals of type $1$, and one step means one generation. States are numbered from $1$, so the number of a state is the count plus $1$. For an integer $n \ge 0$ and $\omega \in \Omega_n$ write
$$
Y_n(\omega) = \omega(n) - 1,
$$
the number of individuals of type $1$ at time $n$.

The following hold, where $i \in \{0, \dots, M\}$ and $n$ is an integer $\ge 0$.

1. (Choosing parents) Let $Z_1, \dots, Z_M$ be mutually independent functions on a discrete probability space, each following the uniform distribution on $\{1, \dots, M\}$. If $S$ is a subset of $\{1, \dots, M\}$ with $i$ elements and $K$ is the number of $k \in \{1, \dots, M\}$ with $Z_k \in S$, then $K$ follows the binomial distribution $b_{M,i/M}$. That is, for every $j \in \{0, \dots, M\}$ the probability that $K = j$ is $p_{i+1,j+1}$.
2. (Absorbing chain) $P$ is a transition matrix and an absorbing chain, and $A_P = \{1, M + 1\}$. If $1 \le i \le M - 1$, then $p_{i+1,j+1} > 0$ for every $j \in \{0, \dots, M\}$.
3. (Means)
   - (i) For every function $f : \{0, \dots, M\} \to \mathbb{R}$,
     $$
     \begin{aligned}
     &\mathbb{E}_{i+1,n}(f(Y_n)) \\
     &\quad = \sum_{j=0}^{M} f(j)\, (P^n)_{i+1,j+1}.
     \end{aligned}
     $$
   - (ii) If $f$ is as above and $g(l) = \sum_{j=0}^{M} p_{l+1,j+1}\, f(j)$ ($0 \le l \le M$), then $\mathbb{E}_{i+1,n+1}(f(Y_{n+1})) = \mathbb{E}_{i+1,n}(g(Y_n))$.
   - (iii) $\mathbb{E}_{i+1,n}(Y_n) = i$.
4. (Fixation probability) Absorption with $M$ individuals of type $1$ is called the **fixation** of type $1$, and its probability is called the **fixation probability**. Starting from $i$ individuals, the fixation probability is
   $$
   P_{i+1}^{A_P}(X_T = M + 1) = \frac{i}{M},
   $$
   and $P_{i+1}^{A_P}(X_T = 1) = 1 - \dfrac{i}{M}$. Moreover the sequence whose value at a natural number $n$ is $(P^n)_{i+1,M+1}$ is nondecreasing and converges to $\dfrac{i}{M}$.
:::

## 직관

주머니에 공 $M$개가 있고 그 가운데 $i$개가 빨갛다고 합시다. 공 하나를 꺼내 색을 적고 도로 넣는 일을 $M$번 하고, 적힌 색대로 새 공 $M$개를 만들어 새 주머니에 담습니다. 이 일을 되풀이하는 것이 이 모형입니다. 주머니는 한 세대이고, 공 하나를 꺼내는 것은 새 개체 하나가 부모를 고르는 것이며, 도로 넣는 것은 한 개체가 여러 자손의 부모가 될 수 있다는 뜻입니다.

빨간 공의 수는 한 세대마다 평균으로는 그대로입니다. 꺼낼 때마다 빨간 공이 나올 확률이 $i/M$이고 $M$번 꺼내므로 평균이 $M \cdot \frac{i}{M} = i$이기 때문입니다. 그런데 실제 수는 흔들리고, 흔들리다가 $0$이나 $M$에 닿으면 더 움직이지 않습니다. 어느 유형도 유리하지 않은데 우연만으로 한 유형이 사라지는 이 현상을 유전적 부동(genetic drift)이라 합니다.

정착 확률은 이 두 가지를 합쳐 나옵니다. 오랜 시간이 지나면 개체 수는 거의 틀림없이 $0$이거나 $M$입니다. 그런데 평균은 여전히 $i$이므로, $M$일 확률에 $M$을 곱한 것이 $i$여야 합니다.

## 증명

:::idea
(1)은 "$k$번째 새 개체의 부모가 $S$에 든다"는 서로 독립인 사건 $M$개의 개수를 센다. (3)은 이항분포의 평균에서 나온다. (4)는 평균이 $i$로 보존된다는 (3)에서 $n$을 크게 한다. 흡수되지 않은 상태의 확률은 $0$으로 가므로 극한에는 $M$의 항만 남는다.
:::

:::hint
$(P^n)_{i+1,j+1}$은 시각 $n$에 유형 $1$이 $j$개일 확률입니다. $\sum_{j} j\,(P^n)_{i+1,j+1}$은 얼마인가요?
:::

:::hint
$1 \le j \le M - 1$인 $j$마다 $(P^n)_{i+1,j+1}$은 $n$이 커질 때 어떻게 되나요? 남는 항은 무엇인가요?
:::

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]을 "유한 합 항목"이라 한다. $0 \le j \le M$에서 정해진 항 $c_j$의 합 $\sum_{j=0}^{M} c_j$는 정의에 의해 $\sum_{k=1}^{M+1} c_{k-1}$이고, 이것은 유한 합 항목의 (2)의 (i)에 의해 $\{1, \dots, M + 1\}$ 위의 합이며, 같은 항목의 (3)을 전단사 $k \to k - 1$에 쓰면 $\{0, \dots, M\}$ 위의 합이다. 아래에서 이 세 꼴을 구별하지 않고 쓴다.

**(1)의 증명.** $x \in \{1, \dots, M\}$에서의 값이 $x \in S$이면 $1$, 아니면 $0$인 함수를 $f$라 하자. [[independent-random-variables|독립인 확률변수]]의 (4)의 (ii)에 의해 $f(Z_1), \dots, f(Z_M)$은 서로 독립이다. 값은 $0$과 $1$뿐이고, [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (4)의 (ii)에 의해 $f(Z_k) = 1$일 확률, 곧 $Z_k \in S$일 확률은 $|S|/M = i/M$이다. 따라서 [[binomial-distribution|베르누이 분포와 이항분포]]의 (3)에 의해 모든 $f(Z_k)$는 성공 확률이 $i/M$인 베르누이 분포를 따른다($0 \le i/M \le 1$이다). 각 결과에서 $\sum_{k=1}^{M} f(Z_k)$는 유한 합 항목의 (5)의 (iii)과 (4)의 (iv)에 의해 $Z_k \in S$인 $k$의 개수, 곧 $K$이다. 그러므로 베르누이 분포와 이항분포의 (4)에 의해 $K$는 $b_{M,i/M}$을 따른다.

**(2)의 증명.** 베르누이 분포와 이항분포의 (1)과 (2)의 (iii)에 의해 $b_{M,i/M}$의 값은 $0$ 이상이고 합은 $1$이므로 $P$는 전이행렬이다. 같은 항목의 (1)에 의해 $b_{M,0}(0) = 1$, $b_{M,1}(M) = 1$이므로 $p_{1,1} = p_{M+1,M+1} = 1$이고, $1$과 $M + 1$은 흡수 상태이다.

$1 \le i \le M - 1$이라 하자. $0 < i/M < 1$이므로 [[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (i)에 의해 $(i/M)^j > 0$, $(1 - i/M)^{M-j} > 0$이고, [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(M, j)$는 자연수이다. 따라서 모든 $j$에서 $p_{i+1,j+1} > 0$이다. 특히 $p_{i+1,1} > 0$이고 $i + 1 \ne 1$이며 $i + 1$번째 행의 합이 $1$이므로 $p_{i+1,i+1} \le 1 - p_{i+1,1} < 1$이다. 곧 $i + 1$은 흡수 상태가 아니다. 그러므로 $A_P = \{1, M + 1\}$이다.

[[accessible-states|갈 수 있는 상태]]의 (5)의 (i)에 의해 $1$과 $M + 1$에서 $A_P$에 갈 수 있다. $1 \le i \le M - 1$이면 $P^1 = P$([[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii))이고 $p_{i+1,1} > 0$이므로 같은 항목의 (5)의 (ii)에 의해 $i + 1$에서 $A_P$에 갈 수 있다. 따라서 $P$는 흡수 연쇄이다.

**(3)의 증명.** (i) [[path-space-of-a-transition-matrix|유한 시각의 경로 공간]]의 (5)에 의해 시각 $n$의 상태가 $j + 1$일 확률은 $(P^n)_{i+1,j+1}$이다. [[stochastic-matrix|확률벡터와 전이행렬]]의 (2)에 의해 $P^n$은 전이행렬이므로, $j$에서의 값이 $(P^n)_{i+1,j+1}$인 함수는 $\{0, \dots, M\}$ 위의 확률 질량 함수이고 $Y_n$은 이것을 따른다. $\Omega_n$은 유한집합이므로 [[expectation|기댓값]]의 (3)의 (iii)에 의해 $f(Y_n)$의 기댓값이 있고, [[expectation-from-distribution|분포로 구하는 기댓값]]의 (4)의 (ii)에 의해 그 값은 진술의 합이다.

(ii) $P^{n+1} = P^n P$이므로 (i)과 유한 합 항목의 (7)에 의해
$$
\begin{aligned}
&\mathbb{E}_{i+1,n+1}(f(Y_{n+1})) \\
&\ = \sum_{j=0}^{M} f(j) \sum_{l=0}^{M} (P^n)_{i+1,l+1}\, p_{l+1,j+1} \\
&\ = \sum_{l=0}^{M} (P^n)_{i+1,l+1}\, g(l) \\
&\ = \mathbb{E}_{i+1,n}(g(Y_n))
\end{aligned}
$$
이다.

(iii) $f(j) = j$로 두자. $\{0, \dots, M\}$ 위에 $b_{M,l/M}$을 준 이산 확률공간에서 $j$에서의 값이 $j$인 확률변수는 이항분포 $b_{M,l/M}$을 따르므로, [[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (1)의 (i)에 의해 $g(l) = \sum_{j=0}^{M} j\, b_{M,l/M}(j) = M \cdot \frac{l}{M} = l$이다. 곧 $g = f$이고, (ii)에 의해 $0$ 이상인 모든 $n$에서 $\mathbb{E}_{i+1,n+1}(Y_{n+1}) = \mathbb{E}_{i+1,n}(Y_n)$이다. $P^0 = I_{M+1}$이므로 (i)에 의해 $\mathbb{E}_{i+1,0}(Y_0) = i$이다. [[mathematical-induction|수학적 귀납법]]에 의해 모든 $n$에서 $\mathbb{E}_{i+1,n}(Y_n) = i$이다.

**(4)의 증명.** $w = P_{i+1}^{A_P}(X_T = M + 1)$로 두자. (3)의 (i)과 (iii)에 의해 모든 자연수 $n$에서
$$
\sum_{j=0}^{M} j\, (P^n)_{i+1,j+1} = i
$$
이다. 왼쪽의 항마다 $n \to \infty$의 극한을 본다. $j = 0$인 항은 $0$이다. $1 \le j \le M - 1$이면 $j + 1$은 일시 상태이므로 [[absorption-is-certain|흡수는 확실하다]]의 (4)에 의해 $(P^n)_{i+1,j+1}$은 $0$으로 수렴한다. $j = M$이면 [[absorption-probabilities|흡수 확률과 근본 행렬]]의 (5)의 (i)에 의해 $(P^n)_{i+1,M+1}$은 단조증가이고 $w$로 수렴한다. 상수배의 극한([[limit-of-sum-and-product|극한의 사칙연산]]의 (5))과 유한 합의 극한([[limit-of-matrix-sequence|행렬열의 극한]]의 (2)의 (i))에 의해 왼쪽은 $Mw$로 수렴한다. 오른쪽은 상수 $i$이므로 [[basic-limits|기본적인 극한]]의 (1)과 [[limit-is-unique|극한의 유일성]]에 의해 $Mw = i$, 곧 $w = i/M$이다.

첫 도달 경로 공간의 (1)의 (i)에 의해 $X_T$의 값은 $A_P = \{1, M + 1\}$에 있으므로 $X_T = 1$인 사건은 $X_T = M + 1$인 사건의 여사건이고, [[properties-of-probability|확률의 기본 성질]]의 (2)에 의해 그 확률은 $1 - i/M$이다.
:::

## 예시와 반례

:::example[개체가 셋인 집단]
$M = 3$이면
$$
P = \frac{1}{27} \begin{pmatrix} 27 & 0 & 0 & 0 \\ 8 & 12 & 6 & 1 \\ 1 & 6 & 12 & 8 \\ 0 & 0 & 0 & 27 \end{pmatrix}
$$
입니다. 둘째 행은 유형 $1$이 하나일 때이고, 다음 세대의 평균은 $\frac{12 + 2 \cdot 6 + 3 \cdot 1}{27} = 1$입니다. (4)에 의하면 유형 $1$이 하나일 때와 둘일 때의 정착 확률은 $\frac{1}{3}$, $\frac{2}{3}$입니다. 한 단계 방정식으로 확인해 봅시다. 일시 상태 둘에서의 정착 확률을 $x$, $y$라 하면 [[absorption-probabilities|흡수 확률과 근본 행렬]]의 (3)에 의해
$$
\begin{aligned}
27x &= 12x + 6y + 1, \\
27y &= 6x + 12y + 8
\end{aligned}
$$
이고, $x = \frac{1}{3}$, $y = \frac{2}{3}$을 넣으면 첫 식은 $9 = 4 + 4 + 1$, 둘째 식은 $18 = 2 + 8 + 8$입니다.
:::

:::counterexample[평균이 그대로라고 수가 그대로인 것은 아닌 예]
$M = 2$이고 유형 $1$이 하나인 집단을 봅시다. (3)에 의해 $n$세대 뒤의 평균은 언제나 $1$입니다. 그런데 실제로 하나일 확률은 $n$이 커지면 $0$으로 갑니다. $p_{2,2} = 2 \cdot \frac{1}{2} \cdot \frac{1}{2} = \frac{1}{2}$이고 $0$이나 $2$가 되면 돌아오지 못하므로 그 확률이 $\left(\frac{1}{2}\right)^n$이기 때문입니다. $n = 10$이면 평균은 $1$이지만 하나일 확률은 $\frac{1}{1024}$이고, 나머지는 $0$과 $2$가 반씩 나누어 갖습니다.
:::

## 확인 질문

:::check[개체 열둘이 모두 다른 유형이면, 정해진 한 개체의 유형이 집단 전체를 차지할 확률은?]
정해진 개체의 유형을 유형 $1$, 나머지 열하나의 유형을 묶어 유형 $2$라고 부릅니다. 새 개체가 유형 $1$인 것은 부모가 유형 $1$일 때이므로, 유형 $1$인 개체의 수는 (1)에 의해 $M = 12$인 이 모형을 따릅니다. $i = 1$에서 출발하므로 (4)에 의해 확률은 $\frac{1}{12}$입니다. 어느 개체를 정해도 같은 값이고, 열둘을 더하면 $1$입니다.
:::

:::check[개체가 넷이고 유형이 둘씩일 때, 바로 다음 세대에 두 유형이 모두 남을 확률은?]
한 유형만 남는 것은 유형 $1$이 $0$개이거나 $4$개일 때입니다. $i = 2$이므로 $p_{3,1} = \left(\frac{1}{2}\right)^4 = \frac{1}{16}$, $p_{3,5} = \frac{1}{16}$이고, 두 유형이 모두 남을 확률은 $1 - \frac{2}{16} = \frac{7}{8}$입니다.
:::
