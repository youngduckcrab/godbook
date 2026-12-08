---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-08
---

:::exercise[복소평면을 닫힌 원판으로 줄이기]
$\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]의 거리위상을, 그 부분집합에는 부분공간 위상을 주고, $D = C(0, 1) = \{z \in \mathbb{C} : |z| \le 1\}$로 둔다. 함수 $r : \mathbb{C} \to D$를
$$
r(z) =
\begin{cases}
z, & |z| \le 1, \\
z / |z|, & |z| \ge 1
\end{cases}
$$
로 정한다.

1. $r$이 함수로 잘 정해지고 $\mathbb{C}$에서 $D$로의 수축사상임을 보여라.
2. $(z, t)$에서의 값이 $(1 - t)z + t\,r(z)$인 함수 $H : \mathbb{C} \times [0, 1] \to \mathbb{C}$가 $\mathbb{C}$에서 $D$로의 변형 수축임을 보여라.
:::

:::solution
수축사상은 [[retraction|수축사상]]의, 변형 수축은 [[deformation-retraction|변형 수축]]의 것이고, 포함함수 $j : D \to \mathbb{C}$는 수축사상 항목의 것이다. 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이고, 절댓값은 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다.

**1.** $|z| = 1$이면 $z / |z| = z / 1 = z$이므로 두 식의 값이 같고, $r$은 $\mathbb{C}$ 위의 함수로 잘 정해진다. $|z| \le 1$이면 $r(z) = z \in D$이고, $|z| \ge 1$이면 복소수의 절댓값 항목의 (4), (5)에 의해 $|z / |z|| = |z| / |z| = 1$이므로 $r(z) \in D$이다. $z \in D$이면 $r(z) = z$이므로 수축사상의 조건 (ii)가 성립한다.

연속을 보인다. $A = D$와 $B = \{z \in \mathbb{C} : |z| \ge 1\}$을 둔다. [[open-ball-is-open|열린 공은 열린집합이다]]의 (2)에 의해 $A = C(0, 1)$은 $\mathbb{C}$의 닫힌집합이다. $B = \mathbb{C} - B(0, 1)$이고 같은 항목의 (1)에 의해 $B(0, 1)$은 열린집합이므로, [[closed-set|닫힌집합]]의 (5)에 의해 $B$는 닫힌집합이다. $\mathbb{C} = A \cup B$이다.

$r$을 $\mathbb{C}$로의 함수로 보자. $r|_A$는 $A$ 위의 항등함수를 $\mathbb{C}$로 보낸 것, 곧 포함함수이므로 [[subspace-and-continuity|부분공간과 연속]]의 (1)의 (i)에 의해 연속이다. $B$에서는 $0 \notin B$이므로, [[continuity-of-complex-operations|복소수 연산의 연속]]의 (2)의 항등함수, 절댓값, $\iota$와 [[composition-of-continuous-maps|연속함수의 합성]]의 (1), 부분공간과 연속 항목의 (2)에 의해 $z$를 $z$와 $\iota(|z|)$로 보내는 두 함수 $B \to \mathbb{C}$는 연속이고, 뒤의 것의 값은 $0$이 아니므로 복소수 연산의 연속 항목의 (4)의 (i)에 의해 $r|_B$는 연속이다. [[pasting-lemma|붙이기 보조정리]]의 (3)에 의해 $r : \mathbb{C} \to \mathbb{C}$는 연속이고, 값이 $D$에 들므로 부분공간과 연속 항목의 (3)의 (i)에 의해 $r : \mathbb{C} \to D$는 연속이다. 따라서 $r$은 수축사상이다.

**2.** 1에 의해 $j \circ r : \mathbb{C} \to \mathbb{C}$는 연속이고, [[continuous-map|위상공간 사이의 연속함수]]의 (1)에 의해 $i_{\mathbb{C}}$도 연속이다. [[straight-line-homotopy|직선 호모토피]]의 (1)을 $S = \mathbb{C}$로 쓰면 $H$는 $i_{\mathbb{C}}$에서 $j \circ r$로의 호모토피이다. $a \in D$이면 $i_{\mathbb{C}}(a) = a = r(a)$이므로 같은 항목의 (3)에 의해 모든 $t$에서 $H(a, t) = a$이다. 변형 수축 항목의 (1)의 (b)에 의해 $H$는 $\mathbb{C}$에서 $D$로의 변형 수축이다.
:::

:::exercise[닫힌 원판 바깥의 평면]
$\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]의 거리위상을, 그 부분집합에는 부분공간 위상을 준다. $E = \{z \in \mathbb{C} : |z| > 1\}$, $K = \{z \in \mathbb{C} : |z| = 2\}$로 둔다.

1. $z \in E$, $t \in [0, 1]$에서 $H(z, t) = (1 - t)z + 2t\, z / |z|$로 정한 함수 $H$가 $E \times [0, 1]$에서 $E$로의 함수이고, $E$에서 $K$로의 변형 수축임을 보여라.
2. $\mathbb{C} - \{0\}$에서 원 $\mathbb{T}$로의 변형 수축 $(1 - t)z + t\, z / |z|$를 $E$로 제한한 것은 $E$에서 $\mathbb{T}$로의 변형 수축이 아님을 보여라.
3. $E$와 $\mathbb{T}$가 호모토피 동치이고 $\pi_1(E, 2) \cong \pi_1(\mathbb{T}, 1)$임을 보여라.
:::

:::solution
변형 수축은 [[deformation-retraction|변형 수축]]의, 호모토피 동치는 [[homotopy-equivalence|호모토피 동치]]의 것이다. 원 $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것이고, 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의, 절댓값은 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다.

**1.** $z \in E$이면 $|z| > 1 > 0$이므로 $z \ne 0$이고, $H(z, t) = \bigl((1 - t) + 2t / |z|\bigr) z$이다. 괄호 안은 양수이므로 복소수의 절댓값 항목의 (3), (5)에 의해
$$
|H(z, t)| = (1 - t)|z| + 2t
$$
이다. $|z| > 1$이므로 $t < 1$이면 $(1 - t)|z| + 2t > (1 - t) + 2t = 1 + t \ge 1$이고, $t = 1$이면 값은 $2 > 1$이다. 따라서 $H(z, t) \in E$이다. $|H(z, 1)| = 2$이므로 $H(z, 1) \in K$이고, $H(z, 0) = z$이다. $a \in K$이면 $|a| = 2$이므로 $H(a, t) = (1 - t)a + t a = a$이다.

연속을 보인다. [[continuity-of-complex-operations|복소수 연산의 연속]]의 (2), (3), (4)의 (i)과 [[maps-into-a-product|곱공간으로 가는 사상]]의 (1)의 (i)(두 사영의 연속), [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $(z, t)$를 $(1 - t)z + 2t\,z/\iota(|z|)$로 보내는 함수 $E \times [0, 1] \to \mathbb{C}$는 연속이다($|z|$는 $0$이 아니다). 값이 $E$에 들므로 [[subspace-and-continuity|부분공간과 연속]]의 (3)의 (i)에 의해 $H : E \times [0, 1] \to E$는 연속이다. 변형 수축의 세 조건이 성립하므로 $H$는 $E$에서 $K$로의 변형 수축이다.

**2.** $\mathbb{T} \cap E = \emptyset$이다($|z| = 1$이면 $|z| > 1$이 아니다). 그 함수를 $E$로 제한한 것의 $(z, 1)$에서의 값은 $z / |z| \in \mathbb{T}$이므로 $E$에 들지 않는다. 따라서 그것은 $E \times [0, 1]$에서 $E$로의 함수조차 아니고, 변형 수축의 정의가 요구하는 "$H(x, 1) \in A$"의 $A = \mathbb{T}$는 애초에 $E$의 부분집합이 아니다.

**3.** 1과 호모토피 동치 항목의 (4)에 의해, $H$가 주는 수축사상 $r : E \to K$, 곧 $r(z) = 2z / |z|$는 호모토피 동치사상이다.

$w \in K$에서의 값이 $w / 2$인 함수 $h : K \to \mathbb{T}$와 $u \in \mathbb{T}$에서의 값이 $2u$인 함수 $k : \mathbb{T} \to K$를 둔다. 복소수의 절댓값 항목의 (3), (5)에 의해 $|w / 2| = 1$, $|2u| = 2$이므로 두 함수는 잘 정해지고, 복소수 연산의 연속 항목의 (3)과 부분공간과 연속 항목의 (2), (3)의 (i)에 의해 연속이다. $k \circ h = i_K$, $h \circ k = i_{\mathbb{T}}$이므로 [[homeomorphism|위상동형사상]]의 (5)에 의해 $h$는 위상동형사상이고, 호모토피 동치 항목의 (1)에 의해 호모토피 동치사상이다.

호모토피 동치 항목의 (2)의 (iii)에 의해 $h \circ r : E \to \mathbb{T}$는 호모토피 동치사상이다. 따라서 $E$와 $\mathbb{T}$는 호모토피 동치이다. $r(2) = 2 \cdot 2 / 2 = 2$이고 $h(2) = 1$이므로 $(h \circ r)(2) = 1$이고,, [[homotopy-equivalence-induces-isomorphism|호모토피 동치사상이 유도하는 동형]]의 (3)에 의해 $\pi_1(E, 2) \cong \pi_1(\mathbb{T}, 1)$이다.
:::

:::exercise[축약가능한 공간의 수축]
$X$가 축약가능한 공간이고 $A \subseteq X$에 부분공간 위상을 주며, $r : X \to A$가 수축사상이라 하자. $j : A \to X$는 포함함수이다.

1. $A \ne \emptyset$임을 보여라.
2. $F$가 $i_X$에서 상수함수 $c_{x_0}$로의 호모토피일 때, $(a, t)$에서의 값이 $r(F(a, t))$인 함수 $G : A \times [0, 1] \to A$가 $i_A$에서 값이 $r(x_0)$인 상수함수로의 호모토피임을 보여라. 따라서 $A$는 축약가능하다.
:::

:::solution
축약가능과 $c_{x_0}$은 [[contractible-space|축약가능한 공간]]의 것이고, 수축사상과 $j$는 [[retraction|수축사상]]의 것이며, 호모토피는 [[homotopy-of-maps|연속사상의 호모토피]]의 것이다.

**1.** 축약가능한 공간의 정의 (i)에 의해 $X \ne \emptyset$이므로 $X$의 점 $x$가 있다. $r(x) \in A$이므로 $A \ne \emptyset$이다.

**2.** 연속사상의 호모토피 항목의 (4)를 $k = j$로 쓰면, $(a, t)$에서의 값이 $F(j(a), t) = F(a, t)$인 함수는 $i_X \circ j$에서 $c_{x_0} \circ j$로의 호모토피이다. 같은 항목의 (3)을 $h = r$로 쓰면, $G$는 $r \circ i_X \circ j$에서 $r \circ c_{x_0} \circ j$로의 호모토피이다. 수축사상 항목의 (1)에 의해 $r \circ i_X \circ j = r \circ j = i_A$이고, $r \circ c_{x_0} \circ j$는 $A$의 모든 점을 $r(x_0)$으로 보내는 상수함수이다. 따라서 $G$는 $i_A$에서 값이 $r(x_0) \in A$인 상수함수로의 호모토피이다.

1과 이것에 의해 축약가능한 공간의 정의 (i), (ii)가 $A$에서 성립하므로 $A$는 축약가능하다.
:::

:::exercise[곱공간이 축약가능할 조건]
$X$, $Y$가 위상공간이고 $X \times Y$에 곱위상을 주며, $(x, y)$를 $x$, $y$로 보내는 사영을 $p_X$, $p_Y$로 쓴다. $X \times Y$가 축약가능한 것은 정확히 $X$와 $Y$가 둘 다 축약가능할 때임을 보여라.
:::

:::solution
축약가능은 [[contractible-space|축약가능한 공간]]의 것이고, 호모토피는 [[homotopy-of-maps|연속사상의 호모토피]]의 것이다. [[maps-into-a-product|곱공간으로 가는 사상]]의 (1)의 (i)에 의해 사영은 연속이다. 아래에서 두 공간의 곱에는 늘 곱위상을 준다.

*$X \times Y$가 축약가능하다고 하자.* 정의 (i)에 의해 $X \times Y$에 점 $(x_1, y_1)$이 있으므로 $X \ne \emptyset$, $Y \ne \emptyset$이다. 정의 (ii)에 의해 점 $(a, b)$와 $i_{X \times Y}$에서 값이 $(a, b)$인 상수함수로의 호모토피 $F$가 있다.

$(x, t)$에서의 값이 $\bigl((x, y_1), t\bigr)$인 함수 $\mu : X \times [0, 1] \to (X \times Y) \times [0, 1]$을 둔다. 곱공간으로 가는 사상 항목의 (4)의 (iii)에 의해 $x$를 $(x, y_1)$로 보내는 함수는 연속이고, 사영과 합성하면 $(x, t)$를 $(x, y_1)$로 보내는 함수와 $t$로 보내는 함수는 연속이므로([[composition-of-continuous-maps|연속함수의 합성]]의 (1)), 같은 항목의 (4)의 (i)에 의해 $\mu$는 연속이다. $G = p_X \circ F \circ \mu$로 두면 $G : X \times [0, 1] \to X$는 연속이고
$$
\begin{aligned}
G(x, 0) &= p_X(x, y_1) = x, \\
G(x, 1) &= p_X(a, b) = a
\end{aligned}
$$
이다. 따라서 $G$는 $i_X$에서 값이 $a$인 상수함수로의 호모토피이고, $X$는 축약가능하다. $x_1$을 고정하고 $p_Y$를 쓰면 같은 방법으로 $Y$도 축약가능하다.

*$X$와 $Y$가 축약가능하다고 하자.* $X$, $Y$의 점 $x_1$, $y_1$이 있으므로 $(x_1, y_1) \in X \times Y$이고 $X \times Y \ne \emptyset$이다. $F_1$을 $i_X$에서 값이 $a \in X$인 상수함수로의, $F_2$를 $i_Y$에서 값이 $b \in Y$인 상수함수로의 호모토피라 하자. $((x, y), t)$를 $(x, t)$로 보내는 함수와 $(y, t)$로 보내는 함수는 두 사영과 합성의 짝이므로 곱공간으로 가는 사상 항목의 (4)의 (i)에 의해 연속이고, 그것과 $F_1$, $F_2$의 합성을 다시 짝지은
$$
F\bigl((x, y), t\bigr) = \bigl(F_1(x, t), F_2(y, t)\bigr)
$$
는 같은 (4)의 (i)에 의해 연속인 함수 $(X \times Y) \times [0, 1] \to X \times Y$이다. $F((x, y), 0) = (x, y)$이고 $F((x, y), 1) = (a, b)$이므로, $F$는 $i_{X \times Y}$에서 값이 $(a, b)$인 상수함수로의 호모토피이다. 따라서 $X \times Y$는 축약가능하다.
:::

:::exercise[반지름 하나가 붙은 원]
$\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]의 거리위상을, 그 부분집합에는 부분공간 위상을 준다. 원 $\mathbb{T}$와 함수 $e$, $e_0$은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이다. $L = \{\iota(x) : 0 \le x \le 1\}$, $X = \mathbb{T} \cup L$로 두고, $z \in X$, $t \in [0, 1]$에서
$$
H(z, t) = z + t\bigl(1 - |z|\bigr)
$$
로 둔다.

1. $H$가 $X \times [0, 1]$에서 $X$로의 함수이고 $X$에서 $\mathbb{T}$로의 변형 수축임을 보여라. $H$가 주는 수축사상 $r$은 $\mathbb{T}$의 점을 제자리에, $L$의 점을 모두 $1$로 보낸다.
2. $0$에서의 $r_* : \pi_1(X, 0) \to \pi_1(\mathbb{T}, 1)$이 동형사상임을 보여라.
3. $\sigma(t) = \iota(t)$로 정한 $0$에서 $1$로 가는 $X$의 연속 경로 $\sigma$와 포함함수 $j : \mathbb{T} \to X$에 대하여, $\omega = \bigl(\sigma \ast (j \circ e_0)\bigr) \ast \sigma^-$는 $0$에서의 $X$의 닫힌 연속 경로이고 $r_*([\omega]) = [e_0]$임을 보여라.
:::

:::solution
변형 수축과 그것이 주는 수축사상은 [[deformation-retraction|변형 수축]]의 것이고, 기본군은 [[fundamental-group|기본군]]의, 유도 준동형은 [[induced-homomorphism|유도 준동형]]의, 연속 경로와 $\ast$, $\gamma^-$는 [[continuous-path|연속 경로]]의, 경로류의 곱은 [[groupoid-laws-for-paths|경로류의 곱과 군양 법칙]]의 것이다. 체 $\mathbb{C}$의 연산과 $\iota$, 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의, 절댓값은 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다.

**1.** $z \in \mathbb{T}$이면 $|z| = 1$이므로 $H(z, t) = z \in X$이다. $z = \iota(x) \in L$이면 $0 \le x$이므로 복소수의 절댓값 항목의 (5)에 의해 $|z| = x$이고
$$
H(z, t) = \iota\bigl(x + t(1 - x)\bigr)
$$
이다. $0 \le x \le 1$이므로 $x \le x + t(1 - x) \le 1$이고 $H(z, t) \in L$이다. 따라서 $H$의 값은 $X$에 든다. $z \in \mathbb{T} \cap L$이면 $|z| = 1$이므로 두 계산은 같은 값 $z$를 준다.

[[continuity-of-complex-operations|복소수 연산의 연속]]의 (2), (3)과 [[maps-into-a-product|곱공간으로 가는 사상]]의 (1)의 (i), [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $(z, t)$를 $z + t(1 - |z|)$로 보내는 함수 $\mathbb{C} \times [0, 1] \to \mathbb{C}$는 연속이다. [[product-topology|두 공간의 곱위상]]의 (7)에 의해 $X \times [0, 1]$의 곱위상은 $\mathbb{C} \times [0, 1]$의 부분공간 위상과 같으므로, [[subspace-and-continuity|부분공간과 연속]]의 (2)와 (3)의 (i)에 의해 $H : X \times [0, 1] \to X$는 연속이다.

$H(z, 0) = z$이다. $z \in \mathbb{T}$이면 $H(z, 1) = z \in \mathbb{T}$이고, $z = \iota(x) \in L$이면 $H(z, 1) = \iota(1) = 1 \in \mathbb{T}$이다. $\mathbb{T}$의 점은 모든 $t$에서 움직이지 않는다. 따라서 $H$는 $X$에서 $\mathbb{T}$로의 변형 수축이고, 그것이 주는 수축사상 $r(z) = H(z, 1)$은 문제에 적은 함수이다.

**2.** [[homotopy-equivalence|호모토피 동치]]의 (4)에 의해 $r$은 호모토피 동치사상이고, [[homotopy-equivalence-induces-isomorphism|호모토피 동치사상이 유도하는 동형]]의 (1)을 $x_0 = 0$으로 쓰면 $0$에서의 $r_* : \pi_1(X, 0) \to \pi_1(\mathbb{T}, r(0))$은 동형사상이다. $r(0) = 1$이다.

**3.** $\iota$는 복소수 연산의 연속 항목의 (2)에 의해 연속이고, 그 $[0, 1]$로의 제한은 값이 $L \subseteq X$에 드므로 부분공간과 연속 항목의 (2), (3)의 (i)에 의해 $\sigma$는 $0$에서 $1$로 가는 $X$의 연속 경로이다. [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (i), (ii)에 의해 $e_0$은 $1$에서의 $\mathbb{T}$의 닫힌 연속 경로이고, 연속 경로 항목의 (4)에 의해 $j \circ e_0$은 $1$에서의 $X$의 닫힌 연속 경로이다. 연속 경로 항목의 (2), (3)에 의해 $\omega$는 정의되고 $0$에서 $0$으로 가는 $X$의 연속 경로이다.

연속 경로 항목의 (4)를 $r$에 쓰면
$$
\begin{aligned}
r \circ \omega &= \bigl((r \circ \sigma) \ast (r \circ j \circ e_0)\bigr) \\
&\qquad \ast (r \circ \sigma)^-
\end{aligned}
$$
이다. $\sigma$의 값은 $L$에 들므로 $r \circ \sigma$는 $1$의 상수 연속 경로 $c$이고, $(r \circ \sigma)^- = c$이다. [[retraction|수축사상]]의 (1)에 의해 $r \circ j = i_{\mathbb{T}}$이므로 $r \circ j \circ e_0 = e_0$이다. 따라서 군양 법칙 항목의 (2)의 (i)과 (4)에 의해
$$
\begin{aligned}
r_*([\omega]) &= [r \circ \omega] = \bigl([c][e_0]\bigr)[c] \\
&= [e_0][c] = [e_0]
\end{aligned}
$$
이다.
:::

:::exercise[빗 모양 집합의 꼭대기 점]
$\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]의 거리위상을, 그 부분집합에는 부분공간 위상을 준다. $Q = \{0\} \cup \{1/n : n \in \mathbb{N}\} \subseteq \mathbb{R}$로 두고, 다음 조건으로 정한 $\mathbb{C}$의 부분집합을 $X$라 한다.
$$
\begin{aligned}
X = \{&z \in \mathbb{C} : 0 \le \operatorname{Re} z \le 1, \\
&0 \le \operatorname{Im} z \le 1, \\
&\operatorname{Im} z = 0 \text{이거나 } \operatorname{Re} z \in Q\}
\end{aligned}
$$
곧 $X$는 실수축의 선분 $[0, 1]$에 높이 $1$인 세로 선분들을 $\operatorname{Re} z = 0$과 $\operatorname{Re} z = 1/n$에 세운 빗 모양이다.

1. $X$가 $\{0\}$으로 변형 수축됨을 보여라. 특히 $X$는 축약가능하다.
2. $X$는 $\{i\}$로 변형 수축되지 않음을 보여라.
3. 2에도 불구하고 $i_X$는 값이 $i$인 상수함수 $X \to X$와 호모토픽임을 보여라.
:::

:::solution
변형 수축은 [[deformation-retraction|변형 수축]]의, 축약가능은 [[contractible-space|축약가능한 공간]]의, 호모토피는 [[homotopy-of-maps|연속사상의 호모토피]]의 것이다. 체 $\mathbb{C}$의 연산과 $\iota$, $\operatorname{Re}$, $\operatorname{Im}$은 [[complex-field]]의 것이다. $\mathbb{N}$은 $1$부터의 자연수이다.

**1.** $z \in X$, $t \in [0, 1]$에서
$$
\begin{aligned}
F(z, t) &= \operatorname{Re} z + (1 - t)(\operatorname{Im} z)\,i, \\
G(z, t) &= (1 - t)\operatorname{Re} z
\end{aligned}
$$
로 둔다(실수는 $\iota$로 옮겨 읽는다). $F(z, t)$의 실수부는 $\operatorname{Re} z$, 허수부는 $(1 - t)\operatorname{Im} z \in [0, 1]$이고, 허수부가 $0$이 아니면 $\operatorname{Im} z \ne 0$이므로 $\operatorname{Re} z \in Q$이다. 따라서 $F(z, t) \in X$이다. $G(z, t)$의 실수부는 $[0, 1]$에 들고 허수부는 $0$이므로 $G(z, t) \in X$이다. [[continuity-of-complex-operations|복소수 연산의 연속]]의 (2), (3)과 [[maps-into-a-product|곱공간으로 가는 사상]]의 (1)의 (i), [[composition-of-continuous-maps|연속함수의 합성]]의 (1), [[subspace-and-continuity|부분공간과 연속]]의 (2), (3)의 (i)에 의해 $F$, $G : X \times [0, 1] \to X$는 연속이다. 모든 $z$에서 $F(z, 1) = \iota(\operatorname{Re} z) = G(z, 0)$이다.

[[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의 (2)의 (i)을 $Z = X$로 쓰면, $t \le \tfrac{1}{2}$에서 $H(z, t) = F(z, 2t)$이고 $t \ge \tfrac{1}{2}$에서 $H(z, t) = G(z, 2t - 1)$인 연속함수 $H : X \times [0, 1] \to X$가 있다. $H(z, 0) = F(z, 0) = z$이고 $H(z, 1) = G(z, 1) = 0$이며, $F(0, s) = 0$, $G(0, s) = 0$이므로 모든 $t$에서 $H(0, t) = 0$이다. 따라서 $H$는 $X$에서 $\{0\}$으로의 변형 수축이다. 또 $H$는 $i_X$에서 값이 $0$인 상수함수로의 호모토피이고 $X \ne \emptyset$이므로, 축약가능한 공간의 정의에 의해 $X$는 축약가능하다.

**2.** $K$가 $X$에서 $\{i\}$로의 변형 수축이라 해 보자. 변형 수축의 정의에 의해 $K$는 연속이고, 모든 $z \in X$에서 $K(z, 1) = i$이며, 모든 $t$에서 $K(i, t) = i$이다($i \in X$이다. $\operatorname{Re} i = 0 \in Q$이다).

$U = \{z \in X : \operatorname{Im} z > \tfrac{1}{2}\}$로 둔다. 복소수 연산의 연속 항목의 (2)와 부분공간과 연속 항목의 (2)에 의해 $z$를 $\operatorname{Im} z$로 보내는 함수 $X \to \mathbb{R}$는 연속이고, $U$는 열린집합 $\{y : y > \tfrac{1}{2}\}$의 역상이므로 $X$의 열린집합이다. $U$의 점 $z$는 $\operatorname{Im} z \ne 0$이므로 $\operatorname{Re} z \in Q$이다.

$N = K^{-1}(U)$는 $X \times [0, 1]$의 열린집합이고, $\{i\} \times [0, 1] \subseteq N$이다. [[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1)에 의해 $[0, 1]$은 콤팩트이므로, [[product-of-compact-spaces|콤팩트 공간의 곱]]의 (1)의 (i)(튜브 보조정리)를 $X_1 = X$, $X_2 = [0, 1]$, $x_0 = i$로 쓰면 $W \times [0, 1] \subseteq N$인 $i$의 근방 $W$가 있다. [[neighborhood|근방]]의 정의에 의해 $W$는 $X$의 열린집합이므로 [[subspace-topology]]의 정의에 의해 $W = O \cap X$인 $\mathbb{C}$의 열린집합 $O$가 있고, $i \in O$이므로 거리위상의 정의([[topology-examples]])에 의해 $B(i, \delta) \subseteq O$인 실수 $\delta > 0$이 있다.

[[archimedean-property|아르키메데스 성질]]의 (3)에 의해 $1/n < \delta$인 $n \in \mathbb{N}$이 있다. $q = 1/n + i$로 두면 $\operatorname{Re} q = 1/n \in Q$, $\operatorname{Im} q = 1$이므로 $q \in X$이고, $|q - i| = 1/n < \delta$이므로 $q \in W$이다. 따라서 모든 $t$에서 $(q, t) \in N$, 곧 $K(q, t) \in U$이다.

[[maps-into-a-product|곱공간으로 가는 사상]]의 (4)의 (iv)에 의해 $t$를 $K(q, t)$로 보내는 함수 $\kappa : [0, 1] \to X$는 연속이다. $\kappa(0) = q$, $\kappa(1) = i$이고 값은 모두 $U$에 든다. $\kappa$를 $\operatorname{Re} : X \to \mathbb{R}$와 합성한 $\operatorname{Re} \circ \kappa$는 연속이고, [[continuous-path|연속 경로]]의 (6)에 의해 그 상은 $\mathbb{R}$의 연결 부분집합이다. 이 상은 $\operatorname{Re} q = 1/n$과 $\operatorname{Re} i = 0$을 원소로 갖고, $U$의 점의 실수부는 $Q$에 들므로 상은 $Q$의 부분집합이다.

$m = \tfrac{1}{2}\bigl(\tfrac{1}{n + 1} + \tfrac{1}{n}\bigr)$로 두면 $0 < \tfrac{1}{n + 1} < m < \tfrac{1}{n}$이다. [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (1)에 의해 $m$은 상에 들고, 따라서 $m \in Q$이다. 그러나 $m \ne 0$이고, $m = 1/k$인 자연수 $k$가 있다면 $\tfrac{1}{n + 1} < \tfrac{1}{k} < \tfrac{1}{n}$에서 $n < k < n + 1$이 되어 그런 정수 $k$가 없다. 이것은 모순이다. 따라서 $X$에서 $\{i\}$로의 변형 수축은 없다.

**3.** 1에 의해 $X$는 축약가능하고 $i \in X$이므로, 축약가능한 공간 항목의 (1)에 의해 $i_X$는 값이 $i$인 상수함수 $c_i$와 호모토픽이다. 2와 비교하면, 그런 호모토피는 있지만 어느 것도 $i$를 모든 시각에 제자리에 두지는 않는다. 변형 수축의 조건 (iii)이 이 차이를 만든다.
:::
