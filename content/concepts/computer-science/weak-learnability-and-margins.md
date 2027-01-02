---
title: 약한 분류기와 마진
title_en: Weak Classifiers and Margins
aliases: [약한 학습과 마진의 쌍대성, 가중 오차, 약한 분류기의 투표, weak learnability and margins, weighted error, weak hypothesis, voting classifier]
kind: theorem
field: computer-science
msc: ["68Q32", "91A05", "68T05"]
level: undergrad
summary: 표본의 점에 어떤 무게를 주어도 가중 오차가 1/2 보다 γ 이상 작은 분류기가 모임 안에 있다는 것과, 분류기들의 볼록 결합 하나가 모든 점에서 마진 2γ 이상을 갖는다는 것은 같은 말이다. 행렬 게임의 최소최대 정리로 증명하고, 그런 모임에서는 분류기 몇 개의 단순한 다수결이 표본을 모두 맞춘다는 것을 보인다.
requires: [supervised-learning-problem, matrix-game, convex-hull-of-a-set, natural-logarithm, matrix, minimax-theorem-for-matrix-games, product-probability-space, independent-random-variables, expectation-from-distribution, hoeffding-inequality, first-moment-principle]
proof: full
sources:
  - ref: orabona-online-learning
    loc: "15.4 Application: Boosting as a Two-Person Game, (15.4)–(15.5), p. 258; Algorithm 15.5, p. 259; Boosting and Margins, p. 260"
    checked: original
    note: "유한한 모임에서 약한 학습의 가정 (15.4)로부터 모든 점을 반보다 많은 무게로 맞추는 확률벡터 (15.5)를 게임의 값으로 얻는다. 이 항목의 (3)에서 (a)로부터 (b)를 얻는 방향이 이것이고, p. 260 의 등식으로 오차를 마진으로 바꾸어 적었다. 출처의 게임에서는 행 쪽이 이득을 작게 하려 하고, 여기서는 사이트의 약속대로 행 쪽이 크게 하려 한다. Algorithm 15.5 는 온라인 학습으로 고른 분류기들의 무게 없는 다수결을 내놓으며, (4)와 같은 꼴의 결론을 얻는다."
  - ref: hazan-online-convex-optimization
    loc: "11.2.2 Algorithm and analysis, Theorem 11.2, p. 184; 증명, p. 185"
    checked: original
    note: "약한 학습기가 내놓은 가설들의 무게 없는 다수결이 확률 1 − δ 이상으로 표본을 모두 맞춘다는 정리이다. 출처는 온라인 볼록 최적화의 후회 한계로 증명하고, 이 항목의 (4)는 볼록 결합에서 무작위로 뽑는 방법으로 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
표본은 [[supervised-learning-problem|학습 문제와 위험]]의 것이고, 길이 $n$인 혼합 전략 전체의 집합 $\operatorname{Mix}_n$은 [[matrix-game|행렬 게임과 혼합 전략]], 볼록 껍질 $\operatorname{conv}$는 [[convex-hull-of-a-set|부분집합의 볼록 껍질]], 자연로그 $\ln$은 [[natural-logarithm|자연로그]]의 것이다.

$X$가 공집합이 아닌 집합, $n$이 자연수이고 $s = ((x_1, y_1), \dots, (x_n, y_n))$은 라벨의 집합이 $\{1, -1\}$인 길이 $n$인 표본이라 하자. $\mathcal{B}$는 $X$에서 $\{1, -1\}$로의 함수의 공집합이 아닌 집합이고, 무한집합이어도 된다. $\mathcal{B}$의 볼록 껍질은 $X$에서 $\mathbb{R}$로의 함수 전체의 벡터공간 $\mathbb{R}^X$에서 만든다.

**가중 오차.** $p = (p_1, \dots, p_n) \in \operatorname{Mix}_n$과 함수 $b : X \to \{1, -1\}$에 대하여, $b(x_i) \ne y_i$인 모든 $i$에 걸친 $p_i$의 합을
$$
\operatorname{werr}_s(p, b) = \sum_{i : b(x_i) \ne y_i} p_i
$$
로 쓰고 무게 $p$에서의 $b$의 **가중 오차**(weighted error)라 한다.

다음이 성립한다.

1. (오차와 마진의 평균) $p \in \operatorname{Mix}_n$이고 $b : X \to \{1, -1\}$이면
   $$
   \sum_{i=1}^{n} p_iy_ib(x_i) = 1 - 2\operatorname{werr}_s(p, b)
   $$
   이다.
2. (쌍대성) 아래의 최댓값과 최솟값은 모두 있고
   $$
   \begin{aligned}
   &\max_{f \in \operatorname{conv} \mathcal{B}} \min_{1 \le i \le n} y_if(x_i) \\
   &\quad = \min_{p \in \operatorname{Mix}_n} \max_{b \in \mathcal{B}} \bigl(1 - 2\operatorname{werr}_s(p, b)\bigr)
   \end{aligned}
   $$
   이다.
3. (약한 분류기와 마진) 실수 $\gamma$에 대하여 다음 둘은 서로 같은 말이다.
   - (a) 모든 $p \in \operatorname{Mix}_n$에 대하여 $\operatorname{werr}_s(p, b) \le \frac12 - \gamma$인 $b \in \mathcal{B}$가 있다.
   - (b) 모든 $i$에서 $y_if(x_i) \ge 2\gamma$인 $f \in \operatorname{conv} \mathcal{B}$가 있다.
4. (무게 없는 다수결) $\gamma > 0$이고 (3)의 (a)가 성립하며 $T$가 $T > \dfrac{\ln n}{2\gamma^2}$인 자연수라 하자. 그러면 $b_1, \dots, b_T \in \mathcal{B}$가 있어(같은 함수가 여러 번 나와도 된다) 모든 $i \in \{1, \dots, n\}$에서 $b_t(x_i) = y_i$인 $t$의 개수가 $\dfrac{T}{2}$보다 크다.
:::

:::english
Samples are as in the entry on the learning problem and risk, the set $\operatorname{Mix}_n$ of mixed strategies of length $n$ is as in the entry on matrix games, $\operatorname{conv}$ is the convex hull and $\ln$ the natural logarithm.

Let $X$ be a nonempty set, $n$ a natural number and $s = ((x_1, y_1), \dots, (x_n, y_n))$ a sample of length $n$ with labels in $\{1, -1\}$. Let $\mathcal{B}$ be a nonempty set of functions from $X$ to $\{1, -1\}$; it may be infinite. Its convex hull is taken in the vector space $\mathbb{R}^X$ of all functions from $X$ to $\mathbb{R}$.

**Weighted error.** For $p = (p_1, \dots, p_n) \in \operatorname{Mix}_n$ and $b : X \to \{1, -1\}$, the sum of $p_i$ over all $i$ with $b(x_i) \ne y_i$ is written
$$
\operatorname{werr}_s(p, b) = \sum_{i : b(x_i) \ne y_i} p_i
$$
and called the **weighted error** of $b$ under the weights $p$.

The following hold.

1. (Error and average margin) If $p \in \operatorname{Mix}_n$ and $b : X \to \{1, -1\}$, then
   $$
   \sum_{i=1}^{n} p_iy_ib(x_i) = 1 - 2\operatorname{werr}_s(p, b).
   $$
2. (Duality) The maxima and minima below all exist, and
   $$
   \begin{aligned}
   &\max_{f \in \operatorname{conv} \mathcal{B}} \min_{1 \le i \le n} y_if(x_i) \\
   &\quad = \min_{p \in \operatorname{Mix}_n} \max_{b \in \mathcal{B}} \bigl(1 - 2\operatorname{werr}_s(p, b)\bigr).
   \end{aligned}
   $$
3. (Weak classifiers and margins) For a real number $\gamma$ the following are equivalent.
   - (a) For every $p \in \operatorname{Mix}_n$ there is $b \in \mathcal{B}$ with $\operatorname{werr}_s(p, b) \le \frac12 - \gamma$.
   - (b) There is $f \in \operatorname{conv} \mathcal{B}$ with $y_if(x_i) \ge 2\gamma$ for all $i$.
4. (Unweighted majority) Let $\gamma > 0$, let (a) of (3) hold and let $T$ be a natural number with $T > \dfrac{\ln n}{2\gamma^2}$. Then there are $b_1, \dots, b_T \in \mathcal{B}$, repetitions allowed, such that for every $i \in \{1, \dots, n\}$ the number of $t$ with $b_t(x_i) = y_i$ is greater than $\dfrac{T}{2}$.
:::

## 직관

동전을 던져 라벨을 정하면 점에 어떤 무게를 주더라도 가중 오차의 평균은 $\frac12$입니다. 약한 분류기는 이보다 $\gamma$만큼만 나은 분류기입니다. $\gamma$가 작으면 하나만으로는 거의 쓸모가 없습니다. 그런데 무게를 어떻게 바꾸어도 그런 분류기를 모임에서 찾을 수 있다면, 그 모임의 분류기들을 섞어 표본을 모두 맞출 수 있습니다.

두 사람의 게임으로 보면 까닭이 드러납니다. 한 사람은 분류기를 섞고 다른 사람은 점에 무게를 줍니다. 분류기 쪽은 라벨과 맞는 정도를 키우려 하고, 무게 쪽은 분류기가 틀리는 점에 무게를 몰아 줄이려 합니다. (a)는 무게를 먼저 보고 분류기를 고르는 경우입니다. (b)는 분류기를 섞는 방법을 먼저 정하고 무게가 나중에 정해지는 경우입니다. 최소최대 정리는 순서를 바꾸어도 얻는 값이 같다고 말합니다.

값 $y_if(x_i)$는 $x_i$에서 맞춘 분류기의 무게에서 틀린 분류기의 무게를 뺀 것입니다. 이것이 모든 점에서 양수이면 무게를 단 투표가 모든 점을 맞춥니다. (4)는 무게도 필요 없다고 말합니다. 볼록 결합의 계수를 확률로 삼아 분류기를 충분히 많이 뽑으면, 모든 점에서 맞춘 쪽이 반을 넘을 확률이 양수입니다.

## 증명

:::idea
점 $n$개 위에서 모임의 함수들이 남기는 무늬는 유한 가지이다. 무늬를 행, 점을 열로 하는 행렬 게임에 최소최대 정리를 쓴다. (4)는 최적의 볼록 계수를 확률로 삼아 $T$번 뽑고, 한 점에서 실패할 확률을 회프딩 부등식으로 $\frac1n$보다 작게 누른다.
:::

:::hint
$y_ib(x_i)$는 맞으면 $1$, 틀리면 $-1$입니다. 이것의 가중 평균을 계산해 보십시오.
:::

:::hint
$\mathcal{B}$가 무한집합이어도 $(b(x_1), \dots, b(x_n))$은 $2^n$가지 이하입니다. 무늬마다 함수를 하나씩만 골라도 충분합니다.
:::

:::hint
(4)에서는 $f$의 계수를 확률로 삼아 함수를 $T$번 뽑으십시오. 정해 둔 점에서 맞춘 횟수에서 틀린 횟수를 뺀 것의 기댓값은 $2\gamma T$ 이상입니다.
:::

:::proof
**(1)의 증명.** $y_ib(x_i)$는 $b(x_i) = y_i$이면 $1$이고 $b(x_i) \ne y_i$이면 $-1$이다. 따라서 왼쪽은 $(1 - \operatorname{werr}_s(p, b)) - \operatorname{werr}_s(p, b)$이다.

**(2)의 증명.** $b \in \mathcal{B}$에 대한 열 $(b(x_1), \dots, b(x_n))$ 전체의 집합은 $\{1, -1\}^n$의 공집합이 아닌 부분집합이므로 유한집합이다. 그 원소의 개수를 $m$이라 하고, 이 열 하나마다 그것을 주는 함수를 하나씩 골라 $\beta_1, \dots, \beta_m \in \mathcal{B}$라 하자. 유한 번 고르는 것이다. $(j, i)$ 성분이 $a_{j,i} = y_i\beta_j(x_i)$인 $m \times n$ [[matrix|행렬]]을 $A$라 하자.

$q \in \operatorname{Mix}_m$에 대하여 $f_q = \sum_{j=1}^{m} q_j\beta_j$로 쓰면 볼록 껍질 항목의 (3)의 (i)과 (2)의 (v)에 의해 $f_q \in \operatorname{conv} \mathcal{B}$이다. 거꾸로 $f \in \operatorname{conv} \mathcal{B}$이면 모든 $i$에서 $f(x_i) = f_q(x_i)$인 $q \in \operatorname{Mix}_m$이 있다. $f = \sum_{b \in B} t(b)\,b$($B$는 $\mathcal{B}$의 유한 부분집합, $t$는 볼록 계수)일 때, $x_1, \dots, x_n$에서 $\beta_j$와 값이 같은 $b \in B$ 전체에 걸친 $t(b)$의 합을 $q_j$로 두면 된다.

$q \in \operatorname{Mix}_m$이 행 쪽, $p \in \operatorname{Mix}_n$이 열 쪽의 혼합 전략이다. 행렬 게임 항목의 (2)와 이 항목의 (1)에 의해 $(A^Tq)_i = y_if_q(x_i)$이고 $(Ap)_j = 1 - 2\operatorname{werr}_s(p, \beta_j)$이다. 그 항목의 (3)에 의해
$$
\begin{aligned}
&\min_{p \in \operatorname{Mix}_n} \langle q, Ap \rangle = \min_{1 \le i \le n} y_if_q(x_i), \\
&\max_{q \in \operatorname{Mix}_m} \langle q, Ap \rangle \\
&\quad = \max_{1 \le j \le m} \bigl(1 - 2\operatorname{werr}_s(p, \beta_j)\bigr)
\end{aligned}
$$
이다. 가중 오차는 $x_1, \dots, x_n$에서의 값만으로 정해지므로, 둘째 식의 오른쪽은 $b \in \mathcal{B}$ 전체에 걸친 $1 - 2\operatorname{werr}_s(p, b)$의 최댓값이다. 위에서 보았듯이 첫째 식의 오른쪽을 $q$에 걸쳐 가장 크게 한 것은 $f \in \operatorname{conv} \mathcal{B}$에 걸쳐 가장 크게 한 것과 같다. [[minimax-theorem-for-matrix-games|행렬 게임의 최소최대 정리]]의 (2)에 의해
$$
\begin{aligned}
&\max_{q \in \operatorname{Mix}_m} \min_{p \in \operatorname{Mix}_n} \langle q, Ap \rangle \\
&\quad = \min_{p \in \operatorname{Mix}_n} \max_{q \in \operatorname{Mix}_m} \langle q, Ap \rangle
\end{aligned}
$$
이고 여기의 최댓값과 최솟값은 모두 있다. 이것이 (2)이다.

**(3)의 증명.** (2)의 두 쪽이 나타내는 수를 $v$라 하자. (a)는 모든 $p$에서 $\max_{b \in \mathcal{B}}(1 - 2\operatorname{werr}_s(p, b)) \ge 2\gamma$라는 말이고, 최솟값이 있으므로 $v \ge 2\gamma$와 같다. (b)는 $\min_i y_if(x_i) \ge 2\gamma$인 $f \in \operatorname{conv} \mathcal{B}$가 있다는 말이고, 최댓값이 있으므로 역시 $v \ge 2\gamma$와 같다.

**(4)의 증명.** (3)과 (2)의 증명에 의해 모든 $i$에서 $y_if_q(x_i) \ge 2\gamma$인 $q \in \operatorname{Mix}_m$이 있다. $j$에서의 값이 $q_j$인 함수로 $\{1, \dots, m\}$은 이산 확률공간이 된다. 이것 $T$개의 [[product-probability-space|곱 확률공간]]을 $(\Omega, m^{\times})$, 그 확률을 $P$라 하자. $\Omega$의 원소는 길이 $T$인 열 $\omega$이다.

$i \in \{1, \dots, n\}$을 정하고 $X_t(\omega) = -y_i\beta_{\omega(t)}(x_i)$로 두자. [[independent-random-variables|독립인 확률변수]]의 (6)의 (i)과 (4)의 (ii)에 의해 $X_1, \dots, X_T$는 서로 독립이다. 그 값은 $1$이거나 $-1$이고, [[expectation-from-distribution|분포로 구하는 기댓값]]의 (4)에 의해
$$
\begin{aligned}
\mathbb{E}(X_t) &= -\sum_{j=1}^{m} q_jy_i\beta_j(x_i) \\
&= -y_if_q(x_i) \le -2\gamma
\end{aligned}
$$
이다. $S_i = X_1 + \dots + X_T$는 $x_i$에서 틀린 $t$의 개수에서 맞춘 $t$의 개수를 뺀 것이다. 맞춘 $t$의 개수가 $\frac{T}{2}$보다 크다는 것은 $S_i < 0$이라는 것과 같다. $\mathbb{E}(S_i) \le -2\gamma T$이므로 $S_i \ge 0$이면 $S_i - \mathbb{E}(S_i) \ge 2\gamma T$이다. [[hoeffding-inequality|회프딩 부등식]]의 (3)에서 구간을 모두 $[-1, 1]$로, 따라서 $v = 4T$로 두고 $\lambda = 2\gamma T$로 쓰면
$$
\begin{aligned}
P(S_i \ge 0) &\le \exp\Bigl(-\frac{2(2\gamma T)^2}{4T}\Bigr) \\
&= \exp(-2\gamma^2T) < \frac1n
\end{aligned}
$$
이다. 마지막 부등식은 $2\gamma^2T > \ln n$에서 나온다. 따라서 $P(S_1 \ge 0) + \dots + P(S_n \ge 0) < 1$이고, [[first-moment-principle|기댓값으로 존재를 보이는 원리]]의 (3)에 의해 모든 $i$에서 $S_i < 0$인 $\omega \in \Omega$가 있다. $b_t = \beta_{\omega(t)}$로 두면 된다.
:::

## 예시와 반례

:::example[하나씩 틀리는 분류기 셋]
$n = 3$이고 $x_1, x_2, x_3$은 서로 다르며 라벨은 모두 $1$이라 합시다. $\mathcal{B} = \{b_1, b_2, b_3\}$이고 $b_j$는 $x_j$에서만 $-1$입니다. 그러면 $\operatorname{werr}_s(p, b_j) = p_j$입니다. $p_1, p_2, p_3$ 가운데 가장 작은 것은 $\frac13$ 이하이므로 (a)가 $\gamma = \frac16$에서 성립합니다. 세 함수의 평균은 세 점에서 모두 $\frac13 = 2\gamma$입니다. 고른 무게 $p = (\frac13, \frac13, \frac13)$에서 세 가중 오차가 모두 $\frac13$이므로 $\gamma$를 더 키울 수는 없습니다.
:::

:::example[(4)의 개수는 넉넉하다]
위의 예에서 (4)의 조건은 $T > 18 \ln 3 \approx 19.8$입니다. 그러나 $b_1, b_2, b_3$을 한 번씩만 쓴 다수결도 점마다 셋 가운데 둘이 맞습니다.
:::

:::counterexample[고른 무게에서만 좋은 분류기]
같은 세 점에서 $\mathcal{B} = \{b_3\}$이라 합시다. 고른 무게에서 $b_3$의 가중 오차는 $\frac13$입니다. 그러나 $\mathcal{B}$의 볼록 결합은 $b_3$뿐이고 $x_3$에서 틀립니다. 무게 $p = (0, 0, 1)$에서는 가중 오차가 $1$입니다. (a)에서 "모든 $p$"를 고른 무게 하나로 바꿀 수 없습니다.
:::

:::counterexample[동전보다 나쁘지 않은 것만으로는 모자란다]
$n = 2$이고 라벨이 모두 $1$이며, $b_1$은 $x_1$에서만, $b_2$는 $x_2$에서만 $-1$이라 합시다. 무게 $p$에서 둘 가운데 하나는 가중 오차가 $\frac12$ 이하입니다. 곧 (a)가 $\gamma = 0$에서 성립합니다. 볼록 결합 $f = q_1b_1 + q_2b_2$의 값은 $x_1$에서 $q_2 - q_1$, $x_2$에서 $q_1 - q_2$이므로 둘을 함께 양수로 만들 수 없습니다.
:::

## 확인 질문

:::check[(a)가 성립할 때 γ 는 얼마까지 커질 수 있는가? 가장 클 때 𝓑 는 어떤 모임인가?]
가중 오차는 $0$ 이상이므로 $\gamma \le \frac12$입니다. $\gamma = \frac12$이면 (b)에서 모든 $y_if(x_i) \ge 1$입니다. $|f(x_i)| \le 1$이므로 등호가 성립하고, $f$에 양의 계수로 들어간 함수는 표본의 모든 점을 맞춥니다. 거꾸로 표본을 모두 맞추는 함수가 $\mathcal{B}$에 있으면 (a)가 $\gamma = \frac12$에서 성립합니다.
:::

:::check[표본에 같은 입력이 서로 다른 라벨로 두 번 나오면 (a)가 성립하는 양수 γ 가 있는가?]
없습니다. $x_i = x_j$이고 $y_i = -y_j$이면 어떤 $f$에서도 $y_if(x_i)$와 $y_jf(x_j)$의 합이 $0$이므로 둘을 함께 양수로 만들 수 없습니다. 따라서 (b)가 성립하는 양수 $\gamma$가 없고, (3)에 의해 (a)도 그렇습니다.
:::
