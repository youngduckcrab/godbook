---
title: 반사성의 유지
title_en: Permanence of Reflexivity
aliases: [닫힌 부분공간과 몫의 반사성, 쌍대공간의 반사성, 반사적인 공간의 부분공간, reflexivity of subspaces, reflexivity of the dual space, reflexivity of quotients]
kind: theorem
field: functional-analysis
msc: ["46B10", "46B26"]
level: grad
summary: 반사적인 노름공간의 쌍대공간은 반사적이다. 정렬 가분이면 반사적인 공간의 닫힌 부분공간도 반사적이고, 쌍대공간까지 정렬 가분이면 몫도 반사적이다. 두 번 쌍대공간이 정렬 가분인 바나흐 공간에서는 쌍대공간이 반사적이면 처음 공간도 반사적이다.
requires: [bidual-and-reflexive-space, annihilator-in-the-dual-space, quotient-of-a-normed-space, norm-preserving-extension-theorem, closed-sets-selection-theorem, well-orderably-separable-space, normed-space, banach-space, bounded-linear-operator]
proof: full
sources:
  - ref: zhou-characterizations-of-reflexive-spaces
    loc: "4절의 머리글 (p.19), 4.6절 Proposition 4.23 과 증명 (p.32)"
    checked: original
    note: "반사적인 바나흐 공간의 부분공간이 모두 반사적이라는 것을 분명한 일로 적고, 바나흐 공간이 반사적인 것과 쌍대공간이 반사적인 것이 같다는 것을 두 번 쌍대공간의 닫힌 부분공간을 거쳐 증명한다. 이 항목은 어느 방향에 어떤 가정을 쓰는지를 나누어 적는다."
  - ref: ramesh-weak-topologies
    loc: "5절, Corollary 5.3, Theorem 5.4 와 증명 (p.18)"
    checked: original
    note: "반사적인 공간의 닫힌 부분공간이 반사적이라는 것을 단위 공의 약콤팩트성으로 보이고((1)), 바나흐 공간과 쌍대공간의 반사성이 같다는 것을 그것에서 얻는다((3)). 출처는 정렬 가분을 가정하지 않는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbb{K}$와 노름공간은 [[normed-space|노름공간]], 쌍대공간 $X'$은 [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]], 두 번 쌍대공간 $X''$과 표준 사상 $J_X$, 반사적이라는 말은 [[bidual-and-reflexive-space|두 번 쌍대공간과 반사적인 노름공간]], 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]], 몫 $X/M$은 [[quotient-of-a-normed-space|노름공간의 몫]]의 것이다.

$X$가 $\mathbb{K}$ 위의 노름공간이고 $M$이 $X$의 닫힌 부분공간이라 하자. 다음이 성립한다.

1. (닫힌 부분공간) $X$가 반사적이고 정렬 가분이면 $M$은 반사적이다.
2. (쌍대공간) $J_{X'} : X' \to X'''$은 언제나 노름을 보존한다. $X$가 반사적이면 $X'$은 반사적이다. 정렬 가분을 가정하지 않는다.
3. (쌍대공간에서 거꾸로) $X$가 정렬 가분인 바나흐 공간이고 $X''$이 정렬 가분이라 하자. $X'$이 반사적이면 $X$는 반사적이다.
4. (몫) $X$가 반사적이고 $X$와 $X'$이 정렬 가분이면 $X/M$은 반사적이다.
5. (가분인 경우) $X$가 가분이면 (1)이, $X$와 $X''$이 가분이면 (3)이, $X$와 $X'$이 가분이면 (4)가 다른 가정 없이 성립한다.
:::

:::english
$\mathbb{K}$, normed spaces, the dual space $X'$, the bidual $X''$ with the canonical map $J_X$, reflexivity, well-orderable separability and quotients $X/M$ are as in their entries.

Let $X$ be a normed space over $\mathbb{K}$ and $M$ a closed subspace of $X$. The following hold.

1. (Closed subspaces) If $X$ is reflexive and well-orderably separable, then $M$ is reflexive.
2. (The dual space) $J_{X'} : X' \to X'''$ always preserves the norm. If $X$ is reflexive, then $X'$ is reflexive. Well-orderable separability is not assumed.
3. (Back from the dual space) Let $X$ be a well-orderably separable Banach space and let $X''$ be well-orderably separable. If $X'$ is reflexive, then $X$ is reflexive.
4. (Quotients) If $X$ is reflexive and both $X$ and $X'$ are well-orderably separable, then $X/M$ is reflexive.
5. (The separable case) (1) holds without further assumptions if $X$ is separable, (3) if $X$ and $X''$ are separable, and (4) if $X$ and $X'$ are separable.
:::

## 직관

반사적이라는 성질은 $X''$의 원소가 모두 벡터에서 온다는 말입니다. 새 공간에서 이것을 확인하려면 그 공간의 범함수 위의 범함수 $\xi$를 받아서 $X''$의 원소로 바꾸고, 거기서 벡터를 얻은 다음, 그 벡터가 새 공간의 것임을 확인하면 됩니다. 네 가지 증명이 모두 이 길을 갑니다.

부분공간 $M$에서는 $X$의 범함수를 $M$으로 제한할 수 있으므로 $\xi$를 $X''$의 원소로 바꾸기가 쉽습니다. 얻은 벡터가 $M$에 있다는 것과, $M$의 범함수를 모두 이렇게 얻는다는 데에 한–바나흐 정리가 두 번 쓰입니다.

몫에서는 $X/M$의 범함수가 $X$의 범함수 가운데 $M$에서 $0$인 것뿐이므로 $\xi$가 $X'$의 일부에서만 정해집니다. 그래서 $X'$ 위의 범함수로 연장해야 하고, 이때 $X'$이 정렬 가분이라는 가정을 씁니다.

(2)에는 가정이 없습니다. $X'$의 벡터는 범함수이고, 범함수의 노름은 벡터에서의 값으로 재는 것이 정의이기 때문입니다. 노름을 재는 범함수를 따로 찾을 필요가 없습니다.

## 증명

:::idea
새 공간의 두 번 쌍대공간의 원소를 $X''$이나 $X'''$의 원소로 옮기고, $J_X$가 전사라는 것으로 벡터를 얻어 되돌아온다.
:::

:::hint
$\xi \in M''$이면 $\varphi \in X'$을 $\xi(\varphi|_M)$으로 보내는 사상은 $X''$의 원소이다. 이것을 주는 $x \in X$에서, $M$에서 $0$인 범함수의 값은 얼마인가?
:::

:::proof
**(1).** $X$는 두 번 쌍대공간과 반사적인 노름공간의 (3)에 의해 바나흐 공간이고 정렬 가분이므로, [[closed-sets-selection-theorem|닫힌집합에서 고르는 함수]]의 (4)에 의해 $M$은 정렬 가분이다. 따라서 $J_M$이 전사인 것만 보이면 된다(두 번 쌍대공간과 반사적인 노름공간의 (1)).

$\xi \in M''$이라 하자. $\omega(\varphi) = \xi(\varphi|_M)$으로 정한 $\omega : X' \to \mathbb{K}$는 선형이고 $|\omega(\varphi)| \le \lVert \xi \rVert_{\mathrm{op}} \lVert \varphi \rVert_{\mathrm{op}}$이므로 $\omega \in X''$이다. $\omega = J_X x$인 $x \in X$가 있다. $\varphi$가 $M$에서 $0$이면 $\varphi(x) = \xi(\varphi|_M) = 0$이므로 노름을 지키는 연장과 쌍대공간의 (4)의 (ii)에 의해 $x \in \overline{M} = M$이다. $\psi \in M'$이면 같은 정리의 (2)에 의해 $\varphi|_M = \psi$인 $\varphi \in X'$이 있고
$$
\xi(\psi) = \omega(\varphi) = \varphi(x) = \psi(x)
$$
이다. 따라서 $\xi = J_M x$이다.

**(2).** $\varphi \in X'$이라 하자. $\lVert x \rVert_X \le 1$이면 $\lVert J_X x \rVert_{\mathrm{op}} \le 1$이고 $(J_{X'} \varphi)(J_X x) = (J_X x)(\varphi) = \varphi(x)$이므로 $\lVert J_{X'} \varphi \rVert_{\mathrm{op}} \ge |\varphi(x)|$이다. $x$에 대하여 상한을 잡으면 $\lVert J_{X'} \varphi \rVert_{\mathrm{op}} \ge \lVert \varphi \rVert_{\mathrm{op}}$이고, 반대 부등식은 두 번 쌍대공간과 반사적인 노름공간의 (1)이다.

$X$가 반사적이고 $\Omega \in X'''$이라 하자. $\varphi = \Omega \circ J_X$는 $X'$의 원소이다. 모든 $\omega \in X''$은 어떤 $x \in X$에서 $\omega = J_X x$이므로
$$
\begin{aligned}
\Omega(\omega) &= \Omega(J_X x) = \varphi(x) \\
&= \omega(\varphi) = (J_{X'} \varphi)(\omega)
\end{aligned}
$$
이다. 따라서 $\Omega = J_{X'} \varphi$이고 $J_{X'}$은 전사이다.

**(3).** $X$가 정렬 가분이므로 $J_X$는 노름을 보존하고, $W = J_X(X)$는 바나흐 공간 $X$와 노름까지 같으므로 바나흐 공간이다. [[banach-space|바나흐 공간]]의 (3)의 (ii)에 의해 $W$는 $X''$의 닫힌집합이다. $\Omega \in X'''$이 $W$에서 $0$이라 하자. $X'$이 반사적이므로 $\Omega = J_{X'} \varphi$인 $\varphi \in X'$이 있고, 모든 $x \in X$에서
$$
\begin{aligned}
\varphi(x) &= (J_X x)(\varphi) \\
&= \Omega(J_X x) = 0
\end{aligned}
$$
이다. 따라서 $\varphi = o$이고 $\Omega = o$이다. $X''$이 정렬 가분이므로 노름을 지키는 연장과 쌍대공간의 (4)의 (iii)에 의해 $W$는 $X''$에서 조밀하다. $W$가 닫힌집합이므로 $W = X''$이다.

**(4).** 노름공간의 몫의 (3)에 의해 $X/M$은 정렬 가분이므로 $J_{X/M}$이 전사인 것만 보이면 된다. $\eta \in (X/M)''$이라 하자. [[annihilator-in-the-dual-space|쌍대공간의 소멸 부분공간]]의 (2)에 의해 $g$를 $g \circ \pi_M$으로 보내는 사상은 $(X/M)'$에서 $\operatorname{Ann}_{X'}(M)$으로의 노름을 보존하는 전단사이다. 따라서 $\kappa(g \circ \pi_M) = \eta(g)$로 $\operatorname{Ann}_{X'}(M)$ 위의 유계 범함수 $\kappa$가 정해진다. $X'$이 정렬 가분이므로 노름을 지키는 연장과 쌍대공간의 (2)에 의해 $\kappa$를 연장한 $\omega \in X''$이 있고, $\omega = J_X x$인 $x \in X$가 있다. 모든 $g \in (X/M)'$에서
$$
\eta(g) = \omega(g \circ \pi_M) = g(\pi_M x)
$$
이므로 $\eta = J_{X/M}(\pi_M x)$이다.

**(5).** 가분이면 정렬 가분이다(정렬 가분 공간의 (1)의 (i)).
:::

## 예시와 반례

:::example[유한차원 부분공간과 유한차원만큼 작은 부분공간]
가분인 반사적인 공간 $X$에서 $\varphi_1, \dots, \varphi_n \in X'$이 모두 $0$이 되는 벡터 전체 $M$은 닫힌 부분공간이므로 (1)에 의해 반사적입니다. $X$가 무한차원이면 $M$도 무한차원입니다. 차원이 유한하지 않은 공간의 반사성이 식 몇 개로 잘라도 그대로 남습니다.
:::

:::example[부분공간 하나로 반사성을 부정하기]
(1)은 거꾸로 읽을 때 자주 쓰입니다. 정렬 가분인 공간에 반사적이지 않은 닫힌 부분공간이 하나라도 있으면 전체도 반사적이지 않습니다. 예를 들어 $X = \mathrm{c}_0(\mathbb{N}) \times \ell^2(\mathbb{N})$은 가분이고, $\mathrm{c}_0(\mathbb{N}) \times \{0\}$은 닫힌 부분공간입니다. 이것은 $\mathrm{c}_0(\mathbb{N})$과 노름까지 같습니다. $\mathrm{c}_0(\mathbb{N})$이 반사적이지 않으므로([[bidual-and-reflexive-space|두 번 쌍대공간과 반사적인 노름공간]]의 반례) $X$도 반사적이지 않습니다.
:::

:::counterexample[닫히지 않은 부분공간]
$\ell^2(\mathbb{N})$은 힐베르트 공간이므로 반사적입니다. 부분공간 $\mathrm{c}_{00}(\mathbb{N})$은 완비가 아니므로 반사적이지 않습니다. (1)에서 $M$이 닫힌집합이라는 가정은 뺄 수 없습니다.
:::

## 확인 질문

:::check[$X$가 반사적이고 $X$와 $X'$이 가분이며 $T : X \to Y$가 연속인 전사 선형사상이라 하자. $Y$가 바나흐 공간이고 몫으로 지나간 $\widetilde{T} : X/\operatorname{Ker} T \to Y$의 역함수도 유계이면 $Y$는 반사적인가?]
그렇습니다. (4)에 의해 $X/\operatorname{Ker} T$가 반사적이고 가분이므로 두 번 쌍대공간과 반사적인 노름공간의 (4)의 (ii)를 $\widetilde{T}$에 쓰면 됩니다.
:::

:::check[$X$가 완비가 아닌 가분 노름공간이고 $X'$이 반사적일 수 있는가?]
그럴 수 있습니다. $\ell^2$ 노름을 준 $X = \mathrm{c}_{00}(\mathbb{N})$의 쌍대공간은 조밀한 부분공간에서의 연장으로 $\ell^2(\mathbb{N})$의 쌍대공간과 노름까지 같고, 이것은 힐베르트 공간이므로 반사적입니다. 그러나 $X$는 바나흐 공간이 아니므로 반사적이지 않습니다. (3)에서 바나흐 공간이라는 가정이 필요합니다.
:::
