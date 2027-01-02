---
title: 두브 분해와 예측가능한 이차변동
title_en: "Doob Decomposition and Predictable Quadratic Variation"
aliases: ["적응된 열의 두브 분해", "예측가능한 이차변동", "보상 과정", "Doob decomposition", "compensator", "predictable quadratic variation", "angle bracket process"]
kind: theorem
field: probability
msc: ["60G42"]
level: grad
summary: "적분가능한 적응된 열을 마팅게일과 예측가능한 열의 합으로 쪼개고, 이 분해가 확률이 0인 예외를 빼면 하나뿐임을 증명한다. 하방 마팅게일은 예측가능한 부분이 커지는 열이라는 것을 보이고, 제곱적분가능한 마팅게일의 제곱을 쪼개어 예측가능한 이차변동을 얻는다."
requires: [filtration-and-martingale, martingale-transform, stopping-time-sigma-algebra, optional-sampling-theorem, probability-space, independence-of-sigma-algebras, conditional-expectation-given-a-sigma-algebra, properties-of-conditional-expectation, lp-seminorm-on-a-probability-space, linearity-of-the-measure-integral, markov-inequality-and-null-integral, finite-sum-of-reals]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "4장 2절 Theorem 2.7 (p.102), Corollary 2.8 (p.103); 8.2절 Theorem 8.11 의 증명 (p.122)"
    checked: original
    note: "출처는 하방 마팅게일을 X_0 과 0 에서 시작하는 마팅게일과 커지는 예측가능한 열로 쪼갠다. 진술의 식은 X_n = X_0 + M_0 + A_n 으로 적혀 있는데 증명과 M_0 = 0 에 맞으려면 M_0 자리가 M_n 이어야 한다. 이 항목은 적분가능한 모든 적응된 열을 쪼개고 X_0 을 마팅게일 쪽에 넣으며, 조건부 기댓값의 판의 열을 주어진 것으로 둔다. 독립이고 평균이 0 인 항의 합 S_n 에서 S_n² 과 분산의 합의 차가 마팅게일이라는 것은 Theorem 8.11 의 증명(p.122)에 있다. (5)의 (iii)에 해당한다."
  - ref: mathlib4-measure-theoretic-probability
    loc: "Probability/Martingale/Centering.lean:44, 123, 153, 171, 214, 234"
    checked: original
    note: "라이브러리는 적응된 열을 마팅게일 부분과 예측가능한 부분의 합으로 쓰고(153행), 마팅게일 부분이 마팅게일임(171행)과 거의 확실한 유일성(214, 234행)을 증명한다. X_0 을 마팅게일 쪽에 넣는 점이 이 항목과 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---
:::statement
확률공간, 기댓값, 분산, 거의 확실히는 [[probability-space|확률공간과 확률변수]]의 것이고, 여과, 적응된 열, 마팅게일, 하방 마팅게일, 상방 마팅게일은 [[filtration-and-martingale|여과와 마팅게일]]의 것이다. 예측가능한 열과 변환 $((H \cdot M)_n)$은 [[martingale-transform|마팅게일 변환]]의 것이고, 멈춤 시각과 멈춘 값은 [[stopping-time-sigma-algebra|멈춤 시각과 그 σ-대수]]의 것이며, $\mathcal{G}$-판과 $\mathbb{E}_C(X)$는 [[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 것이다. $\mathcal{L}^2(P)$는 [[lp-seminorm-on-a-probability-space|확률공간 위의 Lᵖ 반노름]]의, 독립은 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이고, 유한 합은 [[finite-sum-of-reals|실수의 유한 합]]을 점마다 쓴 것이다. 아래에서 $(\Omega, \mathcal{F}, P)$는 확률공간, $(\mathcal{F}_n)_{n \ge 0}$은 $\mathcal{F}$의 여과이고, $n$, $N$은 $0$ 이상인 정수, $k$는 자연수이다.

**두브 분해.** $(X_n)_{n \ge 0}$이 적분가능한 확률변수로 된 적응된 열이고, 모든 $k \ge 1$에서 $D_k$가 $X_k - X_{k-1}$의 $\mathcal{F}_{k-1}$-판인 확률변수의 열 $(D_k)_{k \ge 1}$이 주어졌다고 하자.
$$
\begin{aligned}
A_n &= \sum_{k=1}^{n} D_k, \\
M_n &= X_n - A_n
\end{aligned}
$$
으로 둔 두 열 $(M_n)$, $(A_n)$을 $(X_n)$의 **두브 분해**(Doob decomposition)라 한다. $A_0 = 0$, $M_0 = X_0$이다.

**예측가능한 이차변동.** $(M_n)$이 마팅게일이고 모든 $M_n \in \mathcal{L}^2(P)$이며, 모든 $k \ge 1$에서 $V_k$가 $(M_k - M_{k-1})^2$의 $\mathcal{F}_{k-1}$-판인 열 $(V_k)_{k \ge 1}$이 주어졌을 때
$$
\langle M \rangle_n = \sum_{k=1}^{n} V_k
$$
로 정한 열을 $(M_n)$의 **예측가능한 이차변동**(predictable quadratic variation)이라 한다. 다른 판의 열을 쓰면 거의 확실히 같은 열을 얻는다. 이 기호는 내적과 상관이 없다.

다음이 성립한다. 아래에서 $(X_n)$, $(D_k)$, $(A_n)$, $(M_n)$은 두브 분해에서의 것이다.

1. (분해) $(M_n)$은 마팅게일이다. 모든 $A_n$은 적분가능하고 모든 $k \ge 1$에서 $A_k$는 $\mathcal{F}_{k-1}$-가측이다.
2. (유일성) 마팅게일 $(M_n')$과 확률변수의 열 $(A_n')$이 모든 $n$에서 $X_n = M_n' + A_n'$을 만족하고, $A_0' = 0$이며 모든 $k \ge 1$에서 $A_k'$이 $\mathcal{F}_{k-1}$-가측이라 하자. 그러면 거의 확실히 모든 $n$에서 $M_n' = M_n$이고 $A_n' = A_n$이다.
3. (종류의 판정) $(X_n)$이 하방 마팅게일인 것은 정확히 거의 확실히 모든 $n$에서 $A_n \le A_{n+1}$일 때이다. 상방 마팅게일인 것은 정확히 거의 확실히 모든 $n$에서 $A_n \ge A_{n+1}$일 때이고, 마팅게일인 것은 정확히 거의 확실히 모든 $n$에서 $A_n = 0$일 때이다.
4. (판의 열을 얻는 법) $n$마다 $\mathcal{F}_n$을 생성하는 $\mathcal{F}$의 원소의 열 $C^{(n)}$을 주는 함수가 있으면, $D_k = \mathbb{E}_{C^{(k-1)}}(X_k - X_{k-1})$로 정한 $(D_k)_{k \ge 1}$은 두브 분해에 쓸 수 있는 열이다.
5. (이차변동) $(M_n)$과 $(V_k)$가 예측가능한 이차변동에서의 것이라 하자.
   - (i) $(M_n^2 - \langle M \rangle_n)$은 마팅게일이고, 거의 확실히 모든 $n$에서 $0 \le \langle M \rangle_n \le \langle M \rangle_{n+1}$이다. 모든 $n$에서
     $$
     \begin{aligned}
     &\mathbb{E}(M_n^2) \\
     &\quad = \mathbb{E}(M_0^2) + \mathbb{E}(\langle M \rangle_n)
     \end{aligned}
     $$
     이다.
   - (ii) $(H_k)$가 예측가능한 열이고 모든 $k$에서 $H_k(M_k - M_{k-1}) \in \mathcal{L}^2(P)$이면, $H_k^2V_k$는 $(H_k(M_k - M_{k-1}))^2$의 $\mathcal{F}_{k-1}$-판이고
     $$
     \begin{aligned}
     &\mathbb{E}\bigl((H \cdot M)_n^2\bigr) \\
     &\quad = \mathbb{E}\Bigl(\sum_{k=1}^{n} H_k^2V_k\Bigr)
     \end{aligned}
     $$
     이다.
   - (iii) $(X_k)_{k \ge 1}$이 $\mathcal{L}^2(P)$의 원소의 열로서 $\mathbb{E}(X_k) = 0$이고, $X_k$는 $\mathcal{F}_k$-가측이며 $\sigma(X_k)$와 $\mathcal{F}_{k-1}$이 독립이라 하자. $M_n = \sum_{k=1}^{n} X_k$는 마팅게일이고, 상수함수 $V_k = \operatorname{Var}(X_k)$를 쓸 수 있어 $\langle M \rangle_n = \sum_{k=1}^{n} \operatorname{Var}(X_k)$이다.
6. (멈추기) $\tau$가 멈춤 시각이고 모든 점에서 $\tau \le N$이면 $A_\tau$는 적분가능하고 $\mathbb{E}(X_\tau) = \mathbb{E}(X_0) + \mathbb{E}(A_\tau)$이다.
:::

:::english
Let $(\Omega, \mathcal{F}, P)$ be a probability space with a filtration $(\mathcal{F}_n)_{n \ge 0}$; $n, N$ are nonnegative and $k$ a positive integer.

**Doob decomposition.** Let $(X_n)_{n \ge 0}$ be an adapted sequence of integrable random variables and let a sequence $(D_k)_{k \ge 1}$ be given in which $D_k$ is an $\mathcal{F}_{k-1}$-version of $X_k - X_{k-1}$. Put $A_n = \sum_{k=1}^{n} D_k$ and $M_n = X_n - A_n$. The pair $(M_n)$, $(A_n)$ is the **Doob decomposition** of $(X_n)$; here $A_0 = 0$ and $M_0 = X_0$.

**Predictable quadratic variation.** Let $(M_n)$ be a martingale with every $M_n \in \mathcal{L}^2(P)$ and let a sequence $(V_k)_{k \ge 1}$ be given in which $V_k$ is an $\mathcal{F}_{k-1}$-version of $(M_k - M_{k-1})^2$. The sequence $\langle M \rangle_n = \sum_{k=1}^{n} V_k$ is the **predictable quadratic variation** of $(M_n)$. Another sequence of versions gives almost surely the same sequence. The notation has nothing to do with inner products.

Let $(X_n), (D_k), (A_n), (M_n)$ be as in the Doob decomposition.

1. $(M_n)$ is a martingale. Every $A_n$ is integrable, and $A_k$ is $\mathcal{F}_{k-1}$-measurable for $k \ge 1$.
2. Let $(M_n')$ be a martingale and $(A_n')$ a sequence of random variables with $X_n = M_n' + A_n'$ for all $n$, $A_0' = 0$ and $A_k'$ $\mathcal{F}_{k-1}$-measurable for all $k \ge 1$. Then almost surely $M_n' = M_n$ and $A_n' = A_n$ for all $n$.
3. $(X_n)$ is a submartingale exactly when almost surely $A_n \le A_{n+1}$ for all $n$, a supermartingale exactly when almost surely $A_n \ge A_{n+1}$ for all $n$, and a martingale exactly when almost surely $A_n = 0$ for all $n$.
4. If a function assigns to each $n$ a sequence $C^{(n)}$ of elements of $\mathcal{F}$ generating $\mathcal{F}_n$, then $D_k = \mathbb{E}_{C^{(k-1)}}(X_k - X_{k-1})$ defines a sequence $(D_k)_{k \ge 1}$ that can be used in the Doob decomposition.
5. Let $(M_n)$ and $(V_k)$ be as in the definition of the predictable quadratic variation. (i) $(M_n^2 - \langle M \rangle_n)$ is a martingale, almost surely $0 \le \langle M \rangle_n \le \langle M \rangle_{n+1}$ for all $n$, and $\mathbb{E}(M_n^2) = \mathbb{E}(M_0^2) + \mathbb{E}(\langle M \rangle_n)$ for all $n$. (ii) If $(H_k)$ is predictable and $H_k(M_k - M_{k-1}) \in \mathcal{L}^2(P)$ for all $k$, then $H_k^2V_k$ is an $\mathcal{F}_{k-1}$-version of $(H_k(M_k - M_{k-1}))^2$ and $\mathbb{E}((H \cdot M)_n^2) = \mathbb{E}(\sum_{k=1}^{n} H_k^2V_k)$. (iii) Let $(X_k)_{k \ge 1}$ be a sequence in $\mathcal{L}^2(P)$ with $\mathbb{E}(X_k) = 0$, $X_k$ $\mathcal{F}_k$-measurable and $\sigma(X_k)$ independent of $\mathcal{F}_{k-1}$. Then $M_n = \sum_{k=1}^{n} X_k$ is a martingale, the constants $V_k = \operatorname{Var}(X_k)$ may be used, and $\langle M \rangle_n = \sum_{k=1}^{n} \operatorname{Var}(X_k)$.
6. If $\tau$ is a stopping time with $\tau \le N$ everywhere, then $A_\tau$ is integrable and $\mathbb{E}(X_\tau) = \mathbb{E}(X_0) + \mathbb{E}(A_\tau)$.
:::

## 직관

한 걸음마다 일어나는 변화 $X_k - X_{k-1}$에는 미리 짐작할 수 있는 몫과 뜻밖의 몫이 섞여 있습니다. 시각 $k - 1$의 정보로 만든 변화의 어림 $D_k$가 짐작할 수 있는 몫이고, 나머지가 뜻밖의 몫입니다. 짐작한 몫을 모은 것이 $A_n$, 뜻밖의 몫을 모은 것이 $M_n$입니다. 뜻밖의 몫은 평균이 $0$이므로 $M_n$은 마팅게일입니다.

강물에 떠내려가는 배를 생각해도 좋습니다. 배의 위치는 흐름이 민 거리와 물결에 흔들린 거리의 합입니다. 배가 지금 있는 곳의 흐름은 미리 알 수 있고 물결은 알 수 없습니다. 하방 마팅게일은 흐름이 뒤쪽으로 향하는 일이 없는 강입니다.

[[finite-supermartingale|유한 시각의 상방 마팅게일과 두브 분해]]에서는 $U_t = M_t - A_t$로 적었습니다. 그 항목의 $A_t$는 이 항목의 $A_n$의 부호를 바꾼 것입니다. 상방 마팅게일을 주로 다룰 때에는 빼는 쪽이 편하고, 여기서는 하방 마팅게일의 제곱을 다루므로 더하는 쪽을 씁니다.

예측가능한 이차변동은 마팅게일이 지금까지 얼마나 흔들릴 만했는지를 잰 시계입니다. 다음 걸음의 제곱의 어림을 걸음마다 더합니다. 독립인 항의 합에서는 이 시계가 분산의 합이고 경우마다 다르지 않습니다. 일반 마팅게일에서는 지나온 길에 따라 시계의 빠르기가 달라질 수 있습니다.

## 증명

:::idea
(1)은 증분의 적분을 견주면 바로 나온다. (2)는 두 분해의 차가 마팅게일이면서 예측가능한 열이라는 데에서 나온다. 그런 열은 한 시각 앞의 값과 거의 확실히 같다. (5)는 $(M_n^2)$에 분해를 쓴 것이다.
:::

:::hint
$(N_n)$이 마팅게일이고 $N_k$가 $\mathcal{F}_{k-1}$-가측이면, $N_k$와 $N_{k-1}$은 둘 다 $N_k$의 $\mathcal{F}_{k-1}$-판이다.
:::

:::hint
(5)의 (i)에서는 $V_k$가 $M_k^2 - M_{k-1}^2$의 판이기도 하다는 것을 먼저 보라.
:::

:::proof
**(1)** $D_1, \dots, D_n$은 적분가능하므로 [[linearity-of-the-measure-integral|적분의 선형성과 단조성]]에 의해 $A_n$과 $M_n$은 적분가능하다. $j \le k$이면 $D_j$는 $\mathcal{F}_{j-1}$-가측이고 $\mathcal{F}_{j-1} \subseteq \mathcal{F}_{k-1}$이므로 $A_k$는 $\mathcal{F}_{k-1}$-가측이다. 따라서 $(M_n)$은 적응된 열이다. $k \ge 1$이고 $B \in \mathcal{F}_{k-1}$이면
$$
\begin{aligned}
&\mathbb{E}(M_k; B) - \mathbb{E}(M_{k-1}; B) \\
&\quad = \mathbb{E}(X_k - X_{k-1}; B) - \mathbb{E}(D_k; B) \\
&\quad = 0
\end{aligned}
$$
이다.

**(2)** $N_n = M_n - M_n' = A_n' - A_n$이라 하자. 여과와 마팅게일의 (1)의 (v)에 의해 $(N_n)$은 마팅게일이므로, $k \ge 1$이면 $N_{k-1}$은 $N_k$의 $\mathcal{F}_{k-1}$-판이다. $N_k$는 $\mathcal{F}_{k-1}$-가측이므로 그 자신도 판이다. σ-대수에 대한 조건부 기댓값의 (1)에 의해 거의 확실히 $N_k = N_{k-1}$이다. $N_0 = 0$이므로 귀납법으로 모든 $n$에서 거의 확실히 $N_n = 0$이고, 확률공간과 확률변수의 (1)에 의해 거의 확실히 모든 $n$에서 $N_n = 0$이다.

**(3)** $A_k - A_{k-1} = D_k$이고, $B \in \mathcal{F}_{k-1}$이면 $\mathbb{E}(X_k; B) - \mathbb{E}(X_{k-1}; B) = \mathbb{E}(D_k; B)$이다. 거의 확실히 $D_k \ge 0$이면 이 값은 $0$ 이상이다. 거꾸로 $(X_n)$이 하방 마팅게일이면 $B = \{D_k < 0\} \in \mathcal{F}_{k-1}$에서 $\mathbb{E}(D_k; B) \ge 0$이고 $B$에서 $D_k < 0$이므로 [[markov-inequality-and-null-integral|마르코프 부등식과 적분이 0 인 함수]]의 (3)에 의해 $P(B) = 0$이다. $k$는 자연수 전체이므로 확률이 $1$인 사건의 가산 교집합에서 모든 부등식이 함께 성립한다. 상방 마팅게일은 $(-X_n)$, $(-D_k)$에 쓰고, 마팅게일은 둘을 합친다. $A_0 = 0$이므로 모든 $A_n$이 같다는 것은 모두 $0$이라는 것이다.

**(4)** σ-대수에 대한 조건부 기댓값의 (4)에 의해 $D_k$는 $X_k - X_{k-1}$의 $\mathcal{F}_{k-1}$-판이고, $C^{(k-1)}$과 $X_k - X_{k-1}$만으로 정해지므로 열 $(D_k)$가 정해진다.

**(5)** 이 부분의 $(M_n)$은 예측가능한 이차변동에서의 마팅게일이다.

(i) $B \in \mathcal{F}_{k-1}$이면 여과와 마팅게일의 (3)에 의해
$$
\begin{aligned}
\mathbb{E}(V_k; B) &= \mathbb{E}\bigl((M_k - M_{k-1})^2; B\bigr) \\
&= \mathbb{E}(M_k^2 - M_{k-1}^2; B)
\end{aligned}
$$
이므로 $V_k$는 $M_k^2 - M_{k-1}^2$의 $\mathcal{F}_{k-1}$-판이다. 따라서 적분가능한 적응된 열 $(M_n^2)$의 두브 분해가 $(M_n^2 - \langle M \rangle_n)$과 $(\langle M \rangle_n)$이고, 첫 문장의 앞부분은 (1)이다. $(M_n^2)$은 여과와 마팅게일의 (2)에 의해 하방 마팅게일이므로 (3)에 의해 $\langle M \rangle_n$은 거의 확실히 커지고, $\langle M \rangle_0 = 0$이다. 마팅게일 $(M_n^2 - \langle M \rangle_n)$의 기댓값은 일정하므로 마지막 등식이 성립한다. 다른 판의 열을 쓰면 거의 확실히 같은 열을 얻는다는 것은 σ-대수에 대한 조건부 기댓값의 (1)이다.

(ii) $H_k^2$은 $\mathcal{F}_{k-1}$-가측이고 $H_k^2(M_k - M_{k-1})^2$은 적분가능하므로 [[properties-of-conditional-expectation|조건부 기댓값의 성질]]의 (4)에 의해 $H_k^2V_k$는 그 $\mathcal{F}_{k-1}$-판이고 기댓값이 같다. $1 \le k \le n$에서 더하고 마팅게일 변환의 (4)를 쓰면 된다.

(iii) 여과와 마팅게일의 (4)에 의해 $(M_n)$은 마팅게일이고, $M_k - M_{k-1} = X_k$이다. $X_k^2$은 $\sigma(X_k)$-가측이므로 $\sigma(X_k^2)$과 $\mathcal{F}_{k-1}$은 독립이다. 조건부 기댓값의 성질의 (6)의 (i)에 의해 값이 $\mathbb{E}(X_k^2) = \operatorname{Var}(X_k)$인 상수함수는 $X_k^2$의 $\mathcal{F}_{k-1}$-판이다.

**(6)** $|A_\tau| \le |A_0| + \dots + |A_N|$이므로 $A_\tau$는 적분가능하다. [[optional-sampling-theorem|임의 표본 정리]]의 (2)에 의해 $\mathbb{E}(M_\tau) = \mathbb{E}(M_0) = \mathbb{E}(X_0)$이고 $X_\tau = M_\tau + A_\tau$이다.
:::

## 예시와 반례

:::example[걸음의 제곱과 절댓값]
$X_1, X_2, \dots$가 독립이고 확률 $1/2$씩으로 $1$과 $-1$이며 $S_n = X_1 + \dots + X_n$, $S_0 = 0$이라 합시다. (5)의 (iii)에 의해 $\langle S \rangle_n = n$이고 $(S_n^2 - n)$은 마팅게일입니다.
$|S_n|$도 쪼개 봅시다. $S_{k-1} \ne 0$이면 다음 걸음에서 $|S|$는 같은 확률로 $1$ 커지거나 작아지고, $S_{k-1} = 0$이면 반드시 $1$이 됩니다. 그래서 $D_k = \chi_{\{S_{k-1} = 0\}}$을 쓸 수 있고, $A_n$은 시각 $0$부터 $n - 1$까지 $0$에 있었던 횟수입니다.
:::

:::counterexample[예측가능하다는 조건이 없으면 하나뿐이 아닌 경우]
앞의 예의 $(S_n)$은 마팅게일이므로 두브 분해에서 $A_n = 0$입니다. 한편 $M_n' = 0$, $A_n' = S_n$으로도 $S_n = M_n' + A_n'$입니다. $A_1' = X_1$은 $\mathcal{F}_0 = \{\emptyset, \Omega\}$에 대하여 가측이 아니므로 (2)의 가정을 어깁니다.
:::

:::counterexample[기댓값은 커지지만 하방 마팅게일이 아닌 열]
$X_1$이 앞의 예와 같고 $T_0 = 0$, $T_1 = X_1$이며, $T_2$는 $X_1 = 1$이면 $T_1 + 2$, $X_1 = -1$이면 $T_1 - 1$이라 합시다. $n \ge 3$이면 $T_n = T_2$입니다. 기댓값은 $0, 0, 1/2, 1/2, \dots$로 줄지 않습니다. 그러나 $D_2$는 $X_1 = -1$일 때 $-1$이므로 확률 $1/2$로 $A_2 < A_1$입니다. (3)에 의해 하방 마팅게일이 아닙니다.
:::

## 확인 질문

:::check[예측가능하면서 마팅게일인 열은 어떤 열인가?]
거의 확실히 모든 시각에서 처음 값과 같은 열입니다. (2)의 증명에서 본 것처럼 $N_k$와 $N_{k-1}$이 같은 확률변수의 판이기 때문입니다. 다음 값을 미리 알 수 있으면서 공평한 내기는 아무 일도 일어나지 않는 내기뿐입니다.
:::

:::check[모든 $k$에서 $\mathcal{F}_k = \mathcal{F}$이면 $(X_n)_{n \ge 0}$의 두브 분해는 무엇인가?]
$k \ge 1$이면 $X_k - X_{k-1}$이 이미 $\mathcal{F}_{k-1}$-가측이므로 $D_k = X_k - X_{k-1}$을 쓸 수 있습니다. 그러면 $A_n = X_n - X_0$이고 $M_n = X_0$입니다. 모든 것을 미리 아는 사람에게는 뜻밖의 몫이 없습니다.
:::
