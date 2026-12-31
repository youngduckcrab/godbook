---
title: 임계점 아래의 지수 감소
title_en: Exponential Decay below the Critical Point
aliases: [지수적 감소, 임계 아래의 지수 감소, exponential decay of connection probabilities, subcritical percolation]
kind: theorem
field: statistical-mechanics
msc: ["60K35", "82B43"]
level: undergrad
summary: 밖으로 나가는 양이 1 보다 작은 유한집합이 하나라도 있으면, 원점이 거리 n 까지 이어질 확률은 n 에 대하여 지수함수의 빠르기로 줄어든다. 따라서 유한집합으로 정한 임계값은 임계 확률 이하이다.
requires: [finite-set-criterion-for-percolation, bernoulli-percolation, percolation-probability-and-critical-point, sum-over-a-finite-set, laws-of-exponential-function, natural-logarithm, limits-of-exponential-logarithm-and-powers, power-of-a-real-number, mathematical-induction, upper-bound-and-supremum]
proof: full
sources:
  - ref: duminil-copin-tassion-percolation-zd
    loc: "Theorem 1.1 의 1, p.2, 증명은 2.1절, p.3–4"
    checked: original
    note: "증명의 뼈대가 출처와 같다. S 안에서 원점과 이어진 점의 집합 𝒞 의 값으로 나누고 세 사건이 서로 다른 변에 달려 있다는 것을 쓴다. 출처는 S 를 떠나는 열린 변으로서 한 끝은 S 안에서 원점과, 다른 끝은 𝒞 밖에서 상자의 가장자리와 이어진 것이 있다고만 적고, 여기서는 경로가 𝒞 를 마지막으로 떠나는 변을 골라 그 까닭을 밝힌다. kL 꼴의 거리에서 모든 n 으로 옮기는 것은 출처에 적혀 있지 않아 채웠다. 출처의 진술은 d 가 2 이상일 때의 것이고 p_c 로 적혀 있다. 여기서는 p̃_c 로 적는다."
  - ref: duminil-copin-ising-potts-lectures
    loc: "2.2.1절의 Step 1, p.24–25"
    checked: original
    note: "같은 증명이 조금 더 자세히 있다. 세 사건이 서로 다른 변에 달려 있다는 것을 변의 두 끝이 𝒞 안에 있는지로 나누어 설명한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
$\Lambda_n$, $S_n$, $P_p$, $0 \overset{S}{\leftrightarrow} x$는 [[bernoulli-percolation|베르누이 스며들기]]의 것이고, $\theta_{d,n}$, $\theta_d$, $p_c(d)$는 [[percolation-probability-and-critical-point|스며들 확률과 임계점]]의 것이다. $\varphi_p(S)$와 $\tilde{p}_c(d)$는 [[finite-set-criterion-for-percolation|유한집합 판정]]의 것이다. $d$는 자연수이고 $0 \le p \le 1$이다.

1. (되풀이) $L$과 $k$가 자연수이고 $0 \in S \subseteq \Lambda_{L-1}$이면
   $$
   \theta_{d,kL}(p) \le \varphi_p(S)\,\theta_{d,(k-1)L}(p)
   $$
   이다. 따라서 $\theta_{d,kL}(p) \le \varphi_p(S)^{k-1}$이다.
2. (지수 감소) $p < \tilde{p}_c(d)$이면, 모든 자연수 $n$에서 $\theta_{d,n}(p) \le \exp(-cn)$인 양수 $c$가 있다.
3. (두 임계값) $\tilde{p}_c(d) \le p_c(d)$이다.
:::

:::english
The sets $\Lambda_n$, $S_n$, the probability $P_p$ and $0 \overset{S}{\leftrightarrow} x$ are those of the entry on Bernoulli percolation; $\theta_{d,n}$, $\theta_d$, $p_c(d)$ are those of the entry on the percolation probability and the critical point. The quantities $\varphi_p(S)$ and $\tilde{p}_c(d)$ are those of the entry on the finite-set criterion. Here $d$ is a natural number and $0 \le p \le 1$.

1. (Iteration) If $L$ and $k$ are natural numbers and $0 \in S \subseteq \Lambda_{L-1}$, then
   $$
   \theta_{d,kL}(p) \le \varphi_p(S)\,\theta_{d,(k-1)L}(p).
   $$
   Hence $\theta_{d,kL}(p) \le \varphi_p(S)^{k-1}$.
2. (Exponential decay) If $p < \tilde{p}_c(d)$, there is a positive number $c$ with $\theta_{d,n}(p) \le \exp(-cn)$ for every natural number $n$.
3. (The two critical values) $\tilde{p}_c(d) \le p_c(d)$.
:::

## 직관

원점에서 거리 $kL$까지 가는 열린 경로는 언젠가 $S$를 마지막으로 떠납니다. 떠나는 방법의 평균 개수가 $\varphi_p(S)$이고, 떠난 뒤에도 아직 거리 $(k - 1)L$쯤을 더 가야 합니다. 그래서 거리 $L$을 갈 때마다 확률에 $\varphi_p(S)$가 한 번씩 곱해집니다. 이 수가 $1$보다 작으면 등비수열처럼 줄어듭니다.

조심할 곳은 "떠난 뒤의 길"이 "떠나기 전의 길"과 독립인가 하는 점입니다. 같은 변을 두 번 쓰면 독립이 아닙니다. 그래서 $S$ 안에서 원점과 이어진 점 전체를 먼저 드러내고, 그 집합을 마지막으로 떠난 뒤에는 거기에 닿는 변을 하나도 쓰지 않는다는 것을 이용합니다.

임계점 아래에서 $\theta_{d,n}(p)$가 $0$으로 간다는 것은 정의에서 바로 나옵니다. 이 정리는 그 빠르기를 말합니다. 아주 천천히 $0$으로 가는 일은 $\tilde{p}_c$ 아래에서는 일어나지 않습니다.

## 증명

:::idea
$S$ 안에서 $0$과 이어진 점의 집합의 값마다 사건을 나누면, 드러낸 변, 떠나는 변, 나머지 변이 서로 겹치지 않는다.
:::

:::hint
$\mathcal{C} = \{z \in S : 0 \overset{S}{\leftrightarrow} z\}$로 두고, $S_{kL}$까지 가는 열린 경로가 $\mathcal{C}$에 마지막으로 머무는 점을 $x$, 그다음 점을 $y$라 합니다. $y \notin S$인 까닭을 생각해 봅니다.
:::

:::hint
$y \in \Lambda_L$이므로 $y$에서 $S_{kL}$까지는 거리가 $(k - 1)L$ 이상 남아 있습니다.
:::

:::proof
**(1)** 배열마다 $\mathcal{C} = \{z \in S : 0 \overset{S}{\leftrightarrow} z\}$라 하자. $0 \in \mathcal{C} \subseteq S \subseteq \Lambda_{L-1}$이다. $0$이 $\Lambda_{kL}$ 안에서 $S_{kL}$과 이어진다고 하고, $w$를 $0$에서 $S_{kL}$의 점으로 가는 $\Lambda_{kL}$ 안의 열린 걸음이라 하자. $k \ge 1$이므로 $w$의 끝점은 $\Lambda_{L-1}$에 들지 않고 따라서 $\mathcal{C}$에 들지 않는다. $w(i) \in \mathcal{C}$인 가장 큰 $i$를 잡고 $x = w(i)$, $y = w(i + 1)$이라 하자. 변 $\{x, y\}$는 열려 있고 $y \notin \mathcal{C}$이다. $y \in S$이면 $x$와 이 변으로 이어져 $y \in \mathcal{C}$가 되므로 $y \notin S$이다. $i + 1$부터의 $w$는 $\Lambda_{kL} - \mathcal{C}$ 안의 열린 걸음이므로 $y$는 $\Lambda_{kL} - \mathcal{C}$ 안에서 $S_{kL}$과 이어진다.

따라서 $\{0 \leftrightarrow S_{kL}\}$은 $0 \in C_0 \subseteq S$인 $C_0$과 $x \in C_0$, $(x, y) \in \partial^{\to} S$에 대한 다음 사건들의 합집합에 포함된다. $\mathcal{C} = C_0$이고, 변 $\{x, y\}$가 열려 있고, $y$가 $\Lambda_{kL} - C_0$ 안에서 $S_{kL}$과 이어진다. 세 조건은 서로 겹치지 않는 변의 집합으로 정해진다. $\mathcal{C} = C_0$인 것은 정확히 $C_0$의 모든 점이 $C_0$ 안에서 $0$과 이어지고 $C_0$의 점과 $S - C_0$의 점을 잇는 변이 모두 닫혀 있을 때이므로, $S$ 안의 변 가운데 $C_0$의 점을 끝으로 갖는 것으로 정해진다. $\{x, y\}$는 $y \notin S$이므로 $S$ 안의 변이 아니다. 셋째 조건은 $C_0$의 점을 끝으로 갖지 않는 변으로 정해진다. 그러므로 베르누이 스며들기의 (2)에 의해 이 사건의 확률은 세 확률의 곱이다.

셋째 확률을 어림하자. $x \in \Lambda_{L-1}$이고 $y$는 그 이웃이므로 $y \in \Lambda_L$이다. $z \in S_{kL}$이면 $\|z - y\|_\infty \ge kL - L$이므로 $z$는 $y + \Lambda_{(k-1)L-1}$에 들지 않는다. 베르누이 스며들기의 (5)의 (i), (ii)에 의해 셋째 확률은 $P_p(y \leftrightarrow y + S_{(k-1)L}) = \theta_{d,(k-1)L}(p)$ 이하이다. 모두 더하면
$$
\begin{aligned}
&\theta_{d,kL}(p) \\
&\quad \le \sum_{(x, y) \in \partial^{\to} S}\ \sum_{C_0 \ni x} P_p(\mathcal{C} = C_0) \\
&\qquad\qquad \cdot p\,\theta_{d,(k-1)L}(p) \\
&\quad = p \sum_{(x, y) \in \partial^{\to} S} P_p\bigl(0 \overset{S}{\leftrightarrow} x\bigr) \\
&\qquad\qquad \cdot \theta_{d,(k-1)L}(p) \\
&\quad = \varphi_p(S)\,\theta_{d,(k-1)L}(p)
\end{aligned}
$$
이다. 안쪽 합은 $0, x \in C_0 \subseteq S$인 $C_0$에 대한 것이고, $x \in \mathcal{C}$인 사건을 $\mathcal{C}$의 값으로 나눈 것이다. $\theta_{d,L}(p) \le 1$에서 시작해 $k$에 대하여 귀납하면 $\theta_{d,kL}(p) \le \varphi_p(S)^{k-1}$이다.

**(2)** 유한집합 판정의 (2)에 의해 $\varphi_p(S) < 1$인 $S$가 있다. $S$는 유한집합이므로 $S \subseteq \Lambda_{L-1}$인 자연수 $L$이 있다. $p < \tilde{p}_c(d) \le 1$이므로 $\theta_{d,1}(p) \le 1 - (1 - p)^{2d} < 1$이다. $0$에 붙은 변 $2d$개가 모두 닫혀 있으면 $0$이 $S_1$과 이어지지 않기 때문이다. $\varphi_p(S)$, $\theta_{d,1}(p)$, $\frac{1}{2}$ 가운데 가장 큰 것을 $a$라 하면 $0 < a < 1$이다. $c = -\dfrac{\ln a}{4L}$로 두면 $c > 0$이고 $a = \exp(-4Lc)$이다.

$1 \le n < 4L$이면 $\theta_{d,n}(p) \le \theta_{d,1}(p) \le a = \exp(-4Lc) \le \exp(-cn)$이다. $n \ge 4L$이라 하고 $kL \le n < (k + 1)L$인 자연수 $k$를 잡자. $4L(k - 1) > 4(n - 2L) \ge 2n$이므로
$$
\begin{aligned}
\theta_{d,n}(p) &\le \theta_{d,kL}(p) \le a^{k-1} \\
&= \exp\bigl(-4L(k - 1)c\bigr) \\
&\le \exp(-cn)
\end{aligned}
$$
이다.

**(3)** $p < \tilde{p}_c(d)$이면 (2)에 의해 $\theta_d(p) = \lim_{n \to \infty} \theta_{d,n}(p) = 0$이다. 그러므로 $p \le p_c(d)$이다. $\tilde{p}_c(d)$보다 작은 $[0, 1]$의 모든 $p$에서 그러므로 $\tilde{p}_c(d) \le p_c(d)$이다.
:::

## 예시와 반례

:::example[원점 하나로 얻는 감소]
$d = 2$, $p = \frac{1}{5}$이고 $S = \{0\}$, $L = 1$이라 합시다. $\varphi_p(S) = \frac{4}{5}$이므로 (1)에서 $\theta_{2,k}(p) \le \left(\frac{4}{5}\right)^{k-1}$입니다. $k = 21$이면 약 $0.0115$입니다. 경로를 세는 방법이 주는 $4 \cdot 3^{k-1} 5^{-k} = \frac{4}{5}\left(\frac{3}{5}\right)^{k-1}$이 이 $p$에서는 더 작습니다. 이 정리의 힘은 $\frac{1}{4}$이나 $\frac{1}{3}$보다 큰 $p$에서도 큰 $S$를 찾기만 하면 된다는 데 있습니다.
:::

:::example[1차원]
$d = 1$이면 $\theta_{1,n}(p) = 2p^n - p^{2n}$이므로 $p < 1$에서 지수의 빠르기로 줄어듭니다. $n = 1$에서도 $\exp(-cn)$ 이하가 되려면 $c$가 $-\ln(2p - p^2)$ 이하여야 하고, $p$가 $1$에 가까워지면 이 수는 $0$에 가까워집니다. 상수 $c$는 $p$에 따라 달라집니다.
:::

:::counterexample[지수보다 느린 감소도 0 으로 간다]
어떤 수열이 $0$으로 수렴한다는 것만으로 지수 감소를 말할 수는 없습니다. $\frac{1}{n + 1}$은 $0$으로 가지만 어떤 양수 $c$를 골라도 모든 $n$에서 $\exp(-cn)$ 이하일 수 없습니다. (2)의 가정을 "$\theta_d(p) = 0$"으로 바꾸면 이 증명은 통하지 않습니다.
:::

## 확인 질문

:::check[(1)에서 k = 1 이면 무엇을 말하나요?]
$\theta_{d,L}(p) \le \varphi_p(S)\,\theta_{d,0}(p) = \varphi_p(S)$입니다. $\Lambda_{L-1}$ 안의 어떤 $S$를 잡아도, 거리 $L$까지 갈 확률은 $S$를 떠나는 방법의 평균 개수 이하입니다.
:::

:::check[경로가 𝒞 를 처음 떠나는 변을 쓰면 왜 안 될까요?]
처음 떠난 뒤에 $\mathcal{C}$로 다시 돌아올 수 있습니다. 그러면 뒤의 경로가 $\mathcal{C}$에 붙은 변을 쓰므로, 세 조건이 서로 다른 변으로 정해진다는 말이 깨집니다.
:::
