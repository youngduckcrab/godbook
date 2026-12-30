---
title: 확대를 고정하는 자기동형
title_en: Automorphisms Fixing an Extension
aliases: [확대를 고정하는 자기동형, 정규부분군과 몫군에서 항등인 자기동형, automorphisms of an extension, automorphisms trivial on a normal subgroup and the quotient]
kind: theorem
field: group-theory
msc: ["20J06"]
level: undergrad
summary: 아벨군인 정규부분군 A 의 원소를 고정하고 몫군 E/A 에서 항등인 E 의 자기동형은 교차 준동형 E/A → A 와 하나씩 짝을 이룬다. A 의 원소로 만든 내부자기동형으로 나누면 1차 코호몰로지 군이 된다.
requires: [group, normal-subgroup, g-module, cohomology-groups-of-a-group, crossed-homomorphism, low-degree-cocycles, automorphism-group-of-a-group, subgroup, homomorphism-through-a-quotient, group-order-annihilates-cohomology]
sources:
  - ref: mathlib4-group-cohomology
    loc: "RepresentationTheory/Homological/GroupCohomology/LowDegree.lean:631 (IsMulCocycle₁), 683 (IsMulCoboundary₁)"
    checked: original
    note: "출처의 두 정의는 곱 표기로 쓴 1-코사이클의 조건과 1-코경계의 조건이다. 이 항목은 E/A 의 A 위의 켤레 작용에 이 두 조건을 쓰고, 자기동형과의 대응은 직접 계산해 증명한다."
proof: full
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$E$가 [[group|군]]이고 $e$가 그 항등원이며 $A$가 $E$의 [[normal-subgroup|정규부분군]]이고 아벨군이라 하자. $A$를 곱 표기로 쓰고, 몫군 $E/A$의 작용 $(xA)(a) = xax^{-1}$로 [[g-module|G-가군]]의 (8)의 (i)의 $E/A$-가군으로 본다. $Z^1(E/A, A)$, $B^1(E/A, A)$, $H^1(E/A, A)$는 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것이고, 교차 준동형은 [[crossed-homomorphism|교차 준동형]]의 것이다. 곱 표기에서 함수 $f : E/A \to A$가 교차 준동형인 것은 정확히 모든 $x, y \in E$에서
$$
f(xyA) = f(xA)\,x\,f(yA)\,x^{-1}
$$
일 때이다([[low-degree-cocycles|낮은 차수의 코사이클]]의 (5)).

$\operatorname{Aut}(E)$, $\operatorname{Inn}(E)$와 $c_g(x) = gxg^{-1}$은 [[automorphism-group-of-a-group|군의 자기동형군]]의 것이다. $\operatorname{Aut}(E)$의 원소 $\varphi$ 가운데 모든 $a \in A$에서 $\varphi(a) = a$이고 모든 $x \in E$에서 $\varphi(x)A = xA$인 것 전체의 집합을 $\Gamma$라 하자. 다음이 성립한다.

1. (교차 준동형으로 만든 자기동형) $f \in Z^1(E/A, A)$이면 모든 $x \in E$에서 $\varphi_f(x) = f(xA)\,x$인 함수 $\varphi_f : E \to E$는 $\Gamma$의 원소이다. $\Gamma$는 $\operatorname{Aut}(E)$의 [[subgroup|부분군]]이고, $f$를 $\varphi_f$로 보내는 함수는 $Z^1(E/A, A)$에서 $\Gamma$로의 군의 동형사상이다. 특히 $\Gamma$는 아벨군이다.
2. ($A$의 원소로 만든 내부자기동형) $\{c_a : a \in A\}$는 $\Gamma$의 부분군이고, (1)의 동형사상에서 $B^1(E/A, A)$에 대응한다. 따라서
   $$
   \Gamma / \{c_a : a \in A\} \cong H^1(E/A, A)
   $$
   이다.
3. (자기 자신을 중심화하는 경우) $E$의 원소 가운데 $A$의 모든 원소와 교환되는 것이 $A$의 원소뿐이면 $\Gamma \cap \operatorname{Inn}(E) = \{c_a : a \in A\}$이다. 그때 $f \in Z^1(E/A, A)$가 $[f] \ne [1]$을 만족하면 $\varphi_f$는 내부자기동형이 아니다. 여기서 $1$은 값이 모두 $e$인 함수이다.
:::

:::english
Let $E$ be a group with identity $e$ and let $A$ be a normal subgroup of $E$ that is abelian. Write $A$ multiplicatively and view it as an $E/A$-module by the action $(xA)(a) = xax^{-1}$ of (8)(i) of the entry on $G$-modules. $Z^1(E/A, A)$, $B^1(E/A, A)$, $H^1(E/A, A)$ are those of the entry on cohomology groups. In multiplicative notation a function $f : E/A \to A$ is a crossed homomorphism exactly when, for all $x, y \in E$,
$$
f(xyA) = f(xA)\,x\,f(yA)\,x^{-1}.
$$

$\operatorname{Aut}(E)$, $\operatorname{Inn}(E)$ and $c_g(x) = gxg^{-1}$ are those of the entry on the automorphism group of a group. Let $\Gamma$ be the set of all $\varphi \in \operatorname{Aut}(E)$ with $\varphi(a) = a$ for all $a \in A$ and $\varphi(x)A = xA$ for all $x \in E$. The following hold.

1. (Automorphisms from crossed homomorphisms) If $f \in Z^1(E/A, A)$, then the function $\varphi_f : E \to E$ with $\varphi_f(x) = f(xA)\,x$ for all $x \in E$ is an element of $\Gamma$. $\Gamma$ is a subgroup of $\operatorname{Aut}(E)$, and sending $f$ to $\varphi_f$ is an isomorphism of groups from $Z^1(E/A, A)$ to $\Gamma$. In particular $\Gamma$ is abelian.
2. (Inner automorphisms by elements of $A$) $\{c_a : a \in A\}$ is a subgroup of $\Gamma$ and corresponds to $B^1(E/A, A)$ under the isomorphism of (1). Hence
   $$
   \Gamma / \{c_a : a \in A\} \cong H^1(E/A, A).
   $$
3. (The self-centralizing case) If the only elements of $E$ commuting with every element of $A$ are the elements of $A$, then $\Gamma \cap \operatorname{Inn}(E) = \{c_a : a \in A\}$. In that case, if $f \in Z^1(E/A, A)$ satisfies $[f] \ne [1]$, then $\varphi_f$ is not an inner automorphism. Here $1$ is the function all of whose values are $e$.
:::

## 직관

$E$의 자기동형 가운데 $A$ 안에서도, $E/A$에서도 아무 일을 하지 않는 것을 생각합니다. 이런 것이 항등함수뿐일 것 같지만 그렇지 않습니다. $x$를 같은 잉여류 $xA$ 안에서 조금 옮기는 일이 남아 있습니다. $x$를 $f(x)x$로 옮긴다고 하면 $f(x)$는 $A$의 원소이고, 옮긴 것이 곱을 보존할 조건을 적으면 교차 준동형의 등식이 나옵니다. $f$가 $x$의 잉여류에만 달린 것은 $A$의 원소를 움직이지 않기 때문입니다.

$A$의 원소 $a$로 켤레하는 것도 이런 자기동형입니다. 이것은 주 교차 준동형에 대응합니다. 그래서 $H^1(E/A, A)$는 "양쪽에서 보이지 않는 자기동형" 가운데 $A$의 원소로 켤레해서 얻지 못하는 것을 잽니다.

## 증명

:::idea
$\varphi \in \Gamma$에 대하여 $\varphi(x)x^{-1}$이 $A$의 원소이고 잉여류 $xA$에만 달린다는 것을 확인한다. 이것이 $f$이다.
:::

:::hint
$\varphi(xy)(xy)^{-1} = \varphi(x)x^{-1} \cdot x\bigl(\varphi(y)y^{-1}\bigr)x^{-1}$을 쓴다.
:::

:::proof
$A$가 정규부분군이므로 $x \in E$, $a \in A$이면 $axA = x(x^{-1}ax)A = xA$이다.

**(1)** $f \in Z^1(E/A, A)$라 하자. $x, y \in E$이면
$$
\begin{aligned}
\varphi_f(xy) &= f(xA)\,x\,f(yA)\,x^{-1}\,xy \\
&= \varphi_f(x)\varphi_f(y)
\end{aligned}
$$
이다. $f(A) = e$이므로 $a \in A$이면 $\varphi_f(a) = a$이고, $\varphi_f(x)A = f(xA)xA = xA$이다. $f, f' \in Z^1(E/A, A)$이면 $f'(xA)xA = xA$이므로
$$
\begin{aligned}
\varphi_f(\varphi_{f'}(x)) &= f(xA)\,f'(xA)\,x \\
&= \varphi_{ff'}(x)
\end{aligned}
$$
이다. 여기서 $ff'$은 값마다의 곱이다. $f' = f^{-1}$로 두면 $\varphi_f$와 $\varphi_{f^{-1}}$은 서로 역함수이다. 따라서 $\varphi_f \in \Gamma$이다.

$i_E \in \Gamma$이고, $\varphi, \psi \in \Gamma$이면 $\varphi \circ \psi$는 $A$의 원소를 고정하고 $\varphi(\psi(x))A = \psi(x)A = xA$이다. $\varphi^{-1}$도 $A$의 원소를 고정하고, $y = \varphi^{-1}(x)$라 하면 $xA = \varphi(y)A = yA$이다. 그러므로 $\Gamma$는 부분군이다.

$f$를 $\varphi_f$로 보내는 함수는 방금 본 등식에 의해 준동형이다. $f(xA) = \varphi_f(x)x^{-1}$이므로 단사이다. $\varphi \in \Gamma$라 하자. $\varphi(x)A = xA$이고 $A$가 정규부분군이므로 $\varphi(x)x^{-1} \in A$이다. $a \in A$이면 $\varphi(xa)(xa)^{-1} = \varphi(x)aa^{-1}x^{-1} = \varphi(x)x^{-1}$이므로, $f(xA) = \varphi(x)x^{-1}$인 함수 $f : E/A \to A$가 있다. 또
$$
\begin{aligned}
f(xyA) &= \varphi(x)\varphi(y)y^{-1}x^{-1} \\
&= \varphi(x)x^{-1} \cdot x\,\varphi(y)y^{-1}\,x^{-1} \\
&= f(xA)\,x\,f(yA)\,x^{-1}
\end{aligned}
$$
이므로 $f$는 교차 준동형이고 $\varphi = \varphi_f$이다. 따라서 이 함수는 동형사상이다. $Z^1(E/A, A)$가 아벨군이므로 $\Gamma$도 아벨군이다.

**(2)** $a \in A$, $x \in E$이면
$$
\begin{aligned}
c_a(x) = axa^{-1} &= a\,(xa^{-1}x^{-1})\,x \\
&= (xA)(a^{-1}) \cdot a \cdot x
\end{aligned}
$$
이다. 낮은 차수의 코사이클의 (5)에 의해, $b = a^{-1}$이 주는 $1$-코경계 $f$는 $xA$를 $(xA)(b)\,b^{-1}$로 보내는 함수이므로 $c_a = \varphi_f$이다. $a$가 $A$ 전체를 지나면 $a^{-1}$도 그러므로 (1)의 동형사상은 $B^1(E/A, A)$를 $\{c_a : a \in A\}$로 보낸다. 따라서 [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (4)를 이 동형사상과 그 역함수에 쓰면 두 몫군 $H^1(E/A, A)$와 $\Gamma/\{c_a : a \in A\}$가 동형이다.

**(3)** $c_g \in \Gamma$이면 모든 $a \in A$에서 $gag^{-1} = a$이므로 $g$는 $A$의 모든 원소와 교환되고, 가정에 의해 $g \in A$이다. 거꾸로 (2)에 의해 $c_a \in \Gamma$이다. $\varphi_f$가 내부자기동형이면 $\varphi_f \in \{c_a : a \in A\}$이고, (2)에 의해 $f \in B^1(E/A, A)$, 곧 $[f] = [1]$이다.
:::

## 예시와 반례

:::example[이면체군 D₄ 의 자기동형]
$E = D_4$이고 $A = \langle r \rangle$이라 합시다. $E/A$는 원소가 둘이고 $s$가 대표하는 원소는 $A$의 원소를 역원으로 보냅니다. $\Gamma$의 원소는 $r$를 고정하고 $s$를 $r^ks$로 보내는 네 자기동형입니다($0 \le k \le 3$). $c_r(s) = rsr^{-1} = r^2s$이므로 $A$의 원소로 만든 내부자기동형은 $k = 0$과 $k = 2$의 둘입니다. 따라서 $H^1(E/A, A)$는 원소가 둘입니다. 반사 $r^is$는 $r$와 교환되지 않으므로 (3)의 가정이 성립하고, $r$를 고정하고 $s$를 $rs$로 보내는 자기동형은 내부자기동형이 아닙니다.
:::

:::example[아벨군의 경우]
$E = \mathbb{Z}_4$이고 $A = \{[0], [2]\}$라 합시다. $E$가 아벨군이므로 작용이 자명하고 교차 준동형은 준동형 $E/A \to A$이며 둘입니다. 하나는 항등함수, 다른 하나는 $[1]$을 $[1] + [2] = [3]$으로 보내는 자기동형, 곧 부호를 바꾸는 함수입니다. $\{c_a : a \in A\}$는 항등함수뿐입니다.
:::

:::counterexample[자기 자신을 중심화하지 않는 경우]
(3)에서 $A$의 모든 원소와 교환되는 것이 $A$의 원소뿐이라는 가정을 뺄 수 없습니다. $E = D_4$이고 $A = \{e, r^2\}$이라 합시다. $r^2$은 모든 원소와 교환됩니다. $c_r$는 $A$의 원소를 고정하고, $c_r(r) = r$, $c_r(s) = r^2s$이므로 모든 원소를 같은 잉여류 안에 둡니다. 곧 $c_r \in \Gamma$입니다. 그런데 $A$의 원소로 만든 내부자기동형은 항등함수뿐이므로 $c_r$는 그 가운데 없습니다.
:::

:::counterexample[몫군에서 항등이 아닌 자기동형]
$A$의 원소를 고정하는 것만으로는 $\Gamma$에 들지 않습니다. $E = \mathbb{Z}_2 \times \mathbb{Z}_3$이고 $A = \mathbb{Z}_2 \times \{[0]\}$이면 $(x, y)$를 $(x, -y)$로 보내는 자기동형은 $A$의 원소를 고정하지만 $([0], [1])$을 다른 잉여류로 옮깁니다. $E/A$에서 $A$로 가는 준동형은 하나뿐이므로 $\Gamma = \{i_E\}$입니다.
:::

## 확인 질문

:::check[$A = \{e\}$이거나 $A = E$이면 $\Gamma$는 무엇인가?]
둘 다 $\{i_E\}$입니다. $A = \{e\}$이면 $\varphi(x)$와 $x$가 원소 하나짜리 같은 잉여류에 있고, $A = E$이면 모든 원소를 고정합니다.
:::

:::check[$E$가 유한군이고 $\gcd(|A|, |E/A|) = 1$이면 $\Gamma$의 원소는 어떤 것들인가?]
[[group-order-annihilates-cohomology|유한군의 위수는 코호몰로지를 없앤다]]의 (3)의 (i)에 의해 $H^1(E/A, A)$의 원소가 하나이므로 (2)에 의해 $\Gamma = \{c_a : a \in A\}$입니다. 곧 모두 $A$의 원소로 만든 내부자기동형입니다.
:::
