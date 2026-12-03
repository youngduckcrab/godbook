---
title: 유한 시각의 경로 공간
title_en: Path Space of a Transition Matrix
aliases: [경로 공간, n단계 경로 공간, 한 상태에 몰린 확률벡터, path space, tree measure, finite-horizon path space]
kind: definition
field: probability
msc: ["60J10"]
level: undergrad
summary: 확률벡터 u 와 전이행렬 P 에서 n단계 경로 ω 마다 u_{ω(0)} 에 경로를 따른 P 의 곱을 곱한 값을 주어 n단계 경로 전체를 이산 확률공간으로 만들고, 그 확률을 처음 상태로 나누는 공식, 앞 시각들로 제한해도 확률이 같다는 주변 일치, 한 시각에서 경로를 잘라 앞과 뒤의 확률의 곱으로 쓰는 공식, 마지막 상태의 확률이 uPⁿ 의 성분이라는 것을 증명한다.
requires: [function, adding-or-removing-an-element, injective-surjective-bijective, cartesian-product, finite-set, countably-infinite-set, real-number-arithmetic, order-properties-of-reals, finite-sum-of-vectors, finite-product-of-reals, sum-over-a-finite-set, matrix, matrix-product, power-of-linear-map, stochastic-matrix, matrix-power-as-path-sum, discrete-probability-space, expectation]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.1절 Introduction 첫머리 (p.405), Theorem 11.2 앞 문단 (p.407), Theorem 11.2 뒤 문단 (p.409), 11.1절 연습문제 1 (p.413), 연습문제 9 (p.414), Example 11.4 (p.409); 11.2절 Theorem 11.4 의 증명 (p.418); 11.3절 연습문제 5 (p.443); 11.4절 Theorem 11.14 의 증명 (p.450); 11.5절 소절 Reversibility (p.463); 12.1절 Random Walks in Euclidean Space, Theorem 12.2 의 증명 (p.473)
    checked: original
    note: "출처 11장은 마르코프 연쇄의 표본공간을 따로 세우지 않는다(11장에서 'sample space', 'probability space' 는 나오지 않고, 'random variable' 은 Theorem 11.4 의 증명(p.418)에서 k 단계 뒤에 s_j 에 있으면 1 이고 아니면 0 인 X^(k) 처럼 쓰지만 그 변수가 놓인 표본공간은 말하지 않는다). 뒤 절에서는 연쇄를 X_0, X_1, … 로 적고 P(X_n = j) 를 쓴다(11.4절 Theorem 11.14 의 증명(p.450), 11.5절 소절 Reversibility(p.463)). 11.1절 첫머리(p.405)는 독립 시행에 대해 'The distribution for the outcomes of a single experiment is sufficient to construct a tree and a tree measure for a sequence of n experiments, and we can answer any probability question about these experiments by using this tree measure' 라고 하고, 마르코프 연쇄에 대해서는 11.1절 연습문제 1(p.413)과 9(p.414)에서 비 오는 날 또는 상태 0 에서 시작해 정해진 날 수까지의 나무와 나무 측도(tree measure)를 그리게 한다. 이 항목의 n단계 경로 공간은 그 나무의 끝까지 가는 가지 전체에 가지를 따라 곱한 확률을 준 것이다. 처음 분포를 확률벡터 u 로 주는 것은 Theorem 11.2 앞 문단(p.407)의 'we think of the ith component of u as representing the probability that the chain starts in state s_i' 를 따른 것이고, 한 상태에 몰린 확률벡터는 Theorem 11.2 뒤 문단(p.409)의 'we simply choose u to be the probability vector with ith entry equal to 1 and all other entries equal to 0' 과 같다. (5)는 출처 Theorem 11.2(p.409, 증명은 연습문제 18 로 미룬다)를 경로 공간 위에서 진술한 것이다. (4)처럼 경로를 한 시각에서 앞부분과 뒷부분으로 잘라 세는 것은 출처 12.1절 Theorem 12.2 의 증명(p.473)이 원점으로 처음 돌아오는 시각에서 경로를 'an initial segment' 와 'a terminal segment' 로 나누어 세는 것과 같은 발상이다. 예시 '두 상태 경로 공간의 여덟 경로' 의 전이행렬은 출처 Example 11.4(p.409)의 두 상태 행렬에서 a = 1/4, b = 1/2 로 둔 것이고, 11.3절 연습문제 5(a)(p.443)의 행렬과 같다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 note 의 '11장은 표본공간을 따로 세우지 않는다'를 Grinstead 11장(pp.405–470)에서 다시 찾아 표본 확인했다."
added: 2026-12-03
---

:::statement
전이행렬, 확률벡터, 상태, 줄여 쓴 성분 $u_j$와 $(uP)_j$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, 행렬의 곱은 [[matrix-product|행렬의 곱]], 거듭제곱 $P^n$은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 행렬의 거듭제곱이다. $\{0, \dots, n\}$, $n$단계 경로, $\Omega_n$, $\Omega_n(i, j)$, 경로를 따른 곱 $\theta_A$는 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 것이고, 제한 $\omega|_X$는 [[adding-or-removing-an-element]]의 것, 곱집합은 [[cartesian-product|곱집합]]의 것이다. 이산 확률공간, 사건, 확률은 [[discrete-probability-space|이산 확률공간]]의 것이고 기댓값은 [[expectation|기댓값]]의 것이다. 유한집합 위의 합 $\sum_{x \in A}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. 아래에서 $r$은 자연수, $P$는 $r \times r$ 전이행렬, $u$는 $1 \times r$ 확률벡터, $n$은 $0$ 이상인 정수이다.

**경로 공간.** $\omega \in \Omega_n$마다
$$
\begin{aligned}
&m_{u,n}(\omega) = u_{\omega(0)} \, \theta_P(\omega) \\
&\quad = u_{\omega(0)} \, p_{\omega(0), \omega(1)} \\
&\qquad \cdots p_{\omega(n-1), \omega(n)}
\end{aligned}
$$
로 정한다. 아래 (1)에 의해 $(\Omega_n, m_{u,n})$은 이산 확률공간이고, 이것을 처음 분포 $u$, 전이행렬 $P$의 **$n$단계 경로 공간**($n$-step path space)이라 한다. 그 확률을 $P_{u,n}$, 기댓값을 $\mathbb{E}_{u,n}$으로 쓴다. 이 강의에서 $P$는 전이행렬의 글자이므로, 확률에는 늘 아래첨자를 붙여 행렬 $P$와 구별한다.

**한 상태에 몰린 확률벡터.** 상태 $i$에 대하여 $i$번째 성분이 $1$이고 나머지 성분이 $0$인 $1 \times r$ 행렬을 **$i$에 몰린 확률벡터**라 한다(아래 (1)의 (i)에 의해 확률벡터이다). $u$가 $i$에 몰린 확률벡터일 때 $m_{u,n}$, $P_{u,n}$, $\mathbb{E}_{u,n}$을 $m_{i,n}$, $P_{i,n}$, $\mathbb{E}_{i,n}$으로 쓴다.

**시각 $a$부터 본 경로.** $0 \le a \le n$인 정수 $a$와 $\omega \in \Omega_n$에 대하여, $0 \le s \le n - a$인 정수 $s$에서의 값이 $\omega(a + s)$인 $(n - a)$단계 경로를 $\operatorname{sh}_a \omega$로 쓰고, $\omega$를 **시각 $a$부터 본 경로**라 한다. $0 \le s \le n - a$이면 $a + s \in \{0, \dots, n\}$이므로 이 값이 정해진다.

다음이 성립한다. 아래에서 $i$, $j$는 상태이다.

1. (이산 확률공간)
   - (i) $i$에 몰린 확률벡터는 확률벡터이다.
   - (ii) 모든 $\omega \in \Omega_n$에서 $m_{u,n}(\omega) \ge 0$이고 $\sum_{\omega \in \Omega_n} m_{u,n}(\omega) = 1$이다. 따라서 $(\Omega_n, m_{u,n})$은 원소가 $r^{n+1}$개인 표본공간을 갖는 이산 확률공간이고, 모든 사건 $E$에서 $P_{u,n}(E)$는 유한 합 $\sum_{\omega \in E} m_{u,n}(\omega)$이다.
   - (iii) $m_{u,0}(\omega) = u_{\omega(0)}$이다. $m_{i,n}(\omega)$는 $\omega(0) = i$이면 $\theta_P(\omega)$이고 $\omega(0) \ne i$이면 $0$이다. $P_{i,n}(\{\omega \in \Omega_n : \omega(0) = i\}) = 1$이다.
2. (처음 상태로 나누기) 모든 사건 $E \subseteq \Omega_n$에서
   $$
   \begin{aligned}
   &P_{u,n}(E) \\
   &\quad = u_1 P_{1,n}(E) + \cdots \\
   &\qquad + u_r P_{r,n}(E)
   \end{aligned}
   $$
   이다.
3. (주변 일치) $0 \le k \le n$인 정수 $k$에 대하여 다음이 성립한다.
   - (i) 모든 $\alpha \in \Omega_k$에서
     $$
     \begin{aligned}
     &P_{u,n}(\{\omega \in \Omega_n : \\
     &\qquad \omega|_{\{0, \dots, k\}} = \alpha\}) \\
     &\quad = m_{u,k}(\alpha)
     \end{aligned}
     $$
     이다.
   - (ii) 모든 $E \subseteq \Omega_k$에서
     $$
     \begin{aligned}
     &P_{u,n}(\{\omega \in \Omega_n : \\
     &\qquad \omega|_{\{0, \dots, k\}} \in E\}) \\
     &\quad = P_{u,k}(E)
     \end{aligned}
     $$
     이다.
4. (시각 $a$에서 자르기) $0 \le a \le n$인 정수 $a$에 대하여 다음이 성립한다.
   - (i) $\omega$에 순서쌍 $(\omega|_{\{0, \dots, a\}}, \operatorname{sh}_a \omega)$를 대응시키는 함수는 $\{\omega \in \Omega_n : \omega(a) = i\}$에서 $\{\alpha \in \Omega_a : \alpha(a) = i\} \times \{\beta \in \Omega_{n-a} : \beta(0) = i\}$로의 전단사이다.
   - (ii) 모든 $r \times r$ 행렬 $A$와 $\omega \in \Omega_n$에서 $\theta_A(\omega) = \theta_A(\omega|_{\{0, \dots, a\}}) \, \theta_A(\operatorname{sh}_a \omega)$이다. 따라서 $\omega(a) = i$이면
     $$
     \begin{aligned}
     &m_{u,n}(\omega) \\
     &\quad = m_{u,a}(\omega|_{\{0, \dots, a\}}) \\
     &\qquad \cdot m_{i,n-a}(\operatorname{sh}_a \omega)
     \end{aligned}
     $$
     이다.
   - (iii) $E \subseteq \Omega_a$의 모든 원소 $\alpha$가 $\alpha(a) = i$를 만족하고 $F \subseteq \Omega_{n-a}$이면
     $$
     \begin{aligned}
     &P_{u,n}(G) \\
     &\quad = P_{u,a}(E) \, P_{i,n-a}(F), \\
     &G = \{\omega \in \Omega_n : \\
     &\qquad \omega|_{\{0, \dots, a\}} \in E, \\
     &\qquad \operatorname{sh}_a \omega \in F\}
     \end{aligned}
     $$
     이다.
5. (마지막 상태) $P_{u,n}(\{\omega \in \Omega_n : \omega(n) = j\}) = (uP^n)_j$이다. 특히 $P_{i,n}(\{\omega \in \Omega_n : \omega(n) = j\}) = (P^n)_{i,j}$이다.
:::

:::english
Transition matrices, probability vectors, states, and the abbreviated entries $u_j$ and $(uP)_j$ are as in the entry on probability vectors and transition matrices; matrix products and the powers $P^n$ are as usual. $\{0, \dots, n\}$, $n$-step paths, $\Omega_n$, $\Omega_n(i, j)$ and the product $\theta_A$ along a path are as in the entry on matrix powers as sums over paths. Discrete probability spaces, events, probabilities and expectations are as in the discrete probability course. Below, $r$ is a natural number, $P$ is an $r \times r$ transition matrix, $u$ is a $1 \times r$ probability vector, and $n$ is a nonnegative integer.

**Path space.** For $\omega \in \Omega_n$ put
$$
\begin{aligned}
&m_{u,n}(\omega) = u_{\omega(0)} \, \theta_P(\omega) \\
&\quad = u_{\omega(0)} \, p_{\omega(0), \omega(1)} \\
&\qquad \cdots p_{\omega(n-1), \omega(n)}.
\end{aligned}
$$
By (1) below, $(\Omega_n, m_{u,n})$ is a discrete probability space, called the **$n$-step path space** with initial distribution $u$ and transition matrix $P$. Its probability is written $P_{u,n}$ and its expectation $\mathbb{E}_{u,n}$. In this course $P$ is the letter for transition matrices, so probabilities always carry subscripts to tell them apart from the matrix $P$.

**Probability vector concentrated at a state.** For a state $i$, the $1 \times r$ matrix whose $i$th entry is $1$ and whose other entries are $0$ is called the **probability vector concentrated at $i$** (it is a probability vector by (1)(i)). When $u$ is the probability vector concentrated at $i$ we write $m_{i,n}$, $P_{i,n}$, $\mathbb{E}_{i,n}$ for $m_{u,n}$, $P_{u,n}$, $\mathbb{E}_{u,n}$.

**The path seen from time $a$.** For an integer $a$ with $0 \le a \le n$ and $\omega \in \Omega_n$, the $(n - a)$-step path whose value at each integer $s$ with $0 \le s \le n - a$ is $\omega(a + s)$ is written $\operatorname{sh}_a \omega$ and called **$\omega$ seen from time $a$**. The value is defined because $a + s \in \{0, \dots, n\}$ when $0 \le s \le n - a$.

The following hold. Below, $i$ and $j$ are states.

1. (Discrete probability space)
   - (i) The probability vector concentrated at $i$ is a probability vector.
   - (ii) $m_{u,n}(\omega) \ge 0$ for every $\omega \in \Omega_n$, and $\sum_{\omega \in \Omega_n} m_{u,n}(\omega) = 1$. Hence $(\Omega_n, m_{u,n})$ is a discrete probability space whose sample space has $r^{n+1}$ elements, and for every event $E$ the probability $P_{u,n}(E)$ is the finite sum $\sum_{\omega \in E} m_{u,n}(\omega)$.
   - (iii) $m_{u,0}(\omega) = u_{\omega(0)}$. $m_{i,n}(\omega)$ equals $\theta_P(\omega)$ if $\omega(0) = i$ and $0$ if $\omega(0) \ne i$. $P_{i,n}(\{\omega \in \Omega_n : \omega(0) = i\}) = 1$.
2. (Splitting by the initial state) For every event $E \subseteq \Omega_n$,
   $$
   \begin{aligned}
   &P_{u,n}(E) \\
   &\quad = u_1 P_{1,n}(E) + \cdots \\
   &\qquad + u_r P_{r,n}(E).
   \end{aligned}
   $$
3. (Consistency of marginals) For an integer $k$ with $0 \le k \le n$:
   - (i) For every $\alpha \in \Omega_k$,
     $$
     \begin{aligned}
     &P_{u,n}(\{\omega \in \Omega_n : \\
     &\qquad \omega|_{\{0, \dots, k\}} = \alpha\}) \\
     &\quad = m_{u,k}(\alpha).
     \end{aligned}
     $$
   - (ii) For every $E \subseteq \Omega_k$,
     $$
     \begin{aligned}
     &P_{u,n}(\{\omega \in \Omega_n : \\
     &\qquad \omega|_{\{0, \dots, k\}} \in E\}) \\
     &\quad = P_{u,k}(E).
     \end{aligned}
     $$
4. (Cutting at time $a$) For an integer $a$ with $0 \le a \le n$:
   - (i) The function sending $\omega$ to the pair $(\omega|_{\{0, \dots, a\}}, \operatorname{sh}_a \omega)$ is a bijection from $\{\omega \in \Omega_n : \omega(a) = i\}$ onto $\{\alpha \in \Omega_a : \alpha(a) = i\} \times \{\beta \in \Omega_{n-a} : \beta(0) = i\}$.
   - (ii) For every $r \times r$ matrix $A$ and $\omega \in \Omega_n$, $\theta_A(\omega) = \theta_A(\omega|_{\{0, \dots, a\}}) \, \theta_A(\operatorname{sh}_a \omega)$. Hence if $\omega(a) = i$, then
     $$
     \begin{aligned}
     &m_{u,n}(\omega) \\
     &\quad = m_{u,a}(\omega|_{\{0, \dots, a\}}) \\
     &\qquad \cdot m_{i,n-a}(\operatorname{sh}_a \omega).
     \end{aligned}
     $$
   - (iii) If every element $\alpha$ of $E \subseteq \Omega_a$ satisfies $\alpha(a) = i$ and $F \subseteq \Omega_{n-a}$, then
     $$
     \begin{aligned}
     &P_{u,n}(G) \\
     &\quad = P_{u,a}(E) \, P_{i,n-a}(F), \\
     &G = \{\omega \in \Omega_n : \\
     &\qquad \omega|_{\{0, \dots, a\}} \in E, \\
     &\qquad \operatorname{sh}_a \omega \in F\}.
     \end{aligned}
     $$
5. (The last state) $P_{u,n}(\{\omega \in \Omega_n : \omega(n) = j\}) = (uP^n)_j$. In particular $P_{i,n}(\{\omega \in \Omega_n : \omega(n) = j\}) = (P^n)_{i,j}$.
:::

## 직관

전이행렬 $P$로 움직이는 과정을 $n$단계 동안 지켜보면, 일어날 수 있는 결과는 시각 $0, 1, \dots, n$의 상태를 차례로 적은 $n$단계 경로 하나입니다. 그 경로의 확률은 처음 상태에 있을 확률 $u_{\omega(0)}$에, 한 단계마다 그 단계의 전이확률을 곱한 값으로 정합니다. 출처가 "나무와 나무 측도"로 그리는 것을 경로 전체의 집합 위의 이산 확률공간으로 적은 것입니다. 이것이 이산 확률공간이라는 것((1))은, 처음 상태가 $i$인 경로의 곱을 모두 더하면 $1$이라는 행렬의 거듭제곱과 경로의 합 항목의 (5)에서 나옵니다.

이 공간의 쓸모는 두 성질에 있습니다. 하나는 주변 일치((3))입니다. $n$단계까지 지켜본 공간에서 앞의 $k$단계에 대한 사건의 확률은 처음부터 $k$단계만 지켜본 공간에서의 확률과 같습니다. 뒤에 무슨 일이 일어나든 행의 합이 $1$이어서 그 가지들의 확률이 모두 더해져 사라지기 때문입니다. 그래서 "몇 단계까지의 공간에서 계산하는가"는 사건이 정해지는 시각 이후라면 아무래도 좋습니다.

다른 하나는 자르기((4))입니다. 시각 $a$에 상태 $i$에 있는 경로는 $i$에서 끝나는 앞부분과 $i$에서 시작하는 뒷부분으로 남김없이 나뉘고, 경로의 확률은 앞부분의 확률과 "$i$에서 새로 시작한" 뒷부분의 확률의 곱입니다. 앞부분에 대한 조건과 뒷부분에 대한 조건이 함께 일어날 확률이 두 확률의 곱이 되는 것은 이 때문입니다. 다만 앞부분의 사건이 시각 $a$의 상태를 하나로 정해야 합니다. 시각 $a$에 여러 상태가 섞여 있으면 뒷부분이 어느 상태에서 시작하는지 정해지지 않아 곱이 되지 않을 수 있습니다(반례).

## 증명

:::idea
(1)과 (5)는 경로를 처음 상태로 나누어 더하고 행렬의 거듭제곱과 경로의 합 항목의 (3), (5)를 쓴다. (4)는 경로를 시각 $a$에서 잘랐다가 다시 잇는 것이 서로 역이라는 것과, 실수의 열의 곱을 두 열의 곱으로 나누는 것에서 나온다. (3)은 (4)에서 뒷부분을 아무것이나 허락한 경우이다.
:::

:::proof
유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 번호로 인용하고, 행렬의 거듭제곱과 경로의 합 항목은 [[matrix-power-as-path-sum|경로의 합]]으로 줄여 부른다. 상태 $l$에 대하여 $\{\omega \in \Omega_n : \omega(0) = l\}$을 $S_l$로 쓴다.

**(1)의 증명.** (i) $i$에 몰린 확률벡터 $e$의 성분은 $0$ 이상이다. 그 성분의 합은 유한집합 위의 합의 (2)의 (ii)에 의해 $\sum_{j \in \{1, \dots, r\}} e_j$이고, 그 항목의 (5)의 (ii)로 $\{i\}$와 나머지로 나누면 그 항목의 (1)의 (iii)에 의해 $e_i = 1$과 모든 항이 $0$인 합 $0$(그 항목의 (4)의 (iv))의 합 $1$이다.

(ii) $\Omega_n$은 [[matrix-power-as-path-sum|경로의 합]]의 (1)의 (i)에 의해 원소가 $r^{n+1}$개인 유한집합이고, 유한집합은 [[countably-infinite-set|가산]]이다. $u_{\omega(0)} \ge 0$이고 경로의 합의 (5)의 (i)에 의해 $\theta_P(\omega) \ge 0$이므로 $m_{u,n}(\omega) \ge 0$이다([[order-properties-of-reals|실수의 순서의 성질]]의 (4)의 (iv)). $\omega$에 $\omega(0)$을 대응시키는 함수로 $\Omega_n$을 조각 $S_1, \dots, S_r$로 나누면 유한집합 위의 합의 (6)에 의해
$$
\begin{aligned}
&\sum_{\omega \in \Omega_n} m_{u,n}(\omega) \\
&\quad = \sum_{l \in \{1, \dots, r\}} \sum_{\omega \in S_l} u_l \, \theta_P(\omega)
\end{aligned}
$$
이고, 안쪽 합은 (4)의 (i)과 경로의 합의 (5)의 (ii)에 의해 $u_l \cdot 1 = u_l$이다. 바깥 합은 (2)의 (ii)에 의해 $u_1 + \cdots + u_r = 1$이다. [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 $(\Omega_n, m_{u,n})$은 이산 확률공간이고 $P_{u,n}(E)$는 유한 합이다.

(iii) $n = 0$이면 $\theta_P(\omega)$는 빈 곱이므로 $1$이다([[finite-product-of-reals|실수의 유한 곱]]의 정의). $u$가 $i$에 몰린 확률벡터이면 $u_{\omega(0)}$은 $\omega(0) = i$일 때 $1$, 아닐 때 $0$이다. 그러면 $P_{i,n}(S_i) = \sum_{\omega \in S_i} \theta_P(\omega) = 1$이다(경로의 합의 (5)의 (ii)).

**(2)의 증명.** $\omega \in \Omega_n$을 고정하면 이 항목의 (1)의 (iii)에 의해 $l \ne \omega(0)$인 $l$에서 $u_l m_{l,n}(\omega) = 0$이고 $l = \omega(0)$에서 $u_l m_{l,n}(\omega) = u_{\omega(0)} \theta_P(\omega) = m_{u,n}(\omega)$이다. 유한집합 위의 합의 (5)의 (ii), (1)의 (iii), (4)의 (iv)로 합을 $\{\omega(0)\}$와 나머지로 나누면
$$
m_{u,n}(\omega) = \sum_{l \in \{1, \dots, r\}} u_l \, m_{l,n}(\omega)
$$
이다. 이것을 $\omega \in E$에 대해 더하고 유한집합 위의 합의 (7)로 합의 순서를 바꾼 뒤 (4)의 (i)로 $u_l$을 밖으로 내면 $P_{u,n}(E) = \sum_{l \in \{1, \dots, r\}} u_l P_{l,n}(E)$이고, (2)의 (ii)에 의해 이것은 $u_1 P_{1,n}(E) + \cdots + u_r P_{r,n}(E)$이다.

**(4)의 증명.** 함수를 $\Phi$라 하자. $\omega(a) = i$이면 $\omega|_{\{0, \dots, a\}}$의 $a$에서의 값과 $\operatorname{sh}_a \omega$의 $0$에서의 값은 모두 $\omega(a) = i$이므로 $\Phi(\omega)$는 공역에 든다.

(i) 단사: $\Phi(\omega) = \Phi(\omega')$이면 $0 \le t \le a$에서 $\omega(t) = \omega'(t)$이고, $a \le t \le n$에서 $s = t - a$로 두면 $\omega(t) = (\operatorname{sh}_a \omega)(s) = (\operatorname{sh}_a \omega')(s) = \omega'(t)$이므로 $\omega = \omega'$이다. 전사: $\alpha(a) = i = \beta(0)$인 $\alpha \in \Omega_a$, $\beta \in \Omega_{n-a}$가 주어지면, $t \in \{0, \dots, n\}$에서 $t \le a$일 때 $\alpha(t)$, $t \ge a$일 때 $\beta(t - a)$를 값으로 하는 함수 $\omega$를 정한다. $t = a$에서는 두 값이 $\alpha(a) = \beta(0)$으로 같으므로 $\omega$는 함수이고 $\omega(a) = i$이며, 정의에 의해 $\omega|_{\{0, \dots, a\}} = \alpha$, $\operatorname{sh}_a \omega = \beta$이다.

(ii) $\theta_A(\omega)$는 $t$번째 항이 $c_t = a_{\omega(t-1), \omega(t)}$인 길이 $n$인 실수의 열의 곱이다. $1 \le t \le a$이면 $c_t$는 $\omega|_{\{0, \dots, a\}}$의 $t$번째 단계의 성분이고, $1 \le s \le n - a$이면 $c_{a+s} = a_{\omega(a+s-1), \omega(a+s)}$는 $\operatorname{sh}_a \omega$의 $s$번째 단계의 성분이다. 따라서 이 열은 $\theta_A(\omega|_{\{0, \dots, a\}})$의 길이 $a$인 열 뒤에 $\theta_A(\operatorname{sh}_a \omega)$의 길이 $n - a$인 열을 이어 붙인 것이고, [[finite-product-of-reals|실수의 유한 곱]]의 (2)에 의해 등식이 성립한다($a = 0$이나 $a = n$이면 한쪽이 빈 곱 $1$이다). $\omega(a) = i$이면 $(\omega|_{\{0, \dots, a\}})(0) = \omega(0)$이고 $(\operatorname{sh}_a \omega)(0) = i$이므로 (1)의 (iii)에 의해 $m_{i,n-a}(\operatorname{sh}_a \omega) = \theta_P(\operatorname{sh}_a \omega)$이고
$$
\begin{aligned}
&m_{u,n}(\omega) \\
&\quad = u_{\omega(0)} \, \theta_P(\omega|_{\{0, \dots, a\}}) \\
&\qquad \cdot \theta_P(\operatorname{sh}_a \omega) \\
&\quad = m_{u,a}(\omega|_{\{0, \dots, a\}}) \\
&\qquad \cdot m_{i,n-a}(\operatorname{sh}_a \omega)
\end{aligned}
$$
이다.

(iii) $\omega \in G$이면 $\omega(a) = (\omega|_{\{0, \dots, a\}})(a) = i$이다. $F_i = \{\beta \in F : \beta(0) = i\}$로 두면, (i)의 전단사 $\Phi$는 $G$를 $E \times F_i$ 위로 보낸다. $\omega \in G$이면 $\Phi(\omega) \in E \times F_i$이고, 거꾸로 $(\alpha, \beta) \in E \times F_i$이면 $\Phi(\omega) = (\alpha, \beta)$인 $\omega$는 $\omega|_{\{0, \dots, a\}} = \alpha \in E$, $\operatorname{sh}_a \omega = \beta \in F$이므로 $G$에 들기 때문이다. 유한집합 위의 합의 (3)을 $\Phi$의 역함수의 $E \times F_i$로의 제한에 쓰고 (ii)와 (8)을 쓰면
$$
\begin{aligned}
&P_{u,n}(G) \\
&\ = \sum_{(\alpha, \beta) \in E \times F_i} m_{u,a}(\alpha) \, m_{i,n-a}(\beta) \\
&\ = \Bigl( \sum_{\alpha \in E} m_{u,a}(\alpha) \Bigr) \\
&\qquad \cdot \Bigl( \sum_{\beta \in F_i} m_{i,n-a}(\beta) \Bigr)
\end{aligned}
$$
이다. 첫째 괄호는 $P_{u,a}(E)$이다. $\beta \in F - F_i$이면 (1)의 (iii)에 의해 $m_{i,n-a}(\beta) = 0$이므로 유한집합 위의 합의 (5)의 (iii)에 의해 둘째 괄호는 $P_{i,n-a}(F)$이다.

**(3)의 증명.** (i) $a = k$, $i = \alpha(k)$, $E = \{\alpha\}$, $F = \Omega_{n-k}$로 두면 (4)의 (iii)의 $G$는 $\{\omega \in \Omega_n : \omega|_{\{0, \dots, k\}} = \alpha\}$이다. 따라서 그 확률은 $P_{u,k}(\{\alpha\}) \, P_{i,n-k}(\Omega_{n-k}) = m_{u,k}(\alpha) \cdot 1$이다([[discrete-probability-space|이산 확률공간]]의 (1)).

(ii) $H = \{\omega \in \Omega_n : \omega|_{\{0, \dots, k\}} \in E\}$를 $\omega$에 $\omega|_{\{0, \dots, k\}} \in E$를 대응시키는 함수로 $E$의 원소마다의 조각으로 나누면, 유한집합 위의 합의 (6)과 (i)에 의해 $P_{u,n}(H) = \sum_{\alpha \in E} m_{u,k}(\alpha) = P_{u,k}(E)$이다.

**(5)의 증명.** $B = \{\omega \in \Omega_n : \omega(n) = j\}$를 $\omega$에 $\omega(0)$을 대응시키는 함수로 나누면 $l$의 조각은 $\Omega_n(l, j)$이다. 유한집합 위의 합의 (6), (4)의 (i)과 경로의 합의 (3)에 의해
$$
\begin{aligned}
&P_{u,n}(B) \\
&\quad = \sum_{l \in \{1, \dots, r\}} u_l \sum_{\omega \in \Omega_n(l, j)} \theta_P(\omega) \\
&\quad = \sum_{l \in \{1, \dots, r\}} u_l \, (P^n)_{l,j}
\end{aligned}
$$
이다. 유한집합 위의 합의 (2)의 (ii)와 [[matrix-product|행렬의 곱]]의 (2)에 의해 이것은 $(uP^n)_j$이다. $u$가 $i$에 몰린 확률벡터이면 $l \ne i$인 항이 $0$이므로 (2)의 증명과 같은 방법으로 이 합은 $(P^n)_{i,j}$이다.
:::

## 예시와 반례

:::example[두 상태 경로 공간의 여덟 경로]
$r = 2$, $P = \begin{pmatrix} \tfrac{3}{4} & \tfrac{1}{4} \\ \tfrac{1}{2} & \tfrac{1}{2} \end{pmatrix}$, $u = \bigl(\tfrac{1}{3}, \tfrac{2}{3}\bigr)$, $n = 2$라 합시다. 경로를 시각 $0, 1, 2$의 상태를 차례로 적어 나타내면 $\Omega_2$의 여덟 경로의 확률은 $48$을 분모로 하여 다음과 같습니다.

| 경로 | 111 | 112 | 121 | 122 | 211 | 212 | 221 | 222 |
|---|---|---|---|---|---|---|---|---|
| $48 \, m_{u,2}$ | 9 | 3 | 2 | 2 | 12 | 4 | 8 | 8 |

예를 들어 경로 $1, 2, 1$의 확률은 $\tfrac{1}{3} \cdot \tfrac{1}{4} \cdot \tfrac{1}{2} = \tfrac{1}{24} = \tfrac{2}{48}$입니다. 모두 더하면 $\tfrac{48}{48} = 1$입니다((1)). 시각 $0$에 $1$, 시각 $1$에 $2$인 사건은 경로 $1, 2, 1$과 $1, 2, 2$로 이루어져 확률이 $\tfrac{4}{48} = \tfrac{1}{12}$이고, 이것은 $1$단계 경로 공간에서의 $m_{u,1} = u_1 p_{1,2} = \tfrac{1}{3} \cdot \tfrac{1}{4}$과 같습니다((3)). 시각 $2$에 상태 $1$에 있을 확률은 $\tfrac{9 + 2 + 12 + 8}{48} = \tfrac{31}{48}$이고, $uP = \bigl(\tfrac{7}{12}, \tfrac{5}{12}\bigr)$, $uP^2 = \bigl(\tfrac{31}{48}, \tfrac{17}{48}\bigr)$이므로 (5)와 맞습니다.
:::

:::counterexample[시각 a 의 상태가 하나로 정해지지 않은 사건]
(4)의 (iii)에서 $E$의 원소가 모두 시각 $a$에 같은 상태 $i$에 있어야 한다는 가정은 뺄 수 없습니다. 위 예에서 $a = 1$로 두고 $E = \{\alpha \in \Omega_1 : \alpha(0) = 1\}$(시각 $1$의 상태는 정하지 않는다), $F = \{\beta \in \Omega_1 : \beta(1) = 1\}$이라 하면 $G$는 시각 $0$과 $2$에 상태 $1$인 경로 $1, 1, 1$과 $1, 2, 1$로 이루어지고 $P_{u,2}(G) = \tfrac{11}{48}$입니다. 그런데 $P_{u,1}(E) = \tfrac{1}{3}$이고 $P_{1,1}(F) = \tfrac{3}{4}$, $P_{2,1}(F) = \tfrac{1}{2}$이어서 곱은 $\tfrac{12}{48}$이나 $\tfrac{8}{48}$이고 어느 쪽도 $\tfrac{11}{48}$이 아닙니다.
:::

## 확인 질문

:::check[n = 0 이면 경로 공간은 무엇인가?]
$\Omega_0$의 원소는 $0$에서의 값 하나로 정해지는 함수이므로 상태와 하나씩 대응하고, (1)의 (iii)에 의해 그 확률은 $m_{u,0}(\omega) = u_{\omega(0)}$입니다. 곧 상태 위에 확률벡터 $u$의 성분을 확률로 준 공간이고, 전이행렬은 쓰이지 않습니다.
:::

:::check[r = 1 이면 경로 공간은 무엇인가?]
상태가 $1$ 하나뿐이므로 $\Omega_n$은 모든 시각에 $1$인 경로 하나만 갖고, 전이행렬과 확률벡터는 $I_1$뿐입니다([[stochastic-matrix|확률벡터와 전이행렬]]의 (6)). 그 경로의 확률은 $1 \cdot 1 \cdots 1 = 1$입니다.
:::
