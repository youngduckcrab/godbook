---
title: 유한 시각의 상방 마팅게일과 두브 분해
title_en: Finite-Time Supermartingale and Doob Decomposition
aliases: [유한 시각의 상방 마팅게일, 두브 분해, 적응된 열, supermartingale, Doob decomposition, adapted sequence]
kind: theorem
field: probability
msc: ["60G42"]
level: undergrad
summary: 다음 값의 평균이 지금의 값 이하인 확률변수의 열을 유한 시각의 상방 마팅게일이라 한다. 결과가 유한 개이고 확률이 모두 양수인 공간에서, 역사로 정해지는 모든 열이 마팅게일에서 한 시각 앞서 정해지는 열을 뺀 꼴로 꼭 한 가지로 쓰인다는 두브 분해를 증명하고, 멈춘 값의 기댓값을 그 분해로 나타낸다.
requires: [finite-martingale, optional-stopping-theorem, martingales-of-the-simple-walk, martingale-on-a-path-space, conditional-expectation, conditional-expectation-as-a-function, discrete-probability-space, random-variable-and-its-distribution, expectation, linearity-of-expectation, finite-sum-of-reals, mathematical-induction, absolute-value, product-probability-space]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "MartingalePricingDiscreteModels.pdf, Appendix B, Theorem 15 과 그 증명 (p.25–26)"
    checked: original
    note: "출처는 상방 마팅게일(supermartingale)의 정의를 따로 적지 않고 Theorem 15 의 진술과 증명에서 쓰며, (b)의 증명 끝(p.26)에서 상방 마팅게일의 두브 분해의 마팅게일 부분을 복제한다고 말한다. 이 항목은 두 낱말의 뜻과 분해를 유한한 공간에서 따로 진술하고 증명한다. 출처의 시각의 끝은 T 이고 이 항목은 N 이다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Probability/Discrete/DoobDecomposition.lean, doob_decomposition_unique (72–81행), doob_decomposition (88–101행), predictablePart_succ_ae_eq (104–110행), Supermartingale.ae_antitone_predictablePart (128–134행)"
    checked: original
    note: "출처는 측도론의 확률공간에서 U = M + A 로 쓰고 거의 어디서나 하나라고 진술하며, 상방 마팅게일의 A 가 늘지 않는다고 한다. 이 항목은 A 의 부호를 바꾸어 U = M − A 로 쓰므로 상방 마팅게일의 A 가 줄지 않는다. 확률이 모두 양수라고 가정하므로 등식은 모든 결과에서 성립한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
이산 확률공간은 [[discrete-probability-space|이산 확률공간]]의 것이고, 확률변수, 사건 $\{X = x\}$, 지시확률변수 $\chi_E$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이며, 기댓값은 [[expectation|기댓값]]의 것이다. 역사의 자료, $Z_{\le t}$, 시각 $t$까지로 정해지는 함수와 사건, 마팅게일, 하방 마팅게일은 [[finite-martingale|유한 시각의 마팅게일]]의 것이고, 멈춤 시각 $\tau$, 멈춘 값 $M_\tau$, 멈춘 과정은 [[optional-stopping-theorem|선택적 멈춤 정리]]의 것이다. 확률변수 $X$의 조건부 기댓값 $\mathbb{E}(X \mid Z_{\le t}) : \Omega \to \mathbb{R}$는 [[conditional-expectation-as-a-function|함수로서의 조건부 기댓값]]의 것이다. 아래에서 $N$은 $0$ 이상인 정수, $(\Omega, m)$은 이산 확률공간, $Z_0, \dots, Z_N$은 그 위의 역사의 자료이다.

**적응된 열.** 확률변수의 열 $X_0, \dots, X_N$이 정확히 다음을 만족할 때, 이 열을 그 역사의 자료에 **적응된 열**(adapted sequence)이라 한다. $0 \le t \le N$인 모든 정수 $t$에서 $X_t$는 시각 $t$까지로 정해진다.

**상방 마팅게일.** 기댓값이 있는 확률변수로 된 적응된 열 $M_0, \dots, M_N$이 정확히 다음을 만족할 때, 이 열을 **상방 마팅게일**(supermartingale)이라 한다. 역사의 자료가 집합 $S$에 값을 갖는다고 하면, $0 \le t < N$인 모든 정수 $t$와 모든 함수 $h : \{0, \dots, t\} \to S$에서, $A = \{Z_{\le t} = h\}$로 두면
$$
\mathbb{E}(M_{t+1}\,\chi_A) \le \mathbb{E}(M_t\,\chi_A)
$$
이다.

**다음부터 $\Omega$는 유한집합이고 모든 $\omega \in \Omega$에서 $m(\omega) > 0$이라 한다.** 그러면 모든 확률변수의 기댓값이 있다. 또 모든 $\omega$에서 $P(Z_{\le t} = Z_{\le t}(\omega)) \ge m(\omega) > 0$이므로, $\mathbb{E}(X \mid Z_{\le t})(\omega)$는 모든 $\omega \in \Omega$에서 사건 $\{Z_{\le t} = Z_{\le t}(\omega)\}$가 주어졌을 때의 $X$의 조건부 기댓값이다. 확률변수 사이의 등식과 부등식은 모든 $\omega \in \Omega$에서 성립한다는 뜻이다.

다음이 성립한다. 아래에서 $X$, $X'$, $W$는 확률변수이고 $U_0, \dots, U_N$과 $M_0, \dots, M_N$은 적응된 열이다.

1. (조건부 기댓값의 계산) $0 \le s \le t \le N$이고 $c$가 실수라 하자.
   - (i) $\mathbb{E}(X \mid Z_{\le t})$는 시각 $t$까지로 정해진다. $X$가 시각 $t$까지로 정해지면 $\mathbb{E}(X \mid Z_{\le t}) = X$이다.
   - (ii) $\mathbb{E}(cX + X' \mid Z_{\le t}) = c\,\mathbb{E}(X \mid Z_{\le t}) + \mathbb{E}(X' \mid Z_{\le t})$이고, $X \le X'$이면 $\mathbb{E}(X \mid Z_{\le t}) \le \mathbb{E}(X' \mid Z_{\le t})$이다.
   - (iii) $W$가 시각 $t$까지로 정해지면 $\mathbb{E}(WX \mid Z_{\le t}) = W\,\mathbb{E}(X \mid Z_{\le t})$이다.
   - (iv) $\mathbb{E}\bigl(\mathbb{E}(X \mid Z_{\le t}) \mid Z_{\le s}\bigr) = \mathbb{E}(X \mid Z_{\le s})$이고 $\mathbb{E}\bigl(\mathbb{E}(X \mid Z_{\le t})\bigr) = \mathbb{E}(X)$이다.
   - (v) $X \le X'$이고 $\mathbb{E}(X) = \mathbb{E}(X')$이면 $X = X'$이다.
2. (상방 마팅게일의 판정)
   - (i) $M_0, \dots, M_N$이 상방 마팅게일인 것은 정확히 $-M_0, \dots, -M_N$이 하방 마팅게일일 때이고, 또 정확히 $0 \le t < N$인 모든 $t$에서 $\mathbb{E}(M_{t+1} \mid Z_{\le t}) \le M_t$일 때이다. 마팅게일인 것은 정확히 상방 마팅게일이면서 하방 마팅게일일 때이다.
   - (ii) $0 \le t \le t' \le N$이라 하자. $M_0, \dots, M_N$이 상방 마팅게일이면 $\mathbb{E}(M_{t'} \mid Z_{\le t}) \le M_t$이고 $\mathbb{E}(M_{t'}) \le \mathbb{E}(M_t)$이다. 하방 마팅게일이면 두 부등호의 방향이 반대이고, 마팅게일이면 둘 다 등호이다.
3. (**두브 분해**) 적응된 열 $U_0, \dots, U_N$마다 다음을 만족하는 마팅게일 $M_0, \dots, M_N$과 확률변수의 열 $A_0, \dots, A_N$이 꼭 하나씩 있다.
   $$
   U_t = M_t - A_t \quad (0 \le t \le N)
   $$
   이고, $A_0 = 0$이며, $1 \le t \le N$인 모든 $t$에서 $A_t$는 시각 $t - 1$까지로 정해진다. 그 $A_t$는
   $$
   A_t = \sum_{s=1}^{t} \bigl(U_{s-1} - \mathbb{E}(U_s \mid Z_{\le s-1})\bigr)
   $$
   이다. 이 두 열 $M$, $A$를 $U_0, \dots, U_N$의 **두브 분해**(Doob decomposition)라 한다. $U_0, \dots, U_N$이 상방 마팅게일인 것은 정확히 $0 \le t < N$인 모든 $t$에서 $A_t \le A_{t+1}$일 때이고, 마팅게일인 것은 정확히 모든 $A_t$가 $0$일 때이다.
4. (멈추기) $\tau$, $\tau'$이 멈춤 시각이라 하자.
   - (i) $U_0, \dots, U_N$의 두브 분해가 $M$, $A$이면 $\mathbb{E}(U_\tau) = \mathbb{E}(U_0) - \mathbb{E}(A_\tau)$이다.
   - (ii) $U_0, \dots, U_N$이 상방 마팅게일이면 멈춘 과정 $U_{\min\{\tau, 0\}}, \dots, U_{\min\{\tau, N\}}$도 상방 마팅게일이고, $\mathbb{E}(U_N) \le \mathbb{E}(U_\tau) \le \mathbb{E}(U_0)$이다. 모든 $\omega$에서 $\tau'(\omega) \le \tau(\omega)$이면 $\mathbb{E}(U_\tau) \le \mathbb{E}(U_{\tau'})$이다.
:::

:::english
Discrete probability spaces are as in the entry on discrete probability spaces; random variables, the events $\{X = x\}$, and indicator random variables $\chi_E$ are as in the entry on random variables and their distributions; expected values are as in the entry on expected value. History data, $Z_{\le t}$, functions and events determined by time $t$, martingales, and submartingales are as in the entry on finite-time martingales; stopping times $\tau$, stopped values $M_\tau$, and stopped processes are as in the entry on the optional stopping theorem. The conditional expectation $\mathbb{E}(X \mid Z_{\le t}) : \Omega \to \mathbb{R}$ of a random variable $X$ is as in the entry on conditional expectation as a function. Below, $N$ is a nonnegative integer, $(\Omega, m)$ is a discrete probability space, and $Z_0, \dots, Z_N$ are history data on it.

**Adapted sequences.** A sequence of random variables $X_0, \dots, X_N$ is called an **adapted sequence** with respect to the history data exactly when the following holds: for all integers $t$ with $0 \le t \le N$, $X_t$ is determined by time $t$.

**Supermartingales.** An adapted sequence $M_0, \dots, M_N$ of random variables having expected values is called a **supermartingale** exactly when the following holds. Say the history data take values in a set $S$. For all integers $t$ with $0 \le t < N$ and all functions $h : \{0, \dots, t\} \to S$, with $A = \{Z_{\le t} = h\}$,
$$
\mathbb{E}(M_{t+1}\,\chi_A) \le \mathbb{E}(M_t\,\chi_A).
$$

**From now on, $\Omega$ is a finite set and $m(\omega) > 0$ for all $\omega \in \Omega$.** Then every random variable has an expected value. Also $P(Z_{\le t} = Z_{\le t}(\omega)) \ge m(\omega) > 0$ for all $\omega$, so for every $\omega \in \Omega$, $\mathbb{E}(X \mid Z_{\le t})(\omega)$ is the conditional expectation of $X$ given the event $\{Z_{\le t} = Z_{\le t}(\omega)\}$. Equalities and inequalities between random variables mean that they hold at every $\omega \in \Omega$.

The following hold. Below, $X$, $X'$, $W$ are random variables and $U_0, \dots, U_N$ and $M_0, \dots, M_N$ are adapted sequences.

1. (Computing with conditional expectations) Let $0 \le s \le t \le N$ and let $c$ be a real number.
   - (i) $\mathbb{E}(X \mid Z_{\le t})$ is determined by time $t$. If $X$ is determined by time $t$, then $\mathbb{E}(X \mid Z_{\le t}) = X$.
   - (ii) $\mathbb{E}(cX + X' \mid Z_{\le t}) = c\,\mathbb{E}(X \mid Z_{\le t}) + \mathbb{E}(X' \mid Z_{\le t})$, and if $X \le X'$, then $\mathbb{E}(X \mid Z_{\le t}) \le \mathbb{E}(X' \mid Z_{\le t})$.
   - (iii) If $W$ is determined by time $t$, then $\mathbb{E}(WX \mid Z_{\le t}) = W\,\mathbb{E}(X \mid Z_{\le t})$.
   - (iv) $\mathbb{E}\bigl(\mathbb{E}(X \mid Z_{\le t}) \mid Z_{\le s}\bigr) = \mathbb{E}(X \mid Z_{\le s})$ and $\mathbb{E}\bigl(\mathbb{E}(X \mid Z_{\le t})\bigr) = \mathbb{E}(X)$.
   - (v) If $X \le X'$ and $\mathbb{E}(X) = \mathbb{E}(X')$, then $X = X'$.
2. (Criteria for supermartingales)
   - (i) $M_0, \dots, M_N$ is a supermartingale exactly when $-M_0, \dots, -M_N$ is a submartingale, and also exactly when $\mathbb{E}(M_{t+1} \mid Z_{\le t}) \le M_t$ for all $t$ with $0 \le t < N$. It is a martingale exactly when it is both a supermartingale and a submartingale.
   - (ii) Let $0 \le t \le t' \le N$. If $M_0, \dots, M_N$ is a supermartingale, then $\mathbb{E}(M_{t'} \mid Z_{\le t}) \le M_t$ and $\mathbb{E}(M_{t'}) \le \mathbb{E}(M_t)$. If it is a submartingale, both inequalities are reversed, and if it is a martingale, both are equalities.
3. (**Doob decomposition**) For each adapted sequence $U_0, \dots, U_N$ there are exactly one martingale $M_0, \dots, M_N$ and exactly one sequence of random variables $A_0, \dots, A_N$ satisfying the following:
   $$
   U_t = M_t - A_t \quad (0 \le t \le N),
   $$
   $A_0 = 0$, and $A_t$ is determined by time $t - 1$ for all $t$ with $1 \le t \le N$. This $A_t$ is
   $$
   A_t = \sum_{s=1}^{t} \bigl(U_{s-1} - \mathbb{E}(U_s \mid Z_{\le s-1})\bigr).
   $$
   These two sequences $M$, $A$ are called the **Doob decomposition** of $U_0, \dots, U_N$. The sequence $U_0, \dots, U_N$ is a supermartingale exactly when $A_t \le A_{t+1}$ for all $t$ with $0 \le t < N$, and a martingale exactly when all $A_t$ are $0$.
4. (Stopping) Let $\tau$, $\tau'$ be stopping times.
   - (i) If $M$, $A$ is the Doob decomposition of $U_0, \dots, U_N$, then $\mathbb{E}(U_\tau) = \mathbb{E}(U_0) - \mathbb{E}(A_\tau)$.
   - (ii) If $U_0, \dots, U_N$ is a supermartingale, then so is the stopped process $U_{\min\{\tau, 0\}}, \dots, U_{\min\{\tau, N\}}$, and $\mathbb{E}(U_N) \le \mathbb{E}(U_\tau) \le \mathbb{E}(U_0)$. If $\tau'(\omega) \le \tau(\omega)$ for all $\omega$, then $\mathbb{E}(U_\tau) \le \mathbb{E}(U_{\tau'})$.
:::

## 직관

마팅게일이 공정한 내기의 재산이라면 상방 마팅게일은 불리하거나 공정한 내기의 재산입니다. 지금까지 무엇을 보았든 다음 재산의 평균은 지금의 재산을 넘지 않습니다.

두브 분해는 재산의 변화를 둘로 나눕니다. 한 시각이 지날 때마다 평균하여 얼마를 잃는지는 판을 벌이기 전에 이미 계산할 수 있습니다. 그 손실을 처음부터 쌓은 것이 $A_t$입니다. 잃은 만큼을 도로 채워 주면 남은 내기는 공정해지고, 그것이 $M_t = U_t + A_t$입니다. 자릿세를 받는 노름판에 비길 수 있습니다. $A_t$는 지금까지 낸 자릿세이고, 판마다 낼 돈은 그 판의 결과를 보기 전에 정해집니다. 이 비유에서 자릿세가 음수일 수도 있는데, 그러면 $U$는 상방 마팅게일이 아닙니다.

$A_t$가 한 시각 앞서 정해진다는 조건이 분해를 하나로 묶습니다. 마팅게일이 한 시각 앞서 정해지면 다음 값이 그 평균과 같으므로 지금 값에서 움직일 수 없기 때문입니다.

결과의 확률이 모두 양수라는 가정은 "확률이 $0$인 역사는 빼고"라는 단서를 없애려고 둡니다. 확률이 $0$인 결과가 있는 유한한 공간에서는 그런 결과를 표본공간에서 빼면 이 가정이 성립합니다.

## 증명

:::idea
조건부 기댓값의 성질은 [[conditional-expectation-as-a-function|함수로서의 조건부 기댓값]]의 것을 옮긴 것입니다. 두브 분해에서는 한 시각마다의 평균 손실을 쌓아 $A$를 만들고, 두 분해의 차가 한 시각 앞서 정해지는 마팅게일임을 봅니다.
:::

:::hint
$D_{t+1} = U_t - \mathbb{E}(U_{t+1} \mid Z_{\le t})$로 두고 $U_{t+1} + D_{t+1}$의 조건부 기댓값을 구해 보세요.
:::

:::hint
$L_0 = 0$인 마팅게일 $L_0, \dots, L_N$에서 모든 $L_{t+1}$이 시각 $t$까지로 정해지면 $L_1$은 무엇일까요?
:::

:::proof
[[finite-martingale|유한 시각의 마팅게일]]의 번호를 "마팅게일의 (1)", [[conditional-expectation-as-a-function|함수로서의 조건부 기댓값]]의 번호를 "조건부의 (1)"처럼 쓴다. $\Omega$가 유한하므로 [[expectation|기댓값]]의 (3)의 (iii)에 의해 모든 확률변수의 기댓값이 있다. 조건부 기댓값을 정할 때 쓰는 집합 $\Omega_{Z_{\le t}}$는 진술에서 본 대로 $\Omega$이므로, 조건부의 번호에서 "$\Omega_Y$ 위에서"라는 단서는 모든 $\omega \in \Omega$에서라는 뜻이 된다.

**1의 증명.** (i) $\mathbb{E}(X \mid Z_{\le t})$는 $Z_{\le t}$의 함수이므로 마팅게일의 (1)의 (ii)에 의해 시각 $t$까지로 정해진다. $X$가 시각 $t$까지로 정해지면 같은 (ii)에 의해 $X$는 $Z_{\le t}$의 함수이다($Z_{\le t}$가 갖지 않는 값에서는 $0$으로 정한다). 그래서 조건부의 (3)의 마지막 문장에 의해 $\mathbb{E}(X \mid Z_{\le t}) = X$이다.

(ii)는 조건부의 (2)의 (i)과 (ii)이다. (iii)은 (i)에서처럼 $W$가 $Z_{\le t}$의 함수이므로 조건부의 (3)이다.

(iv) $\{0, \dots, t\}$ 위의 함수를 $\{0, \dots, s\}$로 제한하는 함수를 $\varphi$라 하면 $Z_{\le s} = \varphi(Z_{\le t})$이므로 첫 등식은 조건부의 (4)이다. 둘째 등식은 조건부의 (1)의 (i)이다.

(v) $X' - X$는 $0$ 이상이고 [[linearity-of-expectation|기댓값의 선형성]]의 (2)에 의해 기댓값이 $0$이다. [[expectation|기댓값]]의 (1)의 (ii)에 의해 $m(\omega) > 0$인 모든 $\omega$, 곧 모든 $\omega \in \Omega$에서 $X'(\omega) - X(\omega) = 0$이다.

**2의 증명.** (i) 모든 사건 $A$에서 $\mathbb{E}(-M_t\,\chi_A) = -\mathbb{E}(M_t\,\chi_A)$이므로, $M_0, \dots, M_N$에 대한 상방 마팅게일의 부등식은 $-M_0, \dots, -M_N$에 대한 하방 마팅게일의 부등식과 같은 말이다. 조건부의 (7)에 의해 이것은 정확히 $0 \le t < N$인 모든 $t$에서 $\mathbb{E}(-M_{t+1} \mid Z_{\le t}) \ge -M_t$일 때이고, (1)의 (ii)에 의해 $\mathbb{E}(M_{t+1} \mid Z_{\le t}) \le M_t$와 같은 말이다. 등호는 정확히 $\le$와 $\ge$가 함께 성립할 때 성립하므로 마지막 문장도 나온다.

(ii) 상방 마팅게일이라 하고 $t$를 고정해 $t'$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $t' = t$이면 (1)의 (i)에 의해 등호가 성립한다. $t \le t' < N$에서 성립하면 (1)의 (iv), (ii)와 이 항목의 (2)의 (i)에 의해
$$
\begin{aligned}
&\mathbb{E}(M_{t'+1} \mid Z_{\le t}) \\
&\quad = \mathbb{E}\bigl(\mathbb{E}(M_{t'+1} \mid Z_{\le t'}) \mid Z_{\le t}\bigr) \\
&\quad \le \mathbb{E}(M_{t'} \mid Z_{\le t}) \le M_t
\end{aligned}
$$
이다. 양쪽의 기댓값을 취하면 (1)의 (iv)와 [[linearity-of-expectation|기댓값의 선형성]]의 (3)의 (ii)에 의해 $\mathbb{E}(M_{t'}) \le \mathbb{E}(M_t)$이다. 하방 마팅게일에는 이것을 $-M_0, \dots, -M_N$에 쓰고, 마팅게일에는 두 결과를 합친다.

**3의 증명.** (있다) $1 \le s \le N$에서 $D_s = U_{s-1} - \mathbb{E}(U_s \mid Z_{\le s-1})$로 두고, $0 \le t \le N$에서 $A_t = \sum_{s=1}^{t} D_s$, $M_t = U_t + A_t$로 두자. $A_0$은 빈 합이므로 $0$이다. (1)의 (i)에 의해 $D_s$는 시각 $s - 1$까지로 정해지므로, $t \ge 1$이면 마팅게일의 (1)의 (i)과 (iii)에 의해 $A_t$는 시각 $t - 1$까지로 정해진다. 그래서 $M_t$는 시각 $t$까지로 정해진다. $0 \le t < N$이면 $A_{t+1}$이 시각 $t$까지로 정해지므로 (1)의 (i)과 (ii)에 의해
$$
\begin{aligned}
&\mathbb{E}(M_{t+1} \mid Z_{\le t}) \\
&\quad = \mathbb{E}(U_{t+1} \mid Z_{\le t}) + A_{t+1} \\
&\quad = \mathbb{E}(U_{t+1} \mid Z_{\le t}) + D_{t+1} + A_t \\
&\quad = U_t + A_t = M_t
\end{aligned}
$$
이다. 조건부의 (7)에 의해 $M_0, \dots, M_N$은 마팅게일이다.

(하나뿐이다) $M$, $A$와 $M'$, $A'$이 둘 다 조건을 만족한다고 하고 $L_t = M_t - M'_t$로 두자. $U_t = M_t - A_t = M'_t - A'_t$이므로 $L_t = A_t - A'_t$이다. 마팅게일의 (6)에 의해 $L_0, \dots, L_N$은 마팅게일이고 $L_0 = 0$이다. $0 \le t < N$이면 $L_{t+1} = A_{t+1} - A'_{t+1}$은 시각 $t$까지로 정해지므로 (1)의 (i)과 조건부의 (7)에 의해
$$
L_{t+1} = \mathbb{E}(L_{t+1} \mid Z_{\le t}) = L_t
$$
이다. 따라서 모든 $L_t$가 $0$이고 $M_t = M'_t$, $A_t = A'_t$이다.

(판정) $A_{t+1} - A_t = U_t - \mathbb{E}(U_{t+1} \mid Z_{\le t})$이므로, (2)의 (i)에 의해 $U_0, \dots, U_N$이 상방 마팅게일인 것은 정확히 $0 \le t < N$인 모든 $t$에서 $A_{t+1} - A_t \ge 0$일 때이다. 마팅게일인 것은 정확히 이 차가 모두 $0$일 때이고, $A_0 = 0$이므로 이것은 모든 $A_t$가 $0$이라는 것과 같다.

**4의 증명.** (i) 모든 $\omega$에서 $U_{\tau}(\omega) = M_{\tau}(\omega) - A_{\tau}(\omega)$이다. [[optional-stopping-theorem|선택적 멈춤 정리]]의 (3)의 (i)과 $M_0 = U_0 + A_0 = U_0$에 의해
$$
\begin{aligned}
\mathbb{E}(U_\tau) &= \mathbb{E}(M_\tau) - \mathbb{E}(A_\tau) \\
&= \mathbb{E}(M_0) - \mathbb{E}(A_\tau) \\
&= \mathbb{E}(U_0) - \mathbb{E}(A_\tau)
\end{aligned}
$$
이다.

(ii) (2)의 (i)에 의해 $-U_0, \dots, -U_N$은 하방 마팅게일이다. [[optional-stopping-theorem|선택적 멈춤 정리]]의 (2)에 의해 이것을 $\tau$에서 멈춘 과정도 하방 마팅게일이고, 그 $t$번째 항은 $-U_{\min\{\tau, t\}}$이므로 첫 주장이 나온다. 그 정리의 (3)의 (ii)와 (iii)을 $-U_0, \dots, -U_N$에 쓰고 부호를 바꾸면 나머지 부등식이 나온다.
:::

## 예시와 반례

:::example[공정한 걷기의 제곱에 음의 부호를 붙인 열]
$N \ge 1$이고 $X_1, \dots, X_N$이 서로 독립이며 각각 확률 $\tfrac12$로 $1$, $-1$이라 하고, $s_t = X_1 + \dots + X_t$, $Z_0 = 0$, $Z_t = X_t$라 합시다. 동전 $N$개의 [[product-probability-space|곱 확률공간]]에서 보면 결과는 $2^N$개이고 확률이 모두 양수입니다. $U_t = -s_t^2$으로 둡니다.

[[martingales-of-the-simple-walk|걷기의 마팅게일과 도박꾼의 파산]]의 (1)에 의해 $s_t^2 - t$는 마팅게일이므로 $M_t = t - s_t^2$도 마팅게일이고, $U_t = M_t - t$입니다. $A_t = t$는 $A_0 = 0$인 상수이므로 시각 $t - 1$까지로 정해집니다. 분해가 하나뿐이므로 이것이 두브 분해입니다. $A_t$가 늘어나므로 $U$는 상방 마팅게일입니다. (4)의 (i)은 모든 멈춤 시각에서 $\mathbb{E}(s_\tau^2) = \mathbb{E}(\tau)$라고 말합니다.
:::

:::example[역사에 따라 달라지는 손실]
$X$가 확률 $\tfrac12$로 $1$, $-1$이고 $N = 2$, $Z_0 = 0$, $Z_1 = Z_2 = X$, 표본공간이 $\{1, -1\}$이라 합시다. $U_0 = 0$, $U_1 = X$로 두고, $U_2$는 $X = 1$이면 $0$, $X = -1$이면 $-1$로 둡니다. 딴 돈을 다음 시각에 도로 내놓는 규칙입니다.

$D_1 = U_0 - \mathbb{E}(U_1 \mid Z_{\le 0}) = 0$이고, $D_2 = U_1 - U_2$는 $X = 1$이면 $1$, $X = -1$이면 $0$입니다. 따라서 $A_0 = A_1 = 0$이고 $A_2 = D_2$이며, $M_0 = 0$, $M_1 = X$, $M_2 = U_2 + A_2 = X$입니다. $A_2$는 상수가 아니지만 시각 $1$까지로 정해집니다.
:::

:::counterexample[기댓값만 줄어드는 열]
$X$가 확률 $\tfrac12$로 $1$, $-1$이고 $N = 2$, $Z_0 = 0$, $Z_1 = Z_2 = X$라 합시다. $M_0 = M_1 = 0$, $M_2 = X - \tfrac12$로 두면 기댓값은 $0, 0, -\tfrac12$로 늘지 않습니다. 그러나 $X = 1$인 역사에서 $\mathbb{E}(M_2 \mid Z_{\le 1}) = \tfrac12 > 0 = M_1$이므로 상방 마팅게일이 아닙니다.
:::

:::counterexample[한 시각 앞서 정해진다는 조건을 뺀 분해]
$N = 1$이고 $X$가 확률 $\tfrac12$로 $1$, $-1$, $Z_0 = 0$, $Z_1 = X$라 합시다. $U_0 = U_1 = 0$의 두브 분해는 $M_t = A_t = 0$입니다. $L_0 = 0$, $L_1 = X$로 두면 $L_0, L_1$은 마팅게일이고 $U_t = L_t - L_t$, $L_0 = 0$입니다. $A_t = L_t$로 둔 둘째 표현은 "$A_1$이 시각 $0$까지로 정해진다"만 어깁니다.
:::

:::remark[무한 시각의 상방 마팅게일과의 관계]
[[martingale-on-a-path-space|무한 시각의 마팅게일]]도 상방 마팅게일을 정의합니다. 거기서도 $(M_n)$이 상방 마팅게일인 것은 정확히 $(-M_n)$이 하방 마팅게일일 때이고, 하방 마팅게일은 그 항목의 (1)에 의해 시각 $N$까지만 본 열이 모든 $N$에서 유한 시각의 하방 마팅게일인 것과 같습니다. 그래서 두 상방 마팅게일도 같은 방법으로 대응합니다. 여기서 정의는 아무 이산 확률공간에서나 쓰고, (1)–(4)는 결과가 유한 개이고 확률이 모두 양수일 때의 것입니다.
:::

## 확인 질문

:::check[상방 마팅게일의 처음 기댓값과 마지막 기댓값이 같으면 마팅게일인가?]
이 항목의 (3), (4)가 쓰는 가정 아래에서는 그렇습니다. 값이 $N$인 상수함수를 $\tau$로 두면 (4)의 (i)에 의해 $\mathbb{E}(A_N) = 0$입니다. $0 = A_0 \le A_t \le A_N$이므로 (1)의 (v)에 의해 $A_N = 0$이고 모든 $A_t$가 $0$입니다. (3)에 의해 마팅게일입니다.
:::

:::check[두 상방 마팅게일의 값을 시각마다 견주어 작은 쪽, 큰 쪽을 적은 열도 상방 마팅게일인가?]
작은 쪽은 그렇습니다. $M$, $M'$이 상방 마팅게일이면 (1)의 (ii)에 의해 $\min\{M_{t+1}, M'_{t+1}\}$의 조건부 기댓값은 $M_{t+1}$의 것과 $M'_{t+1}$의 것을 모두 넘지 않으므로 $M_t$와 $M'_t$를 모두 넘지 않습니다. 큰 쪽은 아닐 수 있습니다. $N = 1$이고 $X$가 확률 $\tfrac12$로 $1$, $-1$일 때 $M_0 = 0$, $M_1 = X$와 $M'_0 = M'_1 = 0$을 견주면 큰 쪽의 기댓값은 $0$에서 $\tfrac12$로 늘어납니다.
:::
