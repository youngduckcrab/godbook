---
title: 복제자 방정식의 영속성 판정
title_en: A Criterion for Permanence of the Replicator Equation
aliases: [경계 평형점으로 보는 영속성, 영속성의 충분조건, permanence criterion for the replicator equation, sufficient condition for permanence]
kind: theorem
field: mathematical-biology
msc: ["92D25", "91A22", "37C75"]
level: undergrad
proof: full
summary: "복제자 방정식이 영속적이기 위한 충분조건을 증명한다. 안쪽의 한 혼합 전략이 경계의 모든 평형점에 맞서 그 평형점 자신보다 많은 이득을 얻으면, 모든 종류가 있는 해는 결국 한 양수 이상의 비율로 남고 안쪽 평형점이 있다."
requires: [set, subset, finite-set, real-number-arithmetic, real-order-axioms, order-properties-of-reals, upper-bound-and-supremum, infimum-exists, finite-sum-of-reals, strong-induction, subsequence, oriented-integral, linearity-of-the-integral, natural-logarithm, real-power, limit-at-infinity, matrix, matrix-vector-product, standard-inner-product, heine-borel-in-rn, matrix-game, equilibrium-and-stability, flow-of-an-autonomous-system, invariant-set-of-an-autonomous-system, omega-limit-set, limit-set-in-a-compact-set, replicator-equation, folk-theorem-of-evolutionary-game-theory, time-averages-of-the-replicator-equation, average-lyapunov-function]
sources:
  - ref: bratus-replicator-systems
    loc: "1.3절 Theorem 1.3.2 (p.12)"
    checked: original
    note: "출처는 같은 부등식을 영속성의 필요충분조건으로 적고, 증명은 개요만 적은 뒤 다른 논문을 가리킨다. 이 항목은 충분조건만 진술한다. 이 항목은 평균 랴푸노프 함수와 지지집합의 크기에 대한 귀납법으로 증명한다."
  - ref: hofbauer-schreiber-invasion-graphs
    loc: "1절의 가위바위보꼴에 관한 문장 (p.2), 3절 조건 H (p.6)와 면마다 에르고딕 측도가 많아야 하나인 경우의 설명 (p.7)"
    checked: original
    note: "조건 H 는 양수 p_1, …, p_n 이 있어 경계의 에르고딕 측도마다 침입 성장률의 가중합이 양수라는 것이다. (1)의 부등식은 복제자 방정식의 경계 평형점에서 같은 꼴의 조건을 적은 것이다. 예시 '이득이 손해보다 큰 가위바위보'는 p.2 의 세 종의 가위바위보꼴 경쟁과 같은 발상이며, 출처도 함께 살아남는지가 침입 성장률의 부호만이 아니라 크기에 달렸다고 말한다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 $2$ 이상인 자연수이고 $A$는 $n \times n$ 실[[matrix|행렬]]이다. $A$가 정하는 복제자 방정식 $x' = f(x)$, $\operatorname{Mix}_n$과 그 안쪽 점은 [[replicator-equation|복제자 방정식]]의 것이고, 경계점과 안쪽 평형점은 [[time-averages-of-the-replicator-equation|복제자 방정식의 시간 평균과 안쪽 평형점]]의 것이며, 영속적이라는 말은 [[average-lyapunov-function|평균 랴푸노프 함수와 영속성]]의 것이다.

1. (영속성의 충분조건) $\operatorname{Mix}_n$의 안쪽 점 $p$가 있어, 경계점인 모든 평형점 $q$에서
   $$
   \langle q, Aq \rangle < \langle p, Aq \rangle
   $$
   라 하자. 그러면 이 $p$로 만든 $x_1^{p_1} \cdots x_n^{p_n}$은 평균 랴푸노프 함수이고, 복제자 방정식은 영속적이며, 안쪽 평형점이 있다.
2. (게임의 말로 읽기) $q$가 경계점인 평형점이고 $p$가 안쪽 점이라 하자. (1)의 부등식은
   $$
   0 < \sum_{i \notin \operatorname{supp} q} p_i\bigl((Aq)_i - \langle q, Aq \rangle\bigr)
   $$
   와 같다. 합은 $q$에 없는 종류의 번호에 대한 것이다. 따라서 (1)의 부등식이 성립하면 $\langle q, Aq \rangle < (Aq)_k$인 $k \notin \operatorname{supp} q$가 있다.
:::

:::english
Let $n$ be a natural number with $n \ge 2$ and let $A$ be a real $n \times n$ matrix. The replicator equation $x' = f(x)$ determined by $A$ and $\operatorname{Mix}_n$ with its interior points are those of the entry on the replicator equation, boundary points and interior equilibrium points are those of the entry on time averages of the replicator equation, and the word permanent is that of the entry on average Lyapunov functions and permanence.

1. (A sufficient condition for permanence) Suppose that there is an interior point $p$ of $\operatorname{Mix}_n$ with
   $$
   \langle q, Aq \rangle < \langle p, Aq \rangle
   $$
   for every equilibrium point $q$ that is a boundary point. Then $x_1^{p_1} \cdots x_n^{p_n}$ formed with this $p$ is an average Lyapunov function, the replicator equation is permanent, and there is an interior equilibrium point.
2. (Reading in terms of the game) Let $q$ be an equilibrium point that is a boundary point and let $p$ be an interior point. The inequality in (1) is the same as
   $$
   0 < \sum_{i \notin \operatorname{supp} q} p_i\bigl((Aq)_i - \langle q, Aq \rangle\bigr).
   $$
   The sum is over the indices of the types absent from $q$. Hence if the inequality in (1) holds, there is $k \notin \operatorname{supp} q$ with $\langle q, Aq \rangle < (Aq)_k$.
:::

## 직관

평균 랴푸노프 함수의 조건은 경계의 모든 점에서 출발한 해를 따라 적분해 보라고 합니다. 해를 모르면 확인하기 어렵습니다. 이 정리는 경계의 평형점만 보면 된다고 말합니다. 평형점에서는 해가 움직이지 않으므로 적분할 것이 없고, 부등식 하나만 확인하면 됩니다.

왜 평형점만으로 충분할까요? 경계의 해는 둘 가운데 하나입니다. 지금 있는 종류들이 모두 눈에 띄게 많은 때가 얼마든지 뒤에도 돌아오거나, 그렇지 않거나입니다. 돌아온다면 그런 때까지의 시간 평균은 평형점의 조건을 거의 만족하고, $G$의 평균은 그 평형점에서의 값에 가깝습니다. 돌아오지 않는다면 해는 종류가 더 적은 경계로 다가가고, 그곳의 일은 종류의 수에 대한 귀납법으로 이미 알고 있습니다.

(2)는 부등식의 뜻을 말해 줍니다. 경계 평형점에 없는 종류들의 이득에서 평균 이득을 뺀 것을 무게 $p_i$로 더한 값이 양수라는 것입니다. 없는 종류가 모두 유리할 필요는 없습니다. 다만 무게 $p$는 모든 경계 평형점에 통하는 하나여야 합니다.

## 증명

:::idea
지지집합의 크기에 대한 강한 귀납법으로, 경계점마다 $G$의 적분이 양수인 시간이 있음을 보인다. 그런 시간이 없다고 하면 적분은 늘 $0$ 이하인데, 시간 평균이나 ω-극한집합이 이것과 부딪친다.
:::

:::hint
$p$의 좌표의 합이 $1$이므로 $G(x) = \langle p, Ax \rangle - \langle x, Ax \rangle$이고, $0$부터 $T$까지의 적분을 $T$로 나눈 것은 시간 평균 $z_z(T)$와 $m_z(T)$로 쓸 수 있다.
:::

:::hint
경계점 $z$의 지지집합에 드는 좌표들의 최솟값이 해를 따라 $0$으로 가는지 아닌지로 나눈다.
:::

:::hint
$0$으로 가는 경우 ω-극한집합의 점은 지지집합이 더 작다. 귀납 가정과 평균 랴푸노프 함수와 영속성의 (2)를 ω-극한집합에 쓴다.
:::

:::proof
**(1)** $p$의 좌표의 합은 $1$이므로 평균 랴푸노프 함수와 영속성의 $G$는 $G(x) = \langle p, Ax \rangle - \langle x, Ax \rangle$이다. $z \in \operatorname{Mix}_n$이고 $0 \le T$일 때
$$
J_z(T) = \int_0^T G(\varphi_z(t))\,dt
$$
라 하자. 모든 경계점 $z$에 대하여 $0 < J_z(T)$인 양수 $T$가 있음을 $\operatorname{supp} z$의 원소의 개수에 대한 [[strong-induction|강한 귀납법]]으로 보이자.

$z$가 경계점이고, 지지집합의 원소가 더 적은 모든 경계점에서는 주장이 성립한다고 하자. $S = \operatorname{supp} z$라 하자. $S$는 공집합이 아니고 $\{1, \dots, n\}$과 다르다. 주장이 $z$에서 성립하지 않는다고 하자. 그러면 모든 양수 $T$에서 $J_z(T) \le 0$이다. $x \in \mathbb{R}^n$에서 $\mu(x)$를 $i \in S$인 $x_i$ 가운데 가장 작은 것이라 하자. $\mu$는 연속이다. 복제자 방정식의 (1)의 (ii)에 의해 모든 $t$에서 $\operatorname{supp}\varphi_z(t) = S$이므로 $0 < \mu(\varphi_z(t))$이다.

(가) $t$가 $\infty$로 갈 때 $\mu(\varphi_z(t))$가 $0$으로 수렴하지 않는다고 하자. 그러면 양수 $\eta$가 있어, 모든 자연수 $j$에 대하여 $j \le t$이고 $\eta \le \mu(\varphi_z(t))$인 $t$가 있다. 그런 $t$ 전체의 [[infimum-exists|하한]]을 $T_j$라 하면, 연속에 의해 $j \le T_j$이고 $\eta \le \mu(\varphi_z(T_j))$이다. 시간 평균 $z_z(T_j)$는 모두 닫힌집합이고 유계인 $\operatorname{Mix}_n$에 들고, $i \notin S$이면 그 $i$번째 좌표는 $0$이다. [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (5)에 의해 그 부분수열이 $\operatorname{Mix}_n$의 점 $q$로 수렴하고, $\operatorname{supp} q \subseteq S$이다. 아래에서 $j$는 이 부분수열의 번호만 움직인다.

$i \in S$이면 $\eta \le \varphi_{z,i}(T_j) \le 1$이므로 $\ln(\varphi_{z,i}(T_j)/z_i)$는 유계이고, 복제자 방정식의 시간 평균과 안쪽 평형점의 (1)의 (ii)에 의해
$$
(Az_z(T_j))_i - m_z(T_j)
$$
는 $0$으로 수렴한다. $(Az_z(T_j))_i$는 $(Aq)_i$로 수렴하므로 $m_z(T_j)$는 모든 $i \in S$에서 $(Aq)_i$로 수렴한다. 따라서 $i \in S$인 $(Aq)_i$는 모두 같은 수 $c$이다. $\operatorname{supp} q \subseteq S$이므로 $\langle q, Aq \rangle = c$이고, 복제자 방정식의 (3)의 (i)에 의해 $q$는 평형점이다. $S$가 전체가 아니므로 $q$는 경계점이다. 그런데 적분의 선형성에 의해
$$
\begin{aligned}
\frac{J_z(T_j)}{T_j} &= \langle p, Az_z(T_j) \rangle - m_z(T_j)
\end{aligned}
$$
이고, 이것은 $\langle p, Aq \rangle - \langle q, Aq \rangle$로 수렴한다. 이 수는 가정에 의해 양수이므로 $0 < J_z(T_j)$인 $j$가 있다. 이것은 모순이다.

(나) $\mu(\varphi_z(t))$가 $0$으로 수렴한다고 하자. $\operatorname{Mix}_n$은 [[matrix-game|행렬 게임]]의 (1)의 (ii)에 의해 콤팩트이므로, [[limit-set-in-a-compact-set|콤팩트 집합에 머무는 해의 ω-극한집합]]의 (2)에 의해 $\omega_f(z)$는 공집합이 아닌 콤팩트 집합이고 $\operatorname{Mix}_n$에 포함된다. $y \in \omega_f(z)$라 하자. $i \notin S$이면 $\varphi_{z,i}$는 늘 $0$이므로 [[omega-limit-set|ω-극한집합]]의 (7)에 의해 $y_i = 0$이고, 같은 (7)에 의해 $\mu(y) = 0$이다. 따라서 $\operatorname{supp} y$는 $S$의 부분집합이고 $S$와 다르다. 곧 $y$는 지지집합의 원소가 더 적은 경계점이고, 귀납 가정에 의해 $0 < J_y(T)$인 양수 $T$가 있다.

그러므로 평균 랴푸노프 함수와 영속성의 (2)를 $K = \omega_f(z)$에 쓸 수 있다. 그 자연수 $m$과 열린집합 $O$를 잡자. $\omega_f(z) \subseteq O$이므로 콤팩트 집합에 머무는 해의 ω-극한집합의 (3)의 (i)에 의해, $0 \le t_1$인 $t_1$이 있어 $t_1 \le t$인 모든 $t$에서 $\varphi_z(t) \in O$이다. $J_z$는 $0$ 이하이므로 $t_1 \le t$에서의 $J_z(t)$의 상한 $s$가 있다. $t_1 \le t$이고 $s - \frac{1}{m} < J_z(t)$인 $t$를 잡고 $y = \varphi_z(t)$라 하면, $\frac{1}{m} < J_y(T)$인 양수 $T$가 있다. [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (2)에 의해
$$
J_z(t + T) = J_z(t) + J_y(T) > s
$$
이므로 모순이다.

귀납법이 끝났다. $S$의 원소가 하나이면 $\mu(\varphi_z(t))$는 늘 $1$이어서 (가)에 들어가므로 귀납의 출발을 따로 다룰 필요가 없다. 따라서 $p$로 만든 함수는 평균 랴푸노프 함수이고, 평균 랴푸노프 함수와 영속성의 (3)에 의해 복제자 방정식은 영속적이며, 같은 항목의 (1)의 (ii)에 의해 안쪽 평형점이 있다.

**(2)** $p$의 좌표의 합이 $1$이므로
$$
\begin{aligned}
&\langle p, Aq \rangle - \langle q, Aq \rangle \\
&\quad = \sum_{i=1}^{n} p_i\bigl((Aq)_i - \langle q, Aq \rangle\bigr)
\end{aligned}
$$
이다. 복제자 방정식의 (3)의 (i)에 의해 $i \in \operatorname{supp} q$인 항은 $0$이다. 남는 합이 양수이고 $p_i$가 모두 양수이므로, 양수인 항이 있다.
:::

## 예시와 반례

:::example[이득이 손해보다 큰 가위바위보]
$g$, $h$가 양수이고
$$
A = \begin{pmatrix} 0 & -h & g \\ g & 0 & -h \\ -h & g & 0 \end{pmatrix}
$$
라 합시다. 이기면 $g$를 얻고 지면 $h$를 잃습니다. 지지집합의 원소가 둘인 점에서는 한쪽의 이득이 음수이고 다른 쪽의 이득이 양수이므로 평형점이 아닙니다. 그래서 경계의 평형점은 꼭짓점 $e_1$, $e_2$, $e_3$뿐입니다. $p = \bigl(\frac{1}{3}, \frac{1}{3}, \frac{1}{3}\bigr)$이면 모든 $k$에서
$$
\begin{aligned}
&\langle e_k, Ae_k \rangle = 0, \\
&\langle p, Ae_k \rangle = \frac{g - h}{3}
\end{aligned}
$$
입니다. 따라서 $h < g$이면 (1)에 의해 이 방정식은 영속적입니다. 꼭짓점마다 없는 두 종류 가운데 하나는 불리한데도 그렇습니다.
:::

:::example[종류가 둘일 때]
$n = 2$이면 경계점은 $e_1$과 $e_2$뿐이고 둘 다 평형점입니다. 복제자 방정식의 (5)의 $\alpha = a_{1,1} - a_{2,1}$과 $\beta = a_{2,2} - a_{1,2}$로 쓰면, (2)에 의해 $e_1$에서의 조건은 $0 < -p_2\alpha$이고 $e_2$에서의 조건은 $0 < -p_1\beta$입니다. 그러므로 (1)의 가정은 어느 안쪽 점 $p$를 잡아도 $\alpha < 0$이고 $\beta < 0$이라는 것과 같습니다. 두 종류 모두 드물 때 유리하다는 조건입니다.
:::

:::counterexample[이득과 손해가 같으면 가정이 깨지고 영속적이 아닙니다]
위의 행렬에서 $g = h$라 합시다. 부등식은 꼭짓점 $e_1$, $e_2$, $e_3$에서 차례로 $p_3 < p_2$, $p_1 < p_3$, $p_2 < p_1$을 뜻합니다. 셋이 함께 성립할 수 없으므로 알맞은 $p$가 없습니다. 이때 복제자 방정식의 예시와 그 항목의 (2)에 의해 안쪽 해를 따라 $x_1x_2x_3$이 변하지 않습니다. $\delta$가 양수일 때 처음 곱이 $\delta^3$보다 작은 해는 비율 셋이 모두 $\delta$ 이상인 때가 없으므로, 모든 해에 통하는 바닥이 없습니다. 안쪽 평형점은 있지만 영속적이 아닙니다.
:::

## 확인 질문

:::check[경계 평형점 $q$에서 없는 종류가 모두 평균 이득 이하를 얻는다면, 알맞은 $p$를 찾을 수 있습니까?]
없습니다. (2)의 합의 항이 모두 $0$ 이하가 되므로 어떤 안쪽 점 $p$에서도 부등식이 성립하지 않습니다. 이런 $q$는 [[folk-theorem-of-evolutionary-game-theory|복제자 방정식의 평형점과 내시 균형]]의 (1)에 의해 $(q, q)$가 내시 균형인 점입니다.
:::

:::check[증명의 (나)에서 귀납 가정을 쓸 수 있는 까닭은 무엇입니까?]
$\mu(\varphi_z(t))$가 $0$으로 가면 ω-극한집합의 점에서는 $S$에 드는 좌표 가운데 적어도 하나가 $0$입니다. $S$ 밖의 좌표는 처음부터 $0$입니다. 그래서 지지집합의 원소가 $S$보다 적습니다.
:::
