---
title: 유계 제어로 원점에 보내기
title_en: Null Controllability with Bounded Controls
aliases: [유계 제어의 영점 제어가능성, null controllability, constrained null controllability]
kind: theorem
field: control-theory
msc: ["93B05", "93C05"]
level: undergrad
summary: 크기가 1 이하인 제어로 모든 상태를 유한한 시간에 원점으로 보낼 수 있는 것은, 계가 제어가능하고 A 의 고윳값의 실수부가 모두 0 이하일 때뿐이다.
requires: [reachable-set-with-bounded-controls, compactness-of-bounded-reachable-sets, reachable-set-and-controllability, kalman-rank-condition, linear-control-system, existence-of-time-optimal-controls, properties-of-matrix-exponential, complex-matrix-exponential-laws, derivative-of-matrix-exponential, complex-matrices-have-eigenvalues, eigenvalues-of-complexified-real-matrix, supporting-hyperplane-theorem, piecewise-c1-function]
proof: full
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "1.1.1.2 소절 With control constraints, Proposition 2 와 그 증명 (p.12); 1.1.3 소절 Remark 11 (p.19)"
    checked: original
    note: "출처 Proposition 2(p.12)는 A 의 고윳값의 실수부가 모두 음수일 때를 다루고, 제어를 0 으로 두고 기다렸다가 원점 가까이에서 작은 제어를 쓴다. 이 항목의 (1)은 실수부가 0 인 고윳값을 허용한다. 이때는 기다리는 것으로 원점에 가까워지지 않으므로 받침 초평면과 고유벡터를 쓰는 다른 증명을 한다. 출처 Remark 11(p.19)은 시간을 정하지 않았을 때 도달집합의 합집합이 언제 ℝⁿ 전체인지를 어려운 물음이라고 적는다."
  - ref: simic-geometric-control-theory
    loc: "1절, Example 1.7 (p.3)"
    checked: original
    note: "출처는 x′ = αx + u, α > 0 이고 u 의 값이 [−1, 1]에 드는 계가 제어가능하지 않다는 예를 든다. 반례 '실수부가 양수인 고윳값이 있는 경우'는 α = 1 인 같은 계에서 원점으로 보낼 수 있는 점을 정확히 구한 것이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$은 자연수이고 $A$는 $n \times n$ 실행렬, $B$는 열이 $b_1, \dots, b_m$인 $n \times m$ 실행렬이다. 제어계는 $x' = Ax + Bu$이고, 유계 제어는 [[reachable-set-with-bounded-controls|유계 제어의 도달집합]]의 것이다. $e^{tA}$는 $\exp(tA)$이고, 복소수 $\lambda$의 실수부는 $\operatorname{Re} \lambda$이다. $A$의 고윳값은 $A$를 복소 행렬로 볼 때의 고윳값이다. $x_0 \in \mathbb{R}^n$에 대하여 어떤 $T > 0$이 있어 시간 $T$에 $x_0$을 $0$으로 보내는 유계 제어가 있으면, $x_0$을 **유계 제어로 원점에 보낼 수 있다**고 한다. 다음이 성립한다.

1. (충분조건) $(A, B)$가 [[reachable-set-and-controllability|제어가능]]하고 $A$의 모든 고윳값 $\lambda$에서 $\operatorname{Re} \lambda \le 0$이면, 모든 $x_0 \in \mathbb{R}^n$을 유계 제어로 원점에 보낼 수 있다.
2. (실수부가 양수인 고윳값) $\lambda$가 $\operatorname{Re} \lambda > 0$인 $A$의 고윳값이라 하자. $A^Tw = \lambda w$인 $w \in \mathbb{C}^n$, $w \ne 0$이 있다. $x_0$을 유계 제어로 원점에 보낼 수 있으면
   $$
   |w^Tx_0| \le \frac{1}{\operatorname{Re} \lambda} \sum_{i=1}^{m} |w^Tb_i|
   $$
   이다. 따라서 유계 제어로 원점에 보낼 수 없는 $x_0 \in \mathbb{R}^n$이 있다.
3. (필요충분조건) 모든 $x_0 \in \mathbb{R}^n$을 유계 제어로 원점에 보낼 수 있는 것은 정확히, $(A, B)$가 제어가능하고 $A$의 모든 고윳값의 실수부가 $0$ 이하일 때이다.
:::

:::english
Let $n$, $m$ be natural numbers, $A$ a real $n \times n$ matrix and $B$ a real $n \times m$ matrix with columns $b_1, \dots, b_m$. The control system is $x' = Ax + Bu$, and bounded controls are those of the entry on reachable sets with bounded controls. We write $e^{tA}$ for $\exp(tA)$ and $\operatorname{Re} \lambda$ for the real part of a complex number $\lambda$. Eigenvalues of $A$ are those of $A$ regarded as a complex matrix. For $x_0 \in \mathbb{R}^n$, if for some $T > 0$ there is a bounded control steering $x_0$ to $0$ in time $T$, we say that $x_0$ **can be steered to the origin by a bounded control**. The following hold.

1. (Sufficient condition) If $(A, B)$ is controllable and $\operatorname{Re} \lambda \le 0$ for all eigenvalues $\lambda$ of $A$, then every $x_0 \in \mathbb{R}^n$ can be steered to the origin by a bounded control.
2. (An eigenvalue with positive real part) Let $\lambda$ be an eigenvalue of $A$ with $\operatorname{Re} \lambda > 0$. There is $w \in \mathbb{C}^n$, $w \ne 0$, with $A^Tw = \lambda w$. If $x_0$ can be steered to the origin by a bounded control, then
   $$
   |w^Tx_0| \le \frac{1}{\operatorname{Re} \lambda} \sum_{i=1}^{m} |w^Tb_i|.
   $$
   Hence some $x_0 \in \mathbb{R}^n$ cannot be steered to the origin by a bounded control.
3. (Necessary and sufficient condition) Every $x_0 \in \mathbb{R}^n$ can be steered to the origin by a bounded control if and only if $(A, B)$ is controllable and all eigenvalues of $A$ have real part at most $0$.
:::

## 직관

힘에 한계가 있을 때 먼 곳에서 원점으로 돌아올 수 있는지는, 가만히 두었을 때 계가 어떻게 움직이는지에 달려 있습니다. 가만히 두면 저절로 멀어지는 방향($\operatorname{Re} \lambda > 0$)이 있으면, 너무 멀리서는 밀려나는 속도가 낼 수 있는 힘을 이깁니다. 제어가능하고 가만히 두면 원점으로 다가오는 계라면 기다렸다가 가까워진 뒤에 조금만 힘을 쓰면 됩니다.

그 사이의 경우, 곧 가만히 두면 제자리에 머물거나 진동하거나 느리게 멀어지는 경우가 (1)의 어려운 부분입니다. 마찰 없는 수레는 기다린다고 다가오지 않습니다. 그래도 힘이 약하면 시간을 오래 쓰면 됩니다. 증명은 이것을 "어떤 방향으로도 영향력의 합이 한없이 커진다"는 것으로 보입니다. 시각 $s$의 힘이 출발점에 미치는 영향은 $e^{-sA}B$로 재는데, $\operatorname{Re} \lambda \le 0$이면 이것이 시간이 가도 사라지지 않습니다.

## 증명

:::idea
$x_0$을 원점으로 보내는 조건은 $-x_0 \in \mathsf{K}_T(-A, B)$이다. 이 집합들의 합집합이 $\mathbb{R}^n$이 아니면 받침 초평면이 있어, 어떤 $\eta \ne 0$에 대하여 $|\langle \eta, e^{-rA}b_i \rangle|$의 적분이 유계이다. 그런 벡터 전체는 $A^T$에 대해 불변인 복소 부분공간을 이루므로 $A^T$의 고유벡터를 품고, 고유벡터에서는 적분이 유계일 수 없다.
:::

:::hint
(1)에서 적분이 유계인 복소 벡터 $\zeta$의 집합 $V$를 생각하세요. $\zeta \in V$이면 $h \ge 0$에서 $e^{-hA^T}\zeta \in V$입니다. 유한차원 부분공간은 닫혀 있으므로 $h$로 미분할 수 있습니다.
:::

:::hint
(2)는 $x(T) = 0$의 양변에 $w^Te^{-TA}$를 곱하면 $w^Tx_0$이 $e^{-\lambda s}$의 적분으로 나타납니다.
:::

:::proof
"도달 (n)"은 [[reachable-set-with-bounded-controls|유계 제어의 도달집합]]의 번호이다.

**조건의 다른 꼴.** $T > 0$이라 하자. [[linear-control-system|선형 제어계]]의 (1)과 [[properties-of-matrix-exponential|행렬 지수의 성질]]의 (2), (3)에 의해, 유계 제어 $u$가 시간 $T$에 $x_0$을 $0$으로 보내는 것은 정확히
$$
-x_0 = \int_0^T e^{-sA}Bu(s)\,ds
$$
일 때이다. $e^{-sA} = e^{s(-A)}$이므로 도달 (1)을 $-A$에 쓰면, 그런 $u$가 있는 것은 정확히 $-x_0 \in \mathsf{K}_T(-A, B)$일 때이다. $\mathsf{N}$을 $T > 0$인 모든 $T$에 걸친 $\mathsf{K}_T(-A, B)$의 합집합이라 하자. 도달 (2)에 의해 $\mathsf{K}_T(-A, B)$는 $x$와 함께 $-x$를 품으므로, $x_0$을 유계 제어로 원점에 보낼 수 있는 것은 정확히 $x_0 \in \mathsf{N}$일 때이다.

**(1)** $\mathsf{N} \ne \mathbb{R}^n$이라 하고 모순을 얻는다.

(가) *적분이 유계인 방향이 있다.* 도달 (3)에 의해 $\mathsf{K}_T(-A, B)$는 $T$가 커지면 커진다. $\mathsf{N}$의 두 점은 한 $T$의 $\mathsf{K}_T(-A, B)$에 함께 들고 도달 (2)에 의해 이 집합이 볼록이므로 $\mathsf{N}$은 볼록이다. $p \notin \mathsf{N}$인 $p$를 잡으면 [[supporting-hyperplane-theorem|받침 초평면 정리]]의 (2)에 의해 모든 $x \in \mathsf{N}$에서 $\langle \eta, x \rangle \le \langle \eta, p \rangle$인 $\eta \in \mathbb{R}^n$, $\eta \ne 0$이 있다. [[compactness-of-bounded-reachable-sets|도달집합의 콤팩트성과 경계의 제어]]의 (2)를 $-A$에 쓰면 모든 $T > 0$에서
$$
\begin{aligned}
&\sum_{i=1}^{m} \int_0^T |\langle \eta, e^{-rA}b_i \rangle|\,dr \\
&\quad \le \langle \eta, p \rangle
\end{aligned}
$$
이다. 그 항목의 $h_T(\eta)$에서는 변수가 $T - s$이고, $s$를 $T - r$로 바꾸어도 적분은 같다(도달 (1)의 증명).

(나) *그런 방향은 복소 부분공간을 이룬다.* $V$를, 실수 $M$이 있어 모든 $T > 0$과 $i \in \{1, \dots, m\}$에서 $\int_0^T |\zeta^Te^{-rA}b_i|\,dr \le M$인 $\zeta \in \mathbb{C}^n$ 전체의 집합이라 하자. 삼각부등식에 의해 $V$는 $\mathbb{C}^n$의 복소 부분공간이고, (가)에 의해 $\eta \in V$이므로 $V \ne \{0\}$이다.

(다) *$V$는 $A^T$에 대해 불변이다.* $\zeta \in V$, $h \ge 0$이라 하고 $\zeta_h = e^{-hA^T}\zeta$라 하자. $(e^{-hA^T})^T = e^{-hA}$이므로 $\zeta_h^Te^{-rA}b_i = \zeta^Te^{-(h + r)A}b_i$이고
$$
\begin{aligned}
&\int_0^T |\zeta_h^Te^{-rA}b_i|\,dr \\
&\quad = \int_h^{T + h} |\zeta^Te^{-rA}b_i|\,dr \\
&\quad \le \int_0^{T + h} |\zeta^Te^{-rA}b_i|\,dr
\end{aligned}
$$
이다. 따라서 $\zeta_h \in V$이고, $h > 0$이면 $h^{-1}(\zeta - \zeta_h) \in V$이다. $h$가 $0$으로 가면 이 벡터는 $A^T\zeta$로 수렴한다([[derivative-of-matrix-exponential|행렬 지수의 미분]]의 (2)). $V$는 유한 개의 복소 일차방정식의 공통해의 집합이므로 닫혀 있다. 그러므로 $A^T\zeta \in V$이다.

(라) *고유벡터에서 얻는 모순.* $V$는 $0$이 아닌 유한차원 복소 벡터공간이므로 [[complex-matrices-have-eigenvalues|복소 행렬과 복소 선형사상의 고윳값]]의 (4)에 의해 $A^Tw = \lambda w$인 $w \in V$, $w \ne 0$과 $\lambda \in \mathbb{C}$가 있다. $A$와 $A^T$의 특성다항식은 같으므로 $\lambda$는 $A$의 고윳값이고 $\operatorname{Re} \lambda \le 0$이다. $w^Te^{-rA} = (e^{-rA^T}w)^T = e^{-\lambda r}w^T$이므로 $r \ge 0$에서
$$
\begin{aligned}
|w^Te^{-rA}b_i| &= e^{-r\operatorname{Re} \lambda}|w^Tb_i| \\
&\ge |w^Tb_i|
\end{aligned}
$$
이고, 모든 $T > 0$에서 $T|w^Tb_i| \le M$이다. 따라서 모든 $i$에서 $w^Tb_i = 0$이다. $k \ge 0$이면 $w^TA^kb_i = \lambda^kw^Tb_i = 0$이다. $w$의 실수부와 허수부는 $\mathbb{R}^n$의 벡터이고, $A$와 $b_i$가 실수로 되어 있으므로 둘 다 모든 $A^kb_i$에 수직이다. $(A, B)$가 제어가능하므로 [[kalman-rank-condition|칼만의 계수 조건]]의 (1)에 의해 $A^kb_i$($0 \le k \le n - 1$, $1 \le i \le m$)는 $\mathbb{R}^n$을 생성한다. 그러므로 $w = 0$이고, 이것은 $w \ne 0$에 어긋난다.

**(2)** $\lambda$는 $A$와 특성다항식이 같은 $A^T$의 고윳값이므로 $w$가 있다. $x_0$을 시간 $T$에 $0$으로 보내는 유계 제어 $u$를 잡고 위의 식의 양변의 왼쪽에 $w^T$를 곱하면
$$
\begin{aligned}
-w^Tx_0 = \int_0^T e^{-\lambda s} \sum_{i=1}^{m} u_i(s)\,w^Tb_i\,ds
\end{aligned}
$$
이다. 복소수 값 함수의 적분은 실수부와 허수부를 따로 적분한 것이다. $|c| = 1$이고 $-c\,w^Tx_0 = |w^Tx_0|$인 $c \in \mathbb{C}$를 양변에 곱하고 실수부를 취하면
$$
\begin{aligned}
|w^Tx_0| &\le \int_0^T e^{-s\operatorname{Re} \lambda} \sum_{i=1}^{m} |w^Tb_i|\,ds \\
&\le \frac{1}{\operatorname{Re} \lambda} \sum_{i=1}^{m} |w^Tb_i|
\end{aligned}
$$
이다. $w \ne 0$이므로 $w$의 $0$이 아닌 성분의 자리에 $1$을 두고 나머지를 $0$으로 둔 $e \in \mathbb{R}^n$에서 $w^Te \ne 0$이다. $t > 0$을 크게 잡으면 $x_0 = te$는 이 부등식을 만족하지 않으므로 유계 제어로 원점에 보낼 수 없다.

**(3)** 오른쪽 조건이 성립하면 (1)이다. 거꾸로 모든 $x_0$을 유계 제어로 원점에 보낼 수 있다고 하자. (2)에 의해 $A$의 모든 고윳값의 실수부는 $0$ 이하이다. 또 위의 조건의 다른 꼴에 의해 모든 $x_0$은 어떤 $T > 0$에서 $\mathsf{K}_T(-A, B)$에 든다. 도달 (2)에 의해 이 집합은 $(-A, B)$의 도달가능한 부분공간에 포함되고, 칼만의 계수 조건의 (1)에 의해 그 부분공간은 $(-A)^kb_i = (-1)^kA^kb_i$들이 생성하므로 $(A, B)$의 도달가능한 부분공간 $\mathcal{R}$과 같다. 따라서 $\mathcal{R} = \mathbb{R}^n$이고 $(A, B)$는 제어가능하다.
:::

## 예시와 반례

:::example[고윳값이 0 뿐인 계]
$x' = y$, $y' = z$, $z' = u$에서 $A$의 고윳값은 $0$뿐이고 계는 제어가능합니다. (1)에 의해 아무리 멀리서 아무리 빠르게 움직이고 있어도 유계 제어로 원점에 세울 수 있습니다. 제어를 $0$으로 두면 $(0, 0, 1)$에서 출발한 상태는 $(t^2/2, t, 1)$이 되어 멀어지므로, 기다리는 것은 도움이 되지 않습니다.
:::

:::counterexample[실수부가 양수인 고윳값이 있는 경우]
$x' = x + u$에서는 $A = 1$, $w = 1$, $\lambda = 1$이므로 (2)의 부등식은 $|x_0| \le 1$입니다. 실제로 원점으로 보낼 수 있는 $x_0$은 정확히 $|x_0| < 1$인 것입니다. $\mathsf{K}_T(-A, B) = [-(1 - e^{-T}), 1 - e^{-T}]$이기 때문입니다. $x_0 = 1$에서는 $u = -1$로 버텨야 겨우 제자리에 머뭅니다. 이 계는 제어가능하므로, 크기의 제한이 없으면 모든 점을 원점으로 보낼 수 있습니다.
:::

:::counterexample[제어가능하지 않은 경우]
$x' = -x$, $y' = u$에서 $A$의 고윳값은 $-1$과 $0$이고 실수부는 모두 $0$ 이하입니다. 그러나 $x_0 \ne 0$이면 $x(t) = e^{-t}x_0$은 어느 시각에도 $0$이 되지 않습니다. 상태가 원점에 한없이 가까워지게 할 수는 있지만 원점에 닿게 할 수는 없습니다.
:::

:::remark[최소 시간과의 관계]
(1)의 가정이 성립하고 $x_0 \ne 0$이면 [[existence-of-time-optimal-controls|시간최적 제어의 존재]]에 의해 $x_0$에서 원점까지의 최소 시간과 시간최적 제어가 있습니다.
:::

## 확인 질문

:::check[x′ = y, y′ = −x + u 에서 모든 상태를 유계 제어로 원점에 보낼 수 있나요?]
그렇습니다. $A$의 고윳값은 $\pm i$이고 실수부가 $0$입니다. $b_1 = (0, 1)$, $Ab_1 = (1, 0)$이므로 계는 제어가능합니다. (1)이 적용됩니다.
:::

:::check[(1)의 증명 (라)에서 Re λ ≤ 0 은 어디에 쓰이나요?]
$r \ge 0$에서 $e^{-r\operatorname{Re} \lambda} \ge 1$이라는 데 쓰입니다. $\operatorname{Re} \lambda > 0$이면 $e^{-r\operatorname{Re} \lambda}$의 적분이 $T$를 늘려도 $1/\operatorname{Re} \lambda$를 넘지 않으므로 $w^Tb_i \ne 0$이어도 모순이 생기지 않습니다.
:::
