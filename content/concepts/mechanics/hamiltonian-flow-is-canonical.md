---
title: 해밀턴 흐름은 정준변환
title_en: Hamiltonian Flows Are Canonical
aliases: [해밀턴 흐름의 정준성, 해밀턴 흐름은 심플렉틱이다, Hamiltonian flow is symplectic, Hamiltonian flows are symplectic]
kind: theorem
field: mechanics
msc: ["70H15", "37J06"]
level: undergrad
summary: 자율 방정식의 흐름이 시각마다 정준변환인 것은 벡터장의 야코비 행렬에 표준 행렬을 곱한 것이 모든 점에서 대칭일 때이다. 해밀턴 방정식의 흐름은 이 조건을 만족하므로 푸아송 괄호를 보존하고, 보존량의 해밀턴 벡터장을 자기 자신으로 옮긴다. 해밀토니안이 시각에 의존해도 두 시각 사이의 해 사상은 정준변환이다.
requires: [canonical-transformation, symplectic-matrix, hamiltonian-system-in-phase-space, poisson-bracket, first-integrals-and-hamiltonian-symmetry, conservation-of-phase-volume, flow-of-an-autonomous-system, differentiable-dependence-on-initial-values, equilibrium-and-stability, derivative-along-solutions, open-set-in-metric-space, continuously-differentiable-map, k-times-continuously-differentiable, jacobian-matrix, matrix-valued-functions, self-adjoint-map, hessian-matrix, star-shaped-open-set-in-rn, smooth-map-on-a-subset, total-derivative, injective-surjective-bijective, matrix-exponential]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "6.2.3 소절, 식 (6.39)–(6.43), Example 6.10, pp.118–119"
    checked: original
    note: "출처는 해밀턴 흐름이 심플렉틱 형식을 보존한다고 적고 그 계산을 싣지 않는다. 여기서는 변분방정식으로 야코비 행렬의 조건을 직접 미분해 보인다. Example 6.10 의 회전은 예시 '이차식의 흐름'에서 n = 1, K = −I₂ 인 경우이다."
  - ref: zubelevich-integral-invariants
    loc: "Theorem 14, Corollary 2, 식 (23), p.13; 11.1절, Definition 3과 그 뒤의 문단, p.20"
    checked: original
    note: "출처는 시각에 의존하는 해밀토니안의 두 시각 사이의 해 사상이 심플렉틱 형식을 보존한다는 것을 적분불변량의 정리에서 끌어내고, p.20 에서 이것을 시각에 의존하는 정준변환의 예로 든다. (5)가 이 사실이다."
  - ref: cannas-symplectic-geometry
    loc: "5.1절 Symplectic and Hamiltonian Vector Fields, Definition 5.1, p.59; Definition 5.2 와 그 뒤의 문단, p.60"
    checked: original
    note: "출처는 다양체 위에서 해밀턴 벡터장의 흐름이 형식을 보존한다는 것을 리 미분으로 보인다. (4)는 심플렉틱 벡터장과 해밀턴 벡터장의 관계를 별 모양 열린집합에서 말한 것이다. 출처가 p.60 에서 드는 토러스 위의 벡터장은 심플렉틱이지만 해밀턴 벡터장이 아닌 예로, 반례 '별 모양이 아니면 해밀토니안이 없을 수 있다'와 같은 발상이다."
  - ref: nicacio-williamson-theorem
    loc: "III절 A, 식 (26)–(29), p.5"
    checked: original
    note: "출처는 이차 해밀토니안의 흐름을 행렬 지수로 적고 그 행렬이 심플렉틱임을 계산한다. 예시 '이차식의 흐름'이 이 경우이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호·수치 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $\mathcal{D}$는 $\mathbb{R}^{2n}$의 [[open-set-in-metric-space|열린집합]]이며 $f : \mathcal{D} \to \mathbb{R}^{2n}$은 [[continuously-differentiable-map|연속미분가능]]하다. $x' = f(x)$에 대하여 집합 $\mathcal{D}_t$와 사상 $\varphi_t : \mathcal{D}_t \to \mathcal{D}_{-t}$는 [[conservation-of-phase-volume|자리–운동량 부피의 보존]]의 것이다($U = \mathcal{D}$, $N = 2n$). 곧 $\mathcal{D}_t$는 시각 $t$까지 최대 해가 있는 출발점의 집합이고 $\varphi_t(x)$는 $x$에서 출발한 최대 해의 시각 $t$에서의 값이다. 심플렉틱 조건과 정준변환은 [[canonical-transformation|정준변환]], $\mathbb{J}$와 해밀턴 벡터장 $X_F$는 [[hamiltonian-system-in-phase-space|자리–운동량 공간의 해밀턴계]], $\{F, G\}$는 [[poisson-bracket|푸아송 괄호]]의 것이다. 다음이 성립한다.

1. (흐름이 정준변환일 조건) 다음 셋은 서로 같은 말이다.
   - (가) 모든 실수 $t$에서 $\varphi_t$는 $\mathcal{D}_t$에서 $\mathcal{D}_{-t}$로의 정준변환이다.
   - (나) 모든 $x \in \mathcal{D}$에 대하여 $\delta > 0$이 있어, $|t| < \delta$이면 $x \in \mathcal{D}_t$이고 $[D\varphi_t(x)]$는 [[symplectic-matrix|심플렉틱 행렬]]이다.
   - (다) 모든 $x \in \mathcal{D}$에서 $\mathbb{J}[Df(x)]$는 [[self-adjoint-map|대칭행렬]]이다.
2. (해밀턴 흐름) $H : \mathcal{D} \to \mathbb{R}$가 두 번 연속미분가능하고 $f = X_H$이면, 모든 실수 $t$에서 $\varphi_t$는 $\mathcal{D}_t$에서 $\mathcal{D}_{-t}$로의 정준변환이다. $k$가 자연수이고 $H$가 $k + 1$번 [[k-times-continuously-differentiable|연속미분가능]]하면 $\varphi_t$는 $k$번 연속미분가능하고, $H$가 [[smooth-map-on-a-subset|매끄러우면]] $\varphi_t$는 매끄러운 미분동형이다.
3. (괄호와 벡터장) $f = X_H$가 (2)와 같고 $t$가 실수라 하자.
   - (i) $F, G : \mathcal{D}_{-t} \to \mathbb{R}$가 연속미분가능하면 $\mathcal{D}_t$에서 $\{F \circ \varphi_t, G \circ \varphi_t\} = \{F, G\} \circ \varphi_t$이다.
   - (ii) 연속미분가능한 함수 $F : \mathcal{D} \to \mathbb{R}$가 $\{F, H\} = 0$을 만족하면 모든 $x \in \mathcal{D}_t$에서
     $$
     D\varphi_t(x)X_F(x) = X_F(\varphi_t(x))
     $$
     이다. 특히 $D\varphi_t(x)X_H(x) = X_H(\varphi_t(x))$이다.
4. (거꾸로) $\mathcal{D}$가 [[star-shaped-open-set-in-rn|별 모양]]이고 모든 실수 $t$에서 $\varphi_t$가 정준변환이면, $f = X_H$인 두 번 연속미분가능한 $H : \mathcal{D} \to \mathbb{R}$가 있다. 이런 $H$는 상수를 더하는 것을 빼면 하나뿐이다.
5. (시각에 의존하는 해밀토니안) $\mathcal{W}$가 $\mathbb{R}^{1+2n}$의 열린집합이고 $H : \mathcal{W} \to \mathbb{R}$가 두 번 연속미분가능하며 $t_0$, $t_1$이 실수라 하자. $(t_0, \xi) \in \mathcal{W}$이고, $t_0$에서의 값이 $\xi$인 $H$의 해밀턴 방정식의 최대 해가 $t_1$에서도 정의되는 $\xi$ 전체의 집합을 $\mathcal{E}$, 그 해의 $t_1$에서의 값을 $\Phi(\xi)$라 하자. 그러면 $\mathcal{E}$와 $\Phi(\mathcal{E})$는 $\mathbb{R}^{2n}$의 열린집합이고 $\Phi$는 $\mathcal{E}$에서 $\Phi(\mathcal{E})$로의 정준변환이다. $k$가 자연수이고 $H$가 $k + 1$번 연속미분가능하면 $\Phi$는 $k$번 연속미분가능하다.
:::

:::english
Let $n$ be a natural number, let $\mathcal{D}$ be an open subset of $\mathbb{R}^{2n}$, and let $f : \mathcal{D} \to \mathbb{R}^{2n}$ be continuously differentiable. For $x' = f(x)$, let $\mathcal{D}_t$ and $\varphi_t : \mathcal{D}_t \to \mathcal{D}_{-t}$ be as in the theorem on conservation of phase volume (with $U = \mathcal{D}$ and $N = 2n$); that is, $\mathcal{D}_t$ is the set of starting points whose maximal solution exists up to time $t$, and $\varphi_t(x)$ is the value at time $t$ of the maximal solution starting at $x$. The symplectic condition and canonical transformations, the matrix $\mathbb{J}$, the Hamiltonian vector field $X_F$ and the Poisson bracket $\{F, G\}$ are as defined earlier. The following hold.

1. (When the flow is canonical) The following three are equivalent.
   - (a) For every real $t$, $\varphi_t$ is a canonical transformation from $\mathcal{D}_t$ to $\mathcal{D}_{-t}$.
   - (b) For every $x \in \mathcal{D}$ there is $\delta > 0$ such that $|t| < \delta$ implies that $x \in \mathcal{D}_t$ and $[D\varphi_t(x)]$ is symplectic.
   - (c) For every $x \in \mathcal{D}$ the matrix $\mathbb{J}[Df(x)]$ is symmetric.
2. (Hamiltonian flows) If $H : \mathcal{D} \to \mathbb{R}$ is twice continuously differentiable and $f = X_H$, then for every real $t$ the map $\varphi_t$ is a canonical transformation from $\mathcal{D}_t$ to $\mathcal{D}_{-t}$. If $k$ is a natural number and $H$ is $k + 1$ times continuously differentiable, then $\varphi_t$ is $k$ times continuously differentiable, and if $H$ is smooth, then $\varphi_t$ is a smooth diffeomorphism.
3. (Brackets and vector fields) Let $f = X_H$ be as in (2) and let $t$ be real.
   - (i) If $F, G : \mathcal{D}_{-t} \to \mathbb{R}$ are continuously differentiable, then $\{F \circ \varphi_t, G \circ \varphi_t\} = \{F, G\} \circ \varphi_t$ on $\mathcal{D}_t$.
   - (ii) If a continuously differentiable function $F : \mathcal{D} \to \mathbb{R}$ satisfies $\{F, H\} = 0$, then for every $x \in \mathcal{D}_t$ we have
     $$
     D\varphi_t(x)X_F(x) = X_F(\varphi_t(x)).
     $$
     In particular $D\varphi_t(x)X_H(x) = X_H(\varphi_t(x))$.
4. (Converse) If $\mathcal{D}$ is star-shaped and $\varphi_t$ is a canonical transformation for every real $t$, then there is a twice continuously differentiable $H : \mathcal{D} \to \mathbb{R}$ with $f = X_H$. Such an $H$ is unique up to an additive constant.
5. (Time-dependent Hamiltonians) Let $\mathcal{W}$ be an open subset of $\mathbb{R}^{1+2n}$, let $H : \mathcal{W} \to \mathbb{R}$ be twice continuously differentiable, and let $t_0$, $t_1$ be real. Let $\mathcal{E}$ be the set of all $\xi$ such that $(t_0, \xi) \in \mathcal{W}$ and the maximal solution of Hamilton's equations for $H$ with value $\xi$ at $t_0$ is also defined at $t_1$, and let $\Phi(\xi)$ be the value of that solution at $t_1$. Then $\mathcal{E}$ and $\Phi(\mathcal{E})$ are open subsets of $\mathbb{R}^{2n}$, and $\Phi$ is a canonical transformation from $\mathcal{E}$ to $\Phi(\mathcal{E})$. If $k$ is a natural number and $H$ is $k + 1$ times continuously differentiable, then $\Phi$ is $k$ times continuously differentiable.
:::

## 직관

강물에 작은 고무판을 띄웠다고 합시다. 고무판은 떠내려가면서 늘어나고 비틀립니다. 해밀턴 방정식이 정하는 흐름에서는, 작은 고무판의 그림자를 짝마다 $(q_j, p_j)$ 평면에 드리워 부호 있는 넓이를 재고 모두 더하면 그 합이 떠내려가는 동안 변하지 않습니다.

한 점에서 나란히 출발한 두 이웃의 작은 차이를 $v$, $w$라 하면, 시각 $t$에서의 차이는 $D\varphi_t(x)v$, $D\varphi_t(x)w$입니다. 이 두 벡터에 $\omega_0$을 넣은 값의 변화율을 계산하면 $\mathbb{J}[Df]$의 대칭인 부분은 서로 지워지고 대칭이 아닌 부분만 남습니다. $f = X_H$이면 $\mathbb{J}[Df]$는 헤세 행렬의 부호를 바꾼 것이므로 대칭이고, 변화율은 $0$입니다.

부피의 보존은 이 정리에서 따라 나오는 더 약한 성질입니다. 심플렉틱 행렬의 행렬식이 $1$이기 때문입니다. $n = 1$이면 둘은 같은 말이지만 $n \ge 2$이면 다릅니다.

(3)의 (ii)는 보존량이 있을 때 흐름이 무엇을 더 지키는지를 말합니다. $F$가 보존량이면 $X_F$라는 화살표들의 그림이 $H$의 흐름에 실려 가도 그대로 자기 자신 위에 놓입니다.

## 증명

:::idea
$Z(t) = [D\varphi_t(x)]$는 변분방정식 $Z' = AZ$, $Z(0) = I_{2n}$을 만족한다. $Z^T\mathbb{J}Z$를 미분하면 $Z^T(A^T\mathbb{J} + \mathbb{J}A)Z$이고, 괄호 안이 $0$이라는 것이 $\mathbb{J}A$가 대칭이라는 것이다.
:::

:::hint
$(\mathbb{J}A)^T = -A^T\mathbb{J}$이다.
:::

:::hint
(3)의 (ii)에서는 $F \circ \varphi_t$가 $F$와 같다는 것을 쓴다.
:::

:::proof
$A$가 $2n \times 2n$ 행렬이면 $\mathbb{J}^T = -\mathbb{J}$이므로 $(\mathbb{J}A)^T = -A^T\mathbb{J}$이다. 따라서 $\mathbb{J}A$가 대칭행렬인 것은 정확히
$$
A^T\mathbb{J} + \mathbb{J}A = O \qquad (1)
$$
일 때이다.

**(1)** $x \in \mathcal{D}$에서 출발한 최대 해를 $\varphi_x : I_x \to \mathbb{R}^{2n}$이라 하고 $t \in I_x$에서 $Z(t) = [D\varphi_t(x)]$, $A(t) = [Df(\varphi_x(t))]$로 둔다. [[differentiable-dependence-on-initial-values|초깃값에 대한 미분가능성]]의 (3)에 의해($t_0 = 0$) $Z$의 각 열은 $I_x$에서 $w' = A(t)w$의 해이므로 $Z' = AZ$이고 $Z(0) = I_{2n}$이다. [[matrix-valued-functions|행렬값 함수]]의 곱의 미분 (3)에 의해
$$
\begin{aligned}
&(Z^T\mathbb{J}Z)'(t) \\
&\quad = Z^T(A^T\mathbb{J} + \mathbb{J}A)Z \qquad (2)
\end{aligned}
$$
이다.

(다)에서 (가). 식 (1)과 식 (2)에 의해 $Z^T\mathbb{J}Z$의 도함수는 구간 $I_x$에서 $0$이므로 이 행렬은 $t = 0$에서의 값 $\mathbb{J}$와 늘 같다. 곧 $x \in \mathcal{D}_t$이면 $[D\varphi_t(x)]$는 심플렉틱이다. $\varphi_t : \mathcal{D}_t \to \mathcal{D}_{-t}$는 열린집합 사이의 연속미분가능한 전단사이므로(자리–운동량 부피의 보존의 (1)) 정준변환이다.

(가)에서 (나). $I_x$는 $0$을 품고 최댓값도 최솟값도 갖지 않는 구간이므로([[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (1)) $|t| < \delta$인 모든 $t$를 품는 $\delta > 0$이 있다.

(나)에서 (다). $|t| < \delta$에서 $Z^T\mathbb{J}Z = \mathbb{J}$이므로 $0$에서의 도함수는 $O$이다. 식 (2)에 $t = 0$을 넣으면 $A(0)^T\mathbb{J} + \mathbb{J}A(0) = O$이고, 식 (1)에 의해 $\mathbb{J}[Df(x)]$는 대칭이다.

**(2)** 자리–운동량 공간의 해밀턴계의 (3)에 의해 $[DX_H(x)] = \mathbb{J}\operatorname{Hess} H(x)$이고, $\mathbb{J}\mathbb{J} = -I_{2n}$이므로 $\mathbb{J}[DX_H(x)] = -\operatorname{Hess} H(x)$이다. 이것은 대칭이므로([[hessian-matrix|헤세 행렬]]의 (2)) (1)에 의해 $\varphi_t$는 정준변환이다. $H$가 $k + 1$번 연속미분가능하면 $X_H$는 $k$번 연속미분가능하고, 초깃값에 대한 미분가능성의 (5)에 의해 $\varphi_t$도 그렇다. $H$가 매끄러우면 모든 $k$에서 그러하므로 $\varphi_t$는 매끄러운 정준변환이고, 정준변환의 (2)의 (iii)에 의해 매끄러운 미분동형이다.

**(3)** (i)은 (2)와 정준변환의 (1)에서 (가)이면 (라)라는 것이다. (ii) $\{F, H\} = 0$이면 [[first-integrals-and-hamiltonian-symmetry|제일적분과 해밀토니안의 대칭]]의 (1)에 의해 $F$는 $x' = X_H(x)$의 제일적분이므로 $\mathcal{D}_t$에서 $F \circ \varphi_t = F$이다. $\mathcal{D}_t$는 열린집합이므로 그 위에서 $X_{F \circ \varphi_t} = X_F$이다. 정준변환의 (1)의 (마)를 $\varphi_t$와 $F|_{\mathcal{D}_{-t}}$에 쓰면 원하는 식이다. $\{H, H\} = 0$이므로 $F = H$로 두어도 된다.

**(4)** (1)에 의해 모든 $x$에서 $\mathbb{J}[Df(x)]$는 대칭이다. $\mathcal{D}$가 별 모양이므로 자리–운동량 공간의 해밀턴계의 (5)를 쓴다.

**(5)** $(t, x) \in \mathcal{W}$에서의 값이 $t$를 고정한 $H(t, \cdot)$의 해밀턴 벡터장의 $x$에서의 값인 사상을 $f$라 하면 $f$는 연속미분가능하고, 초깃값에 대한 미분가능성의 가정을 만족한다($D = \mathcal{W}$). 그 (2)에서 $\mathcal{G}$가 열린집합이므로 $\mathcal{E} = \{\xi : (t_1, \xi) \in \mathcal{G}\}$는 열린집합이고, (4)에 의해 $\Phi$는 연속미분가능하다. $\xi \in \mathcal{E}$이고 $\varphi(t; \xi)$가 $t_0$에서의 값이 $\xi$인 최대 해일 때 $Z(t) = [D_\xi\varphi(t; \xi)]$로 두면 $Z' = AZ$, $Z(t_0) = I_{2n}$이다. 여기서 $A(t)$는 $f(t, \cdot)$의 야코비 행렬의 $\varphi(t; \xi)$에서의 값이고, (2)에서와 같이 $\mathbb{J}A(t)$는 대칭이다. 식 (1)과 식 (2)를 그대로 쓰면 $Z^T\mathbb{J}Z$는 상수 $\mathbb{J}$이고, $t = t_1$로 두면 $[D\Phi(\xi)]$는 심플렉틱이다.

$\Phi(\xi) = \Phi(\eta)$이면 두 최대 해는 $t_1$에서 값이 같으므로 최대 해의 유일성에 의해 같은 곡선이고, $t_0$에서의 값도 같아 $\xi = \eta$이다. 곧 $\Phi$는 단사이므로 정준변환의 (2)의 (i)에 의해 $\Phi(\mathcal{E})$는 열린집합이고 $\Phi$는 정준변환이다. $H$가 $k + 1$번 연속미분가능하면 $f$가 $k$번 연속미분가능하므로 초깃값에 대한 미분가능성의 (5)에 의해 $\Phi$도 그렇다.
:::

## 예시와 반례

:::example[던져 올린 질점]
$n = 1$이고 $g$가 양수이며 $H = \tfrac{1}{2}p^2 + gq$이면 $q' = p$, $p' = -g$이므로
$$
\begin{aligned}
&\varphi_t(q, p) \\
&\; = \bigl(q + tp - \tfrac{1}{2}gt^2,\ p - gt\bigr)
\end{aligned}
$$
입니다. 야코비 행렬은 $\begin{pmatrix} 1 & t \\ 0 & 1 \end{pmatrix}$이고 $g$가 들어 있지 않습니다. 중력은 이웃한 두 질점의 차이를 바꾸지 않습니다. $g = 0$이면 자유 입자입니다.
:::

:::example[이차식의 흐름]
$K$가 $2n \times 2n$ 대칭행렬이고 $H(x) = \tfrac{1}{2}\langle x, Kx \rangle$이면 $X_H(x) = \mathbb{J}Kx$이고 $\varphi_t(x) = \exp(t\mathbb{J}K)x$입니다. 이 경우 (2)는 심플렉틱 행렬의 (7)에서 $\exp(t\mathbb{J}K)$가 심플렉틱이라는 말과 같습니다. 일반의 해밀턴 흐름에서는 행렬 $\mathbb{J}K$의 자리에 해를 따라 변하는 $\mathbb{J}\operatorname{Hess} H$가 들어갑니다.
:::

:::example[시각에 따라 세지는 힘]
$n = 1$이고 $H(t, q, p) = \tfrac{1}{2}p^2 - tq$이면 $q' = p$, $p' = t$입니다. $t_0 = 0$이면 $t_1$에서의 해 사상은
$$
\begin{aligned}
&\Phi(q, p) \\
&\; = \bigl(q + t_1p + \tfrac{1}{6}t_1^3,\ p + \tfrac{1}{2}t_1^2\bigr)
\end{aligned}
$$
입니다. $H$의 값은 해를 따라 변하지만 $\Phi$의 야코비 행렬식은 $1$입니다. (5)는 에너지의 보존을 쓰지 않습니다.
:::

:::counterexample[부피만 보존하는 흐름]
$n = 2$이고 $f(q, p) = (q_1, -q_2, 0, 0)$이면
$$
\varphi_t(q, p) = (e^tq_1, e^{-t}q_2, p_1, p_2)
$$
입니다. 발산이 $0$이므로 부피는 보존됩니다. 그러나 $\varphi_t$의 성분을 $Q_1$, $Q_2$, $P_1$, $P_2$라 하면 $\{Q_1, P_1\} = e^t$이므로 $t \ne 0$에서 정준변환이 아닙니다. $(q_1, p_1)$ 평면의 넓이가 늘어난 만큼 $(q_2, p_2)$ 평면의 넓이가 줄어들어 부피만 맞습니다.
:::

:::counterexample[별 모양이 아니면 해밀토니안이 없을 수 있다]
$n = 1$이고 $\mathbb{R}^2$에서 원점을 뺀 집합에서 $f(x) = x/\lVert x \rVert^2$이라 합시다. 해는 출발점과 원점을 잇는 직선을 따라 움직이며 $\lVert \varphi_x(t) \rVert^2 = \lVert x \rVert^2 + 2t$입니다. $\operatorname{div} f = 0$이므로 야코비 행렬식이 $1$이고, $n = 1$이므로 $\varphi_t$는 모두 정준변환입니다. 그런데 자리–운동량 공간의 해밀턴계의 예시에서 보았듯이 $f = X_H$인 $H$는 이 집합 전체에서는 없습니다. (4)에서 별 모양이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[마찰이 있는 방정식 q′ = p, p′ = −q − cp 의 흐름은 c 가 0 이 아닐 때 정준변환인가?]
$n = 1$이면 정준변환인 것은 행렬식이 $1$인 것과 같습니다. 발산이 $-c$이므로 $\varphi_t$의 행렬식은 $\exp(-ct)$이고, $t \ne 0$이면 $1$이 아닙니다. 따라서 이 방정식은 이 좌표에서 어떤 $H$의 해밀턴 방정식도 아닙니다.
:::

:::check[(3)의 (ii)에서 {F, H} = 0 이라는 가정을 빼면 어떻게 되는가?]
자유 입자 $H = \tfrac{1}{2}p^2$과 $F = q$를 봅시다. $X_F = (0, -1)$이고 $D\varphi_t(x)X_F(x) = (-t, -1)$이므로 $t \ne 0$에서 $X_F(\varphi_t(x))$와 다릅니다. $\{q, H\} = p$가 $0$이 아니어서 $F \circ \varphi_t = q + tp$가 $F$와 다르기 때문입니다.
:::
