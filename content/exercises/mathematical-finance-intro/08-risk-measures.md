---
written_by: Claude
status: reviewed
sources:
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Risk/ExpectedShortfall.lean, expectedShortfall_eq_integral_iff (332행) — 문제 '평균과 같은 기대부족액'의 1과 같은 사실"
  - ref: acerbi-tasche-coherence-of-expected-shortfall
    loc: "Definition 2.3, p.3; (5.9), p.12 — 문제 '꼬리의 조건부 평균'의 함수와 2의 부등식(출처는 얻는 양으로 쓴다)"
added: 2027-01-02
---

:::exercise[상태 다섯에서 수준을 바꾸어 보기]
$m = \bigl(\frac1{10}, \frac15, \frac25, \frac15, \frac1{10}\bigr)$이고 손실이 $L = (8, -3, 0, 5, 2)$라 하자.

1. $\alpha = \frac35$, $\frac34$, $\frac9{10}$에서 $\operatorname{VaR}_\alpha(L)$과 $\operatorname{ES}_\alpha(L)$을 구하라.
2. 세 수준에서 [[expected-shortfall|기대부족액]]의 함수 $h_L$이 최솟값을 갖는 $c$를 모두 구하라.
3. $\alpha = \frac34$일 때 $\mathbb{E}_q(L) = \operatorname{ES}_\alpha(L)$인 $q \in \mathcal{Q}_\alpha$를 하나 구하라.
:::

:::solution
**1.** 손실의 값을 작은 것부터 적으면 다음과 같다.

| 값 $x$ | $-3$ | $0$ | $2$ | $5$ | $8$ |
|---|---|---|---|---|---|
| $P(L = x)$ | $\frac15$ | $\frac25$ | $\frac1{10}$ | $\frac15$ | $\frac1{10}$ |
| $P(L \le x)$ | $\frac15$ | $\frac35$ | $\frac7{10}$ | $\frac9{10}$ | $1$ |

[[value-at-risk|최대예상손실]]의 (1)에 의해 $\operatorname{VaR}_\alpha(L)$은 $\alpha = \frac35$에서 $0$, $\alpha = \frac34$에서 $5$, $\alpha = \frac9{10}$에서 $5$이다. 기대부족액의 (3)에 의해
$$
\begin{aligned}
\operatorname{ES}_{3/5}(L) &= \tfrac52\bigl(\tfrac{2}{10} + \tfrac55 + \tfrac{8}{10}\bigr) = 5, \\
\operatorname{ES}_{3/4}(L) &= 4\bigl(\tfrac{8}{10} + 5 \cdot \tfrac{3}{20}\bigr) = \tfrac{31}{5}, \\
\operatorname{ES}_{9/10}(L) &= 10 \cdot \tfrac{8}{10} = 8
\end{aligned}
$$
이다. 둘째 줄의 $\frac{3}{20}$은 $P(L \le 5) - \frac34$이다.

**2.** 기대부족액의 (1)을 쓴다. $\alpha = \frac35$이면 $P(L \le 0) = \alpha$이고 $0$보다 큰 다음 값이 $2$이므로 최소점은 $[0, 2]$의 모든 점이다. $\alpha = \frac34$이면 $\alpha < P(L \le 5)$이므로 $5$ 하나이다. $\alpha = \frac9{10}$이면 $P(L \le 5) = \alpha$이므로 $[5, 8]$의 모든 점이다.

**3.** [[dual-form-of-expected-shortfall|기대부족액의 쌍대 표현]]의 (2)를 쓴다. 손실이 $8$인 상태 $1$에는 $4 \cdot \frac1{10} = \frac25$를 두고, 나머지 $\frac35$를 손실이 $5$인 상태 $4$에 둔다. $q = \bigl(\frac25, 0, 0, \frac35, 0\bigr)$이고 $\frac35 \le 4 \cdot \frac15$이므로 $q \in \mathcal{Q}_\alpha$이다. $\mathbb{E}_q(L) = \frac{16}{5} + 3 = \frac{31}{5}$이다.
:::

:::exercise[평균과 같은 기대부족액]
$m \in \operatorname{Mix}_n$이고 $0 < \alpha < 1$이며 $L \in \mathbb{R}^n$이라 하자.

1. $\operatorname{ES}_\alpha(L) = \mathbb{E}(L)$인 것은 정확히, $m_k > 0$인 모든 $k$에서 $L_k$가 같은 수일 때임을 보여라.
2. $\operatorname{ES}_\alpha(L) + \operatorname{ES}_\alpha(-L) = 0$인 것도 정확히 그때임을 보여라.
3. $\operatorname{ES}_\alpha$를 $\operatorname{VaR}_\alpha$로 바꾸면 1과 2가 모두 성립하지 않는 예를 하나 들어라.
:::

:::solution
**1.** $v = \operatorname{VaR}_\alpha(L)$이라 하자. [[expected-shortfall|기대부족액]]의 (1)에 의해 $\operatorname{ES}_\alpha(L) = v + \frac{1}{1 - \alpha}\mathbb{E}((L - v)^+)$이고 $\mathbb{E}(L) = v + \mathbb{E}(L - v\mathbf{1}_n)$이므로
$$
\begin{aligned}
&\operatorname{ES}_\alpha(L) - \mathbb{E}(L) \\
&\quad = \sum_{k=1}^{n} m_k\Bigl(\frac{\max\{L_k - v, 0\}}{1 - \alpha} \\
&\qquad\qquad - (L_k - v)\Bigr)
\end{aligned}
$$
이다. 괄호 안의 수는 $L_k > v$이면 $\frac{\alpha}{1 - \alpha}(L_k - v) > 0$이고, $L_k < v$이면 $v - L_k > 0$이며, $L_k = v$이면 $0$이다. 모든 항이 $0$ 이상이므로 합이 $0$인 것은 정확히 $m_k > 0$인 모든 $k$에서 $L_k = v$일 때이다.

그러므로 $\operatorname{ES}_\alpha(L) = \mathbb{E}(L)$이면 $m_k > 0$인 $k$에서 $L_k$가 모두 $v$이다. 거꾸로 $m_k > 0$인 모든 $k$에서 $L_k = a$이면 [[value-at-risk|최대예상손실]]의 (1)에 의해 $v$는 확률이 양수인 $L$의 값이므로 $v = a$이고, 합이 $0$이다.

**2.** 기대부족액의 (2)에 의해 $\operatorname{ES}_\alpha(L) \ge \mathbb{E}(L)$이고 $\operatorname{ES}_\alpha(-L) \ge -\mathbb{E}(L)$이다. 두 부등식을 더하면 합은 $0$ 이상이고, $0$인 것은 정확히 두 부등식이 모두 등호일 때이다. 1에 의해 첫째가 등호인 것은 정확히 $m_k > 0$인 $L_k$가 모두 같을 때이고, 이때 $-L_k$도 모두 같으므로 둘째도 등호이다.

**3.** $n = 3$, $m = \bigl(\frac14, \frac12, \frac14\bigr)$, $L = (-1, 0, 1)$, $\alpha = \frac12$이라 하자. $P(L < 0) = \frac14 < \frac12 \le \frac34 = P(L \le 0)$이므로 $\operatorname{VaR}_\alpha(L) = 0 = \mathbb{E}(L)$이다. $-L$은 $L$과 같은 분포를 가지므로 $\operatorname{VaR}_\alpha(-L) = 0$이고, $\operatorname{VaR}_\alpha(L) + \operatorname{VaR}_\alpha(-L) = 0$이다. 그러나 $L$의 세 값은 서로 다르고 확률이 모두 양수이다.
:::

:::exercise[얻는 일이 없는 손실의 두 부등식]
$m \in \operatorname{Mix}_n$이고 $L \in \mathbb{R}^n$이며, $m_k > 0$인 모든 $k$에서 $L_k \ge 0$이라 하자.

1. $0 < \alpha < 1$이면 $\operatorname{VaR}_\alpha(L) \le \operatorname{ES}_\alpha(L) \le \dfrac{\mathbb{E}(L)}{1 - \alpha}$임을 보여라.
2. $0 < \alpha \le \beta < 1$이면 $\operatorname{ES}_\beta(L) \le \dfrac{1 - \alpha}{1 - \beta}\operatorname{ES}_\alpha(L)$임을 보여라.
3. $L_k \ge 0$이라는 가정을 빼면 1의 둘째 부등식과 2가 모두 성립하지 않을 수 있음을 보여라.
:::

:::solution
**1.** 첫 부등식은 [[expected-shortfall|기대부족액]]의 (2)이다. $a = \min\{L_k : m_k > 0\}$이면 $a \ge 0$이므로 [[dual-form-of-expected-shortfall|기대부족액의 쌍대 표현]]의 (4)에 의해
$$
\begin{aligned}
\operatorname{ES}_\alpha(L) &\le \mathbb{E}(L) + \frac{\alpha}{1 - \alpha}\bigl(\mathbb{E}(L) - a\bigr) \\
&\le \frac{\mathbb{E}(L)}{1 - \alpha}
\end{aligned}
$$
이다.

**2.** $v = \operatorname{VaR}_\alpha(L)$이라 하자. [[value-at-risk|최대예상손실]]의 (1)에 의해 $v$는 확률이 양수인 $L$의 값이므로 $v \ge 0$이다. $\operatorname{ES}_\beta(L)$은 수준 $\beta$의 $h_L$의 최솟값이므로 $v$에서의 값 이하이고, $\lambda = \frac{1 - \alpha}{1 - \beta} \ge 1$로 두면
$$
\begin{aligned}
\operatorname{ES}_\beta(L) &\le v + \frac{1}{1 - \beta}\mathbb{E}\bigl((L - v)^+\bigr) \\
&\le \lambda v + \frac{\lambda}{1 - \alpha}\mathbb{E}\bigl((L - v)^+\bigr) \\
&= \lambda\operatorname{ES}_\alpha(L)
\end{aligned}
$$
이다. 둘째 부등식에서 $v \ge 0$을 썼다.

**3.** $L = -\mathbf{1}_n$이면 모든 수준에서 기대부족액의 (2)에 의해 $\operatorname{ES}_\alpha(L) = -1$이다. $\frac{\mathbb{E}(L)}{1 - \alpha} = -\frac{1}{1 - \alpha} < -1$이므로 1의 둘째 부등식이 성립하지 않는다. $\alpha < \beta$이면 $\frac{1 - \alpha}{1 - \beta} > 1$이므로 2의 오른쪽도 $-1$보다 작고, 부등식이 성립하지 않는다.
:::

:::exercise[평균과 최대 손실을 섞은 위험측도]
$m \in \operatorname{Mix}_n$이고 $0 \le \lambda \le 1$이라 하자. 손실 $L \in \mathbb{R}^n$에 대하여
$$
\varrho(L) = \lambda\,\mathbb{E}_m(L) + (1 - \lambda)\max L
$$
로 둔다.

1. $\varrho$가 정합 위험측도임을 보여라.
2. [[representation-of-coherent-risk-measures|정합 위험측도의 표현 정리]]의 집합이 $\mathcal{Q}_\varrho = \{q \in \operatorname{Mix}_n : q \ge \lambda m\}$임을 보여라.
3. $n = 3$, $m = \bigl(\frac12, \frac14, \frac14\bigr)$, $\lambda = \frac23$이고 $L = (0, 3, 6)$일 때 $\varrho(L)$을 구하고, $\mathbb{E}_q(L) = \varrho(L)$인 $q \in \mathcal{Q}_\varrho$를 모두 구하라.
:::

:::solution
**1.** [[coherent-risk-measure|정합 위험측도]]의 (5)의 (i)과 (iii)에 의해 $\varrho_1(L) = \mathbb{E}_m(L)$과 $\varrho_2(L) = \max L$은 정합 위험측도이다. $\varrho = \lambda\varrho_1 + (1 - \lambda)\varrho_2$이고 $\lambda \ge 0$, $1 - \lambda \ge 0$이다. 단조와 준가법의 부등식은 음이 아닌 수를 곱해 더해도 유지되고, 양의 동차의 등식도 유지된다. 평행이동에서는
$$
\begin{aligned}
\varrho(L + c\mathbf{1}_n) &= \varrho(L) + \lambda c + (1 - \lambda)c \\
&= \varrho(L) + c
\end{aligned}
$$
이다.

**2.** $q \in \operatorname{Mix}_n$이고 $q \ge \lambda m$이라 하자. $q - \lambda m$은 성분이 $0$ 이상이고 합이 $1 - \lambda$이므로 모든 $L$에서 $\langle q - \lambda m, L \rangle \le (1 - \lambda)\max L$이다. 따라서 $\langle q, L \rangle \le \varrho(L)$이고 $q \in \mathcal{Q}_\varrho$이다.

거꾸로 $q \in \mathcal{Q}_\varrho$라 하자. 표현 정리의 (2)에 의해 $q \in \operatorname{Mix}_n$이다. $n = 1$이면 $q$와 $m$이 모두 성분이 $1$인 벡터이므로 $q \ge \lambda m$이다. $n \ge 2$이면 $1 \le k \le n$마다 $\max(-e_k) = 0$이므로
$$
-q_k = \langle q, -e_k \rangle \le \varrho(-e_k) = -\lambda m_k
$$
이고 $q_k \ge \lambda m_k$이다.

**3.** $\mathbb{E}_m(L) = \frac34 + \frac64 = \frac94$이고 $\max L = 6$이므로 $\varrho(L) = \frac23 \cdot \frac94 + \frac13 \cdot 6 = \frac72$이다.

2에 의해 $q = \frac23m + d$로 쓸 수 있고 $d \ge 0$이며 $d_1 + d_2 + d_3 = \frac13$이다. $\mathbb{E}_q(L) = \frac32 + 3d_2 + 6d_3$이 $\frac72$이려면 $3d_2 + 6d_3 = 2 = 6(d_1 + d_2 + d_3)$, 곧 $6d_1 + 3d_2 = 0$이어야 한다. 그러므로 $d = \bigl(0, 0, \frac13\bigr)$이고 $q = \bigl(\frac13, \frac16, \frac12\bigr)$ 하나뿐이다.
:::

:::exercise[꼬리의 조건부 평균]
$m \in \operatorname{Mix}_n$이고 $0 < \alpha < 1$이라 하자. 손실 $L$에 대하여 $v = \operatorname{VaR}_\alpha(L)$로 두고
$$
T(L) = \frac{1}{P(L \ge v)}\sum_{k : L_k \ge v} m_kL_k
$$
로 정한다. $T(L)$은 $L \ge v$라는 조건 아래의 평균이다.

1. $T(L)$이 정해짐을, 곧 $P(L \ge v) > 0$임을 보여라.
2. $\operatorname{VaR}_\alpha(L) \le T(L) \le \operatorname{ES}_\alpha(L)$임을 보여라.
3. $m = \bigl(\frac1{10}, \frac1{10}, \frac45\bigr)$, $\alpha = \frac{17}{20}$이고 $L = (10, 1, 0)$, $L' = (10, 1, 1)$이라 하자. $T(L)$, $T(L')$과 $\operatorname{ES}_\alpha(L)$, $\operatorname{ES}_\alpha(L')$을 구하라. 이 $m$과 $\alpha$에서 $T$는 정합 위험측도인가?
:::

:::solution
**1.** [[value-at-risk|최대예상손실]]의 (1)에 의해 $P(L \ge v) > 1 - \alpha > 0$이다.

**2.** 합에 나오는 $L_k$는 모두 $v$ 이상이므로 $T(L) \ge v$이다.

$L_k \ge v$이면 $q_k = \frac{m_k}{P(L \ge v)}$, $L_k < v$이면 $q_k = 0$으로 두자. $q \in \operatorname{Mix}_n$이고 $\langle q, L \rangle = T(L)$이다. 1의 $P(L \ge v) > 1 - \alpha$에서 $q \le \frac{1}{1 - \alpha}m$이므로 $q \in \mathcal{Q}_\alpha$이다. [[dual-form-of-expected-shortfall|기대부족액의 쌍대 표현]]의 (1)에 의해 $T(L) \le \operatorname{ES}_\alpha(L)$이다.

**3.** $L$에서 $P(L \le 0) = \frac45 < \frac{17}{20} \le \frac{9}{10} = P(L \le 1)$이므로 $v = 1$이다. $L \ge 1$인 상태는 $1$과 $2$이고 $T(L) = \frac{1 + 1/10}{1/5} = \frac{11}{2}$이다.

$L'$에서 $P(L' < 1) = 0$이고 $P(L' \le 1) = \frac{9}{10}$이므로 $v = 1$이다. 모든 상태에서 $L' \ge 1$이므로 $T(L')$은 전체의 평균 $1 + \frac1{10} + \frac45 = \frac{19}{10}$이다.

$L \le L'$인데 $T(L) = \frac{11}{2} > \frac{19}{10} = T(L')$이다. 단조가 깨지므로 $T$는 정합 위험측도가 아니다. 상태 $3$의 손실이 $0$에서 $1$로 늘자 그 상태까지 평균에 들어와 값이 작아졌다.

기대부족액은 [[expected-shortfall|기대부족액]]의 (3)에 의해 두 손실에서 모두
$$
\frac{20}{3}\Bigl(\frac{10}{10} + \Bigl(\frac{9}{10} - \frac{17}{20}\Bigr)\Bigr) = 7
$$
이다.
:::

:::exercise[확률벡터 하나로 확인하는 최솟값]
상태 넷의 확률이 모두 $\frac14$이고 $\alpha = \frac12$이라 하자. 두 손실은 $L^{(1)} = (8, 4, 0, 0)$, $L^{(2)} = (0, 0, 2, 6)$이고, $x \in \operatorname{Mix}_2$에 대하여 $L_x = x_1L^{(1)} + x_2L^{(2)}$라 하자.

1. $\operatorname{ES}_\alpha(L^{(1)})$, $\operatorname{ES}_\alpha(L^{(2)})$와 $x = \bigl(\frac15, \frac45\bigr)$일 때의 $\operatorname{ES}_\alpha(L_x)$를 구하라.
2. $q = \bigl(\frac25, 0, \frac1{10}, \frac12\bigr)$을 써서, 모든 $x \in \operatorname{Mix}_2$에서 $\operatorname{ES}_\alpha(L_x) \ge \frac{16}{5}$임을 보여라.
3. [[minimizing-expected-shortfall|기대부족액의 최소화와 선형계획]]의 선형계획 문제를 $X = \operatorname{Mix}_2$와 이 두 손실로 만들 때, 최적값과 최적해 하나를 말하여라.
:::

:::solution
**1.** $\alpha = 1 - \frac24$이므로 [[expected-shortfall|기대부족액]]의 (5)에 의해 기대부족액은 가장 큰 두 성분의 평균이다. $\operatorname{ES}_\alpha(L^{(1)}) = 6$, $\operatorname{ES}_\alpha(L^{(2)}) = 4$이다. $x = \bigl(\frac15, \frac45\bigr)$이면 $L_x = \bigl(\frac85, \frac45, \frac85, \frac{24}{5}\bigr)$이므로 기대부족액은 $\frac12\bigl(\frac{24}{5} + \frac85\bigr) = \frac{16}{5}$이다.

**2.** $q$의 성분은 $0$ 이상이고 합이 $1$이며 모두 $\frac12 = \frac{1}{1 - \alpha} \cdot \frac14$ 이하이므로 $q \in \mathcal{Q}_\alpha$이다.
$$
\begin{aligned}
\langle q, L^{(1)} \rangle &= \tfrac25 \cdot 8 = \tfrac{16}{5}, \\
\langle q, L^{(2)} \rangle &= \tfrac1{10} \cdot 2 + \tfrac12 \cdot 6 = \tfrac{16}{5}
\end{aligned}
$$
이므로 $x_1 + x_2 = 1$인 모든 $x$에서 $\langle q, L_x \rangle = \frac{16}{5}$이다. [[dual-form-of-expected-shortfall|기대부족액의 쌍대 표현]]의 (1)에 의해 $\operatorname{ES}_\alpha(L_x) \ge \langle q, L_x \rangle = \frac{16}{5}$이다.

**3.** $\operatorname{Mix}_2$는 공집합이 아닌 유계 다면체이므로 그 항목을 쓸 수 있다. 1과 2에 의해 $\min_x \operatorname{ES}_\alpha(L_x) = \frac{16}{5}$이고, 그 항목의 (2)에 의해 이것이 최적값이다. $x = \bigl(\frac15, \frac45\bigr)$에서 $P(L_x < \frac85) = \frac14 < \frac12 \le \frac34 = P(L_x \le \frac85)$이므로 [[value-at-risk|최대예상손실]]의 (1)에 의해 $\operatorname{VaR}_\alpha(L_x) = \frac85$이다. 그 항목의 (1)에 의해 $c = \frac85$, $z = \bigl(0, 0, 0, \frac{16}{5}\bigr)$을 함께 적은 점은 가능한 점이고 목적함수의 값은
$$
\frac85 + 2 \cdot \frac14 \cdot \frac{16}{5} = \frac{16}{5}
$$
이므로 최적해이다.
:::

:::exercise[세 갈래의 시장이 주는 위험측도]
상태가 셋이고 자산이 둘인 [[one-period-market|한 시기의 유한 시장]]에서
$$
S_0 = (1, 2), \qquad D = \begin{pmatrix} 1 & 4 \\ 1 & 2 \\ 1 & 1 \end{pmatrix}
$$
이라 하자.

1. 이 시장에 차익거래가 없음을 보이고, $\psi \ge 0$이고 $D^T\psi = S_0$인 $\psi$를 모두 구하라.
2. [[risk-measure-examples|위험측도의 예]]의 (4)의 정합 위험측도 $\varrho$가
   $$
   \varrho(L) = \max\Bigl\{L_2,\ \frac{L_1 + 2L_3}{3}\Bigr\}
   $$
   임을 보여라.
3. $\varrho(-L) = -\varrho(L)$인 $L$은 정확히 이 시장에서 복제할 수 있는 $L$임을 보이고, 그런 $L$ 전체를 식으로 적어라.
:::

:::solution
**1.** 조건은 $\psi_1 + \psi_2 + \psi_3 = 1$, $4\psi_1 + 2\psi_2 + \psi_3 = 2$이다. 둘째에서 첫째의 두 배를 빼면 $2\psi_1 - \psi_3 = 0$이므로 $\psi_1 = t$로 두면 $\psi_3 = 2t$, $\psi_2 = 1 - 3t$이다. 따라서 $\psi \ge 0$인 해는 $0 \le t \le \frac13$인 $(t, 1 - 3t, 2t)$ 전체이다. $0 < t < \frac13$이면 모든 성분이 양수이므로 상태가격 벡터가 있고, [[fundamental-theorem-one-period|한 시기의 자산가격 기본정리]]의 (1)에 의해 차익거래가 없다.

**2.** 첫째 자산은 모든 상태에서 $1$을 주고 가격이 $1$이므로, 위험측도의 예의 (4)에서 $\eta = e_1$, $s = 1$이고 $\varrho(L)$은 $L$의 초과복제 비용 $u(L)$이다. [[superhedging-duality|초과복제의 쌍대성]]의 (1)과 1에 의해
$$
\begin{aligned}
&\varrho(L) = \max_{0 \le t \le 1/3} \\
&\quad \bigl(tL_1 + (1 - 3t)L_2 + 2tL_3\bigr)
\end{aligned}
$$
이다. 괄호 안은 $t$의 일차식이거나 상수이므로 끝점에서 가장 크다. $t = 0$에서 $L_2$이고 $t = \frac13$에서 $\frac{L_1 + 2L_3}{3}$이다.

**3.** $-\varrho(-L) = -u(-L)$은 초과복제의 쌍대성의 (2)의 $l(L)$이다. 따라서 $\varrho(-L) = -\varrho(L)$은 $l(L) = u(L)$과 같은 말이고, 같은 (2)에 의해 정확히 $L$을 복제할 수 있을 때이다.

2를 $-L$에 쓰면 $-\varrho(-L) = \min\bigl\{L_2, \frac{L_1 + 2L_3}{3}\bigr\}$이다. 두 수의 최솟값과 최댓값이 같은 것은 정확히 두 수가 같을 때이므로, 복제할 수 있는 $L$은 정확히 $L_1 - 3L_2 + 2L_3 = 0$인 것이다. 두 자산의 보수 $(1, 1, 1)$과 $(4, 2, 1)$은 이 식을 만족한다.
:::
