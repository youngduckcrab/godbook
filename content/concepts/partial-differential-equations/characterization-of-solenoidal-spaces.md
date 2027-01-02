---
title: 공간 H 와 V 의 특징
title_en: Characterization of the Spaces H and V
aliases: [H 의 직교 여공간, 기울기와의 직교, H 와 V 의 판정, orthogonal complement of solenoidal fields]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "76D05", "46E35"]
level: grad
summary: "사슬 영역에서 V 는 경계에서 0 이고 발산이 0 인 벡터장 전체이고, H 는 모든 기울기와 직교하는 벡터장 전체이다. 경계가 매끄러우면 H 에 드는 매끄러운 벡터장은 발산이 0 이고 벽을 뚫고 지나가지 않는 것이다."
requires: [solenoidal-spaces, divergence-and-the-inf-sup-condition, pressure-from-a-vanishing-functional, sobolev-space-h1, sobolev-space-h1-zero, weak-derivative, l2-space-of-an-open-set, orthogonal-decomposition-of-a-hilbert-space, poincare-friedrichs-inequality, bounded-domain-with-smooth-boundary, connected-space, surface-integral-on-a-smooth-boundary, divergence-theorem-on-smooth-domains, approximation-on-smooth-domains, smooth-bump-functions, mollification-in-l2, weak-derivatives-of-classical-functions]
proof: full
sources:
  - ref: ozanski-pooley-leray-review
    loc: "1.1절 Preliminaries, 식 (1.1), (1.2) (p.7)"
    checked: original
    note: "출처는 전체 공간에서 H 와 V 를 약하게 발산이 없다는 조건으로 정한다. 이 항목의 (1)과 (2)는 시험함수의 폐포로 정한 공간이 사슬 영역에서 그런 조건으로 적힌다는 것이다. 증명은 이 사이트에서 썼다."
  - ref: maekawa-mazzucato-inviscid-limit
    loc: "1절 (p.3)"
    checked: original
    note: "출처는 콤팩트 받침을 갖는 발산이 없는 매끄러운 벡터장의 폐포로 공간을 정한다. p = 2 이면 이 항목의 (2)에 나오는 H(Ω) 의 정의와 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \in \{2, 3\}$이다. $H(\Omega)$, $V(\Omega)$와 벡터장의 원소에 대한 표기는 [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]], 사슬 영역은 [[divergence-and-the-inf-sup-condition|발산의 전사성과 하한-상한 조건]], $\mathbf{H}^1(\Omega)$와 $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]]와 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $C^1(\overline{\Omega})$은 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 것이다. $\Omega$는 사슬 영역이고, 직교 여공간은 $\mathbf{L}^2(\Omega)^n$에서 취한다. 다음이 성립한다.

1. ($V$의 특징)
   $$
   \begin{aligned}
   V(\Omega) = \{&v \in \mathbf{H}^1_0(\Omega)^n : \\
   &\operatorname{div} v = 0\}
   \end{aligned}
   $$
   이다.
2. ($H$의 특징)
   $$
   H(\Omega)^\perp = \{\mathsf{D}q : q \in \mathbf{H}^1(\Omega)\}
   $$
   이다. 따라서 $w \in \mathbf{L}^2(\Omega)^n$이 $H(\Omega)$의 원소인 것은 정확히 모든 $q \in \mathbf{H}^1(\Omega)$에서 $\langle w, \mathsf{D}q \rangle = 0$일 때이다.
3. (매끄러운 경계) $\Omega$가 [[connected-space|연결]]이고 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]이며 $\hat{n}$이 바깥쪽 단위법벡터라 하자. 성분이 모두 $C^1(\overline{\Omega})$의 원소인 벡터장 $w$에 대하여, $J_\Omega w \in H(\Omega)$인 것은 정확히 $\Omega$에서 $\operatorname{div} w = 0$이고 $\partial\Omega$의 모든 점에서 $\langle w, \hat{n} \rangle = 0$일 때이다.
:::

:::english
Let $n \in \{2, 3\}$ and let $\Omega$ be a chain domain. Orthogonal complements are taken in $\mathbf{L}^2(\Omega)^n$.

1. (Characterization of $V$) $V(\Omega) = \{v \in \mathbf{H}^1_0(\Omega)^n : \operatorname{div} v = 0\}$.
2. (Characterization of $H$) $H(\Omega)^\perp = \{\mathsf{D}q : q \in \mathbf{H}^1(\Omega)\}$. Hence $w \in \mathbf{L}^2(\Omega)^n$ lies in $H(\Omega)$ exactly when $\langle w, \mathsf{D}q \rangle = 0$ for every $q \in \mathbf{H}^1(\Omega)$.
3. (Smooth boundary) Let $\Omega$ be connected with smooth boundary and outward unit normal $\hat{n}$. For a vector field $w$ with components in $C^1(\overline{\Omega})$ we have $J_\Omega w \in H(\Omega)$ exactly when $\operatorname{div} w = 0$ in $\Omega$ and $\langle w, \hat{n} \rangle = 0$ at every point of $\partial\Omega$.
:::

## 직관

$H$와 $V$는 매끄럽고 경계 가까이에서 $0$인 흐름의 극한으로 정했습니다. 어떤 벡터장이 주어졌을 때 그것이 이런 극한인지 직접 알아보기는 어렵습니다. 이 정리는 바로 확인할 수 있는 조건으로 바꾸어 줍니다.

(3)에서 두 공간의 차이가 드러납니다. $V$의 원소는 벽에서 멈춥니다. $H$의 원소는 벽을 따라 미끄러져도 되고, 다만 벽을 뚫고 나가지 못합니다. 벽에 붙은 얇은 층에서 속도를 $0$으로 줄이는 데에는 에너지가 거의 들지 않으므로 $\mathbf{L}^2$의 극한에서는 미끄러짐을 막을 수 없습니다. 벽을 지나는 흐름은 다릅니다. 들어온 유체가 갈 곳이 없으므로 얇은 층에서 속도를 줄이려면 옆으로 아주 빠르게 밀어내야 합니다.

(2)는 벡터장의 공간이 서로 수직인 두 부분, 발산이 없는 흐름과 기울기로 나뉜다는 말입니다. 압력의 기울기가 오른쪽 부분에 들기 때문에, 방정식을 왼쪽 부분에서만 보면 압력이 사라집니다.

## 증명

:::idea
(1)과 (2) 모두 여공간의 원소로 범함수를 만들고, 그것이 발산이 없는 시험함수에서 $0$이라는 것을 이용해 압력을 꺼낸다. (3)은 발산 정리로 $\langle w, \mathsf{D}q \rangle$를 경계의 적분과 발산의 적분으로 바꾼 것이다.
:::

:::hint
$v \in H(\Omega)^\perp$이면 $F(w) = \langle v, w \rangle$는 $\mathcal{V}(\Omega)$에서 $0$입니다. 압력 $p$를 꺼내고, 한 성분만 $0$이 아닌 시험함수를 넣어 보세요.
:::

:::proof
**1의 증명.** 오른쪽을 $W$라 하자. $\operatorname{div}$는 연속이므로 $W$는 $\mathbf{H}^1_0(\Omega)^n$의 닫힌 부분공간이고, 발산이 없는 벡터장의 공간 항목의 (3)에 의해 $V(\Omega) \subseteq W$이다. $v \in W$가 내적 $\langle \mathsf{D}v, \mathsf{D}w \rangle$에 대하여 $V(\Omega)$와 직교한다고 하자. $F(w) = \langle \mathsf{D}v, \mathsf{D}w \rangle$는 $|F(w)| \le \lVert \mathsf{D}v \rVert\lVert \mathsf{D}w \rVert$이고 $\mathcal{V}(\Omega)$가 주는 원소에서 $0$이다. [[pressure-from-a-vanishing-functional|발산이 없는 시험함수에서 사라지는 범함수]]의 (1)에 의해 $\operatorname{div} v = 0$인 $v$에서도 $F(v) = 0$이므로 $\lVert \mathsf{D}v \rVert^2 = 0$이고, [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (3)에 의해 $v = 0$이다. 이 내적으로 $W$는 힐베르트 공간이고 $V(\Omega)$는 그 닫힌 부분공간이므로 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (5)에 의해 $V(\Omega) = W$이다.

**2의 증명.** 발산이 없는 벡터장의 공간 항목의 (3)에 의해 오른쪽은 $H(\Omega)^\perp$에 포함된다. $v \in H(\Omega)^\perp$라 하자. $F(w) = \langle v, w \rangle$는 푸앵카레–프리드릭스 부등식에 의해 어떤 실수 $M$으로 $|F(w)| \le M\lVert \mathsf{D}w \rVert$를 만족하고 $\mathcal{V}(\Omega)$가 주는 원소에서 $0$이다. 그러므로 모든 $w \in \mathbf{H}^1_0(\Omega)^n$에서 $\langle v, w \rangle = \langle p, \operatorname{div} w \rangle$인 $p \in \mathbf{L}^2(\Omega)$가 있다. $\psi \in C_c^\infty(\Omega)$이고 $w$가 $i$번째 성분이 $J_\Omega\psi$이고 다른 성분이 $0$인 것이면
$$
\langle v_i, J_\Omega\psi \rangle = \langle p, J_\Omega\partial_i\psi \rangle
$$
이다. 이것은 [[weak-derivative|약한 도함수]]의 정의에서 $\mathsf{D}_ip = -v_i$라는 말이다. 따라서 $q = -p \in \mathbf{H}^1(\Omega)$이고 $v = \mathsf{D}q$이다. $H(\Omega)$는 닫힌 부분공간이므로 힐베르트 공간의 직교분해의 (2)에 의해 $H(\Omega) = (H(\Omega)^\perp)^\perp$이고, 이것이 뒤의 말이다.

**3의 증명.** $\Omega$는 하한-상한 조건 항목의 (5)에 의해 사슬 영역이다. $\eta \in C_c^\infty(\mathbb{R}^n)$의 제한도 $\eta$로 쓰면, [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)과 매끄러운 영역의 발산 정리와 그린 항등식의 (2)를 성분마다 써서
$$
\begin{aligned}
&\langle J_\Omega w, \mathsf{D}J_\Omega\eta \rangle \\
&\ = \int_\Omega\langle w, \operatorname{grad}\eta \rangle \\
&\ = \int_{\partial\Omega}\eta\,\langle w, \hat{n} \rangle\,d\sigma - \int_\Omega\eta\operatorname{div} w
\end{aligned}
$$
이다. 이것을 $(*)$라 하자. $\operatorname{div} w = 0$이고 $\langle w, \hat{n} \rangle = 0$이면 왼쪽이 모든 $\eta$에서 $0$이다. [[approximation-on-smooth-domains|매끄러운 영역에서의 어림과 콤팩트 포함]]의 (1)에 의해 $J_\Omega\eta$들은 $\mathbf{H}^1(\Omega)$에서 조밀하므로 모든 $q \in \mathbf{H}^1(\Omega)$에서 $\langle J_\Omega w, \mathsf{D}q \rangle = 0$이고, (2)에 의해 $J_\Omega w \in H(\Omega)$이다.

거꾸로 $J_\Omega w \in H(\Omega)$라 하자. $(*)$의 왼쪽은 모든 $\eta$에서 $0$이다. $\eta \in C_c^\infty(\Omega)$이면 경계의 적분이 없으므로 $\int_\Omega\eta\operatorname{div} w = 0$이고, $\operatorname{div} w$는 연속이므로 [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 (5)에 의해 $\operatorname{div} w = 0$이다. 그러면 모든 $\eta \in C_c^\infty(\mathbb{R}^n)$에서 $\int_{\partial\Omega}\eta\,\langle w, \hat{n} \rangle\,d\sigma = 0$이다. $\partial\Omega$의 어떤 점 $p$에서 $\langle w, \hat{n} \rangle > 0$이라 하자. 연속이므로 $B(p, r) \cap \partial\Omega$에서도 양수인 $r > 0$이 있다. $\eta$를 $\eta(p) = 1$이고 $B(p, r)$ 밖에서 $0$인 [[smooth-bump-functions|범프 함수]]로 잡으면 $\eta\,\langle w, \hat{n} \rangle \ge 0$이고 적분이 $0$이므로 [[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 (1)에 의해 $\partial\Omega$에서 $\eta\,\langle w, \hat{n} \rangle = 0$이다. 이것은 $p$에서의 값에 어긋난다. 음수인 점이 있으면 $-w$에 같은 말을 한다.
:::

## 예시와 반례

:::example[원판에서 도는 흐름은 H 에 들고 V 에는 들지 않는다]
$\Omega$가 단위원판이고 $w(x) = (-x_2, x_1)$이라 합니다. $\operatorname{div} w = 0$이고 경계에서 $\langle w, x \rangle = 0$이므로 (3)에 의해 $J_\Omega w \in H(\Omega)$입니다. 벽을 따라 속력 $1$로 미끄러지는 흐름입니다. $J_\Omega w \in V(\Omega)$라면 그 둘째 성분이 $\mathbf{H}^1_0(\Omega)$에 들어 $\langle \mathsf{D}_1J_\Omega w_2, J_\Omega1 \rangle = 0$이어야 하는데, 왼쪽은 원판의 넓이 $\pi$입니다. 그러므로 $V(\Omega)$에는 들지 않습니다.
:::

:::counterexample[발산이 0 인 것만으로는 H 에 들지 않는다]
상수 벡터장 $(1, 0)$의 발산은 $0$이지만, $q$를 $x_1$이 주는 원소로 잡으면 $\langle w, \mathsf{D}q \rangle = \lVert J_\Omega1 \rVert^2 > 0$입니다. 평면의 공집합이 아닌 어떤 유계 열린집합에서도 이 벡터장은 $H(\Omega)$에 들지 않습니다.
:::

:::counterexample[구멍이 있으면 소용돌이도 발산도 없는 흐름이 H 에 있다]
$\Omega = \{x \in \mathbb{R}^2 : 1 < |x| < 2\}$이고 $w(x) = |x|^{-2}(-x_2, x_1)$이라 합니다. $w$는 경계까지 매끄럽고 발산과 회전이 모두 $0$이며 두 경계 원과 나란하므로 (3)에 의해 $J_\Omega w \in H(\Omega)$입니다. 국소적으로는 각의 기울기이지만 $\Omega$ 전체에서 정의된 $q$의 기울기는 아닙니다. 만일 $J_\Omega w = \mathsf{D}q$라면 (2)에 의해 자기 자신과 직교하여 $0$이 되기 때문입니다. "회전이 $0$이면 기울기"라는 말을 (2) 대신 쓸 수 없습니다.
:::

## 확인 질문

:::check[(1)에서 v ∈ 𝐇¹₀(Ω)ⁿ 이라는 조건을 v ∈ 𝐇¹(Ω)ⁿ 으로 바꾸면 거짓인 까닭은 무엇인가?]
상수 벡터장이 들어오기 때문입니다. 그 발산은 $0$이지만 $H(\Omega)$에도 들지 않으므로 $V(\Omega)$에 들 수 없습니다.
:::

:::check[(2)에서 H(Ω) 의 원소가 경계에서 벽을 뚫지 않는다는 것은 식의 어디에 들어 있는가?]
$q$가 $\mathbf{H}^1_0(\Omega)$가 아니라 $\mathbf{H}^1(\Omega)$ 전체를 움직인다는 데 있습니다. $\mathbf{H}^1_0(\Omega)$의 $q$만 쓰면 발산이 $0$이라는 것만 나오고, 경계에서 $0$이 아닌 $q$가 경계의 적분을 시험합니다.
:::
