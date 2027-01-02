---
title: 약한 꼴의 노이만 문제
title_en: The Neumann Problem in Weak Form
aliases: [노이만 문제의 약한 해, 푸앵카레–비르팅거 부등식, 평균을 뺀 푸앵카레 부등식, 자연 경계조건, weak Neumann problem, Poincaré–Wirtinger inequality, natural boundary condition, compatibility condition]
kind: theorem
field: partial-differential-equations
msc: ["35J25", "35D30", "35J20"]
level: undergrad
summary: "𝐇¹ 이 𝐋² 에 콤팩트하게 들어가는 유계 연결 열린집합에서는 평균을 뺀 원소가 약한 기울기로 눌린다. 노이만 문제의 약한 해는 오른쪽의 적분이 0 일 때, 그리고 그때만 있고 상수만큼을 빼고 하나이다. 경계까지 매끄러운 함수에서는 모든 𝐇¹ 의 원소로 시험한다는 것만으로 바깥 법선 방향의 미분계수가 0 이라는 조건이 나온다."
requires: [open-set-in-metric-space, l2-space-of-an-open-set, sobolev-space-h1, weak-derivative, connected-space, compact-operator, gluing-and-extension-across-circles-and-faces, rellich-theorem, eigenvalues-of-a-compactly-embedded-form, local-approximation-in-h1, riesz-representation-in-hilbert-space, change-of-variables-in-l2, product-and-change-of-variables-in-h1, boundary-trace-on-circles, slices-and-boundary-trace-on-a-box, mollification-in-l2, smooth-bump-functions, weak-solution-of-the-dirichlet-problem]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Neumann Problem 소절 (elliptic.tex:655–865), Existence and Uniqueness of Solutions 절, −lap u + u = f 의 노이만 문제의 보기 (elliptic.tex:2237–2356)"
    checked: original
    note: "𝐇¹ 전체로 시험하는 약한 꼴을 세우고, 매끄러운 약한 해에서 경계조건을 얻으며, −lap u + u = f 의 존재를 강압성으로 보인다. 이 항목은 0 차 항이 없는 방정식의 풀림 조건을 고윳값의 정리에서 얻는다."
  - ref: clason-finite-element-methods
    loc: "2.2 Weak solution of elliptic PDEs, 식 (2.6) (p.20), Theorem 2.8 의 (b) (p.22)"
    checked: original
    note: "경계의 자료 g 가 있는 노이만 문제의 약한 꼴과, 0 차 항의 계수가 일차 항의 계수로 정해지는 수보다 클 때의 존재와 유일성을 적는다. 여기서는 g = 0 인 경우만 다룬다."
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 6, Neumann boundary conditions (pp.42–43)"
    checked: original
    note: "고유함수에 대하여, 𝐇¹ 전체로 시험하면 법선 방향의 미분계수가 0 이 된다는 것을 그린의 공식으로 보인다. (5)의 논증이 이것과 같고, 여기서는 원판과 상자에서만 한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 유계 [[open-set-in-metric-space|열린집합]]이다. $\mathbf{L}^2(\Omega)$와 $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathbf{H}^1(\Omega)$와 그 노름은 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\mathsf{D}_j$는 [[weak-derivative|약한 도함수]]의 것이고
$$
\langle \mathsf{D}v, \mathsf{D}u \rangle = \sum_{j=1}^{n}\langle \mathsf{D}_jv, \mathsf{D}_ju \rangle
$$
이다. $J_\Omega1$은 값이 $1$인 상수함수가 주는 원소이고, $u \in \mathbf{L}^2(\Omega)$의 **평균**은 실수 $\overline{u} = \langle u, J_\Omega1 \rangle/\lVert J_\Omega1 \rVert^2$이다.

**노이만 문제의 약한 해.** $f \in \mathbf{L}^2(\Omega)$라 하자. 모든 $v \in \mathbf{H}^1(\Omega)$에서
$$
\langle \mathsf{D}v, \mathsf{D}u \rangle = \langle v, f \rangle
$$
인 $u \in \mathbf{H}^1(\Omega)$를 $-\operatorname{lap}u = f$의 **노이만 문제의 약한 해**라 한다. 시험하는 $v$가 $\mathbf{H}^1_0(\Omega)$가 아니라 $\mathbf{H}^1(\Omega)$ 전체를 움직인다.

(1)과 (2)에서 $\Omega$는 [[connected-space|연결]]이고, 포함사상 $\mathbf{H}^1(\Omega) \to \mathbf{L}^2(\Omega)$는 [[compact-operator|콤팩트 작용소]]라고 가정한다. 평면의 원판과 고리, 그리고 $n \ge 1$인 상자 $\{x : a_i < x_i < b_i\}$는 이 가정을 만족한다([[gluing-and-extension-across-circles-and-faces|이어 붙이기와 바깥으로 늘이기]]의 (5), [[rellich-theorem|렐리히 정리]]의 (2)의 (i)).

1. (푸앵카레–비르팅거 부등식) $\Omega$만으로 정해지는 실수 $C_\Omega > 0$이 있어 모든 $u \in \mathbf{H}^1(\Omega)$에서
   $$
   \lVert u - \overline{u}\,J_\Omega1 \rVert \le C_\Omega\lVert \mathsf{D}u \rVert
   $$
   이다.
2. (풀리는 조건) $f \in \mathbf{L}^2(\Omega)$라 하자. $-\operatorname{lap}u = f$의 노이만 문제의 약한 해가 있는 것은 정확히 $\langle f, J_\Omega1 \rangle = 0$일 때이다. 이때 두 약한 해의 차는 상수함수가 주는 원소이고, $\overline{u} = 0$인 약한 해 $u$는 정확히 하나이며 (1)의 $C_\Omega$로
   $$
   \begin{gathered}
   \lVert \mathsf{D}u \rVert \le C_\Omega\lVert f \rVert, \\
   \lVert u \rVert \le C_\Omega^2\lVert f \rVert
   \end{gathered}
   $$
   이다.
3. ($0$차 항이 있으면) $\Omega$가 연결이 아니거나 포함사상이 콤팩트가 아니어도, 모든 $f \in \mathbf{L}^2(\Omega)$에 대하여 모든 $v \in \mathbf{H}^1(\Omega)$에서
   $$
   \langle \mathsf{D}v, \mathsf{D}u \rangle + \langle v, u \rangle = \langle v, f \rangle
   $$
   인 $u \in \mathbf{H}^1(\Omega)$가 정확히 하나 있고 $\lVert u \rVert_{\mathbf{H}^1} \le \lVert f \rVert$이다. 이것은 $-\operatorname{lap}u + u = f$의 노이만 문제를 약한 꼴로 적은 것이다.
4. (원판의 크기에 따르지 않는 상수) 다음을 만족하는 실수 $C$가 있다. 모든 $p \in \mathbb{R}^2$와 $R > 0$에서, $B = B(p, R)$라 하면 모든 $u \in \mathbf{H}^1(B)$에서
   $$
   \lVert u - \overline{u}\,J_B1 \rVert \le CR\,\lVert \mathsf{D}u \rVert
   $$
   이고, 선형사상 $\mathsf{F} : \mathbf{H}^1(B) \to \mathbf{H}^1_0(B(p, 2R))$가 있어 모든 $u \in \mathbf{H}^1(B)$에서
   $$
   \begin{gathered}
   \operatorname{res}_B(\mathsf{F}u) = u - \overline{u}\,J_B1, \\
   \lVert \mathsf{D}\mathsf{F}u \rVert \le C\lVert \mathsf{D}u \rVert
   \end{gathered}
   $$
   이다. $C$는 $p$, $R$, $u$에 따르지 않는다.
5. (고전적인 해와의 관계) $\Omega$가 평면의 원판 $B(p, R)$이거나 $n \ge 2$인 상자 $\{x : a_i < x_i < b_i\}$라 하자. $u$가 $\overline{\Omega}$를 포함하는 열린집합에서 두 번 연속미분가능한 함수이고 $f_0 : \overline{\Omega} \to \mathbb{R}$가 연속이면, $J_\Omega u$가 $-\operatorname{lap}u = J_\Omega f_0$의 노이만 문제의 약한 해인 것은 정확히 다음 두 조건이 성립할 때이다.
   - (가) $\Omega$의 모든 점에서 $-\operatorname{lap}u = f_0$이다.
   - (나) 원판이면 $\lVert x - p \rVert = R$인 모든 $x$에서 $\langle \operatorname{grad}u(x), x - p \rangle = 0$이다. 상자이면 모든 $i$와 $x_i = a_i$ 또는 $x_i = b_i$인 모든 $x \in \overline{\Omega}$에서 $\partial_iu(x) = 0$이다.
:::

:::english
Let $\Omega$ be a non-empty bounded open subset of $\mathbb{R}^n$ and
$$
\langle \mathsf{D}v, \mathsf{D}u \rangle = \sum_{j=1}^{n}\langle \mathsf{D}_jv, \mathsf{D}_ju \rangle.
$$
Let $J_\Omega1$ be the element given by the constant function $1$. The **mean** of $u \in \mathbf{L}^2(\Omega)$ is the real number $\overline{u} = \langle u, J_\Omega1 \rangle/\lVert J_\Omega1 \rVert^2$.

**Weak solution of the Neumann problem.** Let $f \in \mathbf{L}^2(\Omega)$. An element $u \in \mathbf{H}^1(\Omega)$ with
$$
\langle \mathsf{D}v, \mathsf{D}u \rangle = \langle v, f \rangle
$$
for every $v \in \mathbf{H}^1(\Omega)$ is called a **weak solution of the Neumann problem** for $-\operatorname{lap}u = f$. Here $v$ runs over all of $\mathbf{H}^1(\Omega)$, not only over $\mathbf{H}^1_0(\Omega)$.

In (1) and (2) assume that $\Omega$ is connected and that the inclusion $\mathbf{H}^1(\Omega) \to \mathbf{L}^2(\Omega)$ is a compact operator. Discs and annuli in the plane, and boxes $\{x : a_i < x_i < b_i\}$ with $n \ge 1$, satisfy this assumption.

1. (Poincaré–Wirtinger inequality) There is a real $C_\Omega > 0$ determined by $\Omega$ alone such that for every $u \in \mathbf{H}^1(\Omega)$
   $$
   \lVert u - \overline{u}\,J_\Omega1 \rVert \le C_\Omega\lVert \mathsf{D}u \rVert.
   $$
2. (Solvability) Let $f \in \mathbf{L}^2(\Omega)$. The Neumann problem for $-\operatorname{lap}u = f$ has a weak solution exactly when $\langle f, J_\Omega1 \rangle = 0$. In that case two weak solutions differ by an element given by a constant function, there is exactly one weak solution $u$ with $\overline{u} = 0$, and with $C_\Omega$ from (1)
   $$
   \begin{gathered}
   \lVert \mathsf{D}u \rVert \le C_\Omega\lVert f \rVert, \\
   \lVert u \rVert \le C_\Omega^2\lVert f \rVert.
   \end{gathered}
   $$
3. (With a zeroth-order term) Even if $\Omega$ is not connected or the inclusion is not compact, for every $f \in \mathbf{L}^2(\Omega)$ there is exactly one $u \in \mathbf{H}^1(\Omega)$ with
   $$
   \langle \mathsf{D}v, \mathsf{D}u \rangle + \langle v, u \rangle = \langle v, f \rangle
   $$
   for every $v \in \mathbf{H}^1(\Omega)$, and $\lVert u \rVert_{\mathbf{H}^1} \le \lVert f \rVert$. This is the weak form of the Neumann problem for $-\operatorname{lap}u + u = f$.
4. (A constant independent of the size of the disc) There is a real $C$ such that for all $p \in \mathbb{R}^2$ and $R > 0$, with $B = B(p, R)$,
   $$
   \lVert u - \overline{u}\,J_B1 \rVert \le CR\,\lVert \mathsf{D}u \rVert
   $$
   for every $u \in \mathbf{H}^1(B)$, and there is a linear map $\mathsf{F} : \mathbf{H}^1(B) \to \mathbf{H}^1_0(B(p, 2R))$ with
   $$
   \begin{gathered}
   \operatorname{res}_B(\mathsf{F}u) = u - \overline{u}\,J_B1, \\
   \lVert \mathsf{D}\mathsf{F}u \rVert \le C\lVert \mathsf{D}u \rVert
   \end{gathered}
   $$
   for every $u \in \mathbf{H}^1(B)$. The constant $C$ does not depend on $p$, $R$ or $u$.
5. (Relation to classical solutions) Let $\Omega$ be a disc $B(p, R)$ in the plane or a box $\{x : a_i < x_i < b_i\}$ with $n \ge 2$. Let $u$ be twice continuously differentiable on an open set containing $\overline{\Omega}$ and $f_0 : \overline{\Omega} \to \mathbb{R}$ continuous. Then $J_\Omega u$ is a weak solution of the Neumann problem for $-\operatorname{lap}u = J_\Omega f_0$ exactly when the following two conditions hold.
   - (a) $-\operatorname{lap}u = f_0$ at every point of $\Omega$.
   - (b) For the disc, $\langle \operatorname{grad}u(x), x - p \rangle = 0$ for every $x$ with $\lVert x - p \rVert = R$. For the box, $\partial_iu(x) = 0$ for every $i$ and every $x \in \overline{\Omega}$ with $x_i = a_i$ or $x_i = b_i$.
:::

## 직관

벽으로 둘러싸인 방의 온도를 생각합시다. 벽의 온도를 $0$으로 붙들어 두는 것이 디리클레 문제이고, 벽으로 열이 드나들지 못하게 막는 것이 노이만 문제입니다. 벽이 막혀 있으면 안에서 만든 열이 빠져나갈 곳이 없습니다. 열을 만드는 양과 없애는 양이 방 전체에서 맞아떨어져야 시간이 지나도 변하지 않는 온도가 있습니다. 이것이 $\langle f, J_\Omega1 \rangle = 0$입니다. 또 온도를 모두 $1$도씩 올려도 열의 흐름은 그대로이므로 해는 상수만큼 정해지지 않습니다.

약한 꼴에는 법선 방향의 미분계수가 나타나지 않습니다. 조건은 시험하는 원소를 경계에서 묶지 않았다는 사실 속에 들어 있습니다. 경계에서 자유로운 $v$로 시험해도 등식이 맞으려면 경계의 항이 스스로 $0$이어야 합니다. 그래서 이것을 자연 경계조건이라고 부릅니다.

(1)은 평균이 $0$인 원소가 기울기 없이 커질 수 없다는 말입니다. 연결이 아니면 한쪽은 $1$, 다른 쪽은 $-1$처럼 조각마다 다른 상수를 줄 수 있어서 거짓이 됩니다.

## 증명

:::idea
$\mathbf{H}^1$의 내적 자체를 형식으로 삼아 [[eigenvalues-of-a-compactly-embedded-form|콤팩트하게 들어가는 공간의 고윳값]]을 씁니다. 가장 작은 고윳값은 $1$이고 그 고유공간은 상수들입니다. 둘째 고윳값이 $1$보다 크다는 것이 (1)이고, $1$을 뺀 방정식이 풀리는 조건이 (2)입니다.
:::

:::hint
$\langle v, e \rangle_{\mathbf{H}^1} = \langle v, e \rangle$가 모든 $v$에서 성립하면 $v = e$로 두어 $\mathsf{D}e = 0$을 얻습니다.
:::

:::hint
(5)에서 경계조건을 꺼낼 때는 $v$를 법선 방향의 미분계수와 같은 경계값을 갖는 함수로 잡으십시오.
:::

:::proof
**고윳값의 준비.** (1)과 (2)의 가정을 하자. $V = \mathbf{H}^1(\Omega)$, $H = \mathbf{L}^2(\Omega)$, $\iota$를 포함사상, $a(v, u) = \langle v, u \rangle_{\mathbf{H}^1}$이라 하자. $V$는 가분인 힐베르트 공간이고(소볼레프 공간 𝐇¹(Ω)의 (1)) $\iota$는 단사인 콤팩트 작용소이며 $a$는 $c = 1$로 가정을 만족한다. $\Omega$가 공집합이 아니어서 $V$는 $\mathbf{L}^2(\Omega)$에서 조밀한 부분공간이고 무한차원이다. 따라서 [[eigenvalues-of-a-compactly-embedded-form|콤팩트하게 들어가는 공간의 고윳값]]의 (1)에 의해 고유계 $(\lambda_k)_{k \in \mathbb{N}}$, $(e_k)_{k \in \mathbb{N}}$이 있다.

$a(v, v) \ge \lVert v \rVert^2$이므로 모든 고윳값은 $1$ 이상이다. $e$가 $1$의 고유공간 $E_1$의 원소이면 $a(e, e) = \lVert e \rVert^2$이므로 $\mathsf{D}e = 0$이고, 거꾸로 $\mathsf{D}e = 0$이면 $e \in E_1$이다. $\Omega$는 연결이고 유계이므로 [[local-approximation-in-h1|매끄러운 함수로 하는 안쪽 어림]]의 (3)에 의해 $E_1 = \{\alpha J_\Omega1 : \alpha \in \mathbb{R}\}$이다. $\dim E_1 = 1$이므로 그 항목의 (2)에 의해 $\lambda_1 = 1 < \lambda_2$이고 $e_1$은 상수함수가 주는 원소이다.

**1의 증명.** $w = u - \overline{u}\,J_\Omega1$로 두면 $\langle w, J_\Omega1 \rangle = 0$이므로 $\langle w, e_1 \rangle = 0$이고 $\mathsf{D}w = \mathsf{D}u$이다. 콤팩트하게 들어가는 공간의 고윳값의 (5)의 (i)을 $k = 2$에서 쓰면 $\lVert w \rVert^2 + \lVert \mathsf{D}w \rVert^2 \ge \lambda_2\lVert w \rVert^2$이다. 따라서 $C_\Omega = (\lambda_2 - 1)^{-1/2}$이면 된다.

**2의 증명.** 약한 해의 조건은 모든 $v \in V$에서 $a(v, u) - \langle v, u \rangle = \langle v, f \rangle$라는 것, 곧 콤팩트하게 들어가는 공간의 고윳값의 (6)의 조건에서 $\mu = 1$, $h = f$로 둔 것이다. $1$은 고윳값이고 $E_1$은 상수들이므로 그 (iii)에 의해, 해가 있는 것은 정확히 $\langle f, J_\Omega1 \rangle = 0$일 때이고 그때 해 전체는 한 해에 $E_1$의 원소를 더한 것이다. 평균이 $0$인 해는 그 가운데 정확히 하나이다. 그 $u$에서 $v = u$로 두면
$$
\begin{aligned}
\lVert \mathsf{D}u \rVert^2 &= \langle u, f \rangle \le \lVert u \rVert\,\lVert f \rVert \\
&\le C_\Omega\lVert \mathsf{D}u \rVert\,\lVert f \rVert
\end{aligned}
$$
이므로 첫째 어림이 나오고, 다시 (1)을 쓰면 둘째 어림이 나온다.

**3의 증명.** $v$를 $\langle v, f \rangle$로 보내는 것은 $\lVert v \rVert \le \lVert v \rVert_{\mathbf{H}^1}$에 의해 $\mathbf{H}^1(\Omega)$ 위의 유계 범함수이고 작용소 노름은 $\lVert f \rVert$ 이하이다. [[riesz-representation-in-hilbert-space|힐베르트 공간의 리스 표현 정리]]의 (2)에서 나온다.

**4의 증명.** $B_1 = B(0, 1)$에서의 (1)의 상수를 $C_1$이라 하자. $T(x) = p + Rx$는 $B_1$을 $B$로 보낸다. $u \in \mathbf{H}^1(B)$이면 $T^*u \in \mathbf{H}^1(B_1)$이고, [[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 (3)에 의해 $\lVert T^*u \rVert = R^{-1}\lVert u \rVert$이며 $T^*u$의 평균은 $\overline{u}$이고, [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (4)의 (ii)에 의해 $n = 2$이므로 $\lVert \mathsf{D}T^*u \rVert = \lVert \mathsf{D}u \rVert$이다. 따라서
$$
\begin{aligned}
&R^{-1}\lVert u - \overline{u}\,J_B1 \rVert \\
&\quad = \lVert T^*u - \overline{u}\,J_{B_1}1 \rVert \le C_1\lVert \mathsf{D}u \rVert
\end{aligned}
$$
이다. 이어 붙이기와 바깥으로 늘이기의 (2)의 $\mathsf{E}$와 상수 $C_2$로 $\mathsf{F}u = \mathsf{E}(u - \overline{u}\,J_B1)$이라 두면
$$
\begin{aligned}
\lVert \mathsf{D}\mathsf{F}u \rVert &\le C_2\Bigl(\lVert \mathsf{D}u \rVert + \frac1R\,C_1R\,\lVert \mathsf{D}u \rVert\Bigr) \\
&= C_2(1 + C_1)\lVert \mathsf{D}u \rVert
\end{aligned}
$$
이다.

**5의 증명.** $u$와 $\partial_iu$는 $\overline{\Omega}$를 포함하는 열린집합에서 연속미분가능하므로 $J_\Omega u, J_\Omega\partial_iu \in \mathbf{H}^1(\Omega)$이고 $\mathsf{D}_i$는 보통의 편도함수로 셈한다. 먼저 모든 $v \in \mathbf{H}^1(\Omega)$에서
$$
\begin{aligned}
&\langle \mathsf{D}v, \mathsf{D}J_\Omega u \rangle \\
&\quad = -\langle v, J_\Omega\operatorname{lap}u \rangle + \beta(v)
\end{aligned}
$$
이다. 여기서 원판이면 $g(\theta) = \langle \operatorname{grad}u(p + R\,y(\theta)), y(\theta) \rangle$, $y(\theta) = (\cos\theta, \sin\theta)$라 할 때 [[boundary-trace-on-circles|원 위의 경계 자취]]의 (4)와 (5)의 (i)에 의해 $\beta(v) = R\langle \mathsf{s}_Rv, Jg \rangle$이고, 상자이면 [[slices-and-boundary-trace-on-a-box|상자의 단면과 경계 자취]]의 (3)과 (5)에 의해
$$
\begin{aligned}
\beta(v) = \sum_{i=1}^{n}\bigl(&\langle \mathsf{s}^i_{b_i}v, \mathsf{s}^i_{b_i}J_\Omega\partial_iu \rangle \\
&- \langle \mathsf{s}^i_{a_i}v, \mathsf{s}^i_{a_i}J_\Omega\partial_iu \rangle\bigr)
\end{aligned}
$$
이다.

(가)와 (나)가 성립하면 $\beta(v) = 0$이므로 $J_\Omega u$는 약한 해이다. 거꾸로 약한 해라 하자. $\varphi \in C_c^\infty(\Omega)$가 주는 $v$에서는 $\beta(v) = 0$이므로 $\langle v, J_\Omega(f_0 + \operatorname{lap}u) \rangle = 0$이고, 이런 $v$는 $\mathbf{L}^2(\Omega)$에서 조밀하므로([[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 (5)) $J_\Omega(f_0 + \operatorname{lap}u) = 0$이다. 연속함수는 그것이 주는 원소로 정해지므로 (가)가 성립한다. 따라서 모든 $v \in \mathbf{H}^1(\Omega)$에서 $\beta(v) = 0$이다.

원판이면 $v$를 $w(x) = R^{-1}\langle \operatorname{grad}u(x), x - p \rangle$가 주는 원소로 잡는다. $w$는 $\overline{\Omega}$를 포함하는 열린집합에서 연속미분가능하고 $\mathsf{s}_Rv = Jg$이므로 $\lVert Jg \rVert^2 = 0$이고, $g$는 연속이므로 모든 $\theta$에서 $0$이다.

상자이면 면 $x_i = b_i$의 점 $z$에서 $a_k < z_k < b_k$($k \ne i$)라 하자. $z$를 중심으로 하고 다른 면과 만나지 않는 공 안에 받침을 갖고 $z$에서 $1$이며 $0$ 이상인 매끄러운 함수 $\eta$를 잡고([[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (2)), $v$를 $\eta\,\partial_iu$가 주는 원소로 둔다. 다른 면에서 $v$의 경계 자취는 $0$이므로 $\beta(v)$는 면 $x_i = b_i$ 위에서의 $\eta(\partial_iu)^2$의 적분이다. 이것이 $0$이고 피적분함수는 $0$ 이상인 연속함수이므로 $\partial_iu(z) = 0$이다. 이런 $z$는 면에서 조밀하고 $\partial_iu$는 연속이므로 면 전체에서 $0$이다. $x_i = a_i$인 면도 같다.
:::

## 예시와 반례

:::example[원판에서 풀기]
$\Omega = B(0, 1) \subseteq \mathbb{R}^2$이고 $f_0(x) = 8\lVert x \rVert^2 - 4$라 합시다. $\int_\Omega f_0 = 2\pi\bigl(8 \cdot \frac14 - 4 \cdot \frac12\bigr) = 0$이므로 (2)에 의해 풀립니다. $r = \lVert x \rVert$로 쓰고 $u(x) = r^2 - \frac12r^4$으로 두면 $\operatorname{lap}r^2 = 4$, $\operatorname{lap}r^4 = 16r^2$이므로 $-\operatorname{lap}u = 8r^2 - 4$입니다. 반지름 방향의 도함수 $2r - 2r^3$은 $r = 1$에서 $0$입니다. (5)에 의해 $J_\Omega u$는 약한 해이고, 모든 약한 해는 여기에 상수를 더한 것입니다.
:::

:::counterexample[모든 점에서 1 인 오른쪽]
$f = J_\Omega1$이면 $\langle f, J_\Omega1 \rangle = \lVert J_\Omega1 \rVert^2 > 0$이므로 노이만 문제의 약한 해가 없습니다. 같은 $f$의 디리클레 문제는 약한 해가 있습니다([[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 (2)). 안에서 계속 열을 만들 때, 벽을 차갑게 붙들면 열이 빠져나가지만 벽을 막으면 온도가 끝없이 오르는 것과 같습니다.
:::

:::counterexample[떨어진 두 원판]
$\Omega = B(0, 1) \cup B((3, 0), 1)$이고 $u$가 왼쪽 원판에서 $1$, 오른쪽 원판에서 $-1$인 함수가 주는 원소라 합시다. $u \in \mathbf{H}^1(\Omega)$이고 $\overline{u} = 0$, $\mathsf{D}u = 0$이지만 $u \ne 0$이므로 (1)의 부등식은 어떤 상수로도 성립하지 않습니다. 연결이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[시험하는 v 를 𝐇¹₀ 로 줄이면 무엇이 달라지는가?]
방정식은 그대로 남지만 경계에 관한 정보가 사라집니다. 예를 들어 원판에서 모든 조화다항식 $h$는 $v \in \mathbf{H}^1_0(\Omega)$로 시험하면 $\langle \mathsf{D}v, \mathsf{D}J_\Omega h \rangle = 0$을 만족합니다. $\mathbf{H}^1(\Omega)$ 전체로 시험하면 $v = J_\Omega h$에서 $\lVert \mathsf{D}J_\Omega h \rVert^2 = 0$이 되어 상수만 남습니다.
:::

:::check[원판의 반지름을 두 배로 늘이면 부등식 (4)의 첫째 상수는 어떻게 되는가?]
$CR$이 두 배가 됩니다. 길이를 늘이면 $\lVert u \rVert$는 평면에서 길이의 비만큼 커지고 $\lVert \mathsf{D}u \rVert$는 그대로이기 때문입니다. 둘째 부등식은 양쪽이 모두 에너지이므로 상수가 변하지 않습니다.
:::
