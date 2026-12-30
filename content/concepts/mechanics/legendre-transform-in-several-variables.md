---
title: 여러 변수의 르장드르 변환
title_en: Legendre Transform in Several Variables
aliases: [르장드르 사상, 해밀토니안의 정의, 속도에서 운동량으로, Legendre transformation, Legendre map, Hamiltonian from a Lagrangian]
kind: theorem
field: mechanics
msc: ["70H05", "26B25", "49N15"]
level: undergrad
summary: 라그랑지언의 속도에 대한 헤세 행렬이 양의 정부호이고 자리마다 속도의 집합이 볼록하면, 속도를 운동량으로 바꾸는 사상은 열린집합 위로의 일대일 대응이다. 이때 해밀토니안은 라그랑지언만큼 매끄럽고, 그 편도함수가 속도를 되돌려 준다.
requires: [natural-lagrangian, interval, open-set-in-metric-space, k-times-continuously-differentiable, standard-inner-product, hessian-matrix, positive-definite-matrix, self-adjoint-map, convex-set, invertible-matrix, chain-rule-along-a-curve, derivative-and-monotonicity, rules-for-k-times-continuously-differentiable-maps, k-times-differentiable-inverse-function-theorem, block-triangular-determinant, chain-rule-for-total-derivative, legendre-transform, hamiltonian-and-canonical-equations]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "3.1.3 소절, 식 (3.9)–(3.14), pp.61–63"
    checked: original
    note: "출처는 해밀토니안에서 출발해 속도를 H 의 운동량에 대한 편도함수로 놓고 라그랑지언을 얻으며, 두 관계가 서로 거꾸로라는 것을 연쇄법칙으로 확인한다. 속도와 운동량을 서로 풀 수 있을 조건으로는 헤세 행렬이 가역일 것을 적는다. 라그랑지언에서 출발하는 거꾸로의 길은 식 (3.13), (3.14)이다. 이 항목은 라그랑지언에서 출발하고, 헤세 행렬이 양의 정부호이며 속도의 집합이 볼록하다고 가정한다. 가역이라는 조건만으로는 속도가 전체에서 하나로 정해지지 않는다는 것이 반례 '헤세 행렬이 가역인 것만으로는 모자란다'이다."
  - ref: cannas-symplectic-geometry
    loc: "5.4절, Definition 5.7, Definition 5.8, Theorem 5.9, pp.67–68"
    checked: original
    note: "출처는 벡터공간 전체에서 헤세 행렬이 양의 정부호인 매끄러운 함수를 다루고, 역이 쌍대함수의 르장드르 변환이라는 것을 라그랑주 부분다양체로 증명한다. (4)의 부등식은 출처가 Young inequality 라 부르는 것이다. 이 항목은 볼록인 열린집합 위의 함수를 자리와 시각을 함께 두고 다루며, 연쇄법칙으로 증명한다."
  - ref: teschl-ode-dynamical-systems
    loc: "8.3절 Hamiltonian mechanics, 식 (8.39)–(8.44), p.239; 연습문제 8.9, p.241"
    checked: original
    note: "출처는 속도에 대한 헤세 행렬식이 0 이 아닐 때의 르장드르 변환으로 해밀토니안을 정한다. 연습문제 8.9는 그런 점 가까이에서 운동량이 국소 미분동형사상이고 르장드르 변환을 두 번 하면 처음 함수로 돌아온다는 것을 보이라는 문제이다. 이 항목의 (1)과 (3)은 이것을 속도의 집합 전체에서 진술한 것이고, 식 (8.44)는 (5)에서 질량 행렬이 상수인 경우이다."
  - ref: chua-variational-principles
    loc: "Multivariate calculus 절, Legendre transform 소절 (원고 285–433행)"
    checked: original
    note: "출처는 르장드르 변환을 상한으로 정의하고, 볼록하고 미분가능한 함수에서 두 번 변환하면 처음 함수로 돌아온다는 것을 증명한다. (4)의 부등식은 이 상한의 정의에 해당한다. 출처의 둘째 예는 변수가 하나인 아래쪽 반원의 식의 변환이고, 예시 '운동량이 모든 값을 갖지는 않는 경우'는 이것과 짝이 되는 거꾸로의 변환을 여러 변수에서 계산한 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$과 $k$는 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$을 준다. $\mathbb{R}^{2n}$의 원소를 처음 $n$개의 값과 나머지 $n$개의 값으로 나누어 $(q, v)$나 $(q, p)$로 쓴다. $\mathcal{D}$는 $\mathbb{R}^{2n}$의 [[open-set-in-metric-space|열린집합]]이고 $\mathcal{L} : \mathcal{D} \to \mathbb{R}$는 [[k-times-continuously-differentiable|k + 1번 연속미분가능]]하다. $\mathcal{L}_q$, $\mathcal{L}_v$는 [[natural-lagrangian|자연 라그랑지언]]의 것처럼 편도함수를 성분으로 하는 $\mathbb{R}^n$ 값 사상이고, $\mathcal{L}_{vv}(q, v)$는 $q$를 고정하고 $v$의 함수로 본 $\mathcal{L}$의 [[hessian-matrix|헤세 행렬]]이다. 곧 $(i, j)$ 성분이 $\partial_{n+i}\partial_{n+j}\mathcal{L}(q, v)$인 $n \times n$ 대칭행렬이다. 다음 둘을 가정한다.

- (가) $\mathcal{D}$의 모든 점에서 $\mathcal{L}_{vv}$는 [[positive-definite-matrix|양의 정부호]]이다.
- (나) 모든 $q \in \mathbb{R}^n$에서 $\mathcal{D}_q = \{v \in \mathbb{R}^n : (q, v) \in \mathcal{D}\}$는 [[convex-set|볼록집합]]이다. 공집합이어도 된다.

**르장드르 사상과 해밀토니안.** $\lambda(q, v) = (q, \mathcal{L}_v(q, v))$로 정한 사상 $\lambda : \mathcal{D} \to \mathbb{R}^{2n}$을 $\mathcal{L}$의 **르장드르 사상**(Legendre map), $p = \mathcal{L}_v(q, v)$를 $(q, v)$의 **운동량**(momentum)이라 하고 $\mathcal{D}^* = \lambda(\mathcal{D})$로 쓴다. 아래 (1)에 의해 $(q, p) \in \mathcal{D}^*$마다 $\mathcal{L}_v(q, v) = p$인 $v \in \mathcal{D}_q$가 정확히 하나 있다. 그것을 $\theta(q, p)$로 쓰고
$$
\begin{aligned}
H(q, p) &= \langle p, \theta(q, p) \rangle \\
&\quad - \mathcal{L}(q, \theta(q, p))
\end{aligned}
$$
로 정한 함수 $H : \mathcal{D}^* \to \mathbb{R}$를 $\mathcal{L}$의 **해밀토니안**(Hamiltonian)이라 한다. $H_q$, $H_p$는 $q$, $p$에 대한 편도함수를 성분으로 하는 사상이다. 다음이 성립한다.

1. (변수 바꾸기) $\lambda$는 단사이고 $\mathcal{D}^*$는 $\mathbb{R}^{2n}$의 열린집합이며, $\theta : \mathcal{D}^* \to \mathbb{R}^n$은 $k$번 연속미분가능하다. $\lambda$의 역은 $(q, p)$에서의 값이 $(q, \theta(q, p))$인 사상 $\mathcal{D}^* \to \mathcal{D}$이다.
2. (편도함수) $H$는 $k + 1$번 연속미분가능하고, 모든 $(q, p) \in \mathcal{D}^*$에서
   $$
   \begin{aligned}
   H_p(q, p) &= \theta(q, p), \\
   H_q(q, p) &= -\mathcal{L}_q(q, \theta(q, p))
   \end{aligned}
   $$
   이다.
3. (되돌아오기) 모든 $(q, p) \in \mathcal{D}^*$에서 $p$의 함수로 본 $H$의 헤세 행렬은 $\mathcal{L}_{vv}(q, \theta(q, p))^{-1}$이고, 양의 정부호이다. 또 모든 $(q, v) \in \mathcal{D}$에서 $p = \mathcal{L}_v(q, v)$로 두면
   $$
   \begin{aligned}
   v &= H_p(q, p), \\
   \mathcal{L}(q, v) &= \langle p, v \rangle - H(q, p)
   \end{aligned}
   $$
   이다.
4. (영의 부등식) $(q, v) \in \mathcal{D}$이고 $(q, p) \in \mathcal{D}^*$이면
   $$
   \langle p, v \rangle \le \mathcal{L}(q, v) + H(q, p)
   $$
   이다. 등호가 성립하는 것은 정확히 $p = \mathcal{L}_v(q, v)$일 때이다.
5. (자연 라그랑지언) $\mathcal{L}$이 $U$ 위에서 질량 행렬이 $\mathsf{G}$, 퍼텐셜 에너지가 $W$인 자연 라그랑지언이고 $E$가 그 에너지이면, $\mathcal{D} = U \frown \mathbb{R}^n$에서 (가), (나)가 $k = 1$로 성립하고 $\mathcal{D}^* = U \frown \mathbb{R}^n$이다. 모든 $q \in U$와 $v, p \in \mathbb{R}^n$에서
   $$
   \begin{aligned}
   \theta(q, p) &= \mathsf{G}(q)^{-1}p, \\
   H(q, p) &= \tfrac{1}{2}\langle \mathsf{G}(q)^{-1}p, p \rangle \\
   &\quad + W(q), \\
   E(q, v) &= H(q, \mathsf{G}(q)v)
   \end{aligned}
   $$
   이다.
6. (시각이 드는 경우) $\mathcal{D}$가 $\mathbb{R}^{1+2n}$의 열린집합이고 $\mathcal{L} : \mathcal{D} \to \mathbb{R}$의 값이 $\mathcal{L}(t, q, v)$라 하자. $\mathcal{L}$이 $k + 1$번 연속미분가능하고 $\mathcal{D}$의 모든 점에서 $\mathcal{L}_{vv}$가 양의 정부호이며, 모든 $(t, q)$에서 $(t, q, v) \in \mathcal{D}$인 $v$ 전체의 집합이 볼록하면, $q$를 $(t, q)$로 바꾸어 읽은 (1)–(4)가 성립한다. 곧 $\mathcal{D}^*$는 점 $(t, q, \mathcal{L}_v(t, q, v))$ 전체의 집합이고 $\mathbb{R}^{1+2n}$의 열린집합이며, 그 위의 $\theta$와 $H$는 각각 $k$번, $k + 1$번 연속미분가능하다. 이때 $\mathcal{D}^*$의 모든 점에서 $H_p = \theta$, $H_q = -\mathcal{L}_q(t, q, \theta)$이고
   $$
   H_t(t, q, p) = -\mathcal{L}_t(t, q, \theta(t, q, p))
   $$
   이다.
7. ($n = 1$) $n = 1$, $k = 1$이고 (6)의 $\mathcal{D}$가 공집합이 아니면, (6)의 가정은 [[hamiltonian-and-canonical-equations|해밀토니안과 정준방정식]]의 가정과 같고 $\mathcal{D}^*$, $\theta$, $H$는 그 항목의 $\Omega^*$, $\theta$, $H$와 같다. 그 항목의 $x$, $y$, $p$, $z$가 여기의 $t$, $q$, $v$, $p$이다.
:::

:::english
Let $\mathcal{D}$ be open in $\mathbb{R}^{2n}$ with points $(q, v)$, and let $\mathcal{L} : \mathcal{D} \to \mathbb{R}$ be $k + 1$ times continuously differentiable, $k \ge 1$. Let $\mathcal{L}_{vv}(q, v)$ be the Hessian matrix in $v$. Assume that $\mathcal{L}_{vv}$ is positive definite at every point and that every fibre $\mathcal{D}_q$ is convex (possibly empty). The map $\lambda(q, v) = (q, \mathcal{L}_v(q, v))$ is the **Legendre map**, $p = \mathcal{L}_v(q, v)$ is the **momentum**, and $\mathcal{D}^* = \lambda(\mathcal{D})$. By (1) there is exactly one $v = \theta(q, p)$ in $\mathcal{D}_q$ with $\mathcal{L}_v(q, v) = p$ for $(q, p) \in \mathcal{D}^*$; the function $H$ displayed above is the **Hamiltonian** of $\mathcal{L}$. (1) $\lambda$ is injective, $\mathcal{D}^*$ is open, $\theta$ is $k$ times continuously differentiable, and the inverse of $\lambda$ sends $(q, p)$ to $(q, \theta(q, p))$. (2) $H$ is $k + 1$ times continuously differentiable, with $H_p = \theta$ and $H_q = -\mathcal{L}_q(q, \theta)$. (3) The Hessian matrix of $H$ in $p$ is $\mathcal{L}_{vv}(q, \theta)^{-1}$, which is positive definite; and with $p = \mathcal{L}_v(q, v)$ one has $v = H_p(q, p)$ and $\mathcal{L}(q, v) = \langle p, v\rangle - H(q, p)$. (4) $\langle p, v\rangle \le \mathcal{L}(q, v) + H(q, p)$ for $(q, v) \in \mathcal{D}$, $(q, p) \in \mathcal{D}^*$, with equality exactly when $p = \mathcal{L}_v(q, v)$. (5) For a natural Lagrangian with mass matrix $\mathsf{G}$ and potential energy $W$ on $U$, the assumptions hold with $k = 1$, $\mathcal{D}^* = U \frown \mathbb{R}^n$, and $\theta$, $H$, $E$ are related as displayed. (6) If $\mathcal{L}$ also depends on $t$, is $k + 1$ times continuously differentiable in $(t, q, v)$ and satisfies the same two assumptions for each $(t, q)$, then (1)–(4) hold with $q$ replaced by $(t, q)$, and $H_t = -\mathcal{L}_t(t, q, \theta)$. (7) For $n = 1$, $k = 1$ and nonempty $\mathcal{D}$ this is the Hamiltonian of the calculus of variations, with $x, y, p, z$ there written $t, q, v, p$ here.
:::

## 직관

질점의 상태를 자리와 속도로 적을 수도 있고 자리와 운동량으로 적을 수도 있습니다. 질량이 $m$인 질점이면 운동량은 $mv$이므로 바꾸는 일이 쉽습니다. 일반적인 라그랑지언에서 운동량은 $\mathcal{L}_v$이고, 이 식을 $v$에 대해 풀 수 있는지부터 물어야 합니다.

$v$ 하나가 실수이면 $\mathcal{L}_{vv} > 0$은 $\mathcal{L}_v$가 순증가한다는 뜻이므로 $v$를 풀 수 있습니다. $v$가 벡터여도 생각은 같습니다. 두 속도 $v_0$, $v_1$을 잇는 선분을 따라가면 $\mathcal{L}_v$를 그 선분의 방향으로 잰 값이 순증가합니다. 그래서 선분의 두 끝에서 $\mathcal{L}_v$가 같을 수 없습니다. 이 논증에는 선분이 통째로 정의역에 들어야 하고, 그래서 자리마다 속도의 집합이 볼록하다고 가정합니다.

$H$를 미분할 때에는 상쇄가 일어납니다. $H = \langle p, \theta \rangle - \mathcal{L}(q, \theta)$에서 $\theta$도 $p$에 따라 변하지만, $\theta$가 변해서 생기는 몫은 $\langle p - \mathcal{L}_v, \cdot \rangle$ 꼴이고 $p = \mathcal{L}_v$이므로 $0$입니다. 남는 것은 $H_p = \theta$입니다. 이 상쇄 덕분에 $\theta$는 $k$번만 미분할 수 있어도 $H$는 $k + 1$번 미분할 수 있습니다.

기호를 조심해야 합니다. 변분법에서는 $p$가 기울기, $z$가 운동량이었습니다. 여기서는 역학의 습관대로 $v$가 속도, $p$가 운동량입니다. (7)이 두 표기의 대응입니다.

## 증명

:::idea
단사는 선분을 따라 $\langle \mathcal{L}_v, v_1 - v_0 \rangle$이 순증가한다는 것에서, 열린 상과 역의 매끄러움은 역함수 정리에서 나온다. $H$의 편도함수를 계산하면 $\theta$의 도함수가 상쇄되고, 남는 식이 $k$번 연속미분가능하다. 시각이 드는 경우는 변수를 하나 늘린 라그랑지언 $\tfrac{1}{2}\tau^2 + \mathcal{L}$에 앞의 결과를 쓴다.
:::

:::hint
$v_0, v_1 \in \mathcal{D}_q$가 서로 다를 때, $s \in [0, 1]$에서의 값이 $\langle \mathcal{L}_v(q, v_0 + s(v_1 - v_0)), v_1 - v_0 \rangle$인 함수의 도함수를 구한다.
:::

:::hint
$\lambda$의 야코비 행렬은 블록 아래삼각행렬이고 그 행렬식은 $\det \mathcal{L}_{vv}$이다.
:::

:::proof
**(1)** $q \in \mathbb{R}^n$이고 $v_0, v_1 \in \mathcal{D}_q$, $v_0 \ne v_1$이라 하자. $u = v_1 - v_0$으로 두면 (나)에 의해 모든 $s \in [0, 1]$에서 $v_0 + su \in \mathcal{D}_q$이다. [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (1)에 의해
$$
g(s) = \langle \mathcal{L}_v(q, v_0 + su), u \rangle
$$
는 $[0, 1]$에서 미분가능하고 $g'(s) = \langle \mathcal{L}_{vv}(q, v_0 + su)u, u \rangle$이다. (가)에 의해 이 값은 양수이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $g$는 순증가이고 $g(0) < g(1)$이다. 따라서

$$
\begin{aligned}
&\langle \mathcal{L}_v(q, v_1) - \mathcal{L}_v(q, v_0), v_1 - v_0 \rangle \\
&\quad > 0 \qquad (\ast)
\end{aligned}
$$

이고, 특히 $\mathcal{L}_v(q, v_0) \ne \mathcal{L}_v(q, v_1)$이다. $\lambda$의 값의 처음 $n$개가 $q$이므로 $\lambda$는 단사이다.

$\mathcal{L}$이 $k + 1$번 연속미분가능하므로 $\mathcal{L}_v$는 $k$번 연속미분가능하고, [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (4)에 의해 $\lambda$도 그렇다. $\lambda$의 야코비 행렬은 왼쪽 위 블록이 $I_n$, 오른쪽 위 블록이 $O$, 오른쪽 아래 블록이 $\mathcal{L}_{vv}$이므로 [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 (3)에 의해 그 행렬식은 $\det \mathcal{L}_{vv}$이고, 양의 정부호 행렬의 (6)의 (i)에 의해 양수이다. [[k-times-differentiable-inverse-function-theorem|k번 연속미분가능한 역함수 정리]]의 (3)에 의해 $\mathcal{D}^*$는 열린집합이고 $\lambda$의 역은 $k$번 연속미분가능하다. 역의 처음 $n$개의 값은 $q$이고 나머지가 $\theta(q, p)$이다.

**(2)** $\theta$와 $\mathcal{L}$이 연속미분가능하므로 $H$도 그렇다. $\theta_j$를 $\theta$의 $j$번째 성분이라 하자. $1 \le i \le n$에서 연쇄법칙([[chain-rule-for-total-derivative|전미분의 연쇄법칙]])과 $\mathcal{L}_v(q, \theta(q, p)) = p$를 쓰면
$$
\begin{aligned}
H_{p_i} &= \theta_i + \Bigl\langle p, \frac{\partial \theta}{\partial p_i} \Bigr\rangle \\
&\quad - \Bigl\langle \mathcal{L}_v(q, \theta), \frac{\partial \theta}{\partial p_i} \Bigr\rangle = \theta_i, \\
H_{q_i} &= \Bigl\langle p, \frac{\partial \theta}{\partial q_i} \Bigr\rangle - \mathcal{L}_{q_i}(q, \theta) \\
&\quad - \Bigl\langle \mathcal{L}_v(q, \theta), \frac{\partial \theta}{\partial q_i} \Bigr\rangle \\
&= -\mathcal{L}_{q_i}(q, \theta)
\end{aligned}
$$
이다. $\theta$와 $\mathcal{L}_q$가 $k$번 연속미분가능하므로 $H$의 모든 편도함수는 $k$번 연속미분가능하고(규칙의 (4), (5)), 따라서 $H$는 $k + 1$번 연속미분가능하다.

**(3)** $\mathcal{L}_v(q, \theta(q, p)) = p$를 $p$의 성분으로 편미분하면, $(i, j)$ 성분이 $\partial \theta_i / \partial p_j$인 행렬 $T$에 대하여 $\mathcal{L}_{vv}(q, \theta)\,T = I_n$이다. $A = \mathcal{L}_{vv}(q, \theta)$는 가역이므로 $T = A^{-1}$이고, (2)에 의해 $T$는 $p$의 함수로 본 $H$의 헤세 행렬이다. $x \ne 0$이면 $y = A^{-1}x \ne 0$이고 $\langle A^{-1}x, x \rangle = \langle y, Ay \rangle > 0$이므로 $A^{-1}$은 양의 정부호이다. 헤세 행렬은 대칭행렬이다. 나머지는 $p = \mathcal{L}_v(q, v)$이면 $\theta(q, p) = v$라는 것과 (2), $H$의 정의이다.

**(4)** $v_1 = \theta(q, p)$로 두면 $\mathcal{L}_v(q, v_1) = p$이다. $v = v_1$이면 $H$의 정의에 의해 등호가 성립한다. $v \ne v_1$이라 하고 $u = v - v_1$,
$$
\begin{aligned}
h(s) &= \mathcal{L}(q, v_1 + su) \\
&\quad - \langle p, v_1 + su \rangle \quad (0 \le s \le 1)
\end{aligned}
$$
라 하자. $0 < s \le 1$이면 $v_1 + su \ne v_1$이므로 ($\ast$)를 $v_1$과 $v_1 + su$에 써서
$$
\begin{aligned}
&s\,h'(s) \\
&\quad = \langle \mathcal{L}_v(q, v_1 + su) - p,\ su \rangle > 0
\end{aligned}
$$
이다. 정의역이 $[0, 1]$인 $h$에 도함수와 증가·감소의 (3)을, $(0, 1]$로 제한한 $h$에 (4)를 쓰면 $h(0) \le h(\tfrac{1}{2}) < h(1)$이다. $h(0) = -H(q, p)$이고 $h(1) = \mathcal{L}(q, v) - \langle p, v \rangle$이므로 부등호가 순부등호로 성립한다. 등호는 $v = v_1$일 때, 곧 $p = \mathcal{L}_v(q, v)$일 때뿐이다.

**(5)** 자연 라그랑지언의 (2)에 의해 $\mathcal{L}$은 두 번 연속미분가능하고 $\mathcal{L}_v = \mathsf{G}(q)v$, $\mathcal{L}_{vv} = \mathsf{G}(q)$이다. $\mathcal{D}_q$는 $\mathbb{R}^n$이거나 공집합이므로 볼록하다. $\mathsf{G}(q)$가 가역이므로 $\mathsf{G}(q)v$는 $\mathbb{R}^n$의 모든 값을 한 번씩 갖는다. 따라서 $\mathcal{D}^* = U \frown \mathbb{R}^n$이고 $\theta(q, p) = \mathsf{G}(q)^{-1}p$이다. 같은 항목의 (2)에 의해 $\langle \mathcal{L}_v, v \rangle - \mathcal{L} = E$이므로 $H(q, \mathsf{G}(q)v) = E(q, v)$이고, $v = \mathsf{G}(q)^{-1}p$를 넣으면 $H$의 식을 얻는다.

**(6)** $\mathbb{R}^{2(n+1)}$의 원소를 $((t, q), (\tau, v))$로 쓰고, $(t, q, v) \in \mathcal{D}$이고 $\tau$가 실수인 점 전체의 집합 $\widetilde{\mathcal{D}}$에서
$$
\widetilde{\mathcal{L}}((t, q), (\tau, v)) = \tfrac{1}{2}\tau^2 + \mathcal{L}(t, q, v)
$$
라 하자. $\widetilde{\mathcal{D}}$는 열린집합이고 $\widetilde{\mathcal{L}}$은 $k + 1$번 연속미분가능하다. $(\tau, v)$에 대한 헤세 행렬은 대각 블록이 $1$과 $\mathcal{L}_{vv}$인 블록 대각행렬이므로 양의 정부호이고, $(t, q)$를 고정한 $(\tau, v)$의 집합은 볼록하다. 따라서 $n + 1$과 $\widetilde{\mathcal{L}}$에 (1)–(4)를 쓸 수 있다. 르장드르 사상은 $((t, q), (\tau, v))$를 $((t, q), (\tau, \mathcal{L}_v(t, q, v)))$로 보내므로, 그 상은 $(t, q, p) \in \mathcal{D}^*$이고 $\sigma$가 실수인 점 $((t, q), (\sigma, p))$ 전체의 집합이고 $\widetilde{H} = \tfrac{1}{2}\sigma^2 + H(t, q, p)$이다. $\sigma = 0$으로 두면 $\mathcal{D}^*$가 열린집합이라는 것과 $\theta$와 $H$의 매끄러움, (1)–(4)의 식을 얻는다. $H_t = -\mathcal{L}_t$는 (2)의 둘째 식에서 첫 성분이다.

**(7)** $\mathcal{D}$가 열린집합이므로 $(t, q)$를 고정한 $v$의 집합은 $\mathbb{R}$의 열린집합이다. 공집합이 아닌 이런 집합이 볼록한 것은 [[interval|구간]]인 것과 같다. $1 \times 1$ 행렬이 양의 정부호인 것은 성분이 양수인 것과 같으므로 두 항목의 가정이 같다. $\mathcal{D}^*$, $\theta$, $H$의 정의는 글자를 바꾸면 그 항목의 것과 같다. $\square$
:::

## 예시와 반례

:::example[평면의 극좌표]
질량이 $m_0$인 질점의 자리를 극좌표 $(r, \varphi)$, $r > 0$으로 적으면 질량 행렬은 $\operatorname{diag}(m_0, m_0r^2)$입니다. 운동량은 $p_1 = m_0v_1$, $p_2 = m_0r^2v_2$이고
$$
\begin{aligned}
H &= \frac{p_1^2}{2m_0} + \frac{p_2^2}{2m_0r^2} \\
&\quad + W(r, \varphi)
\end{aligned}
$$
입니다. $p_2$는 길이를 재는 속도에 질량을 곱한 것이 아니라 각운동량입니다. 운동량의 뜻은 좌표가 무엇인지에 따라 달라집니다.
:::

:::counterexample[헤세 행렬이 가역인 것만으로는 모자란다]
$n = 2$이고 $\mathcal{D} = \mathbb{R}^4$에서 $\mathcal{L}(q, v) = e^{v_1}\cos v_2$라 합시다. $e^{x}$는 $\exp(x)$입니다. $\mathcal{L}_v = (e^{v_1}\cos v_2, -e^{v_1}\sin v_2)$이고
$$
\begin{gathered}
\mathcal{L}_{vv} = e^{v_1}\begin{pmatrix} \cos v_2 & -\sin v_2 \\ -\sin v_2 & -\cos v_2 \end{pmatrix}, \\
\det \mathcal{L}_{vv} = -e^{2v_1} \ne 0
\end{gathered}
$$
입니다. 모든 점에서 헤세 행렬이 가역이지만 $v$와 $v + (0, 2\pi)$의 운동량이 같습니다. 점 가까이에서는 속도를 풀 수 있어도 전체에서는 하나로 정해지지 않습니다. 이 행렬은 양의 정부호가 아닙니다.
:::

:::counterexample[속도의 집합이 볼록하지 않으면]
$n = 1$이고 $\mathcal{D}_q = (0, 1) \cup (2, 3)$이라 합시다. $\mathcal{L}(q, v)$를 $0 < v < 1$에서 $\tfrac{1}{2}v^2$, $2 < v < 3$에서 $\tfrac{1}{2}v^2 - 2v$로 두면 $\mathcal{L}_{vv} = 1$입니다. 그런데 $v = \tfrac{1}{2}$의 운동량도 $v = \tfrac{5}{2}$의 운동량도 $\tfrac{1}{2}$입니다.
:::

:::example[운동량이 모든 값을 갖지는 않는 경우]
$\mathcal{D} = \mathbb{R}^{2n}$에서 $\mathcal{L}(q, v) = \sqrt{1 + \lVert v \rVert^2}$이라 합시다. $r = \sqrt{1 + \lVert v \rVert^2}$이라 두면 $\mathcal{L}_v = v/r$이고
$$
\begin{aligned}
\langle \mathcal{L}_{vv}u, u \rangle &= \frac{\lVert u \rVert^2}{r} - \frac{\langle v, u \rangle^2}{r^3} \\
&\ge \frac{\lVert u \rVert^2}{r^3}
\end{aligned}
$$
이므로 두 가정이 성립합니다. $\lVert \mathcal{L}_v \rVert < 1$이고, $\lVert p \rVert < 1$이면 $v = p/\sqrt{1 - \lVert p \rVert^2}$이 $\mathcal{L}_v = p$의 해입니다. 따라서 $\mathcal{D}^*$는 $\lVert p \rVert < 1$인 $(q, p)$ 전체의 집합이고 $H(q, p) = -\sqrt{1 - \lVert p \rVert^2}$입니다. 이 식은 $\lVert p \rVert \ge 1$에서는 뜻이 없거나 미분할 수 없습니다.
:::

:::counterexample[운동량의 집합은 볼록하지 않을 수 있다]
$n = 2$이고 자리마다 속도의 집합이 $(-1, 1) \times (-1, 1)$이며 $\mathcal{L} = \tfrac{1}{2}v_1^2 + \tfrac{1}{2}v_2^2 + \tfrac{1}{4}v_1^2v_2$라 합시다. $\mathcal{L}_{vv}$의 $(1, 1)$ 성분은 $1 + \tfrac{1}{2}v_2$이고 $(2, 2)$ 성분은 $1$이며 행렬식은 $1 + \tfrac{1}{2}v_2 - \tfrac{1}{4}v_1^2$입니다. 셋 다 양수이므로 양의 정부호입니다. 운동량은
$$
\bigl(v_1 + \tfrac{1}{2}v_1v_2,\ v_2 + \tfrac{1}{4}v_1^2\bigr)
$$
입니다. $v = (\pm 0.9, 0.9)$의 운동량은 $(\pm 1.305, 1.1025)$이고 두 점의 가운데는 $(0, 1.1025)$입니다. 첫 성분이 $0$이면 $1 + \tfrac{1}{2}v_2 > 0$이므로 $v_1 = 0$이고, 그러면 $v_2 = 1.1025$여야 합니다. 이 값은 $1$보다 크므로 가운데 점은 어느 속도의 운동량도 아닙니다. 그래서 $H$에 이 정리를 그대로 다시 쓸 수는 없고, (3)은 되돌아오는 식을 따로 적습니다.
:::

## 확인 질문

:::check[ℒ 이 두 번 연속미분가능하면 θ 는 몇 번, H 는 몇 번 연속미분가능한가?]
$k = 1$이므로 $\theta$는 한 번, $H$는 두 번입니다. $H$의 정의에는 $\theta$가 들어 있어 한 번만 미분할 수 있을 것처럼 보이지만, 편도함수를 계산하면 $\theta$의 도함수가 지워지고 한 번 연속미분가능한 $\theta$와 $-\mathcal{L}_q(q, \theta)$만 남습니다.
:::

:::check[라그랑지언에 속도의 일차 항을 더하면 두 가정이 깨지는가?]
깨지지 않습니다. $\langle \mathbf{c}(q), v \rangle$를 더해도 $v$에 대한 헤세 행렬은 그대로입니다. 운동량은 $\mathbf{c}(q)$만큼 옮겨지므로, 새 해밀토니안의 $(q, p)$에서의 값은 처음 해밀토니안의 $(q, p - \mathbf{c}(q))$에서의 값입니다.
:::
