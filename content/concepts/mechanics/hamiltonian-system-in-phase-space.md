---
title: 자리–운동량 공간의 해밀턴계
title_en: Hamiltonian System in Phase Space
aliases: [해밀턴 방정식, 해밀턴 벡터장, 해밀턴계, 상공간, 자리–운동량 공간, Hamilton's equations, Hamiltonian vector field, phase space]
kind: definition
field: mechanics
msc: ["70H05", "37J06"]
level: undergrad
summary: 자리와 운동량을 함께 변수로 삼는 1계 연립 방정식인 해밀턴 방정식을 정의한다. 해밀토니안은 해를 따라 변하지 않고, 라그랑주 방정식과 해밀턴 방정식은 같은 운동을 나타낸다. 벡터장의 발산은 0 이고 점근 안정인 평형점은 없으며, 벡터장이 해밀턴 꼴인지를 야코비 행렬의 대칭으로 판정한다.
requires: [legendre-transform-in-several-variables, natural-lagrangian, open-set-in-metric-space, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, matrix, interval, vector-fields-and-forms, hessian-matrix, self-adjoint-map, jacobian-matrix, trace, realification-of-complex-matrices, equilibrium-and-stability, continuously-differentiable-maps-are-locally-lipschitz, derivative-along-solutions, star-shaped-open-set-in-rn, curl-free-vector-field, potential-of-a-vector-field, poincare-lemma, chain-rule-along-a-curve, cross-product, hamiltonian-system-in-the-plane, finite-sum-of-reals, newton-equation-of-motion, open-ball]
sources:
  - ref: brauner-analytical-mechanics
    loc: "3.1.1 소절, 식 (3.3)과 3.1.2 소절, 식 (3.5), p.59; Example 3.3, p.61; 3.1.3 소절, p.63; 3.2절, 식 (3.18), p.65; 문제 3.3, 3.5, pp.71–72"
    checked: original
    note: "출처는 자리와 운동량의 작용의 정류점으로 해밀턴 방정식을 이끌어낸다. 이 항목은 방정식을 정의로 두고 라그랑주 방정식과 같은 해를 갖는다는 것을 (2)에서 증명한다. 자유도가 1 일 때 두 함수가 해밀턴 방정식의 오른쪽이 될 필요조건을 문제 3.3이 묻고, (5)는 자유도가 여럿일 때 충분조건까지 다룬다. 전자기장 속의 하전 입자의 해밀토니안은 문제 3.5의 것이고, (6)은 시각에 의존하지 않는 경우이다. (1)의 (ii)는 식 (3.18)과 같다. 예시 '조화진동자'는 Example 3.3과 같은 대상이다."
  - ref: dunajski-integrable-systems
    loc: "1.1절, 식 (1.1.2), pp.5–6"
    checked: original
    note: "출처는 시각에도 의존하는 해밀토니안으로 방정식을 적는다. 이 항목의 '시각에 의존하는 경우'와 같다."
  - ref: cannas-symplectic-geometry
    loc: "5.1절, Definition 5.1, p.59, Definition 5.2와 그 뒤의 문단, p.60; 5.4절, Theorem 5.10, p.69"
    checked: original
    note: "출처의 해밀턴 벡터장은 다양체 위의 심플렉틱 형식으로 정의한 것이다. (2)는 출처의 Theorem 5.10에 해당한다. 출처는 심플렉틱 형식을 보존하는 벡터장이 축약 가능한 열린집합에서는 해밀턴 벡터장이라 하고, 전체에서는 그렇지 않은 예로 토러스의 벡터장을 든다. (5)는 별 모양인 집합에서의 같은 판정이고, 반례 '별 모양이 아닌 집합'은 토러스의 예와 같은 발상이다."
  - ref: teschl-ode-dynamical-systems
    loc: "8.3절 Hamiltonian mechanics, 식 (8.43)–(8.47), pp.239–240; Theorem 8.10 앞의 문단, p.241"
    checked: original
    note: "출처는 해밀턴 방정식을 행렬 J 로 묶어 (8.46)으로 적고, 해를 따라 해밀토니안이 일정함을 (8.47)에서 계산하며, 해밀턴 벡터장의 발산이 0 이라고 적는다. (1)과 (3)의 내용이다. 출처는 운동량을 앞에, 자리를 뒤에 놓는다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$은 자연수이다. $\mathbb{R}^{2n}$의 원소를 처음 $n$개의 값 $q \in \mathbb{R}^n$과 나머지 $n$개의 값 $p \in \mathbb{R}^n$으로 나누어 $(q, p)$로 쓰고 $q$를 **자리**, $p$를 **운동량**이라 한다. $\mathbb{R}^{2n}$의 [[open-set-in-metric-space|열린집합]] $\mathcal{D}$를 **자리–운동량 공간**(phase space)이라 부른다. 공집합이어도 된다. [[newton-equation-of-motion|뉴턴 방정식]]의 상태공간이 자리와 속도의 집합인 것과 달리 둘째 자리는 운동량이고, 아래 (2)에서 보듯 두 공간은 르장드르 사상으로 이어진다. [[matrix|행렬]]
$$
\mathbb{J}_n = \begin{pmatrix} O & I_n \\ -I_n & O \end{pmatrix}
$$
을 $n$이 분명하면 $\mathbb{J}$로 쓴다. [[realification-of-complex-matrices|복소 행렬을 실행렬로 옮기기]]의 $\mathsf{J}_n$으로 쓰면 $\mathbb{J}_n = -\mathsf{J}_n$이다.

**해밀턴 벡터장.** $F : \mathcal{D} \to \mathbb{R}$가 [[k-times-continuously-differentiable|연속미분가능]]할 때, $q$와 $p$에 대한 편도함수를 성분으로 하는 사상을 $F_q$, $F_p : \mathcal{D} \to \mathbb{R}^n$으로 쓴다. [[vector-fields-and-forms|그래디언트]]는 $\operatorname{grad} F = (F_q, F_p)$이다.
$$
X_F = \mathbb{J}\operatorname{grad} F = (F_p, -F_q)
$$
를 $F$의 **해밀턴 벡터장**(Hamiltonian vector field)이라 한다.

**해밀턴계.** $H : \mathcal{D} \to \mathbb{R}$가 두 번 연속미분가능하다고 하자. $x = (q, p)$에 대한 방정식 $x' = X_H(x)$, 곧
$$
q' = H_p(q, p), \quad p' = -H_q(q, p)
$$
를 $H$의 **해밀턴 방정식**(Hamilton's equations) 또는 **해밀턴계**라 하고 $H$를 그 **해밀토니안**이라 한다. $n = 1$이면 [[hamiltonian-system-in-the-plane|평면의 해밀턴계]]이다. $X_H$는 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)과 (5)에 의해 연속미분가능하므로 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족하고, 최대 해 $\varphi_x : I_x \to \mathbb{R}^{2n}$과 평형점은 그 항목의 것이다.

**시각에 의존하는 경우.** $\mathcal{D}$가 $\mathbb{R}^{1+2n}$의 열린집합이고 $H : \mathcal{D} \to \mathbb{R}$, $(t, q, p)$에서의 값이 $H(t, q, p)$인 함수가 두 번 연속미분가능하다고 하자. [[interval|구간]] $I$에서 미분가능한 곡선 $(q, p) : I \to \mathbb{R}^{2n}$이 모든 $t \in I$에서 $(t, q(t), p(t)) \in \mathcal{D}$이고
$$
\begin{aligned}
q'(t) &= H_p(t, q(t), p(t)), \\
p'(t) &= -H_q(t, q(t), p(t))
\end{aligned}
$$
를 만족하면 $H$의 해밀턴 방정식의 해라 한다. $H$의 값이 $t$에 의존하지 않으면 앞의 정의와 같다.

다음이 성립한다. (1)의 (i), (3), (4)에서 $H$는 $\mathbb{R}^{2n}$의 열린집합 $\mathcal{D}$ 위의 두 번 연속미분가능한 함수이다.

1. (해를 따른 해밀토니안)
   - (i) $H$는 $\mathcal{D}$에서 $x' = X_H(x)$의 [[derivative-along-solutions|제일적분]]이다. $x$가 평형점인 것은 정확히 $\operatorname{grad} H(x) = 0$일 때이다.
   - (ii) 시각에 의존하는 경우의 해 $(q, p)$에 대하여 $t$에서의 값이 $H(t, q(t), p(t))$인 함수는 미분가능하고 그 도함수의 $t$에서의 값은 $H_t(t, q(t), p(t))$이다.
2. (라그랑주 방정식과 같은 운동) $\mathcal{L}$이 $\mathbb{R}^{1+2n}$의 열린집합 위의 두 번 연속미분가능한 함수이고 [[legendre-transform-in-several-variables|여러 변수의 르장드르 변환]]의 (6)의 가정을 만족하며, $H : \mathcal{D}^* \to \mathbb{R}$가 그 해밀토니안이라 하자. $I$는 구간이다.
   - (i) $q : I \to \mathbb{R}^n$이 $\mathcal{L}$의 [[natural-lagrangian|라그랑주 방정식의 해]]이고 $p(t) = \mathcal{L}_v(t, q(t), q'(t))$이면, $(q, p)$는 $H$의 해밀턴 방정식의 해이다.
   - (ii) 거꾸로 $(q, p)$가 $I$ 위의 $H$의 해밀턴 방정식의 해이면, $q$는 두 번 연속미분가능한 $\mathcal{L}$의 라그랑주 방정식의 해이고 모든 $t \in I$에서 $p(t) = \mathcal{L}_v(t, q(t), q'(t))$이다.
   - (iii) 특히 $\mathcal{L}$이 질량 행렬이 $\mathsf{G}$인 자연 라그랑지언이면, 라그랑주 방정식의 해 $q$에 $(q, \mathsf{G}(q)q')$을 짝지으면 해밀턴 방정식의 모든 해를 한 번씩 얻는다.
3. (벡터장의 미분) 모든 $x \in \mathcal{D}$에서 $X_H$의 [[jacobian-matrix|야코비 행렬]]은
   $$
   [DX_H(x)] = \mathbb{J}\operatorname{Hess} H(x)
   $$
   이고 $\operatorname{div} X_H = 0$이다. $\operatorname{Hess} H$는 $\mathbb{R}^{2n}$의 변수에 대한 [[hessian-matrix|헤세 행렬]]이다.
4. (점근 안정이 없다) $x' = X_H(x)$에는 점근 안정인 평형점이 없다.
5. (해밀턴 벡터장의 판정) $X : \mathcal{D} \to \mathbb{R}^{2n}$이 연속미분가능하다고 하자. $X = X_H$인 두 번 연속미분가능한 $H : \mathcal{D} \to \mathbb{R}$가 있으면 모든 $x \in \mathcal{D}$에서 $\mathbb{J}[DX(x)]$는 [[self-adjoint-map|대칭행렬]]이다. $\mathcal{D}$가 [[star-shaped-open-set-in-rn|별 모양]]이면 거꾸로도 성립하고, 이때 그런 $H$는 상수를 더하는 것을 빼면 하나뿐이다. 공집합이 아닌 볼록한 열린집합은 별 모양이다.
6. (자기장 속의 질점) $m$이 양수이고 $U$가 $\mathbb{R}^3$의 열린집합이며 $\mathbf{c} : U \to \mathbb{R}^3$과 $W : U \to \mathbb{R}$가 두 번 연속미분가능하다고 하자. $q \in U$, $p \in \mathbb{R}^3$인 $(q, p)$ 전체의 집합에서
   $$
   H(q, p) = \frac{\lVert p - \mathbf{c}(q) \rVert^2}{2m} + W(q)
   $$
   라 하자. $I$가 구간이고 $q, p : I \to \mathbb{R}^3$일 때, $(q, p)$가 $H$의 해밀턴 방정식의 해인 것은 정확히 $q$가 두 번 연속미분가능하고 값이 모두 $U$에 있으며
   $$
   \begin{aligned}
   mq'' &= q' \times \operatorname{curl} \mathbf{c}(q) \\
   &\quad - \operatorname{grad} W(q), \\
   p &= mq' + \mathbf{c}(q)
   \end{aligned}
   $$
   일 때이다. $\times$는 [[cross-product|외적]]이다.
:::

:::english
Write elements of $\mathbb{R}^{2n}$ as $(q, p)$, with **position** $q$ and **momentum** $p$; an open set $\mathcal{D} \subseteq \mathbb{R}^{2n}$ (possibly empty) is called a **phase space**. Let $\mathbb{J} = \mathbb{J}_n$ be the matrix displayed above, so $\mathbb{J}_n = -\mathsf{J}_n$. For a continuously differentiable $F$ on $\mathcal{D}$, the **Hamiltonian vector field** of $F$ is $X_F = \mathbb{J}\operatorname{grad} F = (F_p, -F_q)$. For a twice continuously differentiable $H$, the system $x' = X_H(x)$, that is, $q' = H_p$, $p' = -H_q$, is **Hamilton's equations** with **Hamiltonian** $H$; for $n = 1$ it is the Hamiltonian system in the plane. If $H$ depends also on $t$ and is twice continuously differentiable on an open subset of $\mathbb{R}^{1+2n}$, solutions of $q' = H_p(t, q, p)$, $p' = -H_q(t, q, p)$ are defined in the same way. (1) (i) $H$ is a first integral of $x' = X_H(x)$, and $x$ is an equilibrium exactly when $\operatorname{grad} H(x) = 0$. (ii) In the time-dependent case the derivative of $H(t, q(t), p(t))$ along a solution is $H_t(t, q(t), p(t))$. (2) Let $\mathcal{L}(t, q, v)$ satisfy the assumptions of part (6) of the Legendre transform, with Hamiltonian $H$. (i) If $q$ solves Lagrange's equation and $p = \mathcal{L}_v(t, q, q')$, then $(q, p)$ solves Hamilton's equations. (ii) Conversely, if $(q, p)$ solves Hamilton's equations, then $q$ is twice continuously differentiable, solves Lagrange's equation, and $p = \mathcal{L}_v(t, q, q')$. (iii) For a natural Lagrangian, $q$ corresponds to $(q, \mathsf{G}(q)q')$, one to one. (3) $[DX_H(x)] = \mathbb{J}\operatorname{Hess} H(x)$ and $\operatorname{div} X_H = 0$. (4) There is no asymptotically stable equilibrium. (5) If a continuously differentiable $X$ equals $X_H$ for some twice continuously differentiable $H$, then $\mathbb{J}[DX(x)]$ is symmetric for every $x$; on a star-shaped open set the converse holds, and $H$ is unique up to an additive constant. (6) For $H = \lVert p - \mathbf{c}(q)\rVert^2/(2m) + W(q)$ on $U \times \mathbb{R}^3$, the pair $(q, p)$ solves Hamilton's equations exactly when $q$ is twice continuously differentiable with values in $U$, $mq'' = q' \times \operatorname{curl}\mathbf{c}(q) - \operatorname{grad} W(q)$ and $p = mq' + \mathbf{c}(q)$.
:::

## 직관

라그랑주 방정식은 $q$에 대한 2계 방정식입니다. 속도를 새 변수로 삼아 1계 방정식으로 고칠 수도 있지만, 그러면 오른쪽에 질량 행렬의 역과 편도함수들이 섞인 긴 식이 나옵니다. 속도 대신 운동량을 변수로 삼으면 방정식은 $H$의 편도함수만으로 적힙니다. 두 식은 부호 하나만 다르고, 그 부호를 담은 것이 행렬 $\mathbb{J}$입니다.

자리와 운동량으로 이루어진 공간에서 해는 $H$가 일정한 집합 위를 움직입니다. 그래디언트는 그 집합에 수직이고, $\mathbb{J}$는 그래디언트를 그것과 수직인 벡터로 돌립니다. $n = 1$이면 등위선을 따라 시계 방향이나 반시계 방향으로 가는 그림이 됩니다. 산의 등고선을 따라 걷는 것과 같아서, 정상이나 골짜기로 다가가 멈추는 일은 없습니다. (4)가 그 말입니다. 마찰이 있으면 점근 안정인 평형점이 생길 수 있고, 그런 방정식은 어떤 $H$로도 이 꼴이 되지 않습니다.

(5)는 주어진 벡터장이 이 꼴인지를 미분만으로 판정합니다. $n = 1$이면 조건은 발산이 $0$이라는 것과 같습니다. $n \ge 2$이면 발산이 $0$이라는 것보다 강한 조건입니다.

[[hamiltonian-and-canonical-equations|변분법 입문의 정준방정식]]과는 다음처럼 대응합니다. 거기에서는 미지함수가 하나이고 자리를 $y$, 운동량을 $z$로 쓰며 $y' = H_z$, $z' = -H_y$입니다. 여기의 $q$, $p$가 거기의 $y$, $z$이고, 거기의 $p$는 기울기, 곧 여기의 속도입니다. 거기에서는 두 끝이 정해진 닫힌구간의 극값곡선을 보았고, 여기에서는 처음 값에서 출발한 해를 봅니다.

## 증명

:::idea
(1)–(4)는 정의를 그대로 미분한 것이다. (2)에서는 르장드르 변환의 편도함수 $H_p = \theta$, $H_q = -\mathcal{L}_q$를 넣는다. (5)는 $-\mathbb{J}X$가 그래디언트인지를 묻는 것이므로 푸앵카레 보조정리를 쓴다. (6)은 $p = mq' + \mathbf{c}(q)$를 미분해 둘째 방정식과 견준다.
:::

:::hint
$\mathbb{J}\mathbb{J} = -I_{2n}$이므로 $X = \mathbb{J}\operatorname{grad} H$를 $\operatorname{grad} H$에 대해 풀 수 있다.
:::

:::proof
**(1)** (i) $f = X_H$로 두면 [[derivative-along-solutions|해를 따른 도함수]]는
$$
\begin{aligned}
&\langle \operatorname{grad} H, X_H \rangle \\
&\quad = \langle H_q, H_p \rangle - \langle H_p, H_q \rangle = 0
\end{aligned}
$$
이다. $X_H(x) = 0$인 것은 $H_p(x) = 0$이고 $H_q(x) = 0$인 것과 같다. (ii) [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)를 곡선 $(t, q(t), p(t))$에 쓰면 도함수는 $H_t + \langle H_q, q' \rangle + \langle H_p, p' \rangle$이고, 방정식을 넣으면 뒤의 두 항이 지워진다.

**(2)** 르장드르 변환의 (6)과 (2)에 의해 $H_p = \theta$이고 $H_q = -\mathcal{L}_q(t, q, \theta)$이다. (i) $p(t) = \mathcal{L}_v(t, q, q')$이면 $\theta(t, q, p) = q'$이므로 $q' = H_p(t, q, p)$이다. 라그랑주 방정식에 의해 $p$는 미분가능하고 $p' = \mathcal{L}_q(t, q, q') = -H_q(t, q, p)$이다. (ii) $q' = H_p(t, q, p) = \theta(t, q, p)$이므로 $(t, q, q')$은 $\mathcal{L}$의 정의역에 들고 $\theta$의 정의에 의해 $\mathcal{L}_v(t, q, q') = p$이다. $q$, $p$는 미분가능하므로 연속이고, 해밀턴 방정식의 오른쪽도 연속이므로 $q$와 $p$는 연속미분가능하다. $H_p$가 연속미분가능하므로 $q' = H_p(t, q, p)$도 연속미분가능하고, 따라서 $q$는 두 번 연속미분가능하다. 끝으로 $p' = -H_q(t, q, p) = \mathcal{L}_q(t, q, q')$이고 $p = \mathcal{L}_v(t, q, q')$이므로 라그랑주 방정식이 성립한다. (iii) 자연 라그랑지언은 르장드르 변환의 (5)에 의해 가정을 만족하고 $\mathcal{L}_v = \mathsf{G}(q)v$이다. 해 $q$는 짝의 첫 성분이므로 서로 다른 해에는 서로 다른 짝이 대응하고, (ii)에 의해 모든 해가 이렇게 나온다.

**(3)** $\operatorname{grad} H$의 야코비 행렬의 $(i, j)$ 성분은 $\partial_j\partial_i H$이고 헤세 행렬은 대칭이므로(헤세 행렬의 (2)) 이것은 $\operatorname{Hess} H$이다. $\mathbb{J}$는 상수 행렬이므로 첫 식이 성립한다. 발산은 야코비 행렬의 [[trace|대각합]]이다. $\operatorname{Hess} H = \begin{pmatrix} A & B \\ B^T & C \end{pmatrix}$로 쓰면 $\mathbb{J}\operatorname{Hess} H$의 대각 블록은 $B^T$와 $-B$이고 대각합은 $0$이다.

**(4)** $x_0$이 점근 안정인 평형점이라 하자. (1)에 의해 $H$는 제일적분이므로 해를 따른 도함수의 (5)에 의해 $H$가 [[open-ball|열린 공]] $B(x_0, \delta) \subseteq \mathcal{D}$에서 상수인 양수 $\delta$가 있다. 그러면 이 공의 모든 점에서 $\operatorname{grad} H = 0$이고, (1)에 의해 이 공의 모든 점이 평형점이다. $x_0$이 아닌 평형점에서 출발한 해는 상수이므로 $x_0$으로 수렴하지 않는다. 이런 점은 $x_0$에 얼마든지 가까이 있으므로 $x_0$이 점근 안정이라는 것에 어긋난다.

**(5)** $\mathbb{J}\mathbb{J} = -I_{2n}$이므로 $X = \mathbb{J}\operatorname{grad} H$인 것은 $\operatorname{grad} H = -\mathbb{J}X$인 것과 같다. $Y = -\mathbb{J}X$라 하면 $Y$는 연속미분가능하고 $[DY(x)] = -\mathbb{J}[DX(x)]$이다. 이 행렬이 모든 $x$에서 대칭인 것은 $Y$가 [[curl-free-vector-field|회전이 없는 벡터장]]이라는 것이다. $\operatorname{grad} H = Y$인 $H$가 있으면 $H$는 $Y$의 [[potential-of-a-vector-field|퍼텐셜]]이고, 회전이 없는 벡터장의 (3)에 의해 $Y$는 회전이 없다. $\mathcal{D}$가 별 모양이고 $Y$가 회전이 없으면 [[poincare-lemma|푸앵카레 보조정리]]의 (1)에 의해 두 번 연속미분가능한 퍼텐셜 $H$가 있고, 그 정리의 (3)에 의해 두 퍼텐셜의 차는 상수이다. 마지막 문장은 [[star-shaped-open-set-in-rn|별 모양 열린집합]]의 (1)이다.

**(6)** 자리의 집합이 $U$인 이 집합은 열린집합이고 $H$는 두 번 연속미분가능하다. $c_j$를 $\mathbf{c}$의 $j$번째 성분이라 하면
$$
\begin{aligned}
H_p &= \frac{p - \mathbf{c}(q)}{m}, \\
-H_{q_i} &= \sum_{j=1}^{3} \frac{p_j - c_j(q)}{m}\,\partial_i c_j(q) \\
&\quad - \partial_i W(q)
\end{aligned}
$$
이다. 첫 방정식 $q' = H_p$는 $p = mq' + \mathbf{c}(q)$와 같은 말이다. 이것이 성립한다고 하자. $(q, p)$가 해이면 $H_p$가 연속미분가능하므로 (2)의 (ii)에서처럼 $q$는 두 번 연속미분가능하다. 거꾸로 $q$가 두 번 연속미분가능하면 $p = mq' + \mathbf{c}(q)$는 미분가능하다. 따라서 어느 쪽에서나 $p' = mq'' + (\mathbf{c}(q))'$이고, 둘째 방정식의 $i$번째 성분은
$$
\begin{aligned}
mq_i'' &= \sum_{j=1}^{3} q_j'\,\bigl(\partial_i c_j(q) - \partial_j c_i(q)\bigr) \\
&\quad - \partial_i W(q)
\end{aligned}
$$
와 같다. 컬의 정의에 의해 오른쪽의 합은 $q' \times \operatorname{curl} \mathbf{c}(q)$의 $i$번째 성분이다. 예컨대 $i = 1$이면 합은 $q_2'(\partial_1c_2 - \partial_2c_1) - q_3'(\partial_3c_1 - \partial_1c_3)$이다. $\square$
:::

## 예시와 반례

:::example[조화진동자]
$m, \kappa$가 양수이고 $H(q, p) = \tfrac{1}{2m}p^2 + \tfrac{1}{2}\kappa q^2$이라 합시다. 방정식은 $q' = p/m$, $p' = -\kappa q$이고, $mq'' = -\kappa q$와 같은 운동입니다. $H$가 양의 값으로 일정한 집합은 타원이고 해는 그 위를 시계 방향으로 돕니다. $q$를 가로축, $p$를 세로축으로 그렸을 때의 방향입니다.
:::

:::counterexample[마찰이 있는 방정식]
$c$가 양수이고 $q' = p$, $p' = -q - cp$라 합시다.
$$
\begin{aligned}
\mathbb{J}[DX] &= \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ -1 & -c \end{pmatrix} \\
&= \begin{pmatrix} -1 & -c \\ 0 & -1 \end{pmatrix}
\end{aligned}
$$
은 대칭이 아니므로 (5)에 의해 이 벡터장은 어떤 $H$의 $X_H$도 아닙니다. 발산은 $-c$입니다.
:::

:::counterexample[발산이 0 이어도 자유도가 둘이면 모자란다]
$n = 2$이고 $X(q, p) = (q_1, -q_2, 0, 0)$이라 합시다. 발산은 $1 - 1 = 0$입니다. $X = X_H$라면 $H_{p_1} = q_1$이고 $H_{q_1} = 0$이어야 하는데, 앞의 식을 $q_1$로 미분하면 $1$이고 뒤의 식을 $p_1$로 미분하면 $0$이므로 그런 $H$는 없습니다.
:::

:::counterexample[별 모양이 아닌 집합]
$n = 1$이고 $\mathcal{D} = \mathbb{R}^2 - \{(0, 0)\}$에서 $X(q, p) = (q, p)/(q^2 + p^2)$이라 합시다. 발산이 $0$이므로 $\mathbb{J}[DX]$는 모든 점에서 대칭입니다. 그런데 $X = X_H$라면 $\operatorname{grad} H = (-p, q)/(q^2 + p^2)$입니다. $H$를 단위원 $(\cos s, \sin s)$를 따라 미분하면 $\sin^2 s + \cos^2 s = 1$이므로, 한 바퀴 돌면 $H$의 값이 $2\pi$만큼 커져야 합니다. 같은 점에서 값이 둘일 수는 없으므로 그런 $H$는 없습니다.
:::

:::example[일정한 자기장]
(6)에서 $W = 0$이고 $\mathbf{c}(q) = \tfrac{1}{2}\beta(-q_2, q_1, 0)$이라 합시다. $\operatorname{curl} \mathbf{c} = (0, 0, \beta)$이고 방정식은 $mq'' = \beta(q_2', -q_1', 0)$입니다. 이때 $p$는 $mq'$과 다르고, $q$는 $H$에 나타나므로 일반적으로 $p$는 보존되지 않습니다. 보존되는 것은 $H = \tfrac{1}{2}m\lVert q' \rVert^2$입니다. $\mathbf{c}$에 $\operatorname{grad} g$를 더하면($g$는 세 번 연속미분가능한 함수) 컬이 그대로이므로 운동 $q$는 같고 운동량만 달라집니다.
:::

## 확인 질문

:::check[X_F 를 정하는 데에는 F 가 한 번 연속미분가능하면 충분한데, 해밀턴계에서는 왜 두 번을 가정하는가?]
$F$가 연속미분가능하기만 하면 $X_F$는 연속일 뿐이어서 처음 값에서 출발한 해가 하나뿐이라는 것이 보장되지 않습니다. $H$가 두 번 연속미분가능하면 $X_H$가 연속미분가능하고, 처음 값마다 최대 해가 정확히 하나 있습니다.
:::

:::check[시각에 의존하는 해밀토니안에서도 H 는 해를 따라 일정한가?]
일반적으로 아닙니다. (1)의 (ii)에 의해 변하는 빠르기는 $H_t$입니다. 예컨대 $H = \tfrac{1}{2}p^2 - tq$이면 $p' = t$이고, 해를 따라 $H$의 도함수는 $-q(t)$입니다.
:::
