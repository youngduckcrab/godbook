---
title: 유한 시각의 마팅게일
title_en: Finite-Time Martingale
aliases: [마팅게일, 하방 마팅게일, 공정한 내기, martingale, submartingale, fair game, martingale transform]
kind: definition
field: probability
msc: ["60G42"]
level: undergrad
summary: 이산 확률공간 위에서 시각 0 부터 N 까지의 역사를 정하고, 지금까지의 역사가 무엇이든 다음 값의 평균이 지금의 값과 같은 확률변수의 열을 마팅게일, 지금의 값 이상인 열을 하방 마팅게일이라 한다. 기댓값이 시각에 따라 변하지 않는다는 것, 지난 역사만 보고 정한 판돈을 걸어도 마팅게일이라는 것, 마팅게일의 절댓값과 제곱이 하방 마팅게일이라는 것, 서로 독립인 확률변수의 합이 주는 마팅게일을 증명한다.
requires: [set, subset, set-operations, function, function-composition, mathematical-induction, prime-number, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, absolute-value, finite-sum-of-reals, indicator-function, absolutely-summable-function, discrete-probability-space, properties-of-probability, random-variable-and-its-distribution, joint-distribution, independent-random-variables, expectation, linearity-of-expectation, expectation-of-product-of-independent, conditional-expectation]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 6.1절 Expected Value of Discrete Random Variables, 소절 Martingales, Example 6.15 (p.241), Example 6.16 (p.241–242), 6.1절 연습문제 13 (p.248), 1.1절 (p.11)과 연습문제 10 (p.14), 11.2절 연습문제 17 (p.425)과 31, 32 (p.431)
    checked: original
    note: "출처 Example 6.15 는 동전 던지기의 누적 금액 S_n 에 대해 E(S_n | S_{n−1} = a, …, S_1 = r) = a 를 계산하고, 다음 판 뒤의 기대 금액이 지금의 금액과 같을 때 게임이 공정하다고 하며 'A fair game is also called a martingale.' 이라 적는다. 이 항목의 (2)가 그 말을 역사의 값마다의 등식으로 쓴 것이고, (7)이 그 계산을 서로 독립인 확률변수의 합으로 넓힌 것이다. 출처 p.241 은 게임 체계가 공정한 게임을 유리한 게임으로 바꾸지 못한다고 증명 없이 말하고 Example 6.16 에서 주식을 사고파는 규칙 하나로 보인다. 이 항목의 (4)가 유한 시각과 유계인 판돈에서의 그 진술이다. 예시 '한 번 지면 두 배로 걸기'는 1.1절 연습문제 10 이 설명하는 두 배 걸기를 두 판만 한 것이다. 예시 '되돌려 넣지 않고 꺼내기'는 6.1절 연습문제 13 과 같이 흰 공과 검은 공을 되돌려 넣지 않고 꺼내지만 묻는 것이 다르다. p.11 도 두 배 걸기를 두고 'the martingale system, or any other system for that matter, cannot make the game into a favorable game' 이라 적는다. Example 6.15 는 앞면의 확률이 p 인 동전에서 p < q 이면 불리하고 p > q 이면 유리한 게임이라 하는데, 유리한 쪽이 하방 마팅게일에 해당한다. 11.2절 연습문제 17, 31, 32 는 유전자나 색칠한 칸의 비율을 재산으로 읽으면 공정한 게임이 된다는 것을 묻는다. 비율이 마팅게일이 되는 것은 예시 '되돌려 넣지 않고 꺼내기'와 같다."
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: 1.1.6 The solution as a fair game (martingale) (p.9–10), 2.3.2절 연습문제 2.3.5 (p.95)
    checked: original
    note: "출처는 이길 확률이 1/2 인 동전 맞추기에서 다음 판 뒤의 기대 금액이 지금의 금액과 같다는 것을 계산하고, 공정한 게임을 하는 사람의 금액으로 읽을 수 있는 확률 과정을 마팅게일이라 부른다. 역사와 조건부 기댓값으로 된 정의는 적지 않는다. 연습문제 2.3.5 는 1차원의 단순한 걷기를 신용에 한도가 없는 동전 맞추기의 재산으로 보고 마팅게일임을 보이라고 한다. (7)의 한 경우이다."
  - ref: mathlib4-ballot-and-martingales
    loc: "Basic.lean:49–53 (Martingale), 63–69 (Submartingale), 113–117 (Martingale.add), 126–130 (Martingale.smul), 223–229 (Submartingale.add), 376–379 (Submartingale.smul_nonneg), 398–405 (submartingale_of_setIntegral_le_succ), 506–515 (martingale_of_setIntegral_eq_succ), 606–613 (Submartingale.sum_smul_sub')"
    checked: original
    note: "출처는 일반 측도공간 위에서 여과(filtration)와 조건부 기댓값 함수로 마팅게일을 정의하고, 두 시각 i ≤ j 마다의 조건으로 적는다. 이 항목은 여과 대신 역사의 자료 Z_0, …, Z_N 을, 조건부 기댓값 함수 대신 역사의 값마다의 등식을 쓴다. 한 시각씩의 조건만으로 충분하다는 것은 출처의 submartingale_of_setIntegral_le_succ 와 martingale_of_setIntegral_eq_succ 이고, 이 항목에서는 (3)이다. (4)는 sum_smul_sub' 과 같은 진술이며, 출처는 판돈이 0 이상이고 위로 유계일 때 하방 마팅게일에 대해 적는다. (6)의 합과 상수배는 출처의 add, smul, smul_nonneg 에 대응한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
이산 확률공간, 사건, 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 확률변수와 함수가 정하는 사건 $\{X = x\}$, 지시확률변수 $\chi_E$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 기댓값, 기댓값이 있다는 것, $|X|$는 [[expectation|기댓값]]의 것이고, 조건부 기댓값 $\mathbb{E}(X \mid F)$는 [[conditional-expectation|조건부 기댓값]]의 것이며, 확률변수의 합, 차, 상수배와 곱은 [[linearity-of-expectation|기댓값의 선형성]]과 [[joint-distribution|결합분포와 주변분포]]의 (4)의 것이다. 유한 합 $\sum_{s=1}^{t}$와 빈 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다. 확률변수 $Y$가 **유계**라는 것은 어떤 실수 $K$가 있어 모든 $\omega \in \Omega$에서 $|Y(\omega)| \le K$인 것이다. 아래에서 $(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률, $\mathbb{E}$는 그 위의 기댓값이며, $N$은 $0$ 이상인 정수이다.

**역사.** $S$를 집합이라 하고 $0 \le t \le N$인 정수 $t$마다 함수 $Z_t : \Omega \to S$가 정해져 있다고 하자. 이런 $Z_0, \dots, Z_N$을 **역사의 자료**라 한다. $0 \le t \le N$일 때, $s$에서의 값이 $Z_s(\omega)$인 함수 $\{0, \dots, t\} \to S$를 $Z_{\le t}(\omega)$로 쓰고 $\omega$의 시각 $t$까지의 **역사**(history)라 한다. 따라서 $Z_{\le t}$는 $\Omega$에서 $\{0, \dots, t\}$에서 $S$로의 함수 전체의 집합으로의 함수이고, 그 집합의 원소 $h$에 대하여 사건 $\{Z_{\le t} = h\}$가 정해진다.

**시각 $t$까지로 정해진다.** $W$가 집합이고 $X : \Omega \to W$가 함수일 때, $Z_{\le t}(\omega) = Z_{\le t}(\omega')$인 모든 $\omega, \omega' \in \Omega$에서 $X(\omega) = X(\omega')$이면 $X$가 **시각 $t$까지로 정해진다**(determined by time $t$)고 한다. 사건 $E$가 시각 $t$까지로 정해진다는 것은 $\chi_E$가 그렇다는 것이다. 곧 $\omega \in E$이고 $Z_{\le t}(\omega) = Z_{\le t}(\omega')$이면 $\omega' \in E$라는 것이다.

**마팅게일.** 확률변수의 열 $M_0, \dots, M_N$이 다음 셋을 만족하면 역사의 자료 $Z_0, \dots, Z_N$에 관한 **마팅게일**(martingale)이라 한다.

- $0 \le t \le N$인 모든 $t$에서 $M_t$의 기댓값이 있다.
- $0 \le t \le N$인 모든 $t$에서 $M_t$는 시각 $t$까지로 정해진다.
- $0 \le t < N$인 모든 정수 $t$와 모든 함수 $h : \{0, \dots, t\} \to S$에서, $A = \{Z_{\le t} = h\}$로 두면
  $$
  \mathbb{E}(M_{t+1}\,\chi_A) = \mathbb{E}(M_t\,\chi_A)
  $$
  이다.

셋째 조건의 등호를 $\mathbb{E}(M_{t+1}\,\chi_A) \ge \mathbb{E}(M_t\,\chi_A)$로 바꾼 셋을 만족하면 **하방 마팅게일**(submartingale)이라 한다. $|M_t\,\chi_A| \le |M_t|$이므로 [[linearity-of-expectation|기댓값의 선형성]]의 (4)에 의해 이 기댓값들은 모두 있다. 역사의 자료가 문맥에서 정해져 있으면 "$Z_0, \dots, Z_N$에 관한"을 줄인다. 마팅게일은 하방 마팅게일이다.

다음이 성립한다. 아래에서 $Z_0, \dots, Z_N$은 역사의 자료이고, $M_0, \dots, M_N$은 확률변수의 열이다.

1. (정해지는 함수) $0 \le t \le N$이라 하자.
   - (i) $0 \le s \le t$이면 $Z_s$는 시각 $t$까지로 정해진다. 시각 $s$까지로 정해지는 함수는 시각 $t$까지로도 정해진다. 상수함수는 시각 $t$까지로 정해진다.
   - (ii) $X : \Omega \to W$가 시각 $t$까지로 정해지는 것은 정확히 모든 $\omega \in \Omega$에서 $X(\omega) = g(Z_{\le t}(\omega))$인 함수 $g : Z_{\le t}(\Omega) \to W$가 있을 때이고, 그런 $g$는 하나뿐이다.
   - (iii) $X : \Omega \to W$와 $X' : \Omega \to W'$이 시각 $t$까지로 정해지고 $\varphi : W \times W' \to W''$이 함수이면, $\omega$에서의 값이 $\varphi(X(\omega), X'(\omega))$인 함수도 시각 $t$까지로 정해진다. 특히 시각 $t$까지로 정해지는 확률변수의 합, 차, 곱과 절댓값이 그렇다.
   - (iv) $E$, $F$가 시각 $t$까지로 정해지는 사건이면 $\Omega - E$, $E \cap F$, $E \cup F$도 그렇다. $B \subseteq W$이고 $X : \Omega \to W$가 시각 $t$까지로 정해지면 $\{X \in B\}$도 그렇다.
2. (조건부 기댓값으로 읽기) 모든 $M_t$의 기댓값이 있고 $M_t$가 시각 $t$까지로 정해진다고 하자. $M_0, \dots, M_N$이 마팅게일인 것은 정확히 $0 \le t < N$인 모든 $t$와 $P(Z_{\le t} = h) > 0$인 모든 $h$, 그리고 $Z_{\le t}(\omega) = h$인 모든 $\omega$에서
   $$
   \mathbb{E}(M_{t+1} \mid Z_{\le t} = h) = M_t(\omega)
   $$
   일 때이다. 등호를 $\ge$로 바꾸면 하방 마팅게일의 판정이 된다.
3. (시각과 곱) $0 \le t \le t' \le N$이고 $Y$가 시각 $t$까지로 정해지는 유계인 확률변수라 하자.
   - (i) $M_0, \dots, M_N$이 마팅게일이면 $\mathbb{E}(M_{t'}\,Y) = \mathbb{E}(M_t\,Y)$이다.
   - (ii) $M_0, \dots, M_N$이 하방 마팅게일이고 $Y$가 $0$ 이상이면 $\mathbb{E}(M_{t'}\,Y) \ge \mathbb{E}(M_t\,Y)$이다.
   - (iii) 따라서 마팅게일이면 시각 $t$까지로 정해지는 모든 사건 $E$에서 $\mathbb{E}(M_{t'}\,\chi_E) = \mathbb{E}(M_t\,\chi_E)$이고, 특히 $\mathbb{E}(M_t) = \mathbb{E}(M_0)$이다. 하방 마팅게일이면 $\mathbb{E}(M_{t'}\,\chi_E) \ge \mathbb{E}(M_t\,\chi_E)$이고, 특히 $\mathbb{E}(M_{t'}) \ge \mathbb{E}(M_t)$이다.
4. (판돈을 걸기) $1 \le s \le N$인 정수 $s$마다 시각 $s - 1$까지로 정해지는 유계인 확률변수 $B_s$가 정해져 있다고 하자. $0 \le t \le N$인 $t$에서
   $$
   G_t = M_0 + \sum_{s=1}^{t} B_s\,(M_s - M_{s-1})
   $$
   로 둔다. $M_0, \dots, M_N$이 마팅게일이면 $G_0, \dots, G_N$도 마팅게일이다. $M_0, \dots, M_N$이 하방 마팅게일이고 모든 $B_s$가 $0$ 이상이면 $G_0, \dots, G_N$도 하방 마팅게일이다.
5. (절댓값과 제곱) $M_0, \dots, M_N$이 마팅게일이라 하자.
   - (i) $|M_0|, \dots, |M_N|$은 하방 마팅게일이다.
   - (ii) $0 \le t \le N$인 모든 $t$에서 $\mathbb{E}(M_t^2) < \infty$이면 $M_0^2, \dots, M_N^2$은 하방 마팅게일이다.
6. (상수와 일차결합) $c$가 실수라 하자. 모든 $M_t$가 상수 $c$이면 $M_0, \dots, M_N$은 마팅게일이다. $M_0, \dots, M_N$과 $M_0', \dots, M_N'$이 같은 역사의 자료에 관한 마팅게일이면 $cM_0 + M_0', \dots, cM_N + M_N'$도 마팅게일이다. 둘이 하방 마팅게일이고 $c \ge 0$이면 $cM_0 + M_0', \dots, cM_N + M_N'$도 하방 마팅게일이다.
7. (서로 독립인 확률변수의 합) $N \ge 1$이고 $X_1, \dots, X_N$이 $(\Omega, m)$ 위의 서로 [[independent-random-variables|독립]]인 확률변수, $c$가 실수라 하자. $S = \mathbb{R}$로 두고, $Z_0$은 값이 $c$인 상수함수, $1 \le s \le N$에서 $Z_s = X_s$로 둔다.
   - (i) $0 \le t < N$이고 $E$가 시각 $t$까지로 정해지는 사건이며, $\varphi : \mathbb{R} \to \mathbb{R}$가 $\varphi(X_{t+1})$의 기댓값이 있는 함수이면
     $$
     \begin{aligned}
     &\mathbb{E}\bigl(\varphi(X_{t+1})\,\chi_E\bigr) \\
     &\quad = \mathbb{E}\bigl(\varphi(X_{t+1})\bigr)\,P(E)
     \end{aligned}
     $$
     이다.
   - (ii) 모든 $X_i$의 기댓값이 있으면, $0 \le t \le N$에서 $M_t = c + \sum_{i=1}^{t} (X_i - \mathbb{E}(X_i))$로 둔 $M_0, \dots, M_N$은 마팅게일이다.
:::

:::english
Discrete probability spaces, events, and the probability $P$ are as in the entry on discrete probability spaces; random variables, the events $\{X = x\}$ determined by a function, and indicator random variables $\chi_E$ are as in the entry on random variables and their distributions. Expected values, having an expected value, and $|X|$ are as in the entry on expected value; the conditional expectation $\mathbb{E}(X \mid F)$ is as in the entry on conditional expectation; sums, differences, constant multiples, and products of random variables are as in the entry on linearity of expectation and (4) of the entry on joint and marginal distributions. Finite sums $\sum_{s=1}^{t}$ and the empty sum are as in the entry on finite sums of reals. A random variable $Y$ is **bounded** if there is a real number $K$ with $|Y(\omega)| \le K$ for all $\omega \in \Omega$. Below, $(\Omega, m)$ is a discrete probability space, $P$ its probability, $\mathbb{E}$ the expected value on it, and $N$ a nonnegative integer.

**History.** Let $S$ be a set and suppose that a function $Z_t : \Omega \to S$ is given for each integer $t$ with $0 \le t \le N$. Such $Z_0, \dots, Z_N$ are called **history data**. For $0 \le t \le N$, we write $Z_{\le t}(\omega)$ for the function $\{0, \dots, t\} \to S$ with value $Z_s(\omega)$ at $s$, and call it the **history** of $\omega$ up to time $t$. Thus $Z_{\le t}$ is a function from $\Omega$ to the set of all functions from $\{0, \dots, t\}$ to $S$, and for an element $h$ of that set the event $\{Z_{\le t} = h\}$ is defined.

**Determined by time $t$.** Let $W$ be a set and $X : \Omega \to W$ a function. If $X(\omega) = X(\omega')$ for all $\omega, \omega' \in \Omega$ with $Z_{\le t}(\omega) = Z_{\le t}(\omega')$, we say that $X$ is **determined by time $t$**. An event $E$ is determined by time $t$ if $\chi_E$ is. That is, if $\omega \in E$ and $Z_{\le t}(\omega) = Z_{\le t}(\omega')$, then $\omega' \in E$.

**Martingales.** A sequence of random variables $M_0, \dots, M_N$ is a **martingale** with respect to the history data $Z_0, \dots, Z_N$ if it satisfies the following three conditions.

- For all $t$ with $0 \le t \le N$, $M_t$ has an expected value.
- For all $t$ with $0 \le t \le N$, $M_t$ is determined by time $t$.
- For all integers $t$ with $0 \le t < N$ and all functions $h : \{0, \dots, t\} \to S$, putting $A = \{Z_{\le t} = h\}$, we have
  $$
  \mathbb{E}(M_{t+1}\,\chi_A) = \mathbb{E}(M_t\,\chi_A).
  $$

If it satisfies the three conditions with the equality in the third replaced by $\mathbb{E}(M_{t+1}\,\chi_A) \ge \mathbb{E}(M_t\,\chi_A)$, it is a **submartingale**. Since $|M_t\,\chi_A| \le |M_t|$, all these expected values exist by (4) of the entry on linearity of expectation. When the history data are clear from the context, we omit "with respect to $Z_0, \dots, Z_N$". A martingale is a submartingale.

The following hold. Below, $Z_0, \dots, Z_N$ are history data and $M_0, \dots, M_N$ is a sequence of random variables.

1. (Determined functions) Let $0 \le t \le N$.
   - (i) If $0 \le s \le t$, then $Z_s$ is determined by time $t$. A function determined by time $s$ is also determined by time $t$. A constant function is determined by time $t$.
   - (ii) $X : \Omega \to W$ is determined by time $t$ exactly when there is a function $g : Z_{\le t}(\Omega) \to W$ with $X(\omega) = g(Z_{\le t}(\omega))$ for all $\omega \in \Omega$, and there is only one such $g$.
   - (iii) If $X : \Omega \to W$ and $X' : \Omega \to W'$ are determined by time $t$ and $\varphi : W \times W' \to W''$ is a function, then the function with value $\varphi(X(\omega), X'(\omega))$ at $\omega$ is also determined by time $t$. In particular this holds for sums, differences, products, and absolute values of random variables determined by time $t$.
   - (iv) If $E$, $F$ are events determined by time $t$, then so are $\Omega - E$, $E \cap F$, $E \cup F$. If $B \subseteq W$ and $X : \Omega \to W$ is determined by time $t$, then so is $\{X \in B\}$.
2. (Reading by conditional expectations) Suppose that every $M_t$ has an expected value and that $M_t$ is determined by time $t$. Then $M_0, \dots, M_N$ is a martingale exactly when for all $t$ with $0 \le t < N$, all $h$ with $P(Z_{\le t} = h) > 0$, and all $\omega$ with $Z_{\le t}(\omega) = h$, we have
   $$
   \mathbb{E}(M_{t+1} \mid Z_{\le t} = h) = M_t(\omega).
   $$
   Replacing the equality by $\ge$ gives the criterion for submartingales.
3. (Times and products) Let $0 \le t \le t' \le N$ and let $Y$ be a bounded random variable determined by time $t$.
   - (i) If $M_0, \dots, M_N$ is a martingale, then $\mathbb{E}(M_{t'}\,Y) = \mathbb{E}(M_t\,Y)$.
   - (ii) If $M_0, \dots, M_N$ is a submartingale and $Y$ is nonnegative, then $\mathbb{E}(M_{t'}\,Y) \ge \mathbb{E}(M_t\,Y)$.
   - (iii) Hence for a martingale, $\mathbb{E}(M_{t'}\,\chi_E) = \mathbb{E}(M_t\,\chi_E)$ for every event $E$ determined by time $t$, and in particular $\mathbb{E}(M_t) = \mathbb{E}(M_0)$. For a submartingale, $\mathbb{E}(M_{t'}\,\chi_E) \ge \mathbb{E}(M_t\,\chi_E)$, and in particular $\mathbb{E}(M_{t'}) \ge \mathbb{E}(M_t)$.
4. (Placing stakes) Suppose that for each integer $s$ with $1 \le s \le N$ a bounded random variable $B_s$ determined by time $s - 1$ is given. For $0 \le t \le N$ put
   $$
   G_t = M_0 + \sum_{s=1}^{t} B_s\,(M_s - M_{s-1}).
   $$
   If $M_0, \dots, M_N$ is a martingale, then so is $G_0, \dots, G_N$. If $M_0, \dots, M_N$ is a submartingale and all $B_s$ are nonnegative, then $G_0, \dots, G_N$ is also a submartingale.
5. (Absolute values and squares) Let $M_0, \dots, M_N$ be a martingale.
   - (i) $|M_0|, \dots, |M_N|$ is a submartingale.
   - (ii) If $\mathbb{E}(M_t^2) < \infty$ for all $t$ with $0 \le t \le N$, then $M_0^2, \dots, M_N^2$ is a submartingale.
6. (Constants and linear combinations) Let $c$ be a real number. If every $M_t$ is the constant $c$, then $M_0, \dots, M_N$ is a martingale. If $M_0, \dots, M_N$ and $M_0', \dots, M_N'$ are martingales with respect to the same history data, then so is $cM_0 + M_0', \dots, cM_N + M_N'$. If both are submartingales and $c \ge 0$, then $cM_0 + M_0', \dots, cM_N + M_N'$ is also a submartingale.
7. (Sums of mutually independent random variables) Let $N \ge 1$, let $X_1, \dots, X_N$ be mutually independent random variables on $(\Omega, m)$, and let $c$ be a real number. Put $S = \mathbb{R}$, let $Z_0$ be the constant function with value $c$, and let $Z_s = X_s$ for $1 \le s \le N$.
   - (i) If $0 \le t < N$, $E$ is an event determined by time $t$, and $\varphi : \mathbb{R} \to \mathbb{R}$ is a function for which $\varphi(X_{t+1})$ has an expected value, then
     $$
     \begin{aligned}
     &\mathbb{E}\bigl(\varphi(X_{t+1})\,\chi_E\bigr) \\
     &\quad = \mathbb{E}\bigl(\varphi(X_{t+1})\bigr)\,P(E).
     \end{aligned}
     $$
   - (ii) If every $X_i$ has an expected value, then $M_0, \dots, M_N$ with $M_t = c + \sum_{i=1}^{t} (X_i - \mathbb{E}(X_i))$ for $0 \le t \le N$ is a martingale.
:::

## 직관

내기를 $N$판 하는 사람의 돈을 시각마다 적은 것이 $M_0, \dots, M_N$이라고 합시다. $Z_{\le t}$는 $t$판까지 그 사람이 본 것 전부입니다. "$M_t$가 시각 $t$까지로 정해진다"는 것은 지금 가진 돈을 지금까지 본 것만으로 알 수 있다는 뜻이고, 셋째 조건은 지금까지 무엇을 보았든 다음 판 뒤의 돈의 평균이 지금의 돈과 같다는 뜻입니다((2)). 공정한 내기를 옮긴 말입니다. 평균이 지금의 돈 이상이면 하방 마팅게일이고, 이때는 유리하거나 공정한 내기입니다.

조건부 기댓값을 "역사에 따라 달라지는 확률변수"로 만들지 않고, 역사의 값 $h$를 하나 붙들 때마다 등식 하나를 적었습니다. 이산 확률공간에서는 이것으로 충분합니다. $P(Z_{\le t} = h) = 0$인 $h$에서는 양쪽이 모두 $0$이어서 조건이 저절로 성립하므로, 실제로 확인할 것은 확률이 양수인 역사뿐입니다.

(4)는 판돈을 바꾸어도 공정한 내기가 유리해지지 않는다는 것입니다. $s$번째 판에 걸 금액 $B_s$는 시각 $s - 1$까지 본 것만으로 정해야 합니다. 그 판의 결과를 보고 정해도 된다면 이긴 판에만 걸 수 있고, 그러면 (4)가 깨질 수 있습니다. (5)의 (ii)는 공정한 내기에서도 돈이 흩어진 정도는 줄지 않는다는 것입니다.

## 증명

:::idea
역사의 값 $h$마다 $\Omega$를 조각 $\{Z_{\le t} = h\}$로 나눕니다. 시각 $t$까지로 정해지는 확률변수는 조각마다 상수이므로 기댓값 밖으로 나옵니다. 조각이 무한히 많아도 더할 수 있는 것은 [[conditional-expectation|조건부 기댓값]]의 (4)의 (i) 때문입니다.
:::

:::proof
[[linearity-of-expectation|기댓값의 선형성]]의 번호를 "선형성의 (4)"처럼, [[conditional-expectation|조건부 기댓값]]의 번호를 "조건부의 (4)"처럼 쓴다. $\{0, \dots, t\}$에서 $S$로의 함수 전체의 집합을 $I_t$로 쓴다. 먼저 두 가지를 보인다.

**(가) 유계인 것을 곱하기.** $X$의 기댓값이 있고 $|Y| \le K$이면 $K$를 $\max\{K, 0\}$으로 바꾸어 $K \ge 0$이라 해도 된다. $|XY| \le K|X|$이고 선형성의 (1)에 의해 $\mathbb{E}(K|X|) = K\,\mathbb{E}(|X|) < \infty$이므로, 선형성의 (4)에 의해 $XY$의 기댓값이 있다.

**(나) 조각에서 상수.** $X$가 시각 $t$까지로 정해지는 확률변수이고 $A = \{Z_{\le t} = h\}$가 공집합이 아니면, 모든 $\omega \in A$에서 $Z_{\le t}(\omega) = h$이므로 $X$는 $A$ 위에서 하나의 값 $v$만 갖는다. 그러면 모든 확률변수 $U$에서 $X U \chi_A = v\,U \chi_A$이다. $A$가 공집합이면 $\chi_A = 0$이므로 $v = 0$으로 두어 같은 등식이 성립한다.

**1의 증명.** (i) $s \le t$이고 $Z_{\le t}(\omega) = Z_{\le t}(\omega')$이면 $0 \le r \le s$인 모든 $r$에서 $Z_r(\omega) = Z_r(\omega')$이다. 그래서 $Z_s(\omega) = Z_s(\omega')$이고 $Z_{\le s}(\omega) = Z_{\le s}(\omega')$이다. 뒤의 등식에서, $X$가 시각 $s$까지로 정해지면 $X(\omega) = X(\omega')$이다. 상수함수는 정의에서 바로 나온다.

(ii) 그런 $g$가 있으면 $Z_{\le t}(\omega) = Z_{\le t}(\omega')$일 때 $X(\omega) = g(Z_{\le t}(\omega)) = g(Z_{\le t}(\omega')) = X(\omega')$이다. 거꾸로 $X$가 시각 $t$까지로 정해진다고 하자. $h \in Z_{\le t}(\Omega)$이면 $Z_{\le t}(\omega) = h$인 $\omega$가 있고, 그런 모든 $\omega$에서 $X(\omega)$는 같은 원소이다. 그 하나뿐인 원소를 $g(h)$로 정하면 모든 $\omega$에서 $X(\omega) = g(Z_{\le t}(\omega))$이다. $g$의 정의역의 원소는 모두 $Z_{\le t}(\omega)$ 꼴이므로 이 등식이 $g$의 모든 값을 정한다. 따라서 그런 $g$는 하나뿐이다.

(iii) $Z_{\le t}(\omega) = Z_{\le t}(\omega')$이면 $X(\omega) = X(\omega')$이고 $X'(\omega) = X'(\omega')$이므로 $\varphi$의 값도 같다. 합, 차, 곱은 $\varphi(a, b) = a + b$, $a - b$, $ab$로 둔 것이고, 절댓값은 $X' = X$, $\varphi(a, b) = |a|$로 둔 것이다.

(iv) $Z_{\le t}(\omega) = Z_{\le t}(\omega')$이라 하자. 그러면 $\omega \in E$인 것은 정확히 $\omega' \in E$일 때이고 $F$도 그러하므로, 여집합, 교집합, 합집합에서도 그렇다. $X(\omega) = X(\omega')$이면 $X(\omega) \in B$인 것은 정확히 $X(\omega') \in B$일 때이다.

**2의 증명.** $0 \le t < N$, $h \in I_t$, $A = \{Z_{\le t} = h\}$라 하자. $P(A) = 0$이면 조건부의 (4)의 (i)을 함수 $Z_{\le t} : \Omega \to I_t$에 쓴 것에 의해 $\mathbb{E}(M_{t+1}\,\chi_A) = 0 = \mathbb{E}(M_t\,\chi_A)$이므로 정의의 셋째 조건은 성립한다. $P(A) > 0$이라 하자. (나)에 의해 $A$ 위에서 $M_t$는 하나의 값 $v$를 갖고, 선형성의 (2)와 [[expectation|기댓값]]의 (4)에 의해 $\mathbb{E}(M_t\,\chi_A) = v\,P(A)$이다. 조건부의 (1)의 (ii)에 의해 $\mathbb{E}(M_{t+1}\,\chi_A) = P(A)\,\mathbb{E}(M_{t+1} \mid A)$이다. $P(A)$가 양수이므로 셋째 조건의 등식은 $\mathbb{E}(M_{t+1} \mid A) = v$와 같고, $\ge$로 쓴 부등식은 $\mathbb{E}(M_{t+1} \mid A) \ge v$와 같다. $Z_{\le t}(\omega) = h$인 모든 $\omega$에서 $M_t(\omega) = v$이므로 두 판정이 모두 나온다.

**3의 증명.** (가)에 의해 나오는 기댓값은 모두 있다. 먼저 $t < N$, $t' = t + 1$인 경우를 보인다. $h \in I_t$마다 $A_h = \{Z_{\le t} = h\}$로 두고, (나)에 의해 $A_h$ 위에서의 $Y$의 값을 $y_h$라 하자($A_h = \emptyset$이면 $y_h = 0$). 그러면
$$
\begin{aligned}
\mathbb{E}(M_{t+1}\,Y\,\chi_{A_h}) &= y_h\,\mathbb{E}(M_{t+1}\,\chi_{A_h}), \\
\mathbb{E}(M_t\,Y\,\chi_{A_h}) &= y_h\,\mathbb{E}(M_t\,\chi_{A_h})
\end{aligned}
$$
이다. 마팅게일이면 두 값이 같다. 하방 마팅게일이고 $Y$가 $0$ 이상이면 $y_h \ge 0$이므로 위의 것이 아래의 것 이상이다. 조건부의 (4)의 (i)을 함수 $Z_{\le t} : \Omega \to I_t$와 확률변수 $M_{t+1} Y$, $M_t Y$에 쓰면, 두 값을 각각 $h$에서의 값으로 갖는 함수는 $I_t$ 위에서 절대합가능하고 그 합은 $\mathbb{E}(M_{t+1} Y)$와 $\mathbb{E}(M_t Y)$이다. 마팅게일이면 두 함수가 같으므로 합이 같고, 하방 마팅게일이면 [[absolutely-summable-function|절대합가능한 함수와 그 합]]의 (4)의 (i)에 의해 $\mathbb{E}(M_{t+1} Y) \ge \mathbb{E}(M_t Y)$이다.

이제 $t$와 $Y$를 고정하고 $t'$에 대한 귀납법을 쓴다. $t' = t$이면 양쪽이 같다. $t \le t' < N$인 $t'$에서 성립한다고 하자. (1)의 (i)에 의해 $Y$는 시각 $t'$까지로도 정해지므로, 앞 문단을 $t$ 대신 $t'$에 쓰면 $\mathbb{E}(M_{t'+1} Y) = \mathbb{E}(M_{t'} Y)$(하방 마팅게일이면 $\ge$)이다. 귀납 가정과 합치면 $t' + 1$에서도 성립한다. 이로써 (i)과 (ii)가 나온다. (iii)은 $Y = \chi_E$로 둔 것이다. 지시확률변수는 유계이고 $0$ 이상이다. 특히는 $E = \Omega$로 두고, 마팅게일에서는 시각 $0$과 $t$에, 하방 마팅게일에서는 $t$와 $t'$에 쓴 것이다. $\Omega$는 모든 시각까지로 정해지는 사건이다.

**4의 증명.** $G_t$의 각 항 $B_s(M_s - M_{s-1})$은 선형성의 (2)와 (가)에 의해 기댓값이 있으므로 선형성의 (5)에 의해 $G_t$의 기댓값이 있다($t = 0$이면 $G_0 = M_0$이다). $1 \le s \le t$이면 $B_s$, $M_s$, $M_{s-1}$은 (1)의 (i)에 의해 시각 $t$까지로 정해지고, $G_t(\omega)$는 이 값들과 $M_0(\omega)$로 정해지는 유한 합이므로 $G_t$도 시각 $t$까지로 정해진다.

$0 \le t < N$이고 $A = \{Z_{\le t} = h\}$라 하자. [[finite-sum-of-reals|실수의 유한 합]]의 (3)에 의해 $G_{t+1} - G_t = B_{t+1}(M_{t+1} - M_t)$이다. $B_{t+1}\,\chi_A$는 (1)의 (iii)과 (iv)에 의해 시각 $t$까지로 정해지는 유계인 확률변수이므로, (3)에 의해 마팅게일이면
$$
\begin{aligned}
&\mathbb{E}(G_{t+1}\,\chi_A) - \mathbb{E}(G_t\,\chi_A) \\
&\quad = \mathbb{E}(M_{t+1}\,B_{t+1}\,\chi_A) \\
&\qquad - \mathbb{E}(M_t\,B_{t+1}\,\chi_A) \\
&\quad = 0
\end{aligned}
$$
이다. 하방 마팅게일이고 $B_{t+1}$이 $0$ 이상이면 $B_{t+1}\,\chi_A$도 $0$ 이상이므로 (3)의 (ii)에 의해 이 차는 $0$ 이상이다.

**5의 증명.** (1)의 (iii)에 의해 $|M_t|$와 $M_t^2$은 시각 $t$까지로 정해진다. $0 \le t < N$이고 $A = \{Z_{\le t} = h\}$라 하고, (나)에 의해 $A$ 위에서의 $M_t$의 값을 $v$라 하자($A = \emptyset$이면 $v = 0$).

(i) $|M_t|$의 기댓값이 있는 것은 $M_t$의 기댓값이 있다는 것의 뜻이다. 선형성의 (3)의 (iv)와 마팅게일의 조건에 의해
$$
\begin{aligned}
\mathbb{E}(|M_{t+1}|\,\chi_A) &\ge |\mathbb{E}(M_{t+1}\,\chi_A)| \\
&= |\mathbb{E}(M_t\,\chi_A)| \\
&= |v|\,P(A) \\
&= \mathbb{E}(|M_t|\,\chi_A)
\end{aligned}
$$
이다.

(ii) 가정에 의해 $M_t^2$과 $M_{t+1}^2$의 기댓값이 있다. 실수 $a$, $b$에서 $(|a| - |b|)^2 \ge 0$이므로 $|ab| \le \tfrac{1}{2}(a^2 + b^2)$이다. 따라서 $|M_t M_{t+1}| \le \tfrac{1}{2}(M_t^2 + M_{t+1}^2)$이고, 선형성의 (4)에 의해 $M_t M_{t+1}$의 기댓값이 있다. 그러면 $(M_{t+1} - M_t)^2 = M_{t+1}^2 - 2 M_t M_{t+1} + M_t^2$의 기댓값도 있고, 여기에 $\chi_A$를 곱한 것들의 기댓값도 (가)에 의해 있다. (나)와 마팅게일의 조건에 의해
$$
\begin{aligned}
\mathbb{E}(M_t\,M_{t+1}\,\chi_A) &= v\,\mathbb{E}(M_{t+1}\,\chi_A) \\
&= v\,\mathbb{E}(M_t\,\chi_A) \\
&= \mathbb{E}(M_t^2\,\chi_A)
\end{aligned}
$$
이다. 그러므로
$$
\begin{aligned}
0 &\le \mathbb{E}\bigl((M_{t+1} - M_t)^2\,\chi_A\bigr) \\
&= \mathbb{E}(M_{t+1}^2\,\chi_A) - 2\,\mathbb{E}(M_t^2\,\chi_A) \\
&\qquad + \mathbb{E}(M_t^2\,\chi_A) \\
&= \mathbb{E}(M_{t+1}^2\,\chi_A) - \mathbb{E}(M_t^2\,\chi_A)
\end{aligned}
$$
이다.

**6의 증명.** 상수 확률변수는 [[expectation|기댓값]]의 (4)에 의해 기댓값이 있고, (1)의 (i)에 의해 모든 시각까지로 정해지며, 셋째 조건의 양쪽은 같은 확률변수 $c\,\chi_A$의 기댓값이다. 일차결합의 기댓값이 있는 것은 선형성의 (2)이고, 시각 $t$까지로 정해지는 것은 (1)의 (iii)이다. 선형성의 (2)에 의해 $\mathbb{E}((cM_t + M_t')\,\chi_A) = c\,\mathbb{E}(M_t\,\chi_A) + \mathbb{E}(M_t'\,\chi_A)$이고 $t + 1$에서도 같으므로, 셋째 조건은 두 열의 조건에 $c$와 $1$을 곱해 더한 것이다. 부등식일 때는 $c \ge 0$이므로 방향이 유지된다.

**7의 증명.** (i) $t = 0$이면 $Z_{\le 0}$이 상수함수이므로 $E$는 $\emptyset$이거나 $\Omega$이고, 등식의 양쪽은 $0$이거나 $\mathbb{E}(\varphi(X_1))$이다. $t \ge 1$이라 하자. [[independent-random-variables|독립인 확률변수]]의 (4)의 (i)에 의해 $X_1, \dots, X_{t+1}$은 서로 독립이고, 같은 항목의 (5)에 의해 $X_1, \dots, X_t$의 결합 함수 $\vec{X}$와 $X_{t+1}$은 독립이다. $B = \vec{X}(E)$로 두자. $\vec{X}(\omega) \in B$이면 $\vec{X}(\omega) = \vec{X}(\omega')$인 $\omega' \in E$가 있고, $Z_0$은 상수이므로 $Z_{\le t}(\omega) = Z_{\le t}(\omega')$이어서 $\omega \in E$이다. 곧 $E = \{\vec{X} \in B\}$이고, $\chi_E$는 $\vec{X}$에 $B$의 [[indicator-function|지시함수]]를 합성한 것이다. 같은 항목의 (2)의 (ii)와 (1)의 (iv)에 의해 $\varphi(X_{t+1})$과 $\chi_E$는 독립이므로, [[expectation-of-product-of-independent|독립인 확률변수의 곱의 기댓값]]의 (2)와 [[expectation|기댓값]]의 (4)에 의해 등식이 나온다.

(ii) $\mu_i = \mathbb{E}(X_i)$로 두자. $M_t$의 기댓값이 있는 것은 선형성의 (2)와 (5)이고($M_0$은 상수 $c$이다), $1 \le i \le t$인 $X_i = Z_i$의 값으로 정해지는 유한 합이므로 $M_t$는 시각 $t$까지로 정해진다. $0 \le t < N$이고 $A = \{Z_{\le t} = h\}$이면, $A$는 시각 $t$까지로 정해지는 사건이고 $M_{t+1} - M_t = X_{t+1} - \mu_{t+1}$이다. (i)을 $\varphi(x) = x - \mu_{t+1}$에 쓰면
$$
\begin{aligned}
&\mathbb{E}(M_{t+1}\,\chi_A) - \mathbb{E}(M_t\,\chi_A) \\
&\quad = \mathbb{E}(X_{t+1} - \mu_{t+1})\,P(A) \\
&\quad = 0
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[되돌려 넣지 않고 꺼내기]
주머니에 흰 공 둘과 검은 공 하나가 있고, 되돌려 넣지 않고 하나씩 두 번 꺼냅니다. 표본공간을 꺼낸 색의 순서 $\{WWB, WBW, BWW\}$로 두고 셋에 확률 $\tfrac{1}{3}$씩을 줍니다(셋째 공은 남은 공입니다). $Z_0$은 상수, $Z_1$, $Z_2$는 첫째, 둘째로 꺼낸 색이고, $M_t$는 $t$번 꺼낸 뒤 주머니에 남은 공 가운데 흰 공의 비율입니다.

| | $WWB$ | $WBW$ | $BWW$ |
|---|---|---|---|
| $M_0$ | $2/3$ | $2/3$ | $2/3$ |
| $M_1$ | $1/2$ | $1/2$ | $1$ |
| $M_2$ | $0$ | $1$ | $1$ |

$\mathbb{E}(M_1) = \tfrac{1}{3}(\tfrac{1}{2} + \tfrac{1}{2} + 1) = \tfrac{2}{3}$이므로 시각 $0$의 조건이 성립합니다. 첫 공이 $W$인 역사에서 $M_2$의 평균은 $\tfrac{1}{2}(0 + 1) = \tfrac{1}{2}$이고, $B$인 역사에서는 $1$입니다. 둘 다 그때의 $M_1$의 값이므로 (2)에 의해 $M_0, M_1, M_2$는 마팅게일입니다. $M_2 - M_1$은 첫 공에 따라 분포가 달라지므로, 이 마팅게일은 서로 독립인 것을 더한 (7)의 꼴이 아닙니다.
:::

:::example[한 번 지면 두 배로 걸기]
서로 독립인 $X_1$, $X_2$가 각각 확률 $\tfrac{1}{2}$로 $1$, $-1$이고, (7)에서 $c = 0$으로 둔 마팅게일 $M_t = X_1 + \cdots + X_t$를 봅시다. $B_1 = 1$로 걸고, 첫 판을 지면 $B_2 = 2$, 이기면 $B_2 = 0$으로 겁니다. $B_2$는 시각 $1$까지로 정해집니다. $G_2$는 확률 $\tfrac{1}{2}$로 $1$(첫 판에 이김), 확률 $\tfrac{1}{4}$로 $-1 + 2 = 1$, 확률 $\tfrac{1}{4}$로 $-1 - 2 = -3$이고
$$
\mathbb{E}(G_2) = \tfrac{1}{2} + \tfrac{1}{4} - \tfrac{3}{4} = 0
$$
입니다. $1$을 딸 확률은 $\tfrac{3}{4}$로 커졌지만 평균은 (4)와 (3)의 (iii)이 말하는 대로 $\mathbb{E}(G_0) = 0$입니다.
:::

:::counterexample[기댓값은 변하지 않지만 마팅게일이 아닌 열]
$X$가 확률 $\tfrac{1}{2}$로 $1$, $-1$이고 $N = 2$, $Z_0 = 0$, $Z_1 = Z_2 = X$라 합시다. $M_0 = 0$, $M_1 = X$, $M_2 = 2X$로 두면 세 기댓값은 모두 $0$입니다. 그러나 $A = \{X = 1\}$은 역사 하나가 정하는 사건인데 $\mathbb{E}(M_2\,\chi_A) = 1$이고 $\mathbb{E}(M_1\,\chi_A) = \tfrac{1}{2}$입니다. 셋째 조건은 전체의 평균이 아니라 역사마다의 평균을 묻습니다.
:::

:::counterexample[결과를 보고 판돈을 정하면 깨지는 (4)]
$N = 1$이고 $X$가 확률 $\tfrac{1}{2}$로 $1$, $-1$, $Z_0 = 0$, $Z_1 = X$, $M_0 = 0$, $M_1 = X$라 합시다. $B_1 = \chi_{\{X = 1\}}$로 두면 $B_1$은 시각 $1$까지로는 정해지지만 시각 $0$까지로는 정해지지 않습니다. 이때 $G_1 = \chi_{\{X = 1\}}\,X = \chi_{\{X = 1\}}$이므로 $\mathbb{E}(G_1) = \tfrac{1}{2}$이고 $\mathbb{E}(G_0) = 0$입니다.
:::

## 확인 질문

:::check[$N = 0$이면 어떤 열이 마팅게일인가?]
열은 $M_0$ 하나이고 셋째 조건을 물을 $t$가 없습니다. 그래서 $M_0$의 기댓값이 있고 $M_0$이 시각 $0$까지로 정해지면, 곧 $M_0$이 $Z_0$의 함수이면 마팅게일입니다.
:::

:::check[같은 확률변수의 열이 역사의 자료를 바꾸면 마팅게일이 아니게 될 수 있는가?]
그럴 수 있습니다. 확률 $\tfrac{1}{2}$로 $1$, $-1$인 $X$에 대하여 $M_0 = 0$, $M_1 = X$라 합시다. $Z_0 = 0$, $Z_1 = X$이면 마팅게일입니다. 그런데 $Z_0 = Z_1 = X$로 두면 시각 $0$에 이미 $X$를 알고 있는 것이어서, $A = \{X = 1\}$에서 $\mathbb{E}(M_1\,\chi_A) = \tfrac{1}{2}$인데 $\mathbb{E}(M_0\,\chi_A) = 0$입니다.
:::
