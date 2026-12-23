---
title: 고리를 지운 걷기의 분포
title_en: Distribution of the Loop-Erased Random Walk
aliases: [고리를 지운 무작위 걷기, 고리 지운 걷기의 확률, loop-erased random walk, law of the loop erasure]
kind: theorem
field: probability
msc: ["60J10", "60G50", "05C81", "15A15"]
level: undergrad
summary: 유한집합을 처음 벗어날 때까지 걸은 경로에서 고리를 지운 결과가 정해진 단순 경로일 확률을, 점마다의 방문 횟수의 기댓값과 전이확률의 곱으로 나타내고, 그 확률을 모두 더하면 1 임을 증명한다. 방문 횟수의 기댓값이 두 행렬식의 비라는 것에서, 이 확률은 행렬식의 비 하나와 전이확률의 곱으로 줄어든다.
requires: [weighted-network, path-space-of-a-network, hitting-probability-in-a-network, voltage-and-expected-visits, loop-erasure, set-operations, function, injective-surjective-bijective, well-ordering-principle, mathematical-induction, finite-set, subset-of-finite-set, finite-product-of-reals, sum-over-a-finite-set, series-indexed-from-zero, monotone-convergence-theorem, limits-preserve-inequalities, extended-nonnegative-reals, sum-of-nonnegative-terms-over-a-set, discrete-probability-space, matrix, invertible-matrix, minor-matrix, determinant, cofactor-expansion, determinant-and-invertibility, adjugate-formula]
proof: full
sources:
  - ref: kozdron-richards-stroock-wilson-algorithm
    loc: "5. Wilson's Algorithm and Kirchhoff's Formula, 식 (14) (p.10–11); 2절 Theorem 2.1, 식 (1), (2) (p.2); 3절 식 (9) (p.5); 4절의 Remark 와 Example (p.9); 6절 식 (17) (p.13)"
    checked: original
    note: "출처 p.10 의 Question 은 Δ 에 처음 닿을 때까지의 조각에서 고리를 지운 결과가 (y₁, …, y_K) 일 확률 P^Δ(y₁, …, y_K) 를 묻고, 라플라스 행렬에서 Δ 와 앞의 점들의 행과 열을 지운 행렬의 역행렬의 대각성분의 곱이라고 답한다. 출처의 그래프는 고리가 없고 변의 무게가 모두 같다. (2)의 (ii)는 회로망으로 옮긴 같은 식이다. 그때 출처의 대각성분은 G_{D_k}(y_k, y_k) 를 y_k 의 차수로 나눈 것이다. 출처는 y_k 를 방문하는 횟수 m_k 를 정한 사건으로 나누어 식 (7)로 확률을 구하고 m 에 대해 더한다(p.11). 출처는 (14)에 대해 'was proved by Lawler' 라고 적는다. 이 항목의 증명은 유한한 경로를 고리 지우기의 (5)로 두 조각으로 나누고 무게를 곱하는 귀납이다. 방문 횟수의 기댓값이 역행렬의 대각성분이라는 것은 식 (9)(p.5)이고, 역행렬의 대각성분이 행렬식의 비라는 것은 식 (1)(p.2)이다. (5)의 줄어드는 곱은 Theorem 2.1 의 식 (2)와 같은 셈이다. (4)의 (i)의 앞부분에서 나오는, 점을 하나 빼면 행렬식이 작아지지 않는다는 것은 p.9 의 Remark 에 있다. 예시 '고리가 있는 세 점'의 행렬식 3/8 은 p.9 의 Example 이 상태가 셋인 연쇄에서 한 상태를 지운 행렬식을 적은 식 p₁₃(1 − p₂₂) + p₁₂p₂₃ 의 값이기도 하다. 예시 '서로 이웃인 네 점에서 한 점에 닿을 때까지'의 회로망은 6절의 완전그래프에서 N = 3 인 경우이고, 확인 질문에 나오는 방문 횟수의 기댓값 3/2 는 식 (17)의 값이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, 연결 회로망, 단순 경로는 [[weighted-network|회로망과 전도도]], 경로 공간 $\operatorname{Pa}_n(x)$, $m^x_n$, $\mathrm{P}^x_n$, $p(x, y)$, $\operatorname{sh}_a$, $\operatorname{pre}_x$는 [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]], $\operatorname{LE}(\omega)$는 [[loop-erasure|고리 지우기]], $G_D(x, y)$는 [[voltage-and-expected-visits|방문 횟수와 전압, 건넌 횟수와 전류]]의 것이다. $0$부터 번호가 붙은 실수열의 극한은 [[hitting-probability-in-a-network|처음 벗어나는 점의 확률과 디리클레 문제]]의 것이고, 무한집합일 수 있는 집합 위의 $0$ 이상인 항의 합은 [[sum-of-nonnegative-terms-over-a-set]]의 것이다. 열의 곱과 빈 곱 $1$은 [[finite-product-of-reals|실수의 유한 곱]], 행렬식은 [[determinant|행렬식]]의 것이다.

$(V, c)$가 연결 회로망이고 $D$가 $V$의 유한 부분집합이며 $D \ne V$라 하자. $D = \emptyset$이어도 되고 $V$가 무한집합이어도 된다. $x \in V$라 하자. ($V$가 유한집합이고 $K$가 $V$의 공집합이 아닌 부분집합이면 $D = V - K$로 둘 수 있고, 이때 "$D$를 처음 벗어난다"는 "$K$에 처음 닿는다"는 말이다.)

**처음 벗어날 때까지의 경로.** $\alpha$가 $n$걸음 경로이면 그 걸음의 수 $n$은 정의역 $\{0, \dots, n\}$에서 정해진다. $m(\alpha) = m^{\alpha(0)}_n(\alpha)$로 쓴다. 곧 $\alpha$를 따른 전이확률의 곱이다. $x$에서 시작하는 $n$걸음 경로 $\alpha$($n \ge 0$) 가운데 $\alpha(n) \notin D$이고 $0 \le t < n$인 모든 $t$에서 $\alpha(t) \in D$인 것 전체의 집합을 $\mathcal{W}_D(x)$로 쓴다. 그 가운데 단순 경로인 것 전체의 집합을 $\mathcal{S}_D(x)$로 쓴다. $x \notin D$이면 두 집합의 원소는 $x$에 머무는 $0$걸음 경로 하나뿐이다.

**고리를 지운 경로의 확률.** $\gamma \in \mathcal{S}_D(x)$이고 $N$이 $0$ 이상인 정수일 때
$$
\begin{aligned}
&\lambda_{D,N}(\gamma) = \mathrm{P}^x_N(\{\omega \in \operatorname{Pa}_N(x) : \\
&\quad \omega|_{\{0, \dots, n\}} \in \mathcal{W}_D(x), \\
&\quad \operatorname{LE}(\omega|_{\{0, \dots, n\}}) = \gamma\text{인} \\
&\quad 0 \le n \le N\text{이 있다}\})
\end{aligned}
$$
로 쓴다. 곧 $x$에서 출발한 걷기가 $N$걸음 안에 $D$를 벗어나고, 처음 벗어날 때까지의 경로에서 고리를 지운 것이 $\gamma$일 확률이다. 아래 (1)에 의해 $N$이 커질 때 이 확률의 극한
$$
\lambda_D(\gamma) = \lim_{N \to \infty} \lambda_{D,N}(\gamma)
$$
가 있다. $\lambda_D(\gamma)$를 $x$에서 출발해 **$D$를 처음 벗어날 때까지의 걷기에서 고리를 지운 경로가 $\gamma$일 확률**이라 한다. 확률공간은 유한한 시각 $N$의 것뿐이고, 이 말은 그 극한의 이름이다.

**행렬식.** $D \ne \emptyset$이고 $t = |D|$이며 $\tau : \{1, \dots, t\} \to D$가 전단사일 때, $(k, l)$ 성분이 $p(\tau(k), \tau(l))$인 $t \times t$ 행렬을 $Q_\tau$라 하자. 아래 (4)에 의해 $\det(I_t - Q_\tau)$는 $\tau$에 따라 달라지지 않는다. 이 수를 $\mathsf{d}(D)$로 쓴다. 공집합에는 이런 행렬이 없으므로 $\mathsf{d}(\emptyset) = 1$로 따로 정한다.

다음이 성립한다.

1. (경로의 무게의 합) $A \subseteq \mathcal{W}_D(x)$이고, $\omega|_{\{0, \dots, n\}} \in A$인 $0 \le n \le N$이 있는 $\omega \in \operatorname{Pa}_N(x)$ 전체의 집합을 $A_{[N]}$이라 하자. $\mathrm{P}^x_N(A_{[N]})$은 $A$의 원소 가운데 걸음의 수가 $N$ 이하인 것 $\alpha$에 대한 $m(\alpha)$의 유한 합이고, $N$에 대하여 줄지 않으며
   $$
   \lim_{N \to \infty} \mathrm{P}^x_N(A_{[N]}) = \sum_{\alpha \in A} m(\alpha) \le 1
   $$
   이다. $A = \mathcal{W}_D(x)$이면 이 수는 $1$이다. 특히 $\gamma \in \mathcal{S}_D(x)$이면
   $$
   \lambda_D(\gamma) = \sum_{\substack{\alpha \in \mathcal{W}_D(x) \\ \operatorname{LE}(\alpha) = \gamma}} m(\alpha)
   $$
   이다.
2. (곱의 공식) $\gamma \in \mathcal{S}_D(x)$가 $k$에서의 값이 $y_k$인 $m$걸음 경로라 하자. $0 \le k \le m$인 $k$에서 $D_k = D - \{y_j : 0 \le j < k\}$로 둔다. $D_0 = D$이고, $k < m$이면 $y_k \in D_k$이다.
   - (i) (한 점씩) $m \ge 1$이면 $\operatorname{sh}_1 \gamma \in \mathcal{S}_{D_1}(y_1)$이고
     $$
     \begin{aligned}
     &\lambda_D(\gamma) = G_D(y_0, y_0) \\
     &\qquad \cdot p(y_0, y_1)\, \lambda_{D_1}(\operatorname{sh}_1 \gamma)
     \end{aligned}
     $$
     이다.
   - (ii) $\lambda_D(\gamma)$는 $k$번째 항이
     $$
     G_{D_{k-1}}(y_{k-1}, y_{k-1})\, p(y_{k-1}, y_k)
     $$
     인 길이 $m$인 열의 곱이다. $m = 0$이면 $\lambda_D(\gamma) = 1$이다.
3. (모두 더하면 $1$) $\mathcal{S}_D(x)$는 공집합이 아닌 유한집합이고 $\sum_{\gamma \in \mathcal{S}_D(x)} \lambda_D(\gamma) = 1$이다.
4. (방문 횟수의 기댓값과 행렬식) $D \ne \emptyset$이라 하자.
   - (i) $\det(I_t - Q_\tau)$는 $\tau$에 따라 달라지지 않고 $0 < \mathsf{d}(D) \le 1$이다.
   - (ii) $y \in D$이면
     $$
     G_D(y, y) = \frac{\mathsf{d}(D - \{y\})}{\mathsf{d}(D)}
     $$
     이다. $D = \{y\}$이면 이것은 $G_{\{y\}}(y, y) = \dfrac{1}{1 - p(y, y)}$이다.
5. (행렬식의 비) (2)의 $\gamma$와 $D_k$에서
   $$
   \begin{aligned}
   &\lambda_D(\gamma) = \frac{\mathsf{d}(D_m)}{\mathsf{d}(D)} \\
   &\quad \cdot p(y_0, y_1) \cdots p(y_{m-1}, y_m)
   \end{aligned}
   $$
   이다. $D_m = D - \{y_0, \dots, y_{m-1}\}$은 $D$의 점 가운데 $\gamma$가 지나지 않는 것 전체이고, 공집합일 수 있다. 뒤의 곱은 $m(\gamma)$이다.
:::

:::english
Networks, connected networks and simple paths are as in the entry on networks and conductances; the path spaces $\operatorname{Pa}_n(x)$, $m^x_n$, $\mathrm{P}^x_n$, $p(x, y)$, $\operatorname{sh}_a$ and $\operatorname{pre}_x$ are as in the entry on random walks on a network and their path spaces; $\operatorname{LE}(\omega)$ is as in the entry on loop erasure; and $G_D(x, y)$ is as in the entry on visits, voltages, crossings and currents. The limit of a real sequence indexed from $0$ is as in the entry on exit points and the Dirichlet problem, and the sum of nonnegative terms over a possibly infinite set is as in the entry on such sums. The product of a finite sequence and the empty product $1$ are as in the entry on finite products of real numbers, and determinants are as in the entry on determinants.

Let $(V, c)$ be a connected network and let $D$ be a finite subset of $V$ with $D \ne V$. We allow $D = \emptyset$ and we allow $V$ to be infinite. Let $x \in V$. (If $V$ is finite and $K$ is a nonempty subset of $V$, we may take $D = V - K$; then "first leaving $D$" means "first reaching $K$".)

**Paths up to the first exit.** The number $n$ of steps of an $n$-step path $\alpha$ is determined by its domain $\{0, \dots, n\}$. We write $m(\alpha) = m^{\alpha(0)}_n(\alpha)$; this is the product of the transition probabilities along $\alpha$. Let $\mathcal{W}_D(x)$ be the set of all $n$-step paths $\alpha$ ($n \ge 0$) starting at $x$ such that $\alpha(n) \notin D$ and $\alpha(t) \in D$ for all $t$ with $0 \le t < n$. Let $\mathcal{S}_D(x)$ be the set of those that are simple paths. If $x \notin D$, the only element of either set is the $0$-step path staying at $x$.

**Probability of a loop-erased path.** For $\gamma \in \mathcal{S}_D(x)$ and a nonnegative integer $N$ we write
$$
\begin{aligned}
&\lambda_{D,N}(\gamma) = \mathrm{P}^x_N(\{\omega \in \operatorname{Pa}_N(x) : \\
&\quad \text{there is } 0 \le n \le N \text{ with} \\
&\quad \omega|_{\{0, \dots, n\}} \in \mathcal{W}_D(x) \text{ and} \\
&\quad \operatorname{LE}(\omega|_{\{0, \dots, n\}}) = \gamma\}).
\end{aligned}
$$
This is the probability that the walk started at $x$ leaves $D$ within $N$ steps and that the loop erasure of its path up to the first exit is $\gamma$. By (1) below the limit
$$
\lambda_D(\gamma) = \lim_{N \to \infty} \lambda_{D,N}(\gamma)
$$
exists. We call $\lambda_D(\gamma)$ the **probability that the loop erasure of the walk started at $x$ and run until it first leaves $D$ is $\gamma$**. The only probability spaces are those of finite times $N$, and this phrase is a name for the limit.

**Determinants.** Let $D \ne \emptyset$ and $t = |D|$, let $\tau : \{1, \dots, t\} \to D$ be a bijection, and let $Q_\tau$ be the $t \times t$ matrix whose $(k, l)$ entry is $p(\tau(k), \tau(l))$. By (4) below, $\det(I_t - Q_\tau)$ does not depend on $\tau$. We write $\mathsf{d}(D)$ for this number. There is no such matrix for the empty set, so we put $\mathsf{d}(\emptyset) = 1$ separately.

The following hold.

1. (Sums of weights of paths) Let $A \subseteq \mathcal{W}_D(x)$ and let $A_{[N]}$ be the set of all $\omega \in \operatorname{Pa}_N(x)$ for which there is $0 \le n \le N$ with $\omega|_{\{0, \dots, n\}} \in A$. Then $\mathrm{P}^x_N(A_{[N]})$ is the finite sum of $m(\alpha)$ over those elements $\alpha$ of $A$ that have at most $N$ steps, it is nondecreasing in $N$, and
   $$
   \lim_{N \to \infty} \mathrm{P}^x_N(A_{[N]}) = \sum_{\alpha \in A} m(\alpha) \le 1.
   $$
   For $A = \mathcal{W}_D(x)$ this number is $1$. In particular, if $\gamma \in \mathcal{S}_D(x)$, then
   $$
   \lambda_D(\gamma) = \sum_{\substack{\alpha \in \mathcal{W}_D(x) \\ \operatorname{LE}(\alpha) = \gamma}} m(\alpha).
   $$
2. (Product formula) Let $\gamma \in \mathcal{S}_D(x)$ be an $m$-step path whose value at $k$ is $y_k$. For $0 \le k \le m$ put $D_k = D - \{y_j : 0 \le j < k\}$. Then $D_0 = D$, and $y_k \in D_k$ if $k < m$.
   - (i) (One point at a time) If $m \ge 1$, then $\operatorname{sh}_1 \gamma \in \mathcal{S}_{D_1}(y_1)$ and
     $$
     \begin{aligned}
     &\lambda_D(\gamma) = G_D(y_0, y_0) \\
     &\qquad \cdot p(y_0, y_1)\, \lambda_{D_1}(\operatorname{sh}_1 \gamma).
     \end{aligned}
     $$
   - (ii) $\lambda_D(\gamma)$ is the product of the sequence of length $m$ whose $k$th term is
     $$
     G_{D_{k-1}}(y_{k-1}, y_{k-1})\, p(y_{k-1}, y_k).
     $$
     If $m = 0$, then $\lambda_D(\gamma) = 1$.
3. (The total is $1$) $\mathcal{S}_D(x)$ is a nonempty finite set and $\sum_{\gamma \in \mathcal{S}_D(x)} \lambda_D(\gamma) = 1$.
4. (Expected numbers of visits and determinants) Let $D \ne \emptyset$.
   - (i) $\det(I_t - Q_\tau)$ does not depend on $\tau$, and $0 < \mathsf{d}(D) \le 1$.
   - (ii) If $y \in D$, then
     $$
     G_D(y, y) = \frac{\mathsf{d}(D - \{y\})}{\mathsf{d}(D)}.
     $$
     If $D = \{y\}$, this says $G_{\{y\}}(y, y) = \dfrac{1}{1 - p(y, y)}$.
5. (Ratio of determinants) For $\gamma$ and $D_k$ as in (2),
   $$
   \begin{aligned}
   &\lambda_D(\gamma) = \frac{\mathsf{d}(D_m)}{\mathsf{d}(D)} \\
   &\quad \cdot p(y_0, y_1) \cdots p(y_{m-1}, y_m).
   \end{aligned}
   $$
   Here $D_m = D - \{y_0, \dots, y_{m-1}\}$ is the set of all points of $D$ that $\gamma$ does not pass through, and it may be empty. The last product is $m(\gamma)$.
:::

## 직관

$D$를 벗어날 때까지 헤매며 걸은 뒤 헛걸음을 지우면 단순 경로 하나가 남습니다. 어떤 단순 경로가 얼마나 자주 남는지를 계산하는 것이 이 정리입니다. 그 경로를 곧바로 걸을 확률은 전이확률의 곱 $m(\gamma)$이지만, 중간에 헛걸음을 하고도 같은 경로가 남을 수 있으므로 $\lambda_D(\gamma)$는 그보다 작지 않습니다.

헛걸음의 몫은 점마다 따로 나옵니다. 첫 점 $y_0$에서는 $D$ 안에서 몇 번이고 돌아올 수 있고, 돌아오는 경로의 무게를 모두 더한 것이 방문 횟수의 기댓값 $G_D(y_0, y_0)$입니다. $y_0$을 마지막으로 떠난 뒤에는 $y_0$을 다시 밟으면 안 되므로, 남은 걷기는 $D$에서 $y_0$을 뺀 집합 안의 걷기와 같습니다. 그래서 $D$가 한 점씩 줄어듭니다.

헛걸음의 몫을 모두 곱한 것은 점을 지나는 차례에 기대지 않습니다. 방문 횟수의 기댓값 하나하나는 어느 점을 먼저 뺐는지에 따라 달라질 수 있지만, 곱은 (5)에 의해 $\mathsf{d}(D_m) / \mathsf{d}(D)$입니다. 이 수는 $\gamma$가 $D$의 어느 점들을 지나는지만으로 정해집니다.

무한히 많은 경로의 무게를 더하는 것은 두 가지로 읽을 수 있습니다. 하나는 $N$걸음 안의 확률의 극한이고, 다른 하나는 $0$ 이상인 수의 합입니다. (1)은 둘이 같다는 것입니다. 확률의 뜻은 앞의 것이 주고, 계산은 뒤의 것이 편합니다.

## 증명

:::idea
(1)은 처음 벗어날 때까지의 부분이 무엇인지로 $\operatorname{Pa}_N(x)$를 나눈 것이다. (2)는 고리 지우기의 (5)로 경로를 "$y_0$으로 돌아오는 부분", "$y_1$로 가는 한 걸음", "$y_0$을 다시 지나지 않는 나머지"로 나누면 무게가 곱으로 갈라지는 것이다. (4)는 역행렬의 대각성분을 여인수로 쓴 것이고, (5)는 (2)의 곱에서 분자와 분모가 차례로 지워진 것이다.
:::

:::hint
$N$을 고정하고, $N$걸음 안에 $D$를 벗어나는 $\omega$를 처음 벗어날 때까지의 부분으로 나누어 봅시다. 한 조각의 확률은 얼마입니까?
:::

:::hint
$\operatorname{LE}(\alpha) = \gamma$인 $\alpha$를 $y_0$을 마지막으로 떠나는 걸음에서 자릅니다. 앞부분은 어떤 경로이고, 뒷부분은 어느 집합의 원소입니까?
:::

:::hint
$(I_t - Q_\tau)^{-1}$의 $(j, j)$ 성분을 여인수로 쓰면 분자는 $D$에서 $\tau(j)$를 뺀 집합의 행렬식입니다. $|D|$에 대한 귀납으로 $\tau$에 무관하다는 것도 함께 나옵니다.
:::

:::proof
경로 공간의 사실은 회로망 위의 걷기와 경로 공간의 번호로, 집합 위의 $0$ 이상인 항의 합은 그 항목의 번호로, 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 번호로 인용한다. $a$걸음 경로 $\alpha$와 $b$걸음 경로 $\beta$를 $\alpha(a) = \beta(0)$에서 이은 경로의 무게가 $m(\alpha)\, m(\beta)$라는 것은 경로 공간의 (4)의 (i)이다. 한 걸음 경로의 무게는 전이확률이고, $0$걸음 경로의 무게는 $1$이다.

**(1)의 증명.** $A$의 원소 가운데 걸음의 수가 $N$ 이하인 것 전체의 집합을 $A_N$이라 하자. $\operatorname{Pa}_0(x), \dots, \operatorname{Pa}_N(x)$는 유한집합이므로(경로 공간의 (1)의 (ii)) 그 합집합의 부분집합 $A_N$도 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)). $\omega \in A_{[N]}$이면 $\omega|_{\{0, \dots, n\}} \in A$인 $n$은 $\omega(n) \notin D$인 가장 작은 $n$이므로 하나뿐이다. 따라서 $\omega$를 $\omega|_{\{0, \dots, n\}}$으로 보내는 함수 $A_{[N]} \to A_N$이 있다. $n$걸음 경로 $\alpha \in A_N$으로 가는 $\omega$의 집합은 $\{\omega \in \operatorname{Pa}_N(x) : \omega|_{\{0, \dots, n\}} = \alpha\}$이고, 그 확률은 경로 공간의 (2)에 의해 $\mathrm{P}^x_n(\{\alpha\}) = m(\alpha)$이다. 조각으로 나누어 더하면(유한집합 위의 합의 (6))
$$
\mathrm{P}^x_N(A_{[N]}) = \sum_{\alpha \in A_N} m(\alpha)
$$
이다. $A_N \subseteq A_{N+1}$이고 무게는 $0$ 이상이므로 이 수는 $N$에 대하여 줄지 않고, 확률이므로 $1$ 이하이다. [[monotone-convergence-theorem|단조수렴정리]]의 (1)에 의해 극한 $L$이 있고, 모든 $N$에서 $\mathrm{P}^x_N(A_{[N]}) \le L \le 1$이다([[limits-preserve-inequalities|극한과 부등식]]의 (3)).

$s = \sum_{\alpha \in A} m(\alpha)$라 하자. 합의 (2)의 (ii)에 의해 모든 $N$에서 $\sum_{\alpha \in A_N} m(\alpha) \le s$이다. $F$가 $A$의 유한 부분집합이면 $F$의 원소의 걸음의 수가 모두 $N$ 이하인 $N$이 있어 $F \subseteq A_N$이고 $\sum_{\alpha \in F} m(\alpha) \le L$이다. 합의 (2)의 (iii)에 의해 $s \le L$이다. 따라서 $s$는 실수이고, 앞의 부등식의 극한에서 $L \le s$이므로 $s = L$이다.

$A = \mathcal{W}_D(x)$이면 $A_{[N]}$은 $\omega(n) \notin D$인 $0 \le n \le N$이 있는 $\omega$ 전체이다. 그 확률은 처음 벗어나는 점의 확률의 $h^D_{V-D,N}(x)$이고, 그 항목의 (3)에 의해 극한은 $1$이다. 끝 문장은 $A = \{\alpha \in \mathcal{W}_D(x) : \operatorname{LE}(\alpha) = \gamma\}$로 둔 것이다.

**(2)의 증명.** $\gamma$가 단사이고 $0 \le j < m$에서 $y_j \in D$이므로 $k < m$이면 $y_k \in D_k$이다. 각 $D_k$는 유한집합이고 $D_k \subseteq D \ne V$이다. $m \ge 1$이면 $x = y_0 \in D$이다.

(i) $\operatorname{sh}_1 \gamma$는 $y_1$에서 시작하는 단순 경로이고, 끝 점 $y_m$은 $D$ 밖에 있으므로 $D_1$ 밖에 있으며, 그 앞의 값 $y_1, \dots, y_{m-1}$은 $D$의 원소이고 $y_0$이 아니므로 $D_1$의 원소이다. 따라서 $\operatorname{sh}_1 \gamma \in \mathcal{S}_{D_1}(y_1)$이다.

다음 세 집합을 생각하자.
$$
\begin{aligned}
A &= \{\alpha \in \mathcal{W}_D(y_0) : \operatorname{LE}(\alpha) = \gamma\}, \\
A' &= \{\alpha' \in \mathcal{W}_{D_1}(y_1) : \\
&\qquad\quad \operatorname{LE}(\alpha') = \operatorname{sh}_1 \gamma\}
\end{aligned}
$$
이고, $B$는 $y_0$에서 $y_0$으로 가고 모든 값이 $D$에 드는 $a$걸음 경로($a \ge 0$) 전체의 집합이다. $\alpha \in A$에 $(\alpha|_{\{0, \dots, t_0\}}, \operatorname{sh}_{t_0 + 1} \alpha)$를 대응시키는 함수가 $A$에서 $B \times A'$으로의 전단사임을 보이자. 여기서 $t_0$은 $\alpha$가 $y_0$을 마지막으로 방문한 시각이다.

$\alpha \in A$가 $n$걸음 경로라 하자. 그 끝 점은 $\gamma$의 끝 점 $y_m \ne y_0$이다. 고리 지우기의 (5)의 (i)에 의해 $t_0 < n$이고, $\ell = \alpha|_{\{0, \dots, t_0\}}$은 $y_0$에서 $y_0$으로 가는 경로이며, $\alpha' = \operatorname{sh}_{t_0+1} \alpha$는 $y_0$을 지나지 않고 $\operatorname{pre}_{y_0} \operatorname{LE}(\alpha') = \gamma$이다. $n$보다 앞의 값은 모두 $D$의 원소이므로 $\ell \in B$이고, $\alpha'$의 끝 점보다 앞의 값은 $D$의 원소이면서 $y_0$이 아니므로 $D_1$의 원소이다. 끝 점 $y_m$은 $D_1$ 밖에 있다. $\operatorname{pre}_{y_0} \operatorname{LE}(\alpha') = \gamma$에서 $\operatorname{LE}(\alpha') = \operatorname{sh}_1 \gamma$이고 $\alpha'(0) = y_1$이다. 따라서 $\alpha' \in A'$이다.

거꾸로 $\ell \in B$가 $a$걸음 경로이고 $\alpha' \in A'$이라 하자. $\alpha'$의 끝 점은 $\operatorname{sh}_1 \gamma$의 끝 점 $y_m \notin D$이고 그 앞의 값은 $D_1$의 원소이므로, $\alpha'$은 $y_0$을 지나지 않는다. $\alpha'(0) = y_1$은 $y_0$의 이웃이다. 고리 지우기의 (5)의 (ii)에 의해 $\alpha|_{\{0, \dots, a\}} = \ell$이고 $\operatorname{sh}_{a+1} \alpha = \alpha'$인 경로 $\alpha$가 꼭 하나 있고, $t_0 = a$이며 $\operatorname{LE}(\alpha) = \operatorname{pre}_{y_0} \operatorname{sh}_1 \gamma = \gamma$이다. $\alpha$의 끝 점보다 앞의 값은 모두 $D$의 원소이고 끝 점은 $D$ 밖에 있으므로 $\alpha \in A$이다. 따라서 대응은 전단사이다.

이 대응에서 $m(\alpha) = m(\ell)\, p(y_0, y_1)\, m(\alpha')$이다. 합의 (7), (9), (4)와 이 항목의 (1)에 의해
$$
\begin{aligned}
&\lambda_D(\gamma) = \sum_{\alpha \in A} m(\alpha) \\
&\ = \Bigl( \sum_{\ell \in B} m(\ell) \Bigr)\, p(y_0, y_1) \\
&\qquad \cdot \lambda_{D_1}(\operatorname{sh}_1 \gamma)
\end{aligned}
$$
이다. $B$의 원소를 걸음의 수 $a$로 나누면, $a$걸음인 것의 무게의 합은 $q^D_a(y_0, y_0)$이다($q^D_a$는 방문 횟수와 전압의 것). 합의 (8)과 (2)의 (i), (10)의 (iii)에 의해 $\sum_{\ell \in B} m(\ell) = \sum_{a=0}^{\infty} q^D_a(y_0, y_0) = G_D(y_0, y_0)$이다. 이 급수의 수렴은 방문 횟수와 전압의 (1)의 (i)이다.

(ii) $m$에 대한 [[mathematical-induction|수학적 귀납법]]으로, 모든 $D$와 $x$에 대하여 함께 보인다. $m = 0$이면 $x \notin D$이고 $\mathcal{W}_D(x)$의 원소는 $0$걸음 경로 $\gamma$ 하나이므로 $\lambda_D(\gamma) = m(\gamma) = 1$이고, 빈 곱도 $1$이다. $m \ge 1$이면 (i)과, $D_1$과 $\operatorname{sh}_1 \gamma$에 쓴 귀납 가정에 의해 $\lambda_D(\gamma)$는 첫 항 $G_D(y_0, y_0)\, p(y_0, y_1)$과 나머지 $m - 1$개의 항의 곱을 곱한 것이다. $D_1$에서 $y_1, \dots, y_{k-1}$을 뺀 집합은 $D_k$이므로 나머지 항은 진술의 둘째 항부터 $m$번째 항까지이다. 실수의 유한 곱의 (2)로 이어 붙인다.

**(3)의 증명.** $x \notin D$이면 원소가 하나이고 그 확률은 $1$이다. $x \in D$라 하자. $\gamma \in \mathcal{S}_D(x)$가 $m$걸음 경로이면 $y_0, \dots, y_{m-1}$은 $D$의 서로 다른 원소이므로 $m \le |D|$이다. 따라서 $\mathcal{S}_D(x)$는 유한집합 $\operatorname{Pa}_0(x), \dots, \operatorname{Pa}_{|D|}(x)$의 합집합의 부분집합이고 유한집합이다. $\alpha \in \mathcal{W}_D(x)$가 $n$걸음 경로이면 고리 지우기의 (2)에 의해 $\operatorname{LE}(\alpha)$는 $x$에서 $\alpha(n) \notin D$로 가는 단순 경로이고, 끝 점보다 앞의 값은 시각 $t_k < n$의 $\alpha$의 값이므로 $D$의 원소이다. 따라서 $\operatorname{LE}(\alpha) \in \mathcal{S}_D(x)$이다. $\mathcal{W}_D(x)$를 $\operatorname{LE}$의 값으로 나누어 더하면 합의 (8), (2)의 (i)과 이 항목의 (1)에 의해
$$
\begin{aligned}
1 &= \sum_{\alpha \in \mathcal{W}_D(x)} m(\alpha) \\
&= \sum_{\gamma \in \mathcal{S}_D(x)} \lambda_D(\gamma)
\end{aligned}
$$
이다. 합이 $0$이 아니므로 $\mathcal{S}_D(x)$는 공집합이 아니다.

**(4)의 증명.** $t = |D|$에 대한 귀납법으로 (i)과 (ii)를 함께 보인다. $D \ne \emptyset$은 유한집합이고 $D \ne V$이므로, 방문 횟수와 전압의 (1)의 (iii)에 의해 모든 $\tau$에서 $I_t - Q_\tau$는 가역이고 그 역행렬의 $(j, j)$ 성분은 $G_D(\tau(j), \tau(j))$이다. 같은 항목의 (1)의 (i)에 의해 $y \in D$이면 $G_D(y, y) \ge 1$이다.

$t = 1$이고 $D = \{y\}$이면 $\tau$는 하나뿐이고 $I_1 - Q_\tau$는 성분이 $1 - p(y, y)$인 $1 \times 1$ 행렬이다. 그 행렬식은 $\mathsf{d}(D) = 1 - p(y, y)$이고([[determinant|행렬식]]의 (2)), [[adjugate-formula|수반행렬과 역행렬의 공식]]의 (6)에 의해 $1 - p(y, y) \ne 0$이며 $G_D(y, y) = \frac{1}{1 - p(y, y)}$이다. $\mathsf{d}(\emptyset) = 1$이므로 이것이 (ii)이다. $G_D(y, y) \ge 1$이므로 $0 < \mathsf{d}(D) \le 1$이다.

$t \ge 2$이고 원소가 $t - 1$개인 집합에서 성립한다고 하자. $y \in D$이고 $\tau : \{1, \dots, t\} \to D$가 전단사이며 $\tau(j) = y$라 하자. $M = I_t - Q_\tau$로 두면 [[determinant-and-invertibility|행렬식과 가역성]]의 (1)에 의해 $\det M \ne 0$이고, 수반행렬과 역행렬의 공식의 (2)에 의해 $M^{-1}$의 $(j, j)$ 성분은 $(\det M)^{-1}$과 $(j, j)$ [[cofactor-expansion|여인수]] $(-1)^{j+j} \det M^{(j,j)} = \det M^{(j,j)}$의 곱이다. $s_j$를 [[minor-matrix|소행렬]]의 건너뛰는 번호라 하면, 그 항목의 (1)에 의해 $\tau' = \tau \circ s_j$는 $\{1, \dots, t - 1\}$에서 $D - \{y\}$로의 전단사이고, (5)와 (7)에 의해 $M^{(j,j)} = I_{t-1} - Q_{\tau'}$이다. 귀납 가정에 의해 그 행렬식은 $\mathsf{d}(D - \{y\})$이고 양수이다. 따라서
$$
G_D(y, y) \det(I_t - Q_\tau) = \mathsf{d}(D - \{y\})
$$
이다. $G_D(y, y) \ge 1$과 오른쪽은 $\tau$에 기대지 않으므로 $\det(I_t - Q_\tau) = \mathsf{d}(D - \{y\}) / G_D(y, y)$도 $\tau$에 기대지 않는다. 이 수가 $\mathsf{d}(D)$이고 $0 < \mathsf{d}(D) \le \mathsf{d}(D - \{y\}) \le 1$이다. $y$는 $D$의 임의의 원소이므로 (ii)도 성립한다.

**(5)의 증명.** (2)의 (ii)와 실수의 유한 곱의 (3)에 의해 $\lambda_D(\gamma)$는 $k$번째 항이 $G_{D_{k-1}}(y_{k-1}, y_{k-1})$인 열의 곱과 $m(\gamma)$의 곱이다. $D_k = D_{k-1} - \{y_{k-1}\}$이므로 (4)의 (ii)에 의해 앞의 열의 $k$번째 항은 $\mathsf{d}(D_k) / \mathsf{d}(D_{k-1})$이다. 처음 $k$개의 항의 곱이 $\mathsf{d}(D_k) / \mathsf{d}(D_0)$이라는 것은 $k$에 대한 귀납법으로 나온다. $k = 0$이면 둘 다 $1$이고, 다음 항을 곱하면 $\mathsf{d}(D_k)$가 지워진다. $k = m$으로 둔다.
:::

## 예시와 반례

:::example[서로 이웃인 네 점에서 한 점에 닿을 때까지]
점이 $1, 2, 3, 4$이고 서로 다른 두 점 사이의 전도도가 모두 $1$이며 고리가 없는 회로망에서 $D = \{1, 2, 3\}$, $x = 1$이라 합시다. 전이확률은 모두 $\frac{1}{3}$입니다. $D$의 두 점 집합과 한 점 집합에서
$$
\begin{aligned}
\mathsf{d}(\{2, 3\}) &= 1 - \tfrac{1}{9} = \tfrac{8}{9}, \\
\mathsf{d}(\{2\}) &= \mathsf{d}(\{3\}) = 1
\end{aligned}
$$
이고, $3 \times 3$ 행렬식을 계산하면 $\mathsf{d}(D) = \frac{16}{27}$입니다. (5)에 의해 고리를 지운 경로의 확률은 다음과 같습니다.

- $1, 4$: $\frac{8}{9} \cdot \frac{27}{16} \cdot \frac{1}{3} = \frac{1}{2}$
- $1, 2, 4$와 $1, 3, 4$: 저마다 $1 \cdot \frac{27}{16} \cdot \frac{1}{9} = \frac{3}{16}$
- $1, 2, 3, 4$와 $1, 3, 2, 4$: 저마다 $1 \cdot \frac{27}{16} \cdot \frac{1}{27} = \frac{1}{16}$

더하면 $\frac{8 + 3 + 3 + 1 + 1}{16} = 1$입니다. 마지막 두 경로에서 $D_m = \emptyset$이고 $\mathsf{d}(\emptyset) = 1$을 썼습니다.
:::

:::example[고리가 있는 세 점]
점이 $1, 2, 3$이고 $c(1, 1) = 2$, $c(1, 2) = c(1, 3) = c(2, 3) = 1$이며 대칭이고 나머지가 $0$인 회로망에서 $D = \{1, 2\}$라 합시다. $p(1, 1) = \frac{1}{2}$, $p(1, 2) = p(1, 3) = \frac{1}{4}$, $p(2, 1) = p(2, 3) = \frac{1}{2}$이고
$$
\begin{gathered}
\mathsf{d}(D) = \tfrac{1}{2} \cdot 1 - \tfrac{1}{4} \cdot \tfrac{1}{2} = \tfrac{3}{8}, \\
\mathsf{d}(\{2\}) = 1, \qquad \mathsf{d}(\{1\}) = \tfrac{1}{2}
\end{gathered}
$$
입니다. $x = 1$이면 $\lambda_D$의 값은 경로 $1, 3$에서 $\frac{8}{3} \cdot \frac{1}{4} = \frac{2}{3}$, 경로 $1, 2, 3$에서 $\frac{8}{3} \cdot \frac{1}{4} \cdot \frac{1}{2} = \frac{1}{3}$입니다. 고리에 머문 걸음은 결과의 경로에 보이지 않지만 $\mathsf{d}(D)$에 들어 있습니다. $x = 2$이면 경로 $2, 3$에서 $\frac{1}{2} \cdot \frac{8}{3} \cdot \frac{1}{2} = \frac{2}{3}$, 경로 $2, 1, 3$에서 $\frac{8}{3} \cdot \frac{1}{2} \cdot \frac{1}{4} = \frac{1}{3}$입니다.
:::

:::counterexample[전이확률의 곱에 비례하지 않는 네 점의 확률]
위의 네 점 회로망에서 다섯 단순 경로의 전이확률의 곱은 $\frac{1}{3}$, $\frac{1}{9}$, $\frac{1}{9}$, $\frac{1}{27}$, $\frac{1}{27}$이고 비는 $9 : 3 : 3 : 1 : 1$입니다. 고리를 지운 경로의 확률의 비는 $8 : 3 : 3 : 1 : 1$입니다. 단순 경로마다 전이확률의 곱을 구해 합이 $1$이 되게 나누는 것으로는 $\lambda_D$를 얻지 못합니다. 경로가 지나지 않은 점들의 $\mathsf{d}(D_m)$이 $\frac{8}{9}$과 $1$로 다르기 때문입니다.
:::

:::counterexample[벗어날 수 없는 집합에서 $0$이 되는 행렬식]
$D = V$이면 정리의 가정이 깨집니다. 점이 $1$, $2$이고 $c(1, 2) = 1$이며 고리가 없는 회로망에서 $D = \{1, 2\}$로 두면 $I_2 - Q$의 행렬식은 $1 - 1 = 0$입니다. 처음 벗어나는 시각도 없어 $\mathcal{W}_D(1) = \emptyset$이고, 방문 횟수의 기댓값의 급수는 발산합니다.
:::

## 확인 질문

:::check[(2)의 (ii)에서 $G_{D_{k-1}}$ 을 모두 $G_D$ 로 바꾸면 왜 안 되는가?]
같은 헛걸음을 두 번 세게 됩니다. 네 점 회로망의 경로 $1, 2, 3, 4$에서 $D$의 모든 점의 $G_D(y, y)$는 $\frac{8}{9} \cdot \frac{27}{16} = \frac{3}{2}$이고, 바꾼 곱은 $\left(\frac{3}{2}\right)^3 \cdot \frac{1}{27} = \frac{1}{8}$로 옳은 값 $\frac{1}{16}$의 두 배입니다. 점 $1$을 마지막으로 떠난 뒤에 점 $2$에서 하는 헛걸음은 점 $1$을 지나지 않습니다. 점 $1$을 지나는 헛걸음은 이미 $G_D(1, 1)$에 들어 있습니다.
:::

:::check[$D$ 의 점을 모두 지나는 두 단순 경로의 확률의 비는 얼마인가?]
전이확률의 곱의 비입니다. 두 경로 모두 $D_m = \emptyset$이므로 (5)에서 $\mathsf{d}(D_m) / \mathsf{d}(D)$가 같습니다. 더 일반으로, $D$에서 지나는 점들의 집합이 같은 두 경로는 지나는 차례가 달라도 이 인수가 같습니다.
:::

:::check[$D$ 가 한 점 $x$ 뿐이면 정리는 무엇을 말하는가?]
$\mathcal{S}_D(x)$의 원소는 $x$에서 $x$가 아닌 이웃 $z$로 가는 한 걸음 경로들입니다. (5)에 의해 그 확률은 $\frac{p(x, z)}{1 - p(x, x)} = \frac{c(x, z)}{c_x - c(x, x)}$입니다. 고리를 따라 머문 걸음을 빼고 처음으로 자리를 옮긴 걸음이 어디로 가는지의 확률이고, 합이 $1$입니다.
:::
