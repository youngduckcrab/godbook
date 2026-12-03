---
title: 마르코프 연쇄의 예
title_en: Examples of Markov Chains
aliases: [오즈의 날씨의 사흘 뒤 분포, 하버드 예일 다트머스, 할아버지와 손자의 학교, Harvard Yale Dartmouth chain, examples of Markov chains]
kind: proposition
field: probability
msc: ["60J10"]
level: undergrad
summary: 오즈의 날씨에서 처음 분포가 균등할 때 하루 뒤와 사흘 뒤의 분포, 비 오는 날에서 시작해 사흘 동안 맑은 날이 없을 확률, 하버드·예일·다트머스의 아버지와 아들의 연쇄에서 하버드 출신의 손자가 하버드에 갈 확률과 할아버지와 손자가 모두 하버드일 때 아버지도 하버드일 조건부 확률을 계산한다.
requires: [real-number-arithmetic, order-properties-of-reals, finite-sum-of-reals, finite-product-of-reals, sum-over-a-finite-set, matrix, matrix-product, matrix-product-properties, power-of-linear-map, stochastic-matrix, examples-of-transition-matrices, matrix-power-as-path-sum, path-space-of-a-transition-matrix, markov-chain, n-step-transition-probabilities, discrete-probability-space, conditional-probability]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.1절 Introduction, Example 11.2 와 Table 11.1 (p.407–408), Example 11.3 (p.409), 소절 Examples 의 Example 11.6, 11.7 (p.410); 11.1절 연습문제 1 (p.413), 연습문제 4, 5, 9, 11 (p.414–415), 연습문제 13 (p.415)
    checked: original
    note: "(1)의 P³ 은 출처 Table 11.1(p.408)이 소수 셋째 자리까지 보이는 P³ (.406 .203 .391 / .406 .188 .406 / .391 .203 .406)을 분수로 적은 것이다. (1)의 (ii)의 사흘 뒤 분포는 출처 Example 11.3(p.409)이 u = (1/3, 1/3, 1/3) 에서 u^(3) = uP³ = (.401, .198, .401) 로 계산한 것과 같고, 이 항목은 그것을 분수 (77/192, 19/96, 77/192) 로 적는다. (1)의 (iii)은 출처 11.1절 연습문제 1(p.413)이 비 오는 날에서 시작해 사흘의 날씨의 나무와 나무 측도를 그리게 하는 것과 같은 경로 공간에서, 한 상태를 한 번도 거치지 않는 경로들의 확률을 더한 것이다. 연습문제 9(p.414)도 두 단계 동안 숫자 0 이 한 번도 바뀌지 않을 확률을 묻는다. (2)의 전이행렬은 출처 Example 11.6(p.410)의 하버드·예일·다트머스 행렬(상태 H, Y, D 를 1, 2, 3 으로)이다. (2)의 (i)의 7/10 은 출처 11.1절 연습문제 4(p.414)가 묻는 '하버드 출신의 손자가 하버드에 갈 확률' 이고, 연습문제 11(p.414–415)도 같은 종류의 물음(미숙련 노동자의 손자가 전문직일 확률)이다. 확인 질문 '하버드 출신의 아들이 늘 하버드에 가면 손자는?' 의 전이행렬은 출처 Example 11.7(p.410)이고 그 물음은 연습문제 5(p.414)이다. 확인 질문 '오즈의 날씨에서 처음 분포가 (0, 1, 0) 이면 하루 뒤의 분포는?' 의 처음 분포는 출처 연습문제 13(p.415)이 u^(10) 을 계산하게 하는 두 처음 분포 가운데 하나이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 예의 수치(오즈의 uP = (5/12, 1/6, 5/12), 맑은 날을 피하는 27/64, 하버드 손자의 7/10)를 다시 계산해 표본 확인했다."
added: 2026-12-03
---

:::statement
이산 확률공간, 확률 $P_m$, 조건부 확률, 마르코프 연쇄, 처음 분포, 쉼표로 늘어놓은 조건의 기호는 [[markov-chain|마르코프 연쇄]]의 것이고, 전이행렬, 확률벡터, 줄여 쓴 성분 $(uP)_j$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이며, 거듭제곱 $P^n$은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 행렬의 거듭제곱이다. $\Omega_n$은 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 것이고, 경로 공간의 확률 $P_{i,n}$은 [[path-space-of-a-transition-matrix|유한 시각의 경로 공간]]의 것이다. 아래에서 $(\Omega, m)$은 이산 확률공간이다.

1. (오즈의 날씨) $P$를 [[examples-of-transition-matrices|전이행렬의 예]]의 (1)의 전이행렬
   $$
   P = \begin{pmatrix} \tfrac{1}{2} & \tfrac{1}{4} & \tfrac{1}{4} \\ \tfrac{1}{2} & 0 & \tfrac{1}{2} \\ \tfrac{1}{4} & \tfrac{1}{4} & \tfrac{1}{2} \end{pmatrix}
   $$
   이라 하자(상태 $1$, $2$, $3$은 비, 맑음, 눈).
   - (i)
     $$
     P^3 = \begin{pmatrix} \tfrac{13}{32} & \tfrac{13}{64} & \tfrac{25}{64} \\ \tfrac{13}{32} & \tfrac{3}{16} & \tfrac{13}{32} \\ \tfrac{25}{64} & \tfrac{13}{64} & \tfrac{13}{32} \end{pmatrix}
     $$
     이다.
   - (ii) $N \ge 3$이고 $X_0, \dots, X_N$이 $(\Omega, m)$ 위의 처음 분포 $u = \bigl(\tfrac{1}{3}, \tfrac{1}{3}, \tfrac{1}{3}\bigr)$, 전이행렬 $P$의 마르코프 연쇄이면, 상태 $1$, $2$, $3$에서 $P_m(X_1 = j)$는 차례로 $\tfrac{5}{12}$, $\tfrac{1}{6}$, $\tfrac{5}{12}$이고 $P_m(X_3 = j)$는 차례로 $\tfrac{77}{192}$, $\tfrac{19}{96}$, $\tfrac{77}{192}$이다.
   - (iii) $E = \{\omega \in \Omega_3 : \omega(1) \ne 2, \omega(2) \ne 2, \omega(3) \ne 2\}$이면 $P_{1,3}(E) = \tfrac{27}{64}$이다. 따라서 $X_0, X_1, X_2, X_3$이 $(\Omega, m)$ 위의 처음 분포가 $1$에 몰린 확률벡터이고 전이행렬이 $P$인 마르코프 연쇄이면, 시각 $1$, $2$, $3$에 한 번도 상태 $2$에 있지 않을 확률은 $\tfrac{27}{64}$이다.
2. (하버드, 예일, 다트머스)
   $$
   H = \begin{pmatrix} \tfrac{4}{5} & \tfrac{1}{5} & 0 \\ \tfrac{3}{10} & \tfrac{2}{5} & \tfrac{3}{10} \\ \tfrac{1}{5} & \tfrac{1}{10} & \tfrac{7}{10} \end{pmatrix}
   $$
   은 전이행렬이고(상태 $1$, $2$, $3$은 하버드, 예일, 다트머스), $H^2$의 첫째 행은 $\bigl(\tfrac{7}{10}, \tfrac{6}{25}, \tfrac{3}{50}\bigr)$이다. $N \ge 2$이고 $X_0, \dots, X_N$이 $(\Omega, m)$ 위의 처음 분포 $u$, 전이행렬 $H$의 마르코프 연쇄이며 $u_1 > 0$이라 하자.
   - (i) $P_m(X_2 = 1 \mid X_0 = 1) = \tfrac{7}{10}$이다.
   - (ii) $P_m(X_0 = 1, X_2 = 1) > 0$이고
     $$
     \begin{aligned}
     &P_m(X_1 = 1 \mid \\
     &\qquad X_0 = 1, X_2 = 1) \\
     &\quad = \tfrac{32}{35}
     \end{aligned}
     $$
     이다.
:::

:::english
Discrete probability spaces, the probability $P_m$, conditional probabilities, Markov chains, initial distributions and the comma notation for conditions are as in the entry on Markov chains; transition matrices, probability vectors and the abbreviated entries $(uP)_j$ are as in the entry on probability vectors and transition matrices, and $P^n$ is the matrix power. $\Omega_n$ is as in the entry on matrix powers as sums over paths, and the path-space probability $P_{i,n}$ is as in the entry on the path space. Below, $(\Omega, m)$ is a discrete probability space.

1. (Weather in the Land of Oz) Let $P$ be the transition matrix of (1) of the entry on examples of transition matrices,
   $$
   P = \begin{pmatrix} \tfrac{1}{2} & \tfrac{1}{4} & \tfrac{1}{4} \\ \tfrac{1}{2} & 0 & \tfrac{1}{2} \\ \tfrac{1}{4} & \tfrac{1}{4} & \tfrac{1}{2} \end{pmatrix}
   $$
   (states $1$, $2$, $3$ are rain, nice, snow).
   - (i)
     $$
     P^3 = \begin{pmatrix} \tfrac{13}{32} & \tfrac{13}{64} & \tfrac{25}{64} \\ \tfrac{13}{32} & \tfrac{3}{16} & \tfrac{13}{32} \\ \tfrac{25}{64} & \tfrac{13}{64} & \tfrac{13}{32} \end{pmatrix}.
     $$
   - (ii) If $N \ge 3$ and $X_0, \dots, X_N$ is a Markov chain on $(\Omega, m)$ with initial distribution $u = \bigl(\tfrac{1}{3}, \tfrac{1}{3}, \tfrac{1}{3}\bigr)$ and transition matrix $P$, then $P_m(X_1 = j)$ is $\tfrac{5}{12}$, $\tfrac{1}{6}$, $\tfrac{5}{12}$ and $P_m(X_3 = j)$ is $\tfrac{77}{192}$, $\tfrac{19}{96}$, $\tfrac{77}{192}$ for the states $1$, $2$, $3$ respectively.
   - (iii) If $E = \{\omega \in \Omega_3 : \omega(1) \ne 2, \omega(2) \ne 2, \omega(3) \ne 2\}$, then $P_{1,3}(E) = \tfrac{27}{64}$. Hence if $X_0, X_1, X_2, X_3$ is a Markov chain on $(\Omega, m)$ whose initial distribution is the probability vector concentrated at $1$ and whose transition matrix is $P$, the probability that it is never in state $2$ at times $1$, $2$, $3$ is $\tfrac{27}{64}$.
2. (Harvard, Yale, Dartmouth)
   $$
   H = \begin{pmatrix} \tfrac{4}{5} & \tfrac{1}{5} & 0 \\ \tfrac{3}{10} & \tfrac{2}{5} & \tfrac{3}{10} \\ \tfrac{1}{5} & \tfrac{1}{10} & \tfrac{7}{10} \end{pmatrix}
   $$
   is a transition matrix (states $1$, $2$, $3$ are Harvard, Yale, Dartmouth), and the first row of $H^2$ is $\bigl(\tfrac{7}{10}, \tfrac{6}{25}, \tfrac{3}{50}\bigr)$. Let $N \ge 2$ and let $X_0, \dots, X_N$ be a Markov chain on $(\Omega, m)$ with initial distribution $u$ and transition matrix $H$, where $u_1 > 0$.
   - (i) $P_m(X_2 = 1 \mid X_0 = 1) = \tfrac{7}{10}$.
   - (ii) $P_m(X_0 = 1, X_2 = 1) > 0$ and
     $$
     \begin{aligned}
     &P_m(X_1 = 1 \mid \\
     &\qquad X_0 = 1, X_2 = 1) \\
     &\quad = \tfrac{32}{35}.
     \end{aligned}
     $$
:::

## 직관

앞 항목들의 공식을 출처의 두 예에 써 봅니다. 시각 $n$의 분포는 처음 분포에 $P^n$을 곱한 것이고((1)의 (ii)), 여러 시각의 상태에 대한 확률은 경로의 확률을 더한 것입니다((1)의 (iii)). 그 상태가 아닌 상태에서 출발해 한 상태를 피하는 경로들의 확률은, 그 상태로 들어가고 나가는 성분을 $0$으로 바꾼 행렬의 거듭제곱으로 셀 수 있습니다.

오즈의 날씨에서는 처음 분포가 균등해도 사흘 뒤의 분포는 균등하지 않습니다. 맑음으로 가는 전이확률($P$의 둘째 열)이 $\tfrac{1}{4}$, $0$, $\tfrac{1}{4}$로 작아서 맑음의 확률이 작아집니다.

할아버지에서 손자로 가는 확률은 두 세대의 경로를 모두 더해야 합니다. 하버드에서 하버드로 곧장 두 번 가는 경로 말고도 예일을 거쳐 돌아오는 경로가 있습니다((2)의 (i), 반례). 거꾸로 할아버지와 손자가 모두 하버드라는 것을 알면, 아버지가 어디였는지에 대한 조건부 확률은 거쳐 가는 경로들의 확률의 비율입니다((2)의 (ii)).

## 증명

:::idea
행렬의 곱을 계산하고, 시각 $n$의 분포와 여러 시각의 결합 확률을 n 단계 전이확률의 공식으로, 상태 하나를 피하는 경로의 합을 경로의 합의 공식으로 쓴다.
:::

:::proof
**(1)의 (i).** 전이행렬의 예의 (1)에 의해
$$
P^2 = \begin{pmatrix} \tfrac{7}{16} & \tfrac{3}{16} & \tfrac{3}{8} \\ \tfrac{3}{8} & \tfrac{1}{4} & \tfrac{3}{8} \\ \tfrac{3}{8} & \tfrac{3}{16} & \tfrac{7}{16} \end{pmatrix}
$$
이고 $P^3 = P^2 P$이다([[power-of-linear-map|거듭제곱]]의 행렬의 거듭제곱의 정의). [[matrix-product|행렬의 곱]]의 정의로 성분을 계산하면, 예를 들어
$$
\begin{aligned}
(P^3)_{1,1} &= \tfrac{7}{16} \cdot \tfrac{1}{2} + \tfrac{3}{16} \cdot \tfrac{1}{2} + \tfrac{3}{8} \cdot \tfrac{1}{4} \\
&= \tfrac{7}{32} + \tfrac{3}{32} + \tfrac{3}{32} = \tfrac{13}{32}, \\
(P^3)_{2,2} &= \tfrac{3}{8} \cdot \tfrac{1}{4} + \tfrac{1}{4} \cdot 0 + \tfrac{3}{8} \cdot \tfrac{1}{4} \\
&= \tfrac{3}{16}
\end{aligned}
$$
이고, 나머지 일곱 성분도 같은 계산으로 진술의 값을 얻는다.

**(1)의 (ii).** $u$의 성분은 $0$ 이상이고 합이 $1$이므로 확률벡터이다. [[n-step-transition-probabilities|n 단계 전이확률]]의 (1)에 의해 $P_m(X_n = j) = (uP^n)_j$이다. $u$의 성분이 모두 $\tfrac{1}{3}$이므로 $(uP^n)_j$는 $P^n$의 $j$번째 열의 성분의 합의 $\tfrac{1}{3}$이다. $P$의 열의 합은 $\tfrac{5}{4}$, $\tfrac{1}{2}$, $\tfrac{5}{4}$이므로 $uP = \bigl(\tfrac{5}{12}, \tfrac{1}{6}, \tfrac{5}{12}\bigr)$이고, (i)의 $P^3$의 열의 합은
$$
\begin{aligned}
&\tfrac{26 + 26 + 25}{64} = \tfrac{77}{64}, \\
&\tfrac{13 + 12 + 13}{64} = \tfrac{38}{64}, \\
&\tfrac{25 + 26 + 26}{64} = \tfrac{77}{64}
\end{aligned}
$$
이므로 $uP^3 = \bigl(\tfrac{77}{192}, \tfrac{19}{96}, \tfrac{77}{192}\bigr)$이다.

**(1)의 (iii).** $B$를 $P$에서 둘째 행과 둘째 열의 성분을 모두 $0$으로 바꾼 $3 \times 3$ 행렬, 곧 $k \ne 2$이고 $j \ne 2$이면 $b_{k,j} = p_{k,j}$, 아니면 $b_{k,j} = 0$인 행렬이라 하자. $\omega \in \Omega_3$이고 $\omega(0) = 1$이면 다음이 성립한다. $\omega \in E$이면 $\theta_B(\omega)$의 모든 항이 $P$의 같은 자리의 성분이므로 $\theta_B(\omega) = \theta_P(\omega)$이다. $\omega \notin E$이면 어떤 $t \in \{1, 2, 3\}$에서 $\omega(t) = 2$이고, $\theta_B(\omega)$의 $t$번째 항 $b_{\omega(t-1), 2}$가 $0$이므로 [[finite-product-of-reals|실수의 유한 곱]]의 (5)에 의해 $\theta_B(\omega) = 0$이다.

경로 공간의 (1)의 (iii)에 의해 $m_{1,3}(\omega)$는 $\omega(0) = 1$이면 $\theta_P(\omega)$, 아니면 $0$이다. 따라서 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (ii), (iii)과 (6)(끝 상태 $\omega(3)$으로 나누기), [[matrix-power-as-path-sum|경로의 합]]의 (3)에 의해
$$
\begin{aligned}
P_{1,3}(E) &= \sum_{\substack{\omega \in \Omega_3 \\ \omega(0) = 1}} \theta_B(\omega) \\
&= \sum_{j=1}^{3} (B^3)_{1,j}
\end{aligned}
$$
이다. $B$의 첫째 행은 $\bigl(\tfrac{1}{2}, 0, \tfrac{1}{4}\bigr)$, 셋째 행은 $\bigl(\tfrac{1}{4}, 0, \tfrac{1}{2}\bigr)$, 둘째 행은 $0$이므로 $B^2$의 첫째 행은 $\bigl(\tfrac{5}{16}, 0, \tfrac{1}{4}\bigr)$이고 $B^3$의 첫째 행은
$$
\begin{aligned}
&\bigl(\tfrac{5}{32} + \tfrac{1}{16}, \; 0, \; \tfrac{5}{64} + \tfrac{1}{8}\bigr) \\
&\quad = \bigl(\tfrac{7}{32}, \; 0, \; \tfrac{13}{64}\bigr)
\end{aligned}
$$
이다($B^3 = B^2 B$). 그 합은 $\tfrac{14 + 13}{64} = \tfrac{27}{64}$이다. 연쇄에 대한 문장은 [[markov-chain|마르코프 연쇄]]의 (1)의 (i)이다. 시각 $1$, $2$, $3$에 한 번도 상태 $2$에 있지 않다는 사건은 경로 함수가 $E$에 든다는 사건이고, 처음 분포가 $1$에 몰린 확률벡터이므로 그 확률은 $P_{1,3}(E)$이다.

**(2).** $H$의 성분은 $0$ 이상이고 행의 합은 $\tfrac{4}{5} + \tfrac{1}{5} + 0$, $\tfrac{3}{10} + \tfrac{2}{5} + \tfrac{3}{10}$, $\tfrac{1}{5} + \tfrac{1}{10} + \tfrac{7}{10}$으로 모두 $1$이다. $H^2$의 첫째 행은
$$
\begin{aligned}
&(H^2)_{1,1} = \tfrac{4}{5} \cdot \tfrac{4}{5} + \tfrac{1}{5} \cdot \tfrac{3}{10} + 0 = \tfrac{7}{10}, \\
&(H^2)_{1,2} = \tfrac{4}{5} \cdot \tfrac{1}{5} + \tfrac{1}{5} \cdot \tfrac{2}{5} + 0 = \tfrac{6}{25}, \\
&(H^2)_{1,3} = 0 + \tfrac{1}{5} \cdot \tfrac{3}{10} + 0 = \tfrac{3}{50}
\end{aligned}
$$
이다. 마르코프 연쇄의 (1)의 (ii)에 의해 $P_m(X_0 = 1) = u_1 > 0$이므로 n 단계 전이확률의 (2)에 의해 (i)을 얻는다. $H^0 = I_3$이고 [[matrix-product-properties|행렬의 곱의 성질]]의 (4)에 의해 $uH^0 = u$이므로, n 단계 전이확률의 (4)($a = 0$, $b = 2$)에 의해 $P_m(X_0 = 1, X_2 = 1) = u_1 (H^2)_{1,1} = \tfrac{7}{10} u_1 > 0$이고, 그 (3)($a = 0$, $b = 1$, $c = 2$)에 의해 $P_m(X_0 = 1, X_1 = 1, X_2 = 1) = u_1 \cdot \tfrac{4}{5} \cdot \tfrac{4}{5} = \tfrac{16}{25} u_1$이다. [[conditional-probability|조건부 확률]]의 정의에 의해 (ii)의 값은 $\tfrac{16}{25} \big/ \tfrac{7}{10} = \tfrac{32}{35}$이다.
:::

## 예시와 반례

:::example[예일 출신의 손자가 다트머스에 갈 확률]
(2)의 연쇄에서 $u_2 > 0$이면 n 단계 전이확률의 (2)에 의해 $P_m(X_2 = 3 \mid X_0 = 2) = (H^2)_{2,3}$입니다. 아버지의 학교로 나누면
$$
\begin{aligned}
(H^2)_{2,3} &= \tfrac{3}{10} \cdot 0 + \tfrac{2}{5} \cdot \tfrac{3}{10} + \tfrac{3}{10} \cdot \tfrac{7}{10} \\
&= \tfrac{12}{100} + \tfrac{21}{100} = \tfrac{33}{100}
\end{aligned}
$$
입니다. 아버지가 하버드이면 아들은 다트머스에 가지 않으므로 첫 항은 $0$입니다.
:::

:::counterexample[할아버지와 손자 사이의 확률을 한 세대 확률의 제곱으로 셈하기]
하버드 출신의 손자가 하버드에 갈 확률을 "아들이 하버드에 갈 확률의 제곱" $\bigl(\tfrac{4}{5}\bigr)^2 = \tfrac{16}{25}$로 셈하면 (2)의 (i)의 $\tfrac{7}{10}$보다 작게 나옵니다. 제곱은 아버지도 하버드인 경로 하나의 확률일 뿐이고, 아버지가 예일인 경로의 확률 $\tfrac{1}{5} \cdot \tfrac{3}{10} = \tfrac{3}{50}$이 빠졌습니다. $\tfrac{16}{25} + \tfrac{3}{50} = \tfrac{7}{10}$입니다.
:::

## 확인 질문

:::check[하버드 출신의 아들이 늘 하버드에 가면 손자는?]
$H$의 첫째 행을 $(1, 0, 0)$으로 바꾼 행렬을 $H'$이라 하면 $(H'^2)_{1,1} = 1 \cdot 1 + 0 + 0 = 1$입니다. 첫째 행이 $(1, 0, 0)$이면 하버드에서 다른 상태로 가는 경로의 확률이 모두 $0$이기 때문입니다.
:::

:::check[오즈의 날씨에서 처음 분포가 (0, 1, 0) 이면 하루 뒤의 분포는?]
처음 분포는 $2$에 몰린 확률벡터이므로 $uP$는 $P$의 둘째 행 $\bigl(\tfrac{1}{2}, 0, \tfrac{1}{2}\bigr)$입니다. 맑은 날 다음 날은 맑지 않습니다.
:::
