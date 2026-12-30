---
title: 라그랑주–디리클레 안정 정리
title_en: The Lagrange–Dirichlet Stability Theorem
aliases: [라그랑주-디리클레 정리, 라그랑주 안정 정리, 평형 자리, 퍼텐셜 우물, 에너지 장벽, Lagrange–Dirichlet theorem, equilibrium position, potential well, energy barrier]
kind: theorem
field: mechanics
msc: ["70H14", "70K20", "34D20"]
level: undergrad
summary: 퍼텐셜 에너지가 엄격한 극소인 자리에서는 정지한 해가 안정하다. 더 약하게, 아무리 작은 근방에서도 그 자리를 퍼텐셜 에너지가 더 높은 울타리로 둘러쌀 수 있으면 충분하고, 자유도가 하나이면 이 조건이 꼭 필요하기도 하다. 에너지가 보존되므로 점근 안정은 일어나지 않는다. 같은 논법이 다양체에 매인 운동에도 통한다.
requires: [natural-lagrangian, open-ball, equilibrium-and-stability, compact-space, second-derivative-test-in-rn, positive-definite-matrix, smooth-manifold-in-rn, constrained-motion, constraint-force-and-existence, heine-borel-in-rn, connected-subsets-of-reals, connected-space, local-extremum-and-partial-derivatives, derivative-along-solutions, intermediate-value-theorem, mean-value-theorem, periodicity-of-trigonometric-functions, local-parametrization-of-a-manifold, constrained-motion-in-local-coordinates, continuous-image-of-compact, symmetric-matrix-has-eigenvalue, newton-equation-of-motion, limits-of-exponential-logarithm-and-powers]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "4.2절, 식 (4.11), (4.12)와 앞뒤의 문단 (p.76); 4.3절, 식 (4.22)와 뒤의 문단 (p.80); 3.1.3 소절의 진자의 위상 그림 설명 (p.64)"
    checked: original
    note: "출처는 퍼텐셜 에너지의 최소에 정지한 해가 안정한 평형 상태에 해당한다고 적고(p.76), 진자에서는 위상 그림으로 맨 아래 자리의 안정과 맨 위 자리의 불안정을 설명한다(p.64). 이 항목은 안정을 상미분방정식의 뜻으로 정하고 에너지의 보존만으로 증명하며, 극소가 엄격하지 않을 때와 자유도가 하나일 때와 다양체에 매인 운동까지 진술을 넓힌다."
  - ref: teschl-ode-dynamical-systems
    loc: "6.7절 Newton's equation in one dimension, Theorem 6.16과 그 앞뒤의 문단 (p.204)"
    checked: original
    note: "출처는 변수가 하나일 때 에너지를 리아푸노프 함수로 써서 퍼텐셜 에너지의 극소가 안정임을 적고, 점근 안정일 수 없다는 것은 까닭을 묻는 말로 남긴다. Theorem 6.16은 극소라고만 적는다. 이 항목은 (2)의 (i)에서 엄격한 극소를 가정하고, (5)의 (i)에서 엄격하지 않은 극소가 불안정한 예를 든다."
  - ref: trench-differential-equations-bvp
    loc: "4.4절 Autonomous Second Order Equations, Stability and Instability Conditions 소절, book/chapters/04/4.4.tex:356–383; Exercise 4.4.23, 4.4.tex:744–778"
    checked: original
    note: "변수가 하나일 때 평형 자리의 양쪽 가까이에서 힘이 늘 평형 자리를 향하면 안정임을 에너지의 식으로 보이는 문제이다. 이 조건이면 (4)의 두 부등식이 성립한다. (4)는 힘의 부호가 거듭 바뀌는 경우까지 정하는 판정이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산과 수치 적분)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathcal{L}$은 $\mathbb{R}^n$의 열린집합 $U$에서 정의되고 질량 행렬이 $\mathsf{G}$, 퍼텐셜 에너지가 $W$인 [[natural-lagrangian|자연 라그랑지언]]이고, $E$는 그 에너지, $x' = f(x)$는 그 항목의 (4)의 1계 방정식이다. $q^* \in U$라 하자. 열린 공 $B(q^*, r)$와 닫힌 공 $C(q^*, r)$는 [[open-ball|열린 공]]의 것이다.

**평형 자리.** $\operatorname{grad} W(q^*) = 0$이면, 곧 자연 라그랑지언의 (6)에 의해 $q^* \frown 0$이 $x' = f(x)$의 평형점이면, $q^*$를 **평형 자리**(equilibrium position)라 한다. $q^* \frown 0$이 $x' = f(x)$의 평형점으로서 안정, 점근 안정, 불안정일 때([[equilibrium-and-stability|평형점과 점근 안정]]) 평형 자리 $q^*$를 각각 그렇다고 한다.

다음이 성립한다.

1. (에너지 장벽) $B$가 $\mathbb{R}^n$의 열린집합, $K$가 [[compact-space|콤팩트 집합]]이고 $B \subseteq K \subseteq U$이며, 실수 $m$이 모든 $x \in K - B$에서 $m \le W(x)$를 만족한다고 하자. $a \in B$이고 $E(a, b) < m$이면, 처음 상태가 $a \frown b$인 [[natural-lagrangian|최대 해]] $q$는 정의역이 $\mathbb{R}$이고 모든 실수 $t$에서 $q(t) \in B$이다.
2. (안정) 모든 양수 $\varepsilon$에 대하여, $q^* \in B \subseteq K \subseteq U \cap C(q^*, \varepsilon)$인 열린집합 $B$와 콤팩트 집합 $K$가 있어 모든 $x \in K - B$에서 $W(q^*) < W(x)$라 하자. 그러면 $q^*$는 안정인 평형 자리이다. 이때 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $0$에서의 처음 상태가 $q^* \frown 0$에서 $\delta$보다 가까운 모든 최대 해 $q$는 정의역이 $\mathbb{R}$이고 모든 실수 $t$에서
   $$
   \lVert (q(t) - q^*) \frown q'(t) \rVert < \varepsilon
   $$
   이다. 다음은 모두 가정이 성립하는 경우이다.
   - (i) $W$가 $q^*$에서 [[second-derivative-test-in-rn|엄격한 극소]]이다.
   - (ii) $\operatorname{grad} W(q^*) = 0$이고 $\operatorname{Hess} W(q^*)$가 [[positive-definite-matrix|양의 정부호]]이다.
3. (점근 안정은 없다) 평형 자리 $q^*$는 점근 안정이 아니다.
4. (자유도가 하나일 때) $n = 1$이라 하고 $\mathbb{R}^1$의 원소를 실수로 적는다. 평형 자리 $q^*$가 안정인 것은 정확히, 모든 양수 $\varepsilon$에 대하여 $0 < r_- < \varepsilon$, $0 < r_+ < \varepsilon$이고 $q^* - r_-, q^* + r_+ \in U$이며
   $$
   \begin{aligned}
   W(q^*) &< W(q^* - r_-), \\
   W(q^*) &< W(q^* + r_+)
   \end{aligned}
   $$
   인 $r_-$, $r_+$가 있을 때이다.
5. (극소와 안정) $n = 1$, $U = \mathbb{R}$, $\mathsf{G} = I_1$, $q^* = 0$이라 하자.
   - (i) $W = 0$이면 $W$는 $0$에서 극소이지만 $0$은 불안정하다.
   - (ii) $x \ne 0$에서 $W(x) = x^5\sin(1/x)$이고 $W(0) = 0$이면, $W$는 두 번 연속미분가능하고 $0$에서 극소가 아니지만 $0$은 안정하다.
6. (매인 운동) $M \subseteq \mathbb{R}^N$은 [[smooth-manifold-in-rn|매끄러운 다양체]], $O$는 $M \subseteq O$인 열린집합, $W : O \to \mathbb{R}$는 두 번 연속미분가능한 함수이고, 매인 운동은 질량 행렬이 $\mathsf{M}$, 힘이 $-\operatorname{grad} W$인 $M$에 [[constrained-motion|매인 운동]]을 뜻한다. $a \in M$이고, 양수 $\rho$가 있어 $x \ne a$이고 $\lVert x - a \rVert < \rho$인 모든 $x \in M$에서 $W(a) < W(x)$라 하자. 그러면 값이 $a$인 상수 곡선은 매인 운동이고, 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어 다음이 성립한다: $y : I \to \mathbb{R}^N$이 매인 운동이고 어떤 $t_0 \in I$에서 $\lVert (y(t_0) - a) \frown y'(t_0) \rVert < \delta$이면, 모든 $t \in I$에서 $\lVert (y(t) - a) \frown y'(t) \rVert < \varepsilon$이다. $M$이 [[constraint-force-and-existence|구속력과 매인 운동의 존재]]의 $M = \{x \in O : g(x) = 0\}$이면, 이런 $y$를 제한으로 갖는 최대 매인 운동의 정의역은 $\mathbb{R}$이다.
:::

:::english
Let $\mathcal{L}$ be a natural Lagrangian on an open set $U \subseteq \mathbb{R}^n$ with mass matrix $\mathsf{G}$ and potential energy $W$, let $E$ be its energy and $x' = f(x)$ its first-order equation. Let $q^* \in U$, and let $B(q^*, r)$ and $C(q^*, r)$ be the open and the closed ball.

Equilibrium positions. If $\operatorname{grad} W(q^*) = 0$, that is, if $q^* \frown 0$ is an equilibrium of $x' = f(x)$, then $q^*$ is called an equilibrium position. It is called stable, asymptotically stable or unstable if $q^* \frown 0$ is so as an equilibrium of $x' = f(x)$.

The following hold.

1. (Energy barrier) Let $B \subseteq \mathbb{R}^n$ be open, $K$ compact, $B \subseteq K \subseteq U$, and let the real number $m$ satisfy $m \le W(x)$ for all $x \in K - B$. If $a \in B$ and $E(a, b) < m$, then the maximal solution $q$ with initial state $a \frown b$ has domain $\mathbb{R}$, and $q(t) \in B$ for all real $t$.
2. (Stability) Suppose that for every $\varepsilon > 0$ there are an open set $B$ and a compact set $K$ with $q^* \in B \subseteq K \subseteq U \cap C(q^*, \varepsilon)$ and $W(q^*) < W(x)$ for all $x \in K - B$. Then $q^*$ is a stable equilibrium position. Moreover, for every $\varepsilon > 0$ there is $\delta > 0$ such that every maximal solution $q$ whose initial state at $0$ is closer than $\delta$ to $q^* \frown 0$ has domain $\mathbb{R}$ and satisfies $\lVert (q(t) - q^*) \frown q'(t) \rVert < \varepsilon$ for all real $t$. The hypothesis holds in each of the following cases: (i) $W$ has a strict relative minimum at $q^*$; (ii) $\operatorname{grad} W(q^*) = 0$ and $\operatorname{Hess} W(q^*)$ is positive definite.
3. (No asymptotic stability) An equilibrium position $q^*$ is never asymptotically stable.
4. (One degree of freedom) Let $n = 1$ and write elements of $\mathbb{R}^1$ as real numbers. An equilibrium position $q^*$ is stable if and only if for every $\varepsilon > 0$ there are $r_-, r_+ \in (0, \varepsilon)$ with $q^* - r_-, q^* + r_+ \in U$, $W(q^*) < W(q^* - r_-)$ and $W(q^*) < W(q^* + r_+)$.
5. (Minima and stability) Let $n = 1$, $U = \mathbb{R}$, $\mathsf{G} = I_1$, $q^* = 0$. (i) If $W = 0$, then $W$ has a relative minimum at $0$, but $0$ is unstable. (ii) If $W(x) = x^5\sin(1/x)$ for $x \ne 0$ and $W(0) = 0$, then $W$ is twice continuously differentiable and has no relative minimum at $0$, but $0$ is stable.
6. (Constrained motion) Let $M \subseteq \mathbb{R}^N$ be a smooth manifold, $O \supseteq M$ open, $W : O \to \mathbb{R}$ twice continuously differentiable, and consider motions constrained to $M$ with mass matrix $\mathsf{M}$ and force $-\operatorname{grad} W$. Let $a \in M$ and suppose there is $\rho > 0$ with $W(a) < W(x)$ for all $x \in M$ with $x \ne a$ and $\lVert x - a \rVert < \rho$. Then the constant curve $a$ is a constrained motion, and for every $\varepsilon > 0$ there is $\delta > 0$ such that: if $y : I \to \mathbb{R}^N$ is a constrained motion and $\lVert (y(t_0) - a) \frown y'(t_0) \rVert < \delta$ for some $t_0 \in I$, then $\lVert (y(t) - a) \frown y'(t) \rVert < \varepsilon$ for all $t \in I$. If $M = \{x \in O : g(x) = 0\}$ is as in the existence theorem for constrained motion, the maximal constrained motion restricting to such a $y$ has domain $\mathbb{R}$.
:::

## 직관

그릇 바닥에 놓인 구슬을 살짝 밀면 바닥 둘레에서만 움직입니다. 그릇의 벽을 넘으려면 벽 높이만큼의 에너지가 있어야 하는데, 처음에 준 에너지가 그보다 작고 에너지는 늘지 않기 때문입니다. (1)이 이 말을 그대로 적은 것입니다. 운동에너지는 $0$ 이상이므로 $W(q(t)) \le E$이고, 울타리 $K - B$에서는 $W$가 $E$보다 크므로 해는 울타리에 닿을 수 없습니다. 울타리를 넘지 않고 $B$를 빠져나갈 길은 없습니다.

구슬이 그릇의 어디에 있는지를 정확히 풀지 않았다는 점이 중요합니다. 질량 행렬이 자리에 따라 어떻게 달라지는지도 필요 없었습니다. 안정하다는 결론은 퍼텐셜 에너지의 모양에서만 나옵니다. [[newtonian-equation-and-energy|직선 위의 뉴턴 방정식과 에너지]]의 (2)에서 $n = 1$일 때 본 사실이 자유도의 수와 관계없이 성립하는 것입니다.

필요한 것은 바닥이 가장 낮다는 것보다 약합니다. 아무리 작은 근방을 잡아도 그 안에 $W(q^*)$보다 높은 울타리가 하나 있으면 됩니다. 울타리 안쪽에 바닥보다 더 깊은 구덩이가 있어도 상관없습니다. (5)의 (ii)가 그런 예입니다. 거꾸로 바닥이 평평하면 울타리가 없으므로 구슬은 조금만 밀어도 계속 굴러갑니다. 이것이 (5)의 (i)이고, 극소라는 말만으로는 안정하다고 할 수 없는 까닭입니다. 직선 위에서는 울타리가 양쪽의 점 하나씩이고, 한쪽에라도 울타리가 없으면 그쪽으로 빠져나가는 해가 반드시 있습니다. (4)가 이 판정입니다.

에너지는 줄지도 않습니다. 그래서 밀린 구슬이 저절로 바닥으로 돌아와 멈추는 일은 없고, 안정해도 점근 안정은 아닙니다((3)).

## 증명

:::idea
(1)은 $q(t) \in B$인 시각의 집합이 열린집합이면서 닫힌집합임을 보이고 구간이 연결이라는 것을 쓴다. (2)는 $\varepsilon$이 작을 때 $W$가 $W(q^*)$보다 그리 작아질 수 없다는 것으로 속도까지 묶는다. (4)의 필요성은 울타리가 없는 쪽으로 조금 밀면 속도가 $0$이 될 수 없다는 것이다.
:::

:::hint
(1)에서 $t$가 $q(t) \in B$인 시각들의 극한이면 $q(t) \in K$이다. $q(t) \in K - B$라면 에너지가 $m$ 이상이 되어 모순이다.
:::

:::hint
(4)에서 $q^*$의 오른쪽 가까이에서 $W \le W(q^*)$라 하자. 처음 상태가 $q^* \frown b$이고 $b > 0$인 해는 오른쪽에 있는 동안 운동에너지가 처음 값 이상이다.
:::

:::proof
아래에서 "자연 (n)"은 [[natural-lagrangian|자연 라그랑지언과 라그랑주 방정식]]의 번호이다. 해를 따라 $E$가 일정하다는 것은 자연 (6)이다.

**보조 사실: 질량 행렬의 하한.** $K_0 \subseteq U$가 공집합이 아닌 콤팩트 집합이면, 양수 $\mu$가 있어 모든 $x \in K_0$과 $v \in \mathbb{R}^n$에서 $\mu\lVert v \rVert^2 \le \langle \mathsf{G}(x)v, v \rangle$이다. $x \frown v$에서의 값이 $\langle \mathsf{G}(x)v, v \rangle$인 함수는 연속이고, $x \in K_0$, $\lVert v \rVert = 1$인 $x \frown v$ 전체는 $\mathbb{R}^{2n}$의 유계인 닫힌집합이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3), (4)에 의해 이 함수는 그 위에서 최솟값 $\mu$를 갖는다. $\mathsf{G}(x)$가 양의 정부호이므로 $\mu > 0$이다. $v \ne 0$이면 $\lVert v \rVert^{-1}v$에 쓰고, $v = 0$이면 두 쪽이 $0$이다.

**(1)** $q : J \to \mathbb{R}^n$을 그 최대 해, $E_0 = E(a, b)$라 하고 $S = \{t \in J : q(t) \in B\}$라 하자. 처음 시각이 $S$에 들므로 $S \ne \emptyset$이다. $q$는 연속이고 $B$는 열린집합이므로 $S$는 $J$에서 열린집합이다. $t \in J - S$라 하자. $q(t) \notin K$이면, $K$가 닫힌집합이므로 $t$에 가까운 시각에서도 $q \notin K$이고 그 시각들은 $J - S$에 든다. $q(t) \in K$이면 $q(t) \in K - B$이므로 $m \le W(q(t)) \le E(q(t), q'(t)) = E_0 < m$이 되어 모순이다. 따라서 $J - S$도 $J$에서 열린집합이다. $J$는 구간이므로 [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2)에 의해 연결이고, [[connected-space|연결공간]]의 (1)에 의해 $S = J$이다.

$\mu$를 $K_0 = K$의 것, $w_0$을 $K$ 위의 $W$의 최솟값이라 하면($a \in K$이므로 $K \ne \emptyset$) 모든 $t \in J$에서
$$
\begin{aligned}
\mu\lVert q'(t) \rVert^2 &\le 2(E_0 - W(q(t))) \\
&\le 2(E_0 - w_0)
\end{aligned}
$$
이다. 따라서 $q(t) \frown q'(t)$는 $K$의 점과 어떤 닫힌 공의 점을 이어 붙인 벡터 전체의 집합에 들고, 이 집합은 $U \frown \mathbb{R}^n$에 포함되는 $\mathbb{R}^{2n}$의 유계인 닫힌집합이므로 콤팩트이다. 자연 (5)의 (ii)에 의해 $J$는 위로도 아래로도 유계가 아니므로 $J = \mathbb{R}$이다.

**(2)** 먼저 $\operatorname{grad} W(q^*) = 0$임을 보인다. $\varepsilon > 0$에 대하여 가정의 $B$, $K$를 잡으면 $W$는 $K$ 위에서 어떤 점 $x_0$에서 최솟값을 갖는다. $W(x_0) \le W(q^*)$이므로 $x_0 \notin K - B$, 곧 $x_0 \in B$이다. $B$는 열린집합이고 $B \subseteq K$이므로 $W$는 $x_0$에서 극소이고 [[local-extremum-and-partial-derivatives|극값과 편도함수]]의 (3)에 의해 $\operatorname{grad} W(x_0) = 0$이다. 곧 $q^*$에서 거리가 $\varepsilon$ 이하인 곳에 $\operatorname{grad} W$가 $0$인 점이 있다. $\varepsilon$은 임의의 양수이고 $\operatorname{grad} W$는 연속이므로 $\operatorname{grad} W(q^*) = 0$이다.

$\varepsilon > 0$이라 하자. $C(q^*, \rho_0) \subseteq U$인 양수 $\rho_0$을 고정하고 $\mu$를 $K_0 = C(q^*, \rho_0)$의 것이라 하자. $W$가 $q^*$에서 연속이므로 $0 < r \le \rho_0$, $r \le \varepsilon/2$이고 모든 $x \in C(q^*, r)$에서
$$
W(q^*) - \frac{\mu\varepsilon^2}{16} \le W(x)
$$
인 $r$가 있다. 가정을 $r$에 써서 $q^* \in B \subseteq K \subseteq C(q^*, r)$인 $B$, $K$를 잡는다. $K - B$는 콤팩트이다. 이것이 공집합이 아니면 그 위의 $W$의 최솟값을 $m$, 공집합이면 $m = W(q^*) + 1$이라 하자. 어느 경우에나 $W(q^*) < m$이고 (1)의 $m$에 관한 조건이 성립한다. $B$는 $q^*$를 품는 열린집합이고 $E$는 연속이며 $E(q^*, 0) = W(q^*)$이므로, 양수 $\delta$가 있어 $a \frown b$와 $q^* \frown 0$의 거리가 $\delta$보다 작으면 $a \in B$, $E(a, b) < m$, $E(a, b) < W(q^*) + \mu\varepsilon^2/16$이다.

이런 $a \frown b$가 처음 상태인 최대 해 $q$는 (1)에 의해 $\mathbb{R}$ 위에서 정의되고 모든 $t$에서 $q(t) \in B \subseteq C(q^*, r)$이다. 따라서 $\lVert q(t) - q^* \rVert \le \varepsilon/2$이고
$$
\begin{aligned}
\mu\lVert q'(t) \rVert^2 &\le 2\bigl(E(a, b) - W(q(t))\bigr) \\
&< 2\Bigl(\frac{\mu\varepsilon^2}{16} + \frac{\mu\varepsilon^2}{16}\Bigr) \\
&= \frac{\mu\varepsilon^2}{4}
\end{aligned}
$$
이므로 $\lVert q'(t) \rVert < \varepsilon/2$이다. 그러면 $\lVert (q(t) - q^*) \frown q'(t) \rVert^2 < \varepsilon^2/4 + \varepsilon^2/4 < \varepsilon^2$이다. 자연 (4)에 의해 $q \frown q'$은 $x' = f(x)$의 해이고 정의역이 $\mathbb{R}$이므로 그 최대 해이다. 따라서 $q^* \frown 0$은 안정이다.

(i) $x \ne q^*$이고 $\lVert x - q^* \rVert < \rho$이면 $x \in U$이고 $W(q^*) < W(x)$인 양수 $\rho$가 있다. $\varepsilon$에 대하여 $0 < r < \rho$, $r \le \varepsilon$인 $r$를 잡아 $B = B(q^*, r)$, $K = C(q^*, r)$로 두면 된다. (ii)이면 다변수 이계 판정법의 (4)의 (i)에 의해 (i)이다.

**(3)** 점근 안정이라 하자. $E$는 $x' = f(x)$의 제일적분이므로 [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 (5)에 의해 $q^* \frown 0$의 어떤 근방에서 $E$의 값이 모두 $E(q^*, 0)$이다. 그런데 $b \ne 0$이 충분히 작으면 $q^* \frown b$는 그 근방에 들고 $E(q^*, b) = E(q^*, 0) + \tfrac{1}{2}\langle \mathsf{G}(q^*)b, b \rangle > E(q^*, 0)$이므로 모순이다.

**(4)** 조건이 성립하면 $\varepsilon$에 대하여, $\varepsilon' \le \varepsilon$이고 $C(q^*, \varepsilon') \subseteq U$인 양수 $\varepsilon'$에 쓴 $r_\pm$로 $B = (q^* - r_-, q^* + r_+)$, $K = [q^* - r_-, q^* + r_+]$라 두면 $K - B$는 두 끝점이고 (2)의 가정이 성립한다. 따라서 $q^*$는 안정이다.

조건이 성립하지 않는다고 하자. 그러면 어떤 양수 $\varepsilon$에 대하여 $q^*$의 두 쪽 가운데 한쪽에는 그런 $r$가 없다. $\varepsilon$을 줄여도 그대로이므로 $C(q^*, \varepsilon) \subseteq U$라 하자. 오른쪽에 $r_+$가 없는 경우를 본다. 곧 $q^* \le x < q^* + \varepsilon$인 모든 $x$에서 $W(x) \le W(q^*)$이다. $1 \times 1$ 행렬 $\mathsf{G}(x)$의 성분을 $g(x) > 0$, $[q^*, q^* + \varepsilon/2]$ 위의 $g$의 최댓값을 $\overline{g}$라 하자. $q^*$가 안정이라 가정하면, $b > 0$이 충분히 작을 때 처음 상태가 $q^* \frown b$인 최대 해 $q$는 $0$ 이상인 모든 실수 $t$에서 정의되고 $|q(t) - q^*| < \varepsilon/2$이다. $q(t) \ge q^*$인 $t \ge 0$에서는
$$
\begin{aligned}
\tfrac{1}{2}\overline{g}\,q'(t)^2 &\ge \tfrac{1}{2}g(q(t))\,q'(t)^2 \\
&= \tfrac{1}{2}g(q^*)b^2 + W(q^*) \\
&\quad - W(q(t)) \\
&\ge \tfrac{1}{2}g(q^*)b^2
\end{aligned}
$$
이므로 $c = b\sqrt{g(q^*)/\overline{g}} > 0$에 대하여 $|q'(t)| \ge c$이다.

$t \ge 0$에서 $q'(t) > 0$이다. 그렇지 않으면 $q'(0) = b > 0$이고 $q'$이 연속이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 $q'$의 근이 $t > 0$에 있고, 근 전체는 닫힌집합이므로 가장 작은 근 $t_1 > 0$이 있다. $0 \le t < t_1$에서 $q'(t) > 0$이므로 $q(t_1) \ge q^*$이고, 위의 어림에 의해 $|q'(t_1)| \ge c > 0$이 되어 모순이다. 따라서 모든 $t \ge 0$에서 $q(t) \ge q^*$, $q'(t) \ge c$이고, [[mean-value-theorem|평균값 정리]]에 의해 $q(t) \ge q^* + ct$이다. $t$가 크면 $|q(t) - q^*| < \varepsilon/2$에 어긋난다. 그러므로 $q^*$는 불안정이다. 왼쪽에 $r_-$가 없으면 $U$를 $-U = \{-x : x \in U\}$로, $\mathsf{G}(x)$와 $W(x)$를 $\mathsf{G}(-x)$와 $W(-x)$로 바꾼 자연 라그랑지언에 위의 결과를 쓴다. 자연 (3)의 성분식에서 $q$가 처음 라그랑지언의 해인 것과 $-q$가 바꾼 라그랑지언의 해인 것은 같다.

**(5)** (i) $W$의 값이 모두 같으므로 $0$에서 극소이고, 평형 자리이지만 (4)의 조건이 성립하지 않는다.

(ii) $x \ne 0$에서 $W'(x) = 5x^4\sin(1/x) - x^3\cos(1/x)$이고
$$
\begin{aligned}
W''(x) &= 20x^3\sin(1/x) \\
&\quad - 8x^2\cos(1/x) \\
&\quad - x\sin(1/x)
\end{aligned}
$$
이다. $|W(x)| \le |x|^5$이므로 $W'(0) = 0$이고, $|W'(x)| \le 5x^4 + |x|^3$이므로 $W''(0) = 0$이다. $x$가 $0$으로 갈 때 $W'(x)$와 $W''(x)$가 $0$으로 수렴하므로 $W$는 두 번 연속미분가능하다. 자연수 $k$에 대하여 $x_k = (2\pi k + \pi/2)^{-1}$, $z_k = (2\pi k + 3\pi/2)^{-1}$이라 하면 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1), (2)에 의해 $W(x_k) = x_k^5 > 0$이고 $W(z_k) = -z_k^5 < 0$이다. $z_k$는 얼마든지 작게 잡을 수 있으므로 $0$은 극소가 아니다. 또 $W(-x) = W(x)$이므로 $r_- = r_+ = x_k$로 (4)의 조건이 성립하고, $W'(0) = 0$이므로 $0$은 안정인 평형 자리이다.

**(6)** $m = \dim M$이라 하자. $m = 0$이면 [[constrained-motion|매인 운동]]의 (3)에 의해 매인 운동은 $M$에 값이 있는 상수 곡선이고 $\delta = \varepsilon$이면 된다. 처음 상태가 같은 상수 곡선이 $\mathbb{R}$ 위의 매인 운동이므로 마지막 주장도 성립한다. $m \ge 1$이라 하자. $\varphi : \Omega \to \mathbb{R}^N$을 $a$ 근방의 [[local-parametrization-of-a-manifold|국소 매개화]], $\varphi(u_0) = a$라 하자. $\varphi$는 $\Omega$에서 $M$의 열린집합으로의 위상동형사상이다. $\varphi(u_0) = a$이고 $\varphi$는 단사이며 연속이므로 $W \circ \varphi$는 $u_0$에서 극소이고 $\operatorname{grad}(W \circ \varphi)(u_0) = 0$이다. [[constrained-motion-in-local-coordinates|매인 운동의 국소 좌표와 라그랑주 방정식]]의 (4)에 의해 값이 $a$인 상수 곡선은 매인 운동이다.

$\varepsilon > 0$이라 하고 $\varepsilon_1 = \min\{\rho, \varepsilon/2\}$라 하자. $C(u_0, r) \subseteq \Omega$이고 $K = \varphi(C(u_0, r)) \subseteq B(a, \varepsilon_1)$인 양수 $r$를 잡고 $B = \varphi(B(u_0, r))$라 하자. $B$는 $a$를 품는 $M$의 열린집합이고, $K$와 $K - B = \varphi(C(u_0, r) - B(u_0, r))$는 콤팩트 집합의 연속 상이므로 [[continuous-image-of-compact|콤팩트]]이고 공집합이 아니다. $K - B$ 위의 $W$의 최솟값을 $m_1$이라 하면, $a \notin K - B$이므로 $W(a) < m_1$이다. 또 모든 $x \in K$에서 $W(a) \le W(x)$이다. $\mathsf{M}$의 가장 작은 고윳값을 $\mu > 0$이라 하면 [[symmetric-matrix-has-eigenvalue|대칭행렬의 실고윳값]]의 (4)에 의해 $\mu\lVert b \rVert^2 \le \langle \mathsf{M}b, b \rangle$이다. $E(x, b) = \tfrac{1}{2}\langle \mathsf{M}b, b \rangle + W(x)$라 하자. $E$가 연속이므로 양수 $\delta$가 있어, $x \in M$이고 $\lVert (x - a) \frown b \rVert < \delta$이면 $x \in B$, $E(x, b) < m_1$, $E(x, b) < W(a) + \mu\varepsilon^2/8$이다.

$y : I \to \mathbb{R}^N$이 진술의 매인 운동이라 하자. 매인 운동의 (2)의 (i)에 의해 $E(y(t), y'(t))$는 일정한 값 $E_0 < m_1$이다. $S = \{t \in I : y(t) \in B\}$는 $t_0$을 품고, $y$를 $M$으로의 연속함수로 보면 (1)의 논법이 그대로 통하여 $S = I$이다. 따라서 모든 $t \in I$에서 $\lVert y(t) - a \rVert < \varepsilon_1 \le \varepsilon/2$이고, $W(a) \le W(y(t))$이므로
$$
\begin{aligned}
\mu\lVert y'(t) \rVert^2 &\le 2(E_0 - W(y(t))) \\
&\le 2(E_0 - W(a)) < \frac{\mu\varepsilon^2}{4}
\end{aligned}
$$
이다. 이제 $\lVert (y(t) - a) \frown y'(t) \rVert < \varepsilon$이다.

$M = \{x \in O : g(x) = 0\}$이면, 구속력과 매인 운동의 존재의 (3)에 의해 $y$는 $O_0$에서의 어떤 뉴턴 방정식의 최대 해인 최대 매인 운동 $z : J \to \mathbb{R}^N$의 제한이다. 방금 얻은 결과를 $z$에 쓰면 모든 $t \in J$에서 $z(t) \in K \subseteq O_0$이고 $\lVert z'(t) \rVert < \varepsilon$이므로 [[newton-equation-of-motion|뉴턴 방정식과 상태공간]]의 (4)의 (i)에 의해 $J = \mathbb{R}$이다.
:::

## 예시와 반례

:::example[구면 진자의 맨 아래]
$\ell > 0$, $m_0 > 0$, $\gamma > 0$이고 $M = \{x \in \mathbb{R}^3 : \lVert x \rVert = \ell\}$, $\mathsf{M} = m_0I_3$, $W(x) = m_0\gamma x_3$이라 합시다. $M$에서 $x_3 \ge -\ell$이고 등호는 $a = (0, 0, -\ell)$에서만 성립하므로 (6)의 가정이 성립합니다. 따라서 맨 아래에 정지해 있던 구면 진자를 조금 밀면 언제까지나 그 근처에서 움직입니다. $\mathbb{R}^3$에서 $W$의 그래디언트는 어디에서도 $0$이 아니므로 $a$는 힘이 없는 자리가 아닙니다. 극소인지를 $\mathbb{R}^3$이 아니라 $M$ 위에서 따져야 합니다.
:::

:::example[두 우물 사이의 장벽]
$n = 1$, $U = \mathbb{R}$, $\mathsf{G} = I_1$이고 $W(x) = (x^2 - 1)^2$이라 합시다. $B = (0, 2)$, $K = [0, 2]$라 하면 $K - B$의 두 점에서 $W(0) = 1$, $W(2) = 9$이므로 (1)을 $m = 1$로 쓸 수 있습니다. $0 < a < 2$이고 에너지가 $1$보다 작으면 해는 언제까지나 $(0, 2)$에 머뭅니다. 작은 근방에 관한 (2)와 달리 (1)은 얼마나 세게 밀어도 되는지를 수로 알려 줍니다.
:::

:::counterexample[한 방향으로 평평한 바닥]
$n = 2$, $U = \mathbb{R}^2$, $\mathsf{G} = I_2$이고 $W(x) = x_1^2$이라 합시다. $W$는 원점에서 최소이지만 엄격한 극소가 아닙니다. $b \ne 0$이면 $q(t) = (0, bt)$는 $q'' = 0 = -\operatorname{grad} W(q)$를 만족하는 해이고 $b$가 아무리 작아도 원점에서 한없이 멀어집니다. 원점은 불안정합니다. $\operatorname{Hess} W(0) = \operatorname{diag}(2, 0)$은 양의 준정부호입니다. (2)의 (ii)에서 양의 정부호를 양의 준정부호로 바꿀 수 없습니다.
:::

:::counterexample[저항이 더해진 진동]
(3)은 에너지가 보존된다는 데 기댑니다. $n = 1$에서 $y'' = -y - 2y'$은 힘이 $-a - 2b$인 뉴턴 방정식이고 라그랑주 방정식 $y'' = -y$에 저항을 더한 것입니다. 처음 상태가 $a \frown b$인 해는 $y(t) = (a + (a + b)t)\exp(-t)$이고, [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)에 의해 $t$가 $\infty$로 갈 때 $y(t)$와 $y'(t)$는 $0$으로 수렴합니다. 이 방정식은 선형이므로 [[equilibrium-and-stability|평형점과 점근 안정]]의 (5)의 (iii)에 의해 원점은 점근 안정합니다.
:::

## 확인 질문

:::check[자연 라그랑지언의 평형 자리에서 W 가 엄격한 극소가 아니면 불안정한가요?]
그렇다고 할 수 없습니다. (2)는 충분조건이고, (5)의 (ii)의 $W$는 $0$에서 극소조차 아닌데 $0$은 안정합니다. $n = 1$이면 (4)가 정확한 판정입니다. 예컨대 $W(x) = x^3$이면 왼쪽에 울타리가 없으므로 $0$은 불안정합니다.
:::

:::check[(1)의 가정에서 E(a, b) < m 을 E(a, b) = m 으로 바꾸면 어떻게 될까요?]
결론이 성립하지 않을 수 있습니다. $n = 1$, $U = \mathbb{R}$, $\mathsf{G} = I_1$, $W(x) = x^2$이고 $B = (-1, 1)$, $K = [-1, 1]$, $m = 1$이라 합시다. 처음 상태가 $0 \frown \sqrt{2}$이면 에너지는 정확히 $1$이고, 해 $q(t) = \sin(\sqrt{2}\,t)$는 $\sqrt{2}\,t = \pi/2$인 시각에 울타리의 점 $1$에 닿습니다. 닿는 순간의 속도는 $0$입니다. 에너지가 조금이라도 작으면 $W(q(t)) \le E(a, b) < 1$이어서 닿을 수 없습니다.
:::
