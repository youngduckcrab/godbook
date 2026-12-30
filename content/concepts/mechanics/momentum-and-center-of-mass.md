---
title: 운동량과 질량중심
title_en: Momentum and Center of Mass
aliases: [운동량 보존, 총운동량, 질량중심의 운동, 쾨니히 정리, 작용과 반작용, 내력과 외력, linear momentum, center of mass, conservation of momentum, König's theorem, action and reaction]
kind: theorem
field: mechanics
msc: ["70F10", "70H33"]
level: undergrad
summary: 질점끼리 주고받는 힘이 짝마다 크기가 같고 방향이 반대이면 그 힘은 질량중심의 운동에 나타나지 않는다. 바깥에서 오는 힘의 합이 0이면 운동량이 일정하고 질량중심은 일정한 속도로 움직인다. 운동에너지는 질량중심의 몫과 질량중심에 대한 몫으로 나뉜다.
requires: [open-set-in-metric-space, newton-equation-of-motion, continuously-differentiable-map, finite-sums-in-a-ring, curves-and-mean-value-inequality, finite-double-sum-of-reals, derivative-and-monotonicity, chain-rule-along-a-curve, continuous-partials-imply-differentiable]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "1.2.2 소절, 식 (1.25)–(1.27) (p.30); 1.3절, Example 1.3 (p.37)"
    checked: original
    note: "출처는 질점의 자리의 차만의 함수인 퍼텐셜과 질점마다의 바깥 퍼텐셜로 이루어진 라그랑지언에서 질량중심의 운동방정식 (1.27)을 얻고, Example 1.3에서는 두 질점의 라그랑지언이 질량중심의 좌표에 따라 달라지지 않는다는 것에서 운동량의 보존을 얻는다. 이 항목은 뉴턴 방정식에서 출발해 힘이 퍼텐셜에서 나오지 않는 경우와 속도에 따라 달라지는 경우도 다룬다. (4)는 평행이동 불변이 힘의 합에 주는 조건을 미분으로 바로 얻는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 출처 메모 두 곳과 각속도의 이름, 설명 글의 일반 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$은 자연수, $m_1, \dots, m_n$은 양수, $Q$는 $\mathbb{R}^{3n}$의 [[open-set-in-metric-space|열린집합]]이다. 질량이 $m_1, \dots, m_n$인 질점계의 운동방정식과 그 해, 상태공간 $Q \frown \mathbb{R}^{3n}$, 자리 $a = a_1 \frown \cdots \frown a_n$의 $i$번째 자리 $a_i \in \mathbb{R}^3$은 [[newton-equation-of-motion|뉴턴 방정식과 상태공간]]의 것이다. 힘 $F : Q \frown \mathbb{R}^{3n} \to \mathbb{R}^{3n}$은 [[continuously-differentiable-map|연속미분가능]]하고, $i$번째 질점에 작용하는 힘은 $F_i$이다. $\mathbb{R}^3$의 벡터의 합 $\sum$은 [[finite-sums-in-a-ring|환의 유한 합]]의 (10)의 것이다.

**질량중심과 운동량.** $m = \sum_{i=1}^{n} m_i$라 하고, $a$, $b \in \mathbb{R}^{3n}$에 대하여
$$
\begin{aligned}
\mathbf{c}(a) &= \frac{1}{m}\sum_{i=1}^{n} m_ia_i, \\
\mathbf{P}(b) &= \sum_{i=1}^{n} m_ib_i
\end{aligned}
$$
로 정한다. $\mathbf{c}(a)$를 자리 $a$의 **질량중심**(center of mass), $\mathbf{P}(b)$를 속도 $b$의 **운동량**(momentum)이라 한다. $y$가 운동방정식의 해이면 $c(t) = \mathbf{c}(y(t))$, $P(t) = \mathbf{P}(y'(t))$로 쓴다.

**내력과 외력.** $i$, $j \in \{1, \dots, n\}$마다 사상 $f_{ij}$, $g_i : Q \frown \mathbb{R}^{3n} \to \mathbb{R}^3$이 있어 $f_{ij} = -f_{ji}$이고
$$
F_i = \sum_{j=1}^{n} f_{ij} + g_i
$$
일 때, 이것을 $F$의 **내력과 외력으로의 분해**라 한다. $f_{ij}$는 $j$번째 질점이 $i$번째 질점에 주는 **내력**(internal force), $g_i$는 $i$번째 질점에 작용하는 **외력**(external force)이다. $f_{ij} = -f_{ji}$에서 $f_{ii} = 0$이다.

다음이 성립한다.

1. (질량중심의 운동) $y : I \to \mathbb{R}^{3n}$이 해이면 $c$는 두 번 미분가능하고 $P = mc'$이며
   $$
   P' = mc'' = \sum_{i=1}^{n} F_i(y, y')
   $$
   이다. $F$가 내력과 외력으로 분해되면 $\sum_{i=1}^{n} F_i = \sum_{i=1}^{n} g_i$이므로 이 식의 오른쪽은 외력의 합 $\sum_{i=1}^{n} g_i(y, y')$이다.
2. (운동량의 보존) 상태공간의 모든 점에서 $\sum_{i=1}^{n} F_i = 0$이면, 해마다 $P$는 상수이고 $t_0$, $t \in I$에서
   $$
   c(t) = c(t_0) + (t - t_0)\frac{1}{m}P
   $$
   이다. 외력이 모두 $0$인 분해가 있으면 이 조건이 성립한다.
3. (질량중심에 대한 분해) $u_1, \dots, u_n \in \mathbb{R}^3$이고 $\bar{u} = \frac{1}{m}\sum_{i=1}^{n} m_iu_i$라 하자.
   - (i) $\sum_{i=1}^{n} m_i(u_i - \bar{u}) = 0$이다.
   - (ii) 모든 $p \in \mathbb{R}^3$에서
     $$
     \begin{aligned}
     &\sum_{i=1}^{n} m_i\lVert u_i - p \rVert^2 \\
     &= m\lVert \bar{u} - p \rVert^2 \\
     &\quad + \sum_{i=1}^{n} m_i\lVert u_i - \bar{u} \rVert^2
     \end{aligned}
     $$
     이다.
   - (iii) (쾨니히 정리) 해 $y$를 따라 운동에너지는
     $$
     \begin{aligned}
     &\frac{1}{2}\sum_{i=1}^{n} m_i\lVert y_i' \rVert^2 \\
     &= \frac{1}{2}m\lVert c' \rVert^2 \\
     &\quad + \frac{1}{2}\sum_{i=1}^{n} m_i\lVert y_i' - c' \rVert^2
     \end{aligned}
     $$
     이다.
4. (평행이동에 불변인 퍼텐셜 에너지) $W : Q \to \mathbb{R}$가 연속미분가능하다고 하고, $\operatorname{grad} W(a)$의 $i$번째 자리를 $\operatorname{grad}_i W(a) \in \mathbb{R}^3$으로 쓴다. $s \in \mathbb{R}^3$에 대하여 $\hat{s} = s \frown \cdots \frown s \in \mathbb{R}^{3n}$이라 하자. $a \in Q$, $s \in \mathbb{R}^3$, $a + \hat{s} \in Q$이면 언제나 $W(a + \hat{s}) = W(a)$라 하자. 그러면 모든 $a \in Q$에서 $\sum_{i=1}^{n} \operatorname{grad}_i W(a) = 0$이다. 따라서 $W$가 두 번 연속미분가능하고 $F(a, b) = -\operatorname{grad} W(a)$이면 (2)의 결론이 성립한다.
:::

:::english
Let $n$ be a natural number, $m_1, \dots, m_n > 0$ and $Q \subseteq \mathbb{R}^{3n}$ open. The equation of motion of a system of point masses with these masses, its solutions, the phase space $Q \frown \mathbb{R}^{3n}$ and the positions $a_i \in \mathbb{R}^3$ of $a = a_1 \frown \cdots \frown a_n$ are those of the item on Newton's equation. The force $F : Q \frown \mathbb{R}^{3n} \to \mathbb{R}^{3n}$ is continuously differentiable, and $F_i$ is the force on the $i$th point mass.

**Center of mass and momentum.** Let $m = \sum_i m_i$ and, for $a, b \in \mathbb{R}^{3n}$, let $\mathbf{c}(a) = \frac{1}{m}\sum_i m_ia_i$ be the center of mass of the position $a$ and $\mathbf{P}(b) = \sum_i m_ib_i$ the momentum of the velocity $b$. For a solution $y$ write $c(t) = \mathbf{c}(y(t))$ and $P(t) = \mathbf{P}(y'(t))$.

**Internal and external forces.** If there are maps $f_{ij}, g_i : Q \frown \mathbb{R}^{3n} \to \mathbb{R}^3$ with $f_{ij} = -f_{ji}$ and $F_i = \sum_j f_{ij} + g_i$, this is called a decomposition of $F$ into internal and external forces. Here $f_{ij}$ is the internal force exerted by the $j$th point mass on the $i$th, and $g_i$ is the external force on the $i$th. From $f_{ij} = -f_{ji}$ we get $f_{ii} = 0$.

The following hold.

1. (Motion of the center of mass) If $y : I \to \mathbb{R}^{3n}$ is a solution, then $c$ is twice differentiable, $P = mc'$ and $P' = mc'' = \sum_i F_i(y, y')$. If $F$ is decomposed into internal and external forces then $\sum_i F_i = \sum_i g_i$, so the right-hand side is the sum $\sum_i g_i(y, y')$ of the external forces.
2. (Conservation of momentum) If $\sum_i F_i = 0$ at every point of the phase space, then for every solution $P$ is constant and $c(t) = c(t_0) + (t - t_0)\frac{1}{m}P$ for $t_0, t \in I$. The condition holds if there is a decomposition whose external forces all vanish.
3. (Decomposition about the center of mass) Let $u_1, \dots, u_n \in \mathbb{R}^3$ and $\bar{u} = \frac{1}{m}\sum_i m_iu_i$. (i) $\sum_i m_i(u_i - \bar{u}) = 0$. (ii) For all $p \in \mathbb{R}^3$, $\sum_i m_i\lVert u_i - p \rVert^2 = m\lVert \bar{u} - p \rVert^2 + \sum_i m_i\lVert u_i - \bar{u} \rVert^2$. (iii) (König's theorem) Along a solution $y$ the kinetic energy is $\frac{1}{2}\sum_i m_i\lVert y_i' \rVert^2 = \frac{1}{2}m\lVert c' \rVert^2 + \frac{1}{2}\sum_i m_i\lVert y_i' - c' \rVert^2$.
4. (Translation-invariant potential energy) Let $W : Q \to \mathbb{R}$ be continuously differentiable and write $\operatorname{grad}_i W(a) \in \mathbb{R}^3$ for the $i$th position of $\operatorname{grad} W(a)$. For $s \in \mathbb{R}^3$ let $\hat{s} = s \frown \cdots \frown s \in \mathbb{R}^{3n}$. Suppose $W(a + \hat{s}) = W(a)$ whenever $a \in Q$, $s \in \mathbb{R}^3$ and $a + \hat{s} \in Q$. Then $\sum_i \operatorname{grad}_i W(a) = 0$ for all $a \in Q$. Hence, if $W$ is twice continuously differentiable and $F(a, b) = -\operatorname{grad} W(a)$, the conclusion of (2) holds.
:::

## 직관

얼음판 위의 두 사람이 서로 밀면 둘은 반대쪽으로 미끄러집니다. 미는 힘이 아무리 복잡하게 변해도, 한 사람이 받는 힘과 다른 사람이 받는 힘은 합이 $0$입니다. 그래서 질량으로 무게를 준 평균 자리인 질량중심은 두 사람이 무엇을 하든 처음 속도 그대로 움직입니다. (1)은 이것을 질점이 몇 개든 말해 줍니다. 복잡한 내력을 하나도 몰라도 질량중심의 운동은 외력의 합만으로 정해집니다. 다만 외력 $g_i$가 질점마다의 자리에 따라 달라지면 그 합은 질량중심의 자리만으로 정해지지 않으므로, (1)의 식 하나로 $c$를 구할 수 있는 것은 아닙니다.

(3)은 자리를 질량중심의 자리와 거기서 잰 자리로 나누어 적을 때 섞인 항이 사라진다는 것입니다. 질량중심에서 잰 자리의 무게 평균이 $0$이기 때문입니다. 운동에너지에 쓰면 계 전체가 함께 움직이는 몫과 질량중심 둘레에서 흩어져 움직이는 몫이 따로 더해집니다. (ii)는 $\bar{u}$가 무게를 준 제곱거리의 합을 가장 작게 하는 점이라는 것도 말해 줍니다.

(4)는 보존량이 생기는 까닭을 다르게 봅니다. 모든 질점을 한꺼번에 옮겨도 퍼텐셜 에너지가 그대로이면, 그 방향으로는 힘의 합이 없습니다. 힘을 짝마다 나누어 적지 않아도 대칭만으로 운동량의 보존이 나옵니다.

## 증명

:::idea
질점마다의 방정식을 모두 더한다. 내력의 이중 합은 첨자의 두 이름을 서로 바꾸면 부호만 바뀌므로 $0$이다. (3)은 $u_i - p = (u_i - \bar{u}) + (\bar{u} - p)$를 제곱해 더하고 (i)로 섞인 항을 없앤다. (4)는 $W(a + \tau\hat{s})$가 $\tau = 0$ 가까이에서 상수라는 것을 미분한다.
:::

:::hint
$\sum_{i}\sum_{j} f_{ij}$에서 $f_{ij} = -f_{ji}$를 넣고 합의 순서를 바꾸어 보라.
:::

:::proof
"뉴턴 (5)"는 [[newton-equation-of-motion|뉴턴 방정식과 상태공간]]의 (5), "합 (n)"은 [[finite-sums-in-a-ring|환의 유한 합]]의 번호이다. $\mathbb{R}^3$의 한 성분을 읽는 것과 실수를 곱하는 것, 한 벡터와의 내적은 덧셈을 보존하므로 합 (7)에 의해 합의 기호와 바꿀 수 있다.

**(1)** 뉴턴 (5)에 의해 $y_i$는 두 번 미분가능하고 $m_iy_i'' = F_i(y, y')$이다. [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)을 되풀이해 쓰면 $c$는 두 번 미분가능하고 $mc' = \sum_i m_iy_i' = P$, $mc'' = \sum_i m_iy_i'' = \sum_i F_i(y, y')$이다. 분해가 있으면 $S = \sum_i\sum_j f_{ij}$는 성분마다 [[finite-double-sum-of-reals|실수의 이중 합]]의 (1)에 의해
$$
\begin{aligned}
S &= \sum_{i=1}^{n}\sum_{j=1}^{n} (-f_{ji}) \\
&= -\sum_{j=1}^{n}\sum_{i=1}^{n} f_{ji} = -S
\end{aligned}
$$
이다. 마지막 등호는 첨자의 이름을 바꾼 것이다. 따라서 $S = 0$이고 $\sum_i F_i = S + \sum_i g_i = \sum_i g_i$이다.

**(2)** (1)에 의해 $P' = 0$이므로 $P$의 성분은 모두 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 상수이다. $c(t) - (t - t_0)m^{-1}P$의 도함수는 $c'(t) - m^{-1}P = 0$이므로 이 곡선도 상수이고 $t = t_0$에서의 값은 $c(t_0)$이다. 외력이 모두 $0$이면 (1)의 뒷부분에 의해 $\sum_i F_i = 0$이다.

**(3)** (i) $\sum_i m_i(u_i - \bar{u}) = \sum_i m_iu_i - m\bar{u} = 0$이다. (ii) $u_i - p = (u_i - \bar{u}) + (\bar{u} - p)$이므로
$$
\begin{aligned}
&\lVert u_i - p \rVert^2 \\
&= \lVert u_i - \bar{u} \rVert^2 + \lVert \bar{u} - p \rVert^2 \\
&\quad + 2\langle u_i - \bar{u}, \bar{u} - p \rangle
\end{aligned}
$$
이다. $m_i$를 곱해 더하면 마지막 항의 합은 $2\langle \sum_i m_i(u_i - \bar{u}), \bar{u} - p \rangle$이고 (i)에 의해 $0$이다. (iii) $t$를 고정하고 $u_i = y_i'(t)$, $p = 0$으로 (ii)를 쓴다. (1)에 의해 $\bar{u} = m^{-1}P(t) = c'(t)$이다. 왼쪽의 반이 운동에너지인 것은 뉴턴 (5)의 둘째 식이다.

**(4)** $a \in Q$, $s \in \mathbb{R}^3$이라 하자. $Q$가 열린집합이므로 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (3)에 의해 양수 $r$가 있어 $|\tau| < r$이면 $a + \tau\hat{s} \in Q$이고, $\tau$에서의 값이 $W(a + \tau\hat{s})$인 함수의 $0$에서의 미분계수는 $\langle \operatorname{grad} W(a), \hat{s} \rangle$이다($W$의 $a$에서의 벡터가 $\operatorname{grad} W(a)$인 것은 [[continuous-partials-imply-differentiable|편도함수가 연속이면 미분가능]]의 (1)). $\tau\hat{s} = \widehat{\tau s}$이므로 가정에 의해 이 함수는 상수 $W(a)$이다. 따라서 뉴턴 (5)의 첫째 식에 의해
$$
\begin{aligned}
0 &= \langle \operatorname{grad} W(a), \hat{s} \rangle \\
&= \sum_{i=1}^{n} \langle \operatorname{grad}_i W(a), s \rangle \\
&= \Bigl\langle \sum_{i=1}^{n} \operatorname{grad}_i W(a), s \Bigr\rangle
\end{aligned}
$$
이다. $s$로 $\sum_i \operatorname{grad}_i W(a)$ 자신을 넣으면 그 노름이 $0$이므로 합은 $0$이다. $F = -\operatorname{grad} W$이면 $\sum_i F_i = -\sum_i \operatorname{grad}_i W = 0$이고, $W$가 두 번 연속미분가능하면 $F$는 연속미분가능하므로 (2)를 쓸 수 있다.
:::

## 예시와 반례

:::example[서로 끌어당기는 질점들]
$\gamma$가 양수이고 $Q$가 $i \ne j$일 때 $a_i \ne a_j$인 $a$ 전체의 집합이라 합시다. $i \ne j$이면
$$
f_{ij}(a, b) = -\gamma m_im_j\frac{a_i - a_j}{\lVert a_i - a_j \rVert^3}
$$
이고 $f_{ii} = 0$이라 합시다. $i$와 $j$를 바꾸면 $a_i - a_j$의 부호만 바뀌므로 $f_{ij} = -f_{ji}$입니다. 외력이 없으므로 (2)에 의해, 질점들이 서로를 어떻게 끌어당기며 돌든 질량중심은 일정한 속도로 움직입니다.
:::

:::example[고른 외력을 받는 질점계]
$g \in \mathbb{R}^3$이고 외력이 $g_i = m_ig$이면 외력의 합은 $mg$이므로 (1)에서 $c'' = g$입니다. 내력이 무엇이든 질량중심은 $c(t) = c(0) + tc'(0) + \tfrac{1}{2}t^2g$를 따라 움직입니다. $n = 1$이면 질량중심은 질점 자신이고 내력은 없습니다.
:::

:::counterexample[한쪽만 작용하는 힘]
$n = 2$, $m_1 = m_2 = 1$, $Q = \mathbb{R}^6$이고 $F_1(a, b) = a_2 - a_1$, $F_2 = 0$이라 합시다. 첫째 질점은 둘째 질점 쪽으로 끌리지만 둘째 질점은 아무 힘도 받지 않습니다. $y_1(t) = (\cos t)e_1$, $y_2(t) = 0$은 $y_1'' = -y_1 = y_2 - y_1$, $y_2'' = 0$이므로 해입니다. 질량중심은 $c(t) = \tfrac{1}{2}(\cos t)e_1$이고 일정한 속도로 움직이지 않습니다. $f_{12} = a_2 - a_1$, $f_{21} = 0$은 $f_{12} = -f_{21}$을 만족하지 않습니다.
:::

## 확인 질문

:::check[내력은 운동에너지도 바꾸지 못하는가?]
아닙니다. 멈춰 있던 두 질점이 서로 끌어당기면 둘 다 움직이기 시작하므로 운동에너지가 $0$에서 양수로 커집니다. (3)의 (iii)으로 보면 질량중심의 몫 $\tfrac{1}{2}m\lVert c' \rVert^2$은 그대로 $0$이고, 질량중심에 대한 몫이 커집니다. 내력이 바꾸지 못하는 것은 운동량입니다.
:::

:::check[힘의 합이 어느 한 방향으로만 $0$이면 무엇이 보존되는가?]
$e \in \mathbb{R}^3$이고 상태공간의 모든 점에서 $\langle \sum_i F_i, e \rangle = 0$이면 (1)에 의해 $\langle P, e \rangle' = 0$이므로 운동량의 $e$ 방향 성분 $\langle P, e \rangle$이 일정합니다. 이를테면 외력이 모두 $e_3$의 배수이면 $P$의 첫째, 둘째 성분이 일정합니다.
:::
