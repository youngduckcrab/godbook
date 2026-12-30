---
title: 순환 좌표와 줄이기
title_en: Cyclic Coordinates and Reduction
aliases: [순환 좌표, 무시할 수 있는 좌표, 루스 함수, 줄인 라그랑지언, 좌표의 소거, cyclic coordinate, ignorable coordinate, Routh reduction, Routhian, reduced Lagrangian]
kind: theorem
field: mechanics
msc: ["70H03", "70H33"]
level: undergrad
summary: 라그랑지언이 어떤 좌표에 의존하지 않으면 그 좌표의 운동량이 보존된다. 그 값을 고정하고 그 좌표의 속도를 소거하면 나머지 좌표만의 라그랑지언을 얻는데, 이때 라그랑지언에서 운동량과 속도의 곱을 빼야 한다. 줄인 문제의 해를 구하면 소거한 좌표는 적분 한 번으로 되찾는다.
requires: [natural-lagrangian, open-set-in-metric-space, positive-definite-matrix, derivative-and-monotonicity, self-adjoint-map, rules-for-k-times-continuously-differentiable-maps, chain-rule-along-a-curve, k-times-continuously-differentiable-curve]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "1.3절, 식 (1.44) (pp.37–38); 3.2.1 소절, Example 3.6, 식 (3.21)–(3.26) (pp.66–67); 3.2.2 소절, 식 (3.28)–(3.40), Example 3.7 (pp.68–71); 연습문제 3.1 (p.71), 3.7 (p.72)"
    checked: original
    note: "출처는 좌표의 일부에서만 속도를 운동량으로 바꾼 루스 함수를 정의하고 순환 좌표를 가진 평면의 중심력에 쓴다. 이 항목의 줄인 라그랑지언은 출처의 식 (3.37)의 루스 함수에 음의 부호를 붙이고 순환 좌표 하나의 운동량을 고정한 것이다. 평면의 중심력의 예와, 운동량의 값을 라그랑지언에 그대로 넣으면 부호가 틀린다는 반례는 출처의 Example 3.6과 그 뒤의 문단, Example 3.7이 다루는 것과 같다. 자연 라그랑지언에서 줄인 질량 행렬과 퍼텐셜 에너지를 식으로 적고, 줄인 해에서 처음 해를 되찾는 방향도 증명한다. 연습문제 3.1과 3.7은 구면 위의 자유로운 질점에서 축 둘레의 각이 순환 좌표임을 써서 문제를 줄이고 루스 함수를 구하는 것이고, 예시 '구면 진자의 두 각'은 여기에 중력을 더한 계이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 출처의 절 이름과 쪽수, 경계 경우에서 거짓이던 직관과 예의 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
라그랑지언과 라그랑주 방정식의 해, 자연 라그랑지언과 그 에너지는 [[natural-lagrangian|자연 라그랑지언과 라그랑주 방정식]]의 것이다.

**순환 좌표.** $n$이 자연수이고 $\mathcal{L}$이 $\mathbb{R}^{1+2n}$의 열린집합 $\mathcal{D}$ 위의 라그랑지언이며 $1 \le j \le n$이라 하자. $\mathcal{D}$의 모든 점에서 $\mathcal{L}_{q_j} = 0$이면 $q_j$를 $\mathcal{L}$의 **순환 좌표**(cyclic coordinate)라 하고, $\mathcal{L}_{v_j}$를 $q_j$의 **운동량**이라 한다.

**줄인 라그랑지언.** $n \ge 2$이고 $U_0$이 $\mathbb{R}^{n-1}$의 [[open-set-in-metric-space|열린집합]]이라 하자. $u \in \mathbb{R}^{n-1}$과 실수 $s$에 대하여 $s$를 마지막 자리에 붙인 $\mathbb{R}^n$의 벡터를 $(u, s)$로 쓰고 $U = \{(u, s) : u \in U_0,\ s \in \mathbb{R}\}$라 하자. $\mathcal{L}$은 $U$에서 질량 행렬이 $\mathsf{G}$, 퍼텐셜 에너지가 $W$이고 $q_n$이 순환 좌표인 자연 라그랑지언이다. 이때 아래 (2)에 의해 $\mathsf{G}(u, s)$와 $W(u, s)$는 $s$에 의존하지 않는다. $u \in U_0$에서 그 값을 $\mathsf{G}(u)$, $W(u)$로, $\mathsf{G}(u)$의 성분을 $g_{ij}(u)$로 쓰고
$$
\begin{aligned}
\beta(u) &= g_{nn}(u), \\
\mathbf{h}(u) &= (g_{1n}(u), \dots, \\
&\qquad g_{n-1,n}(u))
\end{aligned}
$$
라 하고, $(i, j)$ 성분이 $g_{ij}(u)$인 $(n - 1) \times (n - 1)$ 행렬을 $\mathsf{K}(u)$라 하자. 실수 $c$를 고정하고 $u \in U_0$, $w \in \mathbb{R}^{n-1}$에 대하여
$$
\begin{aligned}
\sigma_c(u, w) &= \frac{c - \langle \mathbf{h}(u), w \rangle}{\beta(u)}, \\
\mathcal{L}_c(u, w) &= \mathcal{L}\bigl((u, 0), (w, \sigma_c(u, w))\bigr) \\
&\quad - c\,\sigma_c(u, w)
\end{aligned}
$$
로 정한다. $\mathcal{L}_c$를 운동량의 값 $c$로 **줄인 라그랑지언**이라 한다. $\beta(u)$는 양수이다. 다음이 성립한다.

1. (운동량의 보존) $q_j$가 라그랑지언 $\mathcal{L}$의 순환 좌표이고 $q$가 라그랑주 방정식의 해이면 $\mathcal{L}_{v_j}(t, q(t), q'(t))$는 $t$에 무관하다.
2. (자연 라그랑지언의 순환 좌표) 위의 $U$ 위의 자연 라그랑지언에서 $q_n$이 순환 좌표인 것은 정확히 $\mathsf{G}(u, s)$와 $W(u, s)$가 모든 $u \in U_0$에서 $s$에 의존하지 않을 때이다. 이때 $q_n$의 운동량의 $((u, s), (w, \sigma))$에서의 값은 $\langle \mathbf{h}(u), w \rangle + \beta(u)\sigma$이고, 이것이 $c$인 것은 정확히 $\sigma = \sigma_c(u, w)$일 때이다.
3. (줄인 라그랑지언의 꼴) $u \in U_0$에서
   $$
   \begin{aligned}
   \mathsf{G}_{\mathrm{r}}(u) &= \mathsf{K}(u) \\
   &\quad - \beta(u)^{-1}\,\mathbf{h}(u)\mathbf{h}(u)^T, \\
   W_c(u) &= W(u) + \frac{c^2}{2\beta(u)}
   \end{aligned}
   $$
   이라 하자. $\mathsf{G}_{\mathrm{r}}(u)$는 [[positive-definite-matrix|양의 정부호]] 대칭행렬이고
   $$
   \begin{aligned}
   \mathcal{L}_c(u, w) &= \tfrac{1}{2}\langle \mathsf{G}_{\mathrm{r}}(u)w, w \rangle \\
   &\quad + \frac{c}{\beta(u)}\langle \mathbf{h}(u), w \rangle \\
   &\quad - W_c(u)
   \end{aligned}
   $$
   이다. $\mathsf{G}_{\mathrm{r}}$의 성분과 $W_c$, $\mathcal{L}_c$는 두 번 연속미분가능하고, $c = 0$이거나 $\mathbf{h} = 0$이면 $\mathcal{L}_c$는 질량 행렬이 $\mathsf{G}_{\mathrm{r}}$, 퍼텐셜 에너지가 $W_c$인 $U_0$ 위의 자연 라그랑지언이다.
4. (줄이기) $q = (u, s)$가 구간 $I$ 위의 $\mathcal{L}$의 라그랑주 방정식의 해이고 $q_n$의 운동량이 $c$이면, $u$는 $I$ 위의 $\mathcal{L}_c$의 라그랑주 방정식의 해이고 $s' = \sigma_c(u, u')$이다.
5. (되찾기) $u$가 $I$ 위의 $\mathcal{L}_c$의 라그랑주 방정식의 해이고 $t_0 \in I$, $s_0 \in \mathbb{R}$이면,
   $$
   \begin{aligned}
   s(t) &= s_0 \\
   &\quad + \int_{t_0}^{t} \sigma_c(u(\tau), u'(\tau))\,d\tau
   \end{aligned}
   $$
   로 정한 $q = (u, s)$는 $I$ 위의 $\mathcal{L}$의 라그랑주 방정식의 해이고 $q_n$의 운동량은 $c$이다.
6. (에너지) (4)의 $q$에서 $\mathcal{L}$의 에너지는
   $$
   \tfrac{1}{2}\langle \mathsf{G}_{\mathrm{r}}(u)u', u' \rangle + W_c(u)
   $$
   이고 $t$에 무관하다.
:::

:::english
Lagrangians, solutions of Lagrange's equation, natural Lagrangians and their energies are those of the item on natural Lagrangians.

Cyclic coordinates. Let $\mathcal{L}$ be a Lagrangian on an open $\mathcal{D} \subseteq \mathbb{R}^{1+2n}$ and $1 \le j \le n$. If $\mathcal{L}_{q_j} = 0$ at every point of $\mathcal{D}$, then $q_j$ is called a cyclic coordinate of $\mathcal{L}$, and $\mathcal{L}_{v_j}$ is called the momentum of $q_j$.

Reduced Lagrangian. Let $n \ge 2$ and $U_0 \subseteq \mathbb{R}^{n-1}$ open. For $u \in \mathbb{R}^{n-1}$ and real $s$ write $(u, s) \in \mathbb{R}^n$ for $u$ with $s$ appended, and let $U = \{(u, s) : u \in U_0,\ s \in \mathbb{R}\}$. Let $\mathcal{L}$ be a natural Lagrangian on $U$ with mass matrix $\mathsf{G}$ and potential energy $W$ for which $q_n$ is cyclic. By (2) below, $\mathsf{G}(u, s)$ and $W(u, s)$ do not depend on $s$; write $\mathsf{G}(u)$, with entries $g_{ij}(u)$, and $W(u)$. Put $\beta(u) = g_{nn}(u)$, which is positive, $\mathbf{h}(u) = (g_{1n}(u), \dots, g_{n-1,n}(u))$, and let $\mathsf{K}(u)$ be the $(n-1) \times (n-1)$ matrix with entries $g_{ij}(u)$. For fixed real $c$ put $\sigma_c(u, w) = (c - \langle \mathbf{h}(u), w \rangle)/\beta(u)$ and $\mathcal{L}_c(u, w) = \mathcal{L}((u, 0), (w, \sigma_c(u, w))) - c\,\sigma_c(u, w)$ for $u \in U_0$, $w \in \mathbb{R}^{n-1}$. We call $\mathcal{L}_c$ the Lagrangian reduced at the momentum value $c$. The following hold.

1. (Conservation of momentum) If $q_j$ is a cyclic coordinate of a Lagrangian $\mathcal{L}$ and $q$ solves Lagrange's equation, then $\mathcal{L}_{v_j}(t, q(t), q'(t))$ is independent of $t$.
2. (Cyclic coordinates of natural Lagrangians) For a natural Lagrangian on the set $U$ above, $q_n$ is cyclic if and only if $\mathsf{G}(u, s)$ and $W(u, s)$ do not depend on $s$ for any $u \in U_0$. In that case the momentum of $q_n$ at $((u, s), (w, \sigma))$ is $\langle \mathbf{h}(u), w \rangle + \beta(u)\sigma$, and it equals $c$ if and only if $\sigma = \sigma_c(u, w)$.
3. (Form of the reduced Lagrangian) Put $\mathsf{G}_{\mathrm{r}}(u) = \mathsf{K}(u) - \beta(u)^{-1}\mathbf{h}(u)\mathbf{h}(u)^T$ and $W_c(u) = W(u) + c^2/(2\beta(u))$. Then $\mathsf{G}_{\mathrm{r}}(u)$ is a positive definite symmetric matrix and $\mathcal{L}_c(u, w) = \tfrac{1}{2}\langle \mathsf{G}_{\mathrm{r}}(u)w, w \rangle + c\,\beta(u)^{-1}\langle \mathbf{h}(u), w \rangle - W_c(u)$. The entries of $\mathsf{G}_{\mathrm{r}}$, $W_c$ and $\mathcal{L}_c$ are twice continuously differentiable, and if $c = 0$ or $\mathbf{h} = 0$, then $\mathcal{L}_c$ is the natural Lagrangian on $U_0$ with mass matrix $\mathsf{G}_{\mathrm{r}}$ and potential energy $W_c$.
4. (Reduction) If $q = (u, s)$ solves Lagrange's equation of $\mathcal{L}$ on an interval $I$ and the momentum of $q_n$ is $c$, then $u$ solves Lagrange's equation of $\mathcal{L}_c$ on $I$ and $s' = \sigma_c(u, u')$.
5. (Reconstruction) If $u$ solves Lagrange's equation of $\mathcal{L}_c$ on $I$, $t_0 \in I$ and $s_0 \in \mathbb{R}$, put $s(t) = s_0 + \int_{t_0}^{t} \sigma_c(u(\tau), u'(\tau))\,d\tau$. Then $q = (u, s)$ solves Lagrange's equation of $\mathcal{L}$ on $I$, and the momentum of $q_n$ is $c$.
6. (Energy) For $q$ as in (4) the energy of $\mathcal{L}$ equals $\tfrac{1}{2}\langle \mathsf{G}_{\mathrm{r}}(u)u', u' \rangle + W_c(u)$ and is independent of $t$.
:::

## 직관

평면에서 중심에 끌리는 질점의 라그랑지언을 극좌표로 적으면 각 $\varphi$는 나타나지 않고 각속도 $\varphi'$만 나타납니다. 각이 얼마인지가 문제에 아무 영향을 주지 않는다는 뜻이고, 그 대가로 $\varphi$의 운동량, 곧 각운동량이 보존됩니다. 각운동량의 값을 알면 $\varphi'$은 $r$로 정해지므로 $r$만의 방정식을 세울 수 있습니다. 변수 둘인 문제가 변수 하나인 문제로 줄어듭니다.

$\varphi'$을 $r$의 식으로 바꾸어 라그랑지언에 그대로 넣으면 될 것 같지만 틀립니다. 라그랑주 방정식에서 $\mathcal{L}_q$는 속도를 고정하고 $q$로 미분한 것인데, 속도를 $q$의 식으로 바꾸어 넣고 나면 그 식까지 미분하게 되기 때문입니다. $\mathcal{L} - c\,v_n$에서는 이 여분의 항이 지워집니다. $v_n$으로 편미분한 값이 $\mathcal{L}_{v_n} - c$이고, 바로 그 자리에서 $0$이기 때문입니다. $v_n$이 조금 달라져도 값이 일차로는 변하지 않는 함수에 넣어야 한다는 것이 요점입니다.

줄이고 나면 $c^2/(2\beta(u))$이 퍼텐셜 에너지에 더해집니다. 이 항은 소거한 방향의 운동에너지였던 것인데, 줄인 문제에서는 자리만의 함수이므로 퍼텐셜 에너지처럼 행세합니다. 극좌표에서는 $c^2/(2m_0r^2)$이고, 각운동량이 $0$이 아니면 중심에 다가갈수록 커집니다.

$\mathbf{h} \ne 0$이면 속도의 일차 항이 하나 생깁니다. 그러면 줄인 라그랑지언은 자연 라그랑지언이 아니고, 에너지를 바꾸지 않으면서 길을 휘게 하는 힘이 나타날 수 있습니다.

## 증명

:::idea
$\mathcal{L} - c\,v_n$을 $v_n$으로 편미분하면 $\mathcal{L}_{v_n} - c$이고 $v_n = \sigma_c$에서 $0$이다. 그래서 $\mathcal{L}_c$의 $u$와 $w$에 대한 편도함수는 $\sigma_c$가 $u$와 $w$에 의존하는 것을 무시하고 $\mathcal{L}$을 편미분한 것과 같다. 남은 $n - 1$개의 방정식이 그대로 옮겨진다.
:::

:::hint
(3)에서 $\beta\sigma + \langle \mathbf{h}, w \rangle = c$를 써서 $\tfrac{1}{2}\beta\sigma^2 + \sigma\langle \mathbf{h}, w \rangle - c\sigma = -\tfrac{1}{2}\beta\sigma^2$임을 보이라.
:::

:::hint
$\mathsf{G}_{\mathrm{r}}(u)$가 양의 정부호인 것은, $w$에 대하여 $\mathsf{G}(u)$의 이차형식을 $(w, \sigma_0(u, w))$에서 계산하면 나온다.
:::

:::proof
아래에서 "자연 (n)"은 [[natural-lagrangian|자연 라그랑지언과 라그랑주 방정식]]의 번호이다.

**(1)** 해의 정의에 의해 $(\mathcal{L}_{v_j}(t, q, q'))' = \mathcal{L}_{q_j}(t, q, q') = 0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 상수이다.

**(2)** $\mathsf{G}$와 $W$가 $s$에 의존하지 않으면 $\mathcal{L}_{q_n} = 0$이다. 거꾸로 $\mathcal{L}_{q_n} = 0$이라 하자. 자연 (2)에 의해 모든 $q \in U$, $v \in \mathbb{R}^n$에서 $\tfrac{1}{2}\sum_{j}\sum_{k} \partial_n g_{jk}(q)v_jv_k = \partial_n W(q)$이다. $v = 0$을 넣으면 $\partial_n W(q) = 0$이고, 따라서 성분이 $\partial_n g_{jk}(q)$인 대칭행렬의 이차형식이 $0$이므로 [[self-adjoint-map|자기수반사상과 대칭행렬]]의 (8)에 의해 모든 $\partial_n g_{jk}(q) = 0$이다. $u \in U_0$을 고정하면 $s$에서의 값이 $g_{jk}(u, s)$나 $W(u, s)$인 함수는 $\mathbb{R}$ 전체에서 도함수가 $0$이므로 상수이다. 운동량의 식은 자연 (2)의 $\mathcal{L}_v = \mathsf{G}(q)v$의 마지막 성분이다. $\beta(u) = \langle \mathsf{G}(u)e_n, e_n \rangle > 0$이므로 마지막 말이 나온다.

**(3)** $u$를 고정하고 쓰지 않는다. $\sigma = \sigma_c(u, w)$라 하면 $\beta\sigma + \langle \mathbf{h}, w \rangle = c$이므로
$$
\begin{aligned}
\mathcal{L}_c &= \tfrac{1}{2}\langle \mathsf{K}w, w \rangle + \sigma\langle \mathbf{h}, w \rangle \\
&\quad + \tfrac{1}{2}\beta\sigma^2 - W - c\sigma \\
&= \tfrac{1}{2}\langle \mathsf{K}w, w \rangle - \tfrac{1}{2}\beta\sigma^2 - W
\end{aligned}
$$
이다. $\tfrac{1}{2}\beta\sigma^2 = (c - \langle \mathbf{h}, w \rangle)^2/(2\beta)$을 펼치고 $\langle \mathbf{h}\mathbf{h}^Tw, w \rangle = \langle \mathbf{h}, w \rangle^2$을 쓰면 적힌 식이 나온다. $\mathsf{G}_{\mathrm{r}}$는 대칭이다. $w \ne 0$이고 $\sigma_0 = -\langle \mathbf{h}, w \rangle/\beta$이면 $(w, \sigma_0) \ne 0$이므로
$$
\begin{aligned}
0 &< \langle \mathsf{G}(w, \sigma_0), (w, \sigma_0) \rangle \\
&= \langle \mathsf{K}w, w \rangle + 2\sigma_0\langle \mathbf{h}, w \rangle \\
&\quad + \beta\sigma_0^2 \\
&= \langle \mathsf{K}w, w \rangle - \beta^{-1}\langle \mathbf{h}, w \rangle^2 \\
&= \langle \mathsf{G}_{\mathrm{r}}w, w \rangle
\end{aligned}
$$
이다. $g_{ij}$와 $W$는 두 번 연속미분가능하고 $\beta > 0$이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (2), (3)에 의해 $\mathsf{G}_{\mathrm{r}}$의 성분, $W_c$, $\beta^{-1}\mathbf{h}$, $\mathcal{L}_c$는 두 번 연속미분가능하다. 특히 $\mathcal{L}_c$는 라그랑지언이다. $c = 0$이거나 $\mathbf{h} = 0$이면 일차 항이 없다.

**(4), (5)의 준비.** $\mathcal{L}(q, v) - cv_n$을 $v_n$으로 편미분한 것은 $\mathcal{L}_{v_n} - c$이고, $v = (w, \sigma_c(u, w))$에서 $0$이다. 따라서 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)를 $u$나 $w$의 한 성분만 움직이는 직선에 쓰면, $1 \le j \le n - 1$에서
$$
\begin{aligned}
(\mathcal{L}_c)_{w_j}(u, w) &= \mathcal{L}_{v_j}(q, v), \\
(\mathcal{L}_c)_{u_j}(u, w) &= \mathcal{L}_{q_j}(q, v)
\end{aligned}
$$
이다. 오른쪽은 $q = (u, s)$($s$는 무엇이든 좋다), $v = (w, \sigma_c(u, w))$에서의 값이다.

**(4)** (2)에 의해 $s' = \sigma_c(u, u')$이므로 $q' = (u', \sigma_c(u, u'))$이다. 위의 두 식에 의해 $1 \le j \le n - 1$에서 $((\mathcal{L}_c)_{w_j}(u, u'))' = (\mathcal{L}_{v_j}(q, q'))' = \mathcal{L}_{q_j}(q, q') = (\mathcal{L}_c)_{u_j}(u, u')$이다.

**(5)** $u$는 두 번 연속미분가능하고 $\sigma_c$는 연속미분가능하므로 $\sigma_c(u, u')$은 연속미분가능하다. [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (4)의 (ii)에 의해 $s$는 두 번 연속미분가능하고 $s' = \sigma_c(u, u')$, $s(t_0) = s_0$이다. (2)에 의해 $q = (u, s)$를 따라 $q_n$의 운동량은 $c$이므로 $(\mathcal{L}_{v_n}(q, q'))' = 0 = \mathcal{L}_{q_n}(q, q')$이다. $1 \le j \le n - 1$의 방정식은 준비한 두 식에 의해 $\mathcal{L}_c$의 방정식과 같다.

**(6)** $\sigma = \sigma_c(u, u')$이라 하면 $\mathcal{L}$의 에너지에서 $\sigma$가 든 항은
$$
\begin{aligned}
&\sigma\langle \mathbf{h}, u' \rangle + \tfrac{1}{2}\beta\sigma^2 \\
&= \frac{(\beta\sigma + \langle \mathbf{h}, u' \rangle)^2 - \langle \mathbf{h}, u' \rangle^2}{2\beta} \\
&= \frac{c^2}{2\beta} - \frac{\langle \mathbf{h}, u' \rangle^2}{2\beta}
\end{aligned}
$$
이고 여기에 $\tfrac{1}{2}\langle \mathsf{K}u', u' \rangle + W$를 더하면 적힌 식이다. 자연 (6)에 의해 $t$에 무관하다.
:::

## 예시와 반례

:::example[평면의 중심력]
극좌표 $(r, \varphi)$에서 $r > 0$이고 $\mathcal{L} = \tfrac{1}{2}m_0(v_1^2 + r^2v_2^2) - W(r)$이라 합시다. $\varphi$는 순환 좌표이고 운동량은 $c = m_0r^2\varphi'$입니다. $\beta(r) = m_0r^2$, $\mathbf{h} = 0$이므로
$$
\begin{aligned}
\mathcal{L}_c(r, w) &= \tfrac{1}{2}m_0w^2 \\
&\quad - \Bigl(W(r) + \frac{c^2}{2m_0r^2}\Bigr)
\end{aligned}
$$
이고, $r$의 방정식은 $m_0r'' = -W'(r) + c^2/(m_0r^3)$입니다. $r$를 구하면 $\varphi$는 $c/(m_0r^2)$을 적분해서 얻습니다.
:::

:::counterexample[운동량의 값을 라그랑지언에 그대로 넣으면]
위에서 $m_0 = 1$, $W = 0$이라 합시다. $\varphi' = c/r^2$을 $\mathcal{L}$에 그대로 넣은 $\tfrac{1}{2}w^2 + c^2/(2r^2)$의 라그랑주 방정식은 $r'' = -c^2/r^3$입니다. 그런데 직선 운동 $y(t) = (1, t)$는 $r = \sqrt{1 + t^2}$이고 $c = r^2\varphi' = 1$이며
$$
r'' = (1 + t^2)^{-3/2} = \frac{1}{r^3}
$$
입니다. 부호가 반대입니다. $c\,\varphi'$을 빼지 않으면 힘 없는 질점이 중심으로 끌린다는 틀린 결론을 얻습니다.
:::

:::example[구면 진자의 두 각]
구면 진자의 라그랑지언은 연직 아래에서 잰 각 $\theta \in (0, \pi)$와 축 둘레의 각 $\phi$로 $\tfrac{1}{2}m_0a^2(v_1^2 + \sin^2\theta\,v_2^2) + m_0\gamma a\cos\theta$입니다. $\phi$는 순환 좌표이고, 운동량의 값이 $c$이면
$$
\begin{aligned}
W_c(\theta) &= -m_0\gamma a\cos\theta \\
&\quad + \frac{c^2}{2m_0a^2\sin^2\theta}
\end{aligned}
$$
입니다. $c \ne 0$이면 $\theta$가 $0$이나 $\pi$에 다가갈 때 $W_c$가 한없이 커지므로 (6)에 의해 $\theta$는 양 끝에서 떨어져 있습니다. 각속도 $\phi'$을 바깥에서 $0$이 아닌 일정한 값으로 붙들어 두는 문제와는 다릅니다. 이때는 $c$가 아니라 $\phi'$이 상수이고, 운동을 정하는 함수에 $1/\sin^2\theta$이 아니라 $-\sin^2\theta$의 양수배가 더해집니다.
:::

:::example[일차 항이 길을 휘게 하는 경우]
$n = 3$이고 $\mathbf{h}(u) = \tfrac{1}{2}(-u_2, u_1)$로 두어
$$
\begin{aligned}
\mathcal{L}(q, v) &= \tfrac{1}{2}(v_1^2 + v_2^2) \\
&\quad + \tfrac{1}{2}\bigl(v_3 + \tfrac{1}{2}(q_1v_2 - q_2v_1)\bigr)^2
\end{aligned}
$$
이라 합시다. $q_3$은 순환 좌표이고 $\beta = 1$, $\mathsf{G}_{\mathrm{r}} = I_2$입니다. $\mathcal{L}_c$는 상수를 빼면 $\tfrac{1}{2}\lVert w \rVert^2 + \tfrac{c}{2}(u_1w_2 - u_2w_1)$이고, 라그랑주 방정식은
$$
u_1'' = c\,u_2', \qquad u_2'' = -c\,u_1'
$$
입니다. $\lVert u' \rVert$는 일정하고, $c \ne 0$이고 $u' \ne 0$이면 $u$는 원을 돕니다. 퍼텐셜 에너지가 없는데도 줄인 운동은 직선이 아닙니다.
:::

## 확인 질문

:::check[남은 좌표가 하나뿐이면($n = 2$) 일차 항은 줄인 방정식에 영향을 주는가?]
주지 않습니다. $n = 2$이면 일차 항은 $k(u) = c\,\mathbf{h}(u)/\beta(u)$로 $k(u)w$ 꼴이고, 라그랑주 방정식에 주는 몫은 $(k(u))' - k'(u)u' = 0$입니다. 따라서 이때 $u$의 방정식은 질량 행렬이 $\mathsf{G}_{\mathrm{r}}$, 퍼텐셜 에너지가 $W_c$인 자연 라그랑지언의 것과 같습니다.
:::

:::check[$c$를 바꾸면 줄인 라그랑지언도 바뀌는데, 하나의 $\mathcal{L}_c$로 모든 해를 다룰 수 있는가?]
없습니다. $\mathcal{L}_c$의 해는 운동량의 값이 $c$인 처음 문제의 해와만 대응합니다. 처음 상태가 주어지면 먼저 운동량의 값을 계산해서 $c$를 정하고, 그 $c$로 줄여야 합니다.
:::
