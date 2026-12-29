---
title: 쇤플리스 정리
title_en: Schoenflies Theorem
aliases: [조르당–쇤플리스 정리, 쇤플리스의 정리, 단순 닫힌 곡선을 원으로 펴기, Schoenflies theorem, Jordan–Schoenflies theorem, Schönflies theorem]
kind: theorem
field: topology
msc: ["57N05", "54C20", "30C20"]
level: undergrad
summary: 단위원에서 단순 닫힌 곡선으로 가는 모든 위상동형사상은 복소평면에서 복소평면으로 가는 위상동형사상으로 넓혀진다. 그 사상은 단위원의 안쪽을 곡선의 안쪽으로, 바깥쪽을 바깥쪽으로 옮긴다. 두 단순 닫힌 곡선 사이의 위상동형사상도 평면 전체의 위상동형사상으로 넓혀진다.
requires: [simple-closed-curve, jordan-curve-theorem, inside-of-a-simple-closed-curve, caratheodory-extension-theorem, invariance-of-domain-in-the-plane, homeomorphism, complex-plane-as-metric-space, unit-circle-parametrization, riemann-mapping-theorem, biholomorphic-function, continuous-image-of-compact, continuity-of-complex-operations, pasting-lemma, plane-and-complex-plane]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "Appendix A Preliminaries, Jordan's theorem, A.12 Theorem, p.177, prelim.tex:248–262"
    checked: original
    note: "출처는 평면의 단순 닫힌 곡선에 대하여 여집합의 연결 성분이 둘이라는 것과 함께, 단위원을 그 곡선으로 옮기는 평면에서 평면으로의 위상동형사상이 있다는 것을 증명 없이 진술한다. 이 항목의 (4)의 마지막 문장에 해당한다. 출처는 뒷부분이 'due to Arthur Schoenflies' 라고 적는다. 이 항목의 (1)–(3)은 원 위의 위상동형사상을 먼저 주고 그것을 넓히는 꼴이다. 이 항목의 증명은 카라테오도리의 연장 정리를 안쪽과, 1/(z − a) 로 뒤집은 바깥쪽에 한 번씩 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathcal{J}$는 [[simple-closed-curve|단순 닫힌 곡선]]이고, 안쪽 $\operatorname{ins}$와 바깥쪽 $\operatorname{outs}$는 [[jordan-curve-theorem|조르당 곡선 정리]], 위상동형사상은 [[homeomorphism|위상동형사상]]의 것이다. $\mathbb{D} = \{z : |z| < 1\}$, 닫힌 공 $C(0, 1)$은 [[complex-plane-as-metric-space|복소평면의 거리]], 원 $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것이다. $\mathbb{C}$의 부분집합에는 부분공간 위상을 준다.

$\psi : \mathbb{T} \to \mathcal{J}$가 위상동형사상이라 하자. 단순 닫힌 곡선의 정의에 의해 이런 $\psi$는 있다.

1. (안쪽까지 넓히기) $c \in \operatorname{ins}(\mathcal{J})$이면, $C(0, 1)$에서 $\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$로의 위상동형사상 $H$로서 $\mathbb{T}$에서 $\psi$와 같고 $H(0) = c$이며 $H(\mathbb{D}) = \operatorname{ins}(\mathcal{J})$인 것이 있다.
2. (**쇤플리스 정리**, Schoenflies theorem) 위상동형사상 $\Psi : \mathbb{C} \to \mathbb{C}$로서 $\mathbb{T}$에서 $\psi$와 같고
   $$
   \begin{gathered}
   \Psi(\mathbb{D}) = \operatorname{ins}(\mathcal{J}), \\
   \Psi(\{z : 1 < |z|\}) = \operatorname{outs}(\mathcal{J})
   \end{gathered}
   $$
   인 것이 있다.
3. (두 곡선 사이) $\mathcal{J}_1$, $\mathcal{J}_2$가 단순 닫힌 곡선이고 $\chi : \mathcal{J}_1 \to \mathcal{J}_2$가 위상동형사상이면, 위상동형사상 $\Phi : \mathbb{C} \to \mathbb{C}$로서 $\mathcal{J}_1$에서 $\chi$와 같고 $\Phi(\operatorname{ins}(\mathcal{J}_1)) = \operatorname{ins}(\mathcal{J}_2)$, $\Phi(\operatorname{outs}(\mathcal{J}_1)) = \operatorname{outs}(\mathcal{J}_2)$인 것이 있다.
4. ($\mathbb{R}^2$에서) (3)은 $\mathbb{C}$를 $\mathbb{R}^2$로, $\mathbb{C}$의 단순 닫힌 곡선을 $\mathbb{R}^2$의 단순 닫힌 곡선으로 바꾸어도 성립한다. 특히 $\mathbb{R}^2$의 모든 단순 닫힌 곡선 $\mathcal{J}_0$에 대하여, 원 $\{x \in \mathbb{R}^2 : \lVert x \rVert = 1\}$을 $\mathcal{J}_0$으로 옮기는 위상동형사상 $\mathbb{R}^2 \to \mathbb{R}^2$가 있다.
:::

:::english
Let $\mathcal{J}$ be a simple closed curve and let $\psi : \mathbb{T} \to \mathcal{J}$ be a homeomorphism; such $\psi$ exist by the definition of a simple closed curve.

1. (Extending over the inside) If $c \in \operatorname{ins}(\mathcal{J})$, there is a homeomorphism $H$ from $C(0, 1)$ onto $\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$ that equals $\psi$ on $\mathbb{T}$, with $H(0) = c$ and $H(\mathbb{D}) = \operatorname{ins}(\mathcal{J})$.
2. (Schoenflies theorem) There is a homeomorphism $\Psi : \mathbb{C} \to \mathbb{C}$ that equals $\psi$ on $\mathbb{T}$, with $\Psi(\mathbb{D}) = \operatorname{ins}(\mathcal{J})$ and $\Psi(\{z : 1 < |z|\}) = \operatorname{outs}(\mathcal{J})$.
3. (Between two curves) If $\mathcal{J}_1$, $\mathcal{J}_2$ are simple closed curves and $\chi : \mathcal{J}_1 \to \mathcal{J}_2$ is a homeomorphism, there is a homeomorphism $\Phi : \mathbb{C} \to \mathbb{C}$ that equals $\chi$ on $\mathcal{J}_1$, with $\Phi(\operatorname{ins}(\mathcal{J}_1)) = \operatorname{ins}(\mathcal{J}_2)$ and $\Phi(\operatorname{outs}(\mathcal{J}_1)) = \operatorname{outs}(\mathcal{J}_2)$.
4. (In $\mathbb{R}^2$) Statement (3) remains true with $\mathbb{R}^2$ in place of $\mathbb{C}$ and simple closed curves of $\mathbb{R}^2$ in place of those of $\mathbb{C}$. In particular, for every simple closed curve $\mathcal{J}_0$ of $\mathbb{R}^2$ there is a homeomorphism $\mathbb{R}^2 \to \mathbb{R}^2$ taking the circle $\{x \in \mathbb{R}^2 : \lVert x \rVert = 1\}$ onto $\mathcal{J}_0$.
:::

## 직관

조르당 곡선 정리는 평면이 안팎으로 나뉜다는 것이고, 쇤플리스 정리는 그 그림 전체가 원이 놓인 그림과 같다는 것입니다. 고무판 위에 아무리 구불구불한 고리를 그려도, 판을 찢거나 겹치지 않고 늘여서 고리를 둥근 원으로 펼 수 있습니다. 게다가 고리의 각 점이 원의 어느 점으로 갈지를 먼저 정해 두어도 됩니다.

안쪽은 [[caratheodory-extension-theorem|카라테오도리의 연장 정리]]가 펴 줍니다. 다만 그 정리가 주는 원 위의 대응은 우리가 정해 둔 $\psi$와 다를 수 있습니다. 두 대응의 차이는 원에서 원으로 가는 위상동형사상이고, 이것을 반지름을 따라 똑같이 되풀이하면 원판 전체의 위상동형사상이 됩니다. 이것을 먼저 해 두면 차이가 없어집니다.

바깥쪽은 안쪽의 한 점 $a$에서 평면을 $1/(z - a)$로 뒤집어 안쪽 문제로 바꿉니다. 뒤집은 뒤 멀리 있던 곳은 $0$이 되므로, $0$이 $0$으로 가도록 펴면 다시 뒤집었을 때 먼 곳이 먼 곳으로 갑니다. (1)에서 $H(0)$을 마음대로 정할 수 있게 해 둔 까닭입니다.

## 증명

:::idea
(1)은 카라테오도리의 연장 정리가 주는 함수에 원판의 위상동형사상을 하나 끼워 원 위의 값을 $\psi$로 고친 것입니다. (2)의 바깥쪽은 [[inside-of-a-simple-closed-curve|안쪽은 원판과 위상동형이다]]의 (3)으로 뒤집은 곡선에 (1)을 쓰고 되돌립니다. 두 조각은 $\mathbb{T}$에서 값이 같으므로 붙고, 역함수의 연속은 영역의 불변성이 줍니다.
:::

:::hint
$h : \mathbb{T} \to \mathbb{T}$가 위상동형사상일 때, 닫힌 원판의 점 $r\zeta$를 $r\,h(\zeta)$로 보내는 함수는 $0$에서 연속입니까?
:::

:::hint
$|z| \ge 1$이면 $1/z$는 닫힌 원판에 듭니다. 뒤집은 곡선에 대한 (1)의 함수로 $\Psi(z)$를 어떻게 정하면 되겠습니까?
:::

:::proof
**(1).** $\operatorname{ins}(\mathcal{J})$는 $\mathbb{C}$ 전체가 아닌 단일연결 영역이다([[inside-of-a-simple-closed-curve|안쪽은 원판과 위상동형이다]]의 (1)). [[riemann-mapping-theorem|리만 사상 정리]]의 (1)이 주는 $\operatorname{ins}(\mathcal{J})$의 점 $c$에서의 리만 사상은 $c$를 $0$으로 보내므로, 그 역함수 $f : \mathbb{D} \to \operatorname{ins}(\mathcal{J})$는 $f(0) = c$인 쌍정칙 함수이다([[biholomorphic-function|쌍정칙 함수]]의 (1)). [[caratheodory-extension-theorem|카라테오도리의 연장 정리]]의 (1)에 의해 $f$의 연장 $F$는 $C(0, 1)$에서 $\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$로의 위상동형사상이고, $F$를 $\mathbb{T}$로 제한한 것은 위상동형사상 $F_0 : \mathbb{T} \to \mathcal{J}$이다.

$h = F_0^{-1} \circ \psi : \mathbb{T} \to \mathbb{T}$는 위상동형사상이다. $A : C(0, 1) \to C(0, 1)$을 $A(0) = 0$이고 $z \ne 0$이면
$$
A(z) = |z|\,h\Bigl(\frac{z}{|z|}\Bigr)
$$
로 정하자. $A$는 $0$이 아닌 점에서 연속이고, $|A(z)| = |z|$이므로 $0$에서도 연속이다. $h$ 대신 $h^{-1}$로 같은 식을 만들면 $A$의 역함수이므로 $A$는 전단사이다. 정의역이 콤팩트이므로 $A$는 위상동형사상이다([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (3)의 (i)). $|A(z)| = |z|$이므로 $A(\mathbb{D}) = \mathbb{D}$이다.

$H = F \circ A$로 두면 $H$는 위상동형사상이고, $H(0) = F(0) = c$, $H(\mathbb{D}) = F(\mathbb{D}) = \operatorname{ins}(\mathcal{J})$이다. $\zeta \in \mathbb{T}$이면 $H(\zeta) = F_0(h(\zeta)) = \psi(\zeta)$이다.

**(2).** $a \in \operatorname{ins}(\mathcal{J})$를 하나 잡고 $\mathcal{J}^* = \{1/(z - a) : z \in \mathcal{J}\}$라 하자. 안쪽은 원판과 위상동형이라는 정리의 (3)에 의해 $\mathcal{J}^*$는 단순 닫힌 곡선이고
$$
\begin{aligned}
&\operatorname{ins}(\mathcal{J}^*) = \{0\}\ \cup \\
&\quad \Bigl\{\frac{1}{w - a} : w \in \operatorname{outs}(\mathcal{J})\Bigr\}
\end{aligned}
$$
이다. $\eta \in \mathbb{T}$에서의 값이
$$
\psi^*(\eta) = \frac{1}{\psi(1/\eta) - a}
$$
인 함수 $\psi^* : \mathbb{T} \to \mathcal{J}^*$는 위상동형사상 셋의 합성이므로 위상동형사상이다. 곡선 $\mathcal{J}^*$, 사상 $\psi^*$, 점 $0 \in \operatorname{ins}(\mathcal{J}^*)$에 (1)을 써서 얻은 위상동형사상을 $H^* : C(0, 1) \to \operatorname{ins}(\mathcal{J}^*) \cup \mathcal{J}^*$라 하자. $H^*(0) = 0$이고 $H^*$는 단사이므로 $0$이 아닌 점에서 $H^*$의 값은 $0$이 아니다.

$\mathcal{J}$, $\psi$, $a$에 (1)을 써서 얻은 것을 $H$라 하고 $\Psi$를 다음과 같이 정한다.
$$
\begin{aligned}
\Psi(z) &= H(z) && (|z| \le 1), \\
\Psi(z) &= a + \frac{1}{H^*(1/z)} && (1 \le |z|)
\end{aligned}
$$
$|z| = 1$이면 $H^*(1/z) = \psi^*(1/z) = 1/(\psi(z) - a)$이므로 둘째 식의 값은 $\psi(z)$이고 첫째 식의 값과 같다. 두 식은 각각 닫힌집합 $\{z : |z| \le 1\}$과 $\{z : 1 \le |z|\}$에서 연속이므로([[continuity-of-complex-operations|복소수 연산의 연속]]의 (4)) [[pasting-lemma|붙이기 보조정리]]의 (3)에 의해 $\Psi : \mathbb{C} \to \mathbb{C}$는 연속이다.

$\Psi$는 $\mathbb{D}$를 $\operatorname{ins}(\mathcal{J})$로, $\mathbb{T}$를 $\mathcal{J}$로 옮기는 전단사를 준다. $1 < |z|$인 $z$ 전체에서는 $1/z$가 $\mathbb{D} - \{0\}$으로의 전단사를, $H^*$가 $\mathbb{D} - \{0\}$에서 $\operatorname{ins}(\mathcal{J}^*) - \{0\} = \{1/(w - a) : w \in \operatorname{outs}(\mathcal{J})\}$로의 전단사를, 값이 $a + 1/v$인 함수가 이 집합에서 $\operatorname{outs}(\mathcal{J})$로의 전단사를 주므로 $\Psi$는 $\operatorname{outs}(\mathcal{J})$로의 전단사를 준다. $\operatorname{ins}(\mathcal{J})$, $\mathcal{J}$, $\operatorname{outs}(\mathcal{J})$는 서로소이고 합집합이 $\mathbb{C}$이므로 $\Psi : \mathbb{C} \to \mathbb{C}$는 전단사이다. [[invariance-of-domain-in-the-plane|평면에서의 영역의 불변성]]의 (2)에 의해 $\Psi$는 위상동형사상이다.

**(3).** 위상동형사상 $\psi_1 : \mathbb{T} \to \mathcal{J}_1$을 하나 잡고 $\psi_2 = \chi \circ \psi_1 : \mathbb{T} \to \mathcal{J}_2$로 두자. (2)가 $(\mathcal{J}_1, \psi_1)$과 $(\mathcal{J}_2, \psi_2)$에 주는 것을 $\Psi_1$, $\Psi_2$라 하고 $\Phi = \Psi_2 \circ \Psi_1^{-1}$로 둔다. $x \in \mathcal{J}_1$이면 $\Phi(x) = \psi_2(\psi_1^{-1}(x)) = \chi(x)$이고, 안쪽과 바깥쪽에 관한 등식은 (2)에서 나온다.

**(4).** $\varpi : \mathbb{R}^2 \to \mathbb{C}$는 위상동형사상이고([[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (3)의 (i)), $\mathbb{R}^2$의 단순 닫힌 곡선과 그 안쪽, 바깥쪽은 $\varpi$로 옮겨 정한 것이다(단순 닫힌 곡선의 (5), 조르당 곡선 정리의 (7)). $\chi$를 $\varpi$로 옮긴 사상에 (3)을 써서 얻은 $\Phi$에 대하여 $\varpi^{-1} \circ \Phi \circ \varpi$가 찾는 것이다. $\lVert x \rVert = 1$인 것은 $\varpi(x) \in \mathbb{T}$인 것과 같고, 두 단순 닫힌 곡선은 모두 $\mathbb{T}$와 위상동형이라 그 사이의 위상동형사상이 있으므로 마지막 문장도 성립한다.
:::

## 예시와 반례

:::example[원을 정사각형으로]
$z = x + yi$에서 $m(z) = \max\{|x|, |y|\}$로 쓰고, $\mathcal{J} = \{z : m(z) = 1\}$이라 합시다. 꼭짓점이 $\pm 1 \pm i$인 정사각형의 둘레입니다. $\Psi(0) = 0$, $z \ne 0$이면 $\Psi(z) = \dfrac{|z|}{m(z)}\,z$로 정하면 $m(\Psi(z)) = |z|$이므로, 반지름이 $r$인 원이 $m(z) = r$인 정사각형의 둘레로 갑니다. 역함수의 값은 $0$에서 $0$, $w \ne 0$에서 $\dfrac{m(w)}{|w|}\,w$입니다. $m(z) \le |z| \le \sqrt{2}\,m(z)$이므로 두 함수는 $0$에서도 연속이고, $\Psi$는 (2)의 위상동형사상입니다.
:::

:::counterexample[곡선이 아닌 콤팩트 집합]
$K_1 = \mathbb{T} \cup \{0\}$과 $K_2 = \mathbb{T} \cup \{2\}$는 위상동형입니다. $\mathbb{T}$에서는 항등함수이고 $0$을 $2$로 보내면 됩니다. 그러나 $\Phi(K_1) = K_2$인 위상동형사상 $\Phi : \mathbb{C} \to \mathbb{C}$는 없습니다. 있다면 $K_1$의 연결 성분 $\mathbb{T}$와 $\{0\}$은 $K_2$의 연결 성분 $\mathbb{T}$와 $\{2\}$로 가므로 $\Phi(\mathbb{T}) = \mathbb{T}$, $\Phi(0) = 2$입니다. $\Phi(\mathbb{D})$는 $\mathbb{C} - \mathbb{T}$의 연결 성분이고 콤팩트 집합 $\Phi(C(0, 1))$에 포함되어 유계이므로 $\mathbb{D}$입니다. 그런데 $2 \notin \mathbb{D}$이므로 모순입니다. (3)의 단순 닫힌 곡선을 평면의 아무 콤팩트 집합으로 바꿀 수는 없습니다.
:::

## 확인 질문

:::check[(2)의 $\Psi$는 $\psi$에 의해 하나로 정해지는가?]
아닙니다. $\mathcal{J} = \mathbb{T}$이고 $\psi$가 항등함수이면 $\Psi(z) = z$도 되고 $\Psi(z) = |z|\,z$도 됩니다. 둘째 함수는 $\mathbb{T}$의 점을 움직이지 않고, 역함수의 값은 $0$에서 $0$, $w \ne 0$에서 $w/\sqrt{|w|}$입니다.
:::

:::check[(2)의 증명에서 $H^*(0) = 0$이 되도록 한 것은 어디에 쓰였는가?]
$1/H^*(1/z)$가 정해진다는 데에 쓰였습니다. $H^*$의 값이 $0$이 되는 점이 $C(0, 1)$의 다른 점 $z_0 \ne 0$이면 $z = 1/z_0$에서 $\Psi(z)$의 식이 뜻을 잃습니다. 값이 $0$이 되는 점이 $0$이면 $1/z$는 결코 그 점이 아니므로 문제가 없습니다.
:::
