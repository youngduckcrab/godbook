---
title: 임계점 위의 하한과 두 임계점의 일치
title_en: Lower Bound above the Critical Point and Equality of the Two Critical Values
aliases: [스며들 확률의 평균장 하한, 전이의 급격함, 임계점의 일치, mean-field lower bound, sharpness of the phase transition, sharp threshold for percolation]
kind: theorem
field: statistical-mechanics
msc: ["60K35", "82B43"]
level: undergrad
summary: 유한집합으로 정한 임계값의 위에서는 스며들 확률이 양수이고, 그 하한을 식으로 적을 수 있다. 따라서 그 임계값은 임계 확률과 같다. 임계 확률의 아래에서는 이어질 확률이 지수의 빠르기로 줄고, 임계 확률에서는 원점의 덩어리의 평균 크기가 무한하다.
requires: [finite-set-criterion-for-percolation, exponential-decay-below-criticality, russo-formula, bernoulli-percolation, percolation-probability-and-critical-point, derivative-rules, derivative-and-monotonicity, sum-over-a-finite-set, maximum-of-finite-set, limits-preserve-inequalities, bounds-for-critical-probability]
proof: full
sources:
  - ref: duminil-copin-tassion-percolation-zd
    loc: "Theorem 1.1, p.2, Remark 3, p.2–3, Lemma 2.1 과 그 증명, p.4–5"
    checked: original
    note: "(1)–(3)의 진술과 (1)의 증명의 뼈대가 출처의 것이다. 출처는 (1)을 n 이 1 이상일 때 Λ_n 의 부분집합 S 에 대한 하한으로 적고, 여기서는 증명에 나오는 Λ_{n−1} 의 부분집합만 쓴다. 출처는 미분부등식을 p̃_c 부터 p 까지 적분한다고만 적는다. 여기서는 적분 대신 줄어드는 함수 하나를 만들어 (2)를 얻는다. (4)에 대응하는 Remark 3 의 식은 p > p_c 인 모든 p 에 대해 적혀 있는데, 바로 앞에서 보인 것이 p̃_c 에서도 φ 가 1 이상이라는 것이므로 여기서는 임계 확률에서 진술한다."
  - ref: duminil-copin-ising-potts-lectures
    loc: "2.2.1절의 Step 2, Lemma 2.5 와 그 증명, p.25–26, Remark 2.7, p.26"
    checked: original
    note: "같은 결과를 공분산으로 쓴 도함수의 식에서 얻는다. 출처는 미분부등식을 두 로그의 도함수의 비교로 고쳐 쓴 뒤 적분하고, (2)의 증명에서 쓰는 줄어드는 함수는 이 두 로그의 차를 지수함수에 넣은 것과 같다. Remark 2.7 은 임계 확률에서 원점의 덩어리의 평균 크기가 무한하다고 적고, (4)가 이에 대응한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
$\Lambda_n$, $S_n$, $P_p$는 [[bernoulli-percolation|베르누이 스며들기]]의 것이고, $\theta_{d,n}$, $\theta_d$, $p_c(d)$는 [[percolation-probability-and-critical-point|스며들 확률과 임계점]]의 것이다. $\varphi_p(S)$와 $\tilde{p}_c(d)$는 [[finite-set-criterion-for-percolation|유한집합 판정]]의 것이다. $d$는 자연수이다.

1. (미분부등식) $n$이 자연수이고 $0 < p < 1$이면
   $$
   \theta_{d,n}'(p) \ge \frac{m_n(p)}{p(1 - p)} \bigl(1 - \theta_{d,n}(p)\bigr)
   $$
   이다. 여기서 $m_n(p)$는 $0 \in S \subseteq \Lambda_{n-1}$인 $S$들에 대한 $\varphi_p(S)$의 최솟값이다.
2. (하한) $\tilde{p}_c(d) < p \le 1$이면
   $$
   \theta_d(p) \ge \frac{p - \tilde{p}_c(d)}{p\,\bigl(1 - \tilde{p}_c(d)\bigr)} > 0
   $$
   이다.
3. (일치) $\tilde{p}_c(d) = p_c(d)$이다. 따라서 $p < p_c(d)$이면 모든 자연수 $n$에서 $\theta_{d,n}(p) \le \exp(-cn)$인 양수 $c$가 있고, $p > p_c(d)$이면 $\theta_d(p) \ge \dfrac{p - p_c(d)}{p\,(1 - p_c(d))}$이다.
4. (임계 확률에서) $p = p_c(d)$이면 $0$ 이상인 모든 정수 $n$에서 $\sum_{x \in S_n} P_p(0 \leftrightarrow x) \ge \dfrac{1}{2d}$이고, 따라서 $\sum_{x \in \Lambda_n} P_p(0 \leftrightarrow x) \ge \dfrac{n + 1}{2d}$이다.
:::

:::english
The sets $\Lambda_n$, $S_n$ and the probability $P_p$ are those of the entry on Bernoulli percolation; $\theta_{d,n}$, $\theta_d$, $p_c(d)$ are those of the entry on the percolation probability and the critical point. The quantities $\varphi_p(S)$ and $\tilde{p}_c(d)$ are those of the entry on the finite-set criterion. Here $d$ is a natural number.

1. (Differential inequality) If $n$ is a natural number and $0 < p < 1$, then
   $$
   \theta_{d,n}'(p) \ge \frac{m_n(p)}{p(1 - p)} \bigl(1 - \theta_{d,n}(p)\bigr).
   $$
   Here $m_n(p)$ is the minimum of $\varphi_p(S)$ over the sets $S$ with $0 \in S \subseteq \Lambda_{n-1}$.
2. (Lower bound) If $\tilde{p}_c(d) < p \le 1$, then
   $$
   \theta_d(p) \ge \frac{p - \tilde{p}_c(d)}{p\,\bigl(1 - \tilde{p}_c(d)\bigr)} > 0.
   $$
3. (Equality) $\tilde{p}_c(d) = p_c(d)$. Hence if $p < p_c(d)$, there is a positive number $c$ with $\theta_{d,n}(p) \le \exp(-cn)$ for every natural number $n$; and if $p > p_c(d)$, then $\theta_d(p) \ge \dfrac{p - p_c(d)}{p\,(1 - p_c(d))}$.
4. (At the critical probability) If $p = p_c(d)$, then $\sum_{x \in S_n} P_p(0 \leftrightarrow x) \ge \dfrac{1}{2d}$ for every integer $n \ge 0$, and hence $\sum_{x \in \Lambda_n} P_p(0 \leftrightarrow x) \ge \dfrac{n + 1}{2d}$.
:::

## 직관

$p$를 조금 올릴 때 새로 멀리 갈 수 있게 되는 배열은 결정적인 변을 가진 배열입니다. 원점이 $S_n$과 이어지지 않은 배열에서 $S_n$ 쪽을 먼저 드러내 봅시다. $S_n$과 이어진 점을 모두 칠하고 나면, 칠해지지 않은 구역 $\mathcal{S}$ 안에 원점이 갇혀 있습니다. $\mathcal{S}$ 안에서 원점과 이어진 점이 칠해진 점과 이웃하면, 그 사이의 닫힌 변 하나만 열려도 원점은 $S_n$과 이어집니다. 그런 변의 평균 개수가 바로 $\varphi_p(\mathcal{S})$로 어림됩니다. 임계값 위에서는 이것이 언제나 $1$ 이상이므로 확률은 일정한 빠르기보다 빨리 커져야 합니다.

아래쪽의 지수 감소와 위쪽의 하한은 같은 양 $\varphi_p$로 갈립니다. 어딘가에서 $1$보다 작으면 빠르게 줄고, 어디에서나 $1$ 이상이면 커집니다. 그 중간의 경우가 없으므로 두 임계값이 같아집니다.

(4)는 경계에서 일어나는 일입니다. 임계 확률에서 원점의 덩어리가 유한하더라도, 그 크기의 평균은 무한합니다.

## 증명

:::idea
원점이 가장자리와 이어지지 않은 배열을 가장자리와 이어지지 않는 점의 집합으로 나누고, 거기서 결정적인 변을 찾아 [[russo-formula|러소 공식]]에 넣는다.
:::

:::hint
$\mathcal{S}$를 $\Lambda_n$의 점 가운데 $\Lambda_n$ 안에서 $S_n$과 이어지지 않는 것 전체라 합니다. $\mathcal{S} = S$라는 사건은 $S$ 안의 변을 보지 않고도 알 수 있습니다.
:::

:::hint
(2)는 $s$에 $\bigl(1 - \theta_{d,n}(s)\bigr)\dfrac{s}{1 - s}$를 대응시키는 함수가 $\tilde{p}_c$의 오른쪽에서 늘지 않는다는 것을 보입니다.
:::

:::proof
**(1)** $\mathcal{A} = \{0 \leftrightarrow S_n\}$이라 하고, 배열마다 $\Lambda_n$ 안에서 $S_n$과 이어지지 않는 $\Lambda_n$의 점 전체의 집합을 $\mathcal{S}$라 하자. $S_n$의 점은 $S_n$과 이어지므로 $\mathcal{S} \subseteq \Lambda_{n-1}$이고, $\mathcal{A}$가 일어나지 않는 것은 정확히 $0 \in \mathcal{S}$일 때이다.

$0 \in S \subseteq \Lambda_{n-1}$이고 $\mathcal{S} = S$라 하자. $(x, y) \in \partial^{\to} S$이고 $0 \overset{S}{\leftrightarrow} x$이면 변 $e = \{x, y\}$는 $\mathcal{A}$에 대하여 결정적이다. $x \in \Lambda_{n-1}$이므로 $y \in \Lambda_n$이고, $y \notin \mathcal{S}$이므로 $y$는 $S_n$과 이어진다. $e$를 열면 $0$, $x$, $y$를 거쳐 $S_n$까지 이어지므로 $\omega^{e+} \in \mathcal{A}$이다. $\omega^{e-} \le \omega \notin \mathcal{A}$이고 $\mathcal{A}$는 증가사건이므로 $\omega^{e-} \notin \mathcal{A}$이다. $(x, y)$는 변 $e$에서 하나로 정해진다.

$\mathcal{S} = S$라는 사건은 $S$ 안의 변이 아닌 $\Lambda_n$ 안의 변으로 정해진다. 실제로 $\mathcal{S} = S$인 것은 정확히 $S$의 점과 $\Lambda_n - S$의 점을 잇는 변이 모두 닫혀 있고 $\Lambda_n - S$의 모든 점이 $\Lambda_n - S$ 안에서 $S_n$과 이어질 때이다. $\mathcal{S} = S$이면 $S$ 밖의 점에서 $S_n$으로 가는 열린 걸음의 점은 모두 $S_n$과 이어지므로 $S$에 들지 않고, $S$와 밖을 잇는 열린 변이 있으면 $S$의 점이 $S_n$과 이어지게 된다. 거꾸로도 바로 확인된다. 따라서 이 사건은 $S$ 안의 변으로 정해지는 $\{0 \overset{S}{\leftrightarrow} x\}$와 독립이다.

러소 공식의 (3)에 의해
$$
\begin{aligned}
&(1 - p)\,\theta_{d,n}'(p) \\
&\quad = \sum_e P_p\bigl(\operatorname{Piv}_e(\mathcal{A}) - \mathcal{A}\bigr) \\
&\quad \ge \sum_S \sum_{(x, y) \in \partial^{\to} S} P_p\bigl(\mathcal{S} = S,\ 0 \overset{S}{\leftrightarrow} x\bigr) \\
&\quad = \sum_S P_p(\mathcal{S} = S)\,\frac{\varphi_p(S)}{p} \\
&\quad \ge \frac{m_n(p)}{p} \bigl(1 - \theta_{d,n}(p)\bigr)
\end{aligned}
$$
이다. $e$는 $\Lambda_n$ 안의 변 전체를, $S$는 $0 \in S \subseteq \Lambda_{n-1}$인 집합 전체를 지난다. 첫 부등호에서는 $e$마다 $\operatorname{Piv}_e(\mathcal{A}) - \mathcal{A}$를 $\mathcal{S}$의 값으로 나누었다. 마지막 줄은 $P_p(\mathcal{S} = S)$를 모두 더하면 $P_p(0 \in \mathcal{S}) = 1 - \theta_{d,n}(p)$라는 것이다.

**(2)** $q = \tilde{p}_c(d)$로 쓴다. 유한집합 판정의 (2)에 의해 $q \ge \frac{1}{2d} > 0$이고, $q < p \le 1$이므로 $q < 1$이다. $p = 1$이면 두 쪽이 모두 $1$이다. $p < 1$이라 하고 자연수 $n$을 고정하자. $q \le s \le p$에서
$$
h(s) = \bigl(1 - \theta_{d,n}(s)\bigr)\,\frac{s}{1 - s}
$$
로 두자. $\dfrac{s}{1 - s}$의 도함수는 $\dfrac{1}{(1 - s)^2}$이므로
$$
\begin{aligned}
h'(s) &= -\theta_{d,n}'(s)\,\frac{s}{1 - s} \\
&\qquad + \frac{1 - \theta_{d,n}(s)}{(1 - s)^2}
\end{aligned}
$$
이다. $s \ge q$이면 모든 $S$에서 $\varphi_s(S) \ge 1$이므로 $m_n(s) \ge 1$이고, (1)에 의해 $\theta_{d,n}'(s) \ge \dfrac{1 - \theta_{d,n}(s)}{s(1 - s)}$이다. 이것을 넣으면 $h'(s) \le 0$이다. 따라서 $h$는 $[q, p]$에서 단조감소하고([[derivative-and-monotonicity|도함수와 증가·감소]]의 (3))
$$
\begin{aligned}
\bigl(1 - \theta_{d,n}(p)\bigr)\frac{p}{1 - p} &= h(p) \le h(q) \\
&\le \frac{q}{1 - q}
\end{aligned}
$$
이다. 정리하면
$$
\begin{aligned}
\theta_{d,n}(p) &\ge 1 - \frac{q(1 - p)}{p(1 - q)} \\
&= \frac{p - q}{p(1 - q)}
\end{aligned}
$$
이다. 오른쪽이 $n$과 관계없으므로 $n$을 키우면 된다.

**(3)** [[exponential-decay-below-criticality|임계점 아래의 지수 감소]]의 (3)에 의해 $\tilde{p}_c(d) \le p_c(d)$이다. $\tilde{p}_c(d) < p \le 1$이면 (2)에 의해 $\theta_d(p) > 0$이므로 $\theta_d(p) = 0$인 $p$는 모두 $\tilde{p}_c(d)$ 이하이고, $p_c(d) \le \tilde{p}_c(d)$이다. 나머지는 그 항목의 (2)와 위의 (2)이다.

**(4)** (3)과 유한집합 판정의 (2)에 의해 $p = p_c(d)$에서 $\varphi_p(\Lambda_n) \ge 1$이다. $(x, y) \in \partial^{\to} \Lambda_n$이면 $x \in S_n$이고, $x$마다 $y$는 $2d$개 이하이다. $0 \overset{\Lambda_n}{\longleftrightarrow} x$이면 $0 \leftrightarrow x$이므로
$$
\begin{aligned}
1 &\le \varphi_p(\Lambda_n) \\
&\le 2dp \sum_{x \in S_n} P_p(0 \leftrightarrow x)
\end{aligned}
$$
이고, $p \le 1$에서 첫 부등식이 나온다. $\Lambda_n$은 $S_0, \dots, S_n$의 서로소인 합집합이므로 더하면 둘째 부등식이다.
:::

## 예시와 반례

:::example[2차원의 숫자]
[[bounds-for-critical-probability|임계 확률의 범위]]의 $p_c(2) \le \frac{3}{4}$만 알고 (3)을 쓰면, $p = \frac{9}{10}$에서 $\theta_2(p) \ge \dfrac{p - p_c}{p(1 - p_c)}$이고 오른쪽은 $p_c$가 클수록 작으므로 $\dfrac{0.9 - 0.75}{0.9 \cdot 0.25} = \frac{2}{3}$ 이상입니다.
:::

:::example[하한이 실제로 얼마나 큰가]
(3)의 하한은 $p = 1$에서 $1$이고 $p$가 $p_c$로 내려가면 $0$으로 갑니다. $p_c$ 가까이에서는 $\dfrac{p - p_c}{p_c(1 - p_c)}$와 비슷하므로 $p - p_c$에 비례합니다. $\theta_d$는 $p_c$의 오른쪽에서 적어도 직선의 빠르기로 커집니다.
:::

:::counterexample[1차원에서 (2)는 비어 있다]
$d = 1$이면 $\tilde{p}_c(1) = 1$이라 $\tilde{p}_c < p \le 1$인 $p$가 없습니다. (4)는 이때에도 뜻이 있습니다. $p = 1$이면 $S_n$의 점은 $n \ge 1$일 때 두 개이고 합은 $2$로 $\frac{1}{2}$ 이상입니다.
:::

## 확인 질문

:::check[n = 1 에서 (1)의 양쪽을 직접 계산해 보세요.]
$\theta_{d,1}(p) = 1 - (1 - p)^{2d}$이므로 왼쪽은 $2d(1 - p)^{2d-1}$입니다. $\Lambda_0 = \{0\}$이라 $S$는 $\{0\}$뿐이고 $m_1(p) = 2dp$이므로 오른쪽은 $\dfrac{2dp}{p(1 - p)}(1 - p)^{2d}$로 왼쪽과 같습니다.
:::

:::check[(4)에서 θ(p_c) > 0 이라고 결론지을 수 있을까요?]
없습니다. 평균 크기가 무한해도 덩어리는 확률 $1$로 유한할 수 있습니다. 예를 들어 크기가 $k$ 이상일 확률이 $\frac{1}{k}$이면 유한할 확률은 $1$이지만 평균은 무한합니다.
:::
