---
title: 물음 알고리즘
title_en: Query algorithms
aliases: [물음 작용소, 위상 물음, 결정적 고전 알고리즘, 확률적 고전 알고리즘, 블랙박스 모형, quantum query algorithm, query model, phase query, phase kickback]
kind: definition
field: quantum-theory
msc: ["81P68", "68Q12"]
level: undergrad
summary: "함수 f 의 값을 묻는 횟수만 세는 계산의 모형입니다. 물음 한 번을 유니터리 사상으로 정하고, 양자 알고리즘과 결정적·확률적 고전 알고리즘을 정의합니다. 물음 한 번으로 부호 (−1)^{f(x)} 를 곱할 수 있고, 고전 알고리즘은 같은 횟수의 양자 알고리즘으로 똑같이 흉내 낼 수 있습니다."
requires: [quantum-register, quantum-state-vector, projective-measurement, pauli-and-hadamard-operators, joint-register, bell-basis, quantum-circuit, controlled-gates, rank-one-operators, unitary-map, triangle-inequality-in-complex-inner-product-space, vector-space-over-a-field, discrete-probability-space, number-of-functions, recursion-theorem, sum-over-a-finite-set-in-an-abelian-group]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 5, 5.1 The query model of computation, pp.127–133; 5.2 Deutsch's algorithm, pp.133–137; Lesson 8, pp.234–235, p.239"
    checked: original
    note: "p.130 은 입력에 약속을 두는 문제를, p.132 는 물음 게이트 U_f 를 정하고, pp.132–133 은 그 행렬이 치환 행렬이므로 유니터리라고 적는다. 이 항목의 O_f 와 (1)의 (i)가 같은 내용이다. pp.136–137 은 둘째 큐비트가 X 의 고윳값 −1 의 고유벡터일 때 부호가 첫째 큐비트로 옮겨 가는 것을 설명한다. (2)의 (i)와 같은 발상이다. p.133 은 한 비트에서 한 비트로의 함수 네 개를 표로 적는다. '두 점에서 정해진 함수 네 개'가 같은 함수들이다. 출처는 알고리즘을 물음 게이트가 든 회로로 적고, 이 항목은 작업 레지스터를 둔 유니터리 사상의 열로 적는다. p.235 는 위상 물음을 물음 게이트 한 번으로 만드는 회로를 싣고, p.239 는 f 의 값을 모두 뒤집으면 위상 물음에 −1 이 곱해질 뿐이라고 적는다. (2)의 (i), (iii)과 같은 내용이다."
  - ref: de-wolf-quantum-computing
    loc: "2.4절 The early algorithms, pp.17–18; 2장 연습문제 10, p.21; 3.3.2절, p.25; 11.1절, pp.89–90"
    checked: original
    note: "pp.17–18 은 물음을 유니터리로 정하고 위상 물음을 얻는 방법을 적는다. p.18 의 각주는 답 큐비트가 (e_0 + e_1)/√2 이면 물음이 아무 일도 하지 않는다고 적는다. 연습문제 10 은 제어된 위상 물음으로 보통의 물음을 만드는 것과, 제어하지 않은 위상 물음으로도 되는지를 묻는다. (2)의 (ii), (iii)과 '제어하지 않은 위상 물음만 쓰기'가 이 물음과 이어진다. 11.1절은 T 번 묻는 양자 알고리즘을 물음과 입력에 달려 있지 않은 유니터리를 번갈아 쓰는 것으로 정한다. 이 항목의 정의와 같은 꼴이다. 이 항목의 증명은 스스로 쓴 것이다. p.25 는 확률적 알고리즘을 결정적 알고리즘들의 평균으로 보고 하한을 결정적인 경우로 줄이며, (5)와 같은 발상이다. p.90 의 각주는 입력의 비트를 모두 물으면 충분하다고 적고, (3)의 (iv)와 같은 내용이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 상태공간 $\mathbb{C}^X$, $e_x$, 작용소, 줄임 $ST$, $\mathsf{I}$, 전단사 $\theta$가 주는 $U_\theta$, 큐비트, $\mathbb{Z}_2^m$은 [[quantum-register|레지스터와 상태공간]]의 것이고, 상태벡터와 전역 위상은 [[quantum-state-vector|상태벡터와 전역 위상]], 사영 측정은 [[projective-measurement|사영 측정]], $\mathsf{H}$는 [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]], $\otimes$는 [[joint-register|합친 레지스터와 텐서곱]], $(-1)^c$($c \in \mathbb{Z}_2$)는 [[bell-basis|벨 상태벡터]], 자리에 놓은 작용소 $A_J$는 [[quantum-circuit|양자 회로]], 제어 게이트 $C(U)$는 [[controlled-gates|제어 게이트]]의 것이다. $uv^*$는 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], 이산 확률공간은 [[discrete-probability-space|이산 확률공간]]의 것이고, $\mathbb{Z}_2^m$의 덧셈은 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 것이다.

이 항목에서 $X$는 레지스터, $m$은 자연수, $B = \mathbb{Z}_2^m$이고 $A$는 공집합이 아닌 유한집합이다. $f$, $g$는 $X$에서 $B$로의 함수이다. $T \ge 0$은 정수이고, $B^T$는 $\{1, \dots, T\}$에서 $B$로의 함수 전체의 집합이다. $B^0$은 원소가 하나인 집합이다.

**물음 작용소.** $\theta_f(x, b) = (x, b + f(x))$인 함수 $\theta_f : X \times B \to X \times B$는 아래 (1)의 (i)에 의해 전단사이다. $O_f = U_{\theta_f}$를 $f$의 **물음 작용소**(query operator)라 한다. 곧 모든 $x \in X$, $b \in B$에서
$$
O_f(e_x \otimes e_b) = e_x \otimes e_{b + f(x)}
$$
이다. $W$가 레지스터일 때 $X \times B \times W$의 처음 두 자리에 놓은 $(O_f)_{(1, 2)}$를 한 번 쓰는 것을 $f$에 **한 번 묻는다**고 한다.

**양자 알고리즘.** $X$와 $m$에 대하여 **$T$번 묻는 양자 알고리즘**(quantum algorithm making $T$ queries)은 다음 네 가지를 정한 것이고, $A$의 원소를 그 결과라 한다.

- 레지스터 $W$(**작업 레지스터**)
- $X \times B \times W$의 상태벡터 $v_0$
- $X \times B \times W$의 유니터리 작용소 $U_0, U_1, \dots, U_T$
- $X \times B \times W$의 사영 측정 $(P_a)_{a \in A}$

이 네 가지는 $f$에 따라 달라지지 않는다. 이 알고리즘을 $\mathcal{Q}$라 할 때, $f$마다 $v_f^0 = U_0v_0$, $v_f^t = U_t(O_f)_{(1, 2)}v_f^{t-1}$($1 \le t \le T$)로 두고 $v_f = v_f^T$를 $f$에 대한 **끝 상태벡터**라 한다. 곧
$$
\begin{aligned}
v_f = {}&U_T(O_f)_{(1, 2)}U_{T-1} \cdots \\
&\qquad U_1(O_f)_{(1, 2)}U_0v_0
\end{aligned}
$$
이다. $T = 0$이면 $v_f = U_0v_0$이다. $v_f$를 $(P_a)_{a \in A}$로 잴 때 결과 $a$의 확률 $\lVert P_av_f \rVert^2$을 $p_{\mathcal{Q}}(a \mid f)$로 쓴다.

**결정적 고전 알고리즘.** **$T$번 묻는 결정적 고전 알고리즘**(deterministic classical algorithm making $T$ queries) $D$는 함수 $q_t : B^{t-1} \to X$($1 \le t \le T$)와 함수 $r : B^T \to A$를 정한 것이다. $z \in B^T$일 때
$$
x_t^D(z) = q_t(z_1, \dots, z_{t-1})
$$
로 쓴다. $f$에 대하여 $z_t = f(x_t^D(z))$($1 \le t \le T$)인 $z \in B^T$는 $z_1, z_2, \dots$의 차례로 하나씩 정해지므로([[recursion-theorem|재귀 정리]]) 정확히 하나 있다. 이 $z$를 $f$에 대한 $D$의 **답의 열**이라 하고 $z^D(f)$로 쓴다. $D$는 $f$에 대하여 점 $x_1^D(z^D(f)), \dots, x_T^D(z^D(f))$를 차례로 **묻는다**고 하고, $D(f) = r(z^D(f))$를 $f$에 대한 $D$의 **결과**라 한다. 곧 다음에 물을 점과 결과는 앞에서 받은 답들의 함수이다.

**확률적 고전 알고리즘.** **$T$번 묻는 확률적 고전 알고리즘**(randomized classical algorithm making $T$ queries) $R$은 $\Omega$가 유한집합인 이산 확률공간 $(\Omega, \mu)$와, $\omega \in \Omega$마다 정해진 $T$번 묻는 결정적 고전 알고리즘 $D_\omega$이다. $f$에 대하여 결과가 $a$일 확률은
$$
p_R(a \mid f) = \sum_{\omega \in \Omega,\, D_\omega(f) = a} \mu(\omega)
$$
이다. $(\Omega, \mu)$와 $D_\omega$들도 $f$에 따라 달라지지 않는다. $\Omega$의 원소가 하나이면 결정적 고전 알고리즘과 같은 것이다.

**물음 문제.** $\mathcal{F}$가 $X$에서 $B$로의 함수들의 공집합이 아닌 집합이고, $f \in \mathcal{F}$마다 **맞는 결과**의 집합 $G(f) \subseteq A$가 정해져 있을 때 $(\mathcal{F}, G)$를 **물음 문제**라 한다. $f \in \mathcal{F}$라는 조건을 **약속**(promise)이라 한다. 양자 알고리즘이나 확률적 고전 알고리즘이 이 문제를 **확률 $p$ 이상으로 푼다**는 것은 모든 $f \in \mathcal{F}$에서 결과가 $G(f)$에 속할 확률이 $p$ 이상이라는 뜻이다. 결정적 고전 알고리즘 $D$가 이 문제를 **푼다**는 것은 모든 $f \in \mathcal{F}$에서 $D(f) \in G(f)$라는 뜻이다. $\mathcal{F}$에 속하지 않는 $f$에서 어떤 결과가 나오는지는 묻지 않는다.

다음이 성립한다.

1. (물음 작용소) $W$가 레지스터라 하자.
   - (i) $\theta_f$는 전단사이다. $O_f$는 유니터리 사상이고 $O_f^* = O_f$, $O_fO_f = \mathsf{I}$이다.
   - (ii) $(O_f)_{(1, 2)} = O_f \otimes \mathsf{I}_W$이고 이것은 유니터리 사상이다. 양자 알고리즘의 모든 $v_f^t$는 상태벡터이고, $a$에서의 값이 $p_{\mathcal{Q}}(a \mid f)$인 함수는 $A$ 위의 확률 질량 함수이다.
   - (iii) $E = \{x \in X : f(x) \ne g(x)\}$, $P_E = \sum_{x \in E} e_xe_x^* \otimes \mathsf{I}_B \otimes \mathsf{I}_W$라 하자. 모든 $\psi \in \mathbb{C}^{X \times B \times W}$에서
     $$
     \begin{aligned}
     &\lVert (O_f)_{(1, 2)}\psi - (O_g)_{(1, 2)}\psi \rVert \\
     &\quad \le 2\lVert P_E\psi \rVert
     \end{aligned}
     $$
     이다.
2. (위상 물음) $m = 1$이라 하자. 모든 $x \in X$에서 $S_fe_x = (-1)^{f(x)}e_x$인 작용소 $S_f \in L(\mathbb{C}^X, \mathbb{C}^X)$는 유니터리 사상이다. 이것을 $f$의 **위상 물음**(phase query)이라 한다. $h_0 = \mathsf{H}e_0$, $h_1 = \mathsf{H}e_1$로 둔다.
   - (i) 모든 $u \in \mathbb{C}^X$에서 $O_f(u \otimes h_1) = S_fu \otimes h_1$이고 $O_f(u \otimes h_0) = u \otimes h_0$이다.
   - (ii) $X \times \mathbb{Z}_2$에서 다음이 성립한다.
     $$
     \begin{aligned}
     &(\mathsf{I} \otimes \mathsf{H})\,O_f\,(\mathsf{I} \otimes \mathsf{H}) \\
     &\quad = C(S_f)_{(2, 1)}, \\
     &(\mathsf{I} \otimes \mathsf{H})\,C(S_f)_{(2, 1)}\,(\mathsf{I} \otimes \mathsf{H}) \\
     &\quad = O_f
     \end{aligned}
     $$
     여기서 $C(S_f)_{(2, 1)}$은 둘째 자리의 큐비트로 제어하는 위상 물음이고 $e_x \otimes e_c$를 $(-1)^{c f(x)}e_x \otimes e_c$로 보낸다.
   - (iii) $x$에서의 값이 $f(x) + 1$인 함수를 $f + 1$로 쓰면 $S_{f+1} = -S_f$이다. 따라서 정의의 $(O_f)_{(1, 2)}$를 모두 $S_f \otimes \mathsf{I}_{B \times W}$로 바꾸면, $f$에 대한 끝 상태벡터와 $f + 1$에 대한 끝 상태벡터는 전역 위상만 다르고 결과의 확률이 같다.
3. (답의 열) $D$가 $T$번 묻는 결정적 고전 알고리즘이라 하자.
   - (i) $z = z^D(f)$이고 모든 $t \in \{1, \dots, T\}$에서 $g(x_t^D(z)) = f(x_t^D(z))$이면 $z^D(g) = z$이고 $D(g) = D(f)$이다.
   - (ii) 답의 열이 될 수 있는 $z$는 많아야 $|B^T| = 2^{mT}$개이다.
   - (iii) $T' \ge T$이면, 모든 $f$에서 $D'(f) = D(f)$이고 $T'$번 묻는 결정적 고전 알고리즘 $D'$이 있다. $T' \le |X|$이기도 하면, 모든 $z \in B^{T'}$에서 $x_1^{D'}(z), \dots, x_{T'}^{D'}(z)$가 서로 다르게 $D'$을 고를 수 있다.
   - (iv) $F$가 $X$에서 $B$로의 함수 전체의 집합에서 $A$로의 함수이면, $|X|$번 묻는 결정적 고전 알고리즘 $D$로서 모든 $f$에서 $D(f) = F(f)$인 것이 있다.
4. (고전 알고리즘을 양자 알고리즘으로) $R$이 $T$번 묻는 확률적 고전 알고리즘이면, 모든 $f$와 $a \in A$에서 $p_{\mathcal{Q}}(a \mid f) = p_R(a \mid f)$이고 $T$번 묻는 양자 알고리즘 $\mathcal{Q}$가 있다.
5. (평균) $T$번 묻는 확률적 고전 알고리즘 $R$이 물음 문제 $(\mathcal{F}, G)$를 확률 $p$ 이상으로 푼다고 하자. $\nu$가 유한집합 $\mathcal{F}$ 위의 확률 질량 함수이면, $R$을 이루는 $D_\omega$ 가운데 다음을 만족하는 $D$가 있다.
   $$
   \sum_{f \in \mathcal{F},\, D(f) \in G(f)} \nu(f) \ge p
   $$
:::

:::english
Registers, the state space $\mathbb{C}^X$, $e_x$, operators, the shorthand $ST$, $\mathsf{I}$, the operator $U_\theta$ of a bijection $\theta$, qubits and $\mathbb{Z}_2^m$ are as in the item on registers and state spaces; state vectors, global phases, projective measurements, $\mathsf{H}$, $\otimes$, $(-1)^c$ for $c \in \mathbb{Z}_2$, the operator $A_J$ placed at positions $J$, the controlled gate $C(U)$, $uv^*$ and discrete probability spaces are as in the items of those names. The addition of $\mathbb{Z}_2^m$ is that of a vector space over a field.

Here $X$ is a register, $m$ is a positive integer, $B = \mathbb{Z}_2^m$, and $A$ is a nonempty finite set; $f$ and $g$ are functions from $X$ to $B$; $T \ge 0$ is an integer and $B^T$ is the set of all functions from $\{1, \dots, T\}$ to $B$. The set $B^0$ has one element.

**Query operator.** By (1)(i) below, the function $\theta_f : X \times B \to X \times B$ with $\theta_f(x, b) = (x, b + f(x))$ is a bijection. The operator $O_f = U_{\theta_f}$ is the **query operator** of $f$. That is, $O_f(e_x \otimes e_b) = e_x \otimes e_{b + f(x)}$ for all $x \in X$, $b \in B$. For a register $W$, applying once the operator $(O_f)_{(1, 2)}$ placed at the first two positions of $X \times B \times W$ is called **making one query** to $f$.

**Quantum algorithms.** A **quantum algorithm making $T$ queries** (for $X$ and $m$) consists of the following four data; the elements of $A$ are its results.

- a register $W$ (the **workspace register**)
- a state vector $v_0$ of $X \times B \times W$
- unitary operators $U_0, U_1, \dots, U_T$ on $X \times B \times W$
- a projective measurement $(P_a)_{a \in A}$ of $X \times B \times W$

These four do not depend on $f$. Calling the algorithm $\mathcal{Q}$, put $v_f^0 = U_0v_0$ and $v_f^t = U_t(O_f)_{(1, 2)}v_f^{t-1}$ ($1 \le t \le T$) for each $f$, and call $v_f = v_f^T$ the **final state vector** for $f$. That is,
$$
\begin{aligned}
v_f = {}&U_T(O_f)_{(1, 2)}U_{T-1} \cdots \\
&\qquad U_1(O_f)_{(1, 2)}U_0v_0 .
\end{aligned}
$$
If $T = 0$ then $v_f = U_0v_0$. The probability $\lVert P_av_f \rVert^2$ of the outcome $a$ when $v_f$ is measured with $(P_a)_{a \in A}$ is written $p_{\mathcal{Q}}(a \mid f)$.

**Deterministic classical algorithms.** A **deterministic classical algorithm making $T$ queries**, $D$, consists of functions $q_t : B^{t-1} \to X$ ($1 \le t \le T$) and a function $r : B^T \to A$. For $z \in B^T$ write $x_t^D(z) = q_t(z_1, \dots, z_{t-1})$. For each $f$ there is exactly one $z \in B^T$ with $z_t = f(x_t^D(z))$ ($1 \le t \le T$), since $z_1, z_2, \dots$ are determined one after another. This $z$ is the **sequence of answers** of $D$ for $f$, written $z^D(f)$. We say that $D$ **queries** the points $x_1^D(z^D(f)), \dots, x_T^D(z^D(f))$ in this order for $f$, and $D(f) = r(z^D(f))$ is the **result** of $D$ for $f$. That is, the next point to query and the result are functions of the answers received so far.

**Randomized classical algorithms.** A **randomized classical algorithm making $T$ queries**, $R$, consists of a discrete probability space $(\Omega, \mu)$ with $\Omega$ finite and, for each $\omega \in \Omega$, a deterministic classical algorithm $D_\omega$ making $T$ queries. The probability that the result for $f$ is $a$ is
$$
p_R(a \mid f) = \sum_{\omega \in \Omega,\, D_\omega(f) = a} \mu(\omega) .
$$
Neither $(\Omega, \mu)$ nor the $D_\omega$ depend on $f$. If $\Omega$ has one element, this is the same thing as a deterministic classical algorithm.

**Query problems.** Let $\mathcal{F}$ be a nonempty set of functions from $X$ to $B$ and let a set $G(f) \subseteq A$ of **correct results** be given for each $f \in \mathcal{F}$. Then $(\mathcal{F}, G)$ is called a **query problem**, and the condition $f \in \mathcal{F}$ is called the **promise**. A quantum algorithm or a randomized classical algorithm **solves the problem with probability at least $p$** if for every $f \in \mathcal{F}$ the probability that the result lies in $G(f)$ is at least $p$. A deterministic classical algorithm $D$ **solves** the problem if $D(f) \in G(f)$ for every $f \in \mathcal{F}$. Nothing is asked about the results for $f$ not in $\mathcal{F}$.

The following hold.

1. (Query operators) Let $W$ be a register.
   - (i) $\theta_f$ is a bijection. $O_f$ is unitary, $O_f^* = O_f$ and $O_fO_f = \mathsf{I}$.
   - (ii) $(O_f)_{(1, 2)} = O_f \otimes \mathsf{I}_W$, and this is unitary. Every $v_f^t$ of a quantum algorithm is a state vector, and the function with value $p_{\mathcal{Q}}(a \mid f)$ at $a$ is a probability mass function on $A$.
   - (iii) Let $E = \{x \in X : f(x) \ne g(x)\}$ and $P_E = \sum_{x \in E} e_xe_x^* \otimes \mathsf{I}_B \otimes \mathsf{I}_W$. For all $\psi \in \mathbb{C}^{X \times B \times W}$,
     $$
     \begin{aligned}
     &\lVert (O_f)_{(1, 2)}\psi - (O_g)_{(1, 2)}\psi \rVert \\
     &\quad \le 2\lVert P_E\psi \rVert .
     \end{aligned}
     $$
2. (Phase queries) Let $m = 1$. The operator $S_f \in L(\mathbb{C}^X, \mathbb{C}^X)$ with $S_fe_x = (-1)^{f(x)}e_x$ for all $x \in X$ is unitary. It is called the **phase query** of $f$. Put $h_0 = \mathsf{H}e_0$ and $h_1 = \mathsf{H}e_1$.
   - (i) For all $u \in \mathbb{C}^X$, $O_f(u \otimes h_1) = S_fu \otimes h_1$ and $O_f(u \otimes h_0) = u \otimes h_0$.
   - (ii) On $X \times \mathbb{Z}_2$ the following hold.
     $$
     \begin{aligned}
     &(\mathsf{I} \otimes \mathsf{H})\,O_f\,(\mathsf{I} \otimes \mathsf{H}) \\
     &\quad = C(S_f)_{(2, 1)}, \\
     &(\mathsf{I} \otimes \mathsf{H})\,C(S_f)_{(2, 1)}\,(\mathsf{I} \otimes \mathsf{H}) \\
     &\quad = O_f
     \end{aligned}
     $$
     Here $C(S_f)_{(2, 1)}$ is the phase query controlled by the qubit at the second position; it sends $e_x \otimes e_c$ to $(-1)^{c f(x)}e_x \otimes e_c$.
   - (iii) Writing $f + 1$ for the function with value $f(x) + 1$ at $x$, we have $S_{f+1} = -S_f$. Hence, if every $(O_f)_{(1, 2)}$ in the definition is replaced by $S_f \otimes \mathsf{I}_{B \times W}$, the final state vectors for $f$ and for $f + 1$ are equal up to a global phase and the results have the same probabilities.
3. (Sequences of answers) Let $D$ be a deterministic classical algorithm making $T$ queries.
   - (i) If $z = z^D(f)$ and $g(x_t^D(z)) = f(x_t^D(z))$ for all $t \in \{1, \dots, T\}$, then $z^D(g) = z$ and $D(g) = D(f)$.
   - (ii) At most $|B^T| = 2^{mT}$ elements $z$ can be sequences of answers.
   - (iii) If $T' \ge T$, there is a deterministic classical algorithm $D'$ making $T'$ queries with $D'(f) = D(f)$ for all $f$. If moreover $T' \le |X|$, then $D'$ can be chosen so that $x_1^{D'}(z), \dots, x_{T'}^{D'}(z)$ are distinct for every $z \in B^{T'}$.
   - (iv) If $F$ is a function from the set of all functions from $X$ to $B$ to $A$, there is a deterministic classical algorithm $D$ making $|X|$ queries with $D(f) = F(f)$ for all $f$.
4. (From classical to quantum algorithms) If $R$ is a randomized classical algorithm making $T$ queries, there is a quantum algorithm $\mathcal{Q}$ making $T$ queries with $p_{\mathcal{Q}}(a \mid f) = p_R(a \mid f)$ for all $f$ and all $a \in A$.
5. (Averaging) Suppose that a randomized classical algorithm $R$ making $T$ queries solves the query problem $(\mathcal{F}, G)$ with probability at least $p$. If $\nu$ is a probability mass function on the finite set $\mathcal{F}$, then among the $D_\omega$ that make up $R$ there is a $D$ satisfying
   $$
   \sum_{f \in \mathcal{F},\, D(f) \in G(f)} \nu(f) \ge p .
   $$
:::

## 직관

함수 $f$가 상자 안에 들어 있고, 점 $x$를 넣으면 $f(x)$가 나온다고 합시다. $f$의 식은 볼 수 없습니다. $f$에 관해 무언가를 알아내는 데 상자를 몇 번 써야 하는지만 셉니다. 그 사이에 하는 다른 계산은 아무리 길어도 세지 않습니다. 그래서 이 모형에서 증명한 것은 물음의 횟수에 관한 것이고, 계산에 걸리는 시간에 관한 것은 아닙니다.

고전 알고리즘은 한 번에 한 점을 묻고, 답을 보고 다음 점을 정합니다. 점과 답을 나무 모양으로 그리면 갈림길마다 답이 $2^m$가지인 그림이 되고, 이것을 결정 나무라고도 부릅니다. 확률적 알고리즘은 시작할 때 동전을 모두 던져 놓고 그 결과에 따라 결정 나무 하나를 골라 따라가는 것입니다.

양자 알고리즘에서는 물음도 유니터리 사상이어야 합니다. $e_x$를 $e_{f(x)}$로 보내는 규칙은 $f$가 단사가 아니면 유니터리 사상이 되지 않습니다. 그래서 $x$를 남겨 두고 답을 다른 레지스터에 더합니다. 물음 작용소 $O_f$는 $f$의 값이 바뀌면 바뀌지만, 그 앞뒤의 $U_t$는 바뀌지 않습니다. $f$에 관한 정보는 $O_f$를 거쳐서만 들어옵니다. $O_f$는 [[reversible-computation-of-functions|함수의 가역 계산]]에서 $U_f$로 쓴 것과 같은 작용소입니다. 그래서 $X = \mathbb{Z}_2^n$이고 $f$를 계산하는 직선 프로그램이 있으면, 물음 한 번을 작업 큐비트를 쓰는 양자 회로로 바꿀 수 있습니다.

답을 적는 큐비트를 $h_1 = \tfrac{1}{\sqrt{2}}(e_0 - e_1)$로 두면 뜻밖의 일이 생깁니다. $1$을 더하는 것이 $h_1$에는 $-1$을 곱하는 것과 같으므로, 답 큐비트는 그대로이고 부호 $(-1)^{f(x)}$만 남습니다. 이 부호는 $X$ 쪽의 $e_x$에 붙은 것으로 볼 수 있습니다. 이것이 위상 물음입니다.

(4)는 양자 알고리즘이 고전 알고리즘보다 물음을 더 써야 하는 일은 없다는 것을 말해 줍니다. (3)과 (5)는 고전 알고리즘으로는 어느 횟수보다 적게 물어서 풀 수 없다는 것을 증명할 때 쓰는 도구입니다.

## 증명

:::idea
(1)과 (2)는 기저의 원소에서 계산합니다. (3)은 답의 열이 정해지면 물은 점도 정해진다는 것에서 나옵니다. (4)에서는 받은 답을 작업 레지스터의 칸에 하나씩 옮겨 적어 답 레지스터를 비우고, 적어 둔 답을 보고 다음 물을 점으로 옮겨 갑니다. 확률은 제곱근을 계수로 하는 상태벡터로 시작해 만듭니다. (5)는 합의 순서를 바꾸는 것입니다.
:::

:::hint
$\mathbb{Z}_2^m$에서 $b + b = 0$입니다. $\theta_f$를 두 번 쓰면 무엇이 됩니까? (2)에서는 $b = 0$과 $b = 1$일 때 $e_{b + f(x)}$를 $h_1$의 식에 넣어 보세요.
:::

:::hint
(4)에서 $X$의 점 $x$를 다음 점 $x'$으로 바꾸는 일은 $X$에서 $X$로의 전단사여야 합니다. $x$와 $x'$을 서로 바꾸고 나머지는 그대로 두는 전단사를 쓰세요. 그 두 점은 적어 둔 답으로 정해집니다.
:::

:::proof
체 $\mathbb{Z}_2$에서 $c + c = 0$이므로 모든 $b \in B$에서 $b + b = 0$이다.

**(1)의 증명.** (i) $\theta_f(\theta_f(x, b)) = (x, b + f(x) + f(x)) = (x, b)$이므로 $\theta_f$는 자기 자신을 역함수로 갖는 전단사이다. [[quantum-register|레지스터와 상태공간]]의 (4)에 의해 $O_f = U_{\theta_f}$는 유니터리 사상이고, $O_f^* = U_{\theta_f^{-1}} = O_f$, $O_fO_f = U_{\theta_f \circ \theta_f} = \mathsf{I}$이다.

(ii) [[quantum-circuit|양자 회로]]의 (2)의 (i)에 의해 $(O_f)_{(1, 2)} = O_f \otimes \mathsf{I}_W$이고, 같은 항목의 (1)의 (iii)에 의해 이것은 유니터리 사상이다. $U_t$도 유니터리 사상이므로, [[quantum-state-vector|상태벡터와 전역 위상]]의 (2)를 거듭 쓰면 $v_f^0, v_f^1, \dots, v_f^T$는 모두 상태벡터이다. [[projective-measurement|사영 측정]]의 (2)에 의해 $p_{\mathcal{Q}}(\cdot \mid f)$는 $A$ 위의 확률 질량 함수이다.

(iii) $M = (O_f)_{(1, 2)} - (O_g)_{(1, 2)}$로 둔다. $x \notin E$이면 $f(x) = g(x)$이므로 $M(e_x \otimes e_b \otimes e_w) = 0$이고, $x \in E$이면 $P_E(e_x \otimes e_b \otimes e_w) = e_x \otimes e_b \otimes e_w$이다. $x \notin E$이면 $P_E(e_x \otimes e_b \otimes e_w) = 0$이다. 따라서 $M$과 $MP_E$는 기저의 모든 원소에서 같고 $M = MP_E$이다. [[unitary-map|유니터리 사상]]은 노름을 바꾸지 않으므로 [[triangle-inequality-in-complex-inner-product-space|복소 내적공간의 삼각부등식]]에 의해
$$
\begin{aligned}
\lVert M\psi \rVert &= \lVert MP_E\psi \rVert \\
&\le \lVert (O_f)_{(1, 2)}P_E\psi \rVert \\
&\qquad + \lVert (O_g)_{(1, 2)}P_E\psi \rVert \\
&= 2\lVert P_E\psi \rVert
\end{aligned}
$$
이다.

**(2)의 증명.** $((-1)^{f(x)}e_x)_{x \in X}$는 정규직교 족이므로 레지스터와 상태공간의 (3)의 (iii)에 의해 $S_f$는 유니터리 사상이다.

(i) $h_1 = \tfrac{1}{\sqrt{2}}(e_0 - e_1)$이고 $h_0 = \tfrac{1}{\sqrt{2}}(e_0 + e_1)$이다. $x \in X$에서
$$
\begin{aligned}
&O_f(e_x \otimes h_1) \\
&\quad = e_x \otimes \tfrac{1}{\sqrt{2}}(e_{f(x)} - e_{1 + f(x)})
\end{aligned}
$$
이다. 괄호 안은 $f(x) = 0$이면 $e_0 - e_1$이고 $f(x) = 1$이면 $e_1 - e_0$이므로, 이 벡터는 $(-1)^{f(x)}e_x \otimes h_1 = S_fe_x \otimes h_1$이다. 같은 계산에서 $e_{f(x)} + e_{1 + f(x)} = e_0 + e_1$이므로 $O_f(e_x \otimes h_0) = e_x \otimes h_0$이다. 양쪽이 $u$에 대하여 선형이므로 모든 $u \in \mathbb{C}^X$에서 성립한다.

(ii) $c \in \mathbb{Z}_2$이면 $\mathsf{H}e_c = h_c$이고 $\mathsf{H}h_c = e_c$이다([[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]]의 (1)). (i)에 의해 $O_f(e_x \otimes h_c) = (-1)^{c f(x)}e_x \otimes h_c$이므로
$$
\begin{aligned}
&(\mathsf{I} \otimes \mathsf{H})\,O_f\,(\mathsf{I} \otimes \mathsf{H})(e_x \otimes e_c) \\
&\quad = (-1)^{c f(x)}e_x \otimes e_c
\end{aligned}
$$
이다. 한편 [[controlled-gates|제어 게이트]]의 (1)에 의해 $C(S_f)(e_c \otimes e_x) = (-1)^{c f(x)}e_c \otimes e_x$이고, 양자 회로의 (1)의 (i)에 의해 $C(S_f)_{(2, 1)}(e_x \otimes e_c) = (-1)^{c f(x)}e_x \otimes e_c$이다. 두 작용소가 기저의 모든 원소에서 같으므로 첫째 식이 성립한다. 첫째 식의 양쪽에 앞뒤로 $\mathsf{I} \otimes \mathsf{H}$를 쓰면 $\mathsf{H}^2 = \mathsf{I}$에 의해 둘째 식을 얻는다.

(iii) $c \in \mathbb{Z}_2$이면 $(-1)^{c+1} = -(-1)^c$이므로 $S_{f+1} = -S_f$이다. 바꾼 식에서 $S_f \otimes \mathsf{I}_{B \times W}$는 $T$번 나온다. 따라서 $f + 1$에 대한 끝 상태벡터는 $f$에 대한 것의 $(-1)^T$배이다. 사영 측정의 (5)에 의해 결과의 확률이 같다.

**(3)의 증명.** (i) $t \in \{1, \dots, T\}$마다 $g(x_t^D(z)) = f(x_t^D(z)) = z_t$이다. $g$에 대하여 이 등식들을 만족하는 $B^T$의 원소는 $z^D(g)$ 하나뿐이므로 $z^D(g) = z$이다. 따라서 $D(g) = r(z) = D(f)$이다.

(ii) $z^D(f) \in B^T$이고, [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $|B| = 2^m$, $|B^T| = (2^m)^T = 2^{mT}$이다.

(iii) 먼저 $T' \ge T$라고만 하자. $X$의 점 하나 $x_0$을 고른다. $t \le T$이면 $q_t$를 그대로 쓰고, $T < t \le T'$이면 늘 $x_0$을 묻고, 결과는 처음 $T$개의 답에 $r$를 쓴 값으로 정한다. 이 알고리즘이 $D'$이다.

이제 $T \le T' \le |X|$라 하자. $X$의 나열을 하나 고른다. $D'$은 $s$번째 물음($1 \le s \le T'$)을 다음과 같이 정한다. 앞에서 서로 다른 점 $y_1, \dots, y_{s-1}$을 물어 답 $z_1, \dots, z_{s-1}$을 받았다고 하자. $D$를 처음부터 따라간다. $D$가 물으려는 점이 어떤 $y_i$이면 묻지 않고 답 $z_i$를 쓴다.

- $D$가 물으려는 점이 $y_1, \dots, y_{s-1}$에 없는 때가 오면, 그런 첫째 점을 $s$번째 물음 $y_s$로 한다.
- 그런 때가 오지 않고 $D$의 물음이 모두 끝나면, $y_1, \dots, y_{s-1}$에 없는 점 가운데 나열에서 가장 앞의 것을 $y_s$로 한다. $s - 1 < |X|$이므로 그런 점이 있다.

$y_s$는 앞의 답들만으로 정해지고 $y_1, \dots, y_{s-1}$과 다르다. 그래서 모든 $z \in B^{T'}$에서 $D'$이 묻는 $T'$개의 점은 서로 다르다.

$D'$이 $T'$번 물은 뒤에는 $D$를 끝까지 따라갈 수 있다. $T'$번의 물음 가운데 하나라도 둘째 경우였으면, 그때 이미 $D$를 끝까지 따라갈 수 있었고, 아는 답이 늘어도 그렇다. $T'$번이 모두 첫째 경우였다고 하자. $z \in B^{T'}$이면 $y_1, \dots, y_{T'}$이 서로 다르므로 모든 $s$에서 $f(y_s) = z_s$인 $f$가 있다. $y_1, \dots, y_{T'}$은 모두 $D$가 이 $f$에 대하여 묻는 점이고 서로 다르며, $D$가 묻는 서로 다른 점은 많아야 $T$개이고 $T \le T'$이다. 그러므로 $T' = T$이고 $D$가 $f$에 대하여 묻는 점은 모두 $y_1, \dots, y_{T'}$ 가운데 있다. 어느 경우에나 끝까지 따라가서 얻는 $D$의 결과를 $D'$의 결과로 정하면 모든 $f$에서 $D'(f) = D(f)$이다.

(iv) $X$의 점을 $x_1, \dots, x_{|X|}$로 늘어놓고 $q_t$의 값을 늘 $x_t$로 한다. $z \in B^{|X|}$이면 모든 $t$에서 $f(x_t) = z_t$인 $f$가 정확히 하나 있다. 이 $f$에서의 $F$의 값을 $r(z)$로 정하면 된다.

**(4)의 증명.** $R$이 $(\Omega, \mu)$와 $D_\omega$로 정해졌다고 하고, $D_\omega$의 결과 함수를 $r_\omega$, $z \in B^T$에서의 $t$번째 점 $x_t^{D_\omega}(z)$를 $x_t^\omega(z)$로 쓰자. $x_t^\omega(z)$는 $z_1, \dots, z_{t-1}$만으로 정해진다. 작업 레지스터를 $W = B^T \times \Omega$로 두고 $X \times B \times W$의 원소를 $(x, b, z, \omega)$로 쓴다. $B$와 $B^T$의 영벡터를 모두 $0$으로 쓴다. $x_0 \in X$를 하나 골라
$$
v_0 = \sum_{\omega \in \Omega} \sqrt{\mu(\omega)}\, e_{(x_0, 0, 0, \omega)}
$$
로 둔다. $\sum_{\omega} \mu(\omega) = 1$이므로 $v_0$은 상태벡터이다. 측정은 $(x, b, z, \omega)$에서의 값이 $r_\omega(z)$인 함수의 값을 재는 것으로 한다(사영 측정의 (4)의 (ii)).

$T = 0$이면 $U_0 = \mathsf{I}$로 둔다. 결과가 $a$일 확률은 $r_\omega(0) = a$인 $\omega$에서의 $\mu(\omega)$의 합이고 이것이 $p_R(a \mid f)$이다.

$T \ge 1$이라 하자. 다음 전단사들을 쓴다. $x, x' \in X$일 때 $x$와 $x'$을 서로 바꾸고 나머지 점은 그대로 두는 $X$에서 $X$로의 전단사를 $[x\,x']$으로 쓴다($x = x'$이면 항등함수이다).

- $1 \le t \le T$일 때 $\sigma_t$는 $b$와 $z$의 $t$번째 값을 서로 바꾸는 함수이다. $\sigma_t \circ \sigma_t$는 항등함수이다.
- $1 \le t \le T - 1$일 때 $\tau_t$는 $x$를 $[x_t^\omega(z)\; x_{t+1}^\omega(z)]$로 옮기고 $b$, $z$, $\omega$는 그대로 두는 함수이다. $\tau_0$은 $x$를 $[x_0\; x_1^\omega(z)]$로 옮기고 나머지는 그대로 두는 함수이다. $\tau_t \circ \tau_t$는 항등함수이다.

$U_0 = U_{\tau_0}$, $U_t = U_{\tau_t}U_{\sigma_t}$($1 \le t \le T - 1$), $U_T = U_{\sigma_T}$로 둔다. 레지스터와 상태공간의 (4)에 의해 이들은 유니터리 사상이고, $f$에 달려 있지 않다.

$f$를 고정하고 $z^\omega = z^{D_\omega}(f)$로 쓴다. $0 \le t \le T$일 때 $z^{\omega, t} \in B^T$를 처음 $t$개의 값이 $z^\omega$와 같고 나머지 값이 $0$인 원소라 하자. $0 \le t \le T - 1$이면
$$
v_f^t = \sum_{\omega \in \Omega} \sqrt{\mu(\omega)}\, e_{(x_{t+1}^\omega(z^\omega),\, 0,\, z^{\omega, t},\, \omega)}
$$
임을 $t$에 대한 귀납법으로 보인다. $t = 0$이면 $\tau_0$이 $x_0$을 $x_1^\omega(0)$으로 옮기고, 첫째 점은 답에 달려 있지 않으므로 $x_1^\omega(0) = x_1^\omega(z^\omega)$이다. $1 \le t \le T - 1$이고 $t - 1$에서 성립한다고 하자. $\omega$마다 기저의 원소의 첨자가 다음과 같이 바뀐다.

- 물음은 $b = 0$을 $f(x_t^\omega(z^\omega)) = z_t^\omega$로 바꾼다.
- $\sigma_t$는 $b$의 $z_t^\omega$와 $z^{\omega, t-1}$의 $t$번째 값 $0$을 바꾼다. 그래서 $b = 0$이 되고 셋째 성분은 $z^{\omega, t}$가 된다.
- $x_t^\omega$와 $x_{t+1}^\omega$는 처음 $t$개의 답만으로 정해지므로 $z^{\omega, t}$에서의 값과 $z^\omega$에서의 값이 같다. 그래서 $\tau_t$는 $x_t^\omega(z^\omega)$를 $x_{t+1}^\omega(z^\omega)$로 옮긴다.

이것으로 $t$에서도 성립한다. 마지막 물음과 $\sigma_T$에서도 처음 두 가지가 그대로 일어나므로
$$
v_f = \sum_{\omega \in \Omega} \sqrt{\mu(\omega)}\, e_{(x_T^\omega(z^\omega),\, 0,\, z^\omega,\, \omega)}
$$
이다. $\omega$가 다르면 기저의 원소도 다르고 $r_\omega(z^\omega) = D_\omega(f)$이므로, 사영 측정의 (4)의 (ii)에 의해 결과가 $a$일 확률은 $D_\omega(f) = a$인 $\omega$에서의 $\mu(\omega)$의 합, 곧 $p_R(a \mid f)$이다.

**(5)의 증명.** $X$와 $B$가 유한집합이므로 $\mathcal{F}$도 유한집합이다(함수의 개수와 멱집합의 원소의 개수의 (3)). $\omega \in \Omega$일 때
$$
s(\omega) = \sum_{f \in \mathcal{F},\, D_\omega(f) \in G(f)} \nu(f)
$$
로 두자. 합의 순서를 바꾸면([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (9))
$$
\begin{aligned}
&\sum_{\omega \in \Omega} \mu(\omega)\, s(\omega) \\
&\quad = \sum_{f \in \mathcal{F}} \nu(f) \sum_{\omega \in \Omega,\, D_\omega(f) \in G(f)} \mu(\omega) \\
&\quad \ge \sum_{f \in \mathcal{F}} \nu(f)\, p = p
\end{aligned}
$$
이다. 모든 $\omega$에서 $s(\omega) < p$이면, $\mu(\omega)$의 합이 $1$이고 $\mu(\omega) > 0$인 $\omega$가 있으므로 왼쪽은 $p$보다 작다. 이것은 모순이므로 $s(\omega) \ge p$인 $\omega$가 있고, $D = D_\omega$로 두면 된다.
:::

## 예시와 반례

:::example[두 점에서 정해진 함수 네 개]
$X = \mathbb{Z}_2$, $m = 1$이면 $f$는 네 개입니다. $f(0) = f(1) = 0$이면 $O_f = \mathsf{I}$이고, $f(0) = f(1) = 1$이면 $O_f = \mathsf{I} \otimes \mathsf{X}$입니다. $f(x) = x$이면 $O_f(e_x \otimes e_b) = e_x \otimes e_{b + x}$이므로 $O_f = \mathsf{CNOT}$입니다. $f(x) = x + 1$이면 $O_f = (\mathsf{I} \otimes \mathsf{X})\,\mathsf{CNOT}$입니다. 위상 물음은 차례로 $\mathsf{I}$, $-\mathsf{I}$, $\mathsf{Z}$, $-\mathsf{Z}$입니다. 앞의 둘은 서로 $-1$배이고 뒤의 둘도 그러합니다. (2)의 (iii)이 말하는 것이 이것입니다.
:::

:::example[답을 보고 다음 점을 정하는 알고리즘]
$X = \{1, 2, 3\}$, $m = 1$, $T = 2$라 합시다. 먼저 $1$을 묻고, 답이 $0$이면 $2$를, $1$이면 $3$을 묻고, 둘째 답을 결과로 내는 결정적 고전 알고리즘 $D$를 생각합니다. $q_1$의 값은 $1$이고 $q_2(0) = 2$, $q_2(1) = 3$, $r(z_1, z_2) = z_2$입니다. $f(1) = 1$, $f(2) = 0$, $f(3) = 1$이면 답의 열은 $(1, 1)$이고 $D(f) = 1$입니다. $f(2)$만 $1$로 바꾼 함수 $g$에서도 $D$가 묻는 점은 $1$과 $3$이므로 (3)의 (i)대로 결과가 같습니다. (4)의 양자 알고리즘을 이 $f$에 쓰면 $\Omega$의 원소가 하나일 때 $(x, b, z)$는 $(1, 0, 00)$에서 물음 뒤 $(1, 1, 00)$, 답을 옮긴 뒤 $(1, 0, 10)$, 점을 옮긴 뒤 $(3, 0, 10)$이 되고, 둘째 물음과 옮겨 적기로 $(3, 0, 11)$이 됩니다. $x_0 = 1$로 고르면 $\tau_0$은 아무것도 바꾸지 않습니다.
:::

:::counterexample[답을 지우며 적으려는 물음]
$X = \mathbb{Z}_2$, $m = 1$이고 $f(0) = f(1) = 0$이라 합시다. $e_x \otimes e_b$를 $e_x \otimes e_{f(x)}$로 보내는 선형사상은 $e_0 \otimes e_0$과 $e_0 \otimes e_1$을 모두 $e_0 \otimes e_0$으로 보내므로 단사가 아니고, 유니터리 사상이 아닙니다. 답을 덮어쓰지 않고 더하는 까닭이 이것입니다.
:::

:::counterexample[제어하지 않은 위상 물음만 쓰기]
$X = \mathbb{Z}_2$, $m = 1$이고 $f$는 늘 $0$, $g$는 늘 $1$이라 합시다. $O_f$를 한 번 쓰면 $f(0)$을 알 수 있으므로 둘은 확률 $1$로 구별됩니다. 그러나 $S_f = \mathsf{I}$이고 $S_g = -\mathsf{I}$이므로, $S_f \otimes \mathsf{I}$의 꼴로만 물으면 (2)의 (iii)에 의해 몇 번을 물어도 둘의 결과의 확률이 같습니다. 큐비트 하나로 제어하면 부호가 드러납니다. $S_f$를 $e_0 \otimes h_0$에 제어하여 쓰면 $e_0 \otimes h_0$이 그대로이고, $S_g$를 그렇게 쓰면 $e_0 \otimes h_1$이 됩니다.
:::

## 확인 질문

:::check[물음의 답이 $m$ 비트일 때 $T$번 묻는 결정적 고전 알고리즘의 결과는 많아야 몇 가지입니까?]
$2^{mT}$가지입니다. 결과는 답의 열의 함수이고, (3)의 (ii)에 의해 답의 열은 많아야 $2^{mT}$개입니다. $T = 0$이면 답의 열이 하나이므로 결과도 하나로 정해져 있습니다.
:::

:::check[(4)에서 $\Omega$의 확률이 균등하지 않아도 되는 까닭은 무엇입니까?]
처음 상태벡터의 계수를 $\sqrt{\mu(\omega)}$로 두기 때문입니다. $\mu(\omega) \ge 0$이고 합이 $1$이면 이 벡터의 노름은 $1$입니다. 처음 상태벡터는 $f$에만 달려 있지 않으면 되고, 어떤 상태벡터든 쓸 수 있습니다.
:::
