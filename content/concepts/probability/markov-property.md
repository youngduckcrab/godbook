---
title: 마르코프 성질
title_en: Markov Property
aliases: [시각 a 부터의 과정, 현재가 주어졌을 때 과거와 미래의 독립, 조건부 독립, Markov property, conditional independence of past and future]
kind: theorem
field: probability
msc: ["60J10"]
level: undergrad
summary: 마르코프 연쇄에서 시각 a 의 상태가 i 로 정해진 과거의 사건과 시각 a 부터의 사건이 함께 일어날 확률은 과거의 확률과 i 에서 새로 시작한 경로 공간의 확률의 곱이다. 그래서 과거가 주어졌을 때 미래의 조건부 확률은 지금 상태만으로 정해지고, 시각 a 부터의 상태들은 처음 분포 uPᵃ 의 마르코프 연쇄이며, 시각 a 의 상태가 주어지면 과거와 미래는 조건부로 독립이다.
requires: [set-operations, function, adding-or-removing-an-element, real-number-arithmetic, order-properties-of-reals, stochastic-matrix, power-of-linear-map, matrix-power-as-path-sum, path-space-of-a-transition-matrix, markov-chain, n-step-transition-probabilities, discrete-probability-space, properties-of-probability, conditional-probability]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.1절 Introduction 첫머리 (p.405), 소절 Specifying a Markov Chain (p.405–406), Example 11.4 (p.409), 11.1절 연습문제 1–19 (p.413–415); 11.3절 연습문제 5 (p.443); 11.5절 Mean First Passage Time for Ergodic Chains, 식 (11.2) 와 그 앞 문단 (p.454–455)
    checked: original
    note: "출처 소절 Specifying a Markov Chain(p.405)은 s_i 에서 s_j 로 가는 확률 p_ij 에 대해 'this probability does not depend upon which states the chain was in before the current state' 라고 마르코프 연쇄를 설명하는 말로 적는다. 이것은 (2)의 (ii)에서 n = 1 인 경우에 해당한다. 그 바로 앞 문단(p.405)은 'all of the past outcomes could influence our predictions for the next experiment' 라고 일반적인 과정과 대비한다. 시각 a 부터의 상태들이 다시 마르코프 연쇄라는 (3)과 시각 a 의 상태가 주어졌을 때 과거와 미래가 조건부로 독립이라는 (4)는 11장에 명제로 없다(11장에서 'Markov property', 'memoryless', 'Chapman', 'the future', 'history' 는 나오지 않고, 'does not depend' 와 'the past' 는 위의 p.405 두 곳뿐이며, 11.1절 연습문제 1–19 에도 없다). 출처는 이 성질을 말없이 쓴다. 예를 들어 11.5절(p.454–455)은 평균 첫 도달 시간 m_ij 를 'take the expected number of steps required given the outcome of the first step, multiply by the probability that this outcome occurs, and add' 로 계산해 식 (11.2) m_ij = 1 + Σ_{k≠j} p_ik m_kj 를 얻는데, 첫걸음 뒤에 s_k 에서 새로 시작한 것처럼 보는 이 단계가 (2)의 꼴의 성질이다. 반례 '현재를 조건으로 두지 않은 과거와 미래' 와 예시 '과거를 더 알아도 바뀌지 않는 조건부 확률' 의 전이행렬은 출처 Example 11.4(p.409)의 두 상태 행렬에서 a = 1/4, b = 1/2 로 둔 것이고, 11.3절 연습문제 5(a)(p.443)의 행렬과 같다."
  - ref: hefferon-linear-algebra
    loc: 3장 Topic 'Markov Chains', src/map/markov.tex:150–156
    checked: original
    note: "Hefferon 은 마르코프 연쇄 모형의 특징을 'historyless in that the next state depends only on the current state, not on any prior ones' 라고 적고, s_3 에서 s_2 로 온 사람과 s_3, s_4, s_3, s_2 를 거쳐 온 사람이 다음에 s_3 으로 갈 확률이 같다는 예를 든다(src/map/markov.tex:150–156). 이것은 (2)의 (ii)에서 n = 1 인 경우를 말로 한 것이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 예의 수치(오즈의 uP = (5/12, 1/6, 5/12), 맑은 날을 피하는 27/64, 하버드 손자의 7/10)를 다시 계산해 표본 확인했다."
added: 2026-12-03
---

:::statement
이산 확률공간, 확률 $P_m$, 조건부 확률 $P_m(E \mid F)$, 마르코프 연쇄, 처음 분포, 경로 함수 $\hat{X}$, 쉼표로 늘어놓은 조건의 기호는 [[markov-chain|마르코프 연쇄]]의 것이고, 조건부 확률 질량 함수 $m(\cdot \mid F)$는 [[conditional-probability|조건부 확률]]의 것이다. 전이행렬, 확률벡터, 줄여 쓴 성분 $(uP)_j$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, 거듭제곱 $P^n$은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 행렬의 거듭제곱이다. $\Omega_n$과 경로를 따른 곱 $\theta_P$는 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 것이고, 경로 공간의 확률 $P_{u,n}$, $i$에 몰린 확률벡터와 $P_{i,n}$, 제한 $\omega|_{\{0, \dots, k\}}$, 시각 $a$부터 본 경로 $\operatorname{sh}_a \omega$는 [[path-space-of-a-transition-matrix|유한 시각의 경로 공간]]의 것이다.

아래에서 $(\Omega, m)$은 이산 확률공간이고, $r$은 자연수, $N$은 $0$ 이상인 정수, $X_0, \dots, X_N$은 $(\Omega, m)$ 위의 처음 분포 $u$, 전이행렬 $P$($r \times r$)의 마르코프 연쇄이다. $a$는 $0 \le a \le N$인 정수이고, $i$, $j$는 상태이다.

**시각 $a$까지의 사건과 시각 $a$부터의 사건.** $E \subseteq \Omega_a$이면 사건 $\{\xi \in \Omega : \hat{X}(\xi)|_{\{0, \dots, a\}} \in E\}$를 $A_E$로 쓰고, $F \subseteq \Omega_{N-a}$이면 사건 $\{\xi \in \Omega : \operatorname{sh}_a \hat{X}(\xi) \in F\}$를 $B_F$로 쓴다.

**시각 $a$부터의 과정.** $0 \le s \le N - a$인 정수 $s$마다 $Y_s(\xi) = X_{a+s}(\xi)$로 함수 $Y_s : \Omega \to \{1, \dots, r\}$를 정한다. $Y_0, \dots, Y_{N-a}$의 경로 함수를 $\hat{Y}$로 쓰면 모든 $\xi \in \Omega$에서 $\hat{Y}(\xi) = \operatorname{sh}_a \hat{X}(\xi)$이고, 따라서 $B_F = \{\hat{Y} \in F\}$이다.

다음이 성립한다.

1. (시각 $a$에서 자르기)
   - (i) 모든 $E \subseteq \Omega_a$에서 $P_m(A_E) = P_{u,a}(E)$이다.
   - (ii) $E \subseteq \Omega_a$의 모든 원소 $\alpha$가 $\alpha(a) = i$를 만족하고 $F \subseteq \Omega_{N-a}$이면
     $$
     \begin{aligned}
     &P_m(A_E \cap B_F) \\
     &\quad = P_m(A_E) \, P_{i,N-a}(F)
     \end{aligned}
     $$
     이다.
2. (조건부 꼴) (1)의 (ii)의 가정에 더해 $P_m(A_E) > 0$이면 $P_m(B_F \mid A_E) = P_{i,N-a}(F)$이다. 특히 다음이 성립한다.
   - (i) $P_m(X_a = i) > 0$이면 모든 $F \subseteq \Omega_{N-a}$에서 $P_m(B_F \mid X_a = i) = P_{i,N-a}(F)$이다.
   - (ii) $\alpha \in \Omega_a$가 $\alpha(a) = i$와 $P_m(X_0 = \alpha(0), \dots, X_a = \alpha(a)) > 0$을 만족하고 $n$이 $0 \le n \le N - a$인 정수이면 $P_m(X_a = i) > 0$이고
     $$
     \begin{aligned}
     &P_m(X_{a+n} = j \mid \\
     &\qquad X_0 = \alpha(0), \dots, \\
     &\qquad X_a = \alpha(a)) \\
     &\quad = (P^n)_{i,j} \\
     &\quad = P_m(X_{a+n} = j \\
     &\qquad\qquad \mid X_a = i)
     \end{aligned}
     $$
     이다.
3. (시각 $a$부터의 과정은 마르코프 연쇄이다)
   - (i) $Y_0, \dots, Y_{N-a}$는 $(\Omega, m)$ 위의 처음 분포 $uP^a$, 전이행렬 $P$의 마르코프 연쇄이다.
   - (ii) $P_m(X_a = i) > 0$이면, 확률이 $P_m(\cdot \mid X_a = i)$인 이산 확률공간 $(\Omega, m(\cdot \mid \{X_a = i\}))$ 위에서 $Y_0, \dots, Y_{N-a}$는 처음 분포가 $i$에 몰린 확률벡터이고 전이행렬이 $P$인 마르코프 연쇄이다.
4. (현재가 주어졌을 때 과거와 미래) $P_m(X_a = i) > 0$이면 모든 $E \subseteq \Omega_a$와 $F \subseteq \Omega_{N-a}$에서
   $$
   \begin{aligned}
   &P_m(A_E \cap B_F \mid X_a = i) \\
   &\quad = P_m(A_E \mid X_a = i) \\
   &\qquad \cdot P_m(B_F \mid X_a = i)
   \end{aligned}
   $$
   이다.
:::

:::english
Discrete probability spaces, the probability $P_m$, conditional probabilities $P_m(E \mid F)$, Markov chains, initial distributions, the path function $\hat{X}$ and the comma notation for conditions are as in the entry on Markov chains; the conditional mass function $m(\cdot \mid F)$ is as in the entry on conditional probability. Transition matrices, probability vectors and the abbreviated entries $(uP)_j$ are as in the entry on probability vectors and transition matrices, and $P^n$ is the matrix power. $\Omega_n$ and the product $\theta_P$ along a path are as in the entry on matrix powers as sums over paths; the path-space probability $P_{u,n}$, the probability vector concentrated at $i$ and $P_{i,n}$, the restriction $\omega|_{\{0, \dots, k\}}$ and the path $\operatorname{sh}_a \omega$ seen from time $a$ are as in the entry on the path space.

Below, $(\Omega, m)$ is a discrete probability space, $r$ is a natural number, $N$ is a nonnegative integer, and $X_0, \dots, X_N$ is a Markov chain on $(\Omega, m)$ with initial distribution $u$ and $r \times r$ transition matrix $P$. $a$ is an integer with $0 \le a \le N$, and $i$, $j$ are states.

**Events up to time $a$ and from time $a$.** For $E \subseteq \Omega_a$, write $A_E$ for the event $\{\xi \in \Omega : \hat{X}(\xi)|_{\{0, \dots, a\}} \in E\}$; for $F \subseteq \Omega_{N-a}$, write $B_F$ for the event $\{\xi \in \Omega : \operatorname{sh}_a \hat{X}(\xi) \in F\}$.

**The process from time $a$.** For each integer $s$ with $0 \le s \le N - a$ define $Y_s : \Omega \to \{1, \dots, r\}$ by $Y_s(\xi) = X_{a+s}(\xi)$. Writing $\hat{Y}$ for the path function of $Y_0, \dots, Y_{N-a}$, we have $\hat{Y}(\xi) = \operatorname{sh}_a \hat{X}(\xi)$ for every $\xi \in \Omega$, so $B_F = \{\hat{Y} \in F\}$.

The following hold.

1. (Cutting at time $a$)
   - (i) $P_m(A_E) = P_{u,a}(E)$ for every $E \subseteq \Omega_a$.
   - (ii) If every element $\alpha$ of $E \subseteq \Omega_a$ satisfies $\alpha(a) = i$ and $F \subseteq \Omega_{N-a}$, then
     $$
     \begin{aligned}
     &P_m(A_E \cap B_F) \\
     &\quad = P_m(A_E) \, P_{i,N-a}(F).
     \end{aligned}
     $$
2. (Conditional form) If in addition to the hypotheses of (1)(ii) we have $P_m(A_E) > 0$, then $P_m(B_F \mid A_E) = P_{i,N-a}(F)$. In particular:
   - (i) If $P_m(X_a = i) > 0$, then $P_m(B_F \mid X_a = i) = P_{i,N-a}(F)$ for every $F \subseteq \Omega_{N-a}$.
   - (ii) If $\alpha \in \Omega_a$ satisfies $\alpha(a) = i$ and $P_m(X_0 = \alpha(0), \dots, X_a = \alpha(a)) > 0$, and $n$ is an integer with $0 \le n \le N - a$, then $P_m(X_a = i) > 0$ and
     $$
     \begin{aligned}
     &P_m(X_{a+n} = j \mid \\
     &\qquad X_0 = \alpha(0), \dots, \\
     &\qquad X_a = \alpha(a)) \\
     &\quad = (P^n)_{i,j} \\
     &\quad = P_m(X_{a+n} = j \\
     &\qquad\qquad \mid X_a = i).
     \end{aligned}
     $$
3. (The process from time $a$ is a Markov chain)
   - (i) $Y_0, \dots, Y_{N-a}$ is a Markov chain on $(\Omega, m)$ with initial distribution $uP^a$ and transition matrix $P$.
   - (ii) If $P_m(X_a = i) > 0$, then on the discrete probability space $(\Omega, m(\cdot \mid \{X_a = i\}))$, whose probability is $P_m(\cdot \mid X_a = i)$, the functions $Y_0, \dots, Y_{N-a}$ form a Markov chain whose initial distribution is the probability vector concentrated at $i$ and whose transition matrix is $P$.
4. (Past and future given the present) If $P_m(X_a = i) > 0$, then for every $E \subseteq \Omega_a$ and $F \subseteq \Omega_{N-a}$
   $$
   \begin{aligned}
   &P_m(A_E \cap B_F \mid X_a = i) \\
   &\quad = P_m(A_E \mid X_a = i) \\
   &\qquad \cdot P_m(B_F \mid X_a = i).
   \end{aligned}
   $$
:::

## 직관

마르코프 연쇄의 정의는 "다음 한 걸음의 확률이 지금 상태만으로 정해진다"는 것이었습니다. 이 항목은 그것을 한 걸음에서 남은 시각 전체로 넓힙니다. 시각 $a$의 상태가 $i$로 정해진 과거가 주어지면, 그 뒤의 경로는 마치 $i$에서 새로 시작한 연쇄처럼 움직입니다((2)). 과거를 더 자세히 알아도 미래에 대한 예측은 바뀌지 않습니다.

이것은 경로 공간에서 경로를 시각 $a$에서 자르는 공식을 연쇄로 옮긴 것입니다((1)). 그래서 조건이 되는 과거는 시각 $a$의 상태를 하나로 정해야 합니다. 시각 $a$의 상태를 정하지 않는 과거를 조건으로 두면 미래의 확률은 어느 한 상태에서 새로 시작한 확률과 다를 수 있습니다(확인 질문).

(3)은 시각을 옮겨도 연쇄라는 것입니다. 시각 $a$부터 본 상태들은 같은 전이행렬의 연쇄이고, 그 처음 분포는 시각 $a$의 분포 $uP^a$입니다. 시각 $a$에 $i$에 있다는 조건을 붙이면 처음 분포가 $i$에 몰린 연쇄가 됩니다.

(4)는 지금 상태가 주어지면 과거와 미래가 서로 정보를 주지 않는다는 것입니다. 지금 상태를 조건으로 두지 않으면 과거와 미래는 독립이 아닐 수 있습니다. 과거가 지금 상태에 대해 알려 주고, 지금 상태가 미래에 대해 알려 주기 때문입니다(반례).

모든 조건부 꼴에는 조건이 되는 사건의 확률이 양수라는 가정이 붙습니다. 곱의 꼴인 (1)에는 그런 가정이 없습니다.

## 증명

:::idea
과거의 사건, 미래의 사건, 둘의 교집합은 모두 경로 함수 $\hat{X}$가 $\Omega_N$의 어떤 부분집합에 든다는 사건이다. 마르코프 연쇄의 정의에 의해 그 확률은 경로 공간의 확률이므로, 경로 공간의 주변 일치와 자르기 공식이 그대로 (1)이 된다. 나머지는 조건부 확률의 정의로 나누는 것이다.
:::

:::proof
**사건을 경로의 집합으로.** $E \subseteq \Omega_a$, $F \subseteq \Omega_{N-a}$에 대하여 $\Omega_N$의 부분집합
$$
\begin{aligned}
G_E &= \{\omega \in \Omega_N : \omega|_{\{0, \dots, a\}} \in E\}, \\
G'_F &= \{\omega \in \Omega_N : \operatorname{sh}_a \omega \in F\}
\end{aligned}
$$
을 두면 정의에 의해 $A_E = \{\hat{X} \in G_E\}$, $B_F = \{\hat{X} \in G'_F\}$이고 $A_E \cap B_F = \{\hat{X} \in G_E \cap G'_F\}$이다. $G_E \cap G'_F$는 [[path-space-of-a-transition-matrix|경로 공간]]의 (4)의 (iii)에서 $n = N$으로 둔 집합 $G$이다.

**$\hat{Y}$.** $\xi \in \Omega$이고 $0 \le s \le N - a$이면 $\hat{Y}(\xi)$의 $s$에서의 값은 $Y_s(\xi) = X_{a+s}(\xi)$이고, 이것은 $\hat{X}(\xi)$의 $a + s$에서의 값, 곧 $\operatorname{sh}_a \hat{X}(\xi)$의 $s$에서의 값이다. 두 경로가 모든 점에서 같으므로 $\hat{Y}(\xi) = \operatorname{sh}_a \hat{X}(\xi)$이다.

**자주 쓰는 두 사건.** $E_i = \{\alpha \in \Omega_a : \alpha(a) = i\}$로 두면 $\hat{X}(\xi)|_{\{0, \dots, a\}}$의 $a$에서의 값은 $X_a(\xi)$이므로 $A_{E_i} = \{X_a = i\}$이다. $\alpha \in \Omega_a$이면 같은 까닭으로 $A_{\{\alpha\}}$는 사건 "$X_0 = \alpha(0), \dots, X_a = \alpha(a)$"이다. $0 \le n \le N - a$이고 $F_{n,j} = \{\beta \in \Omega_{N-a} : \beta(n) = j\}$이면 $\operatorname{sh}_a \hat{X}(\xi)$의 $n$에서의 값은 $X_{a+n}(\xi)$이므로 $B_{F_{n,j}} = \{X_{a+n} = j\}$이다.

**(1)의 증명.** (i) [[markov-chain|마르코프 연쇄]]의 (1)의 (i)에 의해 $P_m(A_E) = P_{u,N}(G_E)$이고, 경로 공간의 (3)의 (ii)($n = N$, $k = a$)에 의해 이것은 $P_{u,a}(E)$이다.

(ii) 마르코프 연쇄의 (1)의 (i)과 경로 공간의 (4)의 (iii)에 의해
$$
\begin{aligned}
P_m(A_E \cap B_F) &= P_{u,N}(G_E \cap G'_F) \\
&= P_{u,a}(E) \, P_{i,N-a}(F)
\end{aligned}
$$
이고, (i)에 의해 $P_{u,a}(E) = P_m(A_E)$이다.

**(2)의 증명.** [[conditional-probability|조건부 확률]]의 정의와 (1)의 (ii)에 의해
$$
\begin{aligned}
P_m(B_F \mid A_E) &= \frac{P_m(A_E) \, P_{i,N-a}(F)}{P_m(A_E)} \\
&= P_{i,N-a}(F)
\end{aligned}
$$
이다.

(i) $E = E_i$로 두면 $E_i$의 모든 원소의 $a$에서의 값이 $i$이고 $A_{E_i} = \{X_a = i\}$이다.

(ii) $E = \{\alpha\}$, $F = F_{n,j}$로 둔다. $A_{\{\alpha\}} \subseteq A_{E_i} = \{X_a = i\}$이므로 [[properties-of-probability|확률의 성질]]의 (1)에 의해 $P_m(X_a = i) \ge P_m(A_{\{\alpha\}}) > 0$이다. 앞의 결과에 의해 왼쪽은 $P_{i,N-a}(F_{n,j})$이다. $\beta \in \Omega_{N-a}$이면 $\beta(n)$은 $\beta|_{\{0, \dots, n\}}$의 $n$에서의 값이므로, 경로 공간의 (3)의 (ii)(전체 시각 $N - a$, $k = n$, $u$는 $i$에 몰린 확률벡터)와 (5)에 의해
$$
\begin{aligned}
P_{i,N-a}(F_{n,j}) &= P_{i,n}(\{\gamma \in \Omega_n : \\
&\qquad \gamma(n) = j\}) \\
&= (P^n)_{i,j}
\end{aligned}
$$
이다. 마지막 등식은 $a + n \le N$이고 $P_m(X_a = i) > 0$이므로 [[n-step-transition-probabilities|n 단계 전이확률]]의 (2)이다.

**(3)의 증명.** (i) $\beta \in \Omega_{N-a}$이고 $c = \beta(0)$이라 하자. $\hat{Y}(\xi) = \beta$이면 $X_a(\xi) = Y_0(\xi) = c$이므로 $\{\hat{Y} = \beta\} = B_{\{\beta\}} \subseteq \{X_a = c\} = A_{E_c}$이고, 따라서 $\{\hat{Y} = \beta\} = A_{E_c} \cap B_{\{\beta\}}$이다. (1)의 (ii)를 $E = E_c$, $F = \{\beta\}$, 상태 $c$로 쓰면
$$
\begin{aligned}
P_m(\hat{Y} = \beta) &= P_m(X_a = c) \\
&\qquad \cdot P_{c,N-a}(\{\beta\}) \\
&= (uP^a)_c \, m_{c,N-a}(\beta) \\
&= (uP^a)_c \, \theta_P(\beta)
\end{aligned}
$$
이다. 둘째 등식은 n 단계 전이확률의 (1)과 [[discrete-probability-space|이산 확률공간]]의 (1)이고, 셋째 등식은 경로 공간의 (1)의 (iii)이다($\beta(0) = c$). n 단계 전이확률의 (1)에 의해 $uP^a$는 확률벡터이므로, 마지막 값은 처음 분포 $uP^a$의 경로 공간의 질량 $m_{uP^a, N-a}(\beta)$이다. 모든 $\beta \in \Omega_{N-a}$에서 이것이 성립하므로 $Y_0, \dots, Y_{N-a}$는 처음 분포 $uP^a$, 전이행렬 $P$의 마르코프 연쇄이다.

(ii) 조건부 확률의 (1)에 의해 $(\Omega, m(\cdot \mid \{X_a = i\}))$는 이산 확률공간이고 그 확률은 $P_m(\cdot \mid X_a = i)$이다. $\beta \in \Omega_{N-a}$이면 (2)의 (i)과 이산 확률공간의 (1)에 의해
$$
\begin{aligned}
P_m(\hat{Y} = \beta \mid X_a = i) &= P_{i,N-a}(\{\beta\}) \\
&= m_{i,N-a}(\beta)
\end{aligned}
$$
이다. 경로 공간의 (1)의 (i)에 의해 $i$에 몰린 확률벡터는 확률벡터이므로, 이것이 마르코프 연쇄의 정의의 조건이다.

**(4)의 증명.** $E' = \{\alpha \in E : \alpha(a) = i\}$로 두면 $\xi \in A_E \cap \{X_a = i\}$인 것은 정확히 $\hat{X}(\xi)|_{\{0, \dots, a\}}$가 $E$에 들고 그 $a$에서의 값이 $i$일 때, 곧 $\xi \in A_{E'}$일 때이다. 따라서 $A_E \cap B_F \cap \{X_a = i\} = A_{E'} \cap B_F$이고, $E'$의 모든 원소는 $a$에서 값 $i$를 가지므로 (1)의 (ii)에 의해
$$
\begin{aligned}
&P_m(A_E \cap B_F \cap \{X_a = i\}) \\
&\quad = P_m(A_E \cap \{X_a = i\}) \, P_{i,N-a}(F)
\end{aligned}
$$
이다. 양변을 $P_m(X_a = i) > 0$으로 나누면 조건부 확률의 정의에 의해 왼쪽은 $P_m(A_E \cap B_F \mid X_a = i)$, 오른쪽의 첫 인수는 $P_m(A_E \mid X_a = i)$가 되고, (2)의 (i)에 의해 $P_{i,N-a}(F) = P_m(B_F \mid X_a = i)$이다.
:::

## 예시와 반례

아래 둘에서 $P = \begin{pmatrix} \tfrac{3}{4} & \tfrac{1}{4} \\ \tfrac{1}{2} & \tfrac{1}{2} \end{pmatrix}$, $u = \bigl(\tfrac{1}{3}, \tfrac{2}{3}\bigr)$이고, 연쇄는 경로 공간의 좌표(마르코프 연쇄의 (3))로 둡니다. $P^2 = \begin{pmatrix} \tfrac{11}{16} & \tfrac{5}{16} \\ \tfrac{5}{8} & \tfrac{3}{8} \end{pmatrix}$입니다.

:::example[과거를 더 알아도 바뀌지 않는 조건부 확률]
$N = 3$으로 두고 $P_m(X_3 = 1 \mid X_0 = 1, X_1 = 2)$를 경로의 질량을 더해 직접 구합니다. 시각 $2$의 상태 $b$로 나누면
$$
\begin{aligned}
&P_m(X_0 = 1, X_1 = 2, X_3 = 1) \\
&\quad = \tfrac{1}{3} \cdot \tfrac{1}{4} \cdot \bigl(\tfrac{1}{2} \cdot \tfrac{3}{4} + \tfrac{1}{2} \cdot \tfrac{1}{2}\bigr) \\
&\quad = \tfrac{1}{12} \cdot \tfrac{5}{8} = \tfrac{5}{96}
\end{aligned}
$$
이고 $P_m(X_0 = 1, X_1 = 2) = \tfrac{1}{3} \cdot \tfrac{1}{4} = \tfrac{1}{12}$이므로 조건부 확률은 $\tfrac{5}{8}$입니다. 이것은 (2)의 (ii)($a = 1$, $i = 2$, $n = 2$)가 말하는 $(P^2)_{2,1} = \tfrac{5}{8}$과 같고, 시각 $0$의 상태를 모르고 $X_1 = 2$만 조건으로 둔 $P_m(X_3 = 1 \mid X_1 = 2)$와도 같습니다.
:::

:::counterexample[현재를 조건으로 두지 않은 과거와 미래]
$N = 2$로 둡니다. n 단계 전이확률의 (4)와 (1)에 의해
$$
\begin{aligned}
&P_m(X_0 = 1, X_2 = 1) \\
&\quad = \tfrac{1}{3} \cdot \tfrac{11}{16} = \tfrac{33}{144}, \\
&P_m(X_0 = 1) \, P_m(X_2 = 1) \\
&\quad = \tfrac{1}{3} \cdot \tfrac{31}{48} = \tfrac{31}{144}
\end{aligned}
$$
이므로 사건 $\{X_0 = 1\}$과 $\{X_2 = 1\}$은 독립이 아닙니다. 그러나 시각 $1$의 상태를 조건으로 두면 (4)대로 곱이 됩니다. $P_m(X_1 = 2) = \tfrac{5}{12}$이고 $P_m(X_0 = 1, X_1 = 2, X_2 = 1) = \tfrac{1}{3} \cdot \tfrac{1}{4} \cdot \tfrac{1}{2} = \tfrac{1}{24}$이므로
$$
\begin{aligned}
&P_m(X_0 = 1, X_2 = 1 \mid X_1 = 2) = \tfrac{1}{10} \\
&\quad = \tfrac{1}{5} \cdot \tfrac{1}{2} \\
&\quad = P_m(X_0 = 1 \mid X_1 = 2) \\
&\qquad \cdot P_m(X_2 = 1 \mid X_1 = 2)
\end{aligned}
$$
입니다.
:::

## 확인 질문

:::check[시각 a 의 상태를 정하지 않는 과거를 조건으로 두면?]
위의 $P$, $u$, $N = 2$, $a = 1$에서 $E = \{\alpha \in \Omega_1 : \alpha(0) = 1\}$이면 $A_E = \{X_0 = 1\}$이고, n 단계 전이확률의 (2)에 의해 $P_m(X_2 = 1 \mid X_0 = 1) = (P^2)_{1,1} = \tfrac{11}{16}$입니다. 이것은 $X_1$의 값인 $1$이나 $2$에서 한 걸음 새로 시작한 확률 $p_{1,1} = \tfrac{3}{4}$, $p_{2,1} = \tfrac{1}{2}$ 어느 것과도 같지 않습니다. $E$의 원소가 시각 $1$에서 서로 다른 값을 가져 (2)의 가정을 만족하지 않기 때문입니다.
:::

:::check[a = N 이면 (3)은 무엇을 말하는가?]
$Y_0 = X_N$ 하나뿐이고, 시각이 $0$뿐인 마르코프 연쇄는 시각 $0$의 분포만 정합니다. 그래서 (3)의 (i)은 $P_m(X_N = j) = (uP^N)_j$, 곧 n 단계 전이확률의 (1)이고, (ii)는 $P_m(X_N = i \mid X_N = i) = 1$이라는 것입니다.
:::
