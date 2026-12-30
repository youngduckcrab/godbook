---
title: 비율행렬과 전이 반군
title_en: Rate Matrices and Transition Semigroups
aliases: [비율행렬, 생성행렬, 전이 반군, 균등화, 균등화 상수, 떠나는 비율, rate matrix, Q-matrix, generator, transition semigroup, uniformization]
kind: definition
field: probability
msc: ["60J27", "60J35"]
level: undergrad
summary: "상태마다 떠나는 비율이 고르게 유계인 비율행렬에서, 포아송분포로 단계 수를 섞어 연속시간의 전이확률을 정한다. 이 전이확률이 반군을 이루고 섞는 비율에 관계없음을 보이며, 작은 시간에서의 어림과 갈 수 있는 상태, 상태가 둘이거나 유한 개인 경우의 식을 구한다."
requires: [markov-chain-on-countable-states, communicating-classes, poisson-distribution, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, binomial-coefficient, binomial-theorem, exponential-power-series, laws-of-exponential-function, stochastic-matrix, matrix-exponential, properties-of-matrix-exponential]
proof: full
sources:
  - ref: berglund-processus-aleatoires
    loc: "6장, Exemple 6.0.1 (p.83), Proposition 6.1.1 (p.84), Exemple 6.2.3 (p.87), Exemple 6.2.5 (p.88)"
    checked: original
    note: "Exemple 6.0.1 은 이산시간 연쇄를 포아송 과정의 횟수만큼 진행시킨 과정과 그 전이확률의 식 (6.0.4)를, Exemple 6.2.3 은 그 생성행렬 L = λ(P − I)를 적는다. 이 항목은 거꾸로 유계인 비율행렬에서 출발해 이 식을 전이확률의 정의로 삼는다. (2)의 덧셈 등식은 Proposition 6.1.1 이 과정의 마르코프 성질에서 얻는다. (5)의 (i)은 Exemple 6.2.5 의 식이고, 출처는 행렬의 거듭제곱으로 계산한다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "5.2절, Definition 5.2.2, Theorem 5.2.3 (p.69), Definition 5.2.4 (pp.69–70), Example 5.2.6 (p.71)"
    checked: original
    note: "Theorem 5.2.3 이 (2)의 세 성질이고, Definition 5.2.4 는 (3)과 같은 꼴의 작은 시간의 어림을 생성행렬의 뜻으로 삼는다. 출처는 그 대목의 유도를 'purely formal (i.e., not rigorous)'라 적는다. 이 항목의 (3)은 정의가 아니라 증명한 어림이다. Example 5.2.6 은 (5)의 (i)과 같은 두 상태의 연쇄를 생성행렬의 고유벡터 분해로 계산한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-29
---

:::statement
전이함수 $p$, $n$단계 전이확률 $p_n$, $\nu p$, $pf$, 분포는 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 것이고, $i \to j$와 기약은 [[communicating-classes|서로 오가는 상태의 류]]의 것이다. 포아송분포 $\psi_a(n) = \exp(-a)\,a^n/n!$($a \ge 0$)은 [[poisson-distribution|포아송분포]], 집합 위의 합은 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]과 [[absolutely-summable-function|절대합가능한 함수와 그 합]]의 것이다. $S$는 공집합이 아닌 가산집합이고, $\delta(i, i) = 1$, $i \ne j$이면 $\delta(i, j) = 0$으로 쓴다. $\delta = p_0$이다.

**비율행렬.** 함수 $q : S \times S \to \mathbb{R}$가 다음을 만족할 때 $q$를 $S$ 위의 **비율행렬**(rate matrix)이라 한다. 생성행렬이라고도 한다.

- $i \ne j$이면 $q(i, j) \ge 0$이다.
- 모든 $i \in S$에서 $\sum_{j \in S - \{i\}} q(i, j) \le C$인 실수 $C$가 있다.
- 모든 $i \in S$에서 $q(i, i) = -\sum_{j \in S - \{i\}} q(i, j)$이다.

$i \ne j$일 때 $q(i, j)$를 $i$에서 $j$로 옮기는 **비율**, $q_i = -q(i, i) \ge 0$을 $i$를 **떠나는 비율**이라 한다. 둘째 조건, 곧 떠나는 비율이 위로 유계라는 조건은 이 강의의 약속이다. 이 조건이 없는 $q$는 다루지 않는다.

**균등화.** 모든 $i$에서 $q_i \le c$인 양의 실수 $c$를 $q$의 **균등화 상수**라 하고,
$$
R^{(c)}(i, j) = \delta(i, j) + \frac{q(i, j)}{c}
$$
로 쓴다. 아래 (1)에 의해 $R^{(c)}$는 전이함수이다. 연속시간의 연쇄를 전이함수가 $R^{(c)}$인 연쇄로 바꾸어 다루는 일을 **균등화**(uniformization)라 한다.

**전이 반군.** $c$가 $q$의 균등화 상수이고 $t \ge 0$이 실수일 때
$$
\Pi_t(i, j) = \sum_{n=0}^{\infty} \psi_{ct}(n)\,R^{(c)}_n(i, j)
$$
로 둔다. 아래 (1)에 의해 $\Pi_t$는 $c$를 고르는 방법에 관계없는 전이함수이다. $(\Pi_t)_{t \ge 0}$을 $q$의 **전이 반군**(transition semigroup)이라 한다. $\nu \Pi_t$, $\Pi_t f$는 전이함수의 것과 같이 쓴다.

다음이 성립한다. $c$는 $q$의 균등화 상수이고 $s$, $t$는 $0$ 이상인 실수, $i, j \in S$이다.

1. (정해진다)
   - (i) $R^{(c)}$와 $\Pi_t$는 전이함수이다. 거꾸로 $p$가 $S$ 위의 전이함수이고 $\lambda > 0$이면 $q = \lambda(p - \delta)$는 비율행렬이고, $\lambda$는 그 균등화 상수이며 $R^{(\lambda)} = p$이다.
   - (ii) $c'$도 $q$의 균등화 상수이면 $R^{(c')}$로 정한 $\Pi_t$는 $R^{(c)}$로 정한 것과 같다.
2. (반군) $\Pi_0 = \delta$이고
   $$
   \Pi_{s+t}(i, j) = \sum_{k \in S} \Pi_s(i, k)\,\Pi_t(k, j)
   $$
   이다.
3. (작은 시간) $\Pi_t(i, i) \ge \exp(-ct)$이고
   $$
   \begin{aligned}
   &\sum_{j \in S} |\Pi_t(i, j) - \delta(i, j) - t\,q(i, j)| \\
   &\quad \le 2(ct)^2
   \end{aligned}
   $$
   이다.
4. (갈 수 있는 상태) $t > 0$이라 하자. 다음 셋은 서로 동치이다.
   - (i) $\Pi_t(i, j) > 0$이다.
   - (ii) $R^{(c)}$에 대하여 $i \to j$이다.
   - (iii) $i = j$이거나, $u(0) = i$, $u(n) = j$이고 $1 \le l \le n$이면 $u(l-1) \ne u(l)$, $q(u(l-1), u(l)) > 0$인 자연수 $n$과 $u : \{0, \dots, n\} \to S$가 있다.

   (iii)에는 $c$도 $t$도 나오지 않는다. 모든 $i, j \in S$에서 (iii)이 성립할 때 비율행렬 $q$를 **기약**이라 한다. 곧 $q$가 기약인 것은 정확히 $R^{(c)}$가 기약일 때이다.
5. (보기)
   - (i) (두 상태) $S = \{0, 1\}$, $q(0, 1) = \alpha \ge 0$, $q(1, 0) = \beta \ge 0$, $\alpha + \beta > 0$이면
     $$
     \begin{aligned}
     &\Pi_t(0, 1) \\
     &\ = \frac{\alpha}{\alpha + \beta}\bigl(1 - e^{-(\alpha + \beta)t}\bigr), \\
     &\Pi_t(1, 0) \\
     &\ = \frac{\beta}{\alpha + \beta}\bigl(1 - e^{-(\alpha + \beta)t}\bigr)
     \end{aligned}
     $$
     이다. 여기서 $e^x = \exp(x)$이다.
   - (ii) (한 칸씩 늘기) $S = \mathbb{Z}_{\ge 0}$, $\lambda > 0$이고 모든 $n$에서 $q(n, n+1) = \lambda$, $q(n, n) = -\lambda$이며 나머지 $q(n, m)$은 $0$이면, $j \ge i$일 때 $\Pi_t(i, j) = \psi_{\lambda t}(j - i)$이고 $j < i$일 때 $\Pi_t(i, j) = 0$이다.
   - (iii) (상태가 유한 개일 때) $S = \{1, \dots, r\}$이고 $(i, j)$ 성분이 $q(i, j)$인 행렬을 $Q$라 하면, $\Pi_t(i, j)$는 [[matrix-exponential|행렬 지수]] $\exp(tQ)$의 $(i, j)$ 성분이다.
:::

:::english
The transition function $p$, the $n$-step transition probabilities $p_n$, $\nu p$, $pf$ and distributions are as in the entry on Markov chains on countably many states; $i \to j$ and irreducibility are as in the entry on communicating classes. The Poisson distribution $\psi_a(n) = \exp(-a)\,a^n/n!$ ($a \ge 0$) is as in the entry on the Poisson distribution, and sums over sets are as in the entries on sums of nonnegative terms over a set and on absolutely summable functions. $S$ is a nonempty countable set, and we write $\delta(i, i) = 1$ and $\delta(i, j) = 0$ for $i \ne j$. Thus $\delta = p_0$.

**Rate matrices.** A function $q : S \times S \to \mathbb{R}$ is called a **rate matrix** on $S$ if it satisfies the following. It is also called a generator matrix.

- $q(i, j) \ge 0$ for $i \ne j$.
- There is a real number $C$ with $\sum_{j \in S - \{i\}} q(i, j) \le C$ for all $i \in S$.
- $q(i, i) = -\sum_{j \in S - \{i\}} q(i, j)$ for all $i \in S$.

For $i \ne j$ we call $q(i, j)$ the **rate** of moving from $i$ to $j$, and $q_i = -q(i, i) \ge 0$ the **rate of leaving** $i$. The second condition, that the rates of leaving are bounded above, is a convention of this course. We do not treat functions $q$ without it.

**Uniformization.** A positive real number $c$ with $q_i \le c$ for all $i$ is called a **uniformization constant** of $q$, and we write
$$
R^{(c)}(i, j) = \delta(i, j) + \frac{q(i, j)}{c}.
$$
By (1) below, $R^{(c)}$ is a transition function. Treating a continuous-time chain through the chain with transition function $R^{(c)}$ is called **uniformization**.

**Transition semigroups.** If $c$ is a uniformization constant of $q$ and $t \ge 0$ is a real number, put
$$
\Pi_t(i, j) = \sum_{n=0}^{\infty} \psi_{ct}(n)\,R^{(c)}_n(i, j).
$$
By (1) below, $\Pi_t$ is a transition function that does not depend on the choice of $c$. We call $(\Pi_t)_{t \ge 0}$ the **transition semigroup** of $q$. We write $\nu \Pi_t$ and $\Pi_t f$ as for transition functions.

The following hold. Here $c$ is a uniformization constant of $q$, $s$ and $t$ are nonnegative real numbers and $i, j \in S$.

1. (Well defined)
   - (i) $R^{(c)}$ and $\Pi_t$ are transition functions. Conversely, if $p$ is a transition function on $S$ and $\lambda > 0$, then $q = \lambda(p - \delta)$ is a rate matrix, $\lambda$ is a uniformization constant of it and $R^{(\lambda)} = p$.
   - (ii) If $c'$ is also a uniformization constant of $q$, then $\Pi_t$ defined with $R^{(c')}$ is the same as $\Pi_t$ defined with $R^{(c)}$.
2. (Semigroup) $\Pi_0 = \delta$ and
   $$
   \Pi_{s+t}(i, j) = \sum_{k \in S} \Pi_s(i, k)\,\Pi_t(k, j).
   $$
3. (Small times) $\Pi_t(i, i) \ge \exp(-ct)$ and
   $$
   \begin{aligned}
   &\sum_{j \in S} |\Pi_t(i, j) - \delta(i, j) - t\,q(i, j)| \\
   &\quad \le 2(ct)^2.
   \end{aligned}
   $$
4. (Accessible states) Let $t > 0$. The following three are equivalent.
   - (i) $\Pi_t(i, j) > 0$.
   - (ii) $i \to j$ with respect to $R^{(c)}$.
   - (iii) $i = j$, or there are a natural number $n$ and $u : \{0, \dots, n\} \to S$ with $u(0) = i$, $u(n) = j$ and, for $1 \le l \le n$, $u(l-1) \ne u(l)$ and $q(u(l-1), u(l)) > 0$.

   Neither $c$ nor $t$ occurs in (iii). The rate matrix $q$ is called **irreducible** if (iii) holds for all $i, j \in S$. Thus $q$ is irreducible if and only if $R^{(c)}$ is irreducible.
5. (Examples)
   - (i) (Two states) If $S = \{0, 1\}$, $q(0, 1) = \alpha \ge 0$, $q(1, 0) = \beta \ge 0$ and $\alpha + \beta > 0$, then
     $$
     \begin{aligned}
     &\Pi_t(0, 1) \\
     &\ = \frac{\alpha}{\alpha + \beta}\bigl(1 - e^{-(\alpha + \beta)t}\bigr), \\
     &\Pi_t(1, 0) \\
     &\ = \frac{\beta}{\alpha + \beta}\bigl(1 - e^{-(\alpha + \beta)t}\bigr).
     \end{aligned}
     $$
     Here $e^x = \exp(x)$.
   - (ii) (Growing one step at a time) Let $S = \mathbb{Z}_{\ge 0}$ and $\lambda > 0$, and let $q(n, n+1) = \lambda$ and $q(n, n) = -\lambda$ for all $n$, all other $q(n, m)$ being $0$. Then $\Pi_t(i, j) = \psi_{\lambda t}(j - i)$ for $j \ge i$ and $\Pi_t(i, j) = 0$ for $j < i$.
   - (iii) (Finitely many states) If $S = \{1, \dots, r\}$ and $Q$ is the matrix with $(i, j)$ entry $q(i, j)$, then $\Pi_t(i, j)$ is the $(i, j)$ entry of the matrix exponential $\exp(tQ)$.
:::

## 직관

시간이 한 걸음씩 가는 연쇄는 한 걸음의 전이확률 하나로 정해집니다. 시간이 연속으로 흐르면 "한 걸음"이 없습니다. 시간 $t$ 동안의 전이확률을 $t$마다 따로 주어야 하는데, 이들은 서로 맞물려 있어서 아무렇게나 줄 수 없습니다. 대신 순간의 움직임을 줍니다. $q(i, j)$는 $i$에 있을 때 단위 시간에 $j$로 옮기려 드는 정도이고, 아주 짧은 시간 $t$ 동안 $j$로 옮길 확률이 거의 $t\,q(i, j)$라는 뜻입니다. (3)이 이 말을 정확히 적은 것입니다.

비율에서 전이확률을 만드는 데에는 종소리를 빌립니다. 비율이 $c$인 포아송 과정처럼 종이 울리고, 종이 울릴 때마다 연쇄가 $R^{(c)}$에 따라 한 걸음 움직인다고 합시다. 시간 $t$ 동안 종은 $n$번 울릴 확률이 $\psi_{ct}(n)$이므로, 단계 수가 $n$인 전이확률을 이 확률로 섞으면 $\Pi_t$가 됩니다. 떠나는 비율이 상태마다 다른데 종은 같은 비율로 울리는 것이 이상해 보이지만, 떠나는 비율이 작은 상태에서는 종이 울려도 제자리에 있을 확률이 큽니다. $R^{(c)}(i, i) = 1 - q_i/c$가 그 몫입니다.

종을 더 자주 울려도 결과는 같습니다. 대신 헛울림이 늘어 제자리걸음이 그만큼 많아집니다. (1)의 (ii)가 이것을 말하고, 그래서 $c$는 계산의 도구일 뿐 연쇄의 성질이 아닙니다. 상태가 유한 개이면 $\Pi_t$는 행렬 지수 $\exp(tQ)$입니다. 실수에서 $\exp(at)$가 비율 $a$로 자라는 양을 나타내듯이, 행렬에서는 비율행렬이 그 자리를 맡습니다.

## 증명

:::idea
$R^{(c)}$는 전이함수이므로 $\Pi_t$는 전이함수들의 평균이다. 균등화 상수를 바꾸는 일은 종이 울릴 때마다 동전을 던져 움직일지를 정하는 일과 같고, 포아송분포를 동전으로 솎으면 다시 포아송분포라는 것이 두 정의를 같게 만든다.
:::

:::hint
(1)의 (ii)에서 $c \le c'$이면 $a = c/c'$로 두고 $R^{(c')} = (1 - a)\delta + a R^{(c)}$라고 쓴다.
:::

:::hint
(3)은 $n = 0$, $n = 1$, $n \ge 2$인 항으로 나누어 어림한다. $\delta + tq = (1 - ct)\delta + ct\,R^{(c)}$이다.
:::

:::proof
$R = R^{(c)}$로 쓴다. 항이 $0$ 이상인 합의 차례는 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (9)에 의해 바꿀 수 있다.

**(1)** (i) $q(i, i)/c = -q_i/c \ge -1$이므로 $R(i, j) \ge 0$이고, $\sum_{j} R(i, j) = 1 - \frac{q_i}{c} + \frac{1}{c}\sum_{j \ne i} q(i, j) = 1$이다. 따라서 모든 $R_n$이 전이함수이고([[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 (1)), $\sum_j \Pi_t(i, j) = \sum_n \psi_{ct}(n) \sum_j R_n(i, j) = 1$이다. 거꾸로 $q = \lambda(p - \delta)$이면 $i \ne j$에서 $q(i, j) = \lambda p(i, j) \ge 0$이고 $\sum_{j \ne i} q(i, j) = \lambda(1 - p(i, i)) = -q(i, i) \le \lambda$이며 $\delta + q/\lambda = p$이다.

(ii) $c \le c'$이라 해도 된다. $a = c/c'$, $b = 1 - a$, $R' = R^{(c')}$로 두면 $0 < a \le 1$이고 $R' = \delta + aq/c = b\,\delta + a R$이다. 모든 $n \ge 0$에서
$$
R'_n = \sum_{k=0}^{n} C(n, k)\,a^k b^{n-k} R_k
$$
이다. 여기서 $C(n, k)$는 [[binomial-coefficient|이항계수]]이다. $n = 0$이면 두 쪽이 $\delta$이고, $n$에서 성립하면
$$
\begin{aligned}
&R'_{n+1}(i, j) \\
&= b\,R'_n(i, j) + a \sum_{l \in S} R'_n(i, l)\,R(l, j)
\end{aligned}
$$
에 넣었을 때 $R_k$의 계수가 $b\,C(n, k)a^kb^{n-k} + a\,C(n, k-1)a^{k-1}b^{n-k+1}$이므로 파스칼 규칙 $C(n + 1, k) = C(n, k - 1) + C(n, k)$에 의해 $n + 1$에서도 성립한다. $k < 0$이거나 $k > n$이면 $C(n, k) = 0$이다. $0 \le k \le n$이면 $k!\,(n-k)!\,C(n, k) = n!$이므로([[binomial-coefficient|이항계수]]의 (2)와 (6)) $m = n - k$로 두면
$$
\begin{aligned}
&\sum_{n=k}^{\infty} \psi_{c't}(n)\,C(n, k)\,a^k b^{n-k} \\
&= e^{-c't}\,\frac{(ac't)^k}{k!} \sum_{m=0}^{\infty} \frac{(bc't)^m}{m!} \\
&= e^{-c't + bc't}\,\frac{(ct)^k}{k!} = \psi_{ct}(k)
\end{aligned}
$$
이다([[exponential-power-series|지수함수의 멱급수]]의 (1), $c' - bc' = c$). 따라서
$$
\begin{aligned}
&\sum_{n=0}^{\infty} \psi_{c't}(n)\,R'_n(i, j) \\
&\quad = \sum_{k=0}^{\infty} \psi_{ct}(k)\,R_k(i, j)
\end{aligned}
$$
이다.

**(2)** $\psi_0(0) = 1$이고 $n \ge 1$이면 $\psi_0(n) = 0$이므로 $\Pi_0 = R_0 = \delta$이다. $x, y \ge 0$일 때 [[binomial-theorem|이항정리]]에 의해
$$
\begin{aligned}
&\sum_{m=0}^{n} \psi_x(m)\,\psi_y(n - m) \\
&= \frac{e^{-(x+y)}}{n!} \sum_{m=0}^{n} C(n, m)\,x^m y^{n-m} \\
&= \psi_{x+y}(n)
\end{aligned} \quad (*)
$$
이다. 채프먼–콜모고로프 등식([[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 (2))과 $(*)$에 의해
$$
\begin{aligned}
&\sum_{k \in S} \Pi_s(i, k)\,\Pi_t(k, j) \\
&= \sum_{m, l \ge 0} \psi_{cs}(m)\,\psi_{ct}(l)\,R_{m+l}(i, j) \\
&= \sum_{n=0}^{\infty} \psi_{c(s+t)}(n)\,R_n(i, j)
\end{aligned}
$$
이다.

**(3)** $\Pi_t(i, i) \ge \psi_{ct}(0)R_0(i, i) = \exp(-ct)$이다. $a = ct$로 두자. $\delta + tq = (1 - a)\delta + aR$이므로
$$
\begin{aligned}
&\Pi_t - \delta - tq \\
&= (e^{-a} - 1 + a)\,\delta - a(1 - e^{-a})R \\
&\quad + \sum_{n=2}^{\infty} \psi_a(n)R_n
\end{aligned}
$$
이다. $e^{-a} \ge 1 - a$이고([[laws-of-exponential-function]]의 (4)) $\delta$, $R$, $R_n$은 모두 전이함수이므로, 절댓값을 $j$에 대해 더한 값은
$$
\begin{aligned}
&(e^{-a} - 1 + a) + a(1 - e^{-a}) \\
&\quad + (1 - e^{-a} - ae^{-a}) \\
&= 2a(1 - e^{-a}) \le 2a^2
\end{aligned}
$$
이하이다.

**(4)** $t > 0$이므로 모든 $n$에서 $\psi_{ct}(n) > 0$이다. 따라서 $\Pi_t(i, j) > 0$인 것은 정확히 $R_n(i, j) > 0$인 $n$이 있을 때, 곧 $R$에 대하여 $i \to j$일 때이다. (ii)가 성립하면 [[communicating-classes|서로 오가는 상태의 류]]의 (1)의 (ii)에 의해 $R(u(l-1), u(l)) > 0$인 $u$가 있다. 이웃한 두 값이 같은 자리에서 하나씩 지우면 이웃한 값이 모두 다르고, $k \ne l$이면 $R(k, l) = q(k, l)/c$이므로 (iii)이 성립한다. 거꾸로 (iii)의 $u$는 $R$에 대하여 (ii)를 준다. $q$가 기약인 것과 $R$이 기약인 것이 같다는 것은 여기서 나온다.

**(5)** (i) $c = \alpha + \beta$는 균등화 상수이고 $R(0, 1) = R(1, 1) = \frac{\alpha}{c}$, $R(0, 0) = R(1, 0) = \frac{\beta}{c}$이다. 두 행이 같으므로 $n \ge 1$이면 $R_n = R$이고, $\sum_{n \ge 1} \psi_{ct}(n) = 1 - e^{-ct}$이므로 $i \ne j$이면 $\Pi_t(i, j) = (1 - e^{-ct})R(i, j)$이다.

(ii) $c = \lambda$이면 $R(n, n+1) = 1$이므로 $R_n(i, i + n) = 1$이고 다른 $j$에서는 $R_n(i, j) = 0$이다. 따라서 $j \ge i$이면 $n = j - i$인 항만 남고, $j < i$이면 모든 항이 $0$이다.

(iii) $R$을 [[stochastic-matrix|전이행렬]]로 보면 $tQ = -ctI + ctR$이고 두 행렬은 교환한다. [[properties-of-matrix-exponential|행렬 지수의 성질]]의 (1)과 [[matrix-exponential|행렬 지수]]의 (5), (6)에 의해
$$
\begin{aligned}
&\exp(tQ)_{i,j} \\
&\quad = e^{-ct} \sum_{n=0}^{\infty} \frac{(ct)^n}{n!}\,(R^n)_{i,j}
\end{aligned}
$$
이고, 이것은 $\Pi_t(i, j)$이다.
:::

## 예시와 반례

:::example[켜졌다 꺼졌다 하는 전등]
전등이 꺼진 상태를 $0$, 켜진 상태를 $1$이라 하고, 꺼진 전등은 비율 $1$로 켜지고 켜진 전등은 비율 $3$으로 꺼진다고 합시다. (5)의 (i)에서 $\Pi_t(0, 1) = \tfrac{1}{4}(1 - e^{-4t})$입니다. $t = \tfrac{1}{4}$이면 약 $0.158$이고, $t$가 커지면 $\tfrac{1}{4}$에 가까워집니다. 켜진 채로 출발하면 $\Pi_t(1, 1) = 1 - \tfrac{3}{4}(1 - e^{-4t})$이고 이것도 $\tfrac{1}{4}$에 가까워집니다. 처음 상태의 영향은 $e^{-4t}$의 빠르기로 사라집니다.
:::

:::example[종을 두 배로 자주 울리기]
위의 전등에서 균등화 상수를 $4$로 잡으면 $R^{(4)}$의 두 행은 모두 $(\tfrac{3}{4}, \tfrac{1}{4})$입니다. $8$로 잡으면 $R^{(8)}$의 두 행은 $(\tfrac{7}{8}, \tfrac{1}{8})$과 $(\tfrac{3}{8}, \tfrac{5}{8})$입니다. 두 전이함수는 다르고, $R^{(8)}$은 $\tfrac{1}{2}\delta + \tfrac{1}{2}R^{(4)}$입니다. 종이 두 배로 자주 울리는 대신 절반은 헛울림인 셈이고, 만들어지는 $\Pi_t$는 같습니다.
:::

:::counterexample[비율이 유계가 아니면]
$S = \mathbb{Z}_{\ge 0}$이고 $q(n, n+1) = 2^n$, $q(n, n) = -2^n$이라 합시다. 행의 합은 $0$이지만 $q_n = 2^n$이 유계가 아니므로 이 강의의 비율행렬이 아닙니다. 어떤 $c$를 잡아도 $2^n > c$인 $n$에서 $1 + q(n, n)/c < 0$이 되어 $R^{(c)}$가 전이함수가 되지 않습니다. $n$에서 머무는 시간의 평균이 $2^{-n}$일 것이므로 그 합 $\sum 2^{-n}$은 유한하고, 유한한 시간에 끝없이 많이 뛰게 됩니다. 그 뒤에 어디에 있는지를 $q$가 말해 주지 않습니다.
:::

:::counterexample[$\Pi_t$의 합의 꼴을 버리면 반군이 아니다]
작은 시간의 어림만 보고 $\Pi'_t = \delta + tq$라고 정하고 싶을 수 있습니다. 위의 전등에서 $\Pi'_t(0, 1) = t$이므로 $t > 1$이면 확률이 아닙니다. $t$가 작아도 두 번 이은 것이 $\Pi'_{2t}$와 다릅니다. $t = \tfrac{1}{8}$이면 $\Pi'_t$를 두 번 이었을 때 $0$에서 $1$로 갈 확률이 $\tfrac{7}{8} \cdot \tfrac{1}{8} + \tfrac{1}{8} \cdot \tfrac{5}{8} = \tfrac{3}{16}$인데 $\Pi'_{1/4}(0, 1) = \tfrac{1}{4}$입니다.
:::

## 확인 질문

:::check[$q_i = 0$인 상태 $i$에서는 $\Pi_t(i, i)$가 얼마인가?]
$1$입니다. $R^{(c)}(i, i) = 1$이므로 모든 $n$에서 $R^{(c)}_n(i, i) = 1$이고, 포아송분포의 값의 합이 $1$입니다. 떠나는 비율이 $0$인 상태는 한번 들어가면 나오지 않습니다.
:::

:::check[$i \ne j$이고 $q(i, j) = 0$이면 $\Pi_t(i, j) = 0$인가?]
아닙니다. 다른 상태를 거쳐 갈 수 있으면 $t > 0$인 모든 $t$에서 양수입니다((4)). 다만 (3)에 의해 $\Pi_t(i, j) \le 2(ct)^2$이므로 짧은 시간에는 아주 작습니다.
:::
