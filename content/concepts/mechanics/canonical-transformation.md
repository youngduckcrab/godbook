---
title: 정준변환
title_en: Canonical Transformation
aliases: [심플렉틱 사상, 심플렉틱 미분동형, 정준 좌표변환, symplectomorphism, canonical transformations, symplectic map]
kind: theorem
field: mechanics
msc: ["70H15", "53D22"]
level: undergrad
summary: 자리–운동량 공간 사이의 미분동형 가운데 야코비 행렬이 모든 점에서 심플렉틱인 것이 정준변환이다. 이 조건은 표준 심플렉틱 형식을 보존하는 것, 푸아송 괄호를 보존하는 것, 모든 해밀턴 벡터장을 옮기는 것과 같다. 정준변환은 해밀턴 방정식의 해를 해로 옮기고, 변환이 시각에 의존하면 해밀토니안에 항 하나가 더해진다.
requires: [symplectic-matrix, hamiltonian-system-in-phase-space, poisson-bracket, open-set-in-metric-space, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, continuously-differentiable-map, jacobian-matrix, chain-rule-for-total-derivative, chain-rule-along-a-curve, chain-rule, vector-fields-and-forms, transpose, invertible-matrix, determinant, standard-inner-product, differential-form, pullback-of-a-form, pullback-of-an-alternating-form, diffeomorphism-of-open-sets, inverse-function-theorem, injective-surjective-bijective, inverse-function, interval, equilibrium-and-stability, partial-derivative, symmetry-of-mixed-partial-derivatives, curl-free-vector-field, poincare-lemma, star-shaped-open-set-in-rn, parameter-integral-on-an-open-set, potential-of-a-vector-field, smooth-map-on-a-subset, matrix-exponential, constant-coefficient-linear-system, cosine-and-sine, derivatives-of-cosine-and-sine, square-root-exists]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "6.2.2 소절, 식 (6.24)–(6.29), Example 6.7, Example 6.8, pp.114–116"
    checked: original
    note: "출처는 심플렉틱 형식을 보존하는 좌표변환을 정준변환이라 부르고, 정준 좌표에서는 해밀턴 방정식의 꼴을 보존하는 것이 이 조건과 같은 특징이라고 증명 없이 적는다. 예시 '진동자를 회전으로 바꾸기'는 출처의 Example 6.8 과 같은 변환이고, 예시 '자리와 운동량 바꾸기'는 출처가 Example 6.7 의 회전에서 각을 π/2 로 정해 얻는 변환과 같은 꼴이다."
  - ref: zubelevich-integral-invariants
    loc: "11.1절, Definition 3, 식 (36)–(40), Theorem 19, Corollary 3, p.20; 11.2절, 식 (46)의 뒤, p.22"
    checked: original
    note: "출처의 정의는 시각에 의존하는 변환을 처음부터 포함한다. 출처는 새 해밀토니안을 1-형식의 등식에서 얻는다. (6)은 같은 일을 야코비 행렬의 계산으로 하고, 더해지는 항을 벡터장으로 적는다. p.22 의 정준 치환은 자리와 운동량을 부호를 바꾸며 맞바꾸는 변환으로, 예시 '자리와 운동량 바꾸기'와 같은 꼴이다."
  - ref: dunajski-integrable-systems
    loc: "1.2절, p.8; 5.1절, 문제 2, p.76"
    checked: original
    note: "출처는 푸아송 괄호를 보존하는 좌표변환을 정준변환이라 하고((1)의 (라)), 이런 변환이 해밀턴 방정식을 보존한다고 증명 없이 적는다. 문제 2 는 평면의 정준변환이 넓이를 보존한다는 것((2)의 n = 1)과 회전이 정준변환이라는 것을 보이라 한다."
  - ref: cannas-symplectic-geometry
    loc: "1.2절, Definition 1.2, p.8; 1.3절, p.10"
    checked: original
    note: "출처는 형식의 당김이 형식과 같은 사상을 심플렉틱 사상이라 한다((1)의 (나)). p.10 의 사상 (x, ξ + dh)는 확인 질문의 (q, p + q²)과 같은 꼴이다."
  - ref: nicacio-williamson-theorem
    loc: "III절, 식 (19)–(25), p.5"
    checked: original
    note: "출처는 야코비 행렬이 심플렉틱인 것이 운동방정식을 보존하는 것과 같은 조건이라고 증명 없이 적는다. 식 (20)의 변환은 예시 '진동자를 회전으로 바꾸기'에서 ν = 1 로 두고 옛 좌표와 새 좌표 모두에서 자리와 운동량의 순서를 바꾼 꼴이고, 식 (22)는 (3)의 Sx + b 이다."
  - ref: teschl-ode-dynamical-systems
    loc: "8.4절, 식 (8.53)–(8.56), pp.242–243"
    checked: original
    note: "출처는 (p, q)의 순서로 좌표를 적고, 해밀턴 방정식의 꼴이 보존되려면 야코비 행렬이 심플렉틱이어야 한다는 데서 정준변환을 정의한 뒤, 형식을 보존하는 변환이라는 말로도 적는다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호·수치 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$은 자연수이다. $\mathcal{D}$, $\mathcal{D}'$은 $\mathbb{R}^{2n}$의 [[open-set-in-metric-space|열린집합]]이고 $\Psi : \mathcal{D} \to \mathbb{R}^{2n}$은 [[continuously-differentiable-map|연속미분가능]]하며 $\Psi(\mathcal{D}) \subseteq \mathcal{D}'$이다. $\mathbb{J}$와 $\omega_0(v, w) = \langle v, \mathbb{J}w \rangle$는 [[symplectic-matrix|심플렉틱 행렬]], 해밀턴 벡터장 $X_F = \mathbb{J}\operatorname{grad} F$와 해밀턴 방정식은 [[hamiltonian-system-in-phase-space|자리–운동량 공간의 해밀턴계]], $\{F, G\}$는 [[poisson-bracket|푸아송 괄호]]의 것이다. 푸아송 괄호의 (1)에 의해
$$
\{F, G\} = \omega_0(X_F, X_G)
$$
이다. $\omega_0$을 $\mathbb{R}^{2n}$의 열린집합 위의 상수 [[differential-form|2-형식]]으로도 본다. $\Psi$의 처음 $n$개의 성분을 $Q_1, \dots, Q_n$, 나머지 $n$개의 성분을 $P_1, \dots, P_n$으로 쓴다.

**심플렉틱 조건과 정준변환.** 모든 $x \in \mathcal{D}$에서 [[jacobian-matrix|야코비 행렬]] $[D\Psi(x)]$가 심플렉틱 행렬일 때 $\Psi$가 **심플렉틱 조건**을 만족한다고 한다. $\Psi : \mathcal{D} \to \mathcal{D}'$이 심플렉틱 조건을 만족하는 [[injective-surjective-bijective|전단사]]일 때, 정확히 그때 $\Psi$를 $\mathcal{D}$에서 $\mathcal{D}'$으로의 **정준변환**(canonical transformation)이라 한다. 다음이 성립한다.

1. (같은 조건 다섯) 다음은 서로 같은 말이다.
   - (가) $\Psi$는 심플렉틱 조건을 만족한다.
   - (나) $\Psi^*\omega_0 = \omega_0$이다. $\Psi^*$는 [[pullback-of-a-form|형식의 당김]]이다.
   - (다) $\mathcal{D}$에서 모든 $i$, $j$에 대하여 $\{Q_i, Q_j\} = 0$, $\{P_i, P_j\} = 0$이고, $\{Q_i, P_i\} = 1$이며, $i \ne j$이면 $\{Q_i, P_j\} = 0$이다.
   - (라) 연속미분가능한 모든 $F, G : \mathcal{D}' \to \mathbb{R}$에 대하여 $\mathcal{D}$에서 $\{F \circ \Psi, G \circ \Psi\} = \{F, G\} \circ \Psi$이다.
   - (마) 연속미분가능한 모든 $F : \mathcal{D}' \to \mathbb{R}$와 모든 $x \in \mathcal{D}$에서 $D\Psi(x)X_{F \circ \Psi}(x) = X_F(\Psi(x))$이다.
2. (행렬식과 역) $k$는 자연수이고 $\Psi$가 심플렉틱 조건을 만족하며 [[k-times-continuously-differentiable|k번 연속미분가능]]하다고 하자. 모든 $x \in \mathcal{D}$에서 $\det\,[D\Psi(x)] = 1$이다. $n = 1$이면 거꾸로 이 등식에서 심플렉틱 조건이 나온다.
   - (i) $\Psi$가 단사이면 $\Psi(\mathcal{D})$는 열린집합이고, $\Psi$는 $\mathcal{D}$에서 $\Psi(\mathcal{D})$로의 정준변환이자 $k$번 연속미분가능한 [[diffeomorphism-of-open-sets|미분동형]]이다. 특히 정준변환의 역함수도 연속미분가능하다.
   - (ii) 단사가 아니어도, 모든 $x \in \mathcal{D}$에 대하여 $x \in V \subseteq \mathcal{D}$이고 $\Psi|_V$가 단사인 열린집합 $V$가 있다.
   - (iii) $\Psi$가 [[smooth-map-on-a-subset|매끄러운]] 정준변환이면 $\Psi$는 매끄러운 미분동형이다.
3. (만들기) 항등함수는 정준변환이다. 정준변환의 역함수와 두 정준변환의 합성은 정준변환이고, 정준변환을 열린집합 $V \subseteq \mathcal{D}$로 제한한 것은 $V$에서 $\Psi(V)$로의 정준변환이다. $S$가 $2n \times 2n$ 행렬이고 $b \in \mathbb{R}^{2n}$일 때 $Sx + b$를 값으로 하는 함수 $\mathbb{R}^{2n} \to \mathbb{R}^{2n}$이 정준변환인 것은 정확히 $S$가 심플렉틱일 때이다.
4. (해밀턴 방정식의 해) $\Psi$가 두 번 연속미분가능하고 심플렉틱 조건을 만족하며 $H : \mathcal{D}' \to \mathbb{R}$가 두 번 연속미분가능하다고 하자.
   - (i) $I$가 [[interval|구간]]이고 $x : I \to \mathbb{R}^{2n}$이 값이 모두 $\mathcal{D}$에 있는 미분가능한 곡선이면, $x$가 $H \circ \Psi$의 해밀턴 방정식의 해인 것은 정확히 $\Psi \circ x$가 $H$의 해밀턴 방정식의 해일 때이다.
   - (ii) $\Psi$가 $\mathcal{D}$에서 $\mathcal{D}'$으로의 정준변환이고 $a \in \mathcal{D}$이며 $\varphi : I \to \mathbb{R}^{2n}$이 $a$에서 출발한 $H \circ \Psi$의 해밀턴 방정식의 [[equilibrium-and-stability|최대 해]]이면, $\Psi \circ \varphi : I \to \mathbb{R}^{2n}$은 $\Psi(a)$에서 출발한 $H$의 해밀턴 방정식의 최대 해이다.
5. (방정식을 지키는 사상) $\Psi : \mathcal{D} \to \mathcal{D}'$이 두 번 연속미분가능한 전단사라 하자. 두 번 연속미분가능한 모든 $H : \mathcal{D}' \to \mathbb{R}$에 대하여, 구간 위의 $H \circ \Psi$의 해밀턴 방정식의 해 $x$마다 $\Psi \circ x$가 $H$의 해밀턴 방정식의 해이면, $\Psi$는 정준변환이다.
6. (시각에 의존하는 변환) $\mathcal{W}$가 $\mathbb{R}^{1+2n}$의 열린집합이고 $\Psi : \mathcal{W} \to \mathbb{R}^{2n}$이 두 번 연속미분가능하며, 실수 $t$마다 $x$에서의 값이 $\Psi(t, x)$인 함수가 열린집합 $\{x : (t, x) \in \mathcal{W}\}$에서 심플렉틱 조건을 만족한다고 하자. 이 함수의 $x$에서의 야코비 행렬을 $S(t, x)$, $t$에 대한 편도함수를 $\Psi_t(t, x)$로 쓴다. $\mathcal{W}$ 위의 함수 $R$에 대하여 $X_R(t, x)$는 $t$를 고정하고 $x$의 함수로 본 $R$의 해밀턴 벡터장이다.
   - (i) $R : \mathcal{W} \to \mathbb{R}$가 두 번 연속미분가능하고 $\mathcal{W}$에서
     $$
     \begin{aligned}
     &\Psi_t(t, x) \\
     &\quad = S(t, x)X_R(t, x) \quad (\ast)
     \end{aligned}
     $$
     라 하자. $\mathcal{W}'$이 $\mathbb{R}^{1+2n}$의 열린집합이고 모든 $(t, x) \in \mathcal{W}$에서 $(t, \Psi(t, x)) \in \mathcal{W}'$이며 $H : \mathcal{W}' \to \mathbb{R}$가 두 번 연속미분가능하면,
     $$
     \begin{aligned}
     &K(t, x) \\
     &\; = H(t, \Psi(t, x)) - R(t, x)
     \end{aligned}
     $$
     로 정한 $K : \mathcal{W} \to \mathbb{R}$는 두 번 연속미분가능하다. 구간 $I$ 위의 미분가능한 곡선 $x$가 모든 $t \in I$에서 $(t, x(t)) \in \mathcal{W}$를 만족하면, $x$가 $K$의 해밀턴 방정식의 해인 것은 정확히 $t$에서의 값이 $\Psi(t, x(t))$인 곡선이 $H$의 해밀턴 방정식의 해일 때이다.
   - (ii) $\Psi$가 세 번 연속미분가능하고, 끝점이 없는 구간 $J$와 [[star-shaped-open-set-in-rn|별 모양 열린집합]] $\mathcal{D}$에 대하여 $\mathcal{W} = \{(t, x) : t \in J,\ x \in \mathcal{D}\}$이면, 두 번 연속미분가능하고 $(\ast)$를 만족하는 $R$이 있다.
:::

:::english
Let $n$ be a natural number, let $\mathcal{D}$, $\mathcal{D}'$ be open subsets of $\mathbb{R}^{2n}$, and let $\Psi : \mathcal{D} \to \mathbb{R}^{2n}$ be continuously differentiable with $\Psi(\mathcal{D}) \subseteq \mathcal{D}'$. The matrix $\mathbb{J}$ and $\omega_0(v, w) = \langle v, \mathbb{J}w \rangle$ are as for symplectic matrices, $X_F = \mathbb{J}\operatorname{grad} F$ is the Hamiltonian vector field, and $\{F, G\}$ is the Poisson bracket. By part (1) for the Poisson bracket,
$$
\{F, G\} = \omega_0(X_F, X_G).
$$
We also regard $\omega_0$ as a constant 2-form on open subsets of $\mathbb{R}^{2n}$. Write $Q_1, \dots, Q_n$ for the first $n$ components of $\Psi$ and $P_1, \dots, P_n$ for the remaining ones.

**Symplectic condition and canonical transformations.** We say that $\Psi$ satisfies the **symplectic condition** if the Jacobian matrix $[D\Psi(x)]$ is symplectic for every $x \in \mathcal{D}$. We call $\Psi : \mathcal{D} \to \mathcal{D}'$ a **canonical transformation** from $\mathcal{D}$ to $\mathcal{D}'$ if and only if it is a bijection satisfying the symplectic condition. The following hold.

1. (Five equivalent conditions) The following are equivalent.
   - (a) $\Psi$ satisfies the symplectic condition.
   - (b) $\Psi^*\omega_0 = \omega_0$, where $\Psi^*$ denotes the pullback of forms.
   - (c) On $\mathcal{D}$, for all $i$, $j$, we have $\{Q_i, Q_j\} = 0$, $\{P_i, P_j\} = 0$, $\{Q_i, P_i\} = 1$, and $\{Q_i, P_j\} = 0$ if $i \ne j$.
   - (d) For all continuously differentiable $F, G : \mathcal{D}' \to \mathbb{R}$ we have $\{F \circ \Psi, G \circ \Psi\} = \{F, G\} \circ \Psi$ on $\mathcal{D}$.
   - (e) For every continuously differentiable $F : \mathcal{D}' \to \mathbb{R}$ and every $x \in \mathcal{D}$ we have $D\Psi(x)X_{F \circ \Psi}(x) = X_F(\Psi(x))$.
2. (Determinant and inverse) Let $k$ be a natural number and let $\Psi$ satisfy the symplectic condition and be $k$ times continuously differentiable. Then $\det\,[D\Psi(x)] = 1$ for every $x \in \mathcal{D}$. If $n = 1$, this equality conversely implies the symplectic condition.
   - (i) If $\Psi$ is injective, then $\Psi(\mathcal{D})$ is open, and $\Psi$ is a canonical transformation from $\mathcal{D}$ to $\Psi(\mathcal{D})$ and a $k$ times continuously differentiable diffeomorphism. In particular the inverse of a canonical transformation is continuously differentiable.
   - (ii) Even if $\Psi$ is not injective, for every $x \in \mathcal{D}$ there is an open set $V$ with $x \in V \subseteq \mathcal{D}$ such that $\Psi|_V$ is injective.
   - (iii) If $\Psi$ is a smooth canonical transformation, then $\Psi$ is a smooth diffeomorphism.
3. (Constructions) The identity is a canonical transformation. The inverse of a canonical transformation and the composition of two canonical transformations are canonical transformations, and the restriction of a canonical transformation to an open set $V \subseteq \mathcal{D}$ is a canonical transformation from $V$ to $\Psi(V)$. If $S$ is a $2n \times 2n$ matrix and $b \in \mathbb{R}^{2n}$, then the function $\mathbb{R}^{2n} \to \mathbb{R}^{2n}$ with values $Sx + b$ is a canonical transformation if and only if $S$ is symplectic.
4. (Solutions of Hamilton's equations) Let $\Psi$ be twice continuously differentiable and satisfy the symplectic condition, and let $H : \mathcal{D}' \to \mathbb{R}$ be twice continuously differentiable.
   - (i) If $I$ is an interval and $x : I \to \mathbb{R}^{2n}$ is a differentiable curve with all values in $\mathcal{D}$, then $x$ solves Hamilton's equations for $H \circ \Psi$ if and only if $\Psi \circ x$ solves Hamilton's equations for $H$.
   - (ii) If $\Psi$ is a canonical transformation from $\mathcal{D}$ to $\mathcal{D}'$, $a \in \mathcal{D}$, and $\varphi : I \to \mathbb{R}^{2n}$ is the maximal solution of Hamilton's equations for $H \circ \Psi$ starting at $a$, then $\Psi \circ \varphi : I \to \mathbb{R}^{2n}$ is the maximal solution of Hamilton's equations for $H$ starting at $\Psi(a)$.
5. (Maps preserving the equations) Let $\Psi : \mathcal{D} \to \mathcal{D}'$ be a twice continuously differentiable bijection. Suppose that for every twice continuously differentiable $H : \mathcal{D}' \to \mathbb{R}$ and every solution $x$ on an interval of Hamilton's equations for $H \circ \Psi$, the curve $\Psi \circ x$ solves Hamilton's equations for $H$. Then $\Psi$ is a canonical transformation.
6. (Time-dependent transformations) Let $\mathcal{W}$ be an open subset of $\mathbb{R}^{1+2n}$, let $\Psi : \mathcal{W} \to \mathbb{R}^{2n}$ be twice continuously differentiable, and suppose that for each real $t$ the function with value $\Psi(t, x)$ at $x$ satisfies the symplectic condition on the open set $\{x : (t, x) \in \mathcal{W}\}$. Write $S(t, x)$ for the Jacobian matrix of this function at $x$ and $\Psi_t(t, x)$ for the partial derivative with respect to $t$. For a function $R$ on $\mathcal{W}$, let $X_R(t, x)$ be the Hamiltonian vector field of $R$ regarded as a function of $x$ with $t$ fixed.
   - (i) Let $R : \mathcal{W} \to \mathbb{R}$ be twice continuously differentiable with
     $$
     \begin{aligned}
     &\Psi_t(t, x) \\
     &\quad = S(t, x)X_R(t, x) \quad (\ast)
     \end{aligned}
     $$
     on $\mathcal{W}$. Let $\mathcal{W}'$ be an open subset of $\mathbb{R}^{1+2n}$ with $(t, \Psi(t, x)) \in \mathcal{W}'$ for all $(t, x) \in \mathcal{W}$, and let $H : \mathcal{W}' \to \mathbb{R}$ be twice continuously differentiable. Then $K : \mathcal{W} \to \mathbb{R}$ defined by
     $$
     \begin{aligned}
     &K(t, x) \\
     &\; = H(t, \Psi(t, x)) - R(t, x)
     \end{aligned}
     $$
     is twice continuously differentiable. If a differentiable curve $x$ on an interval $I$ satisfies $(t, x(t)) \in \mathcal{W}$ for all $t \in I$, then $x$ solves Hamilton's equations for $K$ if and only if the curve with value $\Psi(t, x(t))$ at $t$ solves Hamilton's equations for $H$.
   - (ii) If $\Psi$ is three times continuously differentiable and $\mathcal{W} = \{(t, x) : t \in J,\ x \in \mathcal{D}\}$ for an interval $J$ without endpoints and a star-shaped open set $\mathcal{D}$, then there is a twice continuously differentiable $R$ satisfying $(\ast)$.
:::

## 직관

회전은 길이를 재는 내적을 바꾸지 않는 변환입니다. 정준변환은 내적 대신 짝지은 넓이의 합 $\omega_0$을 바꾸지 않는 변환입니다. 회전한 자로 재어도 길이가 같게 나오듯이, 정준변환으로 바꾼 좌표에서 푸아송 괄호를 계산해도 같은 값이 나옵니다.

까닭은 연쇄법칙입니다. $S = [D\Psi(x)]$라 하면 $F \circ \Psi$의 그래디언트는 $F$의 그래디언트에 $S^T$을 곱한 것이고, 벡터는 $S$를 곱해 옮겨집니다. 해밀턴 벡터장을 만들고 옮기는 일을 이어서 하면 $S\mathbb{J}S^T$이 나타납니다. 이것이 $\mathbb{J}$와 같으면 새 좌표에서 만든 벡터장과 옮겨 온 벡터장이 같습니다. 그래서 $\Psi$를 거쳐 해밀토니안에 변수를 바꾸어 넣기만 하면 방정식이 그대로 따라옵니다.

자리의 좌표만 바꾸는 라그랑주 역학에서는 속도의 변화가 자리의 변화로 정해집니다. 여기서는 자리와 운동량을 섞어도 됩니다. 자리와 운동량의 구별은 해밀턴 방정식에 본래 있는 것이 아니라 좌표를 고른 결과인 셈입니다.

변환이 시각에 따라 움직이면 사정이 조금 다릅니다. 움직이는 좌표에서 본 속도에는 좌표 자체의 속도 $\Psi_t$가 섞입니다. (6)은 그 몫도 해밀턴 벡터장의 꼴이어서 해밀토니안에서 함수 하나를 빼는 것으로 처리된다는 말입니다.

## 증명

:::idea
$S = [D\Psi(x)]$라 하면 (1)의 조건은 모두 $S^T\mathbb{J}S = \mathbb{J}$이거나 $S\mathbb{J}S^T = \mathbb{J}$라는 한 줄이고, 둘은 같은 말이다. (4)와 (6)은 곡선에 연쇄법칙을 쓰고 $S$가 가역이라는 것을 쓴다.
:::

:::hint
$\operatorname{grad}(F \circ \Psi)(x) = S^T\operatorname{grad} F(\Psi(x))$이다. $\{F \circ \Psi, G \circ \Psi\}(x)$를 $S\mathbb{J}S^T$으로 적어 본다.
:::

:::hint
(6)의 (ii)에서는 $(\ast)$를 $\operatorname{grad} R$에 대해 풀고, 그 오른쪽이 회전이 없는 벡터장임을 $\omega_0(\partial_j\Psi, \partial_k\Psi)$가 $t$에 따라 변하지 않는다는 것에서 얻는다.
:::

:::proof
$x \in \mathcal{D}$에서 $S = [D\Psi(x)]$로 쓴다. $F : \mathcal{D}' \to \mathbb{R}$가 연속미분가능하고 $a = \operatorname{grad} F(\Psi(x))$이면 [[chain-rule-for-total-derivative|연쇄법칙]]의 (5)에 의해
$$
\operatorname{grad}(F \circ \Psi)(x) = S^Ta \qquad (1)
$$
이다.

**(1)** 심플렉틱 행렬의 (2)에 의해 $S$가 심플렉틱이면 $S^T$도 그렇고, $S^T$이 심플렉틱이면 그 [[transpose|전치]] $S$도 그렇다. 따라서 (가)는 모든 $x$에서 $S\mathbb{J}S^T = \mathbb{J}$라는 것과 같다. 이것을 (가)$'$이라 하자.

(가)와 (나). $\Psi^*\omega_0$의 $x$에서의 값은 $\omega_0(Sv, Sw)$를 $v$, $w$에서의 값으로 하는 교대형식이다. 이것이 모든 $v$, $w$에서 $\omega_0(v, w)$와 같은 것은 심플렉틱 행렬의 (1)에 의해 정확히 $S$가 심플렉틱일 때이다.

(가)$'$과 (라). $F$, $G$의 $\Psi(x)$에서의 그래디언트를 $a$, $b$라 하면 식 (1)과 푸아송 괄호의 (1)에 의해
$$
\begin{aligned}
&\{F \circ \Psi, G \circ \Psi\}(x) \\
&\quad = \langle S^Ta, \mathbb{J}S^Tb \rangle \\
&\quad = \langle a, S\mathbb{J}S^Tb \rangle \qquad (2)
\end{aligned}
$$
이고 $\{F, G\}(\Psi(x)) = \langle a, \mathbb{J}b \rangle$이다. (가)$'$이면 둘은 같다.

(라)에서 (다). $F$, $G$를 좌표 함수로 잡으면 $F \circ \Psi$, $G \circ \Psi$는 $Q_i$나 $P_i$이고, 좌표 함수의 괄호는 푸아송 괄호의 (3)에 있는 상수이다.

(다)에서 (가)$'$. $\Psi$의 $i$번째 성분과 $j$번째 성분의 괄호는 식 (2)에서 $a = e_i$, $b = e_j$로 둔 것, 곧 $S\mathbb{J}S^T$의 $(i, j)$ 성분이다. 푸아송 괄호의 (3)에 의해 $\mathbb{J}$의 $(i, j)$ 성분은 $i$번째 좌표 함수와 $j$번째 좌표 함수의 괄호이고, (다)는 두 행렬의 성분 가운데 $i \le j$인 것이 모두 같다는 말이다. 두 행렬은 반대칭이므로 나머지 성분도 같다.

(가)$'$과 (마). 식 (1)에 의해 $D\Psi(x)X_{F \circ \Psi}(x) = S\mathbb{J}S^Ta$이고 $X_F(\Psi(x)) = \mathbb{J}a$이므로 (가)$'$이면 (마)이다. 거꾸로 (마)가 성립하면 $c \in \mathbb{R}^{2n}$마다 $F(y) = \langle c, y \rangle$로 두어 $S\mathbb{J}S^Tc = \mathbb{J}c$를 얻으므로 (가)$'$이다. 여기서 (마)를 일차함수 $F$에만 썼다.

**(2)** 행렬식은 심플렉틱 행렬의 (5)이고, $n = 1$인 경우는 그 (4)이다. 행렬식이 $0$이 아니므로 $D\Psi(x)$는 모두 가역이다. (i)은 [[diffeomorphism-of-open-sets|열린집합 사이의 미분동형]]의 (2)의 (i)이다. 정준변환은 단사이고 그 상이 $\mathcal{D}'$이므로 $k = 1$로 두면 마지막 문장이 나온다. (ii)는 [[inverse-function-theorem|다변수 역함수 정리]]의 (1)이다. (iii)은 모든 $k$에서 (i)을 쓰고 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (1)의 (ii)를 쓴 것이다.

**(3)** 항등함수의 야코비 행렬은 $I_{2n}$이다. $\Psi$가 정준변환이면 (2)에 의해 역함수는 연속미분가능하고, 그 $\Psi(x)$에서의 야코비 행렬은 $S^{-1}$이다(열린집합 사이의 미분동형의 (1)). 합성의 야코비 행렬은 연쇄법칙의 (3)에 의해 두 야코비 행렬의 곱이다. 심플렉틱 행렬의 역과 곱은 심플렉틱이므로(심플렉틱 행렬의 (2)) 역함수와 합성은 정준변환이다. 제한은 심플렉틱 조건을 만족하는 단사이므로 (2)의 (i)을 쓴다. $Sx + b$의 야코비 행렬은 모든 점에서 $S$이고, $S$가 심플렉틱이면 가역이므로 이 함수는 전단사이다.

**(4)** $H \circ \Psi$는 두 번 연속미분가능하다([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (5)). (i) [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (1)에 의해 $\Psi \circ x$는 미분가능하고, (마)를 $x(t)$에서 쓰면
$$
\begin{aligned}
&(\Psi \circ x)'(t) - X_H(\Psi(x(t))) \\
&\; = [D\Psi(x(t))]\bigl(x'(t) \\
&\qquad\qquad - X_{H \circ \Psi}(x(t))\bigr)
\end{aligned}
$$
이다. $[D\Psi(x(t))]$는 가역이므로 왼쪽이 $0$인 것과 오른쪽 괄호 안이 $0$인 것은 같다. (ii) (i)에 의해 $\Psi \circ \varphi$는 $\Psi(a)$에서 출발한 $I$ 위의 해이다. $\Psi(a)$에서 출발한 최대 해를 $\chi : I' \to \mathbb{R}^{2n}$이라 하면 $I \subseteq I'$이고 $\Psi \circ \varphi$는 $\chi$의 제한이다. $\chi$의 값은 모두 $\mathcal{D}'$에 있고 $\Psi^{-1}$은 연속미분가능하므로 $\Psi^{-1} \circ \chi$는 값이 $\mathcal{D}$에 있는 미분가능한 곡선이다. (i)에 의해 이것은 $a$에서 출발한 $H \circ \Psi$의 해이고, $\varphi$가 최대 해이므로 $I' \subseteq I$이다. 따라서 $I = I'$이다.

**(5)** $x \in \mathcal{D}$, $c \in \mathbb{R}^{2n}$이고 $H(y) = \langle c, y \rangle$라 하자. $x$에서 출발한 $H \circ \Psi$의 최대 해 $\varphi$는 $0$에서 $\varphi'(0) = X_{H \circ \Psi}(x)$이다. 가정에 의해 $\Psi \circ \varphi$는 $H$의 해이므로 $0$에서의 미분계수를 비교하면
$$
D\Psi(x)X_{H \circ \Psi}(x) = X_H(\Psi(x))
$$
이다. (1)의 끝에서 보았듯이 일차함수에 대한 이 등식에서 심플렉틱 조건이 나온다.

**(6)** 아래에서 $S = S(t, x)$이고 $\partial_k\Psi$는 $x$의 $k$번째 좌표에 대한 편도함수, 곧 $S$의 $k$번째 열이다.

(i) $K$는 두 번 연속미분가능한 함수의 합성과 차이다. $y(t) = \Psi(t, x(t))$로 두면 곡선을 따른 연쇄법칙과 $(\ast)$에 의해
$$
\begin{aligned}
y'(t) &= \Psi_t + Sx'(t) \\
&= S\bigl(X_R + x'(t)\bigr)
\end{aligned}
$$
이다. $\Psi_t$, $S$, $X_R$의 값은 $(t, x(t))$에서의 것이다. $t$를 고정하고 $x$의 함수로 본 $H(t, \Psi(t, x))$의 해밀턴 벡터장을 $Z(t, x)$라 하면 (마)에 의해 $SZ(t, x(t))$는 $y(t)$에서의 $H(t, \cdot)$의 해밀턴 벡터장이고, $X_K = Z - X_R$이다. 따라서 $y'(t)$에서 그 벡터장의 값을 뺀 것은
$$
\begin{aligned}
&S\bigl(x'(t) + X_R - Z\bigr) \\
&\quad = S\bigl(x'(t) - X_K(t, x(t))\bigr)
\end{aligned}
$$
이다. $S$가 가역이므로 두 방정식은 같은 말이다.

(ii) $S^T\mathbb{J}$는 가역이고 $S^T\mathbb{J}S = \mathbb{J}$, $\mathbb{J}\mathbb{J} = -I_{2n}$이므로, $(\ast)$, 곧 $\Psi_t = S\mathbb{J}\operatorname{grad} R$는 양변에 $S^T\mathbb{J}$를 곱한 $S^T\mathbb{J}\Psi_t = -\operatorname{grad} R$와 같은 말이다. 여기서 $\operatorname{grad} R$는 $x$에 대한 것이다. $-S^T\mathbb{J}\Psi_t$의 $k$번째 성분은 $-\langle \partial_k\Psi, \mathbb{J}\Psi_t \rangle$이므로, $(\ast)$는 모든 $k$에서 $\partial_kR = g_k$라는 것과 같다. 여기서
$$
g_k = \omega_0(\Psi_t, \partial_k\Psi)
$$
이고, $\Psi$가 세 번 연속미분가능하므로 $g_k$는 두 번 연속미분가능하다. [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]에 의해
$$
\begin{aligned}
&\partial_jg_k - \partial_kg_j \\
&\; = \omega_0(\partial_j\Psi_t, \partial_k\Psi) \\
&\qquad - \omega_0(\partial_k\Psi_t, \partial_j\Psi) \\
&\; = \omega_0(\partial_j\Psi_t, \partial_k\Psi) \\
&\qquad + \omega_0(\partial_j\Psi, \partial_k\Psi_t)
\end{aligned}
$$
이고, 이것은 $\omega_0(\partial_j\Psi, \partial_k\Psi)$의 $t$에 대한 편도함수이다. 심플렉틱 조건에 의해 $\omega_0(\partial_j\Psi, \partial_k\Psi)$는 $\mathbb{J}$의 $(j, k)$ 성분으로 상수이므로 이 값은 $0$이다. 곧 $t$를 고정하면 $g = (g_1, \dots, g_{2n})$은 $\mathcal{D}$ 위의 [[curl-free-vector-field|회전이 없는 벡터장]]이다. $\mathcal{D}$가 $x_0$에 대해 별 모양이라 하고
$$
\begin{aligned}
&R(t, x) \\
&\; = \int_0^1 \langle g(t, (1 - s)x_0 + sx), \\
&\qquad\qquad x - x_0 \rangle\,ds
\end{aligned}
$$
로 정하면 [[poincare-lemma|푸앵카레 보조정리]]의 (1)에 의해 모든 $k$에서 $\partial_kR = g_k$이다. [[parameter-integral-on-an-open-set|열린집합의 매개변수를 갖는 적분]]의 (2)에 의해 $t$에 대한 편도함수 $R_t$는 $g$를 $g_t$로 바꾼 같은 꼴의 적분이고, $g_t$가 연속미분가능하므로 그 항목의 (3)에 의해 $R_t$도 연속미분가능하다. $R$의 편도함수가 모두 연속미분가능하므로 $R$은 두 번 연속미분가능하다.
:::

## 예시와 반례

:::example[자리와 운동량 바꾸기]
$\Psi(q, p) = (p, -q)$는 $\mathbb{J}x$를 값으로 하는 함수이고 $\mathbb{J}$는 심플렉틱이므로 (3)에 의해 정준변환입니다. $H = \tfrac{1}{2}\lVert p \rVert^2 + W(q)$이면 $H \circ \Psi$의 값은 $\tfrac{1}{2}\lVert q \rVert^2 + W(p)$입니다. 새 좌표에서는 운동량이 하던 일을 자리가 합니다. 부호를 빼고 $(p, q)$로 바꾸면 $\{Q_1, P_1\} = -1$이 되어 정준변환이 아닙니다.
:::

:::example[진동자를 회전으로 바꾸기]
$n = 1$이고 $\nu > 0$이라 합시다. $P > 0$인 $(Q, P)$ 전체에서
$$
\begin{aligned}
\Psi(Q, P) = \Bigl(&\sqrt{2P/\nu}\,\sin Q, \\
&\sqrt{2P\nu}\,\cos Q\Bigr)
\end{aligned}
$$
라 하면 야코비 행렬식은 $\cos^2 Q + \sin^2 Q = 1$이므로 (2)에 의해 심플렉틱 조건을 만족합니다. $H(q, p) = \tfrac{1}{2}(p^2 + \nu^2q^2)$에 넣으면 $(H \circ \Psi)(Q, P) = \nu P$입니다. 이 해밀토니안의 방정식은 $Q' = \nu$, $P' = 0$이므로 해는 $Q = Q_0 + \nu t$, $P = P_0$이고, (4)의 (i)에 의해
$$
\begin{aligned}
q(t) &= \sqrt{2P_0/\nu}\,\sin(Q_0 + \nu t), \\
p(t) &= \sqrt{2P_0\nu}\,\cos(Q_0 + \nu t)
\end{aligned}
$$
가 진동자의 해입니다. $\Psi$는 $Q$에 대하여 주기가 $2\pi$이므로 단사가 아닙니다. $0 < Q < 2\pi$로 제한하면 단사이고, 상은 평면에서 $q = 0$, $p \ge 0$인 반직선을 뺀 집합입니다.
:::

:::example[함께 도는 좌표]
$c$가 실수이고 $\Psi(t, x) = \exp(ct\mathbb{J})x$라 합시다. 심플렉틱 행렬의 (7)에 의해 $t$마다 심플렉틱 조건을 만족하고, $\Psi_t = \exp(ct\mathbb{J})(c\mathbb{J}x)$이므로 $R(t, x) = \tfrac{1}{2}c\lVert x \rVert^2$이 $(\ast)$를 만족합니다. 이 변환은 노름을 바꾸지 않습니다. $H(y) = \tfrac{1}{2}c\lVert y \rVert^2$이면 $K = 0$이고 $x$는 상수입니다. 함께 도는 좌표에서는 진동자가 멈추어 보입니다.
:::

:::counterexample[두 배로 늘리는 사상]
$\Psi(x) = 2x$이면 $\{Q_1, P_1\} = 4$이므로 심플렉틱 조건을 만족하지 않습니다. 그래도 방정식의 꼴이 망가지는 것은 아닙니다. $x$가 $\tfrac{1}{4}(H \circ \Psi)$의 해이면 $\Psi \circ x$는 $H$의 해입니다. 해밀토니안에 변수를 바꾸어 넣는 것만으로는 부족하고 상수 $\tfrac{1}{4}$을 곱해야 합니다. 정준변환은 이런 상수가 필요 없는 변환입니다.
:::

:::counterexample[해밀토니안 하나만 지키는 사상]
$n = 2$이고 $\Psi(q_1, q_2, p_1, p_2) = (q_1, 2q_2, p_1, p_2)$라 합시다. $H = \tfrac{1}{2}p_1^2$이면 $H \circ \Psi$도 $\tfrac{1}{2}p_1^2$이고, 해 $(a_1 + b_1t, a_2, b_1, b_2)$는 해 $(a_1 + b_1t, 2a_2, b_1, b_2)$로 옮겨집니다. 그러나 $\{Q_2, P_2\} = 2$이므로 정준변환이 아닙니다. (5)의 가정에서 "모든 $H$"를 "어떤 $H$"로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[n = 1 일 때 (q, p) 를 (−q, p) 로 보내는 사상은 정준변환인가?]
행렬식이 $-1$이므로 아닙니다. $\tfrac{1}{2}(p^2 + q^2)$은 이 사상으로 바뀌지 않지만, 시계 방향으로 도는 해는 반시계 방향으로 도는 곡선으로 옮겨집니다. 그 곡선은 해를 시각을 뒤집어 따라간 것이고 해밀턴 방정식의 해가 아닙니다. 원점의 상수해만 예외입니다.
:::

:::check[n = 1 일 때 (q, p) 를 (q, p + q²) 으로 보내는 사상과 (q, p + p²) 으로 보내는 사상은 심플렉틱 조건을 만족하는가?]
첫째 사상의 야코비 행렬식은 $1$이므로 만족합니다. 전단사이므로 정준변환이기도 합니다. 둘째 사상의 행렬식은 $1 + 2p$이고 $p = 0$에서만 $1$이므로 만족하지 않습니다. 심플렉틱 조건은 모든 점에서 확인해야 합니다.
:::
