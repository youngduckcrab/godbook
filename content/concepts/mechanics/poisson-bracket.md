---
title: 푸아송 괄호
title_en: Poisson Bracket
aliases: [푸아송 괄호의 야코비 항등식, 정준 교환 관계, Poisson brackets, Jacobi identity for the Poisson bracket, canonical commutation relations]
kind: theorem
field: mechanics
msc: ["70H05", "53D17", "17B63"]
level: undergrad
summary: 자리–운동량 공간의 두 함수에 새 함수를 주는 푸아송 괄호를 정의한다. 해를 따른 함수의 변화율은 해밀토니안과의 괄호이고, 두 번 연속미분가능한 함수에서 야코비 항등식이 성립한다. 괄호의 해밀턴 벡터장은 두 해밀턴 벡터장의 교환자이며, 매끄러운 함수 전체는 리 대수가 된다.
requires: [hamiltonian-system-in-phase-space, standard-inner-product, open-set-in-metric-space, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, vector-fields-and-forms, chain-rule-along-a-curve, differentiation-rules-in-rn, partial-derivative, hessian-matrix, self-adjoint-map, jacobian-matrix, transpose, lie-algebra, connected-space, zero-derivative-on-connected-open-set, interval, continuously-differentiable, vector-space-over-a-field, smooth-map-on-a-subset]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "6.2.3 소절, 식 (6.30)–(6.38), pp.116–118"
    checked: original
    note: "출처는 심플렉틱 형식의 역행렬로 괄호를 정의하고, 정준 좌표에서의 식이 이 항목의 정의와 같다. 야코비 항등식의 증명은 생략한다고 적는다. 매끄러움의 차수는 적지 않는다."
  - ref: dunajski-integrable-systems
    loc: "1.1절, 식 (1.1.1)과 그 뒤, p.5"
    checked: original
    note: "정의의 부호가 이 항목과 같다. 야코비 항등식은 증명 없이 적고, 시각에도 의존하는 함수의 변화율을 정준 좌표의 방정식을 이끄는 데 쓴다."
  - ref: cannas-symplectic-geometry
    loc: "5.1절, Proposition 5.3, Definition 5.4, Definition 5.5, p.60"
    checked: original
    note: "출처는 심플렉틱 다양체 위의 매끄러운 함수에서 같은 부호로 괄호를 정하고, (6)의 등식을 다양체의 리 미분으로 얻는다. 이 항목은 헤세 행렬의 대칭으로 (6)을 먼저 보이고 거기에서 (5)를 얻는다."
  - ref: teschl-ode-dynamical-systems
    loc: "8.3절 Hamiltonian mechanics, 식 (8.48), (8.49), p.240; 연습문제 8.10, p.242"
    checked: original
    note: "출처의 괄호는 이 항목의 괄호와 부호가 반대이고, 그래서 해를 따른 변화율 (8.48)에서 해밀토니안이 앞에 놓인다. 쌍선형, 반대칭, 야코비 항등식, 곱의 규칙은 연습문제 8.10으로 둔다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $\mathcal{D}$는 $\mathbb{R}^{2n}$의 [[open-set-in-metric-space|열린집합]]이다. $(q, p)$, $\mathbb{J}$, $F_q$, $F_p$, 해밀턴 벡터장 $X_F = \mathbb{J}\operatorname{grad} F$, 해밀턴 방정식은 [[hamiltonian-system-in-phase-space|자리–운동량 공간의 해밀턴계]]의 것이다.

**푸아송 괄호.** $F, G : \mathcal{D} \to \mathbb{R}$가 [[k-times-continuously-differentiable|연속미분가능]]할 때
$$
\begin{aligned}
\{F, G\} &= \langle F_q, G_p \rangle - \langle F_p, G_q \rangle \\
&= F_{q_1}G_{p_1} - F_{p_1}G_{q_1} + \cdots \\
&\quad + F_{q_n}G_{p_n} - F_{p_n}G_{q_n}
\end{aligned}
$$
로 정한 연속함수 $\{F, G\} : \mathcal{D} \to \mathbb{R}$를 $F$와 $G$의 **푸아송 괄호**(Poisson bracket)라 한다. 함수 둘 사이의 이 기호는 원소가 둘인 집합의 기호와 뜻이 다르다. 다음이 성립한다. $F$, $G$, $K$는 $\mathcal{D}$ 위의 연속미분가능한 함수이다.

1. (벡터장으로 쓰기) $\mathcal{D}$의 모든 점에서
   $$
   \begin{aligned}
   \{F, G\} &= \langle \operatorname{grad} F, \mathbb{J}\operatorname{grad} G \rangle \\
   &= \langle \operatorname{grad} F, X_G \rangle \\
   &= -\langle \operatorname{grad} G, X_F \rangle \\
   &= \langle X_F, \mathbb{J}X_G \rangle
   \end{aligned}
   $$
   이다. $k$가 $0$ 이상인 정수이고 $F$, $G$가 $k + 1$번 연속미분가능하면 $\{F, G\}$는 $k$번 연속미분가능하다.
2. (계산 규칙) $\{G, F\} = -\{F, G\}$이고 $\{F, F\} = 0$이다. $\alpha$, $\beta$가 실수이면 $\{\alpha F + \beta G, K\} = \alpha\{F, K\} + \beta\{G, K\}$이다. 또
   $$
   \begin{aligned}
   &\{F, GK\} \\
   &\quad = G\{F, K\} + K\{F, G\}
   \end{aligned}
   $$
   이다. $\chi$가 [[interval|구간]] $J$ 위의 [[continuously-differentiable|연속미분가능한 함수]]이고 $F$의 값이 모두 $J$에 있으면 $\{\chi \circ F, G\} = (\chi' \circ F)\{F, G\}$이다.
3. (좌표 함수) $q_i$, $p_i$를 $\mathcal{D}$ 위의 좌표 함수로 보면 모든 $i$, $j$에서
   $$
   \begin{gathered}
   \{q_i, q_j\} = 0, \quad \{p_i, p_j\} = 0, \\
   \{q_i, G\} = G_{p_i}, \quad \{p_i, G\} = -G_{q_i}
   \end{gathered}
   $$
   이다. 특히 $\{q_i, p_i\} = 1$이고 $i \ne j$이면 $\{q_i, p_j\} = 0$이다.
4. (해를 따른 변화율)
   - (i) $H : \mathcal{D} \to \mathbb{R}$가 두 번 연속미분가능하고 $x : I \to \mathcal{D}$가 구간 $I$ 위의 $x' = X_H(x)$의 해이면, 모든 $t \in I$에서
     $$
     (F \circ x)'(t) = \{F, H\}(x(t))
     $$
     이다.
   - (ii) $\widetilde{\mathcal{D}}$가 $\mathbb{R}^{1+2n}$의 열린집합이고, $(t, q, p)$의 함수 $F, H : \widetilde{\mathcal{D}} \to \mathbb{R}$가 각각 한 번, 두 번 연속미분가능하며, $\{F, H\}$를 $t$를 고정하고 $(q, p)$의 함수로 본 괄호라 하자. $(q, p)$가 $H$의 해밀턴 방정식의 해이면 $t$에서의 값이 $F(t, q(t), p(t))$인 함수의 도함수는 $F_t + \{F, H\}$의 $(t, q(t), p(t))$에서의 값이다.
5. (야코비 항등식) $F$, $G$, $K$가 두 번 연속미분가능하면
   $$
   \begin{aligned}
   &\{F, \{G, K\}\} + \{G, \{K, F\}\} \\
   &\quad + \{K, \{F, G\}\} = 0
   \end{aligned}
   $$
   이다.
6. (벡터장의 교환자) $F$, $G$가 두 번 연속미분가능하면 $\mathcal{D}$의 모든 점 $x$에서
   $$
   \begin{aligned}
   X_{\{F, G\}}(x) &= DX_F(x)X_G(x) \\
   &\quad - DX_G(x)X_F(x)
   \end{aligned}
   $$
   이다. 연속미분가능한 $X, Y : \mathcal{D} \to \mathbb{R}^{2n}$에 대하여 $x$에서의 값이 $DY(x)X(x) - DX(x)Y(x)$인 사상을 $[X, Y]$로 쓰면 $X_{\{F, G\}} = -[X_F, X_G]$이다.
7. (리 대수) $\mathcal{D}$ 위의 [[smooth-map-on-a-subset|매끄러운]] 함수, 곧 모든 자연수 $k$에서 $k$번 연속미분가능한 함수 전체의 집합을 $C^\infty(\mathcal{D})$로 쓴다.
   - (i) $C^\infty(\mathcal{D})$는 점마다의 덧셈과 실수배, 푸아송 괄호에 관하여 $\mathbb{R}$ 위의 [[lie-algebra|리 대수]]이다.
   - (ii) $\mathcal{D} = \mathbb{R}^{2n}$이고 $2n \times 2n$ [[self-adjoint-map|대칭행렬]] $S$에 대하여 $Q_S(x) = \tfrac{1}{2}\langle Sx, x \rangle$라 하자. $X_{Q_S}(x) = \mathbb{J}Sx$이고, 대칭행렬 $S$, $T$에 대하여 $S\mathbb{J}T - T\mathbb{J}S$는 대칭행렬이며
     $$
     \{Q_S, Q_T\} = Q_{S\mathbb{J}T - T\mathbb{J}S}
     $$
     이다. 따라서 함수 $Q_S$ 전체는 $C^\infty(\mathbb{R}^{2n})$의 부분 리 대수이다.
8. (모든 좌표와의 괄호가 0 인 함수) $\mathcal{D}$가 [[connected-space|연결 부분집합]]이라 하자. 모든 $i$에서 $\{F, q_i\} = 0$이고 $\{F, p_i\} = 0$이면 $F$는 상수함수이다. 특히 $\mathcal{D}$ 위의 연속미분가능한 모든 함수와의 괄호가 $0$인 연속미분가능한 함수는 상수함수뿐이다.
:::

:::english
Let $\mathcal{D} \subseteq \mathbb{R}^{2n}$ be open, and let $F, G, K$ be continuously differentiable on $\mathcal{D}$. The **Poisson bracket** of $F$ and $G$ is the continuous function $\{F, G\} = \langle F_q, G_p\rangle - \langle F_p, G_q\rangle$. (1) $\{F, G\} = \langle \operatorname{grad} F, \mathbb{J}\operatorname{grad} G\rangle = \langle \operatorname{grad} F, X_G\rangle = -\langle \operatorname{grad} G, X_F\rangle = \langle X_F, \mathbb{J}X_G\rangle$; if $F$, $G$ are $k + 1$ times continuously differentiable, then $\{F, G\}$ is $k$ times continuously differentiable. (2) The bracket is antisymmetric and bilinear, $\{F, F\} = 0$, $\{F, GK\} = G\{F, K\} + K\{F, G\}$, and $\{\chi \circ F, G\} = (\chi' \circ F)\{F, G\}$. (3) $\{q_i, q_j\} = \{p_i, p_j\} = 0$, $\{q_i, G\} = G_{p_i}$, $\{p_i, G\} = -G_{q_i}$; in particular $\{q_i, p_i\} = 1$ and $\{q_i, p_j\} = 0$ for $i \ne j$. (4) (i) Along a solution $x$ of $x' = X_H(x)$ one has $(F \circ x)' = \{F, H\} \circ x$. (ii) If $F$ and $H$ also depend on $t$, the derivative of $F(t, q(t), p(t))$ along a solution is $F_t + \{F, H\}$, the bracket being taken for fixed $t$. (5) (Jacobi identity) For twice continuously differentiable $F, G, K$ the cyclic sum displayed above vanishes. (6) For twice continuously differentiable $F, G$, $X_{\{F, G\}} = DX_F\,X_G - DX_G\,X_F = -[X_F, X_G]$, where $[X, Y] = DY\,X - DX\,Y$. (7) (i) The set $C^\infty(\mathcal{D})$ of smooth functions is a real Lie algebra under the Poisson bracket. (ii) For symmetric $S$ let $Q_S(x) = \tfrac{1}{2}\langle Sx, x\rangle$ on $\mathbb{R}^{2n}$. Then $X_{Q_S}(x) = \mathbb{J}Sx$ and $\{Q_S, Q_T\} = Q_{S\mathbb{J}T - T\mathbb{J}S}$, with $S\mathbb{J}T - T\mathbb{J}S$ symmetric, so the functions $Q_S$ form a Lie subalgebra. (8) If $\mathcal{D}$ is connected and $\{F, q_i\} = \{F, p_i\} = 0$ for all $i$, then $F$ is constant; in particular only constants have zero bracket with every continuously differentiable function.
:::

## 직관

해밀턴 방정식을 풀지 않고 어떤 양 $F$가 어떻게 변하는지 알고 싶다고 합시다. $F$를 해를 따라 미분하면 $\langle \operatorname{grad} F, X_H \rangle$이고, 이 값은 처음 자리를 몰라도 $F$와 $H$의 편도함수로 적힙니다. 이 식이 푸아송 괄호 $\{F, H\}$입니다. 괄호가 $0$이면 $F$는 보존됩니다.

$F$와 $H$를 바꾸면 부호만 달라집니다. $H$의 해를 따라 $F$가 변하는 빠르기와 $F$의 해를 따라 $H$가 변하는 빠르기가 부호만 다르다는 뜻입니다. 두 함수가 이렇게 대등한 자리에 서는 것은 라그랑주 방정식에서는 보이지 않던 일입니다.

야코비 항등식은 풀어 적으면 이계도함수가 여럿 나오는 긴 식이지만, 성립하는 까닭은 헤세 행렬이 대칭이라는 것 하나입니다. $\{K, \{F, G\}\}$를 계산하면 $F$의 헤세 행렬에 $X_G$와 $X_K$를 넣은 수와 $G$의 헤세 행렬에 $X_F$와 $X_K$를 넣은 수가 나옵니다. 세 괄호를 더하면 함수마다 같은 수가 부호를 바꾸어 두 번 나오고 모두 지워집니다.

(3)은 자리와 운동량이 짝을 이룬다는 것을 괄호로 적은 것입니다. $i$번째 자리는 $i$번째 운동량과만 $0$이 아닌 괄호를 갖습니다.

## 증명

:::idea
(1)–(4)는 정의와 연쇄법칙이다. $\{F, G\}$의 그래디언트를 헤세 행렬로 적으면 $\operatorname{Hess} F\,X_G - \operatorname{Hess} G\,X_F$이고, 여기에 $\mathbb{J}$를 곱한 것이 (6), $X_K$와 내적한 것이 (5)이다.
:::

:::hint
$\mathbb{J}^T = -\mathbb{J}$를 써서 $\langle \operatorname{grad} F, \mathbb{J}w \rangle = -\langle X_F, w \rangle$임을 확인한다.
:::

:::hint
$a = \langle \operatorname{Hess} F\,X_G, X_K \rangle$처럼 이름을 붙이고 세 괄호를 $a$와 그 짝들로 적는다.
:::

:::proof
**(1)** $\mathbb{J}\operatorname{grad} G = (G_p, -G_q)$이므로 $\langle \operatorname{grad} F, \mathbb{J}\operatorname{grad} G \rangle = \langle F_q, G_p \rangle - \langle F_p, G_q \rangle$이고, $X_G = \mathbb{J}\operatorname{grad} G$이다. $\mathbb{J}^T = -\mathbb{J}$이므로
$$
\begin{aligned}
&\langle \operatorname{grad} F, \mathbb{J}\operatorname{grad} G \rangle \\
&\quad = -\langle \mathbb{J}\operatorname{grad} F, \operatorname{grad} G \rangle
\end{aligned}
$$
이고 이것이 셋째 식이다. $\mathbb{J}\mathbb{J} = -I_{2n}$이므로 $\mathbb{J}X_G = -\operatorname{grad} G$이고, 셋째 식에서 넷째 식을 얻는다. $F$, $G$의 편도함수가 $k$번 연속미분가능하면 그 곱의 합도 그렇다([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (2)).

**(2)** 반대칭과 $\{F, F\} = 0$은 정의에서 바로 나오고, 쌍선형은 그래디언트의 선형성에서 나온다. [[vector-fields-and-forms|벡터장과 형식]]의 (7)의 (i)에 의해 $\operatorname{grad}(GK) = G\operatorname{grad} K + K\operatorname{grad} G$이므로 (1)의 첫 식에서 곱의 규칙을 얻는다. $\operatorname{grad}(\chi \circ F) = (\chi' \circ F)\operatorname{grad} F$이므로(규칙의 (6)) 마지막 식도 성립한다.

**(3)** $q_i$의 그래디언트는 $i$번째 성분만 $1$이고 나머지가 $0$이며, $p_i$의 그래디언트는 $n + i$번째 성분만 $1$이다. 정의에 넣으면 된다.

**(4)** (i) [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해 도함수는 $\langle \operatorname{grad} F(x(t)), X_H(x(t)) \rangle$이고 (1)의 둘째 식을 쓴다. (ii) 곡선 $(t, q(t), p(t))$에 같은 연쇄법칙을 쓰면 $F_t + \langle F_q, q' \rangle + \langle F_p, p' \rangle$이고, 해밀턴 방정식을 넣으면 $F_t + \langle F_q, H_p \rangle - \langle F_p, H_q \rangle$이다.

**(6)** $F$, $G$가 두 번 연속미분가능하다고 하자. $u = \operatorname{grad} F$, $w = \operatorname{grad} G$라 하면 $\{F, G\} = \langle u, \mathbb{J}w \rangle$이고, $u$와 $\mathbb{J}w$의 야코비 행렬은 $\operatorname{Hess} F$와 $\mathbb{J}\operatorname{Hess} G$이다. 성분마다 곱의 미분을 하면
$$
\begin{aligned}
&\operatorname{grad}\{F, G\} \\
&\; = (\operatorname{Hess} F)^T\,\mathbb{J}w + (\mathbb{J}\operatorname{Hess} G)^T u \\
&\; = \operatorname{Hess} F\,\mathbb{J}w - \operatorname{Hess} G\,\mathbb{J}u \\
&\; = \operatorname{Hess} F\,X_G \\
&\qquad - \operatorname{Hess} G\,X_F \qquad (\ast)
\end{aligned}
$$
이다. 헤세 행렬이 대칭이라는 것([[hessian-matrix|헤세 행렬]]의 (2))과 $\mathbb{J}^T = -\mathbb{J}$를 썼다. 왼쪽에 $\mathbb{J}$를 곱하고 $[DX_F] = \mathbb{J}\operatorname{Hess} F$(자리–운동량 공간의 해밀턴계의 (3))를 쓰면 첫 식이다. 둘째 식은 $[X_F, X_G]$의 정의이다.

**(5)** (1)에 의해 $\{F, G\}$ 등은 연속미분가능하므로 식에 뜻이 있다. 헤세 행렬이 대칭이므로 다음 세 수는 두 벡터의 순서를 바꾸어도 같다.
$$
\begin{aligned}
a &= \langle \operatorname{Hess} F\,X_G, X_K \rangle, \\
b &= \langle \operatorname{Hess} G\,X_K, X_F \rangle, \\
c &= \langle \operatorname{Hess} K\,X_F, X_G \rangle
\end{aligned}
$$
(1)의 셋째 식과 ($\ast$)에 의해
$$
\begin{aligned}
&\{K, \{F, G\}\} \\
&\quad = -\langle \operatorname{grad}\{F, G\}, X_K \rangle = -a + b
\end{aligned}
$$
이다. $F$, $G$, $K$를 차례로 $G$, $K$, $F$로 바꾸면 $a$, $b$, $c$는 차례로 $b$, $c$, $a$가 되므로 $\{F, \{G, K\}\} = -b + c$이고, 한 번 더 바꾸면 $\{G, \{K, F\}\} = -c + a$이다. 셋을 더하면 $0$이다.

**(7)** (i) 매끄러운 함수의 합, 실수배와 괄호는 규칙의 (2)와 (1)에 의해 매끄럽다. 쌍선형과 교대는 (2), 야코비 항등식은 (5)이다. (ii) $S$가 대칭이므로 $\operatorname{grad} Q_S(x) = Sx$이고 $X_{Q_S}(x) = \mathbb{J}Sx$이다. $M = S\mathbb{J}T$라 하면
$$
\begin{aligned}
\{Q_S, Q_T\}(x) &= \langle Sx, \mathbb{J}Tx \rangle \\
&= \langle x, Mx \rangle \\
&= \tfrac{1}{2}\langle (M + M^T)x, x \rangle
\end{aligned}
$$
이고 $M^T = T\mathbb{J}^T S = -T\mathbb{J}S$이다. $M + M^T$는 대칭행렬이다. $Q_S + Q_T = Q_{S+T}$이고 $\alpha Q_S = Q_{\alpha S}$이므로 함수 $Q_S$ 전체는 부분공간이고, 괄호에 닫혀 있다.

**(8)** (3)과 반대칭에 의해 $\{F, q_i\} = -F_{p_i}$이고 $\{F, p_i\} = F_{q_i}$이므로 모든 점에서 $\operatorname{grad} F = 0$이다. [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 (4)에 의해 $F$는 상수함수이다. $q_i$, $p_i$는 연속미분가능하므로 둘째 문장이 나온다. 상수함수의 괄호는 모두 $0$이다. $\square$
:::

## 예시와 반례

:::example[이차식 세 개]
$n = 1$이면
$$
\begin{aligned}
\{q^2, p^2\} &= 4qp, \\
\{q^2, qp\} &= 2q^2, \\
\{p^2, qp\} &= -2p^2
\end{aligned}
$$
입니다. $q^2$, $qp$, $p^2$의 일차결합 전체는 (7)의 (ii)의 부분 리 대수이고 $3$차원입니다.
:::

:::example[자유 입자와 시각에 의존하는 함수]
$n = 1$이고 $H = \tfrac{1}{2}p^2$이라 합시다. $F(t, q, p) = q - tp$이면 $F_t = -p$이고 $\{F, H\} = p$이므로 $F$는 해를 따라 일정합니다. 실제로 $q(t) = q(0) + tp$이므로 $F$의 값은 처음 자리입니다. $t$를 고정한 함수 $q - tp$는 $x' = X_H(x)$의 제일적분이 아닙니다. 해를 따라 일정한지를 물을 때는 $F_t$를 빼놓지 않아야 합니다.
:::

:::counterexample[한 번만 연속미분가능한 함수의 괄호]
$n = 1$이고 $F(q, p) = q|q|$라 합시다. $F_q = 2|q|$이므로 $F$는 연속미분가능하고 $\{F, p\} = 2|q|$입니다. 이 함수는 $q = 0$에서 미분가능하지 않으므로 $p$와의 괄호를 한 번 더 말할 수 없습니다. 야코비 항등식에서 두 번 연속미분가능을 가정하는 까닭입니다.
:::

:::counterexample[연결이 아닌 정의역]
$\mathcal{D}$가 $\{(q, p) : q_1 \ne 0\}$이고 $F$가 $q_1 > 0$에서 $1$, $q_1 < 0$에서 $0$이면, $F$는 연속미분가능하고 모든 함수와의 괄호가 $0$이지만 상수함수가 아닙니다.
:::

## 확인 질문

:::check[{F, G} 가 상수이면 X_F 와 X_G 의 교환자는 무엇인가?]
$F$, $G$가 두 번 연속미분가능하면 (6)에 의해 $[X_F, X_G] = -X_{\{F, G\}} = 0$입니다. $\{F, G\} = 0$일 때만이 아니라 $\{q_1, p_1\} = 1$과 같은 경우에도 그렇습니다. 실제로 $X_{q_1}$과 $X_{p_1}$은 상수 벡터장입니다.
:::

:::check[{F, G} = 0 이고 {G, K} = 0 이면 {F, K} = 0 인가?]
아닙니다. $n = 2$에서 $F = q_1$, $G = q_2$, $K = p_1$이면 앞의 둘은 $0$이고 $\{F, K\} = 1$입니다. 더 간단하게는 $G$를 상수함수로 잡아도 됩니다.
:::
