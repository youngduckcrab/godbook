---
title: 초–라솁스키 정리
title_en: Chow–Rashevskii Theorem
aliases: [초의 정리, 라솁스키–초 정리, 괄호 생성 조건, Chow's theorem, Chow-Rashevskii theorem, bracket generating condition, Hörmander condition]
kind: theorem
field: control-theory
msc: ["93B05", "93B27", "53C17"]
level: undergrad
summary: 표류항이 없는 제어계에서, 주어진 벡터장들과 그 괄호를 거듭 취해 얻는 벡터장들이 모든 점에서 모든 방향을 만들면, 연결인 열린집합의 어느 두 점도 제어로 이을 수 있다.
requires: [lie-bracket-of-vector-fields, equilibrium-and-stability, flow-of-an-autonomous-system, differentiable-dependence-on-initial-values, rules-for-k-times-continuously-differentiable-maps, inverse-function-theorem, connected-space, rank-of-a-matrix, independent-list-extension, kernel-of-transpose-product, open-set-in-metric-space, smooth-bump-functions, linear-combination-and-span, linear-independence, equivalence-relation]
proof: full
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "1.2.3 소절, Theorem 8 과 그 증명, p.28"
    checked: original
    note: "출처는 상태 공간이 3차원이고 벡터장이 둘인 경우에 증명의 줄거리를 적는다. 이 항목의 증명은 흐름의 합성의 야코비 행렬의 계수를 가장 크게 하는 다른 길이다."
  - ref: simic-geometric-control-theory
    loc: "2절, Definition 2.5, Theorem 2.6, Corollary 2.7, p.6"
    checked: original
    note: "출처는 다양체 위의 분포에 대한 진술로 적고 증명은 적지 않는다. 표류항이 없는 제어계의 제어가능성은 Corollary 2.7 이다."
  - ref: giannotti-spiro-zoppello-chow-rashevskii
    loc: "3.2절, Theorem 3.3, p.7; 4절, pp.7–12"
    checked: original
    note: "출처의 4절은 거듭 취한 괄호마다 흐름을 합성한 사상을 만들어 증명한다. 이 항목은 접하는 벡터장의 괄호가 접한다는 것을 쓰고, 그런 사상을 만들지 않는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$은 자연수이고 $\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 [[open-set-in-metric-space|열린집합]]이며, $X_1, \dots, X_m$은 $\Omega$ 위의 [[lie-bracket-of-vector-fields|매끄러운 벡터장]]이다. 표류항이 없는 제어계
$$
x' = u_1X_1(x) + \cdots + u_mX_m(x)
$$
를 생각한다. $x$에서 출발한 $x' = X_i(x)$의 [[equilibrium-and-stability|최대 해]]의 시각 $t$에서의 값을, 그 해가 시각 $t$에서 정의될 때 $\varphi^i_t(x)$로 쓴다.

**흐름으로 잇기.** $x, y \in \Omega$라 하자. 자연수 $r$과 번호 $i_1, \dots, i_r \in \{1, \dots, m\}$, 실수 $t_1, \dots, t_r$이 있어
$$
y = \varphi^{i_r}_{t_r}(\cdots\varphi^{i_2}_{t_2}(\varphi^{i_1}_{t_1}(x))\cdots)
$$
이고 오른쪽 값들이 안쪽부터 모두 정의될 때, $x$를 $y$로 **흐름으로 이을 수 있다**고 한다. $x$에서 흐름으로 이을 수 있는 점 전체의 집합을 $\mathcal{A}(x)$로 쓴다.

**괄호 생성 조건.** $\mathcal{B}_1 = \{X_1, \dots, X_m\}$이라 하고, $k \ge 1$에 대하여 $\mathcal{B}_{k+1}$은 $\mathcal{B}_k$의 원소들과 $Y, Z \in \mathcal{B}_k$의 리 괄호 $[Y, Z]$들로 이루어진 집합이라 하자. 이 집합들 가운데 어느 하나에 드는 벡터장을 $X_1, \dots, X_m$의 **거듭 괄호**라 한다. 거듭 괄호들의 $x$에서의 값이 $\mathbb{R}^n$을 [[linear-combination-and-span|생성]]할 때, $x$에서 **괄호 생성 조건**(bracket generating condition)이 성립한다고 한다.

$\Omega$의 모든 점에서 괄호 생성 조건이 성립한다고 하자. 그러면 다음이 성립한다.

1. (가까운 점) 모든 $x \in \Omega$에서 $\mathcal{A}(x)$는 $x$를 품는 열린집합이다.
2. (모든 점) $\Omega$가 [[connected-space|연결]]이면 모든 $x \in \Omega$에서 $\mathcal{A}(x) = \Omega$이다.
3. (제어로 읽기) $\Omega$가 연결이면, 모든 $x, y \in \Omega$와 모든 $T > 0$에 대하여 $[0, T]$를 유한 개로 나눈 구간마다 상수인 $u = (u_1, \dots, u_m)$이 있어, $x$에서 출발한 제어계의 해가 $[0, T]$에서 정의되고 시각 $T$에 $y$에 이른다. 나눈 구간마다 $u$의 성분은 많아야 하나만 $0$이 아니게 할 수 있다.
:::

:::english
Let $n$, $m$ be natural numbers, $\Omega$ a nonempty open subset of $\mathbb{R}^n$ and $X_1, \dots, X_m$ smooth vector fields on $\Omega$. Consider the driftless control system
$$
x' = u_1X_1(x) + \cdots + u_mX_m(x).
$$
We write $\varphi^i_t(x)$ for the value at time $t$ of the maximal solution of $x' = X_i(x)$ starting at $x$, when that solution is defined at time $t$.

**Joining by flows.** Let $x, y \in \Omega$. If there are a natural number $r$, indices $i_1, \dots, i_r \in \{1, \dots, m\}$ and real numbers $t_1, \dots, t_r$ with
$$
y = \varphi^{i_r}_{t_r}(\cdots\varphi^{i_2}_{t_2}(\varphi^{i_1}_{t_1}(x))\cdots),
$$
all values on the right being defined from the inside, we say that $x$ **can be joined to $y$ by flows**. The set of all points to which $x$ can be joined by flows is written $\mathcal{A}(x)$.

**Bracket generating condition.** Put $\mathcal{B}_1 = \{X_1, \dots, X_m\}$ and, for $k \ge 1$, let $\mathcal{B}_{k+1}$ consist of the elements of $\mathcal{B}_k$ and the Lie brackets $[Y, Z]$ of $Y, Z \in \mathcal{B}_k$. A vector field in one of these sets is called an **iterated bracket** of $X_1, \dots, X_m$. When the values at $x$ of the iterated brackets span $\mathbb{R}^n$, we say that the **bracket generating condition** holds at $x$.

Suppose that the bracket generating condition holds at every point of $\Omega$. Then the following hold.

1. (Nearby points) For every $x \in \Omega$, $\mathcal{A}(x)$ is an open set containing $x$.
2. (All points) If $\Omega$ is connected, then $\mathcal{A}(x) = \Omega$ for every $x \in \Omega$.
3. (In terms of controls) If $\Omega$ is connected, then for all $x, y \in \Omega$ and every $T > 0$ there is $u = (u_1, \dots, u_m)$, constant on each of finitely many intervals dividing $[0, T]$, such that the solution of the control system starting at $x$ is defined on $[0, T]$ and reaches $y$ at time $T$. One can arrange that on each of these intervals at most one component of $u$ is nonzero.
:::

## 직관

조종할 수 있는 방향이 둘뿐인데 셋째 방향으로도 갈 수 있을까요? [[lie-bracket-of-vector-fields|벡터장의 리 괄호]]는 두 방향을 섞어 얻는 새 방향을 알려 줍니다. 괄호로 얻은 방향과 원래 방향을 다시 섞으면 또 새 방향이 나올 수 있습니다. 이렇게 거듭해서 모든 방향이 나오면 어디로든 갈 수 있다는 것이 이 정리입니다.

증명은 거꾸로 생각합니다. 흐름을 여러 번 따라가서 닿는 점들이 $\Omega$보다 차원이 낮은 곡면 조각만 채운다고 해 봅시다. 그 조각이 더는 두꺼워지지 않는다면 모든 $X_i$가 그 조각에 접해야 합니다. 접하지 않는 $X_i$가 있으면 그 방향으로 조금 더 따라가서 한 차원 더 큰 조각을 얻기 때문입니다. 그런데 접하는 벡터장의 괄호는 다시 접하므로 거듭 괄호가 모두 그 조각에 접하고, 괄호 생성 조건에 어긋납니다.

표류항이 없다는 것이 중요합니다. $X_i$를 따라 앞으로도 뒤로도 갈 수 있으므로, 간 길을 되짚어 올 수 있습니다. 되짚어 올 수 없는 제어계에서는 같은 괄호 조건이 있어도 결론이 거짓일 수 있습니다.

이 정리는 갈 수 있다는 것만 말하고 어떻게 가는지는 말하지 않습니다. 짧은 길을 고르는 문제는 따로 풀어야 합니다.

## 증명

:::idea
흐름의 합성을 시각들의 함수로 보고, 그 야코비 행렬의 계수가 가장 커지는 곳을 잡는다. 거기에서 얻은 곡면 조각에 모든 $X_i$가 접한다는 것을 보인다.
:::

:::hint
흐름을 하나 더 붙이면 야코비 행렬에 열 $X_i(\text{도착점})$가 하나 더 생긴다.
:::

:::hint
벡터장의 리 괄호의 (3)에 의해 거듭 괄호도 모두 조각에 접한다.
:::

:::hint
가장 큰 계수가 $n$이면 도착점의 둘레가 채워진다. 그 둘레를 흐름을 되짚어 $x$의 둘레로 옮긴다.
:::

:::proof
**1단계: 잇기는 동치관계이다.** $\varphi^i_0(x) = x$이므로 $x \in \mathcal{A}(x)$이다. $y = \varphi^i_t(x)$이면 [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (2)에 의해 $x = \varphi^i_{-t}(y)$이므로, 합성을 바깥쪽부터 되짚으면 $y \in \mathcal{A}(x)$일 때 $x \in \mathcal{A}(y)$이다. 합성을 이어 쓰면 $y \in \mathcal{A}(x)$이고 $z \in \mathcal{A}(y)$일 때 $z \in \mathcal{A}(x)$이다. 따라서 흐름으로 이을 수 있다는 것은 $\Omega$ 위의 [[equivalence-relation|동치관계]]이고, $y \in \mathcal{A}(x)$이면 $\mathcal{A}(y) = \mathcal{A}(x)$이다.

**2단계: 흐름의 합성.** $x \in \Omega$를 고정한다. 번호의 열 $w = (i_1, \dots, i_r)$, $r \ge 1$에 대하여
$$
F_w(t_1, \dots, t_r) = \varphi^{i_r}_{t_r}(\cdots\varphi^{i_1}_{t_1}(x)\cdots)
$$
라 하고, 오른쪽이 정의되는 $(t_1, \dots, t_r)$ 전체의 집합을 $O_w \subseteq \mathbb{R}^r$이라 하자. 자율 연립 방정식의 흐름의 (3)의 (ii)에 의해 $\varphi^i_t(z)$가 정의되는 $(t, z)$ 전체의 집합은 열린집합이고, [[differentiable-dependence-on-initial-values|초깃값에 대한 미분가능성]]의 (5)에 의해 거기에서 $\varphi^i_t(z)$는 $(t, z)$의 함수로 매끄럽다. 따라서 $r$에 관한 귀납법과 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (5)에 의해 $O_w$는 $0$을 품는 열린집합이고 $F_w : O_w \to \Omega$는 매끄럽다.

모든 $w$와 모든 $t \in O_w$에 대한 $DF_w(t)$의 [[rank-of-a-matrix|계수]] 가운데 가장 큰 것을 $k$라 하자. 계수는 $0$ 이상 $n$ 이하인 정수이므로 가장 큰 것이 있다.

**3단계: $k \ge 1$이다.** $k = 0$이라 하자. $w = (i)$이면 $DF_w(0)$의 하나뿐인 열은 $X_i(x)$이므로 모든 $i$에서 $X_i(x) = 0$이다. $Y(x) = Z(x) = 0$이면
$$
\begin{aligned}
[Y, Z](x) &= DZ(x)Y(x) \\
&\quad - DY(x)Z(x) = 0
\end{aligned}
$$
이므로, 귀납법으로 모든 거듭 괄호의 $x$에서의 값이 $0$이다. $n \ge 1$이므로 이것은 $x$에서의 괄호 생성 조건에 어긋난다.

**4단계: 단사인 조각.** $DF_w(t^\circ)$의 계수가 $k$인 $w = (i_1, \dots, i_r)$과 $t^\circ \in O_w$를 잡는다. $DF_w(t^\circ)$의 열 가운데 [[linear-independence|일차독립]]인 $k$개를 고르고, 그 번호를 $j_1 < \cdots < j_k$라 하자. $t^\circ$의 $j_1, \dots, j_k$번째 성분을 변수 $\tau_1, \dots, \tau_k$로 바꾸고 나머지 성분은 그대로 둔 점을 $\iota(\tau)$라 하고, $G(\tau) = F_w(\iota(\tau))$라 하자. $\iota(\tau^\circ) = t^\circ$인 $\tau^\circ$의 둘레에서 $G$는 정의되고 매끄러우며, $DG(\tau)$의 열은 $DF_w(\iota(\tau))$의 $j_1, \dots, j_k$번째 열이다. $\det(DG(\tau)^TDG(\tau))$는 $\tau$의 연속함수이고, [[kernel-of-transpose-product|AᵀA 의 핵과 가역성]]의 (4)에 의해 이것이 $0$이 아닌 것은 정확히 $DG(\tau)$의 열이 일차독립일 때이다. 따라서 $\tau^\circ$를 품는 열린집합 $U \subseteq \mathbb{R}^k$가 있어, 모든 $\tau \in U$에서 $G(\tau)$가 정의되고 $DG(\tau)$가 단사이다.

**5단계: 모든 $X_i$가 조각에 접한다.** $\tau \in U$이고 $1 \le i \le m$이라 하자. $w$의 끝에 $i$를 붙인 열을 $w'$이라 하면
$$
F_{w'}(t, s) = \varphi^i_s(F_w(t))
$$
이다. $(\iota(\tau), 0) \in O_{w'}$에서 $DF_{w'}$의 처음 $r$개의 열은 $DF_w(\iota(\tau))$의 열이고 마지막 열은 $X_i(G(\tau))$이다. 만일 $X_i(G(\tau)) \notin \operatorname{Ran} DG(\tau)$이면, $DG(\tau)$의 일차독립인 열 $k$개에 $X_i(G(\tau))$를 덧붙인 것은 [[independent-list-extension|일차독립인 열에 벡터 덧붙이기]]의 (1)에 의해 일차독립이다. 그러면 이 점에서 $DF_{w'}$의 계수가 $k + 1$ 이상이고, $k$의 정의에 어긋난다. 따라서 모든 $\tau \in U$와 모든 $i$에서 $X_i(G(\tau)) \in \operatorname{Ran} DG(\tau)$이다.

**6단계: $k = n$이다.** [[lie-bracket-of-vector-fields|벡터장의 리 괄호]]의 (3)과 귀납법에 의해, 모든 거듭 괄호 $Y$와 모든 $\tau \in U$에서 $Y(G(\tau)) \in \operatorname{Ran} DG(\tau)$이다. $G(\tau^\circ)$에서 괄호 생성 조건이 성립하므로 $\operatorname{Ran} DG(\tau^\circ) = \mathbb{R}^n$이다. $\operatorname{Ran} DG(\tau^\circ)$의 차원은 $k$이므로 $k = n$이다.

**7단계: (1)의 증명.** $y = G(\tau^\circ) = F_w(t^\circ)$라 하자. $DG(\tau^\circ)$는 $\mathbb{R}^n$에서 $\mathbb{R}^n$으로 가는 가역인 선형사상이므로 [[inverse-function-theorem|다변수 역함수 정리]]의 (1)에 의해 $y \in N \subseteq G(U)$인 열린집합 $N$이 있다. $G$의 값은 $F_w$의 값이므로 $N \subseteq \mathcal{A}(x)$이다. 이제
$$
\Theta(z) = \varphi^{i_r}_{t^\circ_r}(\cdots\varphi^{i_1}_{t^\circ_1}(z)\cdots)
$$
라 하자. $\Theta(x) = y$이고, 자율 연립 방정식의 흐름의 (4)의 (ii)를 $r$번 쓰면 $x$를 품는 열린집합 $N'$이 있어 모든 $z \in N'$에서 $\Theta(z)$가 정의되고 $N$에 든다. 그러면 $\Theta(z) \in \mathcal{A}(z)$이고 $\Theta(z) \in \mathcal{A}(x)$이므로 1단계에 의해 $z \in \mathcal{A}(x)$이다. 곧 $x \in N' \subseteq \mathcal{A}(x)$이다.

$x$는 $\Omega$의 임의의 점이었다. $y \in \mathcal{A}(x)$이면 $y$를 품고 $\mathcal{A}(y) = \mathcal{A}(x)$에 포함되는 열린집합이 있으므로 $\mathcal{A}(x)$는 열린집합이다.

**(2)** $x \in \Omega$라 하자. 1단계에 의해 $\Omega - \mathcal{A}(x)$는 $z \notin \mathcal{A}(x)$인 $z$에 대한 $\mathcal{A}(z)$들의 합집합이고, (1)에 의해 열린집합이다. $\mathcal{A}(x)$는 열린집합이면서 닫힌집합이고 공집합이 아니므로 [[connected-space|연결공간]]의 (1)에 의해 $\mathcal{A}(x) = \Omega$이다.

**(3)** (2)에 의해 $y$는 흐름의 합성으로 적힌다. $S = |t_1| + \cdots + |t_r|$이라 하자. $S = 0$이면 $y = x$이고 $u = 0$으로 충분하다. $S > 0$이라 하자. $t_l = 0$인 흐름은 점을 움직이지 않으므로 빼도 된다. $[0, T]$를 길이가 $T|t_l|/S$인 구간으로 차례로 나누고, $l$번째 구간에서 $u_{i_l}$을 $S/T$에 $t_l$의 부호를 곱한 수로, 나머지 성분을 $0$으로 둔다. $c$가 실수이고 $z(s) = \varphi^i_{cs}(z_0)$이면 $z' = cX_i(z)$이므로, 이 제어의 해는 $l$번째 구간에서 $\varphi^{i_l}$을 시각 $t_l$만큼 따라간다. 따라서 시각 $T$에 $y$에 이른다.
:::

## 예시와 반례

:::example[평면 위의 두 벡터장]
$\mathbb{R}^2$에서 $X_1(x) = (1, 0)$, $X_2(x) = (0, x_1)$이라 합시다. $x_1 = 0$인 점에서 $X_2$는 $0$이라 둘째 방향으로 바로 갈 수 없습니다. 그러나 $[X_1, X_2](x) = (0, 1)$이므로 모든 점에서 괄호 생성 조건이 성립하고, 어느 두 점도 이을 수 있습니다. 실제로 $x_1 \ne 0$인 곳으로 비켜 가서 둘째 방향으로 움직인 뒤 돌아오면 됩니다.
:::

:::counterexample[표류항이 있을 때]
$\mathbb{R}^2$에서 $f(x) = (x_2^2, 0)$, $g(x) = (0, 1)$이고 제어계가 $x' = f(x) + ug(x)$라 합시다. $[g, f](x) = (2x_2, 0)$이고 $[g, [g, f]](x) = (2, 0)$이므로 $f$, $g$의 거듭 괄호는 모든 점에서 $\mathbb{R}^2$을 생성합니다. 그런데 $x_1' = x_2^2 \ge 0$이므로 어떤 제어로도 $x_1$을 줄일 수 없습니다. $f$를 거꾸로 따라갈 수 없어서 증명의 1단계가 성립하지 않습니다.
:::

:::counterexample[괄호 생성 조건은 필요조건이 아니다]
[[smooth-bump-functions|매끄러운 범프 함수]]의 (1)의 $\lambda$는 $t \le 0$이면 $0$이고 $t > 0$이면 양수인 매끄러운 함수입니다. $\mathbb{R}^2$에서 $X_1(x) = (1, 0)$, $X_2(x) = (0, \lambda(x_1))$이라 합시다. $x_1 < 0$인 점의 둘레에서 $X_2 = 0$이므로 그 점에서 거듭 괄호의 값은 모두 $(1, 0)$의 실수배이고, 괄호 생성 조건은 성립하지 않습니다. 그래도 $x_1 = 1$인 곳까지 가서 둘째 방향으로 움직이고 돌아오면 어느 두 점도 이어집니다.
:::

:::counterexample[연결이 아닐 때]
$\Omega = \{x \in \mathbb{R} : x \ne 0\}$이고 $m = 1$, $X_1(x) = 1$이라 합시다. 괄호 생성 조건은 모든 점에서 성립하지만 $\mathcal{A}(1)$은 양수 전체이고 $-1$을 품지 않습니다. 해가 $\Omega$ 안에서 $0$을 건너갈 수 없기 때문입니다. (1)은 여기에서도 맞습니다.
:::

## 확인 질문

:::check[m = 1 이고 n = 2 이면 괄호 생성 조건이 성립할 수 있는가?]
성립할 수 없습니다. $[X_1, X_1] = 0$이므로 거듭 괄호는 $X_1$과 $0$뿐이고, 한 점에서의 값들은 많아야 1차원 부분공간을 생성합니다. 벡터장이 하나이면 그 해가 그리는 곡선에서 벗어날 수 없습니다.
:::

:::check[증명의 5단계에서 k 를 한 점 t° 에서의 계수로만 정하면 무엇이 잘못되는가?]
$w'$과 다른 시각에서의 계수가 $k$를 넘지 않는다는 것을 쓸 수 없습니다. 5단계의 모순은 $k$가 모든 번호의 열과 모든 시각에 걸친 가장 큰 계수라는 데서 나옵니다. 또 접한다는 것을 $\tau^\circ$ 한 점이 아니라 $U$의 모든 점에서 알아야 벡터장의 리 괄호의 (3)을 쓸 수 있습니다.
:::
