---
title: 약한 학습에서 PAC 학습으로
title_en: Weak Learning Implies PAC Learning
aliases: [약한 학습과 강한 학습, 부스팅 정리, 약한 학습 규칙, weak learnability implies strong learnability, boosting theorem, weak learner]
kind: theorem
field: computer-science
msc: ["68Q32", "68T05"]
level: undergrad
summary: 정해진 길이의 표본을 받아 위험이 1/2 보다 γ 이상 작은 가설을 양의 확률로 내놓기만 하는 규칙이 있으면, 그 규칙을 여러 번 불러 다수결을 하는 학습 규칙이 가설류를 PAC 학습한다. 따라서 그런 가설류의 VC 차원은 유한하다. 표본의 점 몇 개로 다수결이 정해진다는 것에 표본 압축 한계를 쓴다.
requires: [supervised-learning-problem, empirical-risk-minimization, learning-rule-and-pac-learnability, sample-compression-bound, vc-dimension, natural-logarithm, weak-learnability-and-margins, limits-of-exponential-logarithm-and-powers, no-free-lunch-theorem]
proof: full
sources:
  - ref: hazan-online-convex-optimization
    loc: "11.1, Definition 11.1, pp. 182–183; 11.2.1–11.2.2, Algorithm 34와 Theorem 11.2, pp. 183–185; 11.2.4, pp. 186–187; 9.3, Theorem 9.9, p. 159; 11.4 Exercises, 4, p. 189"
    checked: original
    note: "Theorem 11.2 는 약한 학습기를 여러 무게에서 불러 표본을 모두 맞추는 다수결을 온라인 볼록 최적화로 얻는다. 이 항목의 (1)은 같은 결론을 게임의 최소최대 정리로 얻는다. 11.2.4 는 다수결이 점 Tk 개의 열로 정해진다는 것에 Theorem 9.9 의 압축 논증을 이어 일반화 오차를 누르는 길을 개요로 적고 자세한 유도는 연습문제로 남긴다. (2)는 이 길을 따라 모두 증명한 것이다. Definition 11.1 의 약한 학습은 확률 1 − δ 이상의 성공을 요구하고, 여기서는 정해진 길이에서 성공할 확률이 양수라는 것만 가정한다. 그 정의는 내놓는 가설이 가설류에 들 것도 요구한다. 예시 '필요한 표본의 길이'는 필요한 자료점의 수를 묻는 연습문제 4 와 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
자료분포, 위험 $\operatorname{risk}_\mu$, 실현가능, $P_{\mu^n}$은 [[supervised-learning-problem|학습 문제와 위험]]의 것이고, $\operatorname{risk}_s$는 [[empirical-risk-minimization|경험위험과 경험위험 최소화]], 한 값 규칙과 PAC 학습은 [[learning-rule-and-pac-learnability|학습 규칙과 PAC 학습가능성]], 번호의 열 $J$에 대한 $z_J$는 [[sample-compression-bound|표본 압축 한계]], VC 차원은 [[vc-dimension|VC 차원]], $\ln$은 [[natural-logarithm|자연로그]]의 것이다.

$X$가 공집합이 아닌 집합, $Z = X \times \{0, 1\}$이고 $\mathcal{H} \subseteq \{0, 1\}^X$는 공집합이 아닌 가설류라 하자. 한 값 규칙 $\mathcal{W}$와 자연수 $m_0$, 실수 $\gamma > 0$이 있어, $\mathcal{H}$로 실현가능한 $Z$ 위의 모든 자료분포 $\mu$에서
$$
\begin{aligned}
&P_{\mu^{m_0}}\Bigl(\operatorname{risk}_\mu(\mathcal{W}(s)) \\
&\qquad \le \frac12 - \gamma\Bigr) > 0
\end{aligned}
$$
이라고 가정한다. $\mathcal{W}$가 내놓는 가설은 $\mathcal{H}$의 원소가 아니어도 된다.

1. (표본을 모두 맞추는 다수결) $n$과 $T$가 자연수이고 $T > \dfrac{\ln n}{2\gamma^2}$이며, $s = (z_1, \dots, z_n) \in Z^n$, $z_i = (x_i, y_i)$에 대하여 $\operatorname{risk}_s(h) = 0$인 $h \in \mathcal{H}$가 있다고 하자. 그러면 $J_1, \dots, J_T \in \{1, \dots, n\}^{m_0}$이 있어, 모든 $i \in \{1, \dots, n\}$에서 $\mathcal{W}(z_{J_t})(x_i) = y_i$인 $t$의 개수가 $\dfrac{T}{2}$보다 크다.
2. (PAC 학습) 자연수 $n$에 대하여 $\dfrac{\ln n}{2\gamma^2}$보다 큰 자연수 가운데 가장 작은 것을 $T(n)$이라 하고 $k(n) = m_0T(n)$으로 두자. $J_1, \dots, J_{T(n)} \in \{1, \dots, n\}^{m_0}$에 대하여, $\mathcal{W}(z_{J_t})(x) = 1$인 $t$의 개수가 $\dfrac{T(n)}{2}$보다 큰 $x$에서 $1$, 나머지 $x$에서 $0$을 값으로 하는 가설을 생각한다. 이런 가설 가운데 $s$의 모든 점을 맞추는 것 전체의 집합을, 그런 것이 없으면 $\mathcal{H}$를 $\mathcal{A}(s)$라 하자. 학습 규칙 $\mathcal{A}$는 $\mathcal{H}$를 실현가능한 경우에 PAC 학습한다. 더 자세히는, $\mu$가 $\mathcal{H}$로 실현가능하고 $n > k(n)$이며 $0 < \delta < 1$이면 확률 $1 - \delta$ 이상으로 모든 $h \in \mathcal{A}(s)$에서
   $$
   \operatorname{risk}_\mu(h) \le \frac{k(n)\ln n + \ln(1/\delta)}{n - k(n)}
   $$
   이다.
3. (VC 차원) $\operatorname{VCdim} \mathcal{H} < \infty$이다.
:::

:::english
Data distributions, the risk $\operatorname{risk}_\mu$, realizability and $P_{\mu^n}$ are as in the entry on the learning problem and risk, $\operatorname{risk}_s$ as in the entry on empirical risk minimization, single-valued rules and PAC learning as in the entry on PAC learnability, $z_J$ for a sequence of indices $J$ as in the entry on sample compression, and the VC dimension and $\ln$ as in their entries.

Let $X$ be a nonempty set, $Z = X \times \{0, 1\}$ and $\mathcal{H} \subseteq \{0, 1\}^X$ a nonempty hypothesis class. Assume that there are a single-valued rule $\mathcal{W}$, a natural number $m_0$ and a real number $\gamma > 0$ such that for every data distribution $\mu$ on $Z$ realizable by $\mathcal{H}$
$$
\begin{aligned}
&P_{\mu^{m_0}}\Bigl(\operatorname{risk}_\mu(\mathcal{W}(s)) \\
&\qquad \le \frac12 - \gamma\Bigr) > 0.
\end{aligned}
$$
The hypotheses returned by $\mathcal{W}$ need not belong to $\mathcal{H}$.

1. (A majority vote correct on the sample) Let $n$ and $T$ be natural numbers with $T > \dfrac{\ln n}{2\gamma^2}$, and let $s = (z_1, \dots, z_n) \in Z^n$, $z_i = (x_i, y_i)$, be such that $\operatorname{risk}_s(h) = 0$ for some $h \in \mathcal{H}$. Then there are $J_1, \dots, J_T \in \{1, \dots, n\}^{m_0}$ such that for every $i \in \{1, \dots, n\}$ the number of $t$ with $\mathcal{W}(z_{J_t})(x_i) = y_i$ is greater than $\dfrac{T}{2}$.
2. (PAC learning) For a natural number $n$ let $T(n)$ be the smallest natural number greater than $\dfrac{\ln n}{2\gamma^2}$ and put $k(n) = m_0T(n)$. For $J_1, \dots, J_{T(n)} \in \{1, \dots, n\}^{m_0}$ consider the hypothesis with value $1$ at those $x$ for which the number of $t$ with $\mathcal{W}(z_{J_t})(x) = 1$ is greater than $\dfrac{T(n)}{2}$, and $0$ at all other $x$. Let $\mathcal{A}(s)$ be the set of all such hypotheses that are correct on all points of $s$, and $\mathcal{H}$ if there is none. The learning rule $\mathcal{A}$ PAC-learns $\mathcal{H}$ in the realizable case. More precisely, if $\mu$ is realizable by $\mathcal{H}$, $n > k(n)$ and $0 < \delta < 1$, then with probability at least $1 - \delta$, for all $h \in \mathcal{A}(s)$,
   $$
   \operatorname{risk}_\mu(h) \le \frac{k(n)\ln n + \ln(1/\delta)}{n - k(n)}.
   $$
3. (VC dimension) $\operatorname{VCdim} \mathcal{H} < \infty$.
:::

## 직관

PAC 학습은 허락할 오차와 실패할 확률을 아무리 작게 주어도 해내야 합니다. 약한 학습은 훨씬 적은 것을 요구합니다. 길이가 정해진 표본을 받아 동전 던지기보다 $\gamma$만큼 나은 가설을 가끔 내놓으면 됩니다. 그런데 이 요구가 실현가능한 모든 자료분포에서 이루어진다면, 그것만으로도 실현가능한 경우의 PAC 학습이 됩니다.

"모든 자료분포"가 힘을 줍니다. $\mathcal{H}$의 어떤 가설이 모두 맞추는 표본 $s$의 점들에 아무 무게나 주면, 그것도 실현가능한 자료분포입니다. 그래서 $\mathcal{W}$는 어떤 무게에서도 반보다 나은 가설을 줍니다. 양의 확률로 나오는 입력은 모두 $s$의 점으로 이루어지므로, 그 가설은 $s$의 점 $m_0$개로 정해집니다. 이것은 [[weak-learnability-and-margins|약한 분류기와 마진]]의 조건이고, 그래서 그런 가설 몇 개의 다수결이 $s$를 모두 맞춥니다.

표본을 모두 맞추는 것만으로는 외운 것과 구별되지 않습니다. 여기서는 다수결이 $s$의 점 $m_0T$개만으로 정해지고 이 수는 $\ln n$쯤으로만 커집니다. 표본이 길어지면 거의 모든 점이 만드는 데 쓰이지 않은 점이 되어 공정한 시험을 해 줍니다.

## 증명

:::idea
표본의 점에 준 무게를 자료분포로 보아 가정을 쓰면, $\mathcal{W}$가 점 $m_0$개에서 내놓는 가설들의 유한한 모임이 약한 분류기의 조건을 만족한다. 그 모임에서 무게 없는 다수결을 얻고, 다수결을 $m_0T$개의 점으로 적은 압축으로 보아 표본 압축 한계를 쓴다.
:::

:::hint
$p \in \operatorname{Mix}_n$에 대하여 $s$에 나오는 점 $z$마다 $z_i = z$인 $p_i$를 모두 더한 것을 $z$의 확률로 두십시오.
:::

:::hint
확률이 양수인 사건에는 확률이 양수인 결과가 있습니다. 그 결과는 $z_J$의 꼴입니다.
:::

:::hint
$\ln n$의 제곱을 $n$으로 나눈 것은 $0$으로 수렴합니다.
:::

:::proof
**(1)의 증명.** $J \in \{1, \dots, n\}^{m_0}$에 대하여 $w_J = \mathcal{W}(z_J)$로 쓰고, 값 $1$, $0$을 $1$, $-1$로 바꾼 함수 $2w_J - 1$을 $b_J$라 하자. $\mathcal{B} = \{b_J : J \in \{1, \dots, n\}^{m_0}\}$은 공집합이 아닌 유한집합이다. 표본 $s$의 라벨도 $y'_i = 2y_i - 1$로 바꾸어 $s' = ((x_1, y'_1), \dots, (x_n, y'_n))$이라 하자. $b_J(x_i) = y'_i$인 것은 정확히 $w_J(x_i) = y_i$일 때이다.

$p \in \operatorname{Mix}_n$이라 하자. $T_s = \{z_1, \dots, z_n\}$은 유한집합이고, $z \in T_s$에서의 값이 $z_i = z$인 모든 $i$에 걸친 $p_i$의 합인 함수 $\mu$는 값이 $0$ 이상이고 합이 $1$이므로 $Z$ 위의 자료분포이다. $h$는 $T_s$의 모든 점을 맞추므로 $\operatorname{risk}_\mu(h) = 0$이고 $\mu$는 $\mathcal{H}$로 실현가능하다. 가정에 의해 $\operatorname{risk}_\mu(\mathcal{W}(u)) \le \frac12 - \gamma$인 $u \in T_s^{m_0}$이 있다. $u$의 항은 모두 $s$의 항이므로 $u = z_J$인 $J \in \{1, \dots, n\}^{m_0}$이 있다. 이때 $\mu$의 정의에 의해
$$
\begin{aligned}
\operatorname{werr}_{s'}(p, b_J) &= \sum_{i : w_J(x_i) \ne y_i} p_i \\
&= \operatorname{risk}_\mu(w_J) \le \frac12 - \gamma
\end{aligned}
$$
이다. $p$는 아무 것이나 잡은 것이므로 $\mathcal{B}$와 $s'$은 약한 분류기와 마진 항목의 (3)의 (a)를 만족한다. [[weak-learnability-and-margins|약한 분류기와 마진]]의 (4)에 의해 $J_1, \dots, J_T$가 있어 모든 $i$에서 $b_{J_t}(x_i) = y'_i$인 $t$의 개수가 $\frac{T}{2}$보다 크다.

**(2)의 증명.** 자료점 $k(n)$개의 열을 길이 $m_0$인 열 $T(n)$개로 차례로 자른 것을 $u_1, \dots, u_{T(n)}$이라 하고, $\mathcal{W}(u_t)(x) = 1$인 $t$의 개수가 $\frac{T(n)}{2}$보다 크면 $1$, 아니면 $0$을 $x$에서의 값으로 하는 가설을 그 열의 $\kappa_n$의 값으로 정한다. 길이 $k(n)$인 번호의 열은 $J_1, \dots, J_{T(n)}$을 이어 붙인 것과 같으므로, $\mathcal{A}$는 표본 압축 한계의 (3)이 $k(n)$과 $\kappa_n$으로 정하는 학습 규칙이다. 그 두 조건을 확인한다.

*조건 (i).* $T(n)$은 조건을 만족하는 가장 작은 자연수이고 $\ln n \ge 0$이므로 $T(n) \le \frac{\ln n}{2\gamma^2} + 1$이다. 따라서
$$
\begin{aligned}
0 \le \frac{k(n)\ln n}{n} \le {}& \frac{m_0}{2\gamma^2}\Bigl(\frac{\ln n}{\sqrt n}\Bigr)^2 \\
&+ m_0\frac{\ln n}{n}
\end{aligned}
$$
이다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 $\frac{\ln n}{\sqrt n}$과 $\frac{\ln n}{n}$은 $0$으로 수렴하므로 오른쪽은 $0$으로 수렴한다.

*조건 (ii).* $s \in Z^n$이고 $\operatorname{risk}_s(h) = 0$인 $h \in \mathcal{H}$가 있다고 하자. $T(n) > \frac{\ln n}{2\gamma^2}$이므로 (1)의 $J_1, \dots, J_{T(n)}$이 있다. 이것을 이어 붙인 번호의 열이 정하는 가설을 $g$라 하자. $y_i = 1$이면 $\mathcal{W}(z_{J_t})(x_i) = 1$인 $t$의 개수가 $\frac{T(n)}{2}$보다 크므로 $g(x_i) = 1$이다. $y_i = 0$이면 $\mathcal{W}(z_{J_t})(x_i) = 0$인 $t$의 개수가 $\frac{T(n)}{2}$보다 크므로 값이 $1$인 $t$의 개수는 $\frac{T(n)}{2}$보다 작고 $g(x_i) = 0$이다. 따라서 $\operatorname{risk}_s(g) = 0$이다.

그러므로 표본 압축 한계의 (3)에 의해 $\mathcal{A}$는 $\mathcal{H}$를 실현가능한 경우에 PAC 학습한다. $\mu$가 $\mathcal{H}$로 실현가능하면 학습 문제와 위험의 (4)의 (ii)에 의해 확률 $1$로 $\operatorname{risk}_s(h) = 0$인 $h \in \mathcal{H}$가 있고, 이런 $s$에서 $\mathcal{A}(s)$는 $s$를 모두 맞추는 가설 $\kappa_n(z_J)$들로 이루어진다. 표본 압축 한계의 (2)를 쓰면 마지막 부등식을 얻는다.

**(3)의 증명.** $\operatorname{VCdim} \mathcal{H} = \infty$라 하자. VC 차원 항목의 (1)의 (i)과 (ii)에 의해 모든 자연수 $m$에 대하여 $\mathcal{H}$가 부수는 원소 $2m$개의 집합 $C$가 있다. 곧 모든 함수 $C \to \{0, 1\}$이 $\mathcal{H}$의 어떤 가설의 $C$로의 제한이다. [[no-free-lunch-theorem|공짜 점심은 없다]]의 (2)에 의해 $\mathcal{H}$는 실현가능한 경우에 PAC 학습가능하지 않다. 이것은 (2)와 모순이다.
:::

## 예시와 반례

:::example[구간의 약한 학습 규칙]
$N$이 자연수, $X = \{1, \dots, N\}$이고 $\mathcal{H}$가 구간 $\{a, a + 1, \dots, b\}$에서만 $1$인 함수들과 값이 모두 $0$인 함수로 이루어졌다고 합시다. $m_0 = 2$로 두고 $\mathcal{W}((x, y), (x', y'))$을 다음과 같이 정합니다.

- $y = 0$이면 값이 모두 $0$인 함수입니다.
- $y = 1$, $y' = 0$이고 $x' > x$이면 $x'$보다 작은 점에서만 $1$인 함수입니다.
- 나머지 경우에는 $x$ 이상인 점에서만 $1$인 함수입니다.

실현가능한 자료분포에서 라벨이 $1$인 점들의 확률을 $B$, 그 왼쪽과 오른쪽에 있는 라벨이 $0$인 점들의 확률을 $A$, $C$라 합시다. $A + B + C = 1$이므로 셋 가운데 하나는 $\frac13$ 이하입니다. 세 경우의 함수는 점을 잘 고르면 위험이 차례로 $B$, $A$, $C$입니다. 필요한 점이 없는 것은 $A$, $B$, $C$ 가운데 일부가 $0$일 때뿐이고, 그때는 나머지 함수 가운데 위험이 $0$인 것이 있습니다. 따라서 $\gamma = \frac16$으로 가정이 성립합니다.
:::

:::counterexample[γ = 0 이면]
$X$가 무한집합이고 $\mathcal{H} = \{0, 1\}^X$라 합시다. $m_0 = 1$이고 $\mathcal{W}((x, y))$가 모든 점에서 값이 $y$인 함수이면, 두 라벨 가운데 확률이 $\frac12$ 이상인 것이 양의 확률로 뽑히므로 위험이 $\frac12$ 이하인 가설이 양의 확률로 나옵니다. 곧 $\gamma = 0$으로는 가정이 성립합니다. 그러나 이 $\mathcal{H}$는 공짜 점심은 없다의 (3)에 의해 실현가능한 경우에도 PAC 학습가능하지 않습니다.
:::

:::example[필요한 표본의 길이]
구간의 예에서 $T(n)$은 $18\ln n$보다 큰 가장 작은 자연수이고 $k(n) = 2T(n)$입니다. $n = 10^5$이면 $T(n) = 208$, $k(n) = 416$이고, $\delta = 0.01$일 때 (2)의 상계는 약 $0.048$입니다. 구간은 점 두 개로 직접 압축할 수 있으므로 이 길은 구간에는 매우 헤픈 방법입니다. 이 정리의 쓸모는 상수가 아니라 아무 약한 규칙에나 통한다는 데 있습니다.
:::

## 확인 질문

:::check[가정을 만족하는 γ 가 1/2 보다 클 수 있는가?]
없습니다. $\mathcal{H}$가 공집합이 아니므로 실현가능한 자료분포가 있고, 위험은 $0$ 이상이므로 $\frac12 - \gamma \ge 0$이어야 합니다.
:::

:::check[가정을 표본의 길이 m₀ 와 γ 가 자료분포마다 달라도 되는 것으로 바꾸면 증명의 어디가 막히는가?]
(1)에서 $p$마다 길이와 $\gamma$가 달라질 수 있습니다. 그러면 표본마다 쓰이는 $m_0$과 $\gamma$가 달라져, $k(n)$을 $n$만으로 정하고 $\frac{k(n)\ln n}{n}$이 $0$으로 수렴한다고 말할 수 없습니다.
:::
