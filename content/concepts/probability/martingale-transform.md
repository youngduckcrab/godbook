---
title: 마팅게일 변환
title_en: "Martingale Transforms"
aliases: ["예측가능한 열", "판돈을 건 마팅게일", "이산 확률적분", "martingale transform", "predictable sequence", "discrete stochastic integral"]
kind: theorem
field: probability
msc: ["60G42"]
level: grad
summary: "한 시각 앞의 정보로 정해지는 판돈을 마팅게일의 증분에 곱해 더한 열을 마팅게일 변환이라 한다. 곱한 항이 적분가능하면 마팅게일 변환은 마팅게일이고, 판돈이 음수가 아니면 하방 마팅게일과 상방 마팅게일도 지켜진다는 것, 거꾸로 이 성질이 마팅게일을 정한다는 것, 제곱의 기댓값의 식을 증명한다."
requires: [filtration-and-martingale, probability-space, lp-seminorm-on-a-probability-space, measurable-function, operations-on-measurable-functions, integrable-function-for-a-measure, linearity-of-the-measure-integral, simple-function-approximation, dominated-convergence-theorem-for-integrals, finite-sum-of-reals]
proof: full
sources:
  - ref: mathlib4-measure-theoretic-probability
    loc: "Probability/Martingale/Basic.lean:489, 530"
    checked: original
    note: "라이브러리의 두 정리는 하방 마팅게일의 증분에 0 이상 R 이하인 적응된 열을 곱해 더한 열이 하방 마팅게일이라는 것이다. 이 항목의 (2)는 판돈의 유계 대신 곱한 항의 적분가능성을 가정하고, 마팅게일에서는 부호를 가정하지 않는다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "4장 2절 Theorem 2.7 (p.102), Proposition 2.9 (p.103)"
    checked: original
    note: "출처는 Theorem 2.7 에서 A_{n+1} 이 F_n-가측인 열을 predictable 이라 부르고, Proposition 2.9 의 증명에서 멈춘 과정의 증분을 F_n-가측인 지시함수와 증분의 곱으로 적는다. 이 항목은 지시함수 자리에 일반 예측가능한 열을 둔다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "6.1절 Example 6.1.1 (p.83–84)"
    checked: original
    note: "판마다 가진 돈을 모두 거는 사람의 재산을 다룬다. 앞의 결과만 보고 판돈을 정하고 이득을 더해 가는 것이 이 항목의 변환과 같은 상황이다. 출처는 재산의 열이 0 으로 가는 것과 기댓값이 그렇지 않은 것을 견주는 데에 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---
:::statement
확률공간과 기댓값 $\mathbb{E}(X; A)$는 [[probability-space|확률공간과 확률변수]]의 것이고, 유한 합은 [[finite-sum-of-reals|실수의 유한 합]]을 점마다 쓴 것이며, 여과, 적응된 열, 마팅게일, 하방 마팅게일, 상방 마팅게일은 [[filtration-and-martingale|여과와 마팅게일]]의 것이며, $\mathcal{L}^p(P)$는 [[lp-seminorm-on-a-probability-space|확률공간 위의 Lᵖ 반노름]]의 것이다. 아래에서 $(\Omega, \mathcal{F}, P)$는 확률공간, $(\mathcal{F}_n)_{n \ge 0}$은 $\mathcal{F}$의 여과이고, $n$은 $0$ 이상인 정수, $k$는 자연수이다.

**예측가능한 열.** 확률변수의 열 $(H_k)_{k \ge 1}$의 모든 $H_k$가 $\mathcal{F}_{k-1}$-가측이면 이 열이 **예측가능하다**(predictable)고 한다.

**마팅게일 변환.** $(H_k)_{k \ge 1}$이 예측가능한 열이고 $(M_n)_{n \ge 0}$이 적응된 열일 때
$$
(H \cdot M)_n = \sum_{k=1}^{n} H_k\,(M_k - M_{k-1})
$$
로 정한 열 $((H \cdot M)_n)_{n \ge 0}$을 $(H_k)$에 의한 $(M_n)$의 **변환**(transform)이라 한다. $(H \cdot M)_0 = 0$이다. $(M_n)$이 마팅게일이면 **마팅게일 변환**(martingale transform)이라고도 한다.

다음이 성립한다. 아래에서 $(H_k)$는 예측가능한 열이고 $(M_n)$은 적응된 열이다.

1. (계산) $((H \cdot M)_n)$은 적응된 열이다. $(H_k')$도 예측가능하고 $a$, $b$가 실수이면 모든 $n$에서
   $$
   \begin{aligned}
   &((aH + bH') \cdot M)_n \\
   &\quad = a\,(H \cdot M)_n + b\,(H' \cdot M)_n
   \end{aligned}
   $$
   이다. 모든 $H_k$가 $1$이면 $(H \cdot M)_n = M_n - M_0$이다.
2. (공평함은 지켜진다) 모든 $k$에서 $H_k(M_k - M_{k-1})$이 적분가능하다고 하자. 그러면 모든 $(H \cdot M)_n$은 적분가능하다.
   - (i) $(M_n)$이 마팅게일이면 $((H \cdot M)_n)$도 마팅게일이고 $\mathbb{E}((H \cdot M)_n) = 0$이다.
   - (ii) 모든 $H_k \ge 0$이라 하자. $(M_n)$이 하방 마팅게일이면 $((H \cdot M)_n)$도 하방 마팅게일이고, 상방 마팅게일이면 상방 마팅게일이다.
   - (iii) 모든 $M_n$이 적분가능하고 모든 $k$에서 $|H_k| \le c_k$인 실수 $c_k$가 있으면 위의 가정이 성립한다. $p, q > 1$이고 $1/p + 1/q = 1$이며 모든 $M_n \in \mathcal{L}^p(P)$, 모든 $H_k \in \mathcal{L}^q(P)$일 때도 그렇다.
3. (거꾸로) 모든 $M_n$이 적분가능하다고 하자. 모든 $H_k$의 값이 $0$이나 $1$인 모든 예측가능한 열 $(H_k)$와 모든 $n$에서 $\mathbb{E}((H \cdot M)_n) = 0$이면 $(M_n)$은 마팅게일이다.
4. (제곱의 기댓값) $(M_n)$이 마팅게일이고 모든 $k$에서 $H_k(M_k - M_{k-1}) \in \mathcal{L}^2(P)$이면
   $$
   \begin{aligned}
   &\mathbb{E}\bigl((H \cdot M)_n^2\bigr) \\
   &\quad = \sum_{k=1}^{n} \mathbb{E}\bigl(H_k^2(M_k - M_{k-1})^2\bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $(\Omega, \mathcal{F}, P)$ be a probability space with a filtration $(\mathcal{F}_n)_{n \ge 0}$; $n$ is a nonnegative and $k$ a positive integer.

**Predictable sequence.** A sequence $(H_k)_{k \ge 1}$ of random variables is **predictable** if each $H_k$ is $\mathcal{F}_{k-1}$-measurable.

**Martingale transform.** For a predictable $(H_k)_{k \ge 1}$ and an adapted $(M_n)_{n \ge 0}$, the sequence $(H \cdot M)_n = \sum_{k=1}^{n} H_k(M_k - M_{k-1})$ is the **transform** of $(M_n)$ by $(H_k)$; here $(H \cdot M)_0 = 0$. If $(M_n)$ is a martingale it is also called a **martingale transform**.

Let $(H_k)$ be predictable and $(M_n)$ adapted.

1. $((H \cdot M)_n)$ is adapted. If $(H_k')$ is also predictable and $a, b$ are real, then $((aH + bH') \cdot M)_n = a(H \cdot M)_n + b(H' \cdot M)_n$ for all $n$. If every $H_k = 1$, then $(H \cdot M)_n = M_n - M_0$.
2. Suppose $H_k(M_k - M_{k-1})$ is integrable for every $k$. Then every $(H \cdot M)_n$ is integrable. (i) If $(M_n)$ is a martingale, so is $((H \cdot M)_n)$, and $\mathbb{E}((H \cdot M)_n) = 0$. (ii) Let every $H_k \ge 0$. If $(M_n)$ is a submartingale, so is $((H \cdot M)_n)$; if $(M_n)$ is a supermartingale, so is $((H \cdot M)_n)$. (iii) The hypothesis holds if every $M_n$ is integrable and for each $k$ there is a real $c_k$ with $|H_k| \le c_k$. It also holds if $p, q > 1$, $1/p + 1/q = 1$, every $M_n \in \mathcal{L}^p(P)$ and every $H_k \in \mathcal{L}^q(P)$.
3. Let every $M_n$ be integrable. If $\mathbb{E}((H \cdot M)_n) = 0$ for every $n$ and every predictable $(H_k)$ all of whose terms take only the values $0$ and $1$, then $(M_n)$ is a martingale.
4. If $(M_n)$ is a martingale and $H_k(M_k - M_{k-1}) \in \mathcal{L}^2(P)$ for every $k$, then $\mathbb{E}((H \cdot M)_n^2) = \sum_{k=1}^{n} \mathbb{E}(H_k^2(M_k - M_{k-1})^2)$.
:::

## 직관

$M_k - M_{k-1}$을 $k$번째 판에서 한 단위를 걸었을 때 따는 돈이라 합시다. $H_k$는 $k$번째 판에 거는 판돈입니다. 판돈은 판이 벌어지기 전에 정해야 하므로 시각 $k - 1$까지의 정보로 정해집니다. 이것이 예측가능하다는 조건입니다. $(H \cdot M)_n$은 $n$번째 판까지 딴 돈의 합계입니다.

내기가 공평하면 판마다 따는 돈의 기댓값이 있는 한 판돈을 어떻게 바꾸어 걸어도 공평합니다. (2)가 그 말입니다. 이겼을 때 판돈을 올리거나 졌을 때 한 판을 쉬는 작전은 평균을 바꾸지 못합니다. 판돈에 음수를 허락하면 상대편에 거는 것까지 포함됩니다. 유리한 내기에서는 상대편에 걸면 손해를 볼 수 있으므로 (ii)에서는 판돈이 $0$ 이상이어야 합니다.

(3)은 이 성질이 마팅게일을 정한다고 말합니다. 어떤 경우에 한 판만 거는 단순한 작전들에서 평균 이득이 늘 $0$이면, 그 내기는 공평합니다. 경로 공간에서는 유계인 판돈만 다룬 [[martingale-on-a-path-space|무한 시각의 마팅게일]]의 (3)이 (2)에 해당합니다.

## 증명

:::idea
(2)는 한 시각의 부등식으로 줄어든다. 판돈이 지시함수이면 마팅게일의 정의이고, 단순함수이면 그 일차결합이다. 일반 판돈은 단순함수로 어림하고 지배 수렴 정리를 쓴다. (4)는 증분들이 서로 직교한다는 것이다.
:::

:::hint
$H_k \ge 0$이고 $\mathcal{F}_{k-1}$-가측인 단순함수 $u$에서 $\mathbb{E}(u(M_k - M_{k-1}); A)$의 부호를 먼저 정하라.
:::

:::hint
(3)에서는 시각 $n + 1$에만, 사건 $A \in \mathcal{F}_n$이 일어났을 때에만 $1$을 거는 작전을 쓰라.
:::

:::proof
$\Delta_k = M_k - M_{k-1}$로 쓴다.

**(1)** $j \le n$이면 $H_j$, $M_j$, $M_{j-1}$은 $\mathcal{F}_n$-가측이므로 [[operations-on-measurable-functions|가측함수의 연산과 극한]]의 (3)에 의해 $(H \cdot M)_n$도 그렇다. 나머지는 유한 합의 계산이다.

**(2)** 적분가능한 항의 유한 합이므로 $(H \cdot M)_n$은 적분가능하다.

먼저 다음을 보인다. $k$가 자연수이고 $H$가 $0$ 이상인 $\mathcal{F}_{k-1}$-가측 확률변수이며 $H\Delta_k$와 $\Delta_k$가 적분가능하다고 하자. $(M_n)$이 하방 마팅게일이면 모든 $A \in \mathcal{F}_{k-1}$에서
$$
\mathbb{E}(H\Delta_k; A) \ge 0
$$
이고, 마팅게일이면 등호이다. $H = \chi_B$($B \in \mathcal{F}_{k-1}$)이면 왼쪽은 $\mathbb{E}(\Delta_k; A \cap B)$이므로 (M3)의 부등식이나 등식이다. $H$가 $0$ 이상인 $\mathcal{F}_{k-1}$-단순함수이면 지시함수에 $0$ 이상인 수를 곱해 더한 것이므로 [[linearity-of-the-measure-integral|적분의 선형성과 단조성]]에 의해 역시 성립한다. 일반 $H$에서는 [[simple-function-approximation|단순함수와 단순함수로 근사하기]]의 (7)에 의해 $0 \le u_j \le H$이고 모든 점에서 $H$로 수렴하는 $\mathcal{F}_{k-1}$-단순함수의 열 $(u_j)$가 있다. $|u_j\Delta_k| \le |H\Delta_k|$이므로 [[dominated-convergence-theorem-for-integrals|적분의 지배 수렴 정리]]의 (1)에 의해 $\mathbb{E}(u_j\Delta_k; A)$는 $\mathbb{E}(H\Delta_k; A)$로 수렴한다. 부등식과 등식은 극한에서 지켜진다.

(ii) $A \in \mathcal{F}_n$이면 $\mathbb{E}((H \cdot M)_{n+1}; A) - \mathbb{E}((H \cdot M)_n; A) = \mathbb{E}(H_{n+1}\Delta_{n+1}; A)$이고, 하방 마팅게일이면 위의 부등식에 의해 $0$ 이상이다. 상방 마팅게일이면 $(-M_n)$에 하방 마팅게일의 결과를 쓴다.

(i) $H_k^+ = \max\{H_k, 0\}$과 $H_k^- = \max\{-H_k, 0\}$은 [[measurable-function|가측함수]]의 (5)에 의해 $\mathcal{F}_{k-1}$-가측이고, $|H_k^{\pm}\Delta_k| \le |H_k\Delta_k|$이므로 $H_k^{\pm}\Delta_k$는 적분가능하다. 위의 등식을 둘에 쓰고 빼면 모든 $A \in \mathcal{F}_{k-1}$에서 $\mathbb{E}(H_k\Delta_k; A) = 0$이다. 그래서 (M3)이 성립하고, 기댓값은 $\mathbb{E}((H \cdot M)_0) = 0$과 같다.

(iii) 첫째 경우에는 $|H_k\Delta_k| \le c_k|\Delta_k|$이므로 [[integrable-function-for-a-measure|μ-적분가능한 함수와 그 적분]]의 (3)에 의해 적분가능하다. 둘째 경우에는 $\Delta_k \in \mathcal{L}^p(P)$이므로 확률공간 위의 Lᵖ 반노름의 (1)에 의해 적분가능하다.

**(3)** $n \ge 0$과 $A \in \mathcal{F}_n$을 잡고, $H_{n+1} = \chi_A$, $k \ne n + 1$이면 $H_k = 0$으로 두자. $(H_k)$는 예측가능하고
$$
\begin{aligned}
0 &= \mathbb{E}((H \cdot M)_{n+1}) \\
&= \mathbb{E}(M_{n+1} - M_n; A)
\end{aligned}
$$
이므로 (M3)이 성립한다.

**(4)** 모든 $H_k\Delta_k$가 적분가능하므로 (2)에 의해 $N_n = (H \cdot M)_n$은 마팅게일이고, 확률공간 위의 Lᵖ 반노름의 (2)에 의해 모든 $N_n \in \mathcal{L}^2(P)$이다. $N_0 = 0$이고 $N_k - N_{k-1} = H_k\Delta_k$이므로 여과와 마팅게일의 (3)의 마지막 등식이 바로 구하는 식이다.
:::

## 예시와 반례

:::example[질 때마다 판돈을 두 배로 올리는 작전]
$X_1, X_2, \dots$가 독립이고 확률 $1/2$씩으로 $1$과 $-1$이며 $M_n = X_1 + \dots + X_n$, $M_0 = 0$이라 합시다. 여과는 $\mathcal{F}_0 = \{\emptyset, \Omega\}$, $\mathcal{F}_n = \sigma(X_1, \dots, X_n)$입니다. $H_1 = 1$이고, $k \ge 2$에서는 앞의 $k - 1$판을 모두 졌으면 $H_k = 2^{k-1}$, 아니면 $H_k = 0$이라 합시다. $n$판 안에 한 번이라도 이기면 $(H \cdot M)_n = 1$이고, 모두 지면 $1 - 2^n$입니다. 기댓값은 $(1 - 2^{-n}) + 2^{-n}(1 - 2^n) = 0$입니다.
한 번은 이긴다는 것이 거의 확실하므로 $(H \cdot M)_n$은 $1$로 거의 확실히 수렴합니다. 그래도 정해진 시각 $n$에서의 평균 이득은 $0$입니다.
:::

:::counterexample[판을 보고 나서 판돈을 정하는 경우]
앞의 예에서 $H_k = X_k$라 하면 $(H \cdot M)_n = X_1^2 + \dots + X_n^2 = n$입니다. 마팅게일이 아닙니다. $H_k$가 $\mathcal{F}_{k-1}$-가측이 아니기 때문입니다.
:::

:::counterexample[곱한 항이 적분가능하지 않은 경우]
$Y$와 $X$가 독립이고 $Y \ge 0$의 기댓값이 $\infty$이며 $X$가 확률 $1/2$씩으로 $1$과 $-1$이라 합시다. $\mathcal{F}_0 = \sigma(Y)$, $n \ge 1$이면 $\mathcal{F}_n = \sigma(Y, X)$라 하고 $M_0 = 0$, $n \ge 1$이면 $M_n = X$라 합시다. $H_1 = Y$이고 나머지 $H_k$가 $0$이면 $(H \cdot M)_1 = YX$는 적분가능하지 않습니다. 변환은 정해지지만 마팅게일은 아닙니다.
:::

## 확인 질문

:::check[(2)의 (ii)에서 판돈이 $0$ 이상이라는 가정은 어디에 쓰였는가?]
$\mathbb{E}(\Delta_k; B) \ge 0$인 부등식들에 단순함수의 값을 곱해 더하는 곳입니다. 값이 음수이면 부등호의 방향이 바뀝니다. 모든 $H_k = -1$이면 하방 마팅게일의 변환은 $M_0 - M_n$이고 이것은 상방 마팅게일입니다.
:::

:::check[두 배 작전에서 시각 $n$까지 걸어야 하는 돈의 합은 얼마나 클 수 있는가?]
모두 지면 $1 + 2 + \dots + 2^{n-1} = 2^n - 1$입니다. 이 경우의 확률은 $2^{-n}$이지만 잃는 돈이 그만큼 커서 평균이 $0$으로 맞춰집니다.
:::
