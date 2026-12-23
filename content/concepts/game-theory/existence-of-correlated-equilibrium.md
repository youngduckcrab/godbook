---
title: 고정점 정리 없이 얻는 상관 균형의 존재
title_en: Existence of Correlated Equilibria without Fixed Points
aliases: [상관 균형의 존재, 상관 균형의 존재 정리, existence of correlated equilibrium]
kind: theorem
proof: full
field: game-theory
msc: ["91A10", "91A06", "90C05"]
level: undergrad
summary: 유한 게임에 상관 균형이 있다는 것을, 내시의 존재 정리나 고정점 정리를 쓰지 않고 행렬 게임의 최소최대 정리로 증명한다. 0 이상인 수를 두 원소의 짝마다 정해 두면 나가는 양과 들어오는 양을 자리마다 같게 하는 확률이 있다는 보조정리가 핵심이다.
requires: [strategic-form-game, mixed-extension-of-a-game, nash-existence-theorem, correlated-equilibrium, entropy-of-a-finite-distribution, sum-over-a-finite-set, matrix, transpose, matrix-vector-product, matrix-game, minimax-theorem-for-matrix-games, gordan-theorem, componentwise-order-on-rn, standard-inner-product, maximum-of-finite-set, operations-on-countable-sets, finite-set, number-of-elements-is-unique, injective-surjective-bijective, inverse-function, order-properties-of-reals]
sources:
  - ref: jiang-leyton-brown-correlated-equilibrium
    loc: "3 The Ellipsoid Against Hope Algorithm, (P), (D), Lemma 3.1 과 그 뒤의 문단, p.6"
    checked: original
    note: "Lemma 3.1 이 (2)이다. 출처는 이것을 다른 문헌에서 인용하고 증명은 적지 않으며, 이어서 쌍대 문제 (D)가 불가능하다는 것과 상관 균형의 존재를 끌어낸다. 이 항목은 쌍대 문제 대신 행렬 게임의 최소최대 정리를 쓴다. (1)과 (2)의 증명은 이 항목이 쓴 것이다. 출처는 상관 균형을 다항시간에 계산하는 것을 목적으로 하는데, 이 항목은 계산에 드는 시간을 다루지 않는다."
  - ref: jiang-leyton-brown-correlated-equilibrium
    loc: "4.1 The Purified Separation Oracle, Lemma 4.1 과 그 증명, p.8"
    checked: original
    note: "출처는 Lemma 3.1 에서 가중평균이 0 이면 0 이상인 성분이 있다는 것을 끌어낸다. (3)의 증명에서 게임의 값이 0 이상임을 보이는 자리에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[strategic-form-game|전략형 게임]] 가운데 유한 게임 하나와 그 [[mixed-extension-of-a-game|혼합 확장]]을 그 두 항목의 기호로 쓴다. 곧 사람의 집합은 $I = \{1, \dots, N\}$, 전략의 집합은 공집합이 아닌 유한집합 $S_1, \dots, S_N$, 전략 프로필 전체의 집합은 $S$, 혼합 전략 프로필 전체의 집합은 $X$이고, $m_x$도 그 항목의 것이다. 상관 균형과 $\operatorname{inc}_i(p; a, b)$는 [[correlated-equilibrium|상관 균형]]의 것이고, $\operatorname{PM}$은 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이며, 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이다.

1. (나가는 양과 들어오는 양) $E$가 공집합이 아닌 유한집합이고 $q : E \times E \to \mathbb{R}$의 값이 모두 $0$ 이상이라 하자. 모든 $a \in E$에서
   $$
   \begin{aligned}
   &x(a) \sum_{b \in E} q(a, b) \\
   &\quad = \sum_{b \in E} x(b)\,q(b, a)
   \end{aligned}
   $$
   인 $x \in \operatorname{PM}(E)$가 있다.
2. (바꾸기를 상쇄하는 혼합 전략 프로필) $i \in I$마다 값이 모두 $0$ 이상인 함수 $q_i : S_i \times S_i \to \mathbb{R}$가 정해져 있다고 하자.
   $$
   \begin{aligned}
   &\sum_{i \in I} \sum_{a \in S_i} \sum_{b \in S_i} q_i(a, b) \\
   &\qquad \cdot \operatorname{inc}_i(m_x; a, b) = 0
   \end{aligned}
   $$
   인 $x \in X$가 있다.
3. (상관 균형의 존재) 유한 게임에는 상관 균형이 있다. 아래의 증명은 내시의 존재 정리와 브라우어 고정점 정리를 쓰지 않는다.
:::

:::english
We take a finite game among the strategic form games together with its mixed extension, and use the notation of those two entries. Thus the set of players is $I = \{1, \dots, N\}$, the sets of strategies are nonempty finite sets $S_1, \dots, S_N$, the set of all strategy profiles is $S$, the set of all mixed strategy profiles is $X$, and $m_x$ is also as in those entries. Correlated equilibria and $\operatorname{inc}_i(p; a, b)$ are those of the entry on correlated equilibria, $\operatorname{PM}$ is that of the entry on the entropy of a finite distribution, and sums are sums over finite sets.

1. (Outflow and inflow) Let $E$ be a nonempty finite set and let all values of $q : E \times E \to \mathbb{R}$ be at least $0$. There is an $x \in \operatorname{PM}(E)$ with
   $$
   \begin{aligned}
   &x(a) \sum_{b \in E} q(a, b) \\
   &\quad = \sum_{b \in E} x(b)\,q(b, a)
   \end{aligned}
   $$
   for every $a \in E$.
2. (A mixed strategy profile that cancels the changes) Suppose that for each $i \in I$ a function $q_i : S_i \times S_i \to \mathbb{R}$ is given whose values are all at least $0$. There is an $x \in X$ with
   $$
   \begin{aligned}
   &\sum_{i \in I} \sum_{a \in S_i} \sum_{b \in S_i} q_i(a, b) \\
   &\qquad \cdot \operatorname{inc}_i(m_x; a, b) = 0.
   \end{aligned}
   $$
3. (Existence of correlated equilibria) Every finite game has a correlated equilibrium. The proof below uses neither Nash's existence theorem nor Brouwer's fixed point theorem.
:::

## 직관

상관 균형이 있다는 것은 이미 압니다. [[nash-existence-theorem|내시의 존재 정리]]가 주는 혼합 내시 균형이 상관 균형을 하나 정하기 때문입니다. 그런데 상관 균형의 조건은 일차부등식뿐이므로, 고정점 정리 같은 무거운 도구 없이 일차부등식의 이론만으로 보일 수 있을 법합니다. 이 항목이 그 증명입니다.

생각은 이렇습니다. 게임을 하나 새로 만듭니다. 한쪽은 프로필 위의 확률 $p$를 고르고, 다른 쪽은 "사람 $i$가 $a$를 $b$로 바꾼다"는 바꾸기 가운데 하나를, 또는 그것들을 섞어서 고릅니다. 앞쪽의 이득은 그 바꾸기가 사람 $i$에게 주는 손해입니다. 상관 균형은 어떤 바꾸기에도 손해가 $0$ 이상이 되게 하는 $p$이므로, 이 게임에서 앞쪽이 $0$ 이상을 보장하는 전략입니다. 최소최대 정리에 의해, 그런 전략이 있는지는 "뒤쪽이 무엇을 고르든 앞쪽이 그것을 보고 $0$ 이상을 얻을 수 있는가"와 같은 물음입니다. 고르는 차례를 바꾼 것입니다.

뒤쪽의 선택을 먼저 보면 문제가 쉬워집니다. 바꾸기의 무게 $q_i(a, b)$를 $a$에서 $b$로 가는 흐름의 세기로 읽고, 자리마다 나가는 양과 들어오는 양이 같도록 확률 $x_i$를 정합니다. 그러면 $a$를 고르던 사람이 옮겨 간 만큼 다른 데서 $a$로 옮겨 와, 바꾼 뒤에도 전략의 확률이 그대로입니다. 그래서 이 바꾸기들은 모두 합쳐 이득을 바꾸지 못합니다. 이것이 (2)입니다.

## 증명

:::idea
(1)은 자리마다의 등식을 $Cx = 0$으로 적고 고르당 정리를 쓴다. 해가 없다면 나오는 벡터 $z$의 가장 작은 성분에서 모순이 생긴다. (2)는 (1)을 사람마다 쓴다. (3)은 프로필을 행으로, 바꾸기 $(i, a, b)$를 열로 하는 행렬 게임을 만들고, 그 값이 $0$ 이상임을 (2)로 보인다.
:::

:::hint
(1)에서 $x(a)$에 곱해지는 수를 대각선에, $-q(b, a)$를 나머지 자리에 놓은 정사각행렬을 생각하고, 그 전치행렬과 벡터 $z$의 곱을 $z$의 성분의 차로 적어 보세요.
:::

:::hint
(3)에서 열 쪽의 최적 전략 $w$는 $0$ 이상인 수들입니다. 그 수를 (2)의 $q_i(a, b)$로 쓰면 행 쪽의 이득이 $0$이 되는 전략이 있습니다. 게임의 값은 이 이득과 어떻게 견주어집니까?
:::

:::proof
**(1).** $n = |E|$이고 $g : \{1, \dots, n\} \to E$가 전단사라 하자. $q_{j,l} = q(g(j), g(l))$로 쓰고, $(j, k)$ 성분이
$$
c_{j,k} = \begin{cases} \sum_{l=1}^{n} q_{j,l} - q_{j,j} & (k = j) \\ -q_{k,j} & (k \ne j) \end{cases}
$$
인 $n \times n$ 행렬을 $C$라 하자. $\xi \in \mathbb{R}^n$이면
$$
(C\xi)_j = \xi_j \sum_{l=1}^{n} q_{j,l} - \sum_{k=1}^{n} \xi_k\,q_{k,j}
$$
이다. 그래서 $C\xi = 0$인 $\xi \in \operatorname{Mix}_n$이 있으면 $x = \xi \circ g^{-1}$이 찾는 것이다. 실제로 유한 확률분포의 엔트로피의 (2)에 의해 $x \in \operatorname{PM}(E)$이고, 유한집합 위의 합의 (3)에 의해 두 합을 $g$로 옮길 수 있다.

그런 $\xi$가 없다고 하자. [[gordan-theorem|고르당 정리]]의 (1)의 (가)가 $C$에서 성립하면 그 (3)의 (i)에 의해 $C\xi = 0$, $\xi \ge 0$이고 성분의 합이 $1$인 $\xi$가 있으므로, (가)는 성립하지 않는다. 따라서 (나)가 성립한다. 곧 $C^T z > 0$인 $z \in \mathbb{R}^n$이 있다. 모든 $k$에서
$$
\begin{aligned}
(C^T z)_k &= \sum_{j=1}^{n} c_{j,k}\,z_j \\
&= z_k \sum_{l=1}^{n} q_{k,l} - \sum_{j=1}^{n} q_{k,j}\,z_j \\
&= \sum_{l=1}^{n} q_{k,l}(z_k - z_l)
\end{aligned}
$$
이다. $z_k$가 $z_1, \dots, z_n$ 가운데 가장 작은 $k$를 잡으면([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)) 모든 $l$에서 $q_{k,l} \ge 0$이고 $z_k - z_l \le 0$이므로 $(C^T z)_k \le 0$이다. 이것은 $C^T z > 0$과 어긋난다.

**(2).** $i \in I$마다 $E = S_i$, $q = q_i$로 (1)의 등식을 만족하는 $\operatorname{PM}(S_i)$의 원소 전체의 집합을 $F_i$라 하자. (1)에 의해 $F_i \ne \emptyset$이다. 사람은 $N$명이므로 이런 원소를 하나씩 고르는 일은 유한 번이면 된다. 곧 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (4)의 (i)과 (ii)로 $N$에 대한 귀납을 하면 $\operatorname{Seq}(F_1, \dots, F_N) \ne \emptyset$이다. 그 원소 하나를 $x$라 하면 $x \in X$이다.

$i \in I$라 하고 $U(a) = u_i(\delta_a, x_{-i})$로 쓰자. 상관 균형 항목의 (2)의 (i)에 의해 $\operatorname{inc}_i(m_x; a, b) = x_i(a)\bigl(U(a) - U(b)\bigr)$이다. 유한집합 위의 합의 (4)의 (i)로 나누고, $U(b)$가 있는 합에서 (7)로 더하는 차례를 바꾼 뒤 $a$와 $b$의 이름을 맞바꾸면
$$
\begin{aligned}
&\sum_{a \in S_i} \sum_{b \in S_i} q_i(a, b)\,x_i(a)\bigl(U(a) - U(b)\bigr) \\
&\quad = \sum_{a \in S_i} U(a) \Bigl( x_i(a) \sum_{b \in S_i} q_i(a, b) \\
&\qquad\qquad - \sum_{b \in S_i} x_i(b)\,q_i(b, a) \Bigr)
\end{aligned}
$$
이다. $x_i \in F_i$이므로 괄호 안은 모든 $a$에서 $0$이다. $i$에 대해 더하면 적힌 등식이다.

**(3).** *행렬.* $L = \{(i, a, b) : i \in I,\ a, b \in S_i\}$는 공집합이 아닌 유한집합이다. $M = |S|$, $n = |L|$이라 하고 전단사 $h : \{1, \dots, M\} \to S$와 $l : \{1, \dots, n\} \to L$을 하나씩 잡자. $s = h(r)$, $(i, a, b) = l(k)$일 때 $(r, k)$ 성분이, $s(i) = a$이면 $u_i(s) - u_i(b, s_{-i})$이고 $s(i) \ne a$이면 $0$인 $M \times n$ 행렬을 $D$라 하자.

$p \in \operatorname{PM}(S)$이고 $\eta = p \circ h$라 하자. $\eta \in \operatorname{Mix}_M$이고, 모든 $\eta \in \operatorname{Mix}_M$은 이 꼴이다(유한 확률분포의 엔트로피의 (2)). $l(k) = (i, a, b)$이면 유한집합 위의 합의 (3)에 의해 $(D^T \eta)_k$는 $s(i) = a$인 $s \in S$에 대한 $p(s)\bigl(u_i(s) - u_i(b, s_{-i})\bigr)$의 합이다. 이런 $s$는 $t \in S_{-i}$에 대한 $(a, t)$이므로
$$
(D^T \eta)_k = \operatorname{inc}_i(p; a, b)
$$
이다. 따라서 $p$가 상관 균형인 것은 정확히 $D^T \eta \ge 0$일 때이다.

*값.* $D$가 정하는 행렬 게임의 값을 $v$라 하자. [[minimax-theorem-for-matrix-games|행렬 게임의 최소최대 정리]]의 (1)에 의해
$$
Dw \le v\mathbf{1}_M, \qquad D^T \eta^* \ge v\mathbf{1}_n
$$
인 $w \in \operatorname{Mix}_n$과 $\eta^* \in \operatorname{Mix}_M$이 있다. $q_i(a, b) = w_{l^{-1}((i, a, b))}$로 두면 $q_i$의 값은 모두 $0$ 이상이다. (2)의 $x \in X$를 잡고 $\eta = m_x \circ h$로 두자. 혼합 확장의 (1)의 (i)에 의해 $m_x \in \operatorname{PM}(S)$이므로 $\eta \in \operatorname{Mix}_M$이고, 행렬 게임의 (2)와 앞의 식, (2)에 의해
$$
\begin{aligned}
\langle \eta, Dw \rangle &= \langle D^T \eta, w \rangle \\
&= \sum_{(i,a,b) \in L} q_i(a, b) \\
&\qquad \cdot \operatorname{inc}_i(m_x; a, b) \\
&= 0
\end{aligned}
$$
이다. $Dw \le v\mathbf{1}_M$이므로 [[matrix-game|행렬 게임]]의 (4)의 (i)에 의해 $0 = \langle \eta, Dw \rangle \le v$이다.

*상관 균형.* $D^T \eta^* \ge v\mathbf{1}_n \ge 0$이므로 $p = \eta^* \circ h^{-1}$은 상관 균형이다.
:::

## 예시와 반례

:::example[전략이 둘일 때의 (1)]
$E = \{1, 2\}$, $q(1, 2) = 1$, $q(2, 1) = 2$라 합시다. $q(1, 1)$과 $q(2, 2)$는 등식의 양쪽에 똑같이 들어 있어 아무 값이어도 됩니다. $a = 1$에서의 등식은 $x(1) = 2x(2)$이고 $a = 2$에서의 등식도 같습니다. 그래서 $x = \bigl(\frac{2}{3}, \frac{1}{3}\bigr)$입니다. $1$에서 나가는 세기가 $2$에서 나가는 세기의 절반이므로 $1$에 두 배의 확률을 두어야 오가는 양이 같습니다.
:::

:::example[동전 맞추기의 행렬 $D$]
$A = \begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}$일 때 행렬 $A$, $-A$로 적은 게임에서 행을 $(1, 1)$, $(1, 2)$, $(2, 1)$, $(2, 2)$의 차례로, 열을 $(1, 1, 2)$, $(1, 2, 1)$, $(2, 1, 2)$, $(2, 2, 1)$의 차례로 놓읍시다. $a = b$인 열은 모두 $0$이어서 적지 않습니다.
$$
\begin{pmatrix} 2 & 0 & -2 & 0 \\ -2 & 0 & 0 & 2 \\ 0 & -2 & 2 & 0 \\ 0 & 2 & 0 & -2 \end{pmatrix}
$$
모든 열의 합이 $0$이므로 네 행에 $\frac{1}{4}$씩 두면 모든 열에서 $0$을 얻습니다. 이것이 이 게임의 상관 균형입니다.
:::

:::counterexample[(1)에서 $q$의 값에 음수가 있는 경우]
$E = \{1, 2\}$, $q(1, 2) = 1$, $q(2, 1) = -1$, $q(1, 1) = q(2, 2) = 0$이면 $a = 1$에서의 등식은 $x(1) = -x(2)$입니다. $x(1), x(2) \ge 0$이고 합이 $1$이면 이 등식은 성립할 수 없습니다. 증명에서는 $z_k$가 가장 작을 때 $q_{k,l}(z_k - z_l) \le 0$이라는 곳에 $q$의 값이 $0$ 이상이라는 가정이 쓰입니다.
:::

:::counterexample[(2)의 등식을 만족하지만 혼합 내시 균형이 아닌 프로필]
(2)의 $x$는 $q$에 따라 정해지고, 무게를 매긴 합이 $0$이라는 것만 압니다. 앞의 동전 맞추기에서 $q_1(1, 2) = 1$이고 다른 무게가 모두 $0$이면 (1)의 등식은 사람 $1$에게 $x_1(1) = 0$을 요구하고 사람 $2$에게는 아무것도 요구하지 않습니다. 그래서 $x_1 = \delta_2$, $x_2 = \delta_1$인 프로필도 (2)의 등식을 만족하지만, 사람 $1$이 $1$로 바꾸면 이득이 $-1$에서 $1$로 커지므로 혼합 내시 균형이 아닙니다.
:::

## 확인 질문

:::check[(3)의 증명에 나오는 게임의 값 $v$는 정확히 얼마입니까?]
$0$입니다. 증명에서 $v \ge 0$을 보였습니다. 거꾸로 $a \in S_1$을 하나 잡으면 $(1, a, a)$에 해당하는 열의 성분은 모두 $u_1(s) - u_1(s) = 0$이거나 $0$입니다. 열 쪽이 이 열만 고르면 $D e_k = 0$이므로, 행 쪽이 무엇을 하든 이득은 $0$입니다. 최적 전략 $\eta^*$로도 $v \le \langle \eta^*, De_k \rangle = 0$이므로 $v = 0$입니다.
:::

:::check[이 증명에서 얻은 상관 균형 $p$는 (2)의 $x$가 정하는 $m_x$입니까?]
그렇다고 할 수 없습니다. $m_x$는 열 쪽의 최적 전략 $w$ 하나에 맞추어 이득을 $0$으로 만드는 데만 쓰였습니다. 상관 균형은 행 쪽의 최적 전략 $\eta^*$에서 나오며, 이것은 모든 열에서 $0$ 이상을 보장합니다. 어떤 $x$에서 $m_x$가 상관 균형이면 $x$는 혼합 내시 균형인데, 이 증명은 혼합 내시 균형이 있다는 것을 보이지 않습니다.
:::
