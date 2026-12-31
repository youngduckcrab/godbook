---
title: 칼만의 계수 조건
title_en: Kalman Rank Condition
aliases: [칼만 계수 조건, 칼만의 판정, 제어가능성 행렬, 도달가능한 부분공간, 제어가능 부분공간, Kalman rank condition, controllability matrix, reachable subspace, controllable subspace]
kind: theorem
field: control-theory
msc: ["93B05", "15A03"]
level: undergrad
summary: 입력 행렬의 열과 그것에 계수 행렬을 거듭 곱한 열을 늘어놓은 행렬의 계수가 상태의 차원과 같은 것이 제어가능할 필요충분조건이다. 닿을 수 있는 상태의 집합은 이 행렬의 열공간이고 시간의 길이와 무관하며, 입력 행렬의 열을 담는 가장 작은 불변 부분공간이다.
requires: [linear-control-system, reachable-set-and-controllability, rank-of-a-matrix, invertible-matrix, controllability-gramian, orthogonal-complement, standard-inner-product, derivative-of-matrix-exponential, cayley-hamilton-theorem, matrix-exponential]
proof: full
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "1.1.1절, Theorem 1 (p.8), Lemma 1과 그 증명 (p.9), Definition 4, Remark 4 (p.12)"
    checked: original
    note: "출처는 제어를 끝 상태로 보내는 사상이 전사인 것과 계수 조건이 같다는 것을 전사가 아닐 때의 직교하는 벡터로 증명한다. 이 항목의 증명도 직교하는 벡터를 쓰되, 제어가능하지 않은 경우까지 담은 (1)의 등식을 먼저 얻고 (2)를 그 결과로 적는다. (3)의 첫 식은 Remark 4에 있다. 예시 '힘으로 미는 용수철'은 Example 2 (p.10)의 첫째 문제에서 질량이 1이고 마찰이 없는 경우이다."
  - ref: nguyen-control-theory-finite-dimensional
    loc: "2절, Theorem 2.1 (p.4), Proposition 2.2, Lemma 2.3, Remark 2.6 (p.9)"
    checked: original
    note: "Proposition 2.2 와 Lemma 2.3 은 그람 행렬의 열공간이 제어가능성 행렬의 열공간과 같다는 것이고, Remark 2.6 은 이 항목의 (1)의 (ii)이다. 출처의 제어는 제곱적분가능한 함수이다."
  - ref: basar-meyn-perkins-control-system-theory
    loc: "5.3절, Theorem 5.3 (p.96)과 그 증명 뒤의 부분공간의 등식 (p.96–97)"
    checked: original
    note: "출처는 그람 행렬이 가역이 아닌 것과 계수가 모자라는 것이 같다는 것을 미분과 케일리–해밀턴 정리로 보이고, 그 증명이 도달집합과 제어가능성 행렬의 열공간이 같다는 것까지 준다고 덧붙인다. 이 항목의 (1)이 그 등식이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$은 자연수이고 $(A, B)$는 $A$가 $n \times n$, $B$가 $n \times m$인 [[linear-control-system|선형 제어계]]이다. $\mathcal{R}_T$와 제어가능성은 [[reachable-set-and-controllability|도달집합과 제어가능성]]의 것이고, 계수 $\operatorname{rank}$와 열공간 $\operatorname{Col}$은 [[rank-of-a-matrix|행렬의 계수]]의 것이다. $\mathbb{R}^n$의 부분공간 $E$가 **$A$-불변**이라는 것은 모든 $v \in E$에서 $Av \in E$라는 뜻이다.

**제어가능성 행렬.** $B$의 열, $AB$의 열, …, $A^{n-1}B$의 열을 차례로 늘어놓은 $n \times nm$ 행렬
$$
\mathcal{K}(A, B) = \begin{pmatrix} B & AB & \cdots & A^{n-1}B \end{pmatrix}
$$
를 $(A, B)$의 **제어가능성 행렬**(controllability matrix)이라 한다.

다음이 성립한다.

1. (도달가능한 부분공간) 모든 양수 $T$에서 $\mathcal{R}_T = \operatorname{Col} \mathcal{K}(A, B)$이다. 따라서 $\mathcal{R}_T$는 $T$에 무관하다. 이것을 $(A, B)$의 **도달가능한 부분공간**(reachable subspace)이라 하고 $\mathcal{R}$ 또는 $\mathcal{R}(A, B)$로 쓴다.
   - (i) $\eta \in \mathbb{R}^n$이 $\mathcal{R}$의 모든 원소와 직교하는 것은 정확히 $0 \le k \le n - 1$인 모든 정수 $k$에서 $B^T(A^T)^k\eta = 0$일 때이고, 이때 $0$ 이상인 모든 정수 $k$에서 $B^T(A^T)^k\eta = 0$이다.
   - (ii) $\mathcal{R}$은 $A$-불변이고 $\operatorname{Col} B \subseteq \mathcal{R}$이다. $E$가 $A$-불변인 부분공간이고 $\operatorname{Col} B \subseteq E$이면 $\mathcal{R} \subseteq E$이다.
   - (iii) 모든 실수 $t$와 $w \in \mathcal{R}$에서 $\exp(tA)w \in \mathcal{R}$이다.
2. (칼만의 계수 조건) 다음 셋은 서로 같다. (i) $(A, B)$는 제어가능하다. (ii) $\operatorname{rank} \mathcal{K}(A, B) = n$이다. (iii) $(A, B)$는 모든 양수 $T$에서 시간 $T$에 제어가능하다.
3. (좌표변환) $P$가 [[invertible-matrix|가역]]인 $n \times n$ 행렬이면
   $$
   \begin{aligned}
   &\mathcal{K}(P^{-1}AP, P^{-1}B) \\
   &= P^{-1}\mathcal{K}(A, B)
   \end{aligned}
   $$
   이고 $\mathcal{R}(P^{-1}AP, P^{-1}B) = \{P^{-1}w : w \in \mathcal{R}(A, B)\}$이다. 특히 두 도달가능한 부분공간의 차원은 같고, 한쪽이 제어가능한 것은 정확히 다른 쪽이 제어가능할 때이다.
:::

:::english
Let $(A, B)$ be a linear control system with $A$ of size $n \times n$ and $B$ of size $n \times m$. The $n \times nm$ matrix $\mathcal{K}(A, B) = (B \ \ AB \ \cdots \ A^{n-1}B)$ is its **controllability matrix**. A subspace $E$ of $\mathbb{R}^n$ is $A$-invariant if $Av \in E$ for all $v \in E$.

1. (Reachable subspace) $\mathcal{R}_T = \operatorname{Col} \mathcal{K}(A, B)$ for every $T > 0$. So $\mathcal{R}_T$ does not depend on $T$; it is called the **reachable subspace** and written $\mathcal{R}$ or $\mathcal{R}(A, B)$. (i) A vector $\eta$ is orthogonal to $\mathcal{R}$ if and only if $B^T(A^T)^k\eta = 0$ for $0 \le k \le n - 1$, and then this holds for all $k \ge 0$. (ii) $\mathcal{R}$ is $A$-invariant and contains $\operatorname{Col} B$, and it is contained in every $A$-invariant subspace containing $\operatorname{Col} B$. (iii) $\exp(tA)w \in \mathcal{R}$ for all $t \in \mathbb{R}$ and $w \in \mathcal{R}$.
2. (Kalman rank condition) The following are equivalent: (i) $(A, B)$ is controllable; (ii) $\operatorname{rank} \mathcal{K}(A, B) = n$; (iii) $(A, B)$ is controllable in time $T$ for every $T > 0$.
3. (Change of coordinates) If $P$ is invertible, then $\mathcal{K}(P^{-1}AP, P^{-1}B) = P^{-1}\mathcal{K}(A, B)$ and $\mathcal{R}(P^{-1}AP, P^{-1}B) = P^{-1}\mathcal{R}(A, B)$. In particular the two reachable subspaces have the same dimension, and one system is controllable exactly when the other is.
:::

## 직관

자동차는 옆으로 바로 갈 수 없습니다. 그런데도 좁은 자리에 나란히 주차할 수 있습니다. 앞뒤로 움직이는 일과 핸들을 돌리는 일이 섞이면서 새로운 방향이 생기기 때문입니다. 선형계에서도 입력이 바로 미는 방향은 $B$의 열뿐이지만, 밀린 상태가 $A$에 따라 흘러가면서 $AB$의 방향이 생기고, 그것이 또 흘러 $A^2B$의 방향이 생깁니다. 칼만의 조건은 이렇게 생기는 방향이 모든 방향을 채우는지를 묻습니다.

$A^{n-1}B$에서 멈추어도 되는 것은 케일리–해밀턴 정리 때문입니다. $A^n$은 더 낮은 거듭제곱의 일차결합이므로 새 방향을 주지 못합니다.

놀라운 것은 시간이 결론에 들어 있지 않다는 점입니다. 백 년 동안 갈 수 있는 곳은 일 초 동안에도 갈 수 있습니다. 다만 짧은 시간에 가려면 그만큼 큰 입력이 듭니다.

## 증명

:::idea
$\mathcal{R}_T$와 직교하는 벡터 $\eta$는 $[0, T]$에서 $B^T\exp(sA^T)\eta = 0$인 벡터이다. 이 식을 $s$에 대해 미분하고 $s = 0$을 넣으면 $B^T(A^T)^k\eta = 0$이 나온다. 거꾸로 $k \le n - 1$에서 이것이 성립하면 케일리–해밀턴 정리로 모든 $k$에서 성립하고, 행렬 지수의 급수로 되돌아간다.
:::

:::hint
$B^T\exp(sA^T)\eta$를 $k$번 미분하면 무엇이 되는가?
:::

:::proof
"그람 (n)"은 [[controllability-gramian|제어가능성 그람 행렬]]의 번호, "직교 (n)"은 [[orthogonal-complement|직교 여공간]]의 번호이다.

**(1)** $T > 0$이고 $\eta \in \mathbb{R}^n$이라 하자. 그람 (1)에 의해 $\eta \in \mathcal{R}_T^\perp$인 것은 정확히 모든 $s \in [0, T]$에서 $B^T\exp(sA^T)\eta = 0$일 때이다. 또 직교 (1)과 [[standard-inner-product|표준내적]]의 (5)에 의해 $\eta \in (\operatorname{Col} \mathcal{K}(A, B))^\perp$인 것은 정확히 $0 \le k \le n - 1$에서 $(A^kB)^T\eta = B^T(A^T)^k\eta = 0$일 때이다. 두 조건이 같음을 보인다.

첫 조건이 성립한다고 하자. $0$ 이상인 정수 $k$에 대하여 $[0, T]$에서 $B^T(A^T)^k\exp(sA^T)\eta = 0$임을 $k$에 대한 귀납법으로 보인다. $k = 0$이면 가정이다. $k$에서 성립하면 $[0, T]$에서 상수 $0$인 곡선의 도함수가 $0$이고, [[derivative-of-matrix-exponential|행렬 지수의 미분]]의 (2)와 (3)에 의해 그 도함수는 $B^T(A^T)^{k+1}\exp(sA^T)\eta$이다. 이제 $s = 0$을 넣으면 $0$ 이상인 모든 $k$에서 $B^T(A^T)^k\eta = 0$이다.

둘째 조건이 성립한다고 하자. [[cayley-hamilton-theorem|케일리–해밀턴 정리]]의 (1)을 $A^T$에 쓰면 $A^T$의 특성다항식의 최고차계수가 $1$이거나 $-1$이므로 $(A^T)^n$은 $I_n, A^T, \dots, (A^T)^{n-1}$의 일차결합이다. 양변에 $(A^T)^j$를 곱해 가면 $k \ge n$인 모든 $(A^T)^k$도 그런 일차결합이다. 따라서 $0$ 이상인 모든 $k$에서 $B^T(A^T)^k\eta = 0$이고, 이것은 (i)의 뒷부분이기도 하다. [[matrix-exponential|행렬 지수]]의 (4)에 $P = B^T$와 열이 $\eta$ 하나인 행렬 $R$를 넣으면 $B^T\exp(sA^T)\eta$의 성분은 $s^kB^T(A^T)^k\eta / k!$의 성분을 항으로 하는 급수의 합이므로 모든 실수 $s$에서 $0$이다.

따라서 $\mathcal{R}_T^\perp = (\operatorname{Col} \mathcal{K}(A, B))^\perp$이고, 둘 다 부분공간의 직교 여공간이므로 직교 (5)에 의해 $\mathcal{R}_T = \operatorname{Col} \mathcal{K}(A, B)$이다. (i)도 함께 보였다.

(ii) $\eta \in \mathcal{R}^\perp$이면 (i)에 의해 모든 $k \ge 0$에서 $B^T(A^T)^k(A^T\eta) = 0$이므로 $A^T\eta \in \mathcal{R}^\perp$이다. $w \in \mathcal{R}$이면 모든 $\eta \in \mathcal{R}^\perp$에서 $\langle Aw, \eta \rangle = \langle w, A^T\eta \rangle = 0$이므로 $Aw \in (\mathcal{R}^\perp)^\perp = \mathcal{R}$이다. $\operatorname{Col} B \subseteq \operatorname{Col} \mathcal{K}(A, B)$는 분명하다. $E$가 $\operatorname{Col} B$를 담는 $A$-불변인 부분공간이면 $B$의 열에 $A$를 거듭 곱한 것이 모두 $E$에 들므로 $\mathcal{K}(A, B)$의 모든 열이 $E$에 든다.

(iii) $\eta \in \mathcal{R}^\perp$이면 (ii)에 의해 모든 $k \ge 0$에서 $\langle A^kw, \eta \rangle = 0$이다. 행렬 지수의 (4)에 의해 $\langle \exp(tA)w, \eta \rangle$는 $t^k\langle A^kw, \eta \rangle / k!$를 항으로 하는 급수의 합이므로 $0$이고, $\exp(tA)w \in (\mathcal{R}^\perp)^\perp = \mathcal{R}$이다.

**(2)** 도달집합과 제어가능성의 (3)에 의해 시간 $T$에 제어가능한 것은 $\mathcal{R}_T = \mathbb{R}^n$과 같고, (1)에 의해 $\operatorname{Col} \mathcal{K}(A, B) = \mathbb{R}^n$, 곧 행렬의 계수의 (3)에 의해 $\operatorname{rank} \mathcal{K}(A, B) = n$과 같다. 이 조건에는 $T$가 없으므로 어떤 $T$에서 성립하는 것과 모든 $T$에서 성립하는 것이 같다.

**(3)** $(P^{-1}AP)^kP^{-1}B = P^{-1}A^kB$이므로 첫 등식이 성립하고, 열공간을 보면 둘째 등식이 성립한다. $w$를 $P^{-1}w$로 보내는 사상은 $\mathbb{R}^n$의 동형사상이므로 부분공간의 차원을 바꾸지 않는다. 제어가능한 것은 (2)에 의해 그 차원이 $n$인 것과 같다.
:::

## 예시와 반례

:::example[상태가 하나이거나 입력이 없는 경우]
$n = 1$이면 $\mathcal{K}(A, B) = B$이므로 제어가능한 것은 정확히 $B \ne O$일 때입니다. $B = O$이면 $n$이 무엇이든 $\mathcal{R} = \{0\}$이고 제어가능하지 않습니다. $\operatorname{rank} B = n$이면 $A$가 무엇이든 제어가능합니다.
:::

:::example[힘으로 미는 용수철]
질량이 $1$이고 용수철 상수가 $\kappa > 0$인 물체를 힘 $u$로 밀면 $x_1' = x_2$, $x_2' = -\kappa x_1 + u$입니다.
$$
\mathcal{K}(A, B) = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}
$$
의 계수가 $2$이므로 $\kappa$의 값과 무관하게 제어가능합니다. 용수철이 아무리 세도 물체를 원하는 자리와 속도로 보낼 수 있습니다.
:::

:::counterexample[$B$의 모든 성분이 $0$이 아니어도 제어가능하지 않을 수 있다]
$A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, $B = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$이면 $AB = B$이므로 $\mathcal{K}(A, B)$의 두 열이 같고 계수는 $1$입니다. $\mathcal{R}$은 $(1, 1)$이 생성하는 직선입니다. $B = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$으로 성분 하나를 지우면 오히려 $AB = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$이 되어 제어가능합니다.
:::

## 확인 질문

:::check[$A^nB$까지 늘어놓으면 계수가 커질 수 있는가?]
커지지 않습니다. 케일리–해밀턴 정리에 의해 $A^n$은 $I_n, A, \dots, A^{n-1}$의 일차결합이므로 $A^nB$의 열은 이미 $\operatorname{Col} \mathcal{K}(A, B)$에 듭니다. 거꾸로 $A^{n-1}B$를 빼면 모자랄 수 있습니다. 위의 용수철은 $n = 2$이고 $B$만으로는 계수가 $1$입니다.
:::

:::check[입력이 하나이고 $A = \lambda I_n$이면 언제 제어가능한가?]
$n = 1$이고 $B \ne O$일 때뿐입니다. $A^kB = \lambda^kB$이므로 $\mathcal{K}(A, B)$의 열은 모두 $B$의 배수이고 계수는 $1$ 이하입니다. $n \ge 2$이면 계수가 $n$이 될 수 없습니다.
:::
