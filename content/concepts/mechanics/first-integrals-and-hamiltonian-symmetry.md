---
title: 제일적분과 해밀토니안의 대칭
title_en: First Integrals and Symmetries of a Hamiltonian
aliases: [푸아송 정리, 해밀턴 역학의 뇌터 정리, 대칭의 생성자, Poisson's theorem, Hamiltonian Noether theorem, generator of a symmetry]
kind: theorem
field: mechanics
msc: ["70H33", "70H05", "37J06"]
level: undergrad
summary: 어떤 함수가 해밀턴계의 제일적분인 것은 해밀토니안과의 푸아송 괄호가 0 인 것과 같다. 제일적분 둘의 괄호도 제일적분이고, 제일적분의 해밀턴 벡터장은 해밀토니안을 바꾸지 않는 흐름을 준다. 자리에 선형으로 작용하는 대칭이 어떤 보존량을 주는지 식으로 적는다.
requires: [poisson-bracket, hamiltonian-system-in-phase-space, k-times-continuously-differentiable, open-set-in-metric-space, derivative-along-solutions, standard-inner-product, matrix, transpose, matrix-exponential, derivative-of-matrix-exponential, matrix-valued-functions, interval, flow-of-an-autonomous-system, derivative-and-monotonicity]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "3.2.1 소절, p.65; 6.2.4 소절, 식 (6.44), (6.45), Example 6.11, pp.119–120; 문제 6.7, p.122과 부록의 풀이, 식 (A.155), (A.156), p.258"
    checked: original
    note: "(1)–(3)과 (5)는 출처가 다루는 내용이다. 출처는 제일적분이 만드는 흐름이 정준변환이라는 것도 함께 적는데, 이 항목에는 넣지 않았다. 3.2.1 소절은 (5)를 좌표 하나가 해밀토니안에 나타나지 않는 경우로 적는다. 예시 '등방 진동자'의 보존량은 문제 6.7의 것이고, 보존량끼리의 괄호에서 각운동량이 나온다는 것은 풀이의 식 (A.156)에 해당한다."
  - ref: dunajski-integrable-systems
    loc: "1.1절, Definition 1.1.1과 그 뒤의 문단, pp.6–7"
    checked: original
    note: "출처는 해를 따라 일정한 함수를 제일적분이라 하고, 제일적분 둘의 괄호가 0 이 아니면 다시 제일적분이라고 적는다. 괄호가 0 이어도 상수함수이므로 이 항목의 뜻으로는 제일적분이다."
  - ref: cannas-symplectic-geometry
    loc: "5.5절, Proposition 5.12, p.70; 5.6절, Theorem 5.18, p.75"
    checked: original
    note: "Proposition 5.12는 (1)을 심플렉틱 다양체에서 진술한 것이다. 출처가 뇌터의 정리라 부르는 Theorem 5.18은 군의 작용의 모멘트 사상에 대한 것이고, (3)은 변수가 하나인 흐름에서의 같은 관계이다."
  - ref: teschl-ode-dynamical-systems
    loc: "8.3절 Hamiltonian mechanics, 식 (8.50), Theorem 8.9, 식 (8.52), pp.240–241"
    checked: original
    note: "출처는 괄호가 0 인 것으로 제일적분을 말하고, 자리의 흐름이 라그랑지언을 보존할 때 운동량과 벡터장의 곱이 일정하다는 뇌터의 정리를 증명한다. (4)는 벡터장이 선형인 경우를, (5)는 상수인 경우를 해밀토니안 쪽에서 다룬 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $\mathcal{D}$는 $\mathbb{R}^{2n}$의 [[open-set-in-metric-space|열린집합]]이며 $H : \mathcal{D} \to \mathbb{R}$는 [[k-times-continuously-differentiable|두 번 연속미분가능]]하다. 해밀턴 벡터장 $X_F$는 [[hamiltonian-system-in-phase-space|자리–운동량 공간의 해밀턴계]], $\{F, G\}$는 [[poisson-bracket|푸아송 괄호]], 제일적분은 [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 것이다. $\mathcal{D}$ 위의 제일적분은 $\mathcal{D}$ 전체에서의 것이다. 다음이 성립한다.

1. (괄호로 하는 판정) $F : \mathcal{D} \to \mathbb{R}$가 연속미분가능하다고 하자. $F$가 $x' = X_H(x)$의 제일적분인 것은 정확히 $\{F, H\} = 0$일 때이다.
2. (푸아송 정리) $F$, $G$가 두 번 연속미분가능한 $x' = X_H(x)$의 제일적분이면 $\{F, G\}$도 $x' = X_H(x)$의 제일적분이다.
3. (제일적분과 대칭) $F$가 두 번 연속미분가능하면 다음 셋은 서로 같은 말이다.
   - (가) $F$는 $x' = X_H(x)$의 제일적분이다.
   - (나) $H$는 $x' = X_F(x)$의 제일적분이다. 곧 구간에서 정의된 $x' = X_F(x)$의 모든 해를 따라 $H$가 일정하다.
   - (다) $\{F, H\} = 0$이다.
4. (선형인 대칭) $A$가 $n \times n$ [[matrix|실행렬]]이고 $F(q, p) = \langle p, Aq \rangle$라 하자.
   - (i) $X_F(q, p) = (Aq, -A^Tp)$이고, $\mathbb{R}^{2n}$에서 $x' = X_F(x)$의 $(a, b)$에서 출발한 최대 해는 실수 $s$에서의 값이
     $$
     \bigl(\exp(sA)a,\ \exp(-sA^T)b\bigr)
     $$
     인 곡선이다. $\exp$는 [[matrix-exponential|행렬 지수]]이다.
   - (ii) $\mathcal{D}$의 점 $(a, b)$마다 양수 $\varepsilon$이 있어, $|s| < \varepsilon$인 모든 $s$에서 $(\exp(sA)a, \exp(-sA^T)b) \in \mathcal{D}$이고 이 점에서의 $H$의 값이 $H(a, b)$와 같다고 하자. 그러면 $\langle p, Aq \rangle$는 $x' = X_H(x)$의 제일적분이다.
   - (iii) 거꾸로 $\langle p, Aq \rangle$가 $x' = X_H(x)$의 제일적분이고, $0$을 품는 [[interval|구간]] $I$의 모든 $s$에서 $(\exp(sA)a, \exp(-sA^T)b) \in \mathcal{D}$이면, $s \in I$에서 $H$의 이 점에서의 값은 $H(a, b)$와 같다.
5. (평행이동과 나타나지 않는 좌표) $e \in \mathbb{R}^n$이고 $F(q, p) = \langle p, e \rangle$라 하자. $X_F = (e, 0)$이고, $F$가 $x' = X_H(x)$의 제일적분인 것은 정확히 $\mathcal{D}$에서 $\langle H_q, e \rangle = 0$일 때이다. 특히 $1 \le j \le n$일 때 $p_j$가 제일적분인 것은 정확히 $\mathcal{D}$에서 $H_{q_j} = 0$일 때이다.
:::

:::english
Let $\mathcal{D} \subseteq \mathbb{R}^{2n}$ be open and $H : \mathcal{D} \to \mathbb{R}$ twice continuously differentiable. (1) A continuously differentiable $F$ is a first integral of $x' = X_H(x)$ exactly when $\{F, H\} = 0$. (2) (Poisson's theorem) If $F$ and $G$ are twice continuously differentiable first integrals, then $\{F, G\}$ is a first integral. (3) For twice continuously differentiable $F$ the following are equivalent: $F$ is a first integral of $x' = X_H(x)$; $H$ is a first integral of $x' = X_F(x)$, that is, $H$ is constant along every solution of $x' = X_F(x)$ on an interval; $\{F, H\} = 0$. (4) Let $A$ be a real $n \times n$ matrix and $F(q, p) = \langle p, Aq\rangle$. (i) $X_F(q, p) = (Aq, -A^Tp)$, and the maximal solution from $(a, b)$ in $\mathbb{R}^{2n}$ is $(\exp(sA)a, \exp(-sA^T)b)$, $s \in \mathbb{R}$. (ii) If for each $(a, b) \in \mathcal{D}$ there is $\varepsilon > 0$ such that for $|s| < \varepsilon$ this point lies in $\mathcal{D}$ and $H$ takes there the value $H(a, b)$, then $\langle p, Aq\rangle$ is a first integral of $x' = X_H(x)$. (iii) Conversely, if $\langle p, Aq\rangle$ is a first integral and the point stays in $\mathcal{D}$ for all $s$ in an interval $I$ containing $0$, then $H$ has the value $H(a, b)$ there for all $s \in I$. (5) For $F = \langle p, e\rangle$ one has $X_F = (e, 0)$, and $F$ is a first integral exactly when $\langle H_q, e\rangle = 0$ on $\mathcal{D}$. In particular $p_j$ is a first integral exactly when $H_{q_j} = 0$ on $\mathcal{D}$.
:::

## 직관

함수 $F$ 하나는 두 가지로 쓰입니다. 하나는 해를 따라 재어 보는 양이고, 다른 하나는 방정식 $x' = X_F(x)$를 만드는 재료입니다. $H$의 해를 따라 $F$가 변하는 빠르기는 $\{F, H\}$이고, $F$의 해를 따라 $H$가 변하는 빠르기는 $\{H, F\}$입니다. 둘은 부호만 다르므로 하나가 늘 $0$이면 다른 하나도 $0$입니다. 앞의 것이 $0$이라는 말은 $F$가 보존된다는 것이고, 뒤의 것이 $0$이라는 말은 $F$가 만드는 움직임이 $H$를 바꾸지 않는다는 것입니다. 보존량과 대칭이 같은 사실의 두 모습입니다.

[[symmetry-of-constrained-motion|매인 운동의 대칭과 보존량]]에서는 대칭에서 보존량 $\langle \mathsf{M}y', Ay + b_0 \rangle$을 얻었습니다. $p = \mathsf{M}y'$이므로 이것은 $\langle p, Aq \rangle + \langle p, b_0 \rangle$이고, (4)와 (5)의 함수를 더한 것입니다. 거기에서는 질량 행렬을 보존하는 변환만 다루었습니다. 여기에서는 자리에 $\exp(sA)$가, 운동량에 $\exp(-sA^T)$가 작용하고, $H$가 바뀌지 않는다는 조건 하나로 충분합니다. 게다가 거꾸로 보존량에서 대칭을 얻습니다.

운동량이 자리와 같은 행렬로 움직이지 않는 것이 이상해 보일 수 있습니다. $q$를 두 배로 늘이는 변환이면 $p$는 절반이 됩니다. $\langle p, q' \rangle$ 같은 수가 바뀌지 않게 하려면 그래야 합니다. $A$가 반대칭행렬이면 $-A^T = A$이므로, 회전에서는 자리와 운동량이 똑같이 돕니다.

푸아송 정리는 이미 아는 보존량 둘에서 새 보존량을 만드는 방법입니다. 다만 괄호가 $0$이나 이미 아는 함수가 되어 새로 얻는 것이 없는 일도 많습니다.

## 증명

:::idea
모두 $\{F, H\}$를 두 가지로 읽는 것이다. 푸아송 정리는 야코비 항등식에서 두 항이 $0$이 되는 경우이다. 선형인 대칭은 $X_F$의 해를 행렬 지수로 적고 (3)을 쓴다.
:::

:::hint
$\{H, \{F, G\}\}$에 야코비 항등식을 쓴다.
:::

:::proof
**(1)** 푸아송 괄호의 (1)에 의해 $x' = X_H(x)$의 해를 따른 $F$의 도함수는 $\langle \operatorname{grad} F, X_H \rangle = \{F, H\}$이다. 제일적분의 정의는 이 함수가 $\mathcal{D}$의 모든 점에서 $0$이라는 것이다.

**(2)** 푸아송 괄호의 (1)에 의해 $\{F, G\}$는 연속미분가능하다. (1)에 의해 $\{F, H\} = 0$, $\{G, H\} = 0$이고, 야코비 항등식에 의해
$$
\begin{aligned}
&\{H, \{F, G\}\} \\
&\quad = -\{F, \{G, H\}\} - \{G, \{H, F\}\} \\
&\quad = 0
\end{aligned}
$$
이다. 따라서 $\{\{F, G\}, H\} = 0$이고 (1)을 쓴다.

**(3)** (1)에 의해 (가)와 (다)는 같은 말이다. $F$가 두 번 연속미분가능하므로 $F$와 $H$를 바꾸어 (1)을 쓸 수 있고, (나)는 $\{H, F\} = 0$과 같다. $\{H, F\} = -\{F, H\}$이므로 (나)와 (다)가 같은 말이다. (나)의 둘째 문장은 [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 (2)이다. 구간에서 정의된 해는 모두 최대 해의 시각을 옮겨 제한한 것이기 때문이다([[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (8)의 (i)).

**(4)** (i) $F(q, p) = \langle p, Aq \rangle = \langle A^Tp, q \rangle$이므로 $F_p = Aq$, $F_q = A^Tp$이다. [[derivative-of-matrix-exponential|행렬 지수의 미분]]의 (2)를 $A$와 $-A^T$에 쓰면 주어진 곡선은 모든 실수에서 $x' = X_F(x)$를 만족하고 $s = 0$에서 $(a, b)$이다. $\mathbb{R}$ 전체에서 정의된 해이므로 최대 해이다.

(ii) $(a, b) \in \mathcal{D}$이고 $x(s)$를 (i)의 곡선이라 하자. 푸아송 괄호의 (4)의 (i)에서 $H$와 $F$의 자리를 바꾸면 $|s| < \varepsilon$에서 $(H \circ x)'(s) = \{H, F\}(x(s))$이다. $H \circ x$가 상수함수이므로 $s = 0$에서 $\{H, F\}(a, b) = 0$이다. $(a, b)$가 임의이므로 $\{F, H\} = 0$이고 (1)을 쓴다.

(iii) (3)에 의해 $\{H, F\} = 0$이고, $I$에서 $(H \circ x)' = \{H, F\} \circ x = 0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 $H \circ x$는 $I$에서 상수함수이다.

**(5)** $F_p = e$이고 $F_q = 0$이므로 $X_F = (e, 0)$이고 $\{F, H\} = -\langle e, H_q \rangle$이다. (1)을 쓴다. $e$가 $j$번째 성분만 $1$이고 나머지가 $0$이면 $F = p_j$이다. $\square$
:::

## 예시와 반례

:::example[등방 진동자]
$\omega$가 양수이고 $H = \tfrac{1}{2}(\lVert p \rVert^2 + \omega^2\lVert q \rVert^2)$이라 합시다. 모든 $i$, $j$에서
$$
A_{ij} = \tfrac{1}{2}(p_ip_j + \omega^2q_iq_j)
$$
는 제일적분입니다. $\{q_iq_j, H\} = q_ip_j + q_jp_i$이고 $\{p_ip_j, H\} = -\omega^2(q_ip_j + q_jp_i)$이기 때문입니다. $n = 2$에서 $L = q_1p_2 - q_2p_1$이라 하면
$$
\begin{aligned}
\{A_{11}, A_{12}\} &= \tfrac{1}{2}\omega^2L, \\
\{L, A_{12}\} &= A_{22} - A_{11}
\end{aligned}
$$
입니다. 푸아송 정리에 따라 괄호가 다시 제일적분입니다. $A_{11}$과 $A_{12}$에서 각운동량을 얻었습니다.
:::

:::example[자유 입자의 운동량과 각운동량]
$n = 2$이고 $H = \tfrac{1}{2}\lVert p \rVert^2$이면 $p_1$과 $L = q_1p_2 - q_2p_1$은 제일적분이고 $\{p_1, L\} = -p_2$입니다. 두 보존량에서 셋째 보존량 $p_2$를 얻습니다. 그런데 $p_1$과 $p_2$의 괄호는 $0$이므로 이 둘에서는 새로 얻는 것이 없습니다.
:::

:::example[자리를 늘이는 변환]
$A = I_n$이면 $\exp(sA)q = \exp(s)q$이고 운동량은 $\exp(-s)p$입니다. $H$가 이 변환에서 바뀌지 않으면 $\langle p, q \rangle$이 보존됩니다. $n = 1$이고 $H = \tfrac{1}{2}q^2p^2$이면 그렇습니다. 자유 입자의 $H = \tfrac{1}{2}\lVert p \rVert^2$은 $\exp(-2s)$배가 되고, $\langle p, q \rangle$의 변화율은 $\lVert p \rVert^2$입니다.
:::

:::counterexample[한 점에서만 괄호가 0 인 경우]
$n = 1$이고 $H = \tfrac{1}{2}p^2$이라 합시다. $\{q, H\} = p$는 $p = 0$에서 $0$입니다. $p = 0$인 점에서 출발한 해는 멈추어 있으므로 그 해를 따라서는 $q$가 일정합니다. 그러나 다른 해에서는 $q$가 변하므로 $q$는 제일적분이 아닙니다. (1)은 정의역의 모든 점에서 괄호가 $0$일 것을 요구합니다.
:::

## 확인 질문

:::check[H 자신이 만드는 대칭은 무엇이고 어떤 보존량에 대응하는가?]
$F = H$로 두면 $x' = X_H(x)$의 흐름, 곧 시각을 흘려보내는 변환입니다. $\{H, H\} = 0$이므로 $H$는 이 변환에서 바뀌지 않고, 대응하는 보존량은 $H$ 자신입니다.
:::

:::check[F 가 제일적분이면 F² 이나 exp(F) 와 H 의 괄호는 무엇인가?]
모두 $0$입니다. 푸아송 괄호의 (2)에 의해 $\{\chi \circ F, H\} = (\chi' \circ F)\{F, H\}$이기 때문입니다. 이런 함수는 $F$의 값으로 정해지므로 새로운 정보를 주지 않습니다.
:::
