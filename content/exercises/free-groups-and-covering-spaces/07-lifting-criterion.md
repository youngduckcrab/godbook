---
written_by: Claude
status: reviewed
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "Theorem 2.12 뒤의 문단, p. 8 — 문제 '원환면에서 원으로 가는 함수의 들어올림'과 같은 발상(출처는 원으로 가는 사상에 n제곱근이 있는 것을 유도 준동형이 n 으로 나누어지는 것으로 판정한다)"
  - ref: moller-fundamental-group-covering-spaces
    loc: "Theorem 3.9 (Borsuk–Ulam theorem for n = 2), p. 10 — 문제 '구면에서 원으로 가는 홀함수'와 같은 결론(출처는 S² 에서 ℝ² 로 가는 연속함수가 어떤 x 와 −x 에서 같은 값을 가짐을, 반구면이 축약가능하다는 것으로 보인다)"
added: 2026-12-22
---

:::exercise[두 원 위의 피복 사상 $z^2$과 $z^3$]
$\{1, 2\}$에 이산위상을, $Y = \mathbb{T} \times \{1, 2\}$에 곱위상을 주고, 함수 $p : Y \to \mathbb{T}$를 $p(z, 1) = z^2$, $p(z, 2) = z^3$으로 정한다. $\eta_k$는 [[fundamental-group-of-circle|원의 기본군]]의 닫힌 연속 경로이다.

1. $p$는 피복 사상임을 보이고 장수를 구하여라.
2. $1$ 위의 섬유의 점마다 $y \cdot [\eta_1]$과 부분군 $P_y$를 구하여라.
3. $p$의 덮개 변환을 모두 구하여라. 그 개수를 장수와 견주어라.
:::

:::solution
"섬유의 ($n$)"은 [[fundamental-group-acts-on-a-fiber|기본군이 섬유의 점을 옮긴다]]의 번호이고, "장수의 ($n$)"은 [[number-of-sheets|피복 사상의 장수]]의 번호이다. $q_n(z) = z^n$이고 $\omega_n$은 [[roots-of-unity|1 의 n제곱근]]의 $\exp(2\pi i/n) = e(1/n)$이다.

**1.** $z_0 \in \mathbb{T}$라 하자. 장수의 (4)의 (i)에 의해 $q_2$와 $q_3$은 피복 사상이므로, $q_2$에 대하여 고르게 덮인 $z_0$의 근방과 $q_3$에 대하여 고르게 덮인 $z_0$의 근방이 있다. 그 교집합을 $U$라 하면 [[maps-of-coverings|피복 공간 사이의 사상]]의 (3)의 (i)에 의해 $q_2$에 대한 $U$ 위의 판의 족 $\mathcal{V}$와 $q_3$에 대한 $U$ 위의 판의 족 $\mathcal{W}$가 있다. $V \in \mathcal{V}$에 대한 $V \times \{1\}$과 $W \in \mathcal{W}$에 대한 $W \times \{2\}$를 모두 모은 족을 생각한다.

- 이것들은 [[product-topology|두 공간의 곱위상]]의 (4)에 의해 $Y$의 열린집합이고, 서로 만나지 않으며, 합집합은 $q_2^{-1}(U) \times \{1\}$과 $q_3^{-1}(U) \times \{2\}$의 합집합, 곧 $p^{-1}(U)$이다.
- $(z, 1)$을 $z$로 보내는 함수 $\mathbb{T} \times \{1\} \to \mathbb{T}$는 [[maps-into-a-product|사영과 곱으로 가는 함수]]의 (4)의 (iii)에 의해 위상동형사상이다. 따라서 그 제한 $V \times \{1\} \to V$와 $q_2$의 제한 $V \to U$의 합성, 곧 $p$의 제한 $V \times \{1\} \to U$는 위상동형사상이다. $W \times \{2\} \to U$도 마찬가지이다.

그래서 이 족은 $U$ 위의 판의 족이고 $p$는 피복 사상이다. $1$ 위의 섬유는
$$
\begin{aligned}
p^{-1}(\{1\}) = \{&(1, 1),\ (-1, 1), \\
&(1, 2),\ (\omega_3, 2),\ (\omega_3^2, 2)\}
\end{aligned}
$$
이므로 장수는 $5$이다.

**2.** $n = 2$이면 $j = 1$, $n = 3$이면 $j = 2$로 두고, $\zeta \in \mu_n$, $k \in \mathbb{Z}$라 하자. $s$에서의 값이 $(\zeta e(ks/n), j)$인 함수 $[0, 1] \to Y$는 연속이고 $(\zeta, j)$에서 시작하며, $p$를 합성한 값은 $\zeta^n e(ks) = \eta_k(s)$이다. 곧 $\eta_k$의 들어올림이고 끝점은 $(\zeta \omega_n^k, j)$이다. 그러므로
$$
(\zeta, j) \cdot [\eta_k] = (\zeta \omega_n^k,\ j)
$$
이다. $k = 1$이면
$$
\begin{aligned}
(\zeta, 1) \cdot [\eta_1] &= (-\zeta, 1), \\
(\zeta, 2) \cdot [\eta_1] &= (\omega_3 \zeta, 2)
\end{aligned}
$$
이다. 원의 기본군의 (4)에 의해 $\pi_1(\mathbb{T}, 1)$의 원소는 모두 $[\eta_k]$ 꼴이고, 섬유의 (2)에 의해 $[\eta_k] \in P_{(\zeta, j)}$인 것은 $\omega_n^k = 1$, 곧 $n \mid k$일 때이다(1 의 n제곱근의 (1)). 따라서
$$
\begin{aligned}
P_{(\zeta, 1)} &= \{[\eta_{2k}] : k \in \mathbb{Z}\}, \\
P_{(\zeta, 2)} &= \{[\eta_{3k}] : k \in \mathbb{Z}\}
\end{aligned}
$$
이다.

**3.** $\varepsilon \in \mu_2$, $\zeta \in \mu_3$에 대하여
$$
\begin{aligned}
d_{\varepsilon, \zeta}(z, 1) &= (\varepsilon z, 1), \\
d_{\varepsilon, \zeta}(z, 2) &= (\zeta z, 2)
\end{aligned}
$$
로 함수 $d_{\varepsilon, \zeta} : Y \to Y$를 정한다. 두 열린집합 $\mathbb{T} \times \{1\}$, $\mathbb{T} \times \{2\}$ 위에서 연속이므로 연속이고([[subspace-and-continuity|부분공간 위상과 연속]]의 (4)), 역함수는 $d_{\varepsilon^{-1}, \zeta^{-1}}$이며, $\varepsilon^2 = 1$, $\zeta^3 = 1$이므로 $p \circ d_{\varepsilon, \zeta} = p$이다. 곧 덮개 변환이다.

거꾸로 $d$가 덮개 변환이라 하자. [[deck-transformation|덮개 변환]]의 (1)의 (ii)와 (4)에 의해 $d$는 $1$ 위의 섬유를 자신으로 보내고 $P_{d(y)} = P_y$이다. $[\eta_2]$는 $P_{(\varepsilon, 1)}$에 들지만 $3 \nmid 2$이므로 $P_{(\zeta, 2)}$에는 들지 않는다. 그러므로 $d(1, 1) = (\varepsilon, 1)$, $d(1, 2) = (\zeta, 2)$인 $\varepsilon \in \mu_2$, $\zeta \in \mu_3$이 있다. $z$를 $d(z, 1)$로 보내는 함수와 $(\varepsilon z, 1)$로 보내는 함수는 둘 다 $q_2 : \mathbb{T} \to \mathbb{T}$의 $p$를 통한 들어올림이고 $z = 1$에서 값이 같다. $\mathbb{T}$는 연결이므로([[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (4)) [[uniqueness-of-lifts|들어올림의 유일성]]의 (2)에 의해 두 함수는 같다. $z$를 $d(z, 2)$로 보내는 함수도 $q_3$의 들어올림으로서 $(\zeta z, 2)$로 보내는 함수와 같다. 따라서 $d = d_{\varepsilon, \zeta}$이다.

$(\varepsilon, \zeta)$가 다르면 $(1, 1)$이나 $(1, 2)$에서의 값이 다르므로, 덮개 변환은 정확히 $2 \cdot 3 = 6$개이다. 이것은 장수 $5$보다 크다. 덮개 변환의 (3)은 덮개 변환이 장수보다 많지 않다고 하는데, 거기서는 피복 공간이 연결이라고 가정한다. 여기서 $Y$는 연결이 아니고, 실제로 $d_{1, \omega_3}$은 항등함수가 아니면서 $\mathbb{T} \times \{1\}$의 점을 모두 고정한다.
:::

:::exercise[원환면의 세 가지 뒤집기]
군 $\{1, -1\}$이 $T = \mathbb{T} \times \mathbb{T}$에 작용하고, $-1$이 $(z, w)$를 각각 다음 점으로 보낸다고 하자.
$$
\begin{aligned}
A(z, w) &= (-z,\ w), \\
B(z, w) &= (-z,\ \overline{w}), \\
C(z, w) &= (\overline{z},\ \overline{w})
\end{aligned}
$$

1. $A$의 작용과 $B$의 작용은 판을 가르고, $C$의 작용은 판을 가르지 않음을 보여라. $C$의 고정점을 모두 구하여라.
2. $A$의 작용의 궤도공간은 $T$와 위상동형임을 보여라.
3. $B$의 작용의 궤도공간은 [[orbit-space-examples|작용으로 얻는 피복의 예]]의 (2)의 $\Gamma \backslash (\mathbb{R} \times \mathbb{R})$과 위상동형임을 보여라. $T$와는 위상동형인가?
:::

:::solution
"작용의 ($n$)"은 [[covering-from-a-group-action|군의 작용으로 얻는 피복]]의 번호이고, "예의 ($n$)"은 작용으로 얻는 피복의 예의 번호이다.

세 함수는 두 번 합성하면 항등함수이므로 각각 $\{1, -1\}$의 작용을 정한다. $z$를 $-z$로, $w$를 $\overline{w}$로 보내는 함수가 연속이므로([[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)) 세 작용은 위상동형사상으로 작용한다. $T$는 [[torus|원환면]]의 (4)에 의해 하우스도르프 공간이다.

**1.** $z \in \mathbb{T}$이면 $z \ne 0$이므로 $-z \ne z$이다. 따라서 $A$와 $B$에는 고정점이 없고, 작용의 (5)에 의해 두 작용은 판을 가른다.

$C(z, w) = (z, w)$인 것은 $\overline{z} = z$이고 $\overline{w} = w$일 때, 곧 $z$와 $w$의 허수부가 $0$일 때이다. $|z| = |w| = 1$이므로 고정점은
$$
(1, 1),\ \ (1, -1),\ \ (-1, 1),\ \ (-1, -1)
$$
의 넷이다. $V$가 $(1, 1)$을 포함하는 열린집합이면 $(1, 1) = C(1, 1)$은 $C(V) \cap V$의 원소이다. 그래서 $(1, 1)$에서는 판을 가르는 작용의 조건을 만족하는 $V$가 없고, $C$의 작용은 판을 가르지 않는다.

**2.** $f(z, w) = (z^2, w)$로 $f : T \to T$를 정한다. $q_2(z) = z^2$은 피복 사상이므로 연속인 전사이고 열린 사상이다([[number-of-sheets|피복 사상의 장수]]의 (3)의 (i), (4)의 (i)). $\mathbb{T}$의 항등함수도 그렇다. [[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다]]의 (5)의 (iv)에 의해 $f$는 열린 사상인 연속 전사이다. $f(z, w) = f(z', w')$인 것은 $z' = z$이거나 $z' = -z$이고 $w' = w$일 때, 곧 $(z', w')$이 $(z, w)$의 $A$에 대한 궤도에 들 때이다. 작용의 (6)에 의해 궤도공간은 $T$와 위상동형이다.

**3.** $B$의 작용의 궤도공간을 $K$, 표준 몫사상을 $\pi : T \to K$로 쓰고
$$
f(s, t) = \pi\bigl(e(s/2),\ e(t)\bigr)
$$
로 $f : \mathbb{R} \times \mathbb{R} \to K$를 정한다. $f$는 $(s, t)$를 $(s/2, t)$로 보내는 위상동형사상, 예의 (1)의 (i)의 피복 사상 $E_2$, $\pi$의 합성이다. $E_2$는 피복 사상의 장수의 (3)의 (i)에 의해, $\pi$는 작용의 (1)에 의해 열린 사상이고 셋 모두 연속인 전사이므로, $f$는 열린 사상인 연속 전사이다.

$f(s, t) = f(s', t')$인 것은 $(e(s'/2), e(t'))$이 $(e(s/2), e(t))$이거나 $B(e(s/2), e(t))$일 때이다. $-1 = e(1/2)$이고 $\overline{e(t)} = e(-t)$이므로([[unit-circle-parametrization|원 𝕋 의 매개화]]의 (1))
$$
\begin{aligned}
&B\bigl(e(s/2), e(t)\bigr) \\
&\quad = \bigl(e((s + 1)/2),\ e(-t)\bigr)
\end{aligned}
$$
이다. [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (ii)에 의해 위의 조건은 다음 가운데 하나가 성립한다는 것이다.

- $s' = s + m$이고 $t' = t + n$인 짝수 $m$과 정수 $n$이 있다.
- $s' = s + m$이고 $t' = -t + n$인 홀수 $m$과 정수 $n$이 있다.

둘째 줄에서 $-t + n = -(t - n)$이다. 그러므로 예의 (2)의 (i)의 식 $\alpha^m \beta^l(s, t) = (s + m, (-1)^m(t + l))$에서 $m$이 짝수이면 $l = n$, 홀수이면 $l = -n$으로 두면, 위의 조건은 정확히 $(s', t')$이 $(s, t)$의 $\Gamma$에 대한 궤도에 든다는 것이다. $\Gamma$의 작용은 예의 (2)의 (ii)에 의해 판을 가르므로, 작용의 (6)에 의해 $\Gamma \backslash (\mathbb{R} \times \mathbb{R}) \simeq K$이다.

예의 (2)의 (iii)에 의해 이 공간은 $T$와 위상동형이 아니다. 고정점이 없는 두 뒤집기 $A$와 $B$가 서로 다른 궤도공간을 준다.
:::

:::exercise[$X$ 위의 사상과 장수의 곱]
$X$가 국소 경로연결이고 경로연결인 공간이며, $p_1 : Y_1 \to X$, $p_2 : Y_2 \to X$가 피복 사상이고 $Y_1$과 $Y_2$는 공집합이 아닌 경로연결 공간이라 하자. $p_1$의 장수는 자연수 $n_1$이고, $p_1$에서 $p_2$로 가는 $X$ 위의 사상 $h : Y_1 \to Y_2$가 있다고 하자.

1. $p_2$와 $h$의 장수도 유한하고, 그것을 각각 $n_2$, $m$이라 하면 $n_1 = n_2 m$임을 보여라.
2. $n_1$이 소수이면 $h$와 $p_2$ 가운데 정확히 하나가 위상동형사상임을 보여라.
:::

:::solution
"장수의 ($n$)"은 [[number-of-sheets|피복 사상의 장수]]의 번호이다.

**1.** [[maps-of-coverings|피복 공간 사이의 사상]]의 (5)에 의해 $h$는 피복 사상이다. $x \in X$를 하나 잡고
$$
\begin{aligned}
E_1 &= p_1^{-1}(\{x\}), \\
E_2 &= p_2^{-1}(\{x\})
\end{aligned}
$$
로 쓰자. $p_1$은 전사이므로 $E_1 \ne \emptyset$이고 $|E_1| = n_1$이다. $p_2 \circ h = p_1$이므로 $z \in Y_1$에 대하여 $z \in E_1$인 것은 정확히 $h(z) \in E_2$일 때이다. 따라서 $y \in E_2$마다 $h^{-1}(\{y\}) \subseteq E_1$이고, $h$가 전사이므로 이 집합은 공집합이 아니다. $y$가 다르면 $h^{-1}(\{y\})$는 서로 만나지 않고, 이들의 합집합은 $E_1$이다. 곧
$$
\mathcal{S} = \{h^{-1}(\{y\}) : y \in E_2\}
$$
는 $E_1$의 분할이고, $y$를 $h^{-1}(\{y\})$로 보내는 함수 $E_2 \to \mathcal{S}$는 전단사이다.

$E_1$이 유한집합이므로 [[partition-into-equal-blocks|크기가 같은 조각으로 나눈 유한집합]]의 (2)에 의해 $\mathcal{S}$와 그 조각은 모두 유한집합이다. 그러므로 $E_2$는 유한집합이고 $p_2$의 장수는 $n_2 = |E_2| = |\mathcal{S}|$이다. 또 $Y_2$는 공집합이 아닌 경로연결 공간이고 섬유 $h^{-1}(\{y\})$가 유한집합이므로 $h$의 장수 $m$이 정해지고, 장수의 (1)에 의해 모든 조각은 원소를 $m$개 가진다. 같은 항목의 (3)에 의해
$$
n_1 = |E_1| = |\mathcal{S}| \cdot m = n_2 m
$$
이다.

**2.** $n_1$이 소수이면 $n_1 = n_2 m$에서 $n_2$와 $m$ 가운데 하나는 $1$이고 다른 하나는 $n_1 \ne 1$이다. 장수의 (3)의 (ii)에 의해 공집합이 아닌 경로연결 공간으로 가는 피복 사상이 위상동형사상인 것은 정확히 장수가 $1$일 때이다. $p_2$는 $X$로, $h$는 $Y_2$로 가는 피복 사상이므로, $p_2$와 $h$ 가운데 장수가 $1$인 것 하나만 위상동형사상이다.
:::

:::exercise[덮개 변환의 개수는 장수를 나눈다]
$p : Y \to X$가 피복 사상이고, $X$와 $Y$는 공집합이 아닌 경로연결 공간이며, $p$의 장수는 자연수 $n$이라 하자.

1. $|\operatorname{Deck}(p)|$는 $n$을 나눔을 보여라.
2. $n$이 소수이고 $p$에 항등함수가 아닌 덮개 변환이 있다고 하자. $p$의 한 섬유에 드는 모든 두 점 $y$, $y'$에 대하여 $d(y) = y'$인 덮개 변환 $d$가 있음을 보여라.
3. $n = 2$이고 $X$가 국소 경로연결이면 $|\operatorname{Deck}(p)| = 2$임을 보여라.
:::

:::solution
"변환의 ($n$)"은 [[deck-transformation|덮개 변환]]의 번호이다. $D = \operatorname{Deck}(p)$로 쓰고, $x \in X$ 위의 섬유를 $E_x$로 쓴다. $Y$는 경로연결이므로 연결이다([[path-connected-space|경로연결 공간]]의 (3)).

**1.** $x \in X$를 하나 잡자. $|E_x| = n$이다. 변환의 (3)에 의해 $D$는 유한군이다. 변환의 (1)에 의해 $D$는 $Y$에 $d \cdot y = d(y)$로 작용하고 $E_x$는 이 작용에서 불변이므로, $D$는 $E_x$에 작용한다([[group-action|군의 작용]]의 (5)).

$y \in E_x$의 안정자는 $d(y) = y$인 $d$ 전체인데, 변환의 (2)의 (ii)에 의해 그런 $d$는 항등함수뿐이다. [[orbit-stabilizer-theorem|궤도–안정자 정리]]의 (3)에 의해 $y$의 궤도의 원소는
$$
|D \cdot y| = |D|
$$
개이다. 궤도 전체는 $E_x$의 분할이고([[orbit-of-an-action|궤도]]의 (2)) 모든 궤도의 원소가 $|D|$개이므로, [[partition-into-equal-blocks|크기가 같은 조각으로 나눈 유한집합]]의 (4)에 의해 $|D|$는 $n$을 나눈다.

**2.** $|D| \ne 1$이고 1에 의해 $|D|$는 소수 $n$을 나누므로 $|D| = n$이다. $y$와 $y'$이 $E_x$의 점이면, 1에서 본 것처럼 $D \cdot y$는 원소가 $n$개인 $E_x$의 부분집합이고 $|E_x| = n$이므로 $D \cdot y = E_x$이다. 따라서 $d(y) = y'$인 $d \in D$가 있다.

**3.** $y_0 \in Y$, $x_0 = p(y_0)$이라 하고 $P = P_{y_0}$이라 하자. [[number-of-sheets|피복 사상의 장수]]의 (2)의 (i)에 의해 $\pi_1(X, x_0)$에서 $P$의 지표는 $2$이고, [[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]의 (3)에 의해 $P$는 정규부분군이다.

$E_{x_0}$의 다른 한 점을 $y_1$이라 하자. $Y$가 경로연결이므로 [[fundamental-group-acts-on-a-fiber|기본군이 섬유의 점을 옮긴다]]의 (3)의 (ii)에 의해 $y_1 = y_0 \cdot a$인 $a \in \pi_1(X, x_0)$이 있고, $a^{-1} P a = P$이다. 변환의 (5)의 (ii)에 의해 $d(y_0) = y_1$인 $d \in D$가 있다. $y_1 \ne y_0$이므로 $d$는 항등함수가 아니고 $|D| \ge 2$이다. 1에 의해 $|D|$는 $2$를 나누므로 $|D| = 2$이다.
:::

:::exercise[원환면에서 원으로 가는 함수의 들어올림]
$f : \mathbb{T} \times \mathbb{T} \to \mathbb{T}$가 연속이고 $f(1, 1) = 1$이라 하자. [[fundamental-group-of-torus|원환면의 기본군]]의 닫힌 연속 경로 $\eta_{1,0}$, $\eta_{0,1}$과 [[fundamental-group-of-circle|원의 기본군]]의 $\eta_k$에 대하여
$$
\begin{aligned}
f_*([\eta_{1,0}]) &= [\eta_a], \\
f_*([\eta_{0,1}]) &= [\eta_b]
\end{aligned}
$$
인 정수 $a$, $b$를 잡는다. $n$은 자연수이고 $q_n(z) = z^n$이다.

1. 모든 정수 $k$, $l$에서 $f_*([\eta_{k,l}]) = [\eta_{ak + bl}]$임을 보여라.
2. $q_n$을 통한 $f$의 들어올림이 있는 것은 정확히 $n \mid a$이고 $n \mid b$일 때임을 보여라. 있으면 몇 개인가?
3. $e : \mathbb{R} \to \mathbb{T}$를 통한 $f$의 들어올림이 있는 것은 정확히 $a = b = 0$일 때임을 보여라.
4. $g(1, 1) = 0$이고 모든 $(z, w)$에서
   $$
   f(z, w) = z^a w^b\, e(g(z, w))
   $$
   인 연속함수 $g : \mathbb{T} \times \mathbb{T} \to \mathbb{R}$가 정확히 하나 있음을 보여라.
:::

:::solution
"판정법의 ($n$)"은 [[lifting-criterion|들어올림 판정법]]의 번호이고, "원의 ($n$)", "원환면의 ($n$)"은 두 기본군 항목의 번호이다. $T = \mathbb{T} \times \mathbb{T}$로 쓰고, $\mu_n$은 [[roots-of-unity|1 의 n제곱근]] 전체의 집합이다. $T$는 [[torus|원환면]]의 (4)에 의해 경로연결이고 연결이며, [[orbit-space-examples|작용으로 얻는 피복의 예]]의 (1)의 (ii)에 의해 국소 경로연결이다.

**1.** 원환면의 (3)의 (iii)에 의해 $[\eta_{k,l}] = [\eta_{1,0}]^k [\eta_{0,1}]^l$이다. $f_*$는 준동형이므로([[induced-homomorphism|연속사상이 유도하는 준동형]]의 (2)) 원의 (4)에 의해
$$
\begin{aligned}
f_*([\eta_{k,l}]) &= [\eta_a]^k [\eta_b]^l \\
&= [\eta_{ak + bl}]
\end{aligned}
$$
이다.

**2.** 원환면의 (2)에 의해 $\pi_1(T, (1, 1))$의 원소는 모두 $[\eta_{k,l}]$ 꼴이므로, 1에 의해 $f_*$의 상은 $[\eta_{ak + bl}]$ 전체이다. $1$에서의 $(q_n)_*$의 상은 $\{[\eta_{nk}] : k \in \mathbb{Z}\}$이다([[number-of-sheets|피복 사상의 장수]]의 (4)의 (i)). 원의 (4)에 의해 첨자가 다르면 $[\eta_k]$도 다르므로, 앞의 상이 뒤의 상에 들어 있는 것은 모든 정수 $k$, $l$에서 $n \mid ak + bl$일 때이다. 이것은 정확히 $n \mid a$이고 $n \mid b$일 때이다($(k, l) = (1, 0)$, $(0, 1)$로 두면 한 방향이 나온다).

판정법의 (1)에 의해, $n \mid a$이고 $n \mid b$인 것은 정확히 $\tilde f(1, 1) = 1$인 들어올림 $\tilde f$가 있을 때이다. 한편 $\tilde f$가 아무 들어올림이면 $\zeta = \tilde f(1, 1)$은 $\zeta^n = f(1, 1) = 1$을 만족하고, 값이 $\zeta^{-1} \tilde f(z, w)$인 함수는 연속이며 $n$제곱하면 $f(z, w)$이므로 $(1, 1)$에서의 값이 $1$인 들어올림이다. 따라서 들어올림이 있는 것도 정확히 $n \mid a$이고 $n \mid b$일 때이다.

들어올림이 있으면, $(1, 1)$에서의 값이 $1$인 들어올림 $\tilde f$를 잡을 때 $\zeta \in \mu_n$마다 $\zeta \tilde f$가 $(1, 1)$에서의 값이 $\zeta$인 들어올림이고, [[uniqueness-of-lifts|들어올림의 유일성]]의 (2)에 의해 $(1, 1)$에서의 값이 $\zeta$인 들어올림은 하나뿐이다. $|\mu_n| = n$이므로(1 의 n제곱근의 (1)) 들어올림은 정확히 $n$개이다.

**3.** $\mathbb{R}$은 단일연결이므로 $0$에서의 $e_*$의 상은 $\{[\eta_0]\}$이다. 1에 의해 $f_*$의 상이 여기에 드는 것은 모든 $k$, $l$에서 $ak + bl = 0$일 때, 곧 $a = b = 0$일 때이다. 판정법의 (1)에 의해 이것은 정확히 $\tilde f(1, 1) = 0$인 들어올림 $\tilde f : T \to \mathbb{R}$가 있을 때이다. $\tilde f$가 아무 들어올림이면 $e(\tilde f(1, 1)) = 1$이므로 $\tilde f(1, 1)$은 정수이고, $\tilde f$에서 이 정수를 뺀 것은 $(1, 1)$에서의 값이 $0$인 들어올림이다([[exponential-covering-of-circle|e 는 피복 사상이다]]의 (2)). 따라서 들어올림이 있는 것은 정확히 $a = b = 0$일 때이다.

**4.** $h(z, w) = f(z, w)\, z^{-a} w^{-b}$로 두면 $h : T \to \mathbb{T}$는 연속이고 $h(1, 1) = 1$이다. $\eta_{1,0}(s) = (\eta_1(s), 1)$이므로
$$
(h \circ \eta_{1,0})(s) = (f \circ \eta_{1,0})(s)\, \eta_{-a}(s)
$$
이다. $f \circ \eta_{1,0}$은 $\eta_a$와 $\mathbb{T} \subseteq \mathbb{C} - \{0\}$에서 경로 호모토픽이므로 [[properties-of-winding-number|감는 수의 성질]]의 (2)의 (ii)에 의해 $0$에 관한 감는 수가 같다. 같은 항목의 (4)와 (5)의 (ii)에 의해
$$
\begin{aligned}
&W(h \circ \eta_{1,0}, 0) \\
&\quad = W(\eta_a, 0) + W(\eta_{-a}, 0) \\
&\quad = a - a = 0
\end{aligned}
$$
이다. $h_*([\eta_{1,0}]) = [\eta_c]$라 하면 같은 까닭으로 $c = W(h \circ \eta_{1,0}, 0) = 0$이다. 마찬가지로 $h_*([\eta_{0,1}]) = [\eta_0]$이다. 그러므로 $h$에 3을 쓰면, $h$의 들어올림 $g : T \to \mathbb{R}$로서 $g(1, 1) = 0$인 것이 있다. $e(g(z, w)) = h(z, w)$이므로 $f(z, w) = z^a w^b\, e(g(z, w))$이다.

이 등식을 만족하는 연속함수 $g$는 모두 $h$의 들어올림이므로, 들어올림의 유일성의 (2)에 의해 $g(1, 1) = 0$인 것은 하나뿐이다.
:::

:::exercise[구면에서 원으로 가는 홀함수]
$n$이 자연수이고 $n \ge 2$라 하자.

1. 모든 $x \in \mathbb{S}^n$에서 $f(-x) = -f(x)$인 연속함수 $f : \mathbb{S}^n \to \mathbb{T}$가 없음을 보여라. (힌트: $f(x)^2$은 [[orbit-space-examples|실사영공간]] $\mathbb{R}\mathrm{P}^n$ 위의 함수를 정한다.)
2. $g : \mathbb{S}^n \to \mathbb{C}$가 연속이면 $g(x) = g(-x)$인 $x \in \mathbb{S}^n$이 있음을 보여라.
3. $n = 1$이면 1의 결론이 거짓임을 보이고, 1의 증명에서 어느 단계가 쓸 수 없게 되는지 말하여라.
:::

:::solution
"예의 ($n$)"은 [[orbit-space-examples|작용으로 얻는 피복의 예]]의 번호이다. $r : \mathbb{S}^n \to \mathbb{R}\mathrm{P}^n$을 표준 몫사상, 곧 $r(x) = \{x, -x\}$인 함수라 하자.

**1.** 그런 $f$가 있다고 하자.

*제곱을 실사영공간으로 옮기기.* $f(-x)^2 = f(x)^2$이므로 [[universal-property-of-quotient-maps|몫사상의 보편 성질]]의 (2)에 의해 모든 $x$에서 $F(r(x)) = f(x)^2$인 연속함수 $F : \mathbb{R}\mathrm{P}^n \to \mathbb{T}$가 있다.

*$F$를 $e$로 들어올리기.* $u_0 \in \mathbb{R}\mathrm{P}^n$을 하나 잡고 $z_0 = F(u_0)$이라 하자. 예의 (3)의 (iii)에 의해 $\pi_1(\mathbb{R}\mathrm{P}^n, u_0)$은 $\{1, -1\}$과 동형이므로 그 모든 원소 $a$에서 $a^2$은 항등원이다. $F_*$는 준동형이므로 $F_*(a)^2$은 $\pi_1(\mathbb{T}, z_0)$의 항등원이다. $\pi_1(\mathbb{T}, z_0) \cong \mathbb{Z}$이고([[fundamental-group-of-circle|원의 기본군]]의 (6)) $2m = 0$인 정수 $m$은 $0$뿐이므로 $F_*(a)$는 항등원이다. 곧 $F_*$의 상은 항등원 하나이고, $e(t_0) = z_0$인 실수 $t_0$에서의 $e_*$의 상에 들어 있다. 예의 (3)의 (ii)에 의해 $\mathbb{R}\mathrm{P}^n$은 경로연결이고 국소 경로연결이므로, [[lifting-criterion|들어올림 판정법]]의 (1)에 의해 $e \circ G = F$인 연속함수 $G : \mathbb{R}\mathrm{P}^n \to \mathbb{R}$가 있다.

*$f$와 견주기.* $k(x) = e\bigl(G(r(x))/2\bigr)$로 $k : \mathbb{S}^n \to \mathbb{T}$를 정하면 $k$는 연속이고
$$
k(x)^2 = e\bigl(G(r(x))\bigr) = f(x)^2
$$
이다. 따라서 $u(x) = f(x)/k(x)$는 연속이고 값이 $1$이나 $-1$이다. $\mathbb{S}^n$은 [[sphere-is-simply-connected|구면 𝕊ⁿ (n ≥ 2) 은 단일연결이다]]의 (1)에 의해 경로연결이고 따라서 연결이므로, $u(x) = 1$인 $x$ 전체는 열린집합이면서 닫힌집합이어서 $\emptyset$이거나 $\mathbb{S}^n$이다([[connected-space|연결공간]]의 (1)). 곧 $u$는 상수이다. 그 값을 $\varepsilon$이라 하면 $r(-x) = r(x)$이므로
$$
\begin{aligned}
f(-x) &= \varepsilon k(-x) \\
&= \varepsilon k(x) = f(x)
\end{aligned}
$$
이다. 가정에서 $f(-x) = -f(x)$이므로 $f(x) = 0$인데, 이것은 $|f(x)| = 1$과 어긋난다.

**2.** 그런 $x$가 없다고 하자. 그러면 모든 $x$에서 $g(x) - g(-x) \ne 0$이므로
$$
f(x) = \frac{g(x) - g(-x)}{|g(x) - g(-x)|}
$$
로 연속함수 $f : \mathbb{S}^n \to \mathbb{T}$가 정해진다([[continuity-of-complex-operations|복소수 연산의 연속]]의 (3), (4). $x$를 $-x$로 보내는 함수는 예의 (3)의 (i)에 의해 연속이다). $x$와 $-x$를 바꾸면 분자의 부호만 바뀌므로 $f(-x) = -f(x)$이다. 이것은 1과 어긋난다.

**3.** [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 $\varpi$, 곧 $\varpi(x) = x_1 + x_2 i$인 함수를 $\mathbb{S}^1$에서 $\mathbb{T}$로의 함수로 본 것은 연속이고([[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (5)) $\varpi(-x) = -\varpi(x)$이다. 그래서 $n = 1$이면 1의 결론은 거짓이다.

쓸 수 없게 되는 것은 $F_*$의 상이 항등원 하나라는 단계이다. 예의 (3)의 (iv)에 의해 $\mathbb{R}\mathrm{P}^1$의 기본군은 $\mathbb{Z}$와 동형이므로 $a^2$이 항등원이라고 할 수 없다. 실제로 $f = \varpi$일 때의 $F$는 $e$를 통한 들어올림이 없다. 있다면 1의 나머지 증명이 그대로 통해 $\varpi(-x) = \varpi(x)$가 되기 때문이다.
:::
