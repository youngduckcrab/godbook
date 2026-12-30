---
title: 함수로서의 조건부 기댓값
title_en: Conditional Expectation as a Function
aliases: [조건부 기댓값 확률변수, 탑 성질, 전체 기댓값의 법칙, 두브 마팅게일, 가장 좋은 예측, conditional expectation given a random variable, tower property, taking out what is known, Doob martingale, best predictor]
kind: theorem
field: probability
msc: ["60A05", "60G42"]
level: undergrad
summary: "이산 확률공간에서 Y 의 값을 알 때의 X 의 평균을 Y 의 함수 𝔼(X | Y) 로 모은다. 이 함수를 정하는 등식, 선형성, 아는 것 꺼내기, 탑 성질, 독립일 때의 값을 증명하고, Y 로 X 를 가장 잘 예측하는 함수라는 것과 마팅게일을 이 말로 적는 방법을 보인다."
requires: [discrete-probability-space, properties-of-probability, random-variable-and-its-distribution, expectation, linearity-of-expectation, conditional-expectation, independent-random-variables, variance, finite-martingale, martingale-on-a-path-space, path-space-over-countable-times, expectation-on-a-path-space, absolute-value]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "3장 2절, Remark 2.4 (p.81), Definition 2.5, Remark 2.6 (p.81), Definition 2.12, Remark 2.13, Remark 2.14, Remark 2.16 (p.82), Theorem 2.18 (p.83), 4장 1절, Example 1.5 (p.96)"
    checked: original
    note: "출처의 Definition 2.5 는 X 가 가산 개의 값을 갖는 경우에 E[Y | X] 를 f(X) 로 정하고, 확률이 0 인 값에서는 0 으로 두기로 약속한다(Remark 2.4). 이 항목은 X 와 Y 의 자리를 바꾸어 이 정의를 쓴다. (6)은 출처가 L² 의 직교사영으로 조건부 기댓값을 다시 정하는 것(Definition 2.12, Remark 2.13)에 해당하며, 사영을 쓰지 않고 등식을 직접 셈한다. (8)은 Example 1.5 에 해당한다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "2.3절, 식 (2.2) (p.26), Theorem 2.3.3 (p.27), 2.5절 Exercise 2.2, 2.4, 2.6 (p.34)"
    checked: original
    note: "Theorem 2.3.3 은 선형성, 아는 것 꺼내기, 거듭 조건 두기, 독립의 네 성질이고 출처는 증명을 적지 않는다. (2)의 (i), (3), (4), (5)가 이산 확률공간에서 이 넷에 해당하고, 여기서는 조각마다 셈해 증명한다. Exercise 2.2 와 2.6 은 차의 제곱의 평균이나 분산을 가장 작게 하는 것이 조건부 기댓값임을 묻고 (6)에 해당한다. Exercise 2.4 는 늘어나는 정보에 대한 조건부 기댓값의 열이 마팅게일임을 보이라는 것이고 (8)에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
이산 확률공간은 [[discrete-probability-space|이산 확률공간]]의 것이고, 확률변수와 사건 $\{Y = v\}$, 지시확률변수 $\chi_E$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이며, 기댓값은 [[expectation|기댓값]], 사건 $F$가 주어졌을 때의 조건부 기댓값 $\mathbb{E}(X \mid F)$는 [[conditional-expectation|조건부 기댓값]]의 것이다. $(\Omega, m)$은 이산 확률공간이고 $P$, $\mathbb{E}$는 그 확률과 기댓값이다. $X$, $X'$은 기댓값이 있는 확률변수, $V$, $V'$은 집합, $Y : \Omega \to V$는 함수이다. $P(Y = Y(\omega)) > 0$인 $\omega \in \Omega$ 전체의 집합을 $\Omega_Y$로 쓴다. $m(\omega) > 0$이면 $\omega \in \Omega_Y$이므로 $P(\Omega_Y) = 1$이다.

**함수로서의 조건부 기댓값.** 함수 $\mathbb{E}(X \mid Y) : \Omega \to \mathbb{R}$를
$$
\begin{aligned}
&\mathbb{E}(X \mid Y)(\omega) \\
&\ = \begin{cases} \mathbb{E}(X \mid Y = Y(\omega)) & (\omega \in \Omega_Y), \\ 0 & (\text{그 밖}) \end{cases}
\end{aligned}
$$
로 정하고 $Y$가 주어졌을 때 $X$의 **조건부 기댓값**이라 한다. $\mathbb{E}(X \mid Y = v)$는 사건 $\{Y = v\}$가 주어졌을 때의 것이다. 함수 $h : V \to \mathbb{R}$에 대하여 $\omega$에서의 값이 $h(Y(\omega))$인 확률변수를 $h(Y)$로 쓰고, 이런 꼴의 확률변수를 **$Y$의 함수**라 한다. $\mathbb{E}(X \mid Y)$는 $Y$의 함수이다.

다음이 성립한다.

1. (정하는 등식)
   - (i) $\mathbb{E}(X \mid Y)$의 기댓값이 있고, 모든 $v \in V$에서
     $$
     \begin{aligned}
     &\mathbb{E}\bigl(\mathbb{E}(X \mid Y)\,\chi_{\{Y = v\}}\bigr) \\
     &\quad = \mathbb{E}(X\,\chi_{\{Y = v\}})
     \end{aligned}
     $$
     이다. $\mathbb{E}\bigl(\mathbb{E}(X \mid Y)\bigr) = \mathbb{E}(X)$이다.
   - (ii) $W$가 기댓값이 있는 $Y$의 함수이고 모든 $v \in V$에서 $\mathbb{E}(W\chi_{\{Y = v\}}) = \mathbb{E}(X\chi_{\{Y = v\}})$이면, $\Omega_Y$의 모든 원소에서 $W = \mathbb{E}(X \mid Y)$이다.
2. (선형성과 크기)
   - (i) $c$가 실수이면 $\mathbb{E}(cX + X' \mid Y) = c\,\mathbb{E}(X \mid Y) + \mathbb{E}(X' \mid Y)$이다.
   - (ii) 모든 $\omega$에서 $X(\omega) \le X'(\omega)$이면 $\mathbb{E}(X \mid Y) \le \mathbb{E}(X' \mid Y)$이다. 언제나 $|\mathbb{E}(X \mid Y)| \le \mathbb{E}(|X| \mid Y)$이다. $\mathbb{E}(X^2) < \infty$이면 $\mathbb{E}(X \mid Y)^2 \le \mathbb{E}(X^2 \mid Y)$이다.
3. (아는 것 꺼내기) $W$가 $Y$의 함수이고 $WX$의 기댓값이 있으면 $\mathbb{E}(WX \mid Y) = W\,\mathbb{E}(X \mid Y)$이다. 따라서 $\mathbb{E}(WX) = \mathbb{E}\bigl(W\,\mathbb{E}(X \mid Y)\bigr)$이다. $W$의 기댓값이 있으면 $\Omega_Y$ 위에서 $\mathbb{E}(W \mid Y) = W$이다.
4. (탑 성질) $\varphi : V \to V'$이 함수이고 $Y' = \varphi(Y)$이면
   $$
   \mathbb{E}\bigl(\mathbb{E}(X \mid Y) \mid Y'\bigr) = \mathbb{E}(X \mid Y')
   $$
   이다.
5. (독립) $X$와 $Y$가 [[independent-random-variables|독립]]이면 $\Omega_Y$ 위에서 $\mathbb{E}(X \mid Y) = \mathbb{E}(X)$이다.
6. (가장 좋은 예측) $\mathbb{E}(X^2) < \infty$이고 $W$가 $\mathbb{E}(W^2) < \infty$인 $Y$의 함수이면, $\hat{X} = \mathbb{E}(X \mid Y)$에 대하여 $\mathbb{E}(\hat{X}^2) < \infty$이고
   $$
   \begin{aligned}
   &\mathbb{E}\bigl((X - W)^2\bigr) \\
   &\quad = \mathbb{E}\bigl((X - \hat{X})^2\bigr) \\
   &\qquad + \mathbb{E}\bigl((\hat{X} - W)^2\bigr)
   \end{aligned}
   $$
   이다. 따라서 $\mathbb{E}((X - W)^2)$은 $W = \hat{X}$일 때 가장 작고, 최솟값을 주는 $W$는 $\Omega_Y$ 위에서 $\hat{X}$와 같다.
7. (마팅게일을 읽는 방법) $Z_0, \dots, Z_N$이 $(\Omega, m)$ 위의 역사의 자료이고, $M_0, \dots, M_N$은 $M_t$가 시각 $t$까지로 정해지는 기댓값이 있는 확률변수의 열이라 하자([[finite-martingale|유한 시각의 마팅게일]]). $M_0, \dots, M_N$이 마팅게일인 것은 정확히 $0 \le t < N$인 모든 $t$에서 $\mathbb{E}(M_{t+1} \mid Z_{\le t}) = M_t$가 $\Omega_{Z_{\le t}}$ 위에서 성립할 때이다. 등호를 $\ge$로 바꾸면 하방 마팅게일의 판정이 된다.
8. (정보를 늘려 가며 예측하기)
   - (i) (7)의 역사의 자료에서 $M_t = \mathbb{E}(X \mid Z_{\le t})$로 두면 $M_0, \dots, M_N$은 마팅게일이다. $X$가 시각 $N$까지로 정해지면 $\Omega_{Z_{\le N}}$ 위에서 $M_N = X$이다.
   - (ii) $\Omega_\infty = S^{\mathbb{Z}_{\ge 0}}$과 그 위의 확률 $P_\infty$, 기댓값 $\mathbb{E}_\infty$가 [[martingale-on-a-path-space|무한 시각의 마팅게일]]의 것이고 $f : \Omega_\infty \to \mathbb{R}$가 적분가능하다고 하자($f$는 유한 시각의 함수가 아니어도 된다). $x \in \Omega_\infty$와 $n \ge 0$에 대하여 $u = x|_{\{0, \dots, n\}}$으로 두고, $P_\infty([u]) > 0$이면 $M_n(x) = \mathbb{E}_\infty(f\chi_{[u]})/P_\infty([u])$, 아니면 $M_n(x) = 0$으로 정한 $(M_n)_{n \ge 0}$은 마팅게일이고 모든 $n$에서 $\mathbb{E}_\infty(|M_n|) \le \mathbb{E}_\infty(|f|)$이다.
:::

:::english
Discrete probability spaces are as in the entry on discrete probability spaces; random variables, events $\{Y = v\}$ and indicator random variables $\chi_E$ as in the entry on random variables and their distributions; expectation as in the entry on expectation; and the conditional expectation $\mathbb{E}(X \mid F)$ given an event $F$ as in the entry on conditional expectation. $(\Omega, m)$ is a discrete probability space with probability $P$ and expectation $\mathbb{E}$. $X$, $X'$ are random variables whose expectations exist, $V$, $V'$ are sets, and $Y : \Omega \to V$ is a function. We write $\Omega_Y$ for the set of all $\omega \in \Omega$ with $P(Y = Y(\omega)) > 0$. If $m(\omega) > 0$ then $\omega \in \Omega_Y$, so $P(\Omega_Y) = 1$.

**Conditional expectation as a function.** Define the function $\mathbb{E}(X \mid Y) : \Omega \to \mathbb{R}$ by
$$
\begin{aligned}
&\mathbb{E}(X \mid Y)(\omega) \\
&\ = \begin{cases} \mathbb{E}(X \mid Y = Y(\omega)) & (\omega \in \Omega_Y), \\ 0 & (\text{otherwise}) \end{cases}
\end{aligned}
$$
and call it the **conditional expectation** of $X$ given $Y$. Here $\mathbb{E}(X \mid Y = v)$ is the one given the event $\{Y = v\}$. For a function $h : V \to \mathbb{R}$ we write $h(Y)$ for the random variable whose value at $\omega$ is $h(Y(\omega))$, and call random variables of this form **functions of $Y$**. $\mathbb{E}(X \mid Y)$ is a function of $Y$.

The following hold.

1. (Defining equalities)
   - (i) The expectation of $\mathbb{E}(X \mid Y)$ exists, and for every $v \in V$
     $$
     \begin{aligned}
     &\mathbb{E}\bigl(\mathbb{E}(X \mid Y)\,\chi_{\{Y = v\}}\bigr) \\
     &\quad = \mathbb{E}(X\,\chi_{\{Y = v\}}).
     \end{aligned}
     $$
     Moreover $\mathbb{E}\bigl(\mathbb{E}(X \mid Y)\bigr) = \mathbb{E}(X)$.
   - (ii) If $W$ is a function of $Y$ whose expectation exists and $\mathbb{E}(W\chi_{\{Y = v\}}) = \mathbb{E}(X\chi_{\{Y = v\}})$ for every $v \in V$, then $W = \mathbb{E}(X \mid Y)$ at every element of $\Omega_Y$.
2. (Linearity and size)
   - (i) If $c$ is a real number, then $\mathbb{E}(cX + X' \mid Y) = c\,\mathbb{E}(X \mid Y) + \mathbb{E}(X' \mid Y)$.
   - (ii) If $X(\omega) \le X'(\omega)$ for every $\omega$, then $\mathbb{E}(X \mid Y) \le \mathbb{E}(X' \mid Y)$. Always $|\mathbb{E}(X \mid Y)| \le \mathbb{E}(|X| \mid Y)$. If $\mathbb{E}(X^2) < \infty$, then $\mathbb{E}(X \mid Y)^2 \le \mathbb{E}(X^2 \mid Y)$.
3. (Taking out what is known) If $W$ is a function of $Y$ and the expectation of $WX$ exists, then $\mathbb{E}(WX \mid Y) = W\,\mathbb{E}(X \mid Y)$. Hence $\mathbb{E}(WX) = \mathbb{E}\bigl(W\,\mathbb{E}(X \mid Y)\bigr)$. If the expectation of $W$ exists, then $\mathbb{E}(W \mid Y) = W$ on $\Omega_Y$.
4. (Tower property) If $\varphi : V \to V'$ is a function and $Y' = \varphi(Y)$, then
   $$
   \mathbb{E}\bigl(\mathbb{E}(X \mid Y) \mid Y'\bigr) = \mathbb{E}(X \mid Y').
   $$
5. (Independence) If $X$ and $Y$ are independent, then $\mathbb{E}(X \mid Y) = \mathbb{E}(X)$ on $\Omega_Y$.
6. (Best prediction) If $\mathbb{E}(X^2) < \infty$ and $W$ is a function of $Y$ with $\mathbb{E}(W^2) < \infty$, then for $\hat{X} = \mathbb{E}(X \mid Y)$ we have $\mathbb{E}(\hat{X}^2) < \infty$ and
   $$
   \begin{aligned}
   &\mathbb{E}\bigl((X - W)^2\bigr) \\
   &\quad = \mathbb{E}\bigl((X - \hat{X})^2\bigr) \\
   &\qquad + \mathbb{E}\bigl((\hat{X} - W)^2\bigr).
   \end{aligned}
   $$
   Hence $\mathbb{E}((X - W)^2)$ is smallest for $W = \hat{X}$, and any $W$ attaining the minimum equals $\hat{X}$ on $\Omega_Y$.
7. (Reading martingales) Let $Z_0, \dots, Z_N$ be history data on $(\Omega, m)$ and let $M_0, \dots, M_N$ be random variables whose expectations exist, with $M_t$ determined by time $t$ (see the entry on finite-time martingales). $M_0, \dots, M_N$ is a martingale exactly when $\mathbb{E}(M_{t+1} \mid Z_{\le t}) = M_t$ holds on $\Omega_{Z_{\le t}}$ for all $t$ with $0 \le t < N$. Replacing the equality by $\ge$ gives the criterion for submartingales.
8. (Predicting with growing information)
   - (i) For the history data of (7), if $M_t = \mathbb{E}(X \mid Z_{\le t})$, then $M_0, \dots, M_N$ is a martingale. If $X$ is determined by time $N$, then $M_N = X$ on $\Omega_{Z_{\le N}}$.
   - (ii) Let $\Omega_\infty = S^{\mathbb{Z}_{\ge 0}}$, the probability $P_\infty$ on it and the expectation $\mathbb{E}_\infty$ be as in the entry on martingales on a path space, and let $f : \Omega_\infty \to \mathbb{R}$ be integrable ($f$ need not be a function of finitely many times). For $x \in \Omega_\infty$ and $n \ge 0$ put $u = x|_{\{0, \dots, n\}}$, and let $M_n(x) = \mathbb{E}_\infty(f\chi_{[u]})/P_\infty([u])$ if $P_\infty([u]) > 0$ and $M_n(x) = 0$ otherwise. Then $(M_n)_{n \ge 0}$ is a martingale and $\mathbb{E}_\infty(|M_n|) \le \mathbb{E}_\infty(|f|)$ for every $n$.
:::

## 직관

사건 $F$가 주어졌을 때의 조건부 기댓값은 수 하나입니다. 그런데 "내일의 값의 평균은 오늘의 값에 달려 있다"고 말할 때의 평균은 수 하나가 아니라 오늘의 값에 따라 달라지는 양입니다. $\mathbb{E}(X \mid Y)$는 이 양을 확률공간 위의 함수로 적은 것입니다. $\Omega$를 $Y$의 값에 따라 조각으로 나누고, 조각마다 $X$를 그 조각에서의 평균으로 바꾸어 놓습니다. 사진의 화소를 큰 칸으로 뭉개어 칸마다 평균 색을 칠하는 것과 같습니다.

이 그림에서 성질들이 읽힙니다. 뭉갠 뒤에도 전체 평균은 그대로입니다((1)). 칸마다 상수인 함수를 곱하는 일은 뭉개기 전에 하나 뒤에 하나 같습니다((3)). 작은 칸으로 뭉갠 다음 큰 칸으로 다시 뭉개면 처음부터 큰 칸으로 뭉갠 것과 같습니다((4)). $Y$가 $X$에 대하여 아무것도 알려 주지 않으면 모든 칸의 평균이 전체 평균입니다((5)).

(6)은 다른 쪽에서 본 모습입니다. $Y$의 값만 보고 $X$를 맞혀야 한다면 무엇이라고 답하는 것이 좋을까요? 틀린 정도를 차의 제곱의 평균으로 재면 답은 조각마다의 평균입니다. 통계학의 [[rao-blackwell-theorem|라오–블랙웰 정리]]도 추정량을 이런 조각마다의 평균으로 바꾸면 오차가 커지지 않는다는 생각을 씁니다.

(8)은 마팅게일이 어디에서 오는지를 보여 줍니다. 알고 싶은 값 $X$ 하나를 정해 두고, 정보가 늘어날 때마다 예측을 고칩니다. 오늘의 예측은 내일 하게 될 예측의 평균과 같아야 합니다. 내일의 예측이 평균하여 더 높을 것을 안다면 오늘 이미 높여 적었을 것이기 때문입니다.

## 증명

:::idea
$P(Y = v) > 0$인 조각 $\{Y = v\}$ 위에서 $\mathbb{E}(X \mid Y)$는 상수 $\mathbb{E}(X\chi_{\{Y = v\}})/P(Y = v)$이다. 그래서 모든 등식은 조각 하나에서 확인한 다음 조각에 걸쳐 더하면 된다. 확률이 $0$인 조각에서는 양쪽이 $0$이거나, 등식을 $\Omega_Y$ 위에서만 말한다.
:::

:::hint
(4)에서 $\{Y' = v'\}$은 $\varphi(v) = v'$인 $v$에 대한 $\{Y = v\}$들로 나뉜다. (1)의 (i)의 등식을 이런 $v$에 걸쳐 더한다.
:::

:::hint
(6)의 교차항은 $(X - \hat{X})(\hat{X} - W)$의 기댓값이다. $\hat{X} - W$는 $Y$의 함수이므로 (3)으로 꺼낼 수 있다.
:::

:::proof
[[conditional-expectation|조건부 기댓값]]의 번호를 "조건부의 (n)"으로 인용한다. $v \in V$에 대하여 $F_v = \{Y = v\}$로 쓴다. $m(\omega) > 0$이면 $P(Y = Y(\omega)) \ge m(\omega) > 0$이다. $P(F_v) = 0$이면 $F_v$의 모든 원소에서 $m$의 값이 $0$이므로, 기댓값이 있는 모든 확률변수 $U$에서 $\mathbb{E}(U\chi_{F_v}) = 0$이다. 조건부의 (4)의 (i)을 함수 $Y$로 나눈 조각에 쓰면
$$
\begin{aligned}
\mathbb{E}(U) &= \sum_{v \in V} \mathbb{E}(U\chi_{F_v}), \\
\mathbb{E}(|U|) &= \sum_{v \in V} \mathbb{E}(|U|\chi_{F_v})
\end{aligned}
$$
이고, 둘째 등식은 기댓값이 없는 $U$에서도 $[0, \infty]$에서 성립한다. 이것을 조각의 합이라 부르자.

**(1)** (i) $P(F_v) > 0$이면 $F_v$ 위에서 $\mathbb{E}(X \mid Y)$는 상수 $\mathbb{E}(X \mid F_v)$이고, 조건부의 (1)의 (ii)에 의해 $P(F_v)\,\mathbb{E}(X \mid F_v) = \mathbb{E}(X\chi_{F_v})$이다. 따라서
$$
\begin{aligned}
&\mathbb{E}\bigl(|\mathbb{E}(X \mid Y)|\,\chi_{F_v}\bigr) \\
&\quad = |\mathbb{E}(X\chi_{F_v})| \le \mathbb{E}(|X|\chi_{F_v})
\end{aligned}
$$
이고 $P(F_v) = 0$이면 왼쪽은 $0$이다. 조각의 합에 의해 $\mathbb{E}\bigl(|\mathbb{E}(X \mid Y)|\bigr) \le \mathbb{E}(|X|) < \infty$이다. 절댓값 없이 셈하면 $P(F_v) > 0$일 때 진술의 등식이 나오고, $P(F_v) = 0$이면 양변이 $0$이다. 이 등식을 모든 $v$에 걸쳐 더하면 마지막 등식이다.

(ii) $\omega \in \Omega_Y$이고 $v = Y(\omega)$라 하자. $W$는 $F_v$ 위에서 상수 $W(\omega)$이므로 $W(\omega)P(F_v) = \mathbb{E}(W\chi_{F_v}) = \mathbb{E}(X\chi_{F_v})$이다. $P(F_v) > 0$으로 나누면 $W(\omega) = \mathbb{E}(X \mid F_v)$이다.

**(2)** $\Omega_Y$ 밖에서는 모든 식의 값이 $0$이다. $\omega \in \Omega_Y$이고 $F = \{Y = Y(\omega)\}$라 하자. (i)은 조건부의 (3)이다. (ii) $X \le X'$이면 $(X' - X)\chi_F \ge 0$이므로 $\mathbb{E}(X' \mid F) - \mathbb{E}(X \mid F) = \mathbb{E}\bigl((X' - X)\chi_F\bigr)/P(F) \ge 0$이다. $-|X| \le X \le |X|$에 이것과 (i)을 쓰면 절댓값의 부등식을 얻는다. $\mathbb{E}(X^2) < \infty$일 때 $c = \mathbb{E}(X \mid F)$로 두면 $0 \le \mathbb{E}\bigl((X - c)^2 \mid F\bigr) = \mathbb{E}(X^2 \mid F) - 2c \cdot c + c^2 = \mathbb{E}(X^2 \mid F) - c^2$이다.

**(3)** $\Omega_Y$ 밖에서는 양변이 $0$이다. $\omega \in \Omega_Y$, $v = Y(\omega)$이면 $F_v$ 위에서 $WX = W(\omega)X$이므로 $\mathbb{E}(WX \mid F_v) = W(\omega)\,\mathbb{E}(X \mid F_v)$이다(조건부의 (1)의 (iii)과 (3)). 둘째 등식은 (1)의 (i)의 마지막 등식을 $WX$에 쓴 것이다. 마지막 문장은 $X = 1$로 둔 것이다. 이때 $\Omega_Y$ 위에서 $\mathbb{E}(X \mid Y) = 1$이다.

**(4)** $v' \in V'$이라 하자. $\varphi(v) = v'$인 $v$에서는 $\chi_{F_v}\chi_{\{Y' = v'\}} = \chi_{F_v}$이고, 다른 $v$에서는 이 곱이 $0$이다. 조각의 합을 $U = X\chi_{\{Y' = v'\}}$과 $U = \mathbb{E}(X \mid Y)\chi_{\{Y' = v'\}}$에 쓰고 (1)의 (i)의 등식을 쓰면
$$
\begin{aligned}
&\mathbb{E}\bigl(\mathbb{E}(X \mid Y)\chi_{\{Y' = v'\}}\bigr) \\
&\quad = \sum_{v \in V,\ \varphi(v) = v'} \mathbb{E}\bigl(\mathbb{E}(X \mid Y)\chi_{F_v}\bigr) \\
&\quad = \sum_{v \in V,\ \varphi(v) = v'} \mathbb{E}(X\chi_{F_v}) \\
&\quad = \mathbb{E}(X\chi_{\{Y' = v'\}})
\end{aligned}
$$
이다. $P(Y' = v') > 0$이면 양 끝을 이 확률로 나누어 조각 $\{Y' = v'\}$ 위에서 진술의 등식을 얻고, $P(Y' = v') = 0$이면 그 조각에서 양변이 $0$이다.

**(5)** $\omega \in \Omega_Y$, $v = Y(\omega)$라 하자. $\chi_{F_v}$는 $Y$의 함수이므로 $X$와 $\chi_{F_v}$는 독립이고([[independent-random-variables|독립인 확률변수]]의 (2)의 (ii)), 조건부의 (5)에 의해 $\mathbb{E}(X \mid F_v) = \mathbb{E}(X)$이다.

**(6)** (2)의 (ii)와 (1)의 (i)에 의해 $\mathbb{E}(\hat{X}^2) \le \mathbb{E}\bigl(\mathbb{E}(X^2 \mid Y)\bigr) = \mathbb{E}(X^2) < \infty$이다. $D = \hat{X} - W$는 $Y$의 함수이고 $D^2 \le 2\hat{X}^2 + 2W^2$이므로 $\mathbb{E}(D^2) < \infty$이다. $|(X - \hat{X})D| \le (X - \hat{X})^2 + D^2$의 기댓값도 유한하다. (3)과 (2)의 (i)에 의해
$$
\begin{aligned}
&\mathbb{E}\bigl(D(X - \hat{X})\bigr) \\
&\quad = \mathbb{E}\bigl(D\,\mathbb{E}(X - \hat{X} \mid Y)\bigr) = 0
\end{aligned}
$$
이다. 여기서 $\Omega_Y$ 위에서 $\mathbb{E}(X - \hat{X} \mid Y) = \hat{X} - \hat{X} = 0$이고 밖에서도 $0$인 것을 썼다. $(X - W)^2 = (X - \hat{X})^2 + 2D(X - \hat{X}) + D^2$의 기댓값을 셈하면 진술의 등식을 얻는다. 최솟값을 주는 $W$에서는 $\mathbb{E}(D^2) = 0$이므로 $m(\omega) > 0$인 모든 $\omega$에서 $D(\omega) = 0$이다. $\Omega_Y$의 원소 $\omega$에서는 $P(Y = Y(\omega)) > 0$이므로 $Y(\omega') = Y(\omega)$이고 $m(\omega') > 0$인 $\omega'$이 있고, $D$가 $Y$의 함수이므로 $D(\omega) = D(\omega') = 0$이다.

**(7)** $h$가 $\{0, \dots, t\}$에서 역사의 자료의 값의 집합으로의 함수이고 $P(Z_{\le t} = h) > 0$이면, $Z_{\le t}(\omega) = h$인 $\omega$에서 $\mathbb{E}(M_{t+1} \mid Z_{\le t})(\omega) = \mathbb{E}(M_{t+1} \mid Z_{\le t} = h)$이다. 그러므로 [[finite-martingale|유한 시각의 마팅게일]]의 (2)를 옮겨 적은 것이다.

**(8)** (i) $M_t$는 $Z_{\le t}$의 함수이므로 시각 $t$까지로 정해지고, (1)의 (i)에 의해 기댓값이 있다. $t < N$일 때 $Z_{\le t}$는 $Z_{\le t+1}$을 $\{0, \dots, t\}$로 제한한 것이므로 $Z_{\le t+1}$의 함수이다. (4)에 의해 $\mathbb{E}(M_{t+1} \mid Z_{\le t}) = \mathbb{E}(X \mid Z_{\le t}) = M_t$이고, (7)에 의해 마팅게일이다. $X$가 시각 $N$까지로 정해지면 $X$는 $Z_{\le N}$의 함수이므로([[finite-martingale|유한 시각의 마팅게일]]의 (1)의 (ii)의 $g$를 나머지에서 $0$으로 정해 넓힌다) 마지막 문장은 (3)의 마지막 문장이다.

(ii) $M_n$은 $\{0, \dots, n\}$의 함수이다. $P_\infty([u]) > 0$이면 $\mathbb{E}_\infty(M_n\chi_{[u]}) = \mathbb{E}_\infty(f\chi_{[u]})$이다. $P_\infty([u]) = 0$이면 $f\chi_{[u]}$는 거의 확실히 $0$이므로 양변이 $0$이다. $\mathbb{E}_\infty(|M_n|\chi_{[u]}) = |\mathbb{E}_\infty(f\chi_{[u]})| \le \mathbb{E}_\infty(|f|\chi_{[u]})$이므로, [[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 (1)의 (i)과 (4)에 의해
$$
\begin{aligned}
\mathbb{E}_\infty(|M_n|) &= \sum_{u} \mathbb{E}_\infty(|M_n|\chi_{[u]}) \\
&\le \sum_{u} \mathbb{E}_\infty(|f|\chi_{[u]}) \\
&= \mathbb{E}_\infty(|f|)
\end{aligned}
$$
이다($u$는 $S^{\{0, \dots, n\}}$의 원소이다). $u \in S^{\{0, \dots, n\}}$일 때 $[u]$는 $v|_{\{0, \dots, n\}} = u$인 $v \in S^{\{0, \dots, n+1\}}$의 $[v]$들로 나뉜다. 적분가능한 함수 $M_{n+1}\chi_{[u]}$와 $f\chi_{[u]}$에 [[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 (4)를 시각 $\{0, \dots, n+1\}$로 쓰면
$$
\begin{aligned}
&\mathbb{E}_\infty(M_{n+1}\chi_{[u]}) = \sum_{v} \mathbb{E}_\infty(M_{n+1}\chi_{[v]}) \\
&\quad = \sum_{v} \mathbb{E}_\infty(f\chi_{[v]}) = \mathbb{E}_\infty(f\chi_{[u]}) \\
&\quad = \mathbb{E}_\infty(M_n\chi_{[u]})
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[주사위의 눈과 짝홀]
공정한 주사위의 눈을 $X$라 하고, $X$가 짝수이면 $Y = 0$, 홀수이면 $Y = 1$이라 하자. $\mathbb{E}(X \mid Y)$는 눈이 $2$, $4$, $6$일 때 $4$이고 $1$, $3$, $5$일 때 $3$이다. 그 평균은 $\tfrac{1}{2} \cdot 4 + \tfrac{1}{2} \cdot 3 = \tfrac{7}{2} = \mathbb{E}(X)$이다. 짝홀만 알고 눈을 맞힐 때 오차의 제곱의 평균은 두 조각에서 모두 $\tfrac{4 + 0 + 4}{3} = \tfrac{8}{3}$이다. 언제나 $\tfrac{7}{2}$이라고 답하면 $\tfrac{8}{3} + \tfrac{1}{4} = \tfrac{35}{12}$이고, 이것은 $X$의 [[variance|분산]]이다.
:::

:::example[앞면의 수를 예측하기]
공정한 동전을 $N$번 던지는 공간에서 $X$를 앞면의 수, $Z_t$를 $t$번째 결과($1$이면 앞면, $0$이면 뒷면, $Z_0 = 0$)라 하자. $t$번까지 앞면이 $k$번 나왔으면 남은 $N - t$번의 평균은 $(N - t)/2$이므로 $M_t = Z_1 + \dots + Z_t + \tfrac{N - t}{2}$이다. $M_0 = \tfrac{N}{2}$에서 시작해 한 번 던질 때마다 $\tfrac{1}{2}$씩 오르거나 내리고, $M_N = X$이다.
:::

:::example[더 나중의 정보로 예측하기]
조각을 더 잘게 나누어 다시 조건을 두면 달라지는 것이 없다. 위의 주사위에서 $\mathbb{E}(X \mid Y)$는 $Y$의 함수이므로 (3)에 의해 $\mathbb{E}\bigl(\mathbb{E}(X \mid Y) \mid X\bigr) = \mathbb{E}(X \mid Y)$이다. 한 번 뭉갠 값은 더 자세한 정보를 받아도 되살아나지 않는다.
:::

:::counterexample[평균은 같지만 독립이 아닌 두 변수]
$\{-1, 0, 1\}$에서 고르게 뽑은 수를 $Y$라 하고 $X$를 다음과 같이 정한다. $Y = 0$이면 $X = 0$이고, $Y \ne 0$이면 공정한 동전을 따로 던져 $X = 1$이나 $X = -1$로 한다. $Y$의 모든 값에서 $\mathbb{E}(X \mid Y) = 0 = \mathbb{E}(X)$이다. 그러나 $P(X = 0,\ Y = 0) = \tfrac{1}{3}$이고 $P(X = 0)P(Y = 0) = \tfrac{1}{9}$이므로 $X$와 $Y$는 독립이 아니다. (5)의 결론에서 가정으로 돌아갈 수는 없다.
:::

## 확인 질문

:::check[$\mathbb{E}(X \mid X)$와, 상수함수 $Y$에 대한 $\mathbb{E}(X \mid Y)$는 무엇인가?]
$X$는 $X$의 함수이므로 $\Omega_X$ 위에서 $\mathbb{E}(X \mid X) = X$이다. $Y$가 상수이면 조각이 $\Omega$ 하나뿐이므로 $\mathbb{E}(X \mid Y)$는 상수 $\mathbb{E}(X)$이다. 앞의 것은 모든 것을 아는 예측이고 뒤의 것은 아무것도 모르는 예측이다.
:::

:::check[(6)에서 $W = \mathbb{E}(X)$로 두면 분산에 대하여 무엇을 말하는가?]
$\mathbb{E}(\hat{X}) = \mathbb{E}(X)$이므로, [[variance|분산]] $\operatorname{Var}$에 대하여 $\operatorname{Var}(X) = \mathbb{E}\bigl((X - \hat{X})^2\bigr) + \operatorname{Var}(\hat{X})$이다. $X$의 흩어짐은 $Y$로 설명되는 부분 $\operatorname{Var}(\hat{X})$와 $Y$를 알고도 남는 부분으로 나뉜다. 특히 $\operatorname{Var}(\hat{X}) \le \operatorname{Var}(X)$이다.
:::
