---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-08
---

:::exercise[원점을 돌지 않는 원을 도는 닫힌 연속 경로]
$S = \mathbb{C} - \{0\}$에 $\mathbb{C}$의 거리위상의 부분공간 위상을 준다. 함수 $e$, $e_0$은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이다. $s \in [0, 1]$에서의 값이 각각
$$
\begin{gathered}
\gamma(s) = 2 - e(s), \\
\gamma'(s) = 2 + e(s)
\end{gathered}
$$
인 두 함수 $\gamma$, $\gamma' : [0, 1] \to S$와, $t \in [0, 1]$에서의 값이 $1 + 2t$인 함수 $\sigma : [0, 1] \to S$를 둔다.

1. 모든 $s$에서 $\operatorname{Re} \gamma(s) \ge 1$이고 $\operatorname{Re} \gamma'(s) \ge 1$임을 보여라. 특히 $\gamma$, $\gamma'$의 값은 $S$에 든다.
2. $\gamma$가 $1$에서의 $S$의 닫힌 연속 경로이고 $[\gamma]$가 $\pi_1(S, 1)$의 항등원임을 보여라.
3. $\sigma$가 $1$에서 $3$으로 가는 $S$의 연속 경로이고 $\beta_\sigma([\gamma]) = [\gamma']$임을 보여라.
:::

:::solution
연속 경로는 [[continuous-path|연속 경로]]의, 경로 호모토피와 경로류는 [[path-homotopy|경로 호모토피]]의, 기본군과 닫힌 연속 경로는 [[fundamental-group|기본군]]의, $\beta_\sigma$는 [[change-of-base-point|밑점 바꾸기]]의 것이다. 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이다. 아래에서 "원 항목"은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]을 가리킨다.

**1.** 원 항목의 (1)의 (i)에 의해 $e(s) \in \mathbb{T}$, 곧 $|e(s)| = 1$이고, [[modulus-of-complex-number|복소수의 절댓값]]의 (6)에 의해 $|\operatorname{Re} e(s)| \le 1$이다. 따라서
$$
\begin{aligned}
\operatorname{Re} \gamma(s) &= 2 - \operatorname{Re} e(s) \ge 1, \\
\operatorname{Re} \gamma'(s) &= 2 + \operatorname{Re} e(s) \ge 1
\end{aligned}
$$
이다. $\operatorname{Re} 0 = 0$이므로 $\gamma(s) \ne 0$, $\gamma'(s) \ne 0$이다.

**2.** 원 항목의 (1)의 (i)에 의해 $e_0 : [0, 1] \to \mathbb{T}$는 연속이고, [[subspace-and-continuity|부분공간과 연속]]의 (3)의 (i)에 의해 공역을 $\mathbb{C}$로 키워도 연속이다. [[continuity-of-complex-operations|복소수 연산의 연속]]의 (2), (3)에 의해 $s$를 $2 - e(s)$로 보내는 함수 $[0, 1] \to \mathbb{C}$는 연속이고, 1에 의해 값이 $S$에 들므로 부분공간과 연속 항목의 (3)의 (i)에 의해 $\gamma : [0, 1] \to S$는 연속이다. 원 항목의 (1)의 (ii)에 의해 $e(0) = e(1) = 1$이므로 $\gamma(0) = \gamma(1) = 1$이다. 따라서 $\gamma$는 $1$에서의 $S$의 닫힌 연속 경로이다. 같은 방식으로 $\gamma'$은 $3$에서의 $S$의 닫힌 연속 경로이다.

$c$를 $1$의 상수 연속 경로라 하자. $s$, $t \in [0, 1]$이면
$$
\begin{aligned}
&\operatorname{Re}\bigl((1 - t)\gamma(s) + t\,c(s)\bigr) \\
&= (1 - t)\operatorname{Re}\gamma(s) + t \\
&\ge (1 - t) + t = 1
\end{aligned}
$$
이므로 $(1 - t)\gamma(s) + t\,c(s) \in S$이다. 경로 호모토피 항목의 (2)에 의해 $\gamma$는 $S$에서 $c$와 경로 호모토픽이고, [[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의 (5)의 (ii)에 의해 $[\gamma] = [c]$이다. 기본군 항목의 (3)에 의해 $[c]$는 $\pi_1(S, 1)$의 항등원이다.

**3.** [[homeomorphism-examples|위상동형사상의 예]]의 (1)에 의해 $t$를 $1 + 2t$로 보내는 함수 $\mathbb{R} \to \mathbb{R}$는 연속이고, 부분공간과 연속 항목의 (2)에 의해 $[0, 1]$로 제한해도 연속이다. 복소수 연산의 연속 항목의 (2)의 $\iota$와 합성하면 $\sigma$는 $[0, 1]$에서 $\mathbb{C}$로의 연속함수이고([[composition-of-continuous-maps|연속함수의 합성]]의 (1)), $1 + 2t \ge 1 > 0$이므로 값이 $S$에 들어 부분공간과 연속 항목의 (3)의 (i)에 의해 $\sigma : [0, 1] \to S$는 연속이다. $\sigma(0) = 1$, $\sigma(1) = 3$이다.

2의 마지막 문단을 $\gamma'$과 $3$의 상수 연속 경로 $c'$에 그대로 쓰면($\operatorname{Re} \gamma'(s) \ge 1$을 쓴다) $[\gamma'] = [c']$이고, 이것은 $\pi_1(S, 3)$의 항등원이다. 밑점 바꾸기 항목의 (2)에 의해 $\beta_\sigma : \pi_1(S, 1) \to \pi_1(S, 3)$은 준동형이므로 항등원을 항등원으로 보낸다. 2에 의해 $[\gamma]$는 $\pi_1(S, 1)$의 항등원이므로
$$
\beta_\sigma([\gamma]) = [c'] = [\gamma']
$$
이다.
:::

:::exercise[원 위의 제곱 사상과 세제곱 사상이 유도하는 준동형]
원 $\mathbb{T}$와 그 곱은 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것이고, 함수 $e$, $e_0$은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이다. $z \in \mathbb{T}$에서의 값이 각각 $z^2$, $z^3$, $z^6$인 함수를 $f$, $g$, $h : \mathbb{T} \to \mathbb{T}$로 둔다. $\pi_1(\mathbb{T}, 1)$의 원소 $a$와 양의 정수 $n$에 대하여 $a^n$은 군 $\pi_1(\mathbb{T}, 1)$에서의 거듭제곱이다.

1. $f$, $g$, $h$가 연속이고 $f(1) = g(1) = h(1) = 1$임을 보이고, $f \circ e_0 = e_0 \ast e_0$임을 보여라. 따라서 $f_*([e_0]) = [e_0]^2$이다.
2. $g_*([e_0]) = [e_0]^3$임을 보여라.
3. $h_*([e_0]) = [e_0]^6$임을 보여라.
:::

:::solution
연속 경로, $\ast$는 [[continuous-path|연속 경로]]의, 경로 호모토피와 경로류는 [[path-homotopy|경로 호모토피]]의, 기본군은 [[fundamental-group|기본군]]의, 유도 준동형 $f_*$는 [[induced-homomorphism|유도 준동형]]의 것이다. 아래에서 "원 (1)"은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 번호이다. 원 (1)의 (i)에 의해 $e : \mathbb{R} \to \mathbb{T}$와 $e_0$은 연속이고, 원 (1)의 (ii)에 의해 $e(0) = e(1) = 1$이므로 $e_0$은 $1$에서의 닫힌 연속 경로이다.

**준비.** 실수 $a$, $b$에 대하여 $2\pi i(a + b) = 2\pi i a + 2\pi i b$이므로 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1)에 의해 $e(a + b) = e(a)\,e(b)$이다. 따라서 $e(2s) = e(s)^2$, $e(3s) = e(s)^3$, $e(6s) = e(s)^6$이다.

**1.** [[continuity-of-complex-operations|복소수 연산의 연속]]의 (2), (3)에 의해 $z$를 $z^2$, $z^3$, $z^6$으로 보내는 함수 $\mathbb{C} \to \mathbb{C}$는 연속이다. 원 $\mathbb{T}$의 매개화 항목의 (1)에 의해 $\mathbb{T}$는 곱셈에 대한 부분군이므로 $z \in \mathbb{T}$이면 $z^2$, $z^3$, $z^6 \in \mathbb{T}$이다. [[subspace-and-continuity|부분공간과 연속]]의 (2)와 (3)의 (i)에 의해 정의역을 $\mathbb{T}$로 제한하고 공역을 $\mathbb{T}$로 줄인 $f$, $g$, $h$는 연속이다. $1^2 = 1^3 = 1^6 = 1$이다.

$s \in [0, 1]$이면 준비에 의해 $(f \circ e_0)(s) = e(s)^2 = e(2s)$이다. 한편 연속 경로 항목의 (3)에 의해 $s \le \tfrac{1}{2}$이면 $(e_0 \ast e_0)(s) = e(2s)$이고, $s \ge \tfrac{1}{2}$이면 $(e_0 \ast e_0)(s) = e(2s - 1)$이며 원 (1)의 (ii)에 의해 $e(2s - 1) = e(2s)$이다. 따라서 $f \circ e_0 = e_0 \ast e_0$이다. 유도 준동형의 정의와 기본군 항목의 (2)에 의해
$$
\begin{aligned}
f_*([e_0]) &= [f \circ e_0] = [e_0 \ast e_0] \\
&= [e_0][e_0] = [e_0]^2
\end{aligned}
$$
이다.

**2.** [[homeomorphism-examples|위상동형사상의 예]]의 (1)과 [[subspace-and-continuity|부분공간과 연속]]의 (2)에 의해, $v \in [0, 1]$에서의 값이 $2v$, $2 + v$, $3v$인 세 함수 $\alpha$, $\beta$, $\lambda : [0, 1] \to \mathbb{R}$는 $\mathbb{R}$의 연속 경로이다. $\alpha$는 $0$에서 $2$로, $\beta$는 $2$에서 $3$으로, $\lambda$는 $0$에서 $3$으로 간다. $\alpha(1) = \beta(0)$이므로 연속 경로 항목의 (3)에 의해 $\alpha \ast \beta$는 $0$에서 $3$으로 가는 $\mathbb{R}$의 연속 경로이다.

연속 경로 항목의 (4)를 연속함수 $e : \mathbb{R} \to \mathbb{T}$에 쓰면 $e \circ (\alpha \ast \beta) = (e \circ \alpha) \ast (e \circ \beta)$이다. 1의 계산에 의해 $(e \circ \alpha)(v) = e(2v) = (e_0 \ast e_0)(v)$이고, 원 (1)의 (ii)에 의해 $(e \circ \beta)(v) = e(2 + v) = e(v) = e_0(v)$이다. 따라서
$$
e \circ (\alpha \ast \beta) = (e_0 \ast e_0) \ast e_0
$$
이다. 또 준비에 의해 $(g \circ e_0)(s) = e(s)^3 = e(3s) = (e \circ \lambda)(s)$이므로 $g \circ e_0 = e \circ \lambda$이다.

$\lambda$와 $\alpha \ast \beta$는 $0$에서 $3$으로 가는 $\mathbb{R}$의 연속 경로이므로, 경로 호모토피 항목의 (2)의 (i)에 의해 $\mathbb{R}$에서 경로 호모토픽이다. 같은 항목의 (3)을 $e$에 쓰면 $e \circ \lambda$는 $\mathbb{T}$에서 $e \circ (\alpha \ast \beta)$와 경로 호모토픽이다. 따라서 기본군 항목의 (1), (2)에 의해
$$
\begin{aligned}
g_*([e_0]) &= [e \circ \lambda] = [(e_0 \ast e_0) \ast e_0] \\
&= \bigl([e_0][e_0]\bigr)[e_0] = [e_0]^3
\end{aligned}
$$
이다.

**3.** 모든 $z \in \mathbb{T}$에서 $(g \circ f)(z) = (z^2)^3 = z^6 = h(z)$이므로 $h = g \circ f$이다. $f(1) = 1$이므로 유도 준동형 항목의 (3)에 의해 $h_* = g_* \circ f_*$이고, 1, 2와 같은 항목의 (2)에 의해
$$
\begin{aligned}
h_*([e_0]) &= g_*\bigl([e_0][e_0]\bigr) \\
&= g_*([e_0])\,g_*([e_0]) \\
&= [e_0]^3 [e_0]^3 = [e_0]^6
\end{aligned}
$$
이다.
:::

:::exercise[경로 성분의 기본군]
$X$가 위상공간이고 $x_0 \in X$이며, $C$가 $x_0$을 포함하는 $X$의 경로 성분이라 하자. $C$에 부분공간 위상을 주고 $j : C \to X$를 포함함수라 한다.

1. $x_0$에서의 $j_* : \pi_1(C, x_0) \to \pi_1(X, x_0)$이 전사임을 보여라.
2. $j_*$가 단사임을 보여라. 따라서 $\pi_1(C, x_0) \cong \pi_1(X, x_0)$이다.
:::

:::solution
경로 성분은 [[path-component|경로 성분]]의, 연속 경로는 [[continuous-path|연속 경로]]의, 경로 호모토피는 [[path-homotopy|경로 호모토피]]의, 기본군은 [[fundamental-group|기본군]]의, 유도 준동형은 [[induced-homomorphism|유도 준동형]]의 것이다. [[subspace-and-continuity|부분공간과 연속]]의 (1)의 (i)에 의해 $j$는 연속이고, 유도 준동형 항목의 (2)에 의해 $j_*$는 준동형이다. 경로 성분 항목의 (4)에 의해 $x_0 \in C$이다.

**1.** $b \in \pi_1(X, x_0)$이고 $\gamma \in b$라 하자. 기본군 항목의 (1)에 의해 $\gamma$는 $x_0$에서의 $X$의 닫힌 연속 경로이고 $b = [\gamma]$이다. $\gamma(0) = x_0$이므로 경로 성분 항목의 (4)에 의해 $\gamma$의 상은 $C$의 부분집합이고, 연속 경로 항목의 (5)에 의해 같은 집합 $\gamma$는 $C$의 연속 경로이며 시작점과 끝점은 $x_0$이다. 이것을 $\gamma_C$로 쓰면 $j \circ \gamma_C = \gamma$이므로 $j_*([\gamma_C]) = [\gamma] = b$이다.

**2.** $a$, $a' \in \pi_1(C, x_0)$이고 $j_*(a) = j_*(a')$이라 하자. $\gamma \in a$, $\delta \in a'$이라 하면 $j \circ \gamma$와 $j \circ \delta$는 값이 $\gamma$, $\delta$와 같은 $X$의 닫힌 연속 경로이고, 기본군 항목의 (1)에 의해 $X$에서 경로 호모토픽이다. $F : [0, 1] \times [0, 1] \to X$를 $j \circ \gamma$에서 $j \circ \delta$로의 경로 호모토피라 하자.

$F$의 값이 모두 $C$에 든다는 것을 보인다. $(s, t) \in [0, 1] \times [0, 1]$을 고정하고, $u \in [0, 1]$에서의 값이 $(us, t)$인 함수 $\mu : [0, 1] \to [0, 1] \times [0, 1]$을 둔다. $0 \le us \le 1$이다. [[homeomorphism-examples|위상동형사상의 예]]의 (1)과 [[continuous-map|위상공간 사이의 연속함수]]의 (2)에 의해 $u$를 $us$로 보내는 함수와 $u$를 $t$로 보내는 함수 $[0, 1] \to [0, 1]$은 연속이므로($s = 0$이면 앞의 것도 상수함수이다), [[maps-into-a-product|곱공간으로 가는 사상]]의 (4)의 (i)에 의해 $\mu$는 연속이다. [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $F \circ \mu$는 $X$의 연속 경로이고, 경로 호모토피의 조건 (ii)에 의해 $(F \circ \mu)(0) = F(0, t) = x_0$, $(F \circ \mu)(1) = F(s, t)$이다. 경로 성분 항목의 (4)에 의해 $F(s, t) \in C$이다.

경로 호모토피 항목의 (4)를 부분집합 $C$에 쓰면, $F$를 $C$로의 함수로 본 것은 $C$에서 $\gamma$에서 $\delta$로의 경로 호모토피이다. 기본군 항목의 (1)에 의해 $a = [\gamma] = [\delta] = a'$이다. 따라서 $j_*$는 단사이다.

1, 2에 의해 $j_*$는 전단사인 준동형, 곧 동형사상이고 $\pi_1(C, x_0) \cong \pi_1(X, x_0)$이다.
:::

:::exercise[밑점을 옮겨도 그대로인 성질]
$X$가 위상공간이고 $\alpha$가 $x_0$에서 $x_1$로 가는 $X$의 연속 경로라 하자.

1. $\pi_1(X, x_0)$이 아벨군이면 $\pi_1(X, x_1)$도 아벨군임을 보여라.
2. $X$가 단일연결 공간이고 $\alpha'$도 $x_0$에서 $x_1$로 가는 $X$의 연속 경로이면 $\beta_\alpha = \beta_{\alpha'}$임을 보여라.
:::

:::solution
기본군은 [[fundamental-group|기본군]]의, $\beta_\alpha$는 [[change-of-base-point|밑점 바꾸기]]의, 단일연결 공간은 [[simply-connected-space|단일연결 공간]]의 것이다.

**1.** $b$, $b' \in \pi_1(X, x_1)$이라 하자. 밑점 바꾸기 항목의 (3)에 의해 $\beta_\alpha$는 동형사상, 특히 전사이므로 $\beta_\alpha(a) = b$, $\beta_\alpha(a') = b'$인 $a$, $a' \in \pi_1(X, x_0)$이 있다. 같은 항목의 (2)에 의해 $\beta_\alpha$는 준동형이고 $aa' = a'a$이므로
$$
\begin{aligned}
bb' &= \beta_\alpha(a)\,\beta_\alpha(a') = \beta_\alpha(aa') \\
&= \beta_\alpha(a'a) = b'b
\end{aligned}
$$
이다. 따라서 $\pi_1(X, x_1)$은 아벨군이다.

**2.** 단일연결 공간 항목의 (2)의 (b)에 의해 $\alpha$는 $\alpha'$과 경로 호모토픽이다. 밑점 바꾸기 항목의 (4)에 의해 $\beta_{\alpha'} = \beta_\alpha$이다.
:::

:::exercise[단일연결 공간을 거쳐 가는 함수]
$X$, $Y$가 위상공간이고 $S$가 단일연결 공간이며, $u : X \to S$와 $v : S \to Y$가 연속이라 하자.

1. 모든 $x_0 \in X$에서 $x_0$에서의 $(v \circ u)_*$가 자명한 준동형임을 보여라.
2. 함수 $e$, $e_0$은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이다. $z \in \mathbb{T}$에서의 값이 $e\bigl(\tfrac{1}{2}\operatorname{Re} z\bigr)$인 함수 $w : \mathbb{T} \to \mathbb{T}$가 상수함수가 아니고, $1$에서의 $w_* : \pi_1(\mathbb{T}, 1) \to \pi_1(\mathbb{T}, w(1))$이 자명한 준동형임을 보여라. 특히 $w \circ e_0$은 $w(1)$의 상수 연속 경로와 $\mathbb{T}$에서 경로 호모토픽이다.
:::

:::solution
기본군은 [[fundamental-group|기본군]]의, 유도 준동형은 [[induced-homomorphism|유도 준동형]]의, 단일연결 공간은 [[simply-connected-space|단일연결 공간]]의 것이다. 아래에서 "원 항목"은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]을 가리킨다.

**1.** 단일연결 공간의 정의 (ii)에 의해 $\pi_1(S, u(x_0))$의 원소는 하나뿐이고, 그것은 기본군 항목의 (3)에 의해 항등원 $[c]$이다($c$는 $u(x_0)$의 상수 연속 경로). 유도 준동형 항목의 (3)에 의해 $(v \circ u)_* = v_* \circ u_*$이다. $a \in \pi_1(X, x_0)$이면 $u_*(a) = [c]$이고, 유도 준동형 항목의 (2)에 의해 $v_*$는 준동형이므로 항등원을 항등원으로 보낸다. 따라서 $(v \circ u)_*(a)$는 $\pi_1(Y, v(u(x_0)))$의 항등원이다.

**2.** [[continuity-of-complex-operations|복소수 연산의 연속]]의 (2)에 의해 $z$를 $\operatorname{Re} z$로 보내는 함수 $\mathbb{C} \to \mathbb{R}$는 연속이고, [[homeomorphism-examples|위상동형사상의 예]]의 (1)에 의해 $x$를 $\tfrac{1}{2}x$로 보내는 함수 $\mathbb{R} \to \mathbb{R}$도 연속이다. [[composition-of-continuous-maps|연속함수의 합성]]의 (1)과 [[subspace-and-continuity|부분공간과 연속]]의 (2)에 의해 $z \in \mathbb{T}$에서의 값이 $\tfrac{1}{2}\operatorname{Re} z$인 함수 $u : \mathbb{T} \to \mathbb{R}$는 연속이다. 원 항목의 (1)의 (i)에 의해 $e : \mathbb{R} \to \mathbb{T}$는 연속이고 $w = e \circ u$이다. 단일연결 공간 항목의 (4)의 (iii)에 의해 $\mathbb{R}$은 단일연결 공간이므로, 1을 $X = \mathbb{T}$, $S = \mathbb{R}$, $v = e$로 쓰면 $1$에서의 $w_*$는 자명한 준동형이다.

$w$가 상수함수가 아님을 본다. $\operatorname{Re} 1 = 1$이고 $\operatorname{Re} i = 0$이므로 $w(1) = e(\tfrac{1}{2})$, $w(i) = e(0)$이다. 원 항목의 (1)의 (ii)에 의해 $e(\tfrac{1}{2}) = e(0)$인 것은 정확히 $\tfrac{1}{2} - 0 \in \mathbb{Z}$일 때인데 $\tfrac{1}{2}$은 정수가 아니므로 $w(1) \ne w(i)$이다. 따라서 $w$는 상수함수가 아니다.

원 항목의 (1)의 (ii)에 의해 $e(0) = e(1) = 1$이므로 $e_0$은 $1$에서의 닫힌 연속 경로이다. $w_*$가 자명하므로 $w_*([e_0]) = [w \circ e_0]$는 $w(1)$의 상수 연속 경로 $c$의 경로류 $[c]$이고, 기본군 항목의 (1)에 의해 $w \circ e_0$은 $\mathbb{T}$에서 $c$와 경로 호모토픽이다.
:::

:::exercise[유도 준동형이 같지만 호모토픽이 아닌 두 함수]
$D = \{0, 1\}$에 이산위상을 준다. $D$ 위의 항등함수를 $f = i_D$, 모든 값이 $0$인 함수 $D \to D$를 $g$라 하자.

1. $f(0) = g(0)$이고, $0$에서의 $f_*$와 $g_*$가 같은 함수 $\pi_1(D, 0) \to \pi_1(D, 0)$임을 보여라.
2. $f$는 $g$와 호모토픽이 아님을 보여라. 곧 [[homotopic-maps-and-induced-homomorphisms|호모토픽한 사상의 유도 준동형]]의 (3)의 결론에서 그 가정으로 거꾸로 갈 수는 없다.
:::

:::solution
호모토픽은 [[homotopy-of-maps|연속사상의 호모토피]]의, 기본군은 [[fundamental-group|기본군]]의, 유도 준동형은 [[induced-homomorphism|유도 준동형]]의 것이다. [[continuous-map|위상공간 사이의 연속함수]]의 (1), (2)에 의해 $f$와 $g$는 연속이다.

**1.** $f(0) = 0 = g(0)$이다. [[fundamental-group-examples|기본군의 예]]의 (1)에 의해 이산위상을 준 $D$에서 $\pi_1(D, 0)$의 원소는 $0$의 상수 연속 경로의 경로류 $[c]$ 하나뿐이다. $f_*$와 $g_*$는 둘 다 정의역이 $\pi_1(D, 0) = \{[c]\}$이고 공역이 $\pi_1(D, 0) = \{[c]\}$인 함수이므로, 둘 다 $[c]$를 $[c]$로 보낸다. 따라서 $f_* = g_*$이다.

**2.** [[totally-disconnected-space|완전 비연결 공간]]의 (3)에 의해 $D$는 완전 비연결이고, 연속사상의 호모토피 항목의 (8)에 의해 $f$가 $g$와 호모토픽인 것은 정확히 $f = g$일 때이다. $f(1) = 1 \ne 0 = g(1)$이므로 $f \ne g$이고, $f$는 $g$와 호모토픽이 아니다.

호모토픽한 사상의 유도 준동형 항목의 (3)은 "밑점을 움직이지 않는 호모토피가 있으면 $f_* = g_*$"라고 말한다. 이 예에서는 $f(0) = g(0)$이고 $f_* = g_*$이지만 $f$에서 $g$로의 호모토피 자체가 없다.
:::
