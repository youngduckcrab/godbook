---
title: 반열린 분해의 예
title_en: Examples of Half-Open Decompositions
aliases: [정육면체의 반열린 분해, 정육면체의 단체 분할, 치환의 하강, 순열로 나누는 정육면체, half-open decomposition of the cube, descents of a permutation]
kind: theorem
field: convex-geometry
msc: ["52B20", "05A05"]
level: undergrad
summary: "d차원 정육면체는 좌표의 크기 순서에 따라 d! 개의 단체로 나뉜다. 이 분할은 구별하는 무게에서 나오고, 좌표가 차례로 줄어드는 점을 기준으로 잡으면 반열린 조각은 치환의 하강 자리에서만 순부등식을 갖는다. 조각마다 반열린 평행육면체의 격자점은 하나이고 그 높이는 하강의 개수이다."
requires: [standard-basis, polytope, polytope-face-examples, face-of-a-polytope, faces-by-active-inequalities, relative-interior-of-a-polytope, geometric-simplex, symmetric-group, order-of-symmetric-group, regular-triangulation-of-a-polytope, purity-of-the-regular-triangulation, half-open-decomposition, lattice-points-of-a-half-open-cone]
proof: full
sources:
  - ref: braun-unimodality-ehrhart
    loc: "2.2 절 Example 4, p.6"
    checked: original
    note: "출처는 치환의 하강 집합과 하강의 개수를 정하고, 정육면체의 격자점을 세는 생성함수의 분자가 치환을 하강의 개수로 센 다항식이라고 적는다. (4)에서 높이로 센 평행육면체의 격자점의 수가 이 다항식의 계수에 해당한다. 출처는 n 차원 정육면체에 A_{n−1} 을 적지만, 그 예가 정한 A_n 으로 계산하면 3차원에서 1, 4, 1 을 계수로 갖는 것은 A_3 이다. 출처는 증명을 다른 문헌에 맡긴다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.4 절, 예의 목록의 3(Cube), p.92"
    checked: original
    note: "출처는 정육면체의 생성함수를 적으면서 z^k 의 계수를 하강이 k − 1 개인 치환의 수로 둔다. 이 항목에서 높이 k 인 평행육면체의 격자점은 하강이 k 개인 치환의 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$d$는 자연수이고 $P = [0, 1]^d \subseteq \mathbb{R}^d$는 [[polytope-face-examples|d차원 정육면체]]이다. $S \subseteq \{1, \dots, d\}$에 대하여 $1_S = \sum_{i \in S} e_i$로 둔다($e_i$는 [[standard-basis|표준기저]]). $S_d$는 $\{1, \dots, d\}$의 치환 전체의 [[symmetric-group|대칭군]]이다. $\sigma \in S_d$와 $0 \le k \le d$인 정수 $k$에 대하여
$$
\begin{aligned}
u_{\sigma,k} &= e_{\sigma(1)} + \cdots + e_{\sigma(k)}, \\
A_\sigma &= \{u_{\sigma,0}, u_{\sigma,1}, \dots, u_{\sigma,d}\}
\end{aligned}
$$
로 둔다. $u_{\sigma,0} = 0$이다.

**하강.** $1 \le k \le d - 1$이고 $\sigma(k) > \sigma(k + 1)$인 정수 $k$를 $\sigma$의 **하강**(descent)이라 한다. $\sigma$의 하강 전체의 집합을 $\operatorname{Des} \sigma$로 쓴다.

다음이 성립한다.

1. (무게) $\operatorname{ext} P = \{1_S : S \subseteq \{1, \dots, d\}\}$이다. [[polytope|다포체]] $P$의 극점 $1_S$의 무게를 $|S|(d - |S|)$로 정한 $\omega$는 $P$의 [[regular-triangulation-of-a-polytope|구별하는 무게]]이다. $\mathcal{K}_\omega$의 원소 가운데 크기가 $d + 1$인 것은 정확히 $\sigma \in S_d$에 대한 $A_\sigma$이고, $\sigma \ne \tau$이면 $A_\sigma \ne A_\tau$이다. 따라서 그 개수는 $d!$이다.
2. (단체의 부등식) $\sigma \in S_d$이면 $\operatorname{conv} A_\sigma$는
   $$
   1 \ge x_{\sigma(1)} \ge \cdots \ge x_{\sigma(d)} \ge 0
   $$
   인 $x \in \mathbb{R}^d$ 전체의 집합이다. $x \in \mathbb{R}^d$에서 $u_{\sigma,0}$, $u_{\sigma,k}$($1 \le k \le d - 1$), $u_{\sigma,d}$의 [[purity-of-the-regular-triangulation|무게중심 좌표 함수]]의 값은 차례로 $1 - x_{\sigma(1)}$, $x_{\sigma(k)} - x_{\sigma(k+1)}$, $x_{\sigma(d)}$이다.
3. (반열린 조각) $1 > q_1 > q_2 > \cdots > q_d > 0$인 $q \in \mathbb{R}^d$는 (1)의 $\omega$에 대하여 [[half-open-decomposition|반열린 분해]]의 기준점의 조건을 만족한다. 이 $q$가 정하는 집합은 $I_{A_\sigma} = \{u_{\sigma,k} : k \in \operatorname{Des} \sigma\}$이다. 곧 $H_{A_\sigma}$는 (2)의 부등식을 만족하면서 모든 $k \in \operatorname{Des} \sigma$에서 $x_{\sigma(k)} > x_{\sigma(k+1)}$인 $x$ 전체의 집합이다. 특히 $x \in [0, 1]^d$마다 이 조건을 만족하는 $\sigma \in S_d$가 정확히 하나 있다.
4. (평행육면체의 격자점) $\sigma \in S_d$라 하고 $0 \le k \le d$에서 $w_k = (u_{\sigma,k}, 1) \in \mathbb{Z}^{d+1}$로 두자. $(x, t)$는 반열린 분해의 (6)의 표기이다. $w_0, \dots, w_d$와 $I = \operatorname{Des} \sigma$가 정하는 [[lattice-points-of-a-half-open-cone|반열린 평행육면체]] $\Pi_I$의 격자점은 $\sum_{k \in \operatorname{Des} \sigma} w_k$ 하나이고, 그 마지막 좌표는 $|\operatorname{Des} \sigma|$이다.
5. (작은 차원) 하강이 $i$개인 $\sigma \in S_d$의 개수는 $d = 1$일 때 $i = 0$에서 $1$이고, $d = 2$일 때 $i = 0, 1$에서 차례로 $1$, $1$이며, $d = 3$일 때 $i = 0, 1, 2$에서 차례로 $1$, $4$, $1$이다.
:::

:::english
$d$ is a natural number and $P = [0, 1]^d \subseteq \mathbb{R}^d$ is the $d$-cube. For $S \subseteq \{1, \dots, d\}$ put $1_S = \sum_{i \in S} e_i$ ($e_i$ is the standard basis). $S_d$ is the symmetric group of all permutations of $\{1, \dots, d\}$. For $\sigma \in S_d$ and an integer $k$ with $0 \le k \le d$ put
$$
\begin{aligned}
u_{\sigma,k} &= e_{\sigma(1)} + \cdots + e_{\sigma(k)}, \\
A_\sigma &= \{u_{\sigma,0}, u_{\sigma,1}, \dots, u_{\sigma,d}\}.
\end{aligned}
$$
We have $u_{\sigma,0} = 0$.

**Descents.** An integer $k$ with $1 \le k \le d - 1$ and $\sigma(k) > \sigma(k + 1)$ is called a **descent** of $\sigma$. The set of all descents of $\sigma$ is written $\operatorname{Des} \sigma$.

The following hold.

1. (Weight) $\operatorname{ext} P = \{1_S : S \subseteq \{1, \dots, d\}\}$. The $\omega$ giving the extreme point $1_S$ the weight $|S|(d - |S|)$ is a generic weight of $P$. The elements of $\mathcal{K}_\omega$ of size $d + 1$ are exactly the sets $A_\sigma$ for $\sigma \in S_d$, and $A_\sigma \ne A_\tau$ if $\sigma \ne \tau$. Hence their number is $d!$.
2. (Inequalities of the simplices) If $\sigma \in S_d$, then $\operatorname{conv} A_\sigma$ is the set of all $x \in \mathbb{R}^d$ with
   $$
   1 \ge x_{\sigma(1)} \ge \cdots \ge x_{\sigma(d)} \ge 0.
   $$
   At $x \in \mathbb{R}^d$ the values of the barycentric coordinate functions of $u_{\sigma,0}$, $u_{\sigma,k}$ ($1 \le k \le d - 1$), $u_{\sigma,d}$ are $1 - x_{\sigma(1)}$, $x_{\sigma(k)} - x_{\sigma(k+1)}$, $x_{\sigma(d)}$, respectively.
3. (Half-open pieces) A point $q \in \mathbb{R}^d$ with $1 > q_1 > q_2 > \cdots > q_d > 0$ satisfies the conditions for a reference point of a half-open decomposition with respect to the $\omega$ of (1). The sets determined by this $q$ are $I_{A_\sigma} = \{u_{\sigma,k} : k \in \operatorname{Des} \sigma\}$. That is, $H_{A_\sigma}$ is the set of all $x$ satisfying the inequalities of (2) and $x_{\sigma(k)} > x_{\sigma(k+1)}$ for all $k \in \operatorname{Des} \sigma$. In particular, for each $x \in [0, 1]^d$ there is exactly one $\sigma \in S_d$ satisfying these conditions.
4. (Lattice points of the parallelepipeds) Let $\sigma \in S_d$ and put $w_k = (u_{\sigma,k}, 1) \in \mathbb{Z}^{d+1}$ for $0 \le k \le d$. The notation $(x, t)$ is that of (6) of the entry on half-open decompositions. The half-open parallelepiped $\Pi_I$ determined by $w_0, \dots, w_d$ and $I = \operatorname{Des} \sigma$ has the single lattice point $\sum_{k \in \operatorname{Des} \sigma} w_k$, whose last coordinate is $|\operatorname{Des} \sigma|$.
5. (Small dimensions) The number of $\sigma \in S_d$ with $i$ descents is $1$ at $i = 0$ when $d = 1$; it is $1$, $1$ at $i = 0, 1$, respectively, when $d = 2$; and it is $1$, $4$, $1$ at $i = 0, 1, 2$, respectively, when $d = 3$.
:::

## 직관

정육면체의 점을 받으면 좌표를 큰 것부터 차례로 늘어놓아 봅시다. 좌표가 모두 다르면 늘어놓는 순서가 하나로 정해지고, 순서마다 단체 하나가 대응합니다. 문제는 같은 좌표가 있는 점입니다. 이런 점은 여러 단체의 경계에 있습니다. 같은 좌표끼리는 번호가 작은 것을 먼저 쓴다고 약속하면 순서가 하나로 정해집니다. 이 약속대로 늘어놓은 순서에서 번호가 줄어드는 자리, 곧 하강에서는 좌표가 실제로 줄어들어야 합니다. 이것이 (3)의 순부등식입니다.

이 약속은 기준점 $q$를 첫째 좌표가 가장 크고 뒤로 갈수록 작아지게 잡은 것과 같습니다. $x$를 $q$ 쪽으로 조금 옮기면 같던 좌표들이 번호 순서대로 벌어지기 때문입니다.

무게 $|S|(d - |S|)$는 가운데 크기의 집합일수록 큽니다. 서로 포함하지 않는 두 집합 $S$, $T$를 함께 쓰는 것보다 $S \cup T$와 $S \cap T$를 쓰는 것이 더 싸므로, 가장 싼 방법에는 포함 관계로 한 줄로 늘어선 집합만 남습니다.

## 증명

:::idea
$1_S + 1_T = 1_{S \cup T} + 1_{S \cap T}$이므로, 볼록 결합에 서로 포함하지 않는 $S$, $T$가 함께 쓰이면 둘을 $S \cup T$, $S \cap T$로 조금 바꿔 무게를 줄일 수 있다. 그래서 최솟값을 주는 받침은 포함 관계로 한 줄로 늘어선 집합들이고, 이런 집합들은 한 $A_\sigma$ 안에 든다.
:::

:::hint
한 줄로 늘어선 집합들을 품는 $A_\sigma$를 찾으려면, 더 많은 집합에 드는 번호를 앞에 놓습니다.
:::

:::hint
(3)에서 $q_{\sigma(k)} - q_{\sigma(k+1)}$의 부호는 $\sigma(k)$와 $\sigma(k+1)$의 크기로 정해집니다.
:::

:::proof
[[purity-of-the-regular-triangulation|차원이 가장 높은 단체로 덮기]]를 줄여서 순수성 항목이라 부른다.

**(2)의 증명.** $x \in \mathbb{R}^d$와 실수 $c_0, \dots, c_d$에 대하여 $\sum_{k=0}^{d} c_k u_{\sigma,k}$의 $\sigma(j)$번째 좌표는 $u_{\sigma,k}$가 $k \ge j$일 때만 이 좌표가 $1$이므로 $c_j + c_{j+1} + \cdots + c_d$이다. 따라서 $\sum_k c_k u_{\sigma,k} = x$이고 $\sum_k c_k = 1$인 것은 정확히 모든 $j \in \{1, \dots, d\}$에서 $c_j + \cdots + c_d = x_{\sigma(j)}$이고 $c_0 + \cdots + c_d = 1$일 때이고, 이것은 정확히
$$
\begin{aligned}
c_0 &= 1 - x_{\sigma(1)}, \\
c_k &= x_{\sigma(k)} - x_{\sigma(k+1)} \\
&\qquad (1 \le k \le d - 1), \\
c_d &= x_{\sigma(d)}
\end{aligned}
$$
일 때이다. 합이 $0$이고 $\sum_k c_k u_{\sigma,k} = 0$인 $c$도 같은 계산으로 $0$뿐이므로 $A_\sigma$는 [[geometric-simplex|기하적으로 독립]]이고 원소가 $d + 1$개이다. $A_\sigma \subseteq P$이고 $\dim P = d$이므로 무게중심 좌표 함수는 순수성 항목의 (4)의 것이고, $\operatorname{Dir} P = \mathbb{R}^d$에서 그 값은 두 식으로 하나로 정해지므로 위의 $c_k$이다. $\operatorname{conv} A_\sigma$는 그 항목의 (4)의 (ii)에 의해 값이 모두 $0$ 이상인 점 전체이다.

**(1)의 증명.** 단체, 정육면체, 교차다포체의 면의 (2)에 의해 $P$의 $0$차원 [[face-of-a-polytope|면]]은 정확히 $\{1_S\}$들이고, [[faces-by-active-inequalities|등호로 정하는 면]]의 (5)에 의해 이것이 극점들이다. $S \ne T$이면 $1_S \ne 1_T$이므로 무게와 볼록 계수의 자리를 번호 대신 $S$로 적는다.

$x \in P$라 하자. 무게로 만드는 단체 분할의 (1)의 (i)에 의해 $\Lambda(x)$에서 최솟값을 주는 $\lambda$가 있다. $\lambda_S > 0$, $\lambda_T > 0$이면 $S \subseteq T$이거나 $T \subseteq S$임을 보인다. 그렇지 않다고 하고 $U = S \cup T$, $L = S \cap T$라 하자. $S$, $T$, $U$, $L$은 서로 다르고 $1_S + 1_T = 1_U + 1_L$이다. $\varepsilon = \min\{\lambda_S, \lambda_T\}$로 두고 $S$와 $T$의 계수에서 $\varepsilon$을 빼고 $U$와 $L$의 계수에 $\varepsilon$을 더하면 다시 $\Lambda(x)$의 원소이다. $a = |S|$, $b = |T|$, $l = |L|$이라 하면 $|U| = a + b - l$이고, $k(d - k) = dk - k^2$이므로 무게의 합은
$$
\begin{aligned}
&\varepsilon\bigl(a^2 + b^2 - (a + b - l)^2 - l^2\bigr) \\
&\quad = -2\varepsilon(a - l)(b - l)
\end{aligned}
$$
만큼 변한다. $l < a$이고 $l < b$이므로 이것은 음수이고, $\lambda$가 최솟값을 준다는 데 어긋난다.

(가) $\mathcal{F}$가 $\{1, \dots, d\}$의 부분집합의 모임이고 어느 두 원소도 한쪽이 다른 쪽을 포함한다고 하자. 모든 $T \in \mathcal{F}$에서 $1_T \in A_\sigma$인 $\sigma \in S_d$가 있다. $i$를 품는 $\mathcal{F}$의 원소의 개수를 $r(i)$라 하고, $r(i)$가 큰 것부터, 같으면 $i$가 작은 것부터 늘어놓은 순서를 $\sigma(1), \dots, \sigma(d)$라 하자. $T \in \mathcal{F}$이고 $i \in T$, $j \notin T$라 하자. $j$를 품는 $\mathcal{F}$의 원소는 $T$에 포함되지 않으므로 $T$를 포함하고, 따라서 $i$를 품는다. $T$는 $i$를 품고 $j$를 품지 않으므로 $r(i) > r(j)$이다. 그러므로 $T$의 원소는 모두 $T$에 들지 않는 원소보다 앞에 놓이고, $T = \{\sigma(1), \dots, \sigma(|T|)\}$이다. 곧 $1_T = u_{\sigma,|T|}$이다.

$\lambda$와 $\lambda'$이 모두 $x$에서 최솟값을 준다고 하자. $\nu = \tfrac{1}{2}(\lambda + \lambda')$도 최솟값을 주므로, $\nu_S > 0$인 $S$ 전체의 모임은 (가)의 가정을 만족하고 이 $1_S$들은 한 $A_\sigma$에 든다. $\lambda$와 $\lambda'$은 이 자리 밖에서 $0$이고 $A_\sigma$는 (2)의 증명에 의해 기하적으로 독립이므로 $\lambda = \lambda'$이다. 따라서 $\omega$는 구별하는 무게이다.

$A \in \mathcal{K}_\omega$이고 $|A| = d + 1$이면 지금 보인 것에 의해 $A \subseteq A_\sigma$인 $\sigma$가 있고, $|A_\sigma| = d + 1$이므로 $A = A_\sigma$이다. 거꾸로 $\sigma \in S_d$라 하자. $1 > x_{\sigma(1)} > \cdots > x_{\sigma(d)} > 0$인 점 $x$를 잡는다. 순수성 항목의 (1)에 의해 $x \in \operatorname{conv} A$이고 $|A| = d + 1$인 $A \in \mathcal{K}_\omega$가 있고, 방금 보인 것에 의해 $A = A_\tau$인 $\tau \in S_d$가 있다. (2)에 의해 $x_{\tau(1)} \ge \cdots \ge x_{\tau(d)}$이고 $x$의 좌표는 서로 다르므로 $\tau = \sigma$이다. 곧 $A_\sigma \in \mathcal{K}_\omega$이다. 이 $x$는 $\tau \ne \sigma$이면 $\operatorname{conv} A_\tau$에 들지 않으므로 $A_\sigma \ne A_\tau$이다. $|S_d| = d!$이다([[order-of-symmetric-group|대칭군의 원소의 개수]]의 (3)).

**(3)의 증명.** $P$는 모든 $i$에서 $-x_i \le 0$, $x_i \le 1$인 점 전체이고 이 부등식 가운데 $P$의 모든 점에서 등호인 것은 없으므로, [[relative-interior-of-a-polytope|상대 내부]]의 (1)에 의해 $\operatorname{relint} P$는 모든 $i$에서 $0 < x_i < 1$인 점 전체이다. 따라서 $q \in \operatorname{relint} P$이다. (2)에 의해 $q$에서 $u_{\sigma,0}$과 $u_{\sigma,d}$의 좌표 $1 - q_{\sigma(1)}$과 $q_{\sigma(d)}$는 양수이고, $1 \le k \le d - 1$에서 $q_{\sigma(k)} - q_{\sigma(k+1)}$은 $\sigma(k) < \sigma(k+1)$이면 양수, $\sigma(k) > \sigma(k+1)$이면 음수이다. 어느 것도 $0$이 아니므로 $q$는 조건을 만족하고, 음수인 것은 정확히 $k \in \operatorname{Des} \sigma$인 자리이다. 나머지는 (2)와 반열린 분해의 정의, 그 항목의 (2)이다.

**(4)의 증명.** 반열린 분해의 (6)에 의해 $w_0, \dots, w_d$는 일차독립이다. $(x, t) = \sum_k \lambda_k w_k$이면 (2)의 증명과 같은 계산으로 $\lambda_0 = t - x_{\sigma(1)}$, $\lambda_k = x_{\sigma(k)} - x_{\sigma(k+1)}$($1 \le k \le d - 1$), $\lambda_d = x_{\sigma(d)}$이다. $(x, t) \in \mathbb{Z}^{d+1}$이면 $\lambda_k$는 모두 정수이다. $0 \le \lambda_k < 1$인 정수는 $0$뿐이고 $0 < \lambda_k \le 1$인 정수는 $1$뿐이므로 $\Pi_I$의 격자점은 $k \in \operatorname{Des} \sigma$에서 $\lambda_k = 1$, 나머지에서 $\lambda_k = 0$인 점 하나이다. $w_k$의 마지막 좌표는 $1$이다.

**(5)의 증명.** $\sigma$를 값의 열 $\sigma(1)\,\sigma(2) \cdots \sigma(d)$로 적는다. $d = 1$이면 $1$ 하나이고 하강이 없다. $d = 2$이면 $12$는 하강이 없고 $21$은 하나이다. $d = 3$이면 $123$은 하강이 없고, $132$, $213$, $231$, $312$는 하나, $321$은 둘이다.
:::

## 예시와 반례

:::example[정사각형을 세는 두 방법]
$n$이 자연수일 때 $n[0, 1]^2$의 격자점은 $(n + 1)^2$개입니다. 두 닫힌 삼각형 $x_1 \ge x_2$와 $x_2 \ge x_1$의 격자점은 각각 $\tfrac{1}{2}(n + 1)(n + 2)$개이므로 더하면 $(n + 1)(n + 2)$개이고, 대각선의 $n + 1$개를 두 번 셌으므로 한 번 빼서 $(n + 1)^2$개를 얻습니다.

(3)의 반열린 조각을 쓰면 뺄 것이 없습니다. $\sigma = 12$의 조각은 $1 \ge x_1 \ge x_2 \ge 0$이고 $\sigma = 21$의 조각은 $1 \ge x_2 > x_1 \ge 0$입니다. $n$배한 두 조각의 격자점은 $\tfrac{1}{2}(n + 1)(n + 2)$개와 $\tfrac{1}{2}n(n + 1)$개이고, 더하면 $(n + 1)^2$개입니다.
:::

:::example[정육면체의 여섯 조각]
$d = 3$이면 여섯 조각은 다음과 같습니다. 모두 $1$ 이하이고 $0$ 이상이라는 조건은 줄였습니다.

- $123$: $x_1 \ge x_2 \ge x_3$
- $132$: $x_1 \ge x_3 > x_2$
- $213$: $x_2 > x_1 \ge x_3$
- $231$: $x_2 \ge x_3 > x_1$
- $312$: $x_3 > x_1 \ge x_2$
- $321$: $x_3 > x_2 > x_1$

정육면체의 꼭짓점 여덟 개는 첫 조각에 넷, 하강이 하나인 네 조각에 하나씩 들고, 마지막 조각에는 들지 않습니다. 예컨대 $(1, 0, 1)$은 $132$의 조각에 듭니다. 가운데 점 $\bigl(\tfrac{1}{2}, \tfrac{1}{2}, \tfrac{1}{2}\bigr)$은 여섯 단체 모두에 들지만 조각으로는 $123$의 것에만 듭니다.
:::

:::counterexample[무게가 집합의 크기의 제곱일 때]
$d = 2$에서 $1_S$의 무게를 $|S|^2$으로 정하면 $(0, 0)$, $(1, 0)$, $(0, 1)$, $(1, 1)$의 무게는 $0$, $1$, $1$, $4$입니다. 이번에는 $\tfrac{1}{2}(1, 0) + \tfrac{1}{2}(0, 1)$이 $\tfrac{1}{2}(0, 0) + \tfrac{1}{2}(1, 1)$보다 쌉니다. 이 무게도 구별하는 무게이지만, 정사각형을 다른 대각선으로 나누므로 (2)의 단체를 주지 않습니다.
:::

## 확인 질문

:::check[같은 좌표가 있는 점]
$d = 4$이고 $x = \bigl(\tfrac{1}{3}, \tfrac{2}{3}, \tfrac{1}{3}, \tfrac{2}{3}\bigr)$입니다. $x$가 드는 조각의 $\sigma$는 무엇입니까?

---

큰 좌표부터, 같으면 번호가 작은 것부터 늘어놓으면 $\sigma = 2413$입니다. 하강은 $k = 2$ 하나이고($4 > 1$), 그 자리에서 $x_4 = \tfrac{2}{3} > \tfrac{1}{3} = x_1$입니다.
:::

:::check[모든 자리에 순부등식이 있는 조각]
$\operatorname{Des} \sigma = \{1, \dots, d - 1\}$인 $\sigma$는 무엇이고, $n$이 자연수일 때 $nH_{A_\sigma}$에 격자점이 있는 것은 언제입니까?

---

$\sigma$는 $d, d - 1, \dots, 1$로 늘어놓은 치환 하나입니다. 격자점은 $n \ge x_d > x_{d-1} > \cdots > x_1 \ge 0$인 정수점이므로 $n \ge d - 1$일 때 있고, 그보다 작으면 없습니다.
:::
