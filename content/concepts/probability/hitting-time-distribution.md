---
title: 첫 도달 시각의 분포
title_en: Distribution of the First-Hitting Time
aliases: [도달 시각의 분포, 첫 도달 확률, P(T > k), distribution of hitting time, Q^k R]
kind: theorem
field: probability
msc: ["60J10"]
level: undergrad
summary: 첫 도달 경로 공간에서 도달 시각 T 가 k 보다 크고 시각 k 의 상태가 A 밖의 어떤 상태일 확률이 Q_A^k 의 성분이고, T 가 k 보다 클 확률이 Q_A^k c_t 의 성분이며, T = k + 1 이고 도달한 상태가 A 의 어떤 상태일 확률이 Q_A^k R_A 의 성분이라는 것을 증명한다. A 안에서 출발하는 경우의 식도 진술한다.
requires: [set, function, injective-surjective-bijective, adding-or-removing-an-element, prime-number, well-ordering-principle, real-number-arithmetic, extended-nonnegative-reals, sum-over-a-finite-set, sum-of-nonnegative-terms-over-a-set, matrix, matrix-product, power-of-linear-map, stochastic-matrix, matrix-power-as-path-sum, discrete-probability-space, properties-of-probability, path-space-of-a-transition-matrix, finite-sequences-are-countable, transition-matrix-outside-a-set, geometric-bound-for-staying-outside, first-hitting-path-space]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.2절 Absorbing Markov Chains, 소절 The Fundamental Matrix 의 Theorem 11.4 증명 (p.418), 소절 Absorption Probabilities 의 Theorem 11.6 증명 (p.420); 11.1절 Example 11.4 (p.409)
    checked: original
    note: "출처는 흡수 연쇄의 Theorem 11.4 증명(p.418)에서 시각 k 에 흡수하지 않는 상태 s_j 에 있을 확률을 q^{(k)}_{ij}(Q^k 의 ij 성분)라 적고 'These equations hold for k = 0 since Q^0 = I' 라 한다. Theorem 11.6 의 증명(p.420)은 B_ij = Σ_n Σ_k q^{(n)}_{ik} r_{kj} 라는 등식으로 시작하는데, 그 항 q^{(n)}_{ik} r_{kj} 를 k 에 대해 더한 것이 이 항목의 (3)의 (Q_A^n R_A) 성분이다. 흡수 연쇄에서는 흡수 상태에서 나오지 않으므로 '시각 k 에 s_j 에 있다'와 이 항목의 '도달 시각이 k 보다 크고 시각 k 의 상태가 s_j 이다'가 같은 경로들을 가리킨다. 이 항목은 흡수 상태가 아닐 수도 있는 집합 A 에 대해 뒤의 꼴로 진술하고, 첫 도달 경로 공간 위의 확률로 증명한다. 예시 '두 상태에서 도달 시각은 기하분포' 의 P 는 출처 11.1절 Example 11.4(p.409)의 두 상태 행렬이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, 예시의 N_A, N_A c, P(T > k) 를 sympy로 재계산). 경계 경우(시각 0, k = 0, p = 0)에서 거짓이던 설명 문장 5건과 기호 하나를 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
첫 도달 경로 공간 $(\mathcal{H}_i^A, m_i^A)$, 그 확률 $P_i^A$, 도달 시각 $T$, 도달한 상태 $X_T$, $\Omega_L^{A,+}(i)$는 [[first-hitting-path-space|첫 도달 경로 공간]]의 것이고, $s$, $t$, $\tau$, $\sigma$, $Q_A$, $R_A$, $\Omega_n^A(i, j)$와 $A$ 밖의 상태는 [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 것이다. $n$단계 경로, $\Omega_n$, 경로를 따른 곱 $\theta_P$는 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 것이다. 아래에서 $r$은 자연수, $P$는 $r \times r$ 전이행렬, $A$는 $\{1, \dots, r\}$의 부분집합이고, $A$ 밖의 모든 상태에서 $A$에 갈 수 있다고 가정한다. 그러면 첫 도달 경로 공간의 (4)에 의해 모든 상태 $i$에서 $P_i^A$가 정해진다.

**사건의 기호.** $P_i^A$의 괄호 안에 조건을 쉼표로 늘어놓은 것은 그 조건을 모두 만족하는 $\zeta \in \mathcal{H}_i^A$ 전체의 집합의 확률이다. 예를 들어 $P_i^A(T = n,\ X_T = a)$는 $\{\zeta \in \mathcal{H}_i^A : T(\zeta) = n,\ X_T(\zeta) = a\}$의 확률이다. $0$ 이상인 정수 $k$와 $(\ell, \eta) \in \mathcal{H}_i^A$에 대하여 $k < \ell$이면 $\eta(k)$가 정해지므로, 상태 $y$에 대하여
$$
\begin{aligned}
&P_i^A(T > k,\ \eta(k) = y) \\
&\quad = P_i^A(\{(\ell, \eta) \in \mathcal{H}_i^A : \\
&\qquad\qquad k < \ell,\ \eta(k) = y\})
\end{aligned}
$$
로 쓴다. 곧 시각 $k$까지 $A$에 닿지 않았고(시각 $0$은 따지지 않는다) 시각 $k$에 $y$에 있을 확률이다.

다음이 성립한다. 아래에서 $i$는 상태, $k$는 $0$ 이상인 정수이다.

1. (시각 $k$에 밖에 있을 확률) $y \notin A$이면
   $$
   \begin{aligned}
   &P_i^A(T > k,\ \eta(k) = y) \\
   &\quad = \sum_{\alpha \in \Omega_k^{A,+}(i, y)} \theta_P(\alpha)
   \end{aligned}
   $$
   이다. 여기서 $\Omega_k^{A,+}(i, y)$는 $\alpha(0) = i$, $\alpha(k) = y$이고 $1 \le h \le k$인 모든 $h$에서 $\alpha(h) \notin A$인 $\alpha \in \Omega_k$ 전체의 집합이다($k \ge 1$이면 $\Omega_k^{A,+}(i)$의 원소 가운데 $\alpha(k) = y$인 것 전체이고, $k = 0$이면 $y = i$일 때 $\{(i)\}$, 아닐 때 $\emptyset$이다). 특히 $t \ge 1$이고 $i = \tau(\kappa)$, $y = \tau(l)$이면
   $$
   \begin{aligned}
   &P_i^A(T > k,\ \eta(k) = y) \\
   &\quad = (Q_A^k)_{\kappa,l}
   \end{aligned}
   $$
   이다.
2. (도달 시각의 꼬리) $P_i^A(T > 0) = 1$이다. $k \ge 1$이면
   $$
   \begin{aligned}
   P_i^A(T > k) &= 1 - P_i^A(T \le k) \\
   &= \sum_{\alpha \in \Omega_k^{A,+}(i)} \theta_P(\alpha)
   \end{aligned}
   $$
   이다. 따라서 $t = 0$이면 $k \ge 1$에서 $P_i^A(T > k) = 0$이고, $t \ge 1$이면 $k \ge 1$에서 $P_i^A(T > k) = \sum_{l=1}^{t} p_{i,\tau(l)} (Q_A^{k-1} c_t)_l$이며, $i = \tau(\kappa)$이면 $0$ 이상인 모든 $k$에서 $P_i^A(T > k) = (Q_A^k c_t)_\kappa$이다.
3. (도달 시각과 도달한 상태) $t \ge 1$, $s \ge 1$이고 $i = \tau(\kappa)$, $b \in \{1, \dots, s\}$이면
   $$
   \begin{aligned}
   &P_i^A(T = k + 1,\ X_T = \sigma(b)) \\
   &\quad = (Q_A^k R_A)_{\kappa,b}
   \end{aligned}
   $$
   이다.
4. (아무 상태에서 출발) $a \in A$이면 $P_i^A(T = 1,\ X_T = a) = p_{i,a}$이다. $t \ge 1$, $s \ge 1$, $b \in \{1, \dots, s\}$이고 $k \ge 1$이면
   $$
   \begin{aligned}
   &P_i^A(T = k + 1,\ X_T = \sigma(b)) \\
   &\quad = \sum_{l=1}^{t} p_{i,\tau(l)} (Q_A^{k-1} R_A)_{l,b}
   \end{aligned}
   $$
   이다.
:::

:::english
The space of first-hitting paths $(\mathcal{H}_i^A, m_i^A)$, its probability $P_i^A$, the hitting time $T$, the state hit $X_T$ and $\Omega_L^{A,+}(i)$ are as in the entry on that space; $s$, $t$, $\tau$, $\sigma$, $Q_A$, $R_A$, $\Omega_n^A(i, j)$ and states outside $A$ are as in the entry on the transition matrix restricted outside a set. $n$-step paths, $\Omega_n$ and $\theta_P$ are as in the entry on matrix powers as sums over paths. Below, $r$ is a natural number, $P$ an $r \times r$ transition matrix and $A$ a subset of $\{1, \dots, r\}$, and we assume that from every state outside $A$ one can go to $A$; then by (4) of the entry on the first-hitting path space, $P_i^A$ is defined for every state $i$.

**Notation for events.** Conditions listed with commas inside $P_i^A(\cdot)$ denote the probability of the set of all $\zeta \in \mathcal{H}_i^A$ satisfying all of them; e.g. $P_i^A(T = n,\ X_T = a)$ is the probability of $\{\zeta \in \mathcal{H}_i^A : T(\zeta) = n,\ X_T(\zeta) = a\}$. For an integer $k \ge 0$ and $(\ell, \eta) \in \mathcal{H}_i^A$, $\eta(k)$ is defined when $k < \ell$, so for a state $y$ we write
$$
\begin{aligned}
&P_i^A(T > k,\ \eta(k) = y) \\
&\quad = P_i^A(\{(\ell, \eta) \in \mathcal{H}_i^A : \\
&\qquad\qquad k < \ell,\ \eta(k) = y\}),
\end{aligned}
$$
the probability of not having hit $A$ up to time $k$ (time $0$ is not considered) and being at $y$ at time $k$.

The following hold, $i$ being a state and $k$ an integer $\ge 0$.

1. (Being outside at time $k$) If $y \notin A$, then
   $$
   \begin{aligned}
   &P_i^A(T > k,\ \eta(k) = y) \\
   &\quad = \sum_{\alpha \in \Omega_k^{A,+}(i, y)} \theta_P(\alpha),
   \end{aligned}
   $$
   where $\Omega_k^{A,+}(i, y)$ is the set of all $\alpha \in \Omega_k$ with $\alpha(0) = i$, $\alpha(k) = y$ and $\alpha(h) \notin A$ for all $1 \le h \le k$ (for $k \ge 1$, the elements of $\Omega_k^{A,+}(i)$ with $\alpha(k) = y$; for $k = 0$, $\{(i)\}$ if $y = i$ and $\emptyset$ otherwise). In particular, if $t \ge 1$, $i = \tau(\kappa)$ and $y = \tau(l)$, then
   $$
   \begin{aligned}
   &P_i^A(T > k,\ \eta(k) = y) \\
   &\quad = (Q_A^k)_{\kappa,l}.
   \end{aligned}
   $$
2. (Tail of the hitting time) $P_i^A(T > 0) = 1$. If $k \ge 1$, then
   $$
   \begin{aligned}
   P_i^A(T > k) &= 1 - P_i^A(T \le k) \\
   &= \sum_{\alpha \in \Omega_k^{A,+}(i)} \theta_P(\alpha).
   \end{aligned}
   $$
   Hence if $t = 0$, then $P_i^A(T > k) = 0$ for $k \ge 1$; if $t \ge 1$, then $P_i^A(T > k) = \sum_{l=1}^{t} p_{i,\tau(l)} (Q_A^{k-1} c_t)_l$ for $k \ge 1$, and if $i = \tau(\kappa)$ then $P_i^A(T > k) = (Q_A^k c_t)_\kappa$ for all $k \ge 0$.
3. (Hitting time and state hit) If $t \ge 1$, $s \ge 1$, $i = \tau(\kappa)$ and $b \in \{1, \dots, s\}$, then
   $$
   \begin{aligned}
   &P_i^A(T = k + 1,\ X_T = \sigma(b)) \\
   &\quad = (Q_A^k R_A)_{\kappa,b}.
   \end{aligned}
   $$
4. (Starting anywhere) If $a \in A$, then $P_i^A(T = 1,\ X_T = a) = p_{i,a}$. If $t \ge 1$, $s \ge 1$, $b \in \{1, \dots, s\}$ and $k \ge 1$, then
   $$
   \begin{aligned}
   &P_i^A(T = k + 1,\ X_T = \sigma(b)) \\
   &\quad = \sum_{l=1}^{t} p_{i,\tau(l)} (Q_A^{k-1} R_A)_{l,b}.
   \end{aligned}
   $$
:::

## 직관

[[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]은 $Q_A^k$의 성분이 "$k$단계 내내 $A$ 밖에 머무는 경로의 무게"라는 것을 행렬의 사실로 증명했습니다. 이 항목은 그 무게가 첫 도달 경로 공간에서 실제로 확률이라는 것을 말합니다. 첫 도달 경로 가운데 시각 $k$에 아직 $A$에 닿지 않은 것들은 시각 $k$에서 둘로 자를 수 있습니다. 앞부분은 $k$단계 동안 밖에 머문 경로이고, 뒷부분은 그때의 상태 $y$에서 시작하는 첫 도달 경로입니다. 뒷부분의 질량을 모두 더하면 $1$이므로 앞부분의 무게만 남습니다. 이것이 (1)입니다. $k \ge 1$이면 (1)을 $A$ 밖의 모든 $y$에 대해 더한 것이 (2)의 $P_i^A(T > k)$와 같습니다($k = 0$이고 $i \in A$이면 $\eta(0) = i$가 $A$ 안에 있으므로 그렇지 않습니다). (2)의 증명은 [[first-hitting-path-space|첫 도달 경로 공간]]의 (3)으로 바로 합니다.

(3)은 "$k$단계 밖에 머문 뒤 한 걸음에 $\sigma(b)$로 들어간다"는 경로의 무게가 $Q_A^k$ 다음에 $R_A$를 곱한 성분이라는 것입니다. 출처가 흡수 확률 $B = NR$을 얻을 때 더하는 항이 바로 이것입니다.

시작 상태가 $A$ 안에 있으면 $Q_A$의 행 번호가 없으므로, 첫걸음으로 $A$ 밖의 $\tau(l)$에 간 뒤의 식을 $p_{i,\tau(l)}$로 묶어 더합니다. 이것이 (2)의 둘째 식과 (4)입니다.

## 증명

:::idea
(1)은 시각 $k$에서 경로를 잘라 앞부분과 뒷부분의 곱집합으로 옮기고, 뒷부분의 질량의 합이 $1$이라는 것을 쓴다. (2)는 [[first-hitting-path-space|첫 도달 경로 공간]]의 (3)이고, (3)은 길이가 $k + 1$로 정해진 경로를 [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 (3)의 (iii)의 경로와 맞추는 것이다. (4)는 첫걸음으로 나눈다.
:::

:::hint
(1)에서 $(\ell, \eta)$를 순서쌍 $(\eta|_{\{0, \dots, k\}},\ (\ell - k, \operatorname{sh}_k \eta))$로 보내는 함수가 $\Omega_k^{A,+}(i, y) \times \mathcal{H}_y^A$로의 전단사인지 확인하라.
:::

:::proof
"합"은 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]](아래에서 "합 항목")의 것이고, 확률 $P_i^A(E)$는 [[discrete-probability-space|이산 확률공간]]의 정의에 의해 $\sum_{\zeta \in E} m_i^A(\zeta)$이다. 유한집합 위의 합은 합 항목의 (2)의 (i)에 의해 [[sum-over-a-finite-set|유한집합 위의 합]]과 같다. "공간 항목"은 [[first-hitting-path-space|첫 도달 경로 공간]]을, "경로 공간"은 [[path-space-of-a-transition-matrix|유한 시각의 경로 공간]]을 뜻한다.

**(1)의 증명.** $E = \{(\ell, \eta) \in \mathcal{H}_i^A : k < \ell,\ \eta(k) = y\}$로 두고, $(\ell, \eta) \in E$에
$$
\Psi(\ell, \eta) = \bigl(\eta|_{\{0, \dots, k\}},\ (\ell - k, \operatorname{sh}_k \eta)\bigr)
$$
를 대응시키자($\operatorname{sh}_k$는 경로 공간의 시각 $k$부터 본 경로이고 $k \le \ell$이므로 정해진다).

$\Psi(\ell, \eta) \in \Omega_k^{A,+}(i, y) \times \mathcal{H}_y^A$이다. 앞 성분은 $0$, $k$에서의 값이 $i$, $y$이고, $1 \le h \le k$이면 $h \le \ell - 1$이므로 $\eta(h) \notin A$이다. 뒷 성분은 $\ell - k \ge 1$이고 $\operatorname{sh}_k \eta(0) = y$, $\operatorname{sh}_k \eta(\ell - k) = \eta(\ell) \in A$이며, $1 \le h \le \ell - k - 1$이면 $\operatorname{sh}_k \eta(h) = \eta(k + h)$이고 $k + 1 \le k + h \le \ell - 1$이므로 $A$ 밖이다.

$\Psi$는 단사이다. $\Psi(\ell, \eta) = \Psi(\ell', \eta')$이면 $\ell - k = \ell' - k$이므로 $\ell = \ell'$이고, $\eta$와 $\eta'$은 $h \le k$에서는 앞 성분으로, $h \ge k$에서는 $\eta(h) = \operatorname{sh}_k \eta(h - k)$로 값이 같다.

$\Psi$는 전사이다. $\alpha \in \Omega_k^{A,+}(i, y)$와 $(\ell', \beta) \in \mathcal{H}_y^A$가 주어지면 $\ell = k + \ell'$로 두고, $0 \le h \le k$에서 $\alpha(h)$, $k \le h \le \ell$에서 $\beta(h - k)$를 값으로 하는 $\ell$단계 경로 $\eta$를 생각한다($h = k$에서 두 값은 $\alpha(k) = y = \beta(0)$으로 같다). $\eta(0) = i$, $\eta(\ell) = \beta(\ell') \in A$이고, $1 \le h \le \ell - 1$이면 $h \le k$일 때 $\alpha(h) \notin A$, $k < h$일 때 $1 \le h - k \le \ell' - 1$이므로 $\beta(h - k) \notin A$이다. 따라서 $(\ell, \eta) \in E$이고 $\Psi(\ell, \eta) = (\alpha, (\ell', \beta))$이다.

경로 공간의 (4)의 (ii)($n = \ell$, $a = k$)에 의해 $\theta_P(\eta) = \theta_P(\eta|_{\{0, \dots, k\}}) \, \theta_P(\operatorname{sh}_k \eta)$, 곧 $m_i^A(\ell, \eta) = \theta_P(\alpha) \, m_y^A(\ell - k, \operatorname{sh}_k \eta)$이다($\alpha = \eta|_{\{0, \dots, k\}}$). 합 항목의 (7)과 (9)에 의해
$$
\begin{aligned}
&P_i^A(E) \\
&\ = \sum_{(\alpha, \zeta) \in \Omega_k^{A,+}(i, y) \times \mathcal{H}_y^A} \theta_P(\alpha) \, m_y^A(\zeta) \\
&\ = \Bigl(\sum_{\alpha \in \Omega_k^{A,+}(i, y)} \theta_P(\alpha)\Bigr) \Bigl(\sum_{\zeta \in \mathcal{H}_y^A} m_y^A(\zeta)\Bigr)
\end{aligned}
$$
이고, 공간 항목의 (4)에 의해 둘째 괄호는 $1$이다. $\Omega_k^{A,+}(i, y)$는 유한집합 $\Omega_k$의 부분집합이므로 첫째 괄호는 유한 합이다.

$t \ge 1$, $i = \tau(\kappa)$, $y = \tau(l)$이면 $i \notin A$이므로 $\Omega_k^{A,+}(i, y) = \Omega_k^A(\tau(\kappa), \tau(l))$이고, 집합 밖으로 제한한 행렬의 (3)의 (i)에 의해 합은 $(Q_A^k)_{\kappa,l}$이다.

**(2)의 증명.** 공간 항목의 (1)의 (i)에 의해 $T \ge 1$이므로 $\{T > 0\} = \mathcal{H}_i^A$이고 확률은 $1$이다. $k \ge 1$이면 $\{T \le k\} = \mathcal{H}_i^A(k)$이고 $\{T > k\}$는 그 여사건이므로 [[properties-of-probability|확률의 성질]]의 (2)와 공간 항목의 (3)의 (ii)에 의해 두 등식을 얻는다. 나머지는 공간 항목의 (3)의 (iii)이다. $i = \tau(\kappa)$이고 $k = 0$이면 $(Q_A^0 c_t)_\kappa = (c_t)_\kappa = 1$이다.

**(3)의 증명.** $G = \{\zeta \in \mathcal{H}_i^A : T(\zeta) = k + 1,\ X_T(\zeta) = \sigma(b)\}$로 두고, 집합 밖으로 제한한 행렬의 (3)의 (iii)의 집합, 곧 시각 $0, \dots, k$의 상태가 모두 $A$ 밖인 $\eta \in \Omega_{k+1}(\tau(\kappa), \sigma(b))$ 전체의 집합을 $E'$이라 하자. $(k + 1, \eta) \in G$이면 $\eta(0) = i \notin A$이고 $1 \le h \le k$에서 $\eta(h) \notin A$이므로 $\eta \in E'$이다. 거꾸로 $\eta \in E'$이면 $(k + 1, \eta)$는 $\mathcal{H}_i^A$의 정의를 만족하고 $G$에 속한다. 따라서 $(k + 1, \eta)$를 $\eta$로 보내는 함수는 $G$에서 $E'$으로의 전단사이고 질량은 둘 다 $\theta_P(\eta)$이다. 합 항목의 (7)과 그 항목의 (3)의 (iii)에 의해 $P_i^A(G) = \sum_{\eta \in E'} \theta_P(\eta) = (Q_A^k R_A)_{\kappa,b}$이다.

**(4)의 증명.** 공간 항목의 (2)의 (i)에 의해 $\{T = 1,\ X_T = a\} = \{(1, (i, a))\}$이고 그 질량은 $p_{i,a}$이다. $k \ge 1$이라 하고, 공간 항목의 (2)의 (iii)을 $G = \{T = k + 1,\ X_T = \sigma(b)\}$의 지시함수 $F$에 쓰자. 합 항목의 (3)의 등호인 경우($F$는 $G$ 밖에서 $0$이다)에 의해 왼쪽은 $P_i^A(G)$이다. $T(1, (i, a)) = 1 \ne k + 1$이므로 오른쪽의 첫 합은 $0$이다. $x \notin A$이면 공간 항목의 (2)의 (ii)에 의해 $F(\operatorname{pre}_i \zeta) = 1$인 것은 정확히 $T(\zeta) = k$이고 $X_T(\zeta) = \sigma(b)$일 때이므로, 안쪽 합은 $P_x^A(T = k,\ X_T = \sigma(b))$이다. $x = \tau(l)$로 옮기고 (3)을 $k - 1$에 쓰면
$$
\begin{aligned}
&P_i^A(T = k + 1,\ X_T = \sigma(b)) \\
&\quad = \sum_{l=1}^{t} p_{i,\tau(l)} (Q_A^{k-1} R_A)_{l,b}
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[네 상태의 예에서 도달 시각]
[[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 예시 '상태가 넷이고 목적지가 둘인 경우'에서 $A = \{2, 4\}$, $i = 1 = \tau(1)$이라 합시다. (2)에 의해 $P_1^A(T > k)$는 $k = 0, 1, 2, 3$에서 $1$, $\frac{3}{4}$, $\frac{13}{24}$, $\frac{7}{18}$입니다. (3)에 의해 $P_1^A(T = 1,\ X_T = 2) = (R_A)_{1,1} = \frac{1}{4}$, $P_1^A(T = 2,\ X_T = 2) = (Q_A R_A)_{1,1} = \frac{1}{8}$, $P_1^A(T = 2,\ X_T = 4) = (Q_A R_A)_{1,2} = \frac{1}{12}$입니다. 이 셋은 [[first-hitting-path-space|첫 도달 경로 공간]]의 예시 '네 상태의 예에서 짧은 첫 도달 경로'에서 센 질량과 같습니다. (1)에 의해 $P_1^A(T > 2,\ \eta(2) = 3) = (Q_A^2)_{1,2} = \frac{5}{24}$입니다.
:::

:::example[두 상태에서 도달 시각은 기하분포]
$P = \begin{pmatrix} 1 - a & a \\ b & 1 - b \end{pmatrix}$이고 $0 < a \le 1$, $0 \le b \le 1$, $A = \{2\}$라 합시다. $Q_A = (1 - a)$, $R_A = (a)$이므로 (2)와 (3)에 의해 $P_1^A(T > k) = (1 - a)^k$이고 $P_1^A(T = k + 1) = (1 - a)^k a$입니다. $A$ 안의 상태 $2$에서 출발하면 (4)에 의해 $P_2^A(T = 1) = 1 - b$이고, $k \ge 1$이면 $P_2^A(T = k + 1) = b (1 - a)^{k-1} a$입니다. $P_2^A(T = n)$을 모든 자연수 $n$에 대해 더하면 $(1 - b) + b = 1$입니다.
:::

:::counterexample[시각 k 에 그 상태에 있을 확률과 다른 예]
$r = 3$, $A = \{2\}$이고
$$
P = \begin{pmatrix} 0 & 1 & 0 \\ 1/2 & 0 & 1/2 \\ 0 & 1 & 0 \end{pmatrix}
$$
이라 합시다. $i = 1$에서 $Q_A = O$이므로 (1)에 의해 $P_1^A(T > 2,\ \eta(2) = 1) = 0$입니다. 그런데 $2$단계 경로 공간에서 시각 $2$에 상태 $1$에 있을 확률은 $(P^2)_{1,1} = \frac{1}{2}$입니다. 두 확률이 다른 것은 상태 $1$로 돌아오는 경로가 그 전에 $A$의 원소 $2$를 지나기 때문입니다. 출처가 흡수 연쇄에서 $Q^k$의 성분을 "$k$단계 뒤 그 상태에 있을 확률"이라고 읽을 수 있는 것은 흡수 상태에서 나오지 않기 때문입니다.
:::

## 확인 질문

:::check[(2)에서 P_i^A(T > k) 가 k 에 대해 늘지 않는 까닭은?]
$\{T > k + 1\} \subseteq \{T > k\}$이므로 [[properties-of-probability|확률의 성질]]의 (1)에 의해 $P_i^A(T > k + 1) \le P_i^A(T > k)$입니다. $i = \tau(\kappa)$이면 이것은 [[geometric-bound-for-staying-outside|밖에 머물 확률의 기하 어림]]의 (1)의 $(Q_A^{k+1} c_t)_\kappa \le (Q_A^k c_t)_\kappa$와 같은 말입니다.
:::

:::check[t = 0 이면 (4)의 첫 식은 무엇을 말하는가?]
모든 상태가 $A$에 속하므로 [[first-hitting-path-space|첫 도달 경로 공간]]의 (1)의 (ii)에 의해 모든 원소에서 $T = 1$입니다. 따라서 $\{X_T = a\} = \{T = 1,\ X_T = a\}$이고, (4)의 첫 식은 $P_i^A(X_T = a) = p_{i,a}$, 곧 $X_T$의 분포가 $P$의 $i$번째 행이라는 것입니다.
:::
