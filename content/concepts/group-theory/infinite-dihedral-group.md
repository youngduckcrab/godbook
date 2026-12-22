---
title: 무한 이면체군
title_en: The Infinite Dihedral Group
aliases: [정수의 옮기기와 뒤집기의 군, 무한 이면체군의 표시, 제곱이 1인 두 원소로 생성된 무한군, infinite dihedral group, D infinity]
kind: proposition
field: group-theory
msc: ["20F05"]
level: undergrad
summary: 정수를 옮기거나 뒤집어 옮기는 함수 전체는 정수의 집합 위의 대칭군의 부분군이고, 이것을 무한 이면체군이라 한다. 원소와 위수를 모두 적고, 관계 b² = 1, bab⁻¹ = a⁻¹ 로 정한 표시와 관계 c² = 1, d² = 1 로 정한 표시를 증명한다. 제곱이 1 인 두 원소로 생성된 군이 이 군과 동형일 조건과, 이면체군 Dₙ 이 이 군의 몫군이라는 것도 보인다.
requires: [set, function, injective-surjective-bijective, inverse-function, function-composition, congruence-modulo-n, group, group-basic-properties, number-groups, power-in-a-group, laws-of-exponents, subgroup, subgroup-criteria, cyclic-subgroup, order-of-an-element, normal-subgroup, quotient-group, group-homomorphism, group-isomorphism, homomorphism-kernel-and-image, first-isomorphism-theorem, subgroup-generated-by-a-subset, centralizer-and-normalizer, symmetric-group, cycle-permutation, dihedral-group, recognizing-dihedral-group, normal-closure, group-presentation, changing-a-presentation, presentations-of-dihedral-and-quaternion-groups]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "4절 The van Kampen theorem, Example 4.2, p. 10; 7절의 Example 7.20, p. 26"
    checked: original
    note: "출처는 이 군에 이름을 붙이지 않고, 위수가 2 인 두 순환군의 자유곱이며 표시 ⟨a, b | a², b²⟩ 을 갖고 정수의 덧셈군과 위수가 2 인 군의 반직접곱과 같다고 적는다. Example 4.2 는 새 생성원 c = ab 를 더해 b 를 지우고 aca = c⁻¹ 을 얻는 계산이다. (4)의 두 표시 사이의 관계가 이것이다. Example 7.20 은 (ab)³ 이 생성하는 부분군이 정규부분군이고 그 몫이 위수가 6 인 이면체군이라고 적으며, (6)에서 n = 3 인 경우이다. 이 항목은 반직접곱과 자유곱을 쓰지 않고 정수 위의 치환으로 군을 만든다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$S_{\mathbb{Z}}$는 집합 $\mathbb{Z}$ 위의 [[symmetric-group|대칭군]]이고, 그 곱은 합성(오른쪽 것을 먼저 적용한다), 항등원은 항등함수 $e = i_{\mathbb{Z}}$이다. 거듭제곱, $\langle x \rangle$, 위수는 [[power-in-a-group|군의 거듭제곱]], [[cyclic-subgroup|순환 부분군]], [[order-of-an-element|원소의 위수]]의 것이고, $\langle X \rangle$는 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]], 표시와 류 $\overline{g}$와 "$\varphi$로 표시를 갖는다"는 [[group-presentation|생성원과 관계로 정한 군]]의 것이다. $D_n$과 $r$, $s$는 [[dihedral-group|이면체군]]의 것이다.

$\delta \in \{1, -1\}$과 정수 $m$에 대하여, 모든 $x \in \mathbb{Z}$에서 값이 $\delta x + m$인 함수를 $t_{\delta, m} : \mathbb{Z} \to \mathbb{Z}$로 쓰고
$$
\begin{aligned}
\operatorname{D}_\infty = \{&t_{\delta, m} : \\
&\delta \in \{1, -1\},\ m \in \mathbb{Z}\}
\end{aligned}
$$
으로 둔다. 또 $\tau = t_{1, 1}$, $\sigma = t_{-1, 0}$으로 쓴다. 곧 $\tau(x) = x + 1$이고 $\sigma(x) = -x$이다.

다음이 성립한다.

1. (군) $\delta, \delta' \in \{1, -1\}$과 정수 $m$, $m'$에 대하여 $t_{\delta, m} \circ t_{\delta', m'} = t_{\delta\delta',\, \delta m' + m}$이고, $t_{\delta, m} = t_{\delta', m'}$인 것은 정확히 $\delta = \delta'$이고 $m = m'$일 때이다. $\operatorname{D}_\infty$는 $S_{\mathbb{Z}}$의 [[subgroup|부분군]]이다. 이 군을 **무한 이면체군**(infinite dihedral group)이라 한다. $\operatorname{D}_\infty$는 한 덩어리의 기호이고, 이면체군 $D_n$은 여전히 $n \ge 3$인 자연수 $n$에서만 쓴다.
2. (원소와 곱) 모든 정수 $k$에서 $\tau^k = t_{1, k}$이고 $\tau^k\sigma = t_{-1, k}$이다. 따라서 $\operatorname{D}_\infty$의 모든 원소는 $\tau^k$과 $\tau^k\sigma$ 가운데 정확히 한 꼴이고, 그 정수 $k$는 하나뿐이다. $\{\tau, \sigma\}$는 $\operatorname{D}_\infty$를 생성한다. $\sigma^2 = e$, $\sigma\tau\sigma^{-1} = \tau^{-1}$이고 모든 정수 $k$, $l$에서 다음이 성립한다.
   $$
   \begin{aligned}
   \tau^k\tau^l &= \tau^{k+l}, \\
   \tau^k(\tau^l\sigma) &= \tau^{k+l}\sigma, \\
   (\tau^k\sigma)\tau^l &= \tau^{k-l}\sigma, \\
   (\tau^k\sigma)(\tau^l\sigma) &= \tau^{k-l}
   \end{aligned}
   $$
3. (위수) $k \ne 0$이면 $\tau^k$의 위수는 무한하다. 모든 정수 $k$에서 $\tau^k\sigma$의 위수는 $2$이다. 따라서 $\operatorname{D}_\infty$는 무한군이고, 위수가 $2$인 원소를 무한히 많이 갖는다. $\tau\sigma \ne \sigma\tau$이므로 아벨군이 아니다.
4. (표시)
   - (i) $\operatorname{D}_\infty$는 $a$에서 $\tau$, $b$에서 $\sigma$를 값으로 하는 함수로 표시 $\langle a, b \mid b^2 = 1,\ bab^{-1} = a^{-1} \rangle$을 갖는다.
   - (ii) $\operatorname{D}_\infty$는 $c$에서 $\tau\sigma$, $d$에서 $\sigma$를 값으로 하는 함수로 표시 $\langle c, d \mid c^2 = 1,\ d^2 = 1 \rangle$을 갖는다. 여기서 $(\tau\sigma)(x) = 1 - x$이다.
5. (판정) $G$가 군이고 $e_G$가 그 항등원이며, $x, y \in G$가 $G = \langle \{x, y\} \rangle$, $x^2 = y^2 = e_G$를 만족하고 $xy$의 위수가 무한하다고 하자. 그러면 $\tau\sigma$를 $x$로, $\sigma$를 $y$로 보내는 동형사상 $\operatorname{D}_\infty \to G$가 정확히 하나 있다. 이때 $\tau$는 $xy$로 간다.
6. (이면체군으로) $n$이 자연수라 하자. $\langle \tau^n \rangle$은 $\operatorname{D}_\infty$의 [[normal-subgroup|정규부분군]]이고, [[quotient-group|몫군]] $\operatorname{D}_\infty / \langle \tau^n \rangle$은
   $$
   \begin{aligned}
   P_n = \langle a, b \mid{} &a^n = 1,\ b^2 = 1, \\
   &bab^{-1} = a^{-1} \rangle
   \end{aligned}
   $$
   과 동형이며 원소가 정확히 $2n$개이다. $n \ge 3$이면 $\tau$를 $r$로, $\sigma$를 $s$로 보내는 준동형 $\operatorname{D}_\infty \to D_n$이 정확히 하나 있다. 이 준동형은 전사이고 핵은 $\langle \tau^n \rangle$이므로 $\operatorname{D}_\infty / \langle \tau^n \rangle \cong D_n$이다.
:::

:::english
$S_{\mathbb{Z}}$ is the symmetric group on the set $\mathbb{Z}$; its product is composition (the right-hand factor is applied first) and its identity is the identity function $e = i_{\mathbb{Z}}$. Powers, $\langle x \rangle$ and the order of an element are as in the corresponding entries, $\langle X \rangle$ is the subgroup generated by a subset, and presentations, the class $\overline{g}$ and "has a presentation via $\varphi$" are as in the entry on groups given by generators and relations. $D_n$, $r$ and $s$ are as in the entry on dihedral groups.

For $\delta \in \{1, -1\}$ and an integer $m$, let $t_{\delta, m} : \mathbb{Z} \to \mathbb{Z}$ be the function with value $\delta x + m$ at every $x \in \mathbb{Z}$, and put $\operatorname{D}_\infty = \{t_{\delta, m} : \delta \in \{1, -1\},\ m \in \mathbb{Z}\}$. Also write $\tau = t_{1, 1}$ and $\sigma = t_{-1, 0}$, that is, $\tau(x) = x + 1$ and $\sigma(x) = -x$.

The following hold.

(1) (Group) For $\delta, \delta' \in \{1, -1\}$ and integers $m$, $m'$ we have $t_{\delta, m} \circ t_{\delta', m'} = t_{\delta\delta',\, \delta m' + m}$, and $t_{\delta, m} = t_{\delta', m'}$ if and only if $\delta = \delta'$ and $m = m'$. $\operatorname{D}_\infty$ is a subgroup of $S_{\mathbb{Z}}$. This group is called the **infinite dihedral group**. $\operatorname{D}_\infty$ is a single symbol, and the dihedral group $D_n$ is still used only for natural numbers $n \ge 3$.

(2) (Elements and products) For every integer $k$ we have $\tau^k = t_{1, k}$ and $\tau^k\sigma = t_{-1, k}$. Hence every element of $\operatorname{D}_\infty$ has exactly one of the forms $\tau^k$ and $\tau^k\sigma$, and the integer $k$ is unique. $\{\tau, \sigma\}$ generates $\operatorname{D}_\infty$. We have $\sigma^2 = e$, $\sigma\tau\sigma^{-1} = \tau^{-1}$, and for all integers $k$, $l$: $\tau^k\tau^l = \tau^{k+l}$, $\tau^k(\tau^l\sigma) = \tau^{k+l}\sigma$, $(\tau^k\sigma)\tau^l = \tau^{k-l}\sigma$ and $(\tau^k\sigma)(\tau^l\sigma) = \tau^{k-l}$.

(3) (Orders) If $k \ne 0$, then $\tau^k$ has infinite order. For every integer $k$ the order of $\tau^k\sigma$ is $2$. Hence $\operatorname{D}_\infty$ is an infinite group and has infinitely many elements of order $2$. Since $\tau\sigma \ne \sigma\tau$, it is not abelian.

(4) (Presentations) (i) $\operatorname{D}_\infty$ has the presentation $\langle a, b \mid b^2 = 1,\ bab^{-1} = a^{-1} \rangle$ via the function with value $\tau$ at $a$ and $\sigma$ at $b$. (ii) $\operatorname{D}_\infty$ has the presentation $\langle c, d \mid c^2 = 1,\ d^2 = 1 \rangle$ via the function with value $\tau\sigma$ at $c$ and $\sigma$ at $d$. Here $(\tau\sigma)(x) = 1 - x$.

(5) (Criterion) Let $G$ be a group with identity $e_G$ and let $x, y \in G$ satisfy $G = \langle \{x, y\} \rangle$ and $x^2 = y^2 = e_G$, and suppose that $xy$ has infinite order. Then there is exactly one isomorphism $\operatorname{D}_\infty \to G$ sending $\tau\sigma$ to $x$ and $\sigma$ to $y$. It sends $\tau$ to $xy$.

(6) (To the dihedral groups) Let $n$ be a natural number. $\langle \tau^n \rangle$ is a normal subgroup of $\operatorname{D}_\infty$, and the quotient group $\operatorname{D}_\infty / \langle \tau^n \rangle$ is isomorphic to $P_n = \langle a, b \mid a^n = 1,\ b^2 = 1,\ bab^{-1} = a^{-1} \rangle$ and has exactly $2n$ elements. If $n \ge 3$, there is exactly one homomorphism $\operatorname{D}_\infty \to D_n$ sending $\tau$ to $r$ and $\sigma$ to $s$. It is surjective with kernel $\langle \tau^n \rangle$, so $\operatorname{D}_\infty / \langle \tau^n \rangle \cong D_n$.
:::

## 직관

이면체군 $D_n$은 원 위에 고르게 놓인 $n$개의 점을 돌리거나 뒤집는 군입니다. 점을 끝없이 늘어놓은 직선 위의 정수로 바꾸면 돌리기는 옆으로 옮기기 $\tau^k$이 되고, 뒤집기는 $\tau^k\sigma$, 곧 $x$를 $k - x$로 보내는 함수가 됩니다. $D_n$에서는 $n$번 돌리면 제자리로 오지만 직선에서는 아무리 옮겨도 제자리로 오지 않습니다. 표시에서 보면 관계 $a^n = 1$이 빠진 것입니다. 거꾸로 $n$칸 옮긴 것을 제자리로 친다고 약속하면 (6)처럼 다시 원소가 $2n$개인 군이 됩니다.

뒤집기 하나 $\tau^k\sigma$는 $\frac{k}{2}$를 가운데로 하는 뒤집기입니다. $k$가 짝수이면 가운데가 정수이고, 홀수이면 두 정수의 한가운데입니다. $\sigma$는 $0$을, $\tau\sigma$는 $\frac12$을 가운데로 뒤집습니다. 이 두 뒤집기를 번갈아 하면 한 칸 옮기기가 나옵니다. 마주 보는 거울 두 장 사이의 상이 끝없이 이어지는 것과 같은 모양이고, (4)의 (ii)는 두 거울 사이에 "두 번 뒤집으면 제자리"라는 것 말고 다른 관계가 없다는 말입니다.

(5)는 이 군을 알아보는 방법입니다. 제곱하면 항등원이 되는 두 원소 $x$, $y$가 어떤 군을 생성할 때, 볼 것은 $xy$의 위수 하나입니다. 그것이 무한하면 군의 모양이 정해집니다.

## 증명

:::idea
(1)–(3)은 함수의 값을 계산하면 됩니다. (4)의 (i)은 이면체군의 표시에서 한 것과 같은 셈으로 표시의 원소를 $\overline{a}^{\,k}$과 $\overline{a}^{\,k}\,\overline{b}$로 줄이고, 그 값 $\tau^k$과 $\tau^k\sigma$가 모두 다르다는 것을 씁니다. 이번에는 원소가 무한히 많으므로 개수를 세지 않고 값이 서로 다른지를 봅니다. (5)는 (4)의 (ii)로 준동형을 만들고 핵을 계산합니다.
:::

:::hint
(5)에서 $(xy)^k y = e_G$인 정수 $k$가 있다고 해 보세요. $y$는 $\langle xy \rangle$의 원소입니다. 위수가 무한한 원소가 생성하는 순환 부분군에서 위수가 유한한 원소는 무엇뿐인가요?
:::

:::proof
**(1)** 모든 $x$에서 $\delta(\delta' x + m') + m = \delta\delta' x + (\delta m' + m)$이므로 첫 식이 성립한다. $t_{\delta, m}(0) = m$이고 $t_{\delta, m}(1) - t_{\delta, m}(0) = \delta$이므로 함수 $t_{\delta, m}$은 $\delta$와 $m$을 정한다. $t_{1, 0} = e$이다. 첫 식에서 $\delta' = \delta$, $m' = -\delta m$으로 두면 $\delta\delta = 1$이므로 $t_{\delta, m} \circ t_{\delta, -\delta m} = t_{1, 0} = e$이고, $t_{\delta, -\delta m} \circ t_{\delta, m} = t_{1,\, \delta m - \delta m} = e$이다. 따라서 $t_{\delta, m}$은 전단사이고 $S_{\mathbb{Z}}$의 원소이며 그 역원은 $t_{\delta, -\delta m} \in \operatorname{D}_\infty$이다. [[subgroup-criteria|부분군 판정법]]의 (1)에 의해 $\operatorname{D}_\infty$는 부분군이다.

**(2)** (1)에 의해 $t_{1, k} \circ t_{1, l} = t_{1, k+l}$이므로 $k$를 $t_{1, k}$로 보내는 함수는 $(\mathbb{Z}, +)$에서 $\operatorname{D}_\infty$로의 준동형이고, $1$은 $\tau$로 간다. 따라서 $\tau^k = t_{1, k}$이다([[group-homomorphism|군 준동형]]의 (7)의 (iii)). $\tau^k\sigma = t_{1, k} \circ t_{-1, 0} = t_{-1, k}$이다. (1)에 의해 이 두 꼴은 겹치지 않고 $k$는 하나로 정해지며, $\operatorname{D}_\infty$의 모든 원소가 이 꼴이므로 $\{\tau, \sigma\}$는 $\operatorname{D}_\infty$를 생성한다. $\sigma^2 = t_{-1, 0} \circ t_{-1, 0} = e$이고
$$
\begin{aligned}
\sigma\tau\sigma^{-1} &= t_{-1, 0} \circ t_{1, 1} \circ t_{-1, 0} \\
&= t_{-1, -1} \circ t_{-1, 0} \\
&= t_{1, -1} = \tau^{-1}
\end{aligned}
$$
이다. 네 식은 [[laws-of-exponents|지수법칙]]의 (1)과 [[recognizing-dihedral-group|이면체군의 판정]]의 (1)에서 나온다.

**(3)** $k \ne 0$이고 $j$가 자연수이면 $(\tau^k)^j = \tau^{kj} = t_{1, kj}$이고 $kj \ne 0$이므로 $e$가 아니다. (2)의 넷째 식에 의해 $(\tau^k\sigma)^2 = e$이고 $\tau^k\sigma = t_{-1, k} \ne e$이므로 위수는 $2$이다. $k$가 다르면 $\tau^k\sigma$도 다르므로 위수가 $2$인 원소는 무한히 많고 $\operatorname{D}_\infty$는 무한군이다. $\sigma\tau = \tau^{-1}\sigma = t_{-1, -1}$이고 $\tau\sigma = t_{-1, 1}$이므로 둘은 다르다.

**(4)** (i) 이 표시로 정한 군을 $P$라 하자. (2)에 의해 진술의 함수는 두 관계를 지키므로 $f(\overline{a}) = \tau$, $f(\overline{b}) = \sigma$인 준동형 $f : P \to \operatorname{D}_\infty$가 있고, $\{\tau, \sigma\}$가 $\operatorname{D}_\infty$를 생성하므로 $f$는 전사이다. $P$에서 $\overline{b}\,\overline{a}\,\overline{b}^{\,-1} = \overline{a}^{\,-1}$이고 $\overline{b}^{\,2}$은 항등원이므로, [[presentations-of-dihedral-and-quaternion-groups|이면체군과 사원수군의 표시]]의 (1)에 의해 $P$의 모든 원소는 $\overline{a}^{\,k}$이거나 $\overline{a}^{\,k}\,\overline{b}$이다. $f$의 값은 각각 $\tau^k$, $\tau^k\sigma$이고, (2)에 의해 이 가운데 $e$인 것은 $\tau^0$뿐이다. 따라서 $f$의 핵은 항등원만으로 이루어지고 $f$는 동형사상이다.

(ii) 이면체군과 사원수군의 표시의 (5)에서 $n = 0$으로 두면, 왼쪽의 표시에서 관계 $(cd)^0 = 1$과 $P_0$의 관계 $a^0 = 1$은 $\varepsilon$이므로 빼도 같은 군이다([[changing-a-presentation|표시를 바꾸는 방법]]의 (1)의 (i)). 그래서 $\overline{c}$를 $\overline{ab}$로, $\overline{d}$를 $\overline{b}$로 보내는 동형사상 $\langle c, d \mid c^2 = 1,\ d^2 = 1 \rangle \to P$가 있다. 이것과 (i)의 $f$의 합성은 $\overline{c}$를 $\tau\sigma$로, $\overline{d}$를 $\sigma$로 보내는 동형사상이고, [[group-presentation|생성원과 관계로 정한 군]]의 (4)와 (3)에 의해 진술의 함수가 표시에서 정하는 준동형이다. $(\tau\sigma)(x) = -x + 1$이다.

**(5)** $c$에서 $x$, $d$에서 $y$를 값으로 하는 함수는 (4)의 (ii)의 표시의 관계를 지키므로, (4)의 (ii)의 동형사상의 역과 합성하면 $\tau\sigma$를 $x$로, $\sigma$를 $y$로 보내는 준동형 $h : \operatorname{D}_\infty \to G$를 얻는다. $\tau = (\tau\sigma)\sigma$이므로 $h(\tau) = xy$이다. $\{\tau\sigma, \sigma\}$가 생성하는 부분군은 $\tau$와 $\sigma$를 포함하므로 $\operatorname{D}_\infty$이고, 따라서 이런 준동형은 하나뿐이다([[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (7)). $h$의 상은 $x$와 $y$를 포함하므로 $G$이다.

$h$가 단사임을 보이자. $h(\tau^k) = (xy)^k = e_G$이면 $xy$의 위수가 무한하므로 $k = 0$이다. $h(\tau^k\sigma) = (xy)^k y = e_G$인 정수 $k$가 있다고 하자. 그러면 $y = (xy)^{-k}$이고 $y^2 = e_G$이므로 $(xy)^{-2k} = e_G$, 곧 $k = 0$이고 $y = e_G$이다. 이때 $xy = x$이고 $x^2 = e_G$이므로 $xy$의 위수가 무한하다는 가정과 어긋난다. (2)에 의해 $\operatorname{D}_\infty$의 원소는 이 두 꼴뿐이므로 $\operatorname{Ker} h = \{e\}$이고 $h$는 동형사상이다.

**(6)** $\tau\tau^n\tau^{-1} = \tau^n$이고 (2)에 의해 $\sigma\tau^n\sigma^{-1} = \tau^{-n}$이므로, $\langle \tau^n \rangle$은 $\tau$와 $\sigma$로 켤레를 취해도 같은 부분군이다. $\{\tau, \sigma\}$가 $\operatorname{D}_\infty$를 생성하고, $g$로 켤레를 취해 $\langle \tau^n \rangle$이 그대로인 $g$ 전체는 부분군이므로([[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 (3)) $\langle \tau^n \rangle$은 정규부분군이다. 따라서 [[normal-closure|정규닫힘]]의 (8)에 의해 $\operatorname{D}_\infty$에서 $\{\tau^n\}$의 정규닫힘은 $\langle \tau^n \rangle$이다.

(4)의 (i)의 표시로 정한 군 $P$에 관계 $a^n = 1$을 더한 것이 $P_n$이므로, 표시를 바꾸는 방법의 (2)에 의해 $P$를 $\{\overline{a}^{\,n}\}$의 정규닫힘으로 나눈 몫군은 $P_n$과 동형이다. (4)의 (i)의 동형사상 $f$는 $\overline{a}^{\,n}$을 $\tau^n$으로 보내므로 그 정규닫힘을 $\langle \tau^n \rangle$으로 보내고(정규닫힘의 (4)), 따라서 $\operatorname{D}_\infty / \langle \tau^n \rangle \cong P_n$이다. 원소의 개수는 이면체군과 사원수군의 표시의 (4)의 (iii)이다.

$n \ge 3$이라 하자. $D_n$에서 $s^2 = e$, $srs^{-1} = r^{-1}$이므로 (4)의 (i)에 의해 $\tau$를 $r$로, $\sigma$를 $s$로 보내는 준동형 $g : \operatorname{D}_\infty \to D_n$이 있고, $\tau$와 $\sigma$가 생성하므로 하나뿐이다. $D_n$의 모든 원소는 $r^k$이거나 $r^k s$이므로 $g$는 전사이다. 이면체군의 (5)와 (3)에 의해 $g(\tau^k) = r^k$이 항등원인 것은 정확히 $k \equiv 0 \pmod{n}$일 때이고 $g(\tau^k\sigma) = r^k s$는 항등원이 아니다. 따라서 $\operatorname{Ker} g = \{\tau^{nq} : q \in \mathbb{Z}\} = \langle \tau^n \rangle$이고, [[first-isomorphism-theorem|제1 동형 정리]]에 의해 마지막 문장이 성립한다.
:::

## 예시와 반례

:::example[두 뒤집기를 번갈아 하기]
$\gamma = \tau\sigma$라 하면 $\gamma(x) = 1 - x$이고 $\sigma(x) = -x$입니다. $\gamma\sigma = \tau$는 한 칸 오른쪽으로, $\sigma\gamma = \tau^{-1}$은 한 칸 왼쪽으로 옮깁니다. $\gamma$와 $\sigma$를 번갈아 늘어놓은 곱은 길이가 짝수이면 옮기기이고 홀수이면 뒤집기입니다. 예컨대 $\sigma\gamma\sigma = \tau^{-1}\sigma$는 $x$를 $-1 - x$로 보내고, $\gamma\sigma\gamma\sigma = \tau^2$은 두 칸 옮깁니다.
:::

:::example[위수가 2 인 다른 두 원소가 생성하는 부분군]
$x = \tau^2\sigma$, $y = \sigma$가 생성하는 $\operatorname{D}_\infty$의 부분군을 $H$라 합시다. $xy = \tau^2$의 위수는 무한하므로 (5)에 의해 $H \cong \operatorname{D}_\infty$입니다. 그러나 $H$는 $\operatorname{D}_\infty$ 전체가 아닙니다. $x$와 $y$는 짝수를 짝수로 보내므로 $H$의 모든 원소가 짝수를 짝수로 보내는데 $\tau$는 $0$을 $1$로 보내기 때문입니다. 무한군은 자기 자신과 동형이면서 전체가 아닌 부분군을 가질 수 있습니다.
:::

:::counterexample[위수가 무한하다는 조건을 뺀 판정]
$S_3$에서 $x = (1\ 3)$, $y = (1\ 2)$로 두면 $x^2 = y^2 = e$이고 $\{x, y\}$는 $S_3$을 생성하지만, $xy = (1\ 2\ 3)$의 위수는 $3$이고 $S_3$은 유한군이므로 $\operatorname{D}_\infty$와 동형이 아닙니다. (4)의 (ii)에 의해 $\operatorname{D}_\infty$에서 $S_3$으로 가는 전사 준동형은 있지만 단사가 아닙니다. $\tau^3$이 항등원으로 갑니다.
:::

:::counterexample[위수가 2 인 두 원소의 곱]
아벨군에서는 위수가 유한한 두 원소의 곱의 위수도 유한합니다. $\operatorname{D}_\infty$에서는 그렇지 않습니다. $\tau\sigma$와 $\sigma$의 위수는 모두 $2$이지만 곱 $(\tau\sigma)\sigma = \tau$의 위수는 무한합니다. 따라서 위수가 유한한 원소 전체의 집합은 이 군의 부분군이 아닙니다.
:::

## 확인 질문

:::check[$\operatorname{D}_\infty$에서 모든 원소와 교환되는 원소는 무엇인가?]
항등원뿐입니다. $\tau^k$이 $\sigma$와 교환되면 $\sigma\tau^k = \tau^{-k}\sigma$가 $\tau^k\sigma$와 같아야 하므로 $k = 0$입니다. $\tau^k\sigma$가 $\tau$와 교환되면 $(\tau^k\sigma)\tau = \tau^{k-1}\sigma$가 $\tau(\tau^k\sigma) = \tau^{k+1}\sigma$와 같아야 하는데 그런 정수 $k$는 없습니다.
:::

:::check[(6)에서 $n = 1$과 $n = 2$일 때 몫군은 어떤 군인가?]
원소가 $2$개와 $4$개인 군이고, [[presentations-of-dihedral-and-quaternion-groups|이면체군과 사원수군의 표시]]의 (4)에 의해 각각 $\mathbb{Z}_2$, $\mathbb{Z}_2 \times \mathbb{Z}_2$와 동형입니다. $n \ge 3$일 때의 몫군 $D_n$과 달리 이 두 군은 아벨군입니다.
:::
