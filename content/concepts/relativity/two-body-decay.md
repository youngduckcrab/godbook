---
title: 두 입자로의 붕괴
title_en: Two-Body Decay
aliases: [이체 붕괴, 두 입자 붕괴, 붕괴의 운동학, 여러 입자로의 붕괴, two-body decay, decay kinematics, Källén function]
kind: theorem
field: relativity
msc: ["83A05", "70F05"]
level: undergrad
summary: 질량이 M 인 입자가 질량이 정해진 두 입자로 바뀔 수 있는 것은 두 질량의 합이 M 보다 작거나, 같으면서 두 질량이 모두 양수일 때이다. 처음 입자와 함께 움직이는 관찰자가 재는 두 입자의 에너지와 운동량의 크기는 세 질량만으로 정해지고, 방향만 마음대로이다. 여러 입자로 바뀌는 조건도 같다.
requires: [minkowski-form, causal-vectors, subspaces-of-minkowski-space, inertial-observer, four-momentum, invariant-mass, mathematical-induction]
proof: full
sources:
  - ref: firk-relativistic-collisions
    loc: "4절, p.7–9; 식 (25)–(35), p.8–9"
    checked: original
    note: "출처는 거꾸로 두 입자가 하나로 합쳐지는 충돌에서 합쳐진 입자의 정지 에너지를 구한다. 4-운동량의 등식을 제곱해 질량끼리의 식을 얻는 방법이 같다. 이 항목은 하나가 둘로 나뉘는 쪽을 처음 입자와 함께 움직이는 관찰자에게서 계산하고, 그런 충돌이 있는 조건을 벡터를 직접 만들어 보인다."
  - ref: zakamska-special-relativity
    loc: "6.4절, p.58"
    checked: original
    note: "출처는 입자가 질량의 합이 더 작은 입자들로 붕괴할 수 있고 남는 질량이 생긴 입자들의 운동에너지가 된다고 설명한다. 이 항목의 (4)가 그 나뉨을 식으로 적은 것이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 민코프스키 형식 $\eta$와 $q$는 [[minkowski-form|민코프스키 공간]], $u^{\perp}$은 [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]], 4-속도는 [[inertial-observer|관성 관찰자와 4-속도]]의 것이다. 4-운동량, 질량, 붕괴, 에너지 $E_u$, 운동량 $R_u$, 운동에너지 $T_u$는 [[four-momentum|4-운동량, 에너지와 질량]]의 것이다.

$M > 0$이고 $u$가 4-속도이며 $P = Mu$라 하자. $m_1, m_2 \ge 0$은 실수이다. $P$가 질량이 $m_1$, $m_2$인 두 입자의 4-운동량 $P_1$, $P_2$로 바뀌는 붕괴, 곧 $P = P_1 + P_2$인 것을 생각한다.
$$
\begin{aligned}
\lambda &= \bigl(M^2 - (m_1 + m_2)^2\bigr) \\
&\quad \cdot \bigl(M^2 - (m_1 - m_2)^2\bigr)
\end{aligned}
$$
으로 둔다.

1. (일어날 조건) 이런 붕괴가 있는 것은 정확히 다음 둘 가운데 하나가 성립할 때이다.
   - (i) $M > m_1 + m_2$이다.
   - (ii) $M = m_1 + m_2$이고 $m_1 > 0$, $m_2 > 0$이다.
2. (에너지와 운동량의 크기) 이런 붕괴에서
   $$
   \begin{aligned}
   E_u(P_1) &= \frac{M^2 + m_1^2 - m_2^2}{2M}, \\
   E_u(P_2) &= \frac{M^2 + m_2^2 - m_1^2}{2M}
   \end{aligned}
   $$
   이고 $R_u(P_2) = -R_u(P_1)$이다. 또 $\lambda \ge 0$이고
   $$
   \sqrt{q(R_u(P_1))} = \frac{\sqrt{\lambda}}{2M}
   $$
   이다.
3. (방향은 마음대로) (2)의 두 에너지를 $E_1$, $E_2$로, $\sqrt{\lambda}/(2M)$을 $\kappa$로 쓰자.
   - (i) $M > m_1 + m_2$이면 $\kappa > 0$이다. $w \in u^{\perp}$이고 $q(w) = 1$이면
     $$
     \begin{aligned}
     P_1 &= E_1u + \kappa w, \\
     P_2 &= E_2u - \kappa w
     \end{aligned}
     $$
     는 이런 붕괴이다. 이런 붕괴는 모두 꼭 하나의 $w$로 이렇게 쓰인다.
   - (ii) $M = m_1 + m_2$이고 $m_1, m_2 > 0$이면 이런 붕괴는 $P_1 = m_1u$, $P_2 = m_2u$뿐이다.
4. (운동에너지의 나뉨) 이런 붕괴에서 $\Delta = M - m_1 - m_2$라 하면
   $$
   \begin{aligned}
   T_u(P_1) &= \frac{\Delta\,(M - m_1 + m_2)}{2M}, \\
   T_u(P_2) &= \frac{\Delta\,(M + m_1 - m_2)}{2M}
   \end{aligned}
   $$
   이고 둘의 합은 $\Delta$이다. 따라서 $\Delta > 0$이고 $m_1 > m_2$이면 $T_u(P_1) < T_u(P_2)$이다.
5. (여러 입자로의 붕괴) $N \ge 2$가 정수이고 $m_1, \dots, m_N \ge 0$이라 하자. $P = P_1 + \cdots + P_N$이고 각 $P_j$의 질량이 $m_j$인 4-운동량 $P_1, \dots, P_N$이 있는 것은 정확히 다음 둘 가운데 하나가 성립할 때이다.
   - (i) $M > m_1 + \cdots + m_N$이다.
   - (ii) $M = m_1 + \cdots + m_N$이고 $m_1, \dots, m_N$이 모두 양수이다. 이때 그런 $P_1, \dots, P_N$은 $P_j = m_ju$뿐이다.
:::

:::english
Let $n$ be a natural number. The Minkowski form $\eta$ on $\mathbb{R}^{1+n}$, $q$, $u^{\perp}$ and four-velocities are as in the earlier items. Four-momenta, masses, decays, the energy $E_u$, the momentum $R_u$ and the kinetic energy $T_u$ are as in "Four-Momentum, Energy and Mass".

Let $M > 0$, let $u$ be a four-velocity and let $P = Mu$. Let $m_1, m_2 \ge 0$ be real numbers. We consider the decays of $P$ into the four-momenta $P_1$, $P_2$ of two particles of masses $m_1$, $m_2$, that is, $P = P_1 + P_2$. Put
$$
\begin{aligned}
\lambda &= \bigl(M^2 - (m_1 + m_2)^2\bigr) \\
&\quad \cdot \bigl(M^2 - (m_1 - m_2)^2\bigr).
\end{aligned}
$$

1. (When it is possible) Such a decay exists exactly when one of the following two holds.
   - (i) $M > m_1 + m_2$.
   - (ii) $M = m_1 + m_2$ and $m_1 > 0$, $m_2 > 0$.
2. (Energies and the size of the momentum) In such a decay
   $$
   \begin{aligned}
   E_u(P_1) &= \frac{M^2 + m_1^2 - m_2^2}{2M}, \\
   E_u(P_2) &= \frac{M^2 + m_2^2 - m_1^2}{2M}
   \end{aligned}
   $$
   and $R_u(P_2) = -R_u(P_1)$. Moreover $\lambda \ge 0$ and
   $$
   \sqrt{q(R_u(P_1))} = \frac{\sqrt{\lambda}}{2M}.
   $$
3. (The direction is arbitrary) Write $E_1$, $E_2$ for the two energies in (2) and $\kappa$ for $\sqrt{\lambda}/(2M)$.
   - (i) If $M > m_1 + m_2$, then $\kappa > 0$. If $w \in u^{\perp}$ and $q(w) = 1$, then
     $$
     \begin{aligned}
     P_1 &= E_1u + \kappa w, \\
     P_2 &= E_2u - \kappa w
     \end{aligned}
     $$
     is such a decay. Every such decay is written in this way with exactly one $w$.
   - (ii) If $M = m_1 + m_2$ and $m_1, m_2 > 0$, the only such decay is $P_1 = m_1u$, $P_2 = m_2u$.
4. (How the kinetic energy is shared) In such a decay, with $\Delta = M - m_1 - m_2$,
   $$
   \begin{aligned}
   T_u(P_1) &= \frac{\Delta\,(M - m_1 + m_2)}{2M}, \\
   T_u(P_2) &= \frac{\Delta\,(M + m_1 - m_2)}{2M},
   \end{aligned}
   $$
   and their sum is $\Delta$. Hence if $\Delta > 0$ and $m_1 > m_2$, then $T_u(P_1) < T_u(P_2)$.
5. (Decay into several particles) Let $N \ge 2$ be an integer and $m_1, \dots, m_N \ge 0$. Four-momenta $P_1, \dots, P_N$ with $P = P_1 + \cdots + P_N$ such that each $P_j$ has mass $m_j$ exist exactly when one of the following two holds.
   - (i) $M > m_1 + \cdots + m_N$.
   - (ii) $M = m_1 + \cdots + m_N$ and $m_1, \dots, m_N$ are all positive. In this case the only such $P_1, \dots, P_N$ are $P_j = m_ju$.
:::

## 직관

멈추어 있던 입자가 둘로 나뉘면 둘은 서로 반대쪽으로 나갑니다. 처음 운동량이 $0$이었으니 둘의 운동량은 서로 지워야 합니다. 얼마나 빠르게 나가는지도 마음대로가 아닙니다. 나가는 운동량의 크기가 커질수록 두 에너지의 합도 커지므로, 합이 꼭 $M$이 되는 크기는 하나뿐입니다. 남은 자유는 방향입니다.

질량의 합이 줄어든 만큼 $\Delta$가 운동에너지가 됩니다. 두 입자의 질량이 다르면 이것을 똑같이 나누지 않고, 가벼운 쪽이 더 많이 가져갑니다. 같은 크기의 운동량으로 서로 밀치면 가벼운 쪽이 빠르게 튀어 나가는 것과 같습니다.

경계 $M = m_1 + m_2$에서는 운동에너지로 쓸 것이 없어 둘이 제자리에 남습니다. 한쪽이 광자이면 이것이 되지 않습니다. 광자는 멈추어 있을 수 없고 에너지가 $0$인 광자도 없기 때문입니다.

둘이 아니라 셋 이상으로 나뉘면 에너지가 질량만으로 정해지지는 않을 수 있습니다. 그래도 일어날 조건은 같은 꼴입니다. 둘로 나누고, 그 가운데 하나를 다시 둘로 나누는 일을 되풀이하면 되기 때문입니다.

## 증명

:::idea
$P_2 = P - P_1$의 양변의 $q$를 견주면 에너지가 나온다. 거꾸로 그 에너지와 운동량의 크기로 벡터를 만들면 조건을 모두 만족한다. 여러 입자의 경우는 앞의 $N - 1$개를 한 덩어리로 묶어 귀납법을 쓴다.
:::

:::hint
$q(P - P_1) = q(P) - 2\eta(P, P_1) + q(P_1)$이고 $\eta(P, P_1) = -M E_u(P_1)$입니다.
:::

:::hint
$(M^2 + m_1^2 - m_2^2)^2 - 4M^2m_1^2$을 인수분해해 보세요.
:::

:::hint
여러 입자로 나눌 때에는 $m_1 + \cdots + m_{N-1}$과 $M - m_N$ 사이의 수 하나를 덩어리의 질량으로 고릅니다.
:::

:::proof
"운동량의 ($k$)"는 [[four-momentum|4-운동량, 에너지와 질량]], "불변질량의 ($k$)"는 [[invariant-mass|불변질량과 질량중심계]]의 번호이다. $P = Mu$는 질량이 $M$인 입자의 4-운동량이다.

**계산.** 제곱의 차를 두 번 인수분해하면
$$
\begin{aligned}
&(M^2 + m_1^2 - m_2^2)^2 - 4M^2m_1^2 \\
&= \bigl((M - m_1)^2 - m_2^2\bigr) \\
&\quad \cdot \bigl((M + m_1)^2 - m_2^2\bigr) \\
&= (M - m_1 - m_2)(M - m_1 + m_2) \\
&\quad \cdot (M + m_1 - m_2)(M + m_1 + m_2)
\end{aligned}
$$
이고, 마지막 식의 첫째와 넷째, 둘째와 셋째를 묶으면 이것은 $\lambda$이다. $\lambda$는 $m_1$과 $m_2$를 바꾸어도 같다. 이 등식을 (가)라 하자.

**(2)의 증명.** $P = P_1 + P_2$라 하자. $\eta(P, P_1) = M\eta(u, P_1) = -ME_u(P_1)$이므로 [[minkowski-form|민코프스키 공간]]의 (3)에 의해
$$
\begin{aligned}
-m_2^2 &= q(P - P_1) \\
&= -M^2 + 2ME_u(P_1) - m_1^2
\end{aligned}
$$
이고 첫째 에너지의 식이 나온다. $P_1$과 $P_2$를 바꾸면 둘째 식이 나온다. $R_u(P_1) + R_u(P_2) = R_u(P) = 0$이다. 운동량의 (1)과 (가)에 의해
$$
q(R_u(P_1)) = E_u(P_1)^2 - m_1^2 = \frac{\lambda}{4M^2}
$$
이다. 왼쪽은 $0$ 이상이므로 $\lambda \ge 0$이고 마지막 식이 나온다.

**(1)에서 조건이 필요하다는 것.** $P = P_1 + P_2$이면 $P_1, P_2$의 불변질량은 $M$이다. 불변질량의 (1)에 의해 $M \ge m_1 + m_2$이고, 등호이면 $P_2 = cP_1$인 $c > 0$이 있다. 이때 $P = (1 + c)P_1$은 시간꼴이므로 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]]의 (3)에 의해 $P_1$과 $P_2$도 시간꼴이고 $m_1, m_2 > 0$이다.

**(3)의 증명과 (1)에서 조건이 충분하다는 것.** (i) $M > m_1 + m_2$라 하자. $m_1, m_2 \ge 0$이므로 $|m_1 - m_2| \le m_1 + m_2 < M$이고 $\lambda > 0$, $\kappa > 0$이다. $M > m_1$이고 $M > m_2$이므로 $E_1 > 0$이고 $E_2 > 0$이다. 또 $E_1 + E_2 = M$이다. (가)에 의해 $E_1^2 - \kappa^2 = m_1^2$이고, $m_1$과 $m_2$를 바꾸면 $E_2^2 - \kappa^2 = m_2^2$이다.

$w \in u^{\perp}$이고 $q(w) = 1$이라 하자. $q(\kappa w) = \kappa^2 > 0$이므로 $\kappa w \ne 0$이고, 운동량의 (1)의 거꾸로에 의해 $P_1 = E_1u + \kappa w$와 $P_2 = E_2u - \kappa w$는 질량이 $m_1$, $m_2$인 입자의 4-운동량이다. 합은 $Mu = P$이다. 부분공간 항목의 (4)에 의해 $u^{\perp}$은 차원이 $n \ge 1$인 공간꼴 부분공간이므로 $u^{\perp}$의 영이 아닌 벡터를 $\sqrt{q}$의 값으로 나누면 이런 $w$가 나온다. 그러므로 붕괴가 있다. 거꾸로 이런 붕괴이면 (2)에 의해 $E_u(P_1) = E_1$이고 $R_u(P_1)$은 $q$의 값이 $\kappa^2$인 $u^{\perp}$의 원소이므로, $w = R_u(P_1)/\kappa$로 쓰이고 이 $w$뿐이다.

(ii) $M = m_1 + m_2$이고 $m_1, m_2 > 0$이면 $m_1u$와 $m_2u$는 4-운동량이고 합은 $P$이다. 거꾸로 이런 붕괴이면 $\lambda = 0$이므로 (2)에 의해 $q(R_u(P_1)) = 0$이고, [[inertial-observer|관성 관찰자와 4-속도]]의 (1)의 (ii)에 의해 $R_u(P_1) = 0$이다. 운동량의 (1)에 의해 $P_1 = m_1u$이고 $P_2 = P - P_1 = m_2u$이다.

**(4)의 증명.** (2)에 의해
$$
T_u(P_1) = \frac{(M - m_1)^2 - m_2^2}{2M}
$$
이고 분자를 인수분해하면 첫 식이다. $m_1$과 $m_2$를 바꾸면 둘째 식이다. 괄호의 합이 $2M$이므로 두 식의 합은 $\Delta$이다. $m_1 > m_2$이면 $M - m_1 + m_2 < M + m_1 - m_2$이다.

**(5)의 증명.** 먼저 그런 $P_1, \dots, P_N$이 있다고 하자. 불변질량의 (1)에 의해 $M \ge m_1 + \cdots + m_N$이고, 등호이면 모든 $P_j$가 $P_1$의 양수배이다. 이때 $P$도 $P_1$의 양수배이므로 모든 $P_j$는 $P$의 양수배, 곧 $c_j > 0$인 $c_ju$ 꼴이다. 그 질량은 $c_j$이므로 $P_j = m_ju$이고 $m_j > 0$이다. 이것으로 조건이 필요하다는 것과 (ii)의 마지막 문장이 나온다. (ii)의 조건이 성립하면 $P_j = m_ju$가 그런 4-운동량이다.

$M > m_1 + \cdots + m_N$이면 있다는 것을 $N$에 대한 [[mathematical-induction|귀납법]]으로, 모든 $M > 0$과 4-속도 $u$에 대해 한꺼번에 보인다. $N = 2$이면 (1)이다. $N \ge 3$이고 $N - 1$일 때 성립한다고 하자. $s = m_1 + \cdots + m_{N-1}$이라 하면 $s < M - m_N$이다.
$$
M' = \frac{1}{2}(s + M - m_N)
$$
이라 하면 $0 \le s < M' < M - m_N$이다. $M > M' + m_N$이므로 (1)에 의해 $P = P' + P_N$이고 질량이 차례로 $M'$, $m_N$인 4-운동량 $P'$, $P_N$이 있다. $M' > 0$이므로 운동량의 (2)에 의해 $P' = M'u'$인 4-속도 $u'$이 있고, $M' > s$이므로 가정에 의해 $P' = P_1 + \cdots + P_{N-1}$이고 질량이 $m_1, \dots, m_{N-1}$인 4-운동량이 있다.
:::

## 예시와 반례

:::example[질량이 28인 입자가 5와 9로]
$M = 28$, $m_1 = 5$, $m_2 = 9$라 합시다(예시로 잡은 수입니다). 처음 입자와 함께 움직이는 관찰자가 재는 에너지는
$$
\begin{aligned}
E_1 &= \tfrac{784 + 25 - 81}{56} = 13, \\
E_2 &= \tfrac{784 + 81 - 25}{56} = 15
\end{aligned}
$$
이고, 운동량의 크기는 둘 다 $12$입니다. $13^2 - 12^2 = 5^2$이고 $15^2 - 12^2 = 9^2$입니다.

줄어든 질량은 $\Delta = 14$이고 운동에너지는 $8$과 $6$입니다. 가벼운 쪽이 더 많이 가져갑니다.
:::

:::example[움직이는 입자가 광자 둘로]
질량이 $4$인 입자가 광자 둘로 바뀌면, 함께 움직이는 관찰자에게는 (2)에 의해 두 광자의 에너지가 모두 $2$입니다. $n = 1$이고 $P = (5, 3)$이면 $(5, 3) = (4, 4) + (1, -1)$입니다. 표준 관찰자에게는 앞으로 가는 광자의 에너지가 $4$, 뒤로 가는 광자의 에너지가 $1$입니다. 에너지가 세 질량만으로 정해진다는 말은 $u$가 재는 값에 대한 것입니다.
:::

:::counterexample[한쪽이 광자이면 경계에서 일어나지 않는다]
$M = m_1 = 3$이고 $m_2 = 0$이면 $M = m_1 + m_2$이지만 붕괴는 없습니다. (2)의 식에 넣으면 $E_2 = 0$이 되어 둘째 입자의 4-운동량이 영벡터여야 하는데, 영벡터는 4-운동량이 아닙니다. 질량을 그대로 둔 채 광자를 낼 수 없다는 말과 같습니다.
:::

:::counterexample[셋으로 나뉘면 에너지가 정해지지 않을 수 있다]
$n = 1$에서 질량이 $6$인 $P = (6, 0)$이 광자 셋으로 바뀌는 방법에는
$$
\begin{aligned}
&(3, 3) + (\tfrac{3}{2}, -\tfrac{3}{2}) + (\tfrac{3}{2}, -\tfrac{3}{2}), \\
&(3, 3) + (1, -1) + (2, -2)
\end{aligned}
$$
가 있습니다. 둘째 광자의 에너지가 $\frac{3}{2}$일 수도 $1$일 수도 있습니다.
:::

## 확인 질문

:::check[질량이 10인 입자가 질량이 3인 입자 둘로 바뀌면, 처음 입자와 함께 움직이는 관찰자가 재는 두 입자의 속력은 얼마인가?]
에너지는 둘 다 $5$이고 운동량의 크기는 $\sqrt{25 - 9} = 4$이므로 속력은 $\frac{4}{5}$입니다.
:::

:::check[$n = 1$이면 (3)의 방향은 몇 가지인가?]
$u^{\perp}$이 1차원이므로 $q(w) = 1$인 $w$는 서로 부호가 반대인 둘입니다. 첫째 입자가 어느 쪽으로 나가는지만 고를 수 있습니다.
:::
