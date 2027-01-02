---
title: 매끄러운 경계에서의 경계 자취
title_en: Boundary Trace on Smooth Domains
aliases: [일반 영역의 경계 자취, 경계값 작용소, 경계 위의 𝐋² 공간, trace operator, boundary trace operator]
kind: definition
field: partial-differential-equations
msc: ["46E35", "35J25"]
level: grad
summary: 경계가 매끄러운 유계 열린집합에서 𝐇¹ 의 원소의 경계값을 경계 위의 𝐋² 공간의 원소로 정한다. 경계까지 매끄러운 함수의 경계값을 잇는 연속 선형사상이 하나뿐이라는 것, 부분적분의 식, 핵이 경계에서 0 인 원소 전체라는 것, 이 사상이 콤팩트이고 2차원 이상에서 전사가 아니라는 것을 증명한다.
requires: [bounded-domain-with-smooth-boundary, surface-integral-on-a-smooth-boundary, divergence-theorem-on-smooth-domains, approximation-on-smooth-domains, sobolev-space-h1, sobolev-space-h1-zero, l2-space-of-an-open-set, square-integrable-functions-on-an-open-set, restriction-and-zero-extension-in-l2, weak-derivative, weak-derivatives-of-classical-functions, change-of-variables-in-l2, multiplication-operators-on-l2-of-an-open-set, product-and-change-of-variables-in-h1, completion-of-an-inner-product-space, extension-from-a-dense-subspace, compact-operator, orthogonal-decomposition-of-a-hilbert-space, open-mapping-theorem-for-bounded-operators, stone-weierstrass-theorem, inner-product-space, hilbert-space, boundary-trace-on-circles, boundary-values-of-finite-energy]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Trace Operators 절, 첫 명제와 증명 (sobolev.tex:3708–3793), 정리 TraceTjOmega (sobolev.tex:4378–4390), 정리 H0TraceOmega (sobolev.tex:4713–4720)"
    checked: original
    note: "출처의 첫 명제는 경계까지 연속미분가능한 함수에서 경계값의 크기를 누르는 부등식이고, 법선을 안쪽으로 늘인 벡터장에 발산 정리를 쓴다. 뒤의 정리는 차수가 분수인 경계 위의 소볼레프 공간으로 가는 전사인 자취 작용소를 세우고 핵을 밝힌다. 이 항목은 분수 차수를 쓰지 않고 값을 경계 위의 𝐋² 공간에서 잡으므로 (6)처럼 전사가 아니다. (4)는 차트로 나누지 않고 흐름으로 밀어서 증명한다."
  - ref: clason-finite-element-methods
    loc: "Theorem 2.5, p.17"
    checked: original
    note: "자취 작용소가 경계 위의 적분가능한 함수의 공간으로 가는 유계 작용소라는 것과, 경계에서 0 인 소볼레프 공간이 자취가 0 인 함수의 공간이라는 것을 다른 책을 가리키며 증명 없이 적는다. (2)와 (4)에 해당한다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.1절의 (S5), (S7), p.5"
    checked: original
    note: "유계 립시츠 영역에서 자취 작용소가 연속이고 지수가 1 보다 크면 콤팩트라는 것 (S5)와, 경계에서 0 인 소볼레프 공간이 자취가 0 인 함수의 공간이라는 것 (S7)을 증명 없이 적는다. (2), (5)와 (4)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]이고 $\nu$는 바깥쪽 단위법벡터이다. 적분 $\int_{\partial\Omega} h\,d\sigma$는 [[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]], $C^1(\overline{\Omega})$은 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 것이다. $\mathbf{H}^1(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathsf{D}_j$는 [[weak-derivative|약한 도함수]]의 것이다. $\varphi : \overline{\Omega} \to \mathbb{R}$를 $\Omega$로 제한한 함수가 주는 원소도 $J_\Omega\varphi$로 쓴다. $C(\partial\Omega)$는 연속함수 $\partial\Omega \to \mathbb{R}$ 전체의 공간이다.

**경계 위의 $\mathbf{L}^2$ 공간.** $g, h \in C(\partial\Omega)$에 대하여 $\langle g, h \rangle_{\partial\Omega} = \int_{\partial\Omega} gh\,d\sigma$로 둔다. 이것은 $C(\partial\Omega)$의 [[inner-product-space|내적]]이다. 그 [[completion-of-an-inner-product-space|완비화]]를 $(\mathbf{L}^2(\partial\Omega), J_{\partial\Omega})$로 쓴다. 곧 $\mathbf{L}^2(\partial\Omega)$는 [[hilbert-space|힐베르트 공간]]이고, $J_{\partial\Omega} : C(\partial\Omega) \to \mathbf{L}^2(\partial\Omega)$는 내적을 보존하는 선형사상이며 상이 조밀하다. $\beta \in C(\partial\Omega)$이면 $\mathsf{M}_\beta(J_{\partial\Omega}g) = J_{\partial\Omega}(\beta g)$인 유계 작용소 $\mathsf{M}_\beta$가 $\mathbf{L}^2(\partial\Omega)$에 정확히 하나 있다.

**경계 자취.** (1)의 사상 $\operatorname{Trc} : \mathbf{H}^1(\Omega) \to \mathbf{L}^2(\partial\Omega)$를 $\Omega$의 **경계 자취 작용소**(trace operator)라 하고, $\operatorname{Trc} u$를 $u$의 **경계 자취**라 한다.

다음이 성립한다.

1. (존재와 유일성) 모든 $\varphi \in C^1(\overline{\Omega})$에서
   $$
   \operatorname{Trc}(J_\Omega\varphi) = J_{\partial\Omega}(\varphi|_{\partial\Omega})
   $$
   인 연속 선형사상 $\operatorname{Trc} : \mathbf{H}^1(\Omega) \to \mathbf{L}^2(\partial\Omega)$가 정확히 하나 있다.
2. (크기) $\Omega$만으로 정해지는 실수 $C$가 있어 모든 $u \in \mathbf{H}^1(\Omega)$에서
   $$
   \lVert \operatorname{Trc} u \rVert^2 \le C\bigl(\lVert u \rVert^2 + \lVert u \rVert\,\lVert \mathsf{D}u \rVert\bigr)
   $$
   이다.
3. (부분적분) $u \in \mathbf{H}^1(\Omega)$, $\varphi \in C^1(\overline{\Omega})$이고 $j \in \{1, \dots, n\}$이면
   $$
   \begin{aligned}
   &\langle u, J_\Omega(\partial_j\varphi) \rangle + \langle \mathsf{D}_ju, J_\Omega\varphi \rangle \\
   &\quad = \langle \operatorname{Trc} u, J_{\partial\Omega}(\varphi\nu_j) \rangle
   \end{aligned}
   $$
   이다. 더 일반으로 $v \in \mathbf{H}^1(\Omega)$이면 $\langle u, \mathsf{D}_jv \rangle + \langle \mathsf{D}_ju, v \rangle = \langle \operatorname{Trc} u, \mathsf{M}_{\nu_j}\operatorname{Trc} v \rangle$이다.
4. (핵) $u \in \mathbf{H}^1(\Omega)$가 $\mathbf{H}^1_0(\Omega)$의 원소인 것은 정확히 $\operatorname{Trc} u = 0$일 때이다.
5. (콤팩트) $\operatorname{Trc}$는 [[compact-operator|콤팩트 작용소]]이다.
6. (상) $\operatorname{Trc}$의 상은 $\mathbf{L}^2(\partial\Omega)$에서 조밀하다. $n \ge 2$이면 $\operatorname{Trc}$는 전사가 아니고, $n = 1$이면 전사이다.
7. (원판) $n = 2$이고 $\Omega = B(p, R)$라 하자. $h \in C(\partial\Omega)$에 대하여 $\theta$에서의 값이 $h(p + R(\cos\theta, \sin\theta))$인 함수가 주는 $\mathbf{L}^2((-\pi, \pi))$의 원소를 $Ph$라 하면, $P$는 $\mathbf{L}^2(\partial\Omega)$에서 $\mathbf{L}^2((-\pi, \pi))$로의 선형 전단사로 연장되고 그것도 $P$로 쓸 때 $\lVert g \rVert^2 = R\lVert Pg \rVert^2$이다. [[boundary-trace-on-circles|원 위의 경계 자취]]의 $\mathsf{s}_R$에 대하여 $\mathsf{s}_Ru = P(\operatorname{Trc} u)$이다.
8. (곱하기) $\beta \in C(\partial\Omega)$이고 $g, h \in \mathbf{L}^2(\partial\Omega)$라 하자.
   - (i) $\lVert \mathsf{M}_\beta g \rVert \le \max|\beta|\,\lVert g \rVert$이고 $\langle \mathsf{M}_\beta g, h \rangle = \langle g, \mathsf{M}_\beta h \rangle$이다. $\beta \ge 0$이면 $\langle \mathsf{M}_\beta g, g \rangle \ge 0$이다.
   - (ii) $\eta \in C^1(\overline{\Omega})$이면 모든 $u \in \mathbf{H}^1(\Omega)$에서 $\operatorname{Trc}(\mathsf{M}_\eta u) = \mathsf{M}_{\eta|_{\partial\Omega}}\operatorname{Trc} u$이다.
:::

:::english
Let $\Omega \subset \mathbb{R}^n$ be a bounded open set with smooth boundary and outward unit normal $\nu$.

**The space $\mathbf{L}^2(\partial\Omega)$.** $\langle g, h \rangle_{\partial\Omega} = \int_{\partial\Omega} gh\,d\sigma$ is an inner product on $C(\partial\Omega)$; its completion is $(\mathbf{L}^2(\partial\Omega), J_{\partial\Omega})$. For $\beta \in C(\partial\Omega)$, $\mathsf{M}_\beta$ is the unique bounded operator with $\mathsf{M}_\beta J_{\partial\Omega}g = J_{\partial\Omega}(\beta g)$.

**Trace.** The map $\operatorname{Trc}$ of (1) is the **trace operator** of $\Omega$, and $\operatorname{Trc} u$ is the **boundary trace** of $u$.

1. There is exactly one continuous linear $\operatorname{Trc} : \mathbf{H}^1(\Omega) \to \mathbf{L}^2(\partial\Omega)$ with $\operatorname{Trc}(J_\Omega\varphi) = J_{\partial\Omega}(\varphi|_{\partial\Omega})$ for all $\varphi \in C^1(\overline{\Omega})$.
2. $\lVert \operatorname{Trc} u \rVert^2 \le C(\lVert u \rVert^2 + \lVert u \rVert\lVert \mathsf{D}u \rVert)$ with $C$ depending only on $\Omega$.
3. $\langle u, J_\Omega(\partial_j\varphi) \rangle + \langle \mathsf{D}_ju, J_\Omega\varphi \rangle = \langle \operatorname{Trc} u, J_{\partial\Omega}(\varphi\nu_j) \rangle$ for $\varphi \in C^1(\overline{\Omega})$; more generally $\langle u, \mathsf{D}_jv \rangle + \langle \mathsf{D}_ju, v \rangle = \langle \operatorname{Trc} u, \mathsf{M}_{\nu_j}\operatorname{Trc} v \rangle$ for $v \in \mathbf{H}^1(\Omega)$.
4. $u \in \mathbf{H}^1_0(\Omega)$ if and only if $\operatorname{Trc} u = 0$.
5. $\operatorname{Trc}$ is a compact operator.
6. The range of $\operatorname{Trc}$ is dense. It is not all of $\mathbf{L}^2(\partial\Omega)$ if $n \ge 2$, and it is if $n = 1$.
7. On a disc $B(p, R)$ in the plane, reading $h \in C(\partial\Omega)$ at the angle $\theta$ extends to a linear bijection $P : \mathbf{L}^2(\partial\Omega) \to \mathbf{L}^2((-\pi, \pi))$ with $\lVert g \rVert^2 = R\lVert Pg \rVert^2$, and $\mathsf{s}_Ru = P(\operatorname{Trc} u)$.
8. $\mathsf{M}_\beta$ is symmetric with norm at most $\max|\beta|$, and $\langle \mathsf{M}_\beta g, g \rangle \ge 0$ if $\beta \ge 0$; $\operatorname{Trc}(\mathsf{M}_\eta u) = \mathsf{M}_{\eta|_{\partial\Omega}}\operatorname{Trc} u$ for $\eta \in C^1(\overline{\Omega})$.
:::

## 직관

𝐇¹ 의 원소는 점마다 값이 있는 함수가 아닙니다. 경계는 부피가 $0$인 집합이므로, 원소를 경계로 제한한다는 말에는 그대로는 뜻이 없습니다. 𝐋² 의 원소라면 정말로 뜻을 줄 수 없습니다. 경계에서 $1$인 함수를 경계 가까운 얇은 층 밖에서 $0$이 되게 고쳐도 𝐋² 에서는 거의 $0$이기 때문입니다.

기울기의 크기까지 재면 사정이 달라집니다. 경계에서의 값과 안쪽에서의 값의 차이를 기울기가 누르므로, 경계값의 크기를 안쪽의 적분으로 어림할 수 있습니다. 이 어림 하나로 경계까지 매끄러운 함수의 경계값이 𝐇¹ 전체로 이어집니다. 값을 받는 곳은 경계 위의 𝐋² 공간입니다.

(4)는 "경계에서 $0$"이라는 말의 두 뜻이 같다는 것입니다. 하나는 시험함수로 어림된다는 것이고 다른 하나는 경계 자취가 $0$이라는 것입니다. (6)은 경계 위의 제곱적분가능한 자료가 모두 에너지가 유한한 원소의 경계값은 아니라는 경고입니다. 노이만 자료는 아무 $\mathbf{L}^2(\partial\Omega)$의 원소여도 되지만 디리클레 자료는 그렇지 않습니다.

## 증명

:::idea
(1)과 (2)는 경계까지 연속미분가능한 함수의 부등식을 조밀성으로 잇는 것입니다. (3)도 같습니다. (4)의 어려운 쪽은 경계 자취가 $0$이면 $0$으로 늘인 원소가 공간 전체의 𝐇¹ 에 든다는 것을 (3)으로 보고, 그것을 안쪽으로 미는 것입니다.
:::

:::hint
$\operatorname{Trc} u = 0$이면 (3)의 오른쪽이 없어집니다. $\varphi$가 공간 전체의 시험함수일 때 이 식은 $u$를 $0$으로 늘인 원소에 대하여 무엇을 말할까요?
:::

:::hint
(6)에서 전사라면, 핵을 뺀 부분에서 역작용소가 유계입니다. 콤팩트 작용소와 유계 작용소를 이으면 콤팩트인데, 그것이 항등함수라면 공간의 차원은 어떻게 될까요?
:::

:::proof
**정의의 확인.** $\langle \cdot, \cdot \rangle_{\partial\Omega}$는 대칭이고 두 자리에서 선형이다. $\langle g, g \rangle_{\partial\Omega} = 0$이면 $g^2 \ge 0$이고 적분이 $0$이므로 매끄러운 경계 위의 적분의 (1)에 의해 $g = 0$이다. 따라서 내적이고, 완비화는 내적공간의 완비화의 (1)에 의해 있다. $\lVert J_{\partial\Omega}(\beta g) \rVert^2 = \int_{\partial\Omega}\beta^2g^2\,d\sigma \le (\max|\beta|)^2\lVert J_{\partial\Omega}g \rVert^2$이므로 같은 항목의 (3)에 의해 $\mathsf{M}_\beta$가 정확히 하나 있고 노름은 $\max|\beta|$ 이하이다.

**8의 (i)의 증명.** 노름은 방금 보았다. $g$, $h$가 $C(\partial\Omega)$의 원소가 주는 것이면 $\langle \mathsf{M}_\beta g, h \rangle$는 두 함수와 $\beta$의 곱의 적분이므로 나머지가 분명하고, 일반 경우는 양쪽이 연속이므로 조밀성으로 따라 나온다.

**1과 2의 증명.** $\varphi \in C^1(\overline{\Omega})$이면 $\varphi$와 $\partial_j\varphi$는 $\Omega$에서 연속이고 유계이므로 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)에 의해 $J_\Omega\varphi \in \mathbf{H}^1(\Omega)$이고 $\mathsf{D}_j(J_\Omega\varphi) = J_\Omega(\partial_j\varphi)$이다. 이런 원소 전체 $E$는 $\mathbf{H}^1(\Omega)$의 부분공간이고, [[approximation-on-smooth-domains|매끄러운 영역에서의 어림과 콤팩트 포함]]의 (1)에 의해 조밀하다. $J_\Omega\varphi = J_\Omega\psi$이고 $\varphi, \psi \in C^1(\overline{\Omega})$이면 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (2)에 의해 $\Omega$에서 $\varphi = \psi$이고, 연속이므로 $\overline{\Omega}$에서도 같다. 그러므로 $E$ 위의 선형사상 $T(J_\Omega\varphi) = J_{\partial\Omega}(\varphi|_{\partial\Omega})$가 정해진다. 발산 정리와 그린 항등식의 (6)과 코시–슈바르츠 부등식에 의해 $u = J_\Omega\varphi$에서
$$
\begin{aligned}
\lVert Tu \rVert^2 &= \int_{\partial\Omega}\varphi^2\,d\sigma \\
&\le C\int_\Omega\bigl(\varphi^2 + |\varphi|\,\lVert \operatorname{grad} \varphi \rVert\bigr) \\
&\le C\bigl(\lVert u \rVert^2 + \lVert u \rVert\,\lVert \mathsf{D}u \rVert\bigr)
\end{aligned}
$$
이다. 마지막 식은 $2C\lVert u \rVert_{\mathbf{H}^1}^2$ 이하이므로 $T$는 유계이고, [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (4)에 의해 연속인 연장이 정확히 하나 있다. 부등식의 두 쪽은 $u$에 대하여 연속이므로 (2)가 모든 $u$에서 성립한다.

**3의 증명.** $u = J_\Omega\psi$이고 $\psi \in C^1(\overline{\Omega})$이면 첫째 식은 발산 정리와 그린 항등식의 (2)이다. $\nu_j$가 $\partial\Omega$에서 연속이므로 오른쪽에 뜻이 있다. 두 쪽은 $u \in \mathbf{H}^1(\Omega)$에 대하여 연속이므로 모든 $u$에서 성립한다. $J_{\partial\Omega}(\varphi\nu_j) = \mathsf{M}_{\nu_j}\operatorname{Trc}(J_\Omega\varphi)$이므로 첫째 식은 $v = J_\Omega\varphi$일 때의 둘째 식이고, 두 쪽이 $v$에 대하여 연속이므로 모든 $v$에서 성립한다.

**8의 (ii)의 증명.** $\eta$와 $\partial_j\eta$는 유계이므로 [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (1)에 의해 $\mathsf{M}_\eta$([[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]])는 $\mathbf{H}^1(\Omega)$의 유계 작용소이다. $u = J_\Omega\varphi$이고 $\varphi \in C^1(\overline{\Omega})$이면 $\eta\varphi \in C^1(\overline{\Omega})$이므로 식이 성립하고, 두 쪽이 연속이므로 모든 $u$에서 성립한다.

**4의 증명.** $\varphi \in C_c^\infty(\Omega)$를 $\overline{\Omega}$까지 $0$으로 늘인 함수는 $C^1(\overline{\Omega})$의 원소이고 $\partial\Omega$에서 $0$이므로 $\operatorname{Trc}(J_\Omega\varphi) = 0$이다. 이런 원소의 $\mathbf{H}^1(\Omega)$에서의 극한인 $\mathbf{H}^1_0(\Omega)$의 원소의 경계 자취도 $0$이다.

거꾸로 $\operatorname{Trc} u = 0$이라 하자. [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 $\widetilde{u} = \operatorname{ext}_{\mathbb{R}^n}u$를 생각한다. $\varphi \in C_c^\infty(\mathbb{R}^n)$이면 그 항목의 (2)의 (ii)와 (3)에 의해
$$
\begin{aligned}
&\langle \widetilde{u}, J_{\mathbb{R}^n}(\partial_j\varphi) \rangle = \langle u, J_\Omega(\partial_j\varphi) \rangle \\
&\quad = -\langle \mathsf{D}_ju, J_\Omega\varphi \rangle \\
&\quad = -\langle \operatorname{ext}_{\mathbb{R}^n}(\mathsf{D}_ju), J_{\mathbb{R}^n}\varphi \rangle
\end{aligned}
$$
이다. 약한 도함수의 (2)에 의해 $\widetilde{u} \in \mathbf{H}^1(\mathbb{R}^n)$이다. 어림과 콤팩트 포함의 (5)의 $\psi_t$를 쓰고 $t > 0$에서 $w_t = \psi_{-t}^*\widetilde{u}$라 하자. 그 (iii)에 의해 $t \to 0$일 때 $w_t$는 $\mathbf{H}^1(\mathbb{R}^n)$에서 $\widetilde{u}$로 수렴한다. $K_t = \psi_t(\overline{\Omega})$는 콤팩트이고 (ii)에 의해 $\Omega$에 포함된다. $x \notin K_t$이면 $\psi_{-t}(x) \notin \overline{\Omega}$이고, $\widetilde{u}$를 $\mathbb{R}^n - \overline{\Omega}$로 제한하면 $0$이므로 [[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 (2)의 (iv)에 의해 $w_t$를 $\mathbb{R}^n - K_t$로 제한하면 $0$이다. 공간 𝐇¹₀(Ω)의 (1)의 (ii)에 의해 $\operatorname{res}_\Omega w_t \in \mathbf{H}^1_0(\Omega)$이다. $\operatorname{res}_\Omega w_t$는 $\mathbf{H}^1(\Omega)$에서 $\operatorname{res}_\Omega\widetilde{u} = u$로 수렴하고 $\mathbf{H}^1_0(\Omega)$는 닫혀 있으므로 $u \in \mathbf{H}^1_0(\Omega)$이다.

**5의 증명.** $\varepsilon > 0$이라 하자. 어림과 콤팩트 포함의 (3)과 콤팩트 작용소의 (1)의 (c)에 의해, $\mathbf{H}^1(\Omega)$의 닫힌 단위 공의 유한 부분집합 $F$가 있어 그 공의 모든 $u$에 대하여 $4C\lVert u - g \rVert < \varepsilon^2$인 $g \in F$가 있다. $z = u - g$이면 $\lVert z \rVert \le 2$, $\lVert \mathsf{D}z \rVert \le 2$이므로 (2)에 의해 $\lVert \operatorname{Trc} z \rVert^2 \le 4C\lVert z \rVert < \varepsilon^2$이다. 콤팩트 작용소의 (1)에 의해 $\operatorname{Trc}$는 콤팩트 작용소이다.

**6의 증명.** $n$변수 다항식은 $C^1(\overline{\Omega})$의 원소이고, [[stone-weierstrass-theorem|스톤–바이어슈트라스 정리]]의 (6)의 (i)에 의해 $C(\partial\Omega)$의 원소를 $\partial\Omega$에서 고르게 어림한다. 고르게 가까우면 $\mathbf{L}^2(\partial\Omega)$에서도 가깝고 $J_{\partial\Omega}$의 상은 조밀하므로 $\operatorname{Trc}$의 상은 조밀하다.

$n = 1$이면 매끄러운 경계 위의 적분의 (5)에 의해 $\partial\Omega$는 유한집합이므로 $\mathbf{L}^2(\partial\Omega)$는 유한차원이다. 유한차원 공간의 조밀한 부분공간은 공간 전체이므로 $\operatorname{Trc}$는 전사이다.

$n \ge 2$라 하자. $q \in \Omega$이고 $\omega$가 단위벡터이면, $\Omega$가 유계인 열린집합이므로 $q + s\omega \in \Omega$가 $0 \le s < s_0$에서 모두 성립하는 가장 큰 $s_0$이 있고 $q + s_0\omega \in \partial\Omega$이다. $\omega$가 다르면 이 점도 다르므로 $\partial\Omega$는 무한집합이다. 서로 다른 점 $N$개에서 마음대로 정한 값을 갖는 연속함수가 있으므로 $C(\partial\Omega)$의 차원은 모든 $N$에서 $N$ 이상이고, $J_{\partial\Omega}$는 단사이므로 $\mathbf{L}^2(\partial\Omega)$는 무한차원이다. $\operatorname{Trc}$가 전사라고 하자. $W = \mathbf{H}^1_0(\Omega)^\perp$를 $\mathbf{H}^1(\Omega)$에서의 직교 여공간이라 하면 (4)와 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (2)에 의해 $\operatorname{Trc}|_W : W \to \mathbf{L}^2(\partial\Omega)$는 전단사이다. $W$는 가분인 힐베르트 공간 $\mathbf{H}^1(\Omega)$의 닫힌 부분공간이므로 가분 바나흐 공간이고, [[open-mapping-theorem-for-bounded-operators|유계 작용소의 열린 사상 정리]]의 (3)에 의해 역작용소 $R$는 유계이다. 그러면 $\mathbf{L}^2(\partial\Omega)$의 항등함수 $\operatorname{Trc} \circ R$는 (5)와 콤팩트 작용소의 (3)에 의해 콤팩트 작용소이고, 콤팩트 작용소의 (7)에 의해 $\mathbf{L}^2(\partial\Omega)$는 유한차원이다. 모순이다.

**7의 증명.** 매끄러운 경계 위의 적분의 (4)에서 $n = 2$이면
$$
\begin{aligned}
&\int_{\partial\Omega} h\,d\sigma \\
&\ = R\int_{-\pi}^{\pi} h(p + R(\cos\theta, \sin\theta))\,d\theta
\end{aligned}
$$
이다. $h$ 대신 $h^2$을 넣으면 $\lVert J_{\partial\Omega}h \rVert^2 = R\lVert Ph \rVert^2$이므로, 내적공간의 완비화의 (3)에 의해 $P$는 $\mathbf{L}^2(\partial\Omega)$로 연장되고 같은 식을 만족한다. 따라서 $P$는 단사이고 상은 닫혀 있다. $C_c((-\pi, \pi))$의 원소는 $\partial\Omega$ 위의 연속함수에서 나오므로 상은 조밀하고, $P$는 전단사이다. $\overline{\Omega}$를 포함하는 열린집합에서 매끄러운 $f$에 대하여 $u = J_\Omega f$이면 $\mathsf{s}_Ru$와 $P(\operatorname{Trc} u)$는 모두 $f(p + R(\cos\theta, \sin\theta))$가 주는 원소이다. 원 위의 경계 자취의 (1)에 의해 이런 $u$는 조밀하고 두 사상은 연속이므로 모든 $u$에서 같다.
:::

## 예시와 반례

:::example[공에서 (2)의 상수]
$\Omega = B(0, R)$이고 $\varphi \in C^1(\overline{\Omega})$라 합니다. 벡터장 $\varphi(x)^2x$의 발산은 $n\varphi^2 + 2\varphi\langle \operatorname{grad} \varphi, x \rangle$이고, 경계에서 $\langle x, \nu \rangle = R$입니다. 그래서
$$
\begin{aligned}
R\int_{\partial\Omega}\varphi^2\,d\sigma &= \int_\Omega\bigl(n\varphi^2 \\
&\quad + 2\varphi\langle \operatorname{grad} \varphi, x \rangle\bigr)
\end{aligned}
$$
이고 $\lVert \operatorname{Trc} u \rVert^2 \le \frac{n}{R}\lVert u \rVert^2 + 2\lVert u \rVert\lVert \mathsf{D}u \rVert$입니다. 상수함수에서는 등호가 성립하는데, 이것은 $|\partial\Omega| = \frac{n}{R}\operatorname{vol}(\Omega)$라는 뜻입니다.
:::

:::example[구간에서의 경계 자취]
$\Omega = (a, b)$이면 $\partial\Omega = \{a, b\}$이고 $\nu(a) = -1$, $\nu(b) = 1$이며 $\mathbf{L}^2(\partial\Omega)$는 평면과 같습니다. $u$를 주는 연속함수를 $f : [a, b] \to \mathbb{R}$라 하면 $\operatorname{Trc} u$는 두 값 $f(a)$, $f(b)$입니다. (3)은 $\int_a^b f\varphi' + \int_a^b f'\varphi = f(b)\varphi(b) - f(a)\varphi(a)$라는 부분적분입니다.
:::

:::counterexample[𝐋² 의 노름만으로는 경계값을 누를 수 없다]
$\Omega = (0, 1)$이고 $0 < \varepsilon < 1$에서 $\varphi_\varepsilon(x) = e^{-x/\varepsilon}$이라 합니다. $\varphi_\varepsilon(0) = 1$인데 $\lVert J_\Omega\varphi_\varepsilon \rVert^2 \le \frac{\varepsilon}{2}$입니다. 그러므로 $\lVert \operatorname{Trc} u \rVert \le C\lVert u \rVert$인 $C$는 없습니다. 이때 $\lVert \mathsf{D}u \rVert^2$은 $\frac{1}{2\varepsilon}$에 가까워서 (2)의 둘째 항 $\lVert u \rVert\lVert \mathsf{D}u \rVert$는 $\frac12$에 가깝습니다. (2)의 두 항의 꼴이 맞추어져 있는 것을 볼 수 있습니다.
:::

:::counterexample[연속이지만 경계 자취가 아닌 함수]
평면의 원판에서 각 $\theta$의 함수 $\sum_{k=1}^{\infty}2^{-k}\cos(4^k\theta)$는 연속입니다. [[boundary-values-of-finite-energy|에너지가 유한한 경계값]]의 (4)와 위의 (7)에 의해 이것이 주는 $\mathbf{L}^2(\partial\Omega)$의 원소는 $\operatorname{Trc}$의 상에 들지 않습니다. (6)의 말이 연속인 자료에서도 일어난다는 뜻입니다.
:::

## 확인 질문

:::check[u 가 상수 c 를 경계 자취로 가지면 u − c 는 𝐇¹₀(Ω) 에 드는가?]
듭니다. $\operatorname{Trc}(J_\Omega c)$는 상수함수 $c$가 주는 원소이므로 $\operatorname{Trc}(u - J_\Omega c) = 0$이고 (4)를 쓰면 됩니다. 두 원소의 경계 자취가 같다는 것과 그 차가 $\mathbf{H}^1_0(\Omega)$에 든다는 것은 언제나 같은 말입니다.
:::

:::check[(5)에서 경계 자취가 콤팩트라는 것은 어디에서 오는가?]
(2)의 오른쪽에 $\lVert \mathsf{D}u \rVert^2$이 홀로 나오지 않는다는 데서 옵니다. 모든 항에 $\lVert u \rVert$가 곱해져 있으므로, 에너지가 유계인 원소들이 $\mathbf{L}^2(\Omega)$에서 가까우면 경계 자취도 가깝습니다. $\lVert \operatorname{Trc} u \rVert \le C\lVert u \rVert_{\mathbf{H}^1}$만 알아서는 이 결론을 얻을 수 없습니다.
:::
