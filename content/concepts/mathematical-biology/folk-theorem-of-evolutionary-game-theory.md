---
title: 복제자 방정식의 평형점과 내시 균형
title_en: Equilibrium Points of the Replicator Equation and Nash Equilibria
aliases: [복제자 방정식의 안정성과 내시 균형, 엄격한 내시 균형의 점근 안정성, folk theorem of evolutionary game theory, Nash equilibria and the replicator equation]
kind: theorem
field: mathematical-biology
msc: ["91A22", "92D25", "37C75"]
level: undergrad
proof: full
summary: "복제자 방정식의 평형점과 대칭인 내시 균형의 관계를 증명한다. 내시 균형은 모두 평형점이고, 비율의 집합 안에서 안정인 평형점과 모든 종류가 있는 해의 극한은 모두 내시 균형이며, 혼자일 때 가장 나은 답이 자기뿐인 순수 전략은 점근 안정이다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, finite-sum-of-reals, limit-at-infinity, matrix, matrix-vector-product, standard-basis, standard-inner-product, open-set-in-metric-space, open-ball, convex-set, matrix-game, symmetric-game-equilibrium, continuously-differentiable-map, equilibrium-and-stability, omega-limit-set, derivative-along-solutions, population-equation-in-product-form, replicator-equation]
sources:
  - ref: bratus-replicator-systems
    loc: "2.4절 Definition 2.4.1 (p.49), 내시 균형에 관한 문단 (p.50), 1.2절 식 (1.12) (p.10)"
    checked: original
    note: "출처의 식 (2.12)는 대칭인 내시 균형의 정의이고, 단체의 모든 u 에서 (u, Aū) 가 (ū, Aū) 이하라는 것이다. p.50 의 문단은 안쪽 평형점에서 식 (1.12)로 (2.12)가 등호로 성립해 내시 균형이 된다는 것을 Theorem 2.3.1 의 조건과 극값의 가정 아래에서 적는다. (1)에서 안쪽 점인 경우가 이것과 같은 계산이고, 그 가정은 쓰지 않는다. 이 항목은 (1)–(4)를 이 정의와 성장률이 곱해진 방정식의 성질에서 증명한다."
  - ref: hong-pego-lotka-volterra
    loc: "6절 Definition 6.1과 그 뒤의 문장 (p.22)"
    checked: original
    note: "출처는 진화적으로 안정한 상태의 조건 (a) 하나만 성립해도 내시 균형이라고 적는다. 그 조건 (a)가 이 항목에서 쓰는 대칭인 내시 균형의 판정이다."
  - ref: baez-pollard-relative-entropy
    loc: "3절 식 (9)와 그 뒤의 문장 (p.7)"
    checked: original
    note: "식 (9)는 대칭인 내시 균형의 조건이다. 출처는 이것을 침입한 무리가 원래의 무리를 상대로 평균에서 더 나을 수 없다는 말로 읽는다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 경계에서 거짓이던 설명 문장과 적분 부등식의 인용을 고치고 예의 선형화를 계산으로 맞추었다. 지휘자가 진술·증명과 반례의 행렬을 다시 계산했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고 $A$는 $(i, j)$ 성분이 $a_{i,j}$인 $n \times n$ 실[[matrix|행렬]]이다. $A$가 정하는 복제자 방정식 $x' = f(x)$, 그 최대 해 $\varphi_x$, $\operatorname{supp} x$, $\operatorname{Mix}_n$과 그 안쪽 점은 [[replicator-equation|복제자 방정식]]의 것이다. $A$가 정하는 두 사람 대칭 게임과 대칭인 혼합 내시 균형은 [[symmetric-game-equilibrium|두 사람 대칭 게임의 균형]]의 것이고, $e_1, \dots, e_n$은 [[standard-basis|표준기저]]이다. 복제자 방정식의 (1)에 의해 $\operatorname{Mix}_n$은 불변이므로, $\operatorname{Mix}_n$에 드는 평형점이 $\operatorname{Mix}_n$ 안에서 안정, 점근 안정, 불안정이라는 말을 [[population-equation-in-product-form|성장률이 곱해진 방정식]]의 (5)의 뜻으로 쓴다.

다음이 성립한다. $\hat{x} \in \operatorname{Mix}_n$이다.

1. (균형은 평형점이다) $(\hat{x}, \hat{x})$가 혼합 내시 균형인 것은 정확히 $\hat{x}$가 복제자 방정식의 평형점이고 $\hat{x}_k = 0$인 모든 $k$에서 $(A\hat{x})_k \le \langle \hat{x}, A\hat{x} \rangle$일 때이다. 따라서 $(\hat{x}, \hat{x})$가 혼합 내시 균형이면 $\hat{x}$는 평형점이고, $\hat{x}$가 안쪽 점이면 그 역도 성립한다.
2. (안정이면 균형이다) $\hat{x}$가 평형점이고 $\operatorname{Mix}_n$ 안에서 안정이면, $(\hat{x}, \hat{x})$는 혼합 내시 균형이다.
3. (해의 극한) $x \in \operatorname{Mix}_n$이고 $t$가 $\infty$로 갈 때 $\varphi_x(t)$가 $\hat{x}$로 수렴한다고 하자. 그러면 $\hat{x}$는 평형점이고, 모든 $k \in \operatorname{supp} x$에서 $(A\hat{x})_k \le \langle \hat{x}, A\hat{x} \rangle$이다. 특히 $x$가 안쪽 점이면 $(\hat{x}, \hat{x})$는 혼합 내시 균형이다.
4. (엄격한 순수 균형은 점근 안정이다) $k \in \{1, \dots, n\}$이고 $k$가 아닌 모든 $i$에서 $a_{i,k} < a_{k,k}$라 하자. 그러면 $e_k$는 $\operatorname{Mix}_n$ 안에서 점근 안정이다.
:::

:::english
Let $n$ be a natural number and let $A$ be a real $n \times n$ matrix whose $(i, j)$ entry is $a_{i,j}$. The replicator equation $x' = f(x)$ determined by $A$, its maximal solutions $\varphi_x$, $\operatorname{supp} x$, and $\operatorname{Mix}_n$ with its interior points are those of the entry on the replicator equation. The symmetric two-player game determined by $A$ and its symmetric mixed Nash equilibria are those of the entry on equilibria of symmetric two-player games, and $e_1, \dots, e_n$ is the standard basis. By (1) of the entry on the replicator equation $\operatorname{Mix}_n$ is invariant, so for an equilibrium point in $\operatorname{Mix}_n$ the phrases stable, asymptotically stable and unstable in $\operatorname{Mix}_n$ are used in the sense of (5) of the entry on population equations in product form.

The following hold. Here $\hat{x} \in \operatorname{Mix}_n$.

1. (Nash equilibria are equilibrium points) $(\hat{x}, \hat{x})$ is a mixed Nash equilibrium exactly when $\hat{x}$ is an equilibrium point of the replicator equation and $(A\hat{x})_k \le \langle \hat{x}, A\hat{x} \rangle$ for every $k$ with $\hat{x}_k = 0$. Hence if $(\hat{x}, \hat{x})$ is a mixed Nash equilibrium, then $\hat{x}$ is an equilibrium point, and if $\hat{x}$ is an interior point, the converse also holds.
2. (Stability implies Nash) If $\hat{x}$ is an equilibrium point and is stable in $\operatorname{Mix}_n$, then $(\hat{x}, \hat{x})$ is a mixed Nash equilibrium.
3. (Limits of solutions) Let $x \in \operatorname{Mix}_n$ and suppose that $\varphi_x(t)$ converges to $\hat{x}$ as $t$ tends to $\infty$. Then $\hat{x}$ is an equilibrium point, and $(A\hat{x})_k \le \langle \hat{x}, A\hat{x} \rangle$ for every $k \in \operatorname{supp} x$. In particular, if $x$ is an interior point, then $(\hat{x}, \hat{x})$ is a mixed Nash equilibrium.
4. (Strict pure equilibria are asymptotically stable) Let $k \in \{1, \dots, n\}$ and suppose that $a_{i,k} < a_{k,k}$ for every $i$ other than $k$. Then $e_k$ is asymptotically stable in $\operatorname{Mix}_n$.
:::

## 직관

내시 균형은 생각하는 사람의 말이고 평형점은 움직이는 비율의 말입니다. 이 정리는 둘이 얼마나 겹치는지를 말합니다.

평형점에서는 지금 있는 종류들의 이득이 모두 같습니다. 내시 균형은 여기에 하나를 더 요구합니다. 지금 없는 종류도 그보다 많이 얻지 못해야 합니다. 그래서 평형점이 더 많습니다. 모두가 한 종류인 상태는 언제나 평형점이지만, 다른 종류가 들어왔을 때 더 많이 얻는다면 내시 균형이 아닙니다.

둘 사이의 틈은 바로 그 들어오는 종류가 드러냅니다. 없는 종류의 이득이 평균보다 높은 평형점 옆에 그 종류를 아주 조금 섞으면, 평형점 가까이에 있는 동안 그 종류의 성장률은 어떤 양수보다 작아지지 않습니다. 그러니 그 평형점은 안정일 수 없고, 그 종류가 있는 해가 그리로 갈 수도 없습니다. 이것이 (2)와 (3)입니다.

(4)는 반대쪽에서 안정을 줍니다. 모두가 $k$일 때 $k$만이 가장 많이 얻는다면, $k$가 거의 전부인 상태에서도 그렇습니다. 그러면 $k$의 비율은 계속 늘어납니다.

## 증명

:::idea
(2)와 (3)은 성장률이 양수인 없는 종류가 평형점에서 해를 밀어낸다는 일반 사실을 쓴다. (4)는 $1 - x_k$를 랴푸노프 함수로 쓴다.
:::

:::hint
두 사람 대칭 게임의 균형의 (2)의 (c)와, 복제자 방정식의 (3)의 (i)을 나란히 적어 본다.
:::

:::hint
(2)에서 $\hat{x}$가 균형이 아니면 $\hat{x}$의 아무 가까이에도 $k$번째 좌표가 양수인 점이 있다. $(1 - s)\hat{x} + se_k$를 본다.
:::

:::hint
(4)에서 $x \in \operatorname{Mix}_n$이면 $(Ax)_k - \langle x, Ax \rangle$는 $x_i\bigl((Ax)_k - (Ax)_i\bigr)$의 합이다.
:::

:::proof
아래에서 $g_i(x) = (Ax)_i - \langle x, Ax \rangle$는 $i$번째 성장률이고, 성장률이 곱해진 방정식의 (3)–(6)을 "곱 꼴의 (3)"처럼 가리킨다. 두 사람 대칭 게임의 균형의 (2)에 의해 $(\hat{x}, \hat{x})$가 혼합 내시 균형인 것은 정확히 모든 $k$에서 $g_k(\hat{x}) \le 0$일 때이다. 이것을 판정 (가)라 하자.

**(1)** $(\hat{x}, \hat{x})$가 혼합 내시 균형이라 하자. 판정 (가)에 의해 모든 $k$에서 $g_k(\hat{x}) \le 0$이다. $\hat{x}$의 좌표의 합이 $1$이므로
$$
\sum_{k=1}^{n} \hat{x}_k\,g_k(\hat{x}) = \langle \hat{x}, A\hat{x} \rangle - \langle \hat{x}, A\hat{x} \rangle = 0
$$
이고, 모든 항이 $0$ 이하이므로 모든 항이 $0$이다. 따라서 $\hat{x}_k > 0$인 $k$에서 $g_k(\hat{x}) = 0$이고, 복제자 방정식의 (3)의 (i)에 의해 $\hat{x}$는 평형점이다. 나머지 조건은 판정 (가)에 들어 있다. 거꾸로 $\hat{x}$가 평형점이면 $\hat{x}_k > 0$인 $k$에서 $g_k(\hat{x}) = 0$이므로, $\hat{x}_k = 0$인 $k$에서 $g_k(\hat{x}) \le 0$이면 판정 (가)가 성립한다. $\hat{x}$가 안쪽 점이면 $\hat{x}_k = 0$인 $k$가 없으므로 마지막 말을 얻는다.

**(2)** $\hat{x}$가 평형점이고 $(\hat{x}, \hat{x})$가 혼합 내시 균형이 아니라 하자. (1)에 의해 $\hat{x}_k = 0$이고 $0 < g_k(\hat{x})$인 $k$가 있다. $0 < s \le 1$이면 $\operatorname{Mix}_n$이 볼록하므로 $z_s = (1 - s)\hat{x} + se_k$는 $\operatorname{Mix}_n$의 원소이고, 그 $k$번째 좌표는 $s$이며 $\lVert z_s - \hat{x} \rVert = s\lVert e_k - \hat{x} \rVert$이다. 그러므로 모든 양수 $r$에 대하여 $s$를 충분히 작게 잡으면 $z_s$는 $k$번째 좌표가 양수인 $\operatorname{Mix}_n \cap B(\hat{x}, r)$의 점이다. 곱 꼴의 (3)의 (iii)을 $M = \operatorname{Mix}_n$, $q = \hat{x}$, $i = k$로 쓰면 $\hat{x}$는 $\operatorname{Mix}_n$ 안에서 불안정이다.

**(3)** [[omega-limit-set|ω-극한집합]]의 (5)에 의해 $\hat{x}$는 평형점이다. $k \in \operatorname{supp} x$라 하자. $\hat{x}_k > 0$이면 $g_k(\hat{x}) = 0$이다. $\hat{x}_k = 0$이면, $0 < x_k$인 $x$에서 출발한 해가 $\hat{x}$로 수렴하므로 곱 꼴의 (3)의 (ii)에 의해 $0 < g_k(\hat{x})$일 수 없다. 어느 경우에나 $g_k(\hat{x}) \le 0$이다. $x$가 안쪽 점이면 이것이 모든 $k$에서 성립하므로 판정 (가)에 의해 $(\hat{x}, \hat{x})$는 혼합 내시 균형이다.

**(4)** 복제자 방정식의 (3)의 (ii)에 의해 $e_k$는 평형점이다.
$$
\begin{aligned}
O = \{&x \in \mathbb{R}^n : 0 < x_k \text{이고} \\
&k\text{가 아닌 모든 } i \text{에서} \\
&(Ax)_i < (Ax)_k\}
\end{aligned}
$$
라 하자. $O$는 연속함수들에 대한 유한 개의 순부등식으로 정해지므로 열린집합이고, $(Ae_k)_i = a_{i,k}$이므로 $e_k \in O$이다. $M = \operatorname{Mix}_n$, $q = e_k$, $N = M \cap O$로 두고, $x \in O$에서 $W(x) = 1 - x_k$, $V = W|_N$이라 하자. $\operatorname{Mix}_n$은 닫힌집합이므로 곱 꼴의 (6)의 (v)에 의해 그 (6)의 $r_0$이 있다. $V$는 연속이고 $V(e_k) = 0$이며, $x \in N$이고 $x \ne e_k$이면 $x_k < 1$이므로 $0 < V(x)$이다.

$x \in N$이면 $x$의 좌표의 합이 $1$이므로
$$
\begin{aligned}
g_k(x) &= (Ax)_k - \sum_{i=1}^{n} x_i(Ax)_i \\
&= \sum_{i=1}^{n} x_i\bigl((Ax)_k - (Ax)_i\bigr)
\end{aligned}
$$
이고, [[derivative-along-solutions|해를 따른 도함수]]는 $W_f(x) = -f_k(x) = -x_k\,g_k(x)$이다. 오른쪽 합의 항은 모두 $0$ 이상이므로 $W_f(x) \le 0$이다. $x \ne e_k$이면 $0 < x_i$이고 $i \ne k$인 $i$가 있어 합이 양수이고, $0 < x_k$이므로 $W_f(x) < 0$이다. 곱 꼴의 (6)의 (iv)와 (iii)에 의해 $e_k$는 $\operatorname{Mix}_n$ 안에서 점근 안정이다.
:::

## 예시와 반례

:::example[자기가 많을 때 유리한 두 종류]
만든 수로 $A = \begin{pmatrix} 2 & 0 \\ 1 & 2 \end{pmatrix}$라 합시다. 첫째 열에서는 $1 < 2$, 둘째 열에서는 $0 < 2$이므로 (4)에 의해 $e_1$과 $e_2$는 모두 $\operatorname{Mix}_2$ 안에서 점근 안정입니다. 복제자 방정식의 (5)로 확인하면 $\alpha = 1$, $\beta = 2$, $p = \frac{2}{3}$이고, 첫째 종류의 비율이 $\frac{2}{3}$보다 작으면 $e_2$로, 크면 $e_1$로 갑니다.
:::

:::counterexample[평형점이지만 내시 균형이 아닌 것]
(1)의 첫째 결론의 역은 안쪽 점이 아니면 성립하지 않습니다. 순수 전략 $e_k$는 언제나 평형점입니다. $(e_k, e_k)$가 혼합 내시 균형인 것은 (1)에 의해 정확히 모든 $i$에서 $a_{i,k} \le a_{k,k}$일 때입니다. $A = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$이면 $a_{2,1} = 1$이 $a_{1,1} = 0$보다 크므로 $e_1$은 내시 균형을 주지 않는 평형점입니다. (2)에 의해 $e_1$은 $\operatorname{Mix}_2$ 안에서 불안정입니다.
:::

:::counterexample[내시 균형이지만 불안정한 것]
(2)의 역도 성립하지 않습니다. 첫 예시의 행렬에서 $\hat{x} = \bigl(\frac{2}{3}, \frac{1}{3}\bigr)$은 안쪽 점인 평형점이므로 (1)에 의해 내시 균형을 줍니다. 그러나 첫째 비율이 $\frac{2}{3}$에서 조금만 벗어나면 해가 $e_1$이나 $e_2$로 가므로, $\hat{x}$는 $\operatorname{Mix}_2$ 안에서 불안정입니다.
:::

:::counterexample[부등호에 등호가 섞이면 (4)의 결론이 깨질 수 있습니다]
$A$의 성분이 모두 $0$이면 모든 $k$에서 $(e_k, e_k)$는 혼합 내시 균형이지만, $\operatorname{Mix}_n$의 모든 점이 평형점입니다. $2 \le n$이면 $e_k$의 아무 가까이에도 다른 평형점이 있으므로 $e_k$는 $\operatorname{Mix}_n$ 안에서 점근 안정이 아닙니다. 안정이기는 합니다.
:::

## 확인 질문

:::check[안쪽 점에서 출발한 해가 어떤 점으로 수렴하면 그 점은 왜 내시 균형을 줍니까? 경계에서 출발한 해는 어떻습니까?]
모든 종류가 처음부터 있으므로, 극한에서 평균보다 더 얻는 종류가 있었다면 그 비율이 그리로 가는 동안 불어나 극한에 다가갈 수 없기 때문입니다. 경계에서 출발한 해에서는 처음에 없던 종류의 이득을 이 논법으로 알 수 없습니다. $e_k$에서 출발한 해는 $e_k$에 머물지만 $(e_k, e_k)$는 내시 균형이 아닐 수 있습니다.
:::

:::check[$A = \begin{pmatrix} 3 & 1 & 2 \\ 2 & 1 & 4 \\ 0 & 0 & 3 \end{pmatrix}$에서 (4)를 쓸 수 있는 $e_k$는 어느 것입니까?]
열마다 대각성분이 나머지보다 큰지 봅니다. 첫째 열은 $3$이 $2$와 $0$보다 크므로 $e_1$에는 쓸 수 있습니다. 둘째 열은 $a_{1,2} = a_{2,2} = 1$로 같아서 쓸 수 없습니다. 셋째 열은 $a_{2,3} = 4$가 $a_{3,3} = 3$보다 크므로 쓸 수 없고, $(e_3, e_3)$은 내시 균형도 아니므로 (2)에 의해 $e_3$은 $\operatorname{Mix}_3$ 안에서 불안정입니다.
:::
