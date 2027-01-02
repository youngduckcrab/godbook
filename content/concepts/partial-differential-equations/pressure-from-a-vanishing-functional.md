---
title: 발산이 없는 시험함수에서 사라지는 범함수
title_en: Functionals Vanishing on Solenoidal Test Fields
aliases: [압력의 존재, 압력을 되찾기, 드람의 보조정리, recovery of the pressure, de Rham's lemma]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "76D07", "46C05"]
level: grad
summary: "발산이 없는 시험함수에서 모두 0 이 되는 유계 범함수는 압력 하나와 발산의 내적이다. 압력을 지우고 얻은 약한 해에서 압력을 되찾는 도구이다. 열린집합 전체가 아니라 공마다 유계인 범함수에서도 공마다 압력을 얻는다."
requires: [divergence-and-the-inf-sup-condition, right-inverse-of-the-divergence, solenoidal-spaces, sobolev-space-h1-zero, l2-space-of-an-open-set, square-integrable-functions-on-an-open-set, riesz-representation-in-hilbert-space, open-set-in-metric-space, open-ball, restriction-and-zero-extension-in-l2, orthogonal-decomposition-of-a-hilbert-space, poincare-friedrichs-inequality]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "9.1절, 정리 9.1 과 그 증명 (pp.67–69)"
    checked: original
    note: "출처는 추상적인 쌍선형 형식에서, 제약의 핵에서 사라지는 범함수가 하한-상한 조건 아래에서 승수로 나타난다는 것을 닫힌 치역 정리로 얻는다. 이 항목은 핵 전체가 아니라 발산이 없는 시험함수에서만 사라진다고 가정하고, 리스 표현 정리로 증명을 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \in \{2, 3\}$이다. $\mathcal{V}(\Omega)$와 벡터장의 원소의 $\operatorname{div} v$, $\lVert \mathsf{D}v \rVert$는 [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]], 사슬 영역과 $\mathbf{L}^2_0(\Omega)$는 [[divergence-and-the-inf-sup-condition|발산의 전사성과 하한-상한 조건]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], $C_c^\infty(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 것이다. 다음이 성립한다.

1. (영역 전체의 압력) $\Omega$가 사슬 영역이고 $C$가 하한-상한 조건 항목의 (1)의 상수라 하자. 선형인 $F : \mathbf{H}^1_0(\Omega)^n \to \mathbb{R}$와 실수 $M \ge 0$이 모든 $v$에서 $|F(v)| \le M\lVert \mathsf{D}v \rVert$를 만족한다고 하자. 모든 $\varphi \in \mathcal{V}(\Omega)$에서 $F(J_\Omega\varphi) = 0$이면, 모든 $v \in \mathbf{H}^1_0(\Omega)^n$에서
   $$
   F(v) = \langle p, \operatorname{div} v \rangle
   $$
   인 $p \in \mathbf{L}^2_0(\Omega)$가 정확히 하나 있고 $\lVert p \rVert \le CM$이다. 이때 $F$는 $\operatorname{div} v = 0$인 모든 $v \in \mathbf{H}^1_0(\Omega)^n$에서 $0$이다.
2. (공마다의 압력) $G \subseteq \mathbb{R}^n$이 [[open-set-in-metric-space|열린집합]]이고 유계가 아니어도 된다고 하자. 선형인 $F : C_c^\infty(G)^n \to \mathbb{R}$가 모든 $\varphi \in \mathcal{V}(G)$에서 $F(\varphi) = 0$이라 하자. 여기서 $\mathcal{V}(G)$는 $G$가 유계가 아닐 때에도 $\operatorname{div}\varphi = 0$인 $\varphi \in C_c^\infty(G)^n$ 전체의 집합이다. [[open-ball|열린 공]] $B \subseteq G$와 실수 $M_B$가 있어 모든 $\varphi \in C_c^\infty(B)^n$에서 $|F(\varphi)| \le M_B\lVert D\varphi \rVert_B$이면, 모든 $\varphi \in C_c^\infty(B)^n$에서
   $$
   F(\varphi) = \langle p_B, J_B\operatorname{div}\varphi \rangle
   $$
   인 $p_B \in \mathbf{L}^2_0(B)$가 정확히 하나 있다. $n$만으로 정해지는 실수 $C_n$이 있어 $\lVert p_B \rVert \le C_nM_B$이다.
3. (겹치는 곳에서) (2)에서 공 $B$와 $B'$이 모두 그 조건을 만족하고 $B \cap B' \ne \emptyset$이면, $\operatorname{res}_{B \cap B'}p_B - \operatorname{res}_{B \cap B'}p_{B'}$은 상수함수가 주는 원소이다.

$\operatorname{res}$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 것이다.
:::

:::english
Let $n \in \{2, 3\}$.

1. (A pressure on the whole domain) Let $\Omega$ be a chain domain and $C$ the constant in (1) of the item on the inf-sup condition. Let $F : \mathbf{H}^1_0(\Omega)^n \to \mathbb{R}$ be linear with $|F(v)| \le M\lVert \mathsf{D}v \rVert$ for all $v$, and suppose $F(J_\Omega\varphi) = 0$ for all $\varphi \in \mathcal{V}(\Omega)$. Then there is exactly one $p \in \mathbf{L}^2_0(\Omega)$ with $F(v) = \langle p, \operatorname{div} v \rangle$ for all $v \in \mathbf{H}^1_0(\Omega)^n$, and $\lVert p \rVert \le CM$. In particular $F(v) = 0$ whenever $v \in \mathbf{H}^1_0(\Omega)^n$ and $\operatorname{div} v = 0$.
2. (A pressure on each ball) Let $G \subseteq \mathbb{R}^n$ be open, not necessarily bounded, and let $F : C_c^\infty(G)^n \to \mathbb{R}$ be linear with $F(\varphi) = 0$ for every $\varphi \in C_c^\infty(G)^n$ with $\operatorname{div}\varphi = 0$. If $B \subseteq G$ is an open ball and $|F(\varphi)| \le M_B\lVert D\varphi \rVert_B$ for all $\varphi \in C_c^\infty(B)^n$, then there is exactly one $p_B \in \mathbf{L}^2_0(B)$ with $F(\varphi) = \langle p_B, J_B\operatorname{div}\varphi \rangle$ for all $\varphi \in C_c^\infty(B)^n$, and $\lVert p_B \rVert \le C_nM_B$ with $C_n$ depending only on $n$.
3. (On overlaps) If two balls $B$, $B'$ satisfy the condition of (2) and $B \cap B' \ne \emptyset$, then $\operatorname{res}_{B \cap B'}p_B - \operatorname{res}_{B \cap B'}p_{B'}$ is given by a constant.
:::

## 직관

발산이 없는 벡터장으로만 방정식을 시험하면 압력이 사라져서 다루기 쉬운 문제가 됩니다. 그렇게 해를 구한 뒤에는 압력이 정말 있었는지 물어야 합니다. 방정식의 나머지 항을 모두 한쪽에 모은 것을 $F$라 하면, 해라는 말은 $F$가 발산이 없는 시험함수에서 $0$이라는 뜻입니다. 이 정리는 그런 $F$가 압력이 하는 일 $\langle p, \operatorname{div} v \rangle$일 수밖에 없다고 말합니다.

유한차원의 선형대수에 같은 사실이 있습니다. 행렬 $A$의 핵에서 $0$이 되는 일차함수는 $A$의 행들의 일차결합, 곧 $v$를 $\langle p, Av \rangle$로 보내는 것입니다. 여기서는 $A$가 발산입니다. 무한차원에서는 $p$의 크기가 눌리는지가 문제이고, 그것을 하한-상한 조건이 해결합니다.

(1)의 가정이 매끄러운 시험함수에서만 $0$이라는 것을 눈여겨보십시오. 약한 해의 정의에는 보통 이런 시험함수만 나옵니다. 결론의 마지막 말은 이 가정에서 $\mathbf{H}^1_0(\Omega)^n$의 발산이 없는 원소 전체로 넘어가게 해 줍니다.

(2)와 (3)은 영역 전체에서 유계인지 알 수 없을 때 씁니다. 공마다 압력을 얻고, 겹치는 곳에서는 상수만 다릅니다. 압력에는 언제나 더하는 상수만큼의 자유가 있습니다.

## 증명

:::idea
$\varphi$의 발산만 알면 $F(\varphi)$를 안다. 발산이 같은 두 시험함수의 차는 $\mathcal{V}(\Omega)$에 들기 때문이다. 그래서 $F$는 발산의 함수이고, 발산이 같은 것 가운데 크기가 눌리는 것을 골라 그 함수가 유계임을 보인 뒤 리스 표현 정리를 쓴다.
:::

:::hint
$\varphi \in C_c^\infty(\Omega)^n$에 대하여 $\operatorname{div} u = \operatorname{div}\varphi$이고 $\lVert Du \rVert_\Omega \le C\lVert \operatorname{div}\varphi \rVert_\Omega$인 $u$가 있습니다. $F(J_\Omega\varphi)$와 $F(J_\Omega u)$를 견주어 보세요.
:::

:::proof
**1의 증명.** $E = \{J_\Omega g : g \in C_c^\infty(\Omega),\ \int_\Omega g = 0\}$으로 둔다. $\varphi \in C_c^\infty(\Omega)^n$이면 $\int_\Omega\operatorname{div}\varphi = 0$이므로 $J_\Omega\operatorname{div}\varphi \in E$이고, 거꾸로 하한-상한 조건 항목의 (1)에 의해 $E$의 모든 원소가 이런 꼴이다.

$\varphi \in C_c^\infty(\Omega)^n$이라 하고 $g = \operatorname{div}\varphi$라 하자. 같은 (1)에서 $\operatorname{div} u = g$이고 $\lVert Du \rVert_\Omega \le C\lVert g \rVert_\Omega$인 $u \in C_c^\infty(\Omega)^n$을 얻는다. $\varphi - u \in \mathcal{V}(\Omega)$이므로 $F(J_\Omega\varphi) = F(J_\Omega u)$이고
$$
\begin{aligned}
|F(J_\Omega\varphi)| &\le M\lVert Du \rVert_\Omega \\
&\le CM\lVert \operatorname{div}\varphi \rVert_\Omega
\end{aligned}
$$
이다. 특히 $\operatorname{div}\varphi = \operatorname{div}\psi$이면 $F(J_\Omega\varphi) = F(J_\Omega\psi)$이므로, $\ell(J_\Omega\operatorname{div}\varphi) = F(J_\Omega\varphi)$로 함수 $\ell : E \to \mathbb{R}$가 잘 정해진다. $\ell$은 선형이고 $|\ell(e)| \le CM\lVert e \rVert$이다.

$\mathbf{L}^2_0(\Omega)$는 $\mathbf{L}^2(\Omega)$의 닫힌 부분공간이므로 힐베르트 공간이다. [[riesz-representation-in-hilbert-space|힐베르트 공간의 리스 표현 정리]]의 (4)와 (2)에 의해 $E$에서 $\ell(e) = \langle p, e \rangle$이고 $\lVert p \rVert \le CM$인 $p \in \mathbf{L}^2_0(\Omega)$가 있다. 따라서 모든 $\varphi \in C_c^\infty(\Omega)^n$에서 $F(J_\Omega\varphi) = \langle p, \operatorname{div} J_\Omega\varphi \rangle$이다. 두 쪽은 $\mathbf{H}^1_0(\Omega)^n$에서 연속이고 $J_\Omega\varphi$들은 조밀하므로 모든 $v$에서 등식이 성립한다. $\operatorname{div} v = 0$이면 $F(v) = 0$이다.

$p'$도 같은 성질을 가지면 모든 $v$에서 $\langle p - p', \operatorname{div} v \rangle = 0$이다. 하한-상한 조건 항목의 (2)에 의해 $\operatorname{div} v = p - p'$인 $v$가 있으므로 $p = p'$이다.

**2의 증명.** 공 $B$는 볼록하므로 사슬 영역이다. [[right-inverse-of-the-divergence|발산의 오른쪽 역]]의 (5)에 의해 $B$에서는 하한-상한 조건 항목의 (1)이 $n$만으로 정해지는 상수 $C_n$으로 성립한다. $C_c^\infty(B)^n$의 원소를 $J_B$로 보낸 것에서 정의된 $F$는 $|F(\varphi)| \le M_B\lVert D\varphi \rVert_B$이므로 $\mathbf{H}^1_0(B)^n$까지 유계 선형 범함수로 늘어나고, $\varphi \in \mathcal{V}(B)$이면 $0$으로 늘인 $\varphi$가 $\mathcal{V}(G)$에 들므로 $F(\varphi) = 0$이다. 이제 (1)을 $B$에 쓴다.

**3의 증명.** $A = B \cap B'$은 공집합이 아닌 유계 볼록 열린집합이므로 사슬 영역이다. $d = \operatorname{res}_Ap_B - \operatorname{res}_Ap_{B'}$으로 두자. $\varphi \in C_c^\infty(A)^n$이면 두 공에서 쓴 (2)의 식의 왼쪽이 모두 $F(\varphi)$이므로 $\langle d, J_A\operatorname{div}\varphi \rangle = 0$이다. $J_A\operatorname{div}\varphi$의 전체는 (1)의 증명의 $E$를 $A$에서 만든 것이고, 하한-상한 조건 항목의 (2)의 증명에서 본 대로 $\mathbf{L}^2_0(A)$에서 조밀하다. 따라서 $d$는 $\mathbf{L}^2_0(A)$와 직교한다. $\mathbf{L}^2_0(A)$는 $J_A1$의 직교 여공간이므로 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (2)에 의해 $d$는 $J_A1$의 실수배이다.
:::

## 예시와 반례

:::example[기울기인 힘은 압력이 모두 받는다]
$\Omega$가 사슬 영역이고 $q \in \mathbf{H}^1(\Omega)$라 합니다. $F(v) = \langle \mathsf{D}q, v \rangle$는 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]에 의해 (1)의 부등식을 만족하고, 발산이 없는 벡터장의 공간 항목의 (3)에 의해 $\mathcal{V}(\Omega)$에서 $0$입니다. 부분적분하면 $F(v) = -\langle q, \operatorname{div} v \rangle$이므로 (1)의 $p$는 $-q$에서 평균을 뺀 것입니다. 중력처럼 퍼텐셜이 있는 힘은 흐름을 만들지 않고 압력만 바꿉니다.
:::

:::example[고른 힘을 받는 멈춘 유체]
$\Omega$가 단위원판이고 고른 힘 $f = (1, 0)$이 유체를 민다고 합니다. 유체가 멈춰 있을 때 힘이 하는 일을 한쪽으로 옮긴 범함수는 $F(v) = -\langle v_1, J_\Omega1 \rangle$입니다. 부분적분하면 이것은 $x_1$이 주는 원소와 $\operatorname{div} v$의 내적이고, $x_1$의 평균은 $0$이므로 (1)의 $p$는 $x_1$이 주는 원소입니다. 압력은 힘이 미는 쪽으로 갈수록 커집니다. 물속에서 깊이 들어갈수록 압력이 커지는 것과 같습니다.
:::

:::counterexample[끊긴 영역에서는 p 가 하나가 아니다]
$\Omega$가 서로소인 두 공 $U$, $W$의 합집합이면, 하한-상한 조건 항목의 (6)의 증명에 나온 $q \ne 0$은 평균이 $0$이고 모든 $v \in \mathbf{H}^1_0(\Omega)^n$에서 $\langle q, \operatorname{div} v \rangle = 0$입니다. $F(v) = \langle p, \operatorname{div} v \rangle$이면 $p + q$도 같은 $F$를 줍니다. 공마다 쓴 (2)는 그대로 쓸 수 있고, 공마다 상수가 따로 남습니다.
:::

## 확인 질문

:::check[F 가 𝒱(Ω) 에서 0 이 아니면 어떤 압력으로도 F 를 나타낼 수 없는가?]
그렇습니다. $F(v) = \langle p, \operatorname{div} v \rangle$의 꼴이면 $\operatorname{div} v = 0$일 때 $F(v) = 0$이어야 합니다. 그래서 (1)의 조건은 필요조건이기도 합니다.
:::

:::check[(2)에서 상수 Cₙ 이 공의 크기에 따르지 않는 까닭은 무엇인가?]
발산의 오른쪽 역의 (5)에서 공을 $s$배로 늘이면 $\lVert Du \rVert^2$과 $\lVert \operatorname{div} u \rVert^2$이 같은 비율로 바뀌기 때문입니다. 다만 $M_B$는 공에 따라 달라질 수 있습니다.
:::
