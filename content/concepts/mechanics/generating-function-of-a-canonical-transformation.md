---
title: 점변환과 생성함수
title_en: Point Transformations and Generating Functions of Canonical Transformations
aliases: [정준변환의 생성함수, 모함수, 점변환, 여접올림, generating function of a canonical transformation, point transformation, cotangent lift]
kind: theorem
field: mechanics
msc: ["70H15", "53D22"]
level: undergrad
summary: 자리의 좌표변환은 운동량을 야코비 행렬의 전치의 역으로 옮기면 정준변환이 된다. 더 일반으로 옛 자리와 새 운동량의 함수 하나를 두 방향으로 미분하면 정준변환을 얻고, 비퇴화 조건이 있는 점의 둘레에서는 거꾸로 정준변환이 그런 함수에서 나온다. 함수가 시각에 의존하면 새 해밀토니안에 시각에 대한 편도함수가 더해진다.
requires: [canonical-transformation, symplectic-matrix, hamiltonian-system-in-phase-space, open-set-in-metric-space, open-ball, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, continuously-differentiable-map, jacobian-matrix, chain-rule-for-total-derivative, chain-rule-along-a-curve, transpose, invertible-matrix, determinant, self-adjoint-map, diffeomorphism-of-open-sets, inverse-function-theorem, k-times-differentiable-inverse-function-theorem, injective-surjective-bijective, symmetry-of-mixed-partial-derivatives, curl-free-vector-field, poincare-lemma, star-shaped-open-set-in-rn, hessian-matrix, vector-fields-and-forms, interval, smooth-map-on-a-subset, cosine-and-sine, derivatives-of-cosine-and-sine]
proof: full
sources:
  - ref: zubelevich-integral-invariants
    loc: "11.1절, 식 (36)–(40), Corollary 3, p.20; 11.2절, Definition 4, 식 (41)–(45), p.21; Remark 4, Remark 5, p.22"
    checked: original
    note: "출처는 생성함수를 1-형식의 등식으로 정의하고 옛 자리와 새 자리의 함수, 옛 자리와 새 운동량의 함수를 차례로 다룬다. 여기서는 옛 자리와 새 운동량의 함수를 먼저 다루고, 심플렉틱 조건을 블록 행렬의 곱으로 확인한다. 예시 '항등변환과 그 가까이'의 첫 함수는 출처의 Remark 5 에 있다. (6)의 새 해밀토니안의 식은 출처의 식 (44)이다. 출처는 옛 자리와 새 자리의 함수에 정준 치환을 합성해 옛 자리와 새 운동량의 함수로 넘어가며, 그 치환은 반례 '옛 자리와 새 운동량으로는 적을 수 없는 변환'의 변환과 같은 꼴이다."
  - ref: cannas-symplectic-geometry
    loc: "1.3절, Proposition 1.3, Corollary 1.4, p.9; 1.3절 끝, p.10; 2.5절 Generating Functions, pp.21–22"
    checked: original
    note: "출처는 다양체의 여접다발 위에서 옛 자리와 새 자리의 함수를 다루고, 음함수 정리로 국소적으로 사상을 얻는다. (1)의 (i)은 출처의 Corollary 1.4, (ii)에서 c 가 함수의 그래디언트인 경우는 p.10 의 사상 (x, ξ + dh)이다."
  - ref: brauner-analytical-mechanics
    loc: "문제 6.2, p.121; 문제 6.6, p.122; A.7절의 두 풀이, 식 (A.146), p.256; 식 (A.153), p.257"
    checked: original
    note: "출처는 자유도가 하나일 때 새 자리를 옛 자리만의 함수로 정하면 새 운동량으로 무엇이 허용되는지를 문제로 묻는다. (1)의 두 사상을 합성한 것이 이런 변환이다. 풀이의 답은 옛 운동량을 f 의 도함수로 나누고 자리만의 함수를 더한 것이다. 문제 6.6 은 자기장이 있으면 벡터퍼텐셜을 뺀 운동량의 성분끼리의 괄호가 0 이 아님을 보이는데, 확인 질문 '(1)의 (ii)에서 n = 1 이면 어떤 c 가 허용되는가? n = 2 이고 c(q) = (−q₂, q₁) 이면 어떤가?'의 답과 같은 일이다."
  - ref: dunajski-integrable-systems
    loc: "1.2절, p.8; 5.1절, 문제 2, p.76"
    checked: original
    note: "출처는 옛 자리와 새 운동량의 함수로 정준변환을 만드는 식과 새 해밀토니안의 식을 증명 없이 적는다((2), (6)). 문제 2 는 예시 '항등변환과 그 가까이'의 첫 함수가 만드는 변환을 묻고, 회전의 생성함수가 모든 각에서 정의되는지도 묻는다. 뒤의 것은 반례 '옛 자리와 새 운동량으로는 적을 수 없는 변환'과 같은 발상이다."
  - ref: teschl-ode-dynamical-systems
    loc: "8.4절, 식 (8.57)–(8.69), pp.243–244; 문제 8.16, 8.17, p.246"
    checked: original
    note: "출처는 두 작용 적분의 피적분함수가 전미분만큼 다르다는 데서 생성함수를 끌어내고, 옛 자리와 새 자리의 함수((5)), 옛 자리와 새 운동량의 함수((2))를 다룬다. 문제 8.17 의 함수는 예시 '진동자의 회전 좌표'의 함수와 같다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호·수치 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$, $k$는 자연수이다. 심플렉틱 조건과 정준변환은 [[canonical-transformation|정준변환]], $\mathbb{J}$와 해밀턴 방정식은 [[hamiltonian-system-in-phase-space|자리–운동량 공간의 해밀턴계]]의 것이다. $\mathbb{R}^{2n}$의 원소를 $\mathbb{R}^n$의 원소 둘로 나누어 $(q, p)$, $(q, P)$, $(Q, P)$처럼 쓴다. 함수 $S$를 $q$로 미분한 편도함수를 성분으로 하는 사상을 $S_q$로 쓰고 다른 변수에서도 같다. $S$가 두 번 [[k-times-continuously-differentiable|연속미분가능]]할 때 $S_{qP}$는 $S_q$의 $i$번째 성분을 $P_j$로 미분한 것이 $(i, j)$ 성분인 $n \times n$ 행렬이다. $S_{qq}$, $S_{Pq}$, $S_{PP}$, $S_{qQ}$도 같은 방식이고, $S_{Pq} = (S_{qP})^T$이다. 다음이 성립한다.

1. (점변환) $V$, $V'$이 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이라 하고, $q \in V$, $p \in \mathbb{R}^n$인 $(q, p)$ 전체의 집합을 $V_*$, $V'$으로 같은 방법으로 만든 집합을 $V'_*$이라 하자.
   - (i) $\psi : V \to V'$이 $k + 1$번 연속미분가능한 [[diffeomorphism-of-open-sets|미분동형]]이면
     $$
     \begin{aligned}
     &\Psi(q, p) \\
     &\; = \bigl(\psi(q),\ ([D\psi(q)]^T)^{-1}p\bigr)
     \end{aligned}
     $$
     로 정한 $\Psi$는 $V_*$에서 $V'_*$으로의 $k$번 연속미분가능한 정준변환이다.
   - (ii) $c : V \to \mathbb{R}^n$이 $k$번 연속미분가능하면, $\Psi(q, p) = (q, p + c(q))$로 정한 전단사 $\Psi : V_* \to V_*$이 정준변환인 것은 정확히 모든 $q \in V$에서 $[Dc(q)]$가 [[self-adjoint-map|대칭행렬]]일 때이다.
2. (생성함수) $\mathcal{N}$이 $\mathbb{R}^{2n}$의 열린집합이고 $S : \mathcal{N} \to \mathbb{R}$, $(q, P)$에서의 값이 $S(q, P)$인 함수가 $k + 1$번 연속미분가능하며 모든 점에서 $\det S_{qP} \ne 0$이라 하자.
   $$
   \begin{aligned}
   A(q, P) &= (q,\ S_q(q, P)), \\
   B(q, P) &= (S_P(q, P),\ P)
   \end{aligned}
   $$
   로 $A, B : \mathcal{N} \to \mathbb{R}^{2n}$을 정한다. $A$가 단사이면 $A(\mathcal{N})$은 열린집합이고, $x \in A(\mathcal{N})$에서의 값이 $B(A^{-1}(x))$인 $\Psi : A(\mathcal{N}) \to \mathbb{R}^{2n}$은 $k$번 연속미분가능하며 심플렉틱 조건을 만족한다. 곧 $(Q, P) = \Psi(q, p)$이면
   $$
   \begin{aligned}
   p &= S_q(q, P), \\
   Q &= S_P(q, P)
   \end{aligned}
   $$
   이다. $B$도 단사이면 $\Psi$는 $A(\mathcal{N})$에서 $B(\mathcal{N})$으로의 정준변환이다. 이때 $S$를 $\Psi$의 **생성함수**(generating function)라 한다.
3. (국소) $\mathcal{N}$이 $\mathbb{R}^{2n}$의 열린집합이고 $S : \mathcal{N} \to \mathbb{R}$가 $k + 1$번 연속미분가능하며 $z_0 \in \mathcal{N}$에서 $\det S_{qP}(z_0) \ne 0$이면, $z_0 \in \mathcal{N}_0 \subseteq \mathcal{N}$인 열린집합 $\mathcal{N}_0$이 있어 $S|_{\mathcal{N}_0}$은 $k$번 연속미분가능한 정준변환의 생성함수이다. $S$가 [[smooth-map-on-a-subset|매끄러우면]] 그 정준변환도 매끄럽다.
4. (거꾸로) $\mathcal{D}$가 $\mathbb{R}^{2n}$의 열린집합이고 $\Psi = (Q, P) : \mathcal{D} \to \mathbb{R}^{2n}$이 $k$번 연속미분가능하며 심플렉틱 조건을 만족한다고 하자. $x_0 \in \mathcal{D}$에서 $P$를 $p$로 미분한 $n \times n$ 행렬 $P_p(x_0)$이 가역이면, $x_0 \in \mathcal{D}_0 \subseteq \mathcal{D}$인 열린집합 $\mathcal{D}_0$과 [[open-ball|열린 공]] $\mathcal{N}_0$과 $k + 1$번 연속미분가능한 $S : \mathcal{N}_0 \to \mathbb{R}$가 있어, $\Psi|_{\mathcal{D}_0}$은 $S$를 생성함수로 하는 정준변환이다. $\mathcal{N}_0$ 위의 이런 $S$는 상수를 더하는 것을 빼면 하나뿐이다.
5. (옛 자리와 새 자리의 함수) $\mathcal{N}$이 $\mathbb{R}^{2n}$의 열린집합이고 $S : \mathcal{N} \to \mathbb{R}$, $(q, Q)$에서의 값이 $S(q, Q)$인 함수가 $k + 1$번 연속미분가능하며 모든 점에서 $\det S_{qQ} \ne 0$이라 하자. $A(q, Q) = (q, S_q(q, Q))$와 $B(q, Q) = (Q, -S_Q(q, Q))$가 단사이면 $A(\mathcal{N})$, $B(\mathcal{N})$은 열린집합이고, $x \in A(\mathcal{N})$에서의 값이 $B(A^{-1}(x))$인 함수는 $A(\mathcal{N})$에서 $B(\mathcal{N})$으로의 $k$번 연속미분가능한 정준변환이다. 이때는
   $$
   \begin{aligned}
   p &= S_q(q, Q), \\
   P &= -S_Q(q, Q)
   \end{aligned}
   $$
   이다.
6. (시각에 의존하는 생성함수) $\mathcal{N}$, $\mathcal{W}$, $\mathcal{W}'$이 $\mathbb{R}^{1+2n}$의 열린집합이고 $S : \mathcal{N} \to \mathbb{R}$, $H : \mathcal{W} \to \mathbb{R}$, $K : \mathcal{W}' \to \mathbb{R}$가 두 번 연속미분가능하다고 하자. $S$의 변수는 $(t, q, P)$이고 모든 점에서 $\det S_{qP} \ne 0$이다. 모든 $(t, q, P) \in \mathcal{N}$에서 $(t, q, S_q) \in \mathcal{W}$, $(t, S_P, P) \in \mathcal{W}'$이고
   $$
   \begin{aligned}
   &K(t, S_P, P) \\
   &\quad = H(t, q, S_q) + S_t \qquad (\ast)
   \end{aligned}
   $$
   라 하자. 여기서 $S$의 편도함수는 $(t, q, P)$에서의 값이다. $I$가 [[interval|구간]]이고 $q, P : I \to \mathbb{R}^n$이 미분가능하며 모든 $t \in I$에서 $(t, q(t), P(t)) \in \mathcal{N}$일 때
   $$
   \begin{aligned}
   p(t) &= S_q(t, q(t), P(t)), \\
   Q(t) &= S_P(t, q(t), P(t))
   \end{aligned}
   $$
   로 두면, $(q, p)$가 $H$의 해밀턴 방정식의 해인 것은 정확히 $(Q, P)$가 $K$의 해밀턴 방정식의 해일 때이다. $S$가 세 번 연속미분가능하고 $(t, q, P)$를 $(t, S_P, P)$로 보내는 사상이 단사이면, 주어진 $H$에 대하여 $(\ast)$를 만족하는 $K$가 그 상 위에 정확히 하나 있다.
:::

:::english
Let $n$, $k$ be natural numbers. The symplectic condition, canonical transformations, the matrix $\mathbb{J}$ and Hamilton's equations are as defined earlier. We split elements of $\mathbb{R}^{2n}$ into two elements of $\mathbb{R}^n$ and write $(q, p)$, $(q, P)$, $(Q, P)$, and so on. We write $S_q$ for the map whose components are the partial derivatives of a function $S$ with respect to $q$, and similarly for the other variables. If $S$ is twice continuously differentiable, $S_{qP}$ is the $n \times n$ matrix whose $(i, j)$ entry is the derivative of the $i$-th component of $S_q$ with respect to $P_j$. The matrices $S_{qq}$, $S_{Pq}$, $S_{PP}$, $S_{qQ}$ are defined in the same way, and $S_{Pq} = (S_{qP})^T$. The following hold.

1. (Point transformations) Let $V$, $V'$ be open subsets of $\mathbb{R}^n$, let $V_*$ be the set of all $(q, p)$ with $q \in V$, $p \in \mathbb{R}^n$, and let $V'_*$ be the set made from $V'$ in the same way.
   - (i) If $\psi : V \to V'$ is a $k + 1$ times continuously differentiable diffeomorphism, then $\Psi$ defined by
     $$
     \begin{aligned}
     &\Psi(q, p) \\
     &\; = \bigl(\psi(q),\ ([D\psi(q)]^T)^{-1}p\bigr)
     \end{aligned}
     $$
     is a $k$ times continuously differentiable canonical transformation from $V_*$ to $V'_*$.
   - (ii) If $c : V \to \mathbb{R}^n$ is $k$ times continuously differentiable, then the bijection $\Psi : V_* \to V_*$ defined by $\Psi(q, p) = (q, p + c(q))$ is a canonical transformation if and only if $[Dc(q)]$ is symmetric for every $q \in V$.
2. (Generating functions) Let $\mathcal{N}$ be an open subset of $\mathbb{R}^{2n}$, and let $S : \mathcal{N} \to \mathbb{R}$, with value $S(q, P)$ at $(q, P)$, be $k + 1$ times continuously differentiable with $\det S_{qP} \ne 0$ everywhere. Define $A, B : \mathcal{N} \to \mathbb{R}^{2n}$ by
   $$
   \begin{aligned}
   A(q, P) &= (q,\ S_q(q, P)), \\
   B(q, P) &= (S_P(q, P),\ P).
   \end{aligned}
   $$
   If $A$ is injective, then $A(\mathcal{N})$ is open, and $\Psi : A(\mathcal{N}) \to \mathbb{R}^{2n}$ with value $B(A^{-1}(x))$ at $x$ is $k$ times continuously differentiable and satisfies the symplectic condition. That is, if $(Q, P) = \Psi(q, p)$, then
   $$
   \begin{aligned}
   p &= S_q(q, P), \\
   Q &= S_P(q, P).
   \end{aligned}
   $$
   If $B$ is injective as well, then $\Psi$ is a canonical transformation from $A(\mathcal{N})$ to $B(\mathcal{N})$. In this case $S$ is called a **generating function** of $\Psi$.
3. (Local version) Let $\mathcal{N}$ be an open subset of $\mathbb{R}^{2n}$, let $S : \mathcal{N} \to \mathbb{R}$ be $k + 1$ times continuously differentiable, and let $\det S_{qP}(z_0) \ne 0$ at $z_0 \in \mathcal{N}$. Then there is an open set $\mathcal{N}_0$ with $z_0 \in \mathcal{N}_0 \subseteq \mathcal{N}$ such that $S|_{\mathcal{N}_0}$ is a generating function of a $k$ times continuously differentiable canonical transformation. If $S$ is smooth, so is that canonical transformation.
4. (Converse) Let $\mathcal{D}$ be an open subset of $\mathbb{R}^{2n}$, and let $\Psi = (Q, P) : \mathcal{D} \to \mathbb{R}^{2n}$ be $k$ times continuously differentiable and satisfy the symplectic condition. If at $x_0 \in \mathcal{D}$ the $n \times n$ matrix $P_p(x_0)$ of derivatives of $P$ with respect to $p$ is invertible, then there are an open set $\mathcal{D}_0$ with $x_0 \in \mathcal{D}_0 \subseteq \mathcal{D}$, an open ball $\mathcal{N}_0$, and a $k + 1$ times continuously differentiable $S : \mathcal{N}_0 \to \mathbb{R}$ such that $\Psi|_{\mathcal{D}_0}$ is a canonical transformation with generating function $S$. Such an $S$ on $\mathcal{N}_0$ is unique up to an additive constant.
5. (Functions of old and new positions) Let $\mathcal{N}$ be an open subset of $\mathbb{R}^{2n}$, and let $S : \mathcal{N} \to \mathbb{R}$, with value $S(q, Q)$ at $(q, Q)$, be $k + 1$ times continuously differentiable with $\det S_{qQ} \ne 0$ everywhere. If $A(q, Q) = (q, S_q(q, Q))$ and $B(q, Q) = (Q, -S_Q(q, Q))$ are injective, then $A(\mathcal{N})$ and $B(\mathcal{N})$ are open, and the function with value $B(A^{-1}(x))$ at $x \in A(\mathcal{N})$ is a $k$ times continuously differentiable canonical transformation from $A(\mathcal{N})$ to $B(\mathcal{N})$. In this case
   $$
   \begin{aligned}
   p &= S_q(q, Q), \\
   P &= -S_Q(q, Q).
   \end{aligned}
   $$
6. (Time-dependent generating functions) Let $\mathcal{N}$, $\mathcal{W}$, $\mathcal{W}'$ be open subsets of $\mathbb{R}^{1+2n}$, and let $S : \mathcal{N} \to \mathbb{R}$, $H : \mathcal{W} \to \mathbb{R}$, $K : \mathcal{W}' \to \mathbb{R}$ be twice continuously differentiable. The variables of $S$ are $(t, q, P)$, and $\det S_{qP} \ne 0$ everywhere. Suppose that for all $(t, q, P) \in \mathcal{N}$ we have $(t, q, S_q) \in \mathcal{W}$, $(t, S_P, P) \in \mathcal{W}'$ and
   $$
   \begin{aligned}
   &K(t, S_P, P) \\
   &\quad = H(t, q, S_q) + S_t. \qquad (\ast)
   \end{aligned}
   $$
   Here the partial derivatives of $S$ are evaluated at $(t, q, P)$. If $I$ is an interval, $q, P : I \to \mathbb{R}^n$ are differentiable and $(t, q(t), P(t)) \in \mathcal{N}$ for all $t \in I$, then with
   $$
   \begin{aligned}
   p(t) &= S_q(t, q(t), P(t)), \\
   Q(t) &= S_P(t, q(t), P(t))
   \end{aligned}
   $$
   the curve $(q, p)$ solves Hamilton's equations for $H$ if and only if $(Q, P)$ solves Hamilton's equations for $K$. If $S$ is three times continuously differentiable and the map sending $(t, q, P)$ to $(t, S_P, P)$ is injective, then for a given $H$ there is exactly one $K$ on its image satisfying $(\ast)$.
:::

## 직관

옷본 한 장이 있으면 앞판과 뒤판을 따로 그리지 않아도 됩니다. 옷본에서 두 판을 베껴 내면 이음매가 저절로 맞습니다. 생성함수도 이런 옷본입니다. 정준변환은 성분이 $2n$개인데 아무 함수나 $2n$개를 적어서는 심플렉틱 조건을 맞추기 어렵습니다. 함수 $S$ 하나를 적고 한쪽 변수로 미분해 $p$를, 다른 쪽 변수로 미분해 $Q$를 만들면 조건이 저절로 맞습니다. 두 번 미분하는 순서를 바꾸어도 된다는 사실이 이음매입니다.

여기의 생성함수는 수열을 계수로 하는 멱급수인 생성함수나 확률변수의 생성함수와 이름만 같습니다. $S$의 변수가 옛 좌표 반과 새 좌표 반이라는 점도 눈여겨볼 만합니다. $p = S_q(q, P)$는 $P$에 대한 방정식이고, 이것을 풀어야 비로소 $\Psi$가 나옵니다. $\det S_{qP} \ne 0$은 이 방정식을 가까이에서 풀 수 있게 하는 조건입니다. 멀리 떨어진 곳까지 하나로 풀린다는 보장은 없어서 (3)은 한 점의 둘레에서만 말합니다.

(1)은 자리의 좌표만 바꾸는 경우입니다. [[coordinate-invariance-of-lagrange-equations|라그랑주 방정식의 좌표 불변성]]에서 속도는 $D\psi(q)$로 옮겨졌습니다. 운동량은 속도와 짝지어 $\langle p, v \rangle$를 만드는 양이므로, 이 값이 그대로이려면 전치의 역으로 옮겨져야 합니다.

(6)에서 $K$가 간단해지도록 $S$를 고르는 것이 정준변환을 쓰는 까닭입니다. 가장 간단한 것은 $K = 0$이고, 그때 $S$가 만족해야 하는 식이 해밀턴–야코비 방정식입니다.

## 증명

:::idea
$[DA]$와 $[DB]$를 블록으로 적으면 $[DA]^T\mathbb{J}[DA]$와 $[DB]^T\mathbb{J}[DB]$가 같은 행렬이다. 따라서 $B \circ A^{-1}$의 야코비 행렬은 심플렉틱이다. (4)는 같은 계산을 거꾸로 읽어 회전이 없는 벡터장을 얻는다.
:::

:::hint
$b = S_{qP}$라 하면 두 행렬은 모두 $\begin{pmatrix} O & b \\ -b^T & O \end{pmatrix}$이다.
:::

:::hint
(5)는 (2)에서 만든 사상에 $\mathbb{J}$를 이어 붙인 것이다.
:::

:::hint
(6)은 $(\ast)$를 $q$와 $P$로 각각 미분하고, $p(t)$와 $Q(t)$를 $t$로 미분해 견준다.
:::

:::proof
$n \times n$ 블록 $a$, $b$, $c$, $d$로 된 $2n \times 2n$ 행렬 $M = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$에서 블록끼리 곱하면
$$
\begin{aligned}
&M^T\mathbb{J}M = \\
&\begin{pmatrix} a^Tc - c^Ta & a^Td - c^Tb \\ b^Tc - d^Ta & b^Td - d^Tb \end{pmatrix} \qquad (1)
\end{aligned}
$$
이다.

**(1)** (i) $D\psi(q)$는 모두 가역이고(열린집합 사이의 미분동형의 (1)), $([D\psi(q)]^T)^{-1}$의 성분은 $k$번 연속미분가능하므로([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (8)) $\Psi$는 $k$번 연속미분가능하다. $(Q, P) \in V'_*$일 때 $\Psi(q, p) = (Q, P)$인 $(q, p) \in V_*$은 $q = \psi^{-1}(Q)$, $p = [D\psi(q)]^TP$ 하나뿐이므로 $\Psi$는 전단사이다. $a = [D\psi(q)]$라 하고 $w = (a^T)^{-1}p$, 곧 $\Psi(q, p) = (\psi(q), w)$로 쓰면
$$
[D\Psi(q, p)] = \begin{pmatrix} a & O \\ c & (a^T)^{-1} \end{pmatrix}
$$
이다. $c$는 $w$를 $q$로 미분한 행렬이다. $a^Tw = p$의 $i$번째 성분 $\sum_{l=1}^{n} \partial_i\psi_l(q)w_l = p_i$를 $q_j$로 미분하면
$$
\begin{aligned}
&(a^Tc)_{ij} \\
&\; = -\sum_{l=1}^{n} \partial_j\partial_i\psi_l(q)\,w_l
\end{aligned}
$$
이고, $\psi$가 두 번 연속미분가능하므로 [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]에 의해 $a^Tc$는 대칭이다. $a^T(a^T)^{-1} = I_n$이고 오른쪽 위 블록이 $O$이므로 [[symplectic-matrix|심플렉틱 행렬]]의 (3)에 의해 $[D\Psi(q, p)]$는 심플렉틱이다.

(ii) $[D\Psi(q, p)] = \begin{pmatrix} I_n & O \\ [Dc(q)] & I_n \end{pmatrix}$이고, 심플렉틱 행렬의 (3)에 의해 이것이 심플렉틱인 것은 정확히 $[Dc(q)]$가 대칭일 때이다.

**(2)** $b = S_{qP}$로 쓴다. $S$가 $k + 1$번 연속미분가능하므로 $A$, $B$는 $k$번 연속미분가능하고
$$
\begin{aligned}
[DA] &= \begin{pmatrix} I_n & O \\ S_{qq} & b \end{pmatrix}, \\
[DB] &= \begin{pmatrix} b^T & S_{PP} \\ O & I_n \end{pmatrix}
\end{aligned} \qquad (2)
$$
이다. 두 행렬식은 모두 $\det b \ne 0$이다. $S_{qq}$와 $S_{PP}$는 대칭이므로 식 (1)에 넣으면
$$
\begin{aligned}
&[DA]^T\mathbb{J}[DA] = [DB]^T\mathbb{J}[DB] \\
&\quad = \begin{pmatrix} O & b \\ -b^T & O \end{pmatrix} \qquad (3)
\end{aligned}
$$
이다. $A$가 단사이면 열린집합 사이의 미분동형의 (2)의 (i)에 의해 $A(\mathcal{N})$은 열린집합이고 $A : \mathcal{N} \to A(\mathcal{N})$은 $k$번 연속미분가능한 미분동형이다. 따라서 $\Psi = B \circ A^{-1}$은 $k$번 연속미분가능하고, $z = A^{-1}(x)$에서 $[D\Psi(x)] = [DB(z)][DA(z)]^{-1}$이다. 식 (3)의 첫 등식의 왼쪽에 $([DA]^{-1})^T$, 오른쪽에 $[DA]^{-1}$을 곱하면 $[D\Psi(x)]^T\mathbb{J}[D\Psi(x)] = \mathbb{J}$이다. $(q, p) = A(z)$, $(Q, P) = B(z)$라는 것이 두 식 $p = S_q$, $Q = S_P$이다. $B$도 단사이면 $\Psi$는 단사이고 그 상은 $B(\mathcal{N})$이므로 정준변환의 (2)의 (i)에 의해 정준변환이다.

**(3)** 식 (2)에서 $[DA(z_0)]$과 $[DB(z_0)]$은 가역이다. [[inverse-function-theorem|다변수 역함수 정리]]의 (1)을 $A$와 $B$에 각각 써서 $z_0$을 품고 $A$가 단사인 열린집합과 $z_0$을 품고 $B$가 단사인 열린집합을 얻는다. 그 정리의 (2)에 의해 앞의 집합에서는 $[DA]$가 가역, 곧 $\det S_{qP} \ne 0$이다. 두 집합의 교집합을 $\mathcal{N}_0$이라 하고 (2)를 쓴다. $S$가 매끄러우면 모든 $k$에서 그렇다.

**(4)** $x_0 = (q_0, p_0)$이고 $C(q, p) = (q, P(q, p))$라 하자. $[DC(x_0)] = \begin{pmatrix} I_n & O \\ P_q & P_p \end{pmatrix}$는 가역이다. 다변수 역함수 정리의 (1)과 [[k-times-differentiable-inverse-function-theorem|k번 연속미분가능한 역함수 정리]]에 의해, $x_0$을 품고 $C$가 단사이며 $DC$가 가역인 열린집합이 있고, 그 상은 $C(x_0)$을 품는 열린집합이며 역함수는 $k$번 연속미분가능하다. $\Psi$의 야코비 행렬도 가역이므로 이 열린집합을 더 작게 잡아 $\Psi$도 단사라 해도 된다. 그 상에 포함되고 $C(x_0)$을 중심으로 하는 열린 공 $\mathcal{N}_0$을 잡고, 역함수로 옮긴 열린집합을 $\mathcal{D}_0$, $\mathcal{N}_0$ 위의 역함수를 $A$라 하자. $A(q, P)$의 첫 성분은 $q$이므로
$$
A(q, P) = (q, g(q, P))
$$
로 쓸 수 있고, $B = \Psi \circ A$는
$$
B(q, P) = (h(q, P), P)
$$
꼴이다. $g$, $h$는 $k$번 연속미분가능하다. 심플렉틱 조건에 의해 $[DB]^T\mathbb{J}[DB] = [DA]^T\mathbb{J}[DA]$이고,
$$
\begin{aligned}
[DA] &= \begin{pmatrix} I_n & O \\ g_q & g_P \end{pmatrix}, \\
[DB] &= \begin{pmatrix} h_q & h_P \\ O & I_n \end{pmatrix}
\end{aligned}
$$
이므로 식 (1)에 의해
$$
\begin{aligned}
&\begin{pmatrix} g_q - (g_q)^T & g_P \\ -(g_P)^T & O \end{pmatrix} \\
&\; = \begin{pmatrix} O & (h_q)^T \\ -h_q & (h_P)^T - h_P \end{pmatrix}
\end{aligned}
$$
이다. 곧 $g_q$와 $h_P$는 대칭이고 $g_P = (h_q)^T$이다. 이것은 $\mathcal{N}_0$ 위의 벡터장 $(g, h)$의 야코비 행렬이 대칭이라는 말, 곧 $(g, h)$가 [[curl-free-vector-field|회전이 없는 벡터장]]이라는 말이다. 열린 공은 별 모양이므로([[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]]의 (1)) [[poincare-lemma|푸앵카레 보조정리]]의 (1)에 의해 $S_q = g$, $S_P = h$인 $S : \mathcal{N}_0 \to \mathbb{R}$가 있다. 편도함수가 $k$번 연속미분가능하므로 $S$는 $k + 1$번 연속미분가능하다. $A$는 가역인 $DC$를 갖는 미분동형의 역함수이므로 $\det S_{qP} = \det g_P = \det\,[DA] \ne 0$이고, $A(q, P) = (q, S_q)$와 $B(q, P) = (S_P, P)$는 단사이며 $\Psi|_{\mathcal{D}_0} = B \circ A^{-1}$이다. 따라서 $S$는 $\Psi|_{\mathcal{D}_0}$의 생성함수이다.

$\tilde{S}$도 $\mathcal{N}_0$ 위의 $\Psi|_{\mathcal{D}_0}$의 생성함수라 하자. $(q, P) \in \mathcal{N}_0$이고 $\tilde{p} = \tilde{S}_q(q, P)$이면 $(q, \tilde{p}) \in \mathcal{D}_0$이고 그 $\Psi$의 값의 둘째 성분이 $P$이다. 곧 $C(q, \tilde{p}) = (q, P)$이고 $C$가 $\mathcal{D}_0$에서 단사이므로 $\tilde{p} = g(q, P)$이다. 이때 $\tilde{S}_P(q, P)$는 $\Psi(q, \tilde{p})$의 첫 성분 $h(q, P)$이다. 따라서 $\tilde{S}$와 $S$는 같은 벡터장 $(g, h)$의 퍼텐셜이고, 푸앵카레 보조정리의 (3)에 의해 상수만큼 다르다.

**(5)** 둘째 변수의 이름만 바꾸어 (2)를 $S$에 쓰면, $A(\mathcal{N})$에서 $(q, S_q)$를 $(S_Q, Q)$로 보내는 $k$번 연속미분가능한 정준변환 $\Psi_1$을 얻는다. $(S_Q, Q)$가 $z$마다 다르다는 것은 $B$가 단사라는 것에서 나온다. $(q, S_q)$를 $B(q, Q)$로 보내는 함수는 $\Psi_1$에 $\mathbb{J}(u, v) = (v, -u)$를 합성한 것이다. $\mathbb{J}$는 심플렉틱이므로 정준변환의 (3)에 의해 이 합성은 $A(\mathcal{N})$에서 $B(\mathcal{N})$으로의 정준변환이고, $B(\mathcal{N})$은 열린집합 $\Psi_1(A(\mathcal{N}))$의 $\mathbb{J}$에 의한 상이므로 열린집합이다.

**(6)** $S$의 편도함수는 $(t, q, P)$에서, $H$의 편도함수는 $(t, q, S_q)$에서, $K$의 편도함수는 $(t, S_P, P)$에서의 값이다. $(\ast)$의 두 변을 $q$와 $P$로 미분하면 [[chain-rule-for-total-derivative|연쇄법칙]]의 (5)에 의해
$$
\begin{aligned}
S_{qP}K_Q &= H_q + S_{qq}H_p + S_{tq}, \\
S_{PP}K_Q + K_P &= S_{Pq}H_p + S_{tP}
\end{aligned}
$$
이다. $S_{tq}$와 $S_{tP}$는 $S_t$를 $q$와 $P$로 미분한 편도함수를 성분으로 하는 벡터이다. 한편 $p(t)$와 $Q(t)$는 미분가능하고 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]에 의해
$$
\begin{aligned}
p' &= S_{tq} + S_{qq}q' + S_{qP}P', \\
Q' &= S_{tP} + S_{Pq}q' + S_{PP}P'
\end{aligned}
$$
이다. 두 쌍을 견주면
$$
\begin{aligned}
p' + H_q &= S_{qq}(q' - H_p) \\
&\quad + S_{qP}(P' + K_Q), \\
Q' - K_P &= S_{Pq}(q' - H_p) \\
&\quad + S_{PP}(P' + K_Q)
\end{aligned} \qquad (4)
$$
이다. $(q, p)$가 $H$의 해이면 식 (4)의 첫 식에서 $S_{qP}(P' + K_Q) = 0$이고 $S_{qP}$가 가역이므로 $P' = -K_Q$이며, 둘째 식에서 $Q' = K_P$이다. $(Q, P)$가 $K$의 해이면 둘째 식에서 $S_{Pq}(q' - H_p) = 0$이고 $S_{Pq}$가 가역이므로 $q' = H_p$이며, 첫 식에서 $p' = -H_q$이다.

끝으로 $S$가 세 번 연속미분가능하고 $\Theta(t, q, P) = (t, S_P, P)$가 단사라 하자. $[D\Theta]$의 행렬식은 $(q, P)$에 대한 블록의 행렬식, 곧 $\det S_{Pq} \ne 0$이므로 $\Theta$는 열린집합인 그 상으로의 두 번 연속미분가능한 미분동형이다. $(\ast)$를 만족하는 함수는 $(\ast)$의 오른쪽에 $\Theta^{-1}$을 합성한 것 하나뿐이고, $S_q$와 $S_t$가 두 번 연속미분가능하므로 이 함수도 그렇다.
:::

## 예시와 반례

:::example[항등변환과 그 가까이]
$S(q, P) = \langle q, P \rangle$이면 $p = P$, $Q = q$이므로 항등변환입니다. $F(q, P)$가 두 번 연속미분가능하고 $\varepsilon$이 실수일 때 $S = \langle q, P \rangle + \varepsilon F(q, P)$이면
$$
\begin{aligned}
p &= P + \varepsilon F_q(q, P), \\
Q &= q + \varepsilon F_P(q, P)
\end{aligned}
$$
입니다. $\varepsilon$이 작을 때 이것은 $F$의 해밀턴 방정식을 짧은 시각 $\varepsilon$만큼 따라간 것과 닮았습니다. 닮은 것일 뿐인데도 $\Psi$가 정의되는 곳에서는 심플렉틱 조건을 꼭 맞게 만족합니다.
:::

:::example[점변환의 생성함수]
$\psi : V \to V'$이 두 번 연속미분가능한 미분동형이고 $S(q, P) = \langle \psi(q), P \rangle$이면 $Q = \psi(q)$이고 $p = [D\psi(q)]^TP$입니다. 이것은 (1)의 (i)의 사상입니다. $S_{qP} = [D\psi(q)]^T$은 모든 점에서 가역이고 $A$와 $B$는 단사이므로 (2)를 $V \times \mathbb{R}^n$ 전체에서 쓸 수 있습니다.
:::

:::example[극좌표의 운동량]
$n = 2$이고 $0 < r$, $-\pi < \theta < \pi$일 때 $(r, \theta)$를 $(r\cos\theta, r\sin\theta)$로 보내는 미분동형을 $\psi$라 합시다. 평면의 운동량 $(p_1, p_2)$와 $(p_r, p_\theta)$의 관계는 $p = [D\psi]^TP$에서
$$
\begin{aligned}
p_r &= p_1\cos\theta + p_2\sin\theta, \\
p_\theta &= r(-p_1\sin\theta + p_2\cos\theta)
\end{aligned}
$$
입니다. $p_\theta = q_1p_2 - q_2p_1$은 각운동량입니다. 또 $p_1^2 + p_2^2 = p_r^2 + p_\theta^2/r^2$입니다. (1)에 의해 이 변수로 적은 해밀턴 방정식도 원래의 꼴입니다.
:::

:::example[진동자의 회전 좌표]
$n = 1$, $\nu > 0$이고 $q > 0$, $0 < Q < \pi$에서 $S(q, Q) = \tfrac{1}{2}\nu q^2\cot Q$라 합시다. $\cot Q$는 $\cos Q/\sin Q$입니다. (5)의 식은
$$
\begin{aligned}
p &= \nu q\cot Q, \\
P &= \frac{\nu q^2}{2\sin^2 Q}
\end{aligned}
$$
이고, $q$에 대해 풀면 $q = \sqrt{2P/\nu}\,\sin Q$, $p = \sqrt{2P\nu}\,\cos Q$입니다. 정준변환의 예시에서 본 진동자의 변환의 역이, $q > 0$인 부분에서 함수 하나로 나왔습니다. $S_{qQ} = -\nu q/\sin^2 Q$는 $q = 0$에서 $0$이 되므로 $q > 0$으로 제한했습니다.
:::

:::counterexample[옛 자리와 새 운동량으로는 적을 수 없는 변환]
$n = 1$이고 $\Psi(q, p) = (p, -q)$이면 $P = -q$이므로 $q$와 $P$를 따로 고를 수 없습니다. $P_p = 0$이므로 (4)의 가정이 깨집니다. 생성함수의 정의역 $\mathcal{N}$은 $(q, P)$ 평면의 열린집합이어야 하므로 이 변환에는 어떤 점의 둘레에서도 (2)의 뜻의 생성함수가 없습니다. 옛 자리와 새 자리를 쓰면 $S(q, Q) = qQ$가 $p = Q$, $P = -q$를 줍니다.
:::

:::counterexample[행렬식 조건이 없으면]
$n = 1$이고 $S(q, P) = q^2 + P^2$이면 $S_{qP} = 0$입니다. $p = 2q$, $Q = 2P$는 $(q, p)$에서 $(Q, P)$로 가는 사상을 정하지 못합니다. $p = 2q$인 점에서는 $P$가 무엇이든 되고, 다른 점에서는 맞는 $P$가 없습니다.
:::

## 확인 질문

:::check[(1)의 (ii)에서 n = 1 이면 어떤 c 가 허용되는가? n = 2 이고 c(q) = (−q₂, q₁) 이면 어떤가?]
$n = 1$이면 $1 \times 1$ 행렬은 늘 대칭이므로 연속미분가능한 $c$는 모두 됩니다. $n = 2$이고 $c(q) = (-q_2, q_1)$이면 $[Dc]$의 $(1, 2)$ 성분은 $-1$, $(2, 1)$ 성분은 $1$이므로 정준변환이 아닙니다. 이때는 $\{P_1, P_2\} \ne 0$입니다. 일정한 자기장을 운동량에 더해 넣을 때 나타나는 일입니다.
:::

:::check[운동량을 전치의 역이 아니라 야코비 행렬 그대로 옮기면 언제 정준변환이 되는가?]
$n = 1$이고 $\Psi(q, p) = (\psi(q), \psi'(q)p)$이면 행렬식은 $\psi'(q)^2$입니다. 이것이 모든 점에서 $1$이어야 하므로 정의역이 구간이면 $\psi(q) = q + a$이거나 $\psi(q) = -q + a$인 경우뿐입니다. 자리를 두 배로 늘렸으면 운동량은 반으로 줄여야 합니다.
:::
