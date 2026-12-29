---
title: 콕세터 행렬의 쌍선형 형식과 기하 표현
title_en: The Bilinear Form of a Coxeter Matrix and the Geometric Representation
aliases: [기하 표현, 콕세터 행렬의 쌍선형 형식, 단순근의 공간, 두 생성원의 곱의 위수, geometric representation, bilinear form of a Coxeter matrix, Tits form, reflection representation]
kind: theorem
field: group-theory
msc: ["20F55", "15A63"]
level: undergrad
summary: "콕세터 행렬에서 두 단순근의 값이 −cos(π/m)인 쌍선형 형식을 만들고, 단순근마다 이 형식을 지키는 반사를 하나씩 둔다. 이 반사들이 콕세터 군의 표현을 정한다는 것을 증명하고, 그것으로 두 생성원의 곱의 위수가 행렬의 성분과 같다는 것과 생성원이 서로 다르다는 것을 얻는다."
requires: [set, function, mathematical-induction, divisibility, real-number-arithmetic, order-properties-of-reals, order-of-an-element, group, group-homomorphism, laws-of-exponents, field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, linear-maps-over-a-field, finite-sums-in-a-ring, function-space-on-a-finite-set, dual-space, bilinear-map-over-a-field, quadratic-form, general-linear-group-of-a-vector-space, cosine-and-sine, definition-of-pi, trigonometric-addition-formulas, periodicity-of-trigonometric-functions, trigonometric-values-and-pi-estimates, coxeter-matrix-and-coxeter-group, coxeter-system]
proof: full
sources:
  - ref: lusztig-hecke-algebras-unequal-parameters
    loc: "1 Coxeter groups, 1.1, p.11; Proposition 1.3, p.11; 1.11, p.15"
    checked: original
    note: "출처는 Proposition 1.3 에서 단순근 위의 값으로 반사를 정하고 표현이 있다는 것과 두 생성원의 곱의 위수를 증명하며, 쌍선형 형식과 표현이 그것을 지킨다는 것은 1.11 에서 따로 적는다. 이 항목은 형식을 먼저 두고 반사를 그 형식으로 정한다. 두 식은 같은 사상을 준다. 출처는 두 반사의 곱을 두 단순근이 생성하는 평면에 제한한 사상의 특성다항식으로 위수를 구하고, 나머지 방향은 몫공간에서 본다. 이 항목은 사인의 비를 계수로 하는 벡터의 열을 두 반사로 옮겨 위수를 구하고, 나머지 방향은 형식에 관해 수직인 벡터로 다룬다. 성분이 무한일 때의 식은 출처의 논법을 단순근에서 셈한 것이다. 콕세터 행렬이 군과 생성원으로 정해진다는 (6)은 1.1 에 적혀 있고 출처도 Proposition 1.3 의 위수에서 얻는다."
  - ref: geck-malle-reflection-groups
    loc: "2.3, p.11–12; 2.4. Theorem, p.12"
    checked: original
    note: "출처는 더 일반적인 카르탕 행렬로 같은 작용을 정한다. 출처의 표준 카르탕 행렬의 성분은 이 항목의 형식의 값의 두 배이다."
  - ref: singla-finite-coxeter-groups
    loc: "1.3절, 식 (1.1)과 그 앞뒤, p.5–6"
    checked: original
    note: "유한 콕세터 군에서 같은 식으로 형식과 반사를 정한다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.1 Coxeter Systems, p.13, p.15"
    checked: original
    note: "형식과 반사의 식이 이 항목과 같고, 성분이 무한이면 값을 −1 로 둔다. 두 생성원의 곱의 위수가 행렬의 성분과 꼭 같다는 것(p.13)과 표현이 형식을 지킨다는 것(p.15)을 증명 없이 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 기하 표현과 충실성의 증명을 줄마다 다시 따지고 작은 군에서 부호와 길이를 셈해 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 행렬과 성분 $m(i, j)$는 [[coxeter-matrix-and-coxeter-group|콕세터 행렬과 콕세터 군]], 콕세터 계는 [[coxeter-system|콕세터 계]]의 것이다. $F^X$와 한 점의 함수 $e_x$는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]], 쌍선형 범함수는 [[bilinear-map-over-a-field|체 위의 쌍선형사상]], 군 $GL(V)$는 [[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]]의 것이다. $n$은 $0$ 이상인 정수이고 $M$은 크기가 $n$인 콕세터 행렬이며, $i$, $j$는 $1$ 이상 $n$ 이하인 정수이다.

**단순근과 쌍선형 형식.** $V_M = \mathbb{R}^{\{1, \dots, n\}}$이라 하고 $\alpha_i = e_i$로 쓴다. $\alpha_1, \dots, \alpha_n$은 $V_M$의 기저이고, 이것을 $M$의 **단순근**(simple root)이라 한다. $n \ge 1$이면 $V_M = \mathbb{R}^n$이고 $\alpha_i$는 표준기저의 $i$번째 벡터이며, $n = 0$이면 $V_M = \{0\}$이다. $V_M$ 위의 쌍선형 범함수 가운데 모든 $i$, $j$에서
$$
\begin{aligned}
&B_M(\alpha_i, \alpha_j) = \\
&\begin{cases} -\cos\dfrac{\pi}{m(i, j)} & (m(i, j) \text{가 유한}) \\ -1 & (m(i, j) = \infty) \end{cases}
\end{aligned}
$$
인 것이 정확히 하나 있다. 이것을 **$M$의 쌍선형 형식**이라 한다. $M$이 분명하면 $V$, $B$로 줄여 쓴다.

**단순근의 반사.** $v \in V$에서의 값이
$$
\sigma_i(v) = v - 2B(\alpha_i, v)\,\alpha_i
$$
인 함수를 $\sigma_i : V \to V$라 한다.

다음이 성립한다.

1. (형식의 값) $B$는 대칭이다. 곧 모든 $v, w \in V$에서 $B(v, w) = B(w, v)$이다. $B(\alpha_i, \alpha_i) = 1$이다. $i \ne j$이면 $-1 \le B(\alpha_i, \alpha_j) \le 0$이고, 값이 $0$인 것은 정확히 $m(i, j) = 2$일 때, 값이 $-1$인 것은 정확히 $m(i, j) = \infty$일 때이다. $2 \le m < m'$인 정수 $m$, $m'$에 대하여 $\cos(\pi / m) < \cos(\pi / m')$이다. $n \ge 1$이고 $A$가 $(i, j)$ 성분이 $B(\alpha_i, \alpha_j)$인 $n \times n$ 행렬이면 $A$는 대칭행렬이고, [[quadratic-form|쌍선형 형식과 이차형식]]의 기호로 $B = L_A$이며 모든 $v \in V$에서 $B(v, v) = q_A(v)$이다.
2. (반사) $\sigma_i$는 선형이고 $\sigma_i \circ \sigma_i = i_V$이다. $\sigma_i(\alpha_i) = -\alpha_i$이고, $\sigma_i(v) = v$인 것은 정확히 $B(\alpha_i, v) = 0$일 때이다. 모든 $v, w \in V$에서 $B(\sigma_i(v), \sigma_i(w)) = B(v, w)$이다.
3. (두 반사) $i \ne j$이고 $m = m(i, j)$라 하자.
   - (i) $m$이 유한하면 모든 실수 $x$, $y$에서
     $$
     \begin{aligned}
     &B(x\alpha_i + y\alpha_j,\ x\alpha_i + y\alpha_j) \\
     &\quad = \bigl(x - y\cos(\pi / m)\bigr)^2 \\
     &\qquad + \bigl(y\sin(\pi / m)\bigr)^2
     \end{aligned}
     $$
     이고, 이 값은 $x = y = 0$일 때만 $0$이다. 또 모든 $v \in V$에 대하여 $v = x\alpha_i + y\alpha_j + v'$이고 $B(\alpha_i, v') = B(\alpha_j, v') = 0$인 실수 $x$, $y$와 $v' \in V$가 있다.
   - (ii) $m$이 유한하면 $GL(V)$에서 $\operatorname{ord}(\sigma_i \sigma_j) = m$이다. $m = \infty$이면 $\sigma_i \sigma_j$의 위수는 무한하고, $0$ 이상인 모든 정수 $k$에서 $(\sigma_i \sigma_j)^k(\alpha_i) = \alpha_i + 2k(\alpha_i + \alpha_j)$이다.
4. (**기하 표현**) $(W; s_1, \dots, s_n)$이 $M$의 콕세터 계이면 모든 $i$에서 $\sigma(s_i) = \sigma_i$인 준동형 $\sigma : W \to GL(V)$가 정확히 하나 있다. 이것을 이 콕세터 계의 **기하 표현**(geometric representation)이라 한다. 모든 $w \in W$와 $v, v' \in V$에서 $B(\sigma(w)v, \sigma(w)v') = B(v, v')$이다.
5. (**곱의 위수**) $(W; s_1, \dots, s_n)$이 $M$의 콕세터 계이고 $i \ne j$라 하자. $m(i, j)$가 유한하면 $\operatorname{ord}(s_i s_j) = m(i, j)$이고, $m(i, j) = \infty$이면 $s_i s_j$의 위수는 무한하다. 특히 $s_1, \dots, s_n$은 서로 다르다.
6. (행렬은 계가 정한다) $(W; s_1, \dots, s_n)$이 콕세터 행렬 $M$의 콕세터 계이고 콕세터 행렬 $M'$의 콕세터 계이기도 하면 $M = M'$이다.
:::

:::english
The Coxeter matrix with entries $m(i, j)$ and Coxeter systems are as in their entries; $F^X$ with the one-point functions $e_x$, bilinear functionals and the group $GL(V)$ are as in theirs. $n$ is an integer with $n \ge 0$, $M$ is a Coxeter matrix of size $n$, and $i$, $j$ are integers from $1$ to $n$.

**Simple roots and the bilinear form.** Let $V_M = \mathbb{R}^{\{1, \dots, n\}}$ and write $\alpha_i = e_i$. Then $\alpha_1, \dots, \alpha_n$ is a basis of $V_M$; these are the **simple roots** of $M$. If $n \ge 1$ then $V_M = \mathbb{R}^n$ and $\alpha_i$ is the $i$th standard basis vector; if $n = 0$ then $V_M = \{0\}$. There is exactly one bilinear functional $B_M$ on $V_M$ such that, for all $i$, $j$, $B_M(\alpha_i, \alpha_j) = -\cos(\pi / m(i, j))$ if $m(i, j)$ is finite and $B_M(\alpha_i, \alpha_j) = -1$ if $m(i, j) = \infty$. It is called the **bilinear form of $M$**. If $M$ is clear we write $V$ and $B$.

**Reflections in simple roots.** Let $\sigma_i : V \to V$ be the function with $\sigma_i(v) = v - 2B(\alpha_i, v)\,\alpha_i$ for $v \in V$.

The following hold.

(1) (Values of the form) $B$ is symmetric, that is, $B(v, w) = B(w, v)$ for all $v, w \in V$. $B(\alpha_i, \alpha_i) = 1$. For $i \ne j$ we have $-1 \le B(\alpha_i, \alpha_j) \le 0$; the value is $0$ if and only if $m(i, j) = 2$, and $-1$ if and only if $m(i, j) = \infty$. For integers $2 \le m < m'$ we have $\cos(\pi / m) < \cos(\pi / m')$. If $n \ge 1$ and $A$ is the $n \times n$ matrix with $(i, j)$ entry $B(\alpha_i, \alpha_j)$, then $A$ is a symmetric matrix and, in the notation of the entry on bilinear and quadratic forms, $B = L_A$ and $B(v, v) = q_A(v)$ for all $v \in V$.

(2) (Reflections) $\sigma_i$ is linear and $\sigma_i \circ \sigma_i = i_V$. We have $\sigma_i(\alpha_i) = -\alpha_i$, and $\sigma_i(v) = v$ if and only if $B(\alpha_i, v) = 0$. For all $v, w \in V$, $B(\sigma_i(v), \sigma_i(w)) = B(v, w)$.

(3) (Two reflections) Let $i \ne j$ and $m = m(i, j)$. (i) If $m$ is finite, then for all real numbers $x$, $y$ we have $B(x\alpha_i + y\alpha_j, x\alpha_i + y\alpha_j) = (x - y\cos(\pi / m))^2 + (y\sin(\pi / m))^2$, and this value is $0$ only if $x = y = 0$. Moreover for every $v \in V$ there are real numbers $x$, $y$ and $v' \in V$ with $v = x\alpha_i + y\alpha_j + v'$ and $B(\alpha_i, v') = B(\alpha_j, v') = 0$. (ii) If $m$ is finite, then $\operatorname{ord}(\sigma_i \sigma_j) = m$ in $GL(V)$. If $m = \infty$, then $\sigma_i \sigma_j$ has infinite order, and $(\sigma_i \sigma_j)^k(\alpha_i) = \alpha_i + 2k(\alpha_i + \alpha_j)$ for every integer $k \ge 0$.

(4) (**Geometric representation**) If $(W; s_1, \dots, s_n)$ is a Coxeter system of $M$, there is exactly one homomorphism $\sigma : W \to GL(V)$ with $\sigma(s_i) = \sigma_i$ for all $i$. It is called the **geometric representation** of this Coxeter system. For all $w \in W$ and $v, v' \in V$, $B(\sigma(w)v, \sigma(w)v') = B(v, v')$.

(5) (**Orders of products**) Let $(W; s_1, \dots, s_n)$ be a Coxeter system of $M$ and $i \ne j$. If $m(i, j)$ is finite, then $\operatorname{ord}(s_i s_j) = m(i, j)$; if $m(i, j) = \infty$, then $s_i s_j$ has infinite order. In particular $s_1, \dots, s_n$ are distinct.

(6) (The system determines the matrix) If $(W; s_1, \dots, s_n)$ is a Coxeter system of a Coxeter matrix $M$ and also of a Coxeter matrix $M'$, then $M = M'$.
:::

## 직관

관계로 정한 군에서는 두 원소가 다르다는 것을 보이기가 어렵습니다. 가장 확실한 방법은 군을 눈에 보이는 움직임으로 옮겨 놓고, 두 원소가 다르게 움직이는 것을 확인하는 것입니다. 여기서는 콕세터 군을 거울의 움직임으로 옮깁니다.

거울을 만들려면 각이 필요합니다. 평면에서 두 거울에 차례로 비춘 것이 $\pi$를 $m$으로 나눈 각의 두 배만큼 도는 회전이면 위수가 $m$입니다. 그러려면 두 거울에 수직인 단위벡터의 내적이 $-\cos(\pi / m)$이면 됩니다. 그래서 생성원마다 벡터 $\alpha_i$를 하나씩 두고 내적의 값을 그렇게 정해 버립니다. 이렇게 정한 $B$는 내적과 닮았지만 $B(v, v)$가 양수라는 보장은 없습니다. 그래도 반사의 식 $v - 2B(\alpha_i, v)\alpha_i$에는 $B(\alpha_i, \alpha_i) = 1$만 있으면 되므로 거울은 잘 작동합니다.

(3)은 거울 두 장만 볼 때 위수가 바라던 대로 나온다는 것입니다. 성분이 유한하면 두 단순근이 생성하는 평면에서 $B$는 진짜 내적이 되어 보통의 회전이 보입니다. 성분이 $\infty$이면 두 거울이 나란해진 것과 같아, 비출 때마다 $\alpha_i + \alpha_j$ 방향으로 같은 만큼 밀려나고 다시 돌아오지 않습니다.

## 증명

:::idea
두 반사를 $x\alpha_i + y\alpha_j$ 꼴의 벡터에 써 보면 계수가 사인의 덧셈정리와 같은 점화식을 따릅니다. 그래서 $\sigma_i \sigma_j$는 각을 $2\pi / m$만큼 옮기고, 이 각이 한 바퀴가 되는 것은 $m$번째입니다. 위수를 알면 표현이 있다는 것은 보편 성질이고, 표현이 있으면 군에서의 위수도 정해집니다.
:::

:::hint
$\sigma_i$와 $\sigma_j$가 $x\alpha_i + y\alpha_j$의 계수를 어떻게 바꾸는지 적어 보세요. 두 반사는 계수 하나씩만 바꿉니다.
:::

:::hint
$\theta = \pi / m$이라 하고 정수 $t$마다 계수가 $\sin((t + 1)\theta)$와 $\sin(t\theta)$인 벡터를 생각하세요. $\sin((t + 1)\theta) + \sin((t - 1)\theta) = 2\sin(t\theta)\cos\theta$를 쓰면 두 반사는 $t$를 얼마나 옮길까요?
:::

:::hint
(5)에서 $(s_i s_j)^k = 1$이면 $(\sigma_i \sigma_j)^k$은 무엇일까요?
:::

:::proof
$\alpha_1, \dots, \alpha_n$이 $V$의 기저라는 것은 유한집합 위의 함수 공간의 (4)이고, $n \ge 1$이면 $V = \mathbb{R}^n$이고 $\alpha_i$가 표준기저라는 것은 같은 항목의 (5)이다. $B$가 정확히 하나 있다는 것은 체 위의 쌍선형사상의 (4)의 (ii)이다.

**(1)** $(v, w)$에서의 값이 $B(w, v)$인 함수도 쌍선형 범함수이고 $m(i, j) = m(j, i)$이므로 기저의 쌍에서 $B$와 값이 같다. 체 위의 쌍선형사상의 (4)의 (i)에 의해 $B$는 대칭이다. $m(i, i) = 1$이고 $\cos \pi = -1$이므로([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)) $B(\alpha_i, \alpha_i) = 1$이다.

$2 \le m < m'$이면 $0 < \pi / m' < \pi / m \le \pi / 2 < 2$이다. [[definition-of-pi|원주율]]의 (2)의 (i)에 의해 $\cos$는 $[0, 2]$에서 순감소이므로
$$
\begin{aligned}
0 &= \cos(\pi / 2) \le \cos(\pi / m) \\
&< \cos(\pi / m') < \cos 0 = 1
\end{aligned}
$$
이고, $\cos(\pi / m) = 0$인 것은 정확히 $m = 2$일 때이다. 따라서 $i \ne j$일 때 $m(i, j)$가 유한하면 $-1 < B(\alpha_i, \alpha_j) \le 0$이고 $0$인 것은 정확히 $m(i, j) = 2$일 때이며, $m(i, j) = \infty$이면 값은 $-1$이다.

$n \ge 1$이라 하자. $A$는 $B$가 대칭이므로 대칭행렬이다. 체 위의 쌍선형사상의 (7)에 의해 $B$는 $\mathbb{R}^n$ 위의 쌍선형 형식이고, $(i, j)$ 성분이 $B(\alpha_j, \alpha_i) = B(\alpha_i, \alpha_j)$인 행렬이 $A$이므로 쌍선형 형식과 이차형식의 (1)에 의해 $B = L_A$이다. 따라서 $B(v, v) = L_A(v, v) = q_A(v)$이다.

**(2)** $B$가 둘째 자리에서 선형이므로 $\sigma_i$는 선형이다. $B(\alpha_i, \alpha_i) = 1$이므로 $\sigma_i(\alpha_i) = \alpha_i - 2\alpha_i = -\alpha_i$이고,
$$
\begin{aligned}
&\sigma_i(\sigma_i(v)) \\
&\quad = \sigma_i(v) - 2B(\alpha_i, v)\,\sigma_i(\alpha_i) \\
&\quad = v - 2B(\alpha_i, v)\alpha_i + 2B(\alpha_i, v)\alpha_i \\
&\quad = v
\end{aligned}
$$
이다. $\sigma_i(v) = v$인 것은 $2B(\alpha_i, v)\alpha_i = 0$과 같고, $\alpha_i \ne 0$이므로 $B(\alpha_i, v) = 0$과 같다. $b = B(\alpha_i, v)$, $c = B(\alpha_i, w)$라 하면 $B$가 대칭이므로
$$
\begin{aligned}
&B(\sigma_i(v), \sigma_i(w)) \\
&\quad = B(v, w) - 2cB(v, \alpha_i) \\
&\qquad - 2bB(\alpha_i, w) + 4bc \\
&\quad = B(v, w) - 2bc - 2bc + 4bc \\
&\quad = B(v, w)
\end{aligned}
$$
이다. $\sigma_i \circ \sigma_i = i_V$이므로 $\sigma_i \in GL(V)$이다([[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]]의 (1)).

**(3)** $m$이 유한하면 $\theta = \pi / m$, $c = \cos\theta$, $s = \sin\theta$라 하고, $m = \infty$이면 $c = 1$이라 하자. 두 경우 모두 $B(\alpha_i, \alpha_j) = -c$이고, 실수 $x$, $y$에 대하여
$$
\begin{aligned}
\sigma_i(x\alpha_i + y\alpha_j) &= (2cy - x)\alpha_i + y\alpha_j, \\
\sigma_j(x\alpha_i + y\alpha_j) &= x\alpha_i + (2cx - y)\alpha_j
\end{aligned}
$$
이다. $B(\alpha_i, x\alpha_i + y\alpha_j) = x - cy$이고 $B(\alpha_j, x\alpha_i + y\alpha_j) = y - cx$이기 때문이다.

(i) $m$이 유한하면 $0 < \theta \le \pi / 2$이므로 $s > 0$이다(원주율의 (3)의 (i)). $c^2 + s^2 = 1$이므로([[cosine-and-sine|코사인과 사인]]) 적힌 값은
$$
\begin{aligned}
&x^2 - 2cxy + y^2 \\
&\quad = (x - cy)^2 + (1 - c^2)y^2 \\
&\quad = (x - cy)^2 + (sy)^2
\end{aligned}
$$
이다. 이것이 $0$이면 $sy = 0$에서 $y = 0$이고, 이어서 $x = 0$이다. $v \in V$라 하고 $b = B(\alpha_i, v)$, $b' = B(\alpha_j, v)$로 두자. $x = (b + cb')/s^2$, $y = (cb + b')/s^2$이면 $x - cy = (1 - c^2)b/s^2 = b$이고 $y - cx = (1 - c^2)b'/s^2 = b'$이므로, $v' = v - x\alpha_i - y\alpha_j$는 $B(\alpha_i, v') = B(\alpha_j, v') = 0$을 만족한다.

(ii) $m$이 유한하다고 하자. 정수 $t$마다 $p(t) = \sin(t\theta)/s$, $r(t) = p(t + 1)\alpha_i + p(t)\alpha_j$라 하자. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1), (2)를 더하면 $\sin((t + 1)\theta) + \sin((t - 1)\theta) = 2\sin(t\theta)\cos\theta$이므로 모든 정수 $t$에서 $p(t + 1) = 2c\,p(t) - p(t - 1)$이다. 따라서
$$
\begin{aligned}
&\sigma_j(r(t)) \\
&\quad = p(t + 1)\alpha_i + p(t + 2)\alpha_j, \\
&\sigma_i(\sigma_j(r(t))) \\
&\quad = p(t + 3)\alpha_i + p(t + 2)\alpha_j \\
&\quad = r(t + 2)
\end{aligned}
$$
이고, $0$ 이상인 정수 $k$에 대한 귀납법으로 $(\sigma_i \sigma_j)^k(r(t)) = r(t + 2k)$이다. $p(0) = 0$, $p(1) = 1$, $p(-1) = -1$이므로 $r(0) = \alpha_i$이고 $r(-1) = -\alpha_j$이다.

$(t + 2m)\theta = t\theta + 2\pi$이므로 $r(t + 2m) = r(t)$이다. 그래서 $(\sigma_i \sigma_j)^m$은 $\alpha_i$와 $\alpha_j$를 고정한다. (i)의 $v'$은 (2)에 의해 $\sigma_i$와 $\sigma_j$가 고정하므로, (i)의 분해에 의해 $(\sigma_i \sigma_j)^m = i_V$이다. 거꾸로 $k$가 자연수이고 $(\sigma_i \sigma_j)^k = i_V$라 하자. $r(2k) = r(0) = \alpha_i$이고 $\alpha_i$, $\alpha_j$는 일차독립이므로 $\sin(2k\theta) = 0$이고 $\sin((2k + 1)\theta) = s$이다. 덧셈정리에 의해 $s = \sin(2k\theta)c + \cos(2k\theta)s = \cos(2k\theta)s$이므로 $\cos(2k\theta) = 1$이다. 삼각함수의 주기성의 (3)에 의해 $2k\pi / m = 2\pi l$인 정수 $l$이 있다. 곧 $k = ml$이고, $k \ge 1$이므로 $k \ge m$이다. 따라서 위수는 $m$이다.

$m = \infty$이면 $c = 1$이므로 $\sigma_i(\alpha_i + \alpha_j) = \alpha_i + \alpha_j = \sigma_j(\alpha_i + \alpha_j)$이고
$$
\begin{aligned}
\sigma_i(\sigma_j(\alpha_i)) &= \sigma_i(\alpha_i + 2\alpha_j) \\
&= 3\alpha_i + 2\alpha_j \\
&= \alpha_i + 2(\alpha_i + \alpha_j)
\end{aligned}
$$
이다. $k$에 대한 귀납법으로 적힌 식이 나온다. $k \ge 1$이면 이것은 $\alpha_i$가 아니므로 $(\sigma_i \sigma_j)^k \ne i_V$이고 위수는 무한하다.

**(4)** (2)에 의해 $\sigma_i^2 = 1$이고 (3)에 의해 $i \ne j$이며 $m(i, j)$가 유한하면 $(\sigma_i \sigma_j)^{m(i,j)} = 1$이다. 곧 $\sigma_1, \dots, \sigma_n$은 $M$의 관계를 지키므로 콕세터 계의 (2)에 의해 $\sigma$가 정확히 하나 있다. 콕세터 계의 (3)에 의해 $w = s_{i_1} \cdots s_{i_k}$로 쓸 수 있고 $\sigma(w) = \sigma_{i_1} \cdots \sigma_{i_k}$이므로, (2)의 마지막 등식을 $k$번 쓰면 $\sigma(w)$는 $B$를 지킨다.

**(5)** $k$가 자연수이고 $(s_i s_j)^k = 1$이면 $(\sigma_i \sigma_j)^k = \sigma\bigl((s_i s_j)^k\bigr) = i_V$이다. $m(i, j) = \infty$이면 (3)에 의해 이런 $k$는 없다. $m = m(i, j)$가 유한하면 (3)에 의해 $k \ge m$이고, $(s_i s_j)^m = 1$이므로 $\operatorname{ord}(s_i s_j) = m$이다. $s_i = s_j$라면 $s_i s_j = 1$의 위수가 $1$이어서, $m(i, j)$가 $2$ 이상이거나 $\infty$라는 것에 어긋난다.

**(6)** $i \ne j$이면 (5)에 의해 $M$과 $M'$의 $(i, j)$ 성분은 모두 $s_i s_j$의 위수이거나, 위수가 무한하면 모두 $\infty$이다. $i = j$이면 모두 $1$이다.
:::

## 예시와 반례

:::example[성분이 3 인 두 생성원]
$n = 2$, $m(1, 2) = 3$이면 $\cos(\pi / 3) = 1/2$이므로([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2)) $B(\alpha_1, \alpha_2) = -1/2$입니다. 이때 $\sigma_1(\alpha_2) = \alpha_1 + \alpha_2 = \sigma_2(\alpha_1)$입니다. 따라서
$$
\begin{aligned}
\sigma_1\sigma_2(\alpha_1) &= \sigma_1(\alpha_1 + \alpha_2) = \alpha_2, \\
\sigma_1\sigma_2(\alpha_2) &= \sigma_1(-\alpha_2) = -\alpha_1 - \alpha_2
\end{aligned}
$$
입니다. $\sigma_1\sigma_2$를 거듭 쓰면 $\alpha_1$은 $\alpha_2$, $-\alpha_1 - \alpha_2$를 거쳐 세 번째에 $-\alpha_2 + \alpha_1 + \alpha_2 = \alpha_1$로 돌아옵니다. 위수는 $3$입니다.
:::

:::counterexample[내적이 아닌 형식]
$n = 2$, $m(1, 2) = \infty$이면 $\lambda = \alpha_1 + \alpha_2$에 대해 $B(\alpha_1, \lambda) = B(\alpha_2, \lambda) = 0$입니다. 영벡터가 아닌 $\lambda$가 모든 벡터와 수직이므로 $B$는 내적이 아닙니다. $n = 3$이고 $i \ne j$인 모든 성분이 $\infty$이면 $B(\alpha_1 + \alpha_2 + \alpha_3, \alpha_1 + \alpha_2 + \alpha_3) = 3 - 6 = -3$으로 음수까지 나옵니다. 그래도 (2)–(5)는 그대로 성립합니다.
:::

:::counterexample[성분을 배수로 바꾸면 다른 행렬]
$D_3$에서 $s_1 = rs$, $s_2 = s$는 $(s_1 s_2)^3 = e$뿐 아니라 $(s_1 s_2)^6 = e$도 만족합니다. 그러나 $(D_3; rs, s)$는 $m(1, 2) = 6$인 행렬의 콕세터 계가 아닙니다. 그렇다면 (5)에 의해 $s_1 s_2 = r$의 위수가 $6$이어야 합니다. 관계를 지키는 것만으로는 행렬이 정해지지 않고, 콕세터 계일 때 비로소 (6)이 성립합니다.
:::

## 확인 질문

:::check[$m(1, 2) = 4$, $m(2, 3) = 3$, $m(1, 3) = 2$일 때 $\sigma_2(\alpha_1 + \alpha_3)$은?]
$\cos(\pi / 4) = \sqrt{2}/2$이므로 $B(\alpha_2, \alpha_1 + \alpha_3) = -\sqrt{2}/2 - 1/2$입니다. 따라서 $\sigma_2(\alpha_1 + \alpha_3) = \alpha_1 + (\sqrt{2} + 1)\alpha_2 + \alpha_3$입니다. 콕세터 행렬의 성분은 정수여도 계수에는 무리수가 나올 수 있습니다.
:::

:::check[콕세터 계 $(W; s_1, s_2, s_3)$에서 $s_1 s_2$, $s_2 s_3$, $s_1 s_3$의 위수가 $3$, $3$, $2$이면 $B(\alpha_1 + \alpha_2 + \alpha_3, \alpha_1 + \alpha_2 + \alpha_3)$은?]
$1$입니다. (5)에 의해 $m(1, 2) = m(2, 3) = 3$, $m(1, 3) = 2$이므로 값은 $3 + 2\bigl(-\tfrac{1}{2} - \tfrac{1}{2} + 0\bigr) = 1$입니다. 이 벡터는 $\sigma_1(\sigma_2(\alpha_3))$이기도 하므로, (4)에 의해 $B(\alpha_3, \alpha_3) = 1$과 값이 같아야 하고 실제로 그렇습니다.
:::
