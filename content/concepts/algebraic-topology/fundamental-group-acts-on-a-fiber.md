---
title: 기본군이 섬유의 점을 옮긴다
title_en: The Fundamental Group Moves the Points of a Fibre
aliases: [섬유 위의 기본군의 작용, 모노드로미, 섬유와 오른쪽 잉여류, 기본군의 섬유 작용, monodromy action, action of the fundamental group on a fibre]
kind: theorem
field: algebraic-topology
msc: ["57M10", "55Q05"]
level: undergrad
summary: 피복 사상의 섬유의 점에서 시작해 닫힌 연속 경로를 들어올리고 그 끝점을 보면, 기본군의 원소마다 섬유의 점을 옮기는 규칙이 나온다. 한 점을 제자리에 두는 원소는 그 점에서의 유도 준동형의 상이고, 섬유의 점은 그 부분군의 오른쪽 잉여류와 짝지어지며, 점을 옮기면 부분군은 켤레로 바뀐다.
requires: [injective-surjective-bijective, topology-examples, product-topology, continuous-path, path-connected-space, path-component, group, group-homomorphism, homomorphism-kernel-and-image, subgroup, left-coset, normal-subgroup, group-action, stabilizer-and-fixed-points, orbit-of-an-action, unit-circle-parametrization, circle-from-interval, path-homotopy, fundamental-group, induced-homomorphism, covering-map, path-lifting, lifting-correspondence, exponential-covering-of-circle, fundamental-group-of-circle]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "Corollary 2.7, pp. 6–7; Definition 2.8, p. 7; Lemma 2.11, p. 7; Theorem 3.1 의 증명, p. 8"
    checked: original
    note: "출처 Corollary 2.7 (1)은 y · [u] 를 y 에서 시작하는 u 의 들어올림의 끝점으로 정한 사상 p⁻¹(x₀) × π₁(X, x₀) → p⁻¹(x₀) 을 적고, 그 뒤 Definition 2.8 은 섬유를 오른쪽 π₁(X, x)-집합이라 부른다. (1)이 그 등식이다. Lemma 2.11 (1)은 X 가 경로연결일 때 Y 가 경로연결인 것이 π₁(X, x₀) 이 섬유에 추이적으로 작용하는 것과 같다고 하고, (2)는 X 와 Y 가 경로연결일 때 π₁(Y, y₀)\\π₁(X, x₀) 과 p⁻¹(x₀) 사이의 전단사를 π₁(Y, y₀)u ↦ y₀ · u 로 준다. (3)의 (iii)과 (5)의 (iii)이 그것이고, 출처도 부분군을 왼쪽에 둔 잉여류, 곧 이 사이트의 오른쪽 잉여류를 쓴다. Lemma 2.11 은 첫 줄에서 p : X → Y 라고 적지만 섬유 p⁻¹(x₀) 을 Y 의 부분집합으로 쓰므로 p : Y → X 로 읽었다. 출처는 π₁(Y, y₀) 을 p∗ 의 상과 구별하지 않고 쓴다. (2)의 부분군과 확인 질문 '(1)의 작용에서 $y$의 안정자와 궤도는 무엇인가?'의 안정자는 출처가 Lemma 2.11 의 증명에서 isotropy subgroup 이라 부르는 것이다. 예시 '정수만큼 옮기기'의 피복 공간과 섬유 ℤ 는 원의 기본군을 구하는 Theorem 3.1 의 증명이 쓰는 것과 같다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "7절 Theorem 7.8 의 증명, p. 19"
    checked: original
    note: "출처는 p₁ = p₂ f 인 사상 f 가 두 섬유 함자 사이의 자연 변환을 준다고 적는다. (6)의 등식 h(y · a) = h(y) · a 가 그 자연성을 한 점에서의 기본군으로 좁힌 것이다."
  - ref: mathlib4-free-groups
    loc: "Homotopy/Lifting.lean:396–404 (monodromy), Homotopy/Lifting.lean:453–460 (monodromy_refl, monodromy_trans_apply), Homotopy/Lifting.lean:462–472 (fundamentalGroupMulAction, monodromyPerm)"
    checked: original
    note: "출처는 경로류를 따라 섬유의 점을 옮기는 함수를 monodromy 라 부르고, 이은 경로류로 옮긴 것이 차례로 옮긴 것과 같다는 것을 증명한 뒤 기본군의 섬유 위의 작용으로 묶는다. (1)에 해당한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
피복 사상과 들어올림은 [[covering-map|피복 사상]]의 것이고, "$y$에서 시작하는 들어올림"은 [[path-lifting|경로 들어올림]]의 (1)의 것이며, 들어올림 대응 $\phi_y$는 [[lifting-correspondence|들어올림 대응]]의 것이다. 기본군은 [[fundamental-group]], 유도 준동형 $p_*$는 [[induced-homomorphism|연속사상이 유도하는 준동형]], 경로 성분은 [[path-component|경로 성분]], 경로연결 공간은 [[path-connected-space|경로연결 공간]]의 것이다. 부분군은 [[subgroup|부분군]], 오른쪽 잉여류 $Ha$는 [[left-coset|잉여류]]의 (7), 작용은 [[group-action|군의 작용]]의 것이다.

아래에서 $p : Y \to X$는 피복 사상이고 $x_0 \in X$이며, 군 $\pi_1(X, x_0)$의 항등원을 $e$로 쓴다. $p$는 전사이므로 섬유 $p^{-1}(\{x_0\})$은 공집합이 아니다.

**섬유의 점을 옮기기.** 섬유의 점 $y$와 $a \in \pi_1(X, x_0)$에 대하여
$$
y \cdot a = \phi_y(a)
$$
로 쓴다. 곧 $a = [\gamma]$이면 $y \cdot a$는 $y$에서 시작하는 $\gamma$의 들어올림의 끝점이고, 들어올림 대응의 (1)에 의해 섬유의 점이다.

**부분군 $P_y$.** 섬유의 점 $y$에 대하여 $y$에서의 $p_*$의 상을
$$
P_y = p_*(\pi_1(Y, y))
$$
로 쓴다. [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (4)에 의해 $P_y$는 $\pi_1(X, x_0)$의 부분군이다. 기호 $y \cdot a$와 $P_y$는 이 항목과 이것을 인용하는 곳에서 이 뜻으로 쓴다.

다음이 성립한다. 아래에서 $y$, $y'$은 섬유 $p^{-1}(\{x_0\})$의 점이고 $a, b \in \pi_1(X, x_0)$이다.

1. (차례로 옮기기) $y \cdot e = y$이고
   $$
   y \cdot (ab) = (y \cdot a) \cdot b
   $$
   이다. 따라서 $(y \cdot a) \cdot a^{-1} = y$이다. 또 $(a, y)$를 $y \cdot a^{-1}$로 보내는 함수는 군 $\pi_1(X, x_0)$의 섬유 $p^{-1}(\{x_0\})$ 위의 작용이다.
2. (제자리에 두는 원소) $y \cdot a = y$인 것은 정확히 $a \in P_y$일 때이다.
3. (어디까지 옮겨지는가)
   - (i) $y \cdot c = y'$인 $c \in \pi_1(X, x_0)$이 있는 것은 정확히 $y$와 $y'$이 $Y$의 같은 경로 성분에 속할 때이다.
   - (ii) $Y$가 경로연결이면 섬유의 모든 점 $y$, $y'$에 대하여 $y \cdot c = y'$인 $c \in \pi_1(X, x_0)$이 있다.
   - (iii) $X$가 경로연결이고 섬유의 모든 점 $y$, $y'$에 대하여 $y \cdot c = y'$인 $c \in \pi_1(X, x_0)$이 있으면 $Y$는 경로연결이다.
4. (점을 옮기면 켤레) $y' = y \cdot a$이면
   $$
   \begin{aligned}
   P_{y'} &= a^{-1} P_y\, a \\
   &= \{a^{-1} c\, a : c \in P_y\}
   \end{aligned}
   $$
   이다.
5. (오른쪽 잉여류)
   - (i) $y \cdot a = y \cdot b$인 것은 정확히 $P_y a = P_y b$일 때이고, 또 정확히 $ab^{-1} \in P_y$일 때이다.
   - (ii) 모든 $a$에서 오른쪽 잉여류 $P_y a$를 $y \cdot a$로 보내는, $P_y$의 오른쪽 잉여류 전체의 집합에서 섬유로 가는 함수가 정확히 하나 있다. 이 함수는 단사이고 그 상은 $y$와 같은 경로 성분에 속하는 섬유의 점 전체이다.
   - (iii) $Y$가 경로연결이면 (ii)의 함수는 $P_y$의 오른쪽 잉여류 전체의 집합에서 섬유 $p^{-1}(\{x_0\})$으로의 전단사이다.
6. (피복 공간 사이의 함수) $p' : Y' \to X$도 피복 사상이고 $h : Y \to Y'$이 연속이며 $p' \circ h = p$라 하자. 그러면 $h(y)$는 $p'$의 $x_0$ 위의 섬유의 점이고
   $$
   h(y \cdot a) = h(y) \cdot a
   $$
   이다. 왼쪽의 $\cdot$은 $p$에 대한 것이고 오른쪽의 $\cdot$은 $p'$에 대한 것이다.
:::

:::english
Covering maps and lifts are as in the entry on covering maps, "the lift starting at $y$" is as in (1) of the entry on path lifting, and the lifting correspondence $\phi_y$ is as in the entry of that name. Fundamental groups, the induced homomorphism $p_*$, path components, path-connected spaces, subgroups, right cosets $Ha$ and group actions are as in the corresponding entries.

Below, $p : Y \to X$ is a covering map, $x_0 \in X$, and $e$ is the identity element of $\pi_1(X, x_0)$. Since $p$ is surjective, the fibre $p^{-1}(\{x_0\})$ is not empty.

**Moving the points of a fibre.** For a point $y$ of the fibre and $a \in \pi_1(X, x_0)$ write $y \cdot a = \phi_y(a)$. That is, if $a = [\gamma]$ then $y \cdot a$ is the endpoint of the lift of $\gamma$ starting at $y$; it is a point of the fibre.

**The subgroup $P_y$.** For a point $y$ of the fibre write $P_y = p_*(\pi_1(Y, y))$ for the image of $p_*$ at $y$. It is a subgroup of $\pi_1(X, x_0)$.

The following hold. Here $y$, $y'$ are points of the fibre $p^{-1}(\{x_0\})$ and $a, b \in \pi_1(X, x_0)$.

1. (Moving in succession) $y \cdot e = y$ and $y \cdot (ab) = (y \cdot a) \cdot b$. Hence $(y \cdot a) \cdot a^{-1} = y$. The function sending $(a, y)$ to $y \cdot a^{-1}$ is an action of the group $\pi_1(X, x_0)$ on the fibre.
2. (Elements that fix a point) $y \cdot a = y$ exactly when $a \in P_y$.
3. (How far points are moved) (i) There is $c \in \pi_1(X, x_0)$ with $y \cdot c = y'$ exactly when $y$ and $y'$ lie in the same path component of $Y$. (ii) If $Y$ is path-connected, then for all points $y$, $y'$ of the fibre there is $c \in \pi_1(X, x_0)$ with $y \cdot c = y'$. (iii) If $X$ is path-connected and for all points $y$, $y'$ of the fibre there is $c \in \pi_1(X, x_0)$ with $y \cdot c = y'$, then $Y$ is path-connected.
4. (Moving a point conjugates) If $y' = y \cdot a$, then $P_{y'} = a^{-1} P_y\, a = \{a^{-1} c\, a : c \in P_y\}$.
5. (Right cosets) (i) $y \cdot a = y \cdot b$ exactly when $P_y a = P_y b$, and exactly when $ab^{-1} \in P_y$. (ii) There is exactly one function from the set of all right cosets of $P_y$ to the fibre that sends the right coset $P_y a$ to $y \cdot a$ for every $a$. It is injective, and its image is the set of points of the fibre lying in the same path component as $y$. (iii) If $Y$ is path-connected, the function in (ii) is a bijection from the set of all right cosets of $P_y$ onto the fibre $p^{-1}(\{x_0\})$.
6. (Maps between covering spaces) Let $p' : Y' \to X$ be a covering map as well and let $h : Y \to Y'$ be continuous with $p' \circ h = p$. Then $h(y)$ is a point of the fibre of $p'$ over $x_0$ and $h(y \cdot a) = h(y) \cdot a$, where the dot on the left refers to $p$ and the dot on the right to $p'$.
:::

## 직관

$x_0$ 위에 놓인 점 하나에 서서 아래층의 닫힌 연속 경로를 위에서 따라 걷습니다. 다 걷고 나면 다시 $x_0$ 위의 점에 와 있지만, 떠난 점과 다른 점일 수 있습니다. 이렇게 닫힌 연속 경로마다 섬유의 점들이 자리를 바꿉니다. 두 경로를 차례로 걸으면 자리도 차례로 바뀝니다. 먼저 걷는 것을 왼쪽에 쓰므로 $y \cdot (ab) = (y \cdot a) \cdot b$이고, 군의 원소를 점의 오른쪽에 적는 것이 자연스럽습니다.

걷고도 제자리에 돌아오는 경로류가 $P_y$입니다. $a$와 $b$가 $y$를 같은 곳으로 보낸다는 것은, $a$로 갔다가 $b$를 거꾸로 돌아오면 제자리라는 것, 곧 $ab^{-1} \in P_y$라는 것입니다. 이것은 두 *오른쪽* 잉여류 $P_y a$, $P_y b$가 같다는 조건입니다. 먼저 $P_y$의 원소로 한 바퀴 돌아 $y$로 온 다음 $a$를 걸으면 결과가 $a$만 걸은 것과 같다는 뜻으로 읽으면 됩니다. $a$를 걸은 다음에 $P_y$의 원소를 걷는 것은 다른 이야기입니다. 그때는 $y$가 아니라 $y \cdot a$에서 떠나기 때문입니다.

(4)도 같은 그림입니다. $y \cdot a$에서 제자리로 돌아오는 방법은, $a$를 거꾸로 걸어 $y$로 가서 $y$에서 제자리로 도는 경로를 걷고 $a$를 다시 걷는 것입니다.

## 증명

:::idea
(1)과 (2)는 들어올림 대응의 (7)과 (6)이다. (4)와 (5)는 (1)과 (2)만으로 계산한다. (3)은 위층의 연속 경로를 아래로 내리는 것과 아래의 연속 경로를 위로 들어올리는 것이고, (6)은 들어올림에 $h$를 합성한 것도 들어올림이라는 것이다.
:::

:::hint
$y \cdot a = y \cdot b$의 양변을 $b^{-1}$로 한 번 더 옮기면 무엇이 되는가?
:::

:::hint
(3)의 (iii)에서는 $Y$의 아무 점을 섬유의 점과 이어야 합니다. 아래층에서 $x_0$까지 가는 연속 경로를 들어올리십시오.
:::

:::proof
아래에서 "대응 (6)"은 [[lifting-correspondence|들어올림 대응]]의 번호, "경로 들어올림 (5)"는 [[path-lifting|경로 들어올림]]의 번호이다. 섬유의 점 $y$는 $p(y) = x_0$을 만족하므로 $y_0$ 자리에 $y$를 넣어 대응의 모든 번호를 쓸 수 있다.

**(1)의 증명.** $e$는 $x_0$의 상수 연속 경로의 경로류이다. 경로 들어올림 (4)에 의해 $y$에서 시작하는 그 들어올림은 $y$의 상수 연속 경로이므로 $y \cdot e = y$이다. $a = [\gamma]$, $b = [\delta]$라 하면 대응 (7)에 의해 $\phi_y(ab)$는 $\phi_y(a)$에서 시작하는 $\delta$의 들어올림의 끝점이고, 이것은 $\phi_{y \cdot a}(b) = (y \cdot a) \cdot b$이다. $b = a^{-1}$로 두면 $(y \cdot a) \cdot a^{-1} = y \cdot e = y$이다.

$(a, y)$에서의 값을 $y \cdot a^{-1}$로 하는 함수가 작용의 두 조건을 만족하는지 본다. $y \cdot e^{-1} = y \cdot e = y$이다. 또 $(ab)^{-1} = b^{-1}a^{-1}$이므로 $y \cdot (ab)^{-1} = (y \cdot b^{-1}) \cdot a^{-1}$이고, 이것은 $b$로 먼저 옮긴 값을 $a$로 옮긴 것이다.

**(2)의 증명.** 대응 (6)에 의해 $P_y$는 $\phi_y(a) = y$인 $a$ 전체의 집합이다.

**(3)의 증명.** (i) $y \cdot c = y'$이고 $c = [\gamma]$이면 $y$에서 시작하는 $\gamma$의 들어올림은 $y$에서 $y'$으로 가는 $Y$의 연속 경로이므로, [[path-component|경로 성분]]의 (2)에 의해 두 점은 같은 경로 성분에 속한다. 거꾸로 두 점이 같은 경로 성분에 속하면 그 (2)에 의해 $y$에서 $y'$으로 가는 $Y$의 연속 경로 $\sigma$가 있다. $p(y) = p(y') = x_0$이므로 $p \circ \sigma$는 $x_0$에서의 닫힌 연속 경로이고, 경로 들어올림 (5)에 의해 $\sigma$는 $y$에서 시작하는 $p \circ \sigma$의 들어올림이다. 따라서 $c = [p \circ \sigma]$에 대하여 $y \cdot c = \sigma(1) = y'$이다.

(ii) $Y$가 경로연결이면 섬유의 두 점은 $Y$의 연속 경로로 이어지므로 (i)에서 나온다.

(iii) 섬유의 점 $y$를 하나 잡고, $Y$의 아무 점 $u$를 $y$에서 갈 수 있음을 보인다. $X$가 경로연결이므로 $p(u)$에서 $x_0$으로 가는 $X$의 연속 경로 $\alpha$가 있다. $u$에서 시작하는 $\alpha$의 들어올림을 $\tilde\alpha$라 하면 그 끝점 $y'$은 $p(y') = x_0$을 만족하는 섬유의 점이다. 가정과 (i)에 의해 $y$에서 $y'$으로 가는 $Y$의 연속 경로가 있고, 그 뒤에 $\tilde\alpha^-$를 이으면 $y$에서 $u$로 간다. [[path-connected-space|경로연결 공간]]의 (2)에 의해 $Y$는 경로연결이다.

**(4)의 증명.** $b \in \pi_1(X, x_0)$이라 하자. (1)에 의해 $y' \cdot b = y \cdot (ab)$이고, 이것이 $y' = y \cdot a$와 같은 것은 양변을 $a^{-1}$로 옮긴 $y \cdot (aba^{-1}) = y$와 같은 말이다(되돌아갈 때는 $a$로 옮긴다). 따라서 (2)에 의해 $b \in P_{y'}$인 것은 정확히 $aba^{-1} \in P_y$일 때이다. $c = aba^{-1}$로 두면 $b = a^{-1}ca$이므로, 이것은 $b = a^{-1}ca$인 $c \in P_y$가 있다는 것과 같다.

**(5)의 증명.** (i) $y \cdot a = y \cdot b$이면 양변을 $b^{-1}$로 옮겨 (1)에 의해 $y \cdot (ab^{-1}) = y$이다. 거꾸로 $y \cdot (ab^{-1}) = y$이면 양변을 $b$로 옮겨 $y \cdot a = y \cdot b$이다. (2)에 의해 이것은 $ab^{-1} \in P_y$와 같은 말이고, [[left-coset|잉여류]]의 (7)에 의해 $P_y a = P_y b$와 같은 말이다.

(ii) $C$가 $P_y$의 오른쪽 잉여류이면 $C = P_y a$인 $a$가 있고, (i)에 의해 그런 $a$를 어떻게 골라도 $y \cdot a$는 같은 점이다. 그러므로 $C$를 그 점으로 보내는 함수가 있고, 조건이 모든 오른쪽 잉여류에서의 값을 정하므로 하나뿐이다. (i)에 의해 단사이다. 그 상은 $y \cdot a$ 꼴의 점 전체이고, (3)의 (i)에 의해 이것은 $y$와 같은 경로 성분에 속하는 섬유의 점 전체이다.

(iii) $Y$가 경로연결이면 (3)의 (ii)에 의해 (ii)의 함수의 상은 섬유 전체이다.

**(6)의 증명.** $p'(h(y)) = p(y) = x_0$이므로 $h(y)$는 $p'$의 섬유의 점이다. $a = [\gamma]$이고 $\tilde\gamma$가 $y$에서 시작하는 $p$를 통한 $\gamma$의 들어올림이라 하자. $h \circ \tilde\gamma$는 연속이고 $h(y)$에서 시작하며 $p' \circ (h \circ \tilde\gamma) = p \circ \tilde\gamma = \gamma$이므로, $h(y)$에서 시작하는 $p'$을 통한 $\gamma$의 들어올림이다. 그 끝점을 두 가지로 쓰면 $h(y) \cdot a = h(\tilde\gamma(1)) = h(y \cdot a)$이다.
:::

## 예시와 반례

:::example[정수만큼 옮기기]
$e : \mathbb{R} \to \mathbb{T}$를 [[exponential-covering-of-circle|e 는 피복 사상이다]]의 피복 사상이라 합시다. (이 예에서 $e$는 군의 항등원이 아니라 이 함수입니다.) $x_0 = 1$ 위의 섬유는 $\mathbb{Z}$이고, [[fundamental-group-of-circle|원의 기본군]]의 (4)에 의해 $\pi_1(\mathbb{T}, 1)$의 원소는 정수 $n$에 대한 $[\eta_n]$입니다. $k \in \mathbb{Z}$이면 $s$에서의 값이 $k + ns$인 함수는 $k$에서 시작하는 $\eta_n$의 들어올림이므로
$$
k \cdot [\eta_n] = k + n
$$
입니다. $k$를 제자리에 두는 원소는 $[\eta_0]$뿐이고, $P_k$는 항등원 하나로 이루어집니다. 모든 정수가 $0$에서 옮겨 갈 수 있는 점이라는 것은 $\mathbb{R}$이 경로연결이라는 것에 맞습니다.
:::

:::counterexample[원 두 개가 겹친 피복 공간]
$D = \{1, 2\}$에 이산위상을 주고 $Y = \mathbb{T} \times D$에 곱위상을 줍니다. [[covering-map|피복 사상]]의 (4)에 의해 $(z, d)$를 $z$로 보내는 $p : Y \to \mathbb{T}$는 피복 사상입니다. $1$ 위의 섬유는 $\{(1, 1), (1, 2)\}$입니다. $\gamma$가 $1$에서의 닫힌 연속 경로이면 $s$에서의 값이 $(\gamma(s), d)$인 함수가 $(1, d)$에서 시작하는 들어올림이고 $(1, d)$에서 끝납니다. 그래서 섬유의 두 점은 모두 제자리에 있고, $(1, 1)$은 $(1, 2)$로 옮겨지지 않습니다.

$P_{(1, 1)}$은 $\pi_1(\mathbb{T}, 1)$ 전체여서 오른쪽 잉여류가 하나뿐이지만 섬유의 점은 둘입니다. (5)의 (iii)에서 $Y$가 경로연결이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[왼쪽 잉여류 $aP_y$를 $y \cdot a$로 보내는 함수가 있으려면 무엇이 필요한가?]
$aP_y = bP_y$일 때마다 $y \cdot a = y \cdot b$여야 합니다. $b$는 $ac$($c \in P_y$) 꼴이고 (5)의 (i)에 의해 $y \cdot a = y \cdot (ac)$인 것은 $a(ac)^{-1} = ac^{-1}a^{-1} \in P_y$라는 것입니다. 모든 $a$와 모든 $c \in P_y$에서 이것이 성립한다는 것은 $P_y$가 $\pi_1(X, x_0)$의 [[normal-subgroup|정규부분군]]이라는 것입니다. 정규부분군이면 왼쪽 잉여류와 오른쪽 잉여류가 같으므로 새로운 함수가 나오지도 않습니다.
:::

:::check[$\pi_1(X, x_0)$이 아벨군이고 $Y$가 경로연결이면 $P_y$는 섬유의 점 $y$에 따라 달라지는가?]
달라지지 않습니다. 섬유의 점 $y'$에 대하여 (3)의 (ii)에 의해 $y' = y \cdot a$인 $a$가 있고, (4)에 의해 $P_{y'} = a^{-1}P_y a$입니다. 아벨군에서는 $a^{-1}ca = c$이므로 $P_{y'} = P_y$입니다.
:::

:::check[(1)의 작용에서 $y$의 안정자와 궤도는 무엇인가?]
$y \cdot a^{-1} = y$인 것은 $a^{-1} \in P_y$, 곧 $a \in P_y$일 때이므로 [[stabilizer-and-fixed-points|안정자]]는 $P_y$입니다. $a$가 모든 원소를 지나면 $a^{-1}$도 그러므로 [[orbit-of-an-action|궤도]]는 $y \cdot a$ 꼴의 점 전체이고, (3)의 (i)에 의해 $y$와 같은 경로 성분에 속하는 섬유의 점 전체입니다.
:::
