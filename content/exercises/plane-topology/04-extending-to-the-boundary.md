---
written_by: Claude
status: reviewed
added: 2026-12-29
---

:::exercise[경계점 가까이로 옮긴 세로 선분]
$\zeta \in \mathbb{T}$라 하고 [[length-area-estimate|길이와 넓이의 어림]]의 (3)의 $E_\zeta : \operatorname{Strip}(0, \pi) \to \mathbb{D}$를 생각하자.

1. $0 < \theta < \pi$인 모든 실수 $\theta$에서
   $$
   E_\zeta(i\theta) = \frac{\cos\theta}{1 + \sin\theta}\,i\zeta
   $$
   임을 보이고, $\{E_\zeta(i\theta) : 0 < \theta < \pi\}$를 구하라.
2. $u = -\ln 3$에서의 아래쪽 끝 극한 $\zeta_-$와 위쪽 끝 극한 $\zeta_+$를 구하고 $|\zeta_- - \zeta_+|$를 구하라.
3. $h = E_\zeta$라 하자. $0 < \eta < \pi/2$인 모든 $\eta$에서 $\ell_\eta(-\ln 3) \le M$이면 $M \ge \tfrac{6}{5}$임을 보여라.
4. $h = E_\zeta$에 같은 항목의 (1)을 써서, $0 < \eta < \pi/2$인 모든 $\eta$에서 $\ell_\eta(u) \le \tfrac{1}{10}$인 $u \in [a, 0]$이 있다고 말할 수 있는 실수 $a < 0$을 하나 구하라.
:::

:::solution
**1.** $w = \exp(i\theta)$로 두면 $|w| = 1$이고 $E_\zeta(i\theta) = \zeta\dfrac{i - w}{i + w}$이다. 분모의 켤레 $-i + \overline{w}$를 곱하면
$$
\begin{aligned}
(i - w)(-i + \overline{w}) &= 1 + i\overline{w} + iw - 1 \\
&= 2i\cos\theta, \\
|i + w|^2 &= 1 + 2\sin\theta + 1 \\
&= 2(1 + \sin\theta)
\end{aligned}
$$
이므로 식이 나온다. $0 < \theta < \pi$에서 $\sin\theta > 0$이므로 분모는 $0$이 아니다. $k(\theta) = \dfrac{\cos\theta}{1 + \sin\theta}$로 두면 $[0, \pi]$에서 $k$는 연속이고 $k(0) = 1$, $k(\pi) = -1$이며
$$
\begin{aligned}
k'(\theta) &= \frac{-\sin\theta(1 + \sin\theta) - \cos^2\theta}{(1 + \sin\theta)^2} \\
&= -\frac{1}{1 + \sin\theta} < 0
\end{aligned}
$$
이다. 따라서 $k$는 순감소하고 $(0, \pi)$에서의 값 전체는 $(-1, 1)$이다. 구하는 집합은 $\{s\,i\zeta : -1 < s < 1\}$, 곧 $-i\zeta$와 $i\zeta$를 잇는 선분에서 양 끝을 뺀 것이다.

**2.** 길이와 넓이의 어림의 (3)의 (iii)에 의해 $\exp(u) = \tfrac{1}{3}$일 때
$$
\begin{aligned}
\zeta_- &= -\zeta\,\frac{\frac{1}{3} - i}{\frac{1}{3} + i} = -\zeta\,\frac{1 - 3i}{1 + 3i} \\
&= -\zeta\,\frac{(1 - 3i)^2}{10} = \frac{4 + 3i}{5}\,\zeta, \\
\zeta_+ &= -\zeta\,\frac{-\frac{1}{3} - i}{-\frac{1}{3} + i} = -\zeta\,\frac{1 + 3i}{1 - 3i} \\
&= -\zeta\,\frac{(1 + 3i)^2}{10} = \frac{4 - 3i}{5}\,\zeta
\end{aligned}
$$
이다. 따라서 $|\zeta_- - \zeta_+| = \bigl|\tfrac{6}{5}i\zeta\bigr| = \tfrac{6}{5}$이다.

**3.** (3)의 (iii)에 의해 $\zeta_-$와 $\zeta_+$는 $h = E_\zeta$의 $u = -\ln 3$에서의 아래쪽 끝 극한과 위쪽 끝 극한이다. (2)에 의해 두 끝 극한 사이의 거리는 $M$ 이하이므로 $\tfrac{6}{5} \le M$이다.

**4.** $E_\zeta$의 값은 $\mathbb{D} \subseteq C(0, 1)$에 들므로 (1)을 $b = 0$, $R = 1$, $a' = 0$에 쓴다. 그러면 모든 $\eta$에서 $\ell_\eta(u) \le \dfrac{\pi}{\sqrt{-a}}$인 $u \in [a, 0]$이 있다. $\dfrac{\pi}{\sqrt{-a}} \le \dfrac{1}{10}$인 것은 정확히 $-a \ge 100\pi^2$일 때이므로 $a = -100\pi^2$으로 잡으면 된다.
:::

:::exercise[한 점과 한 경계점으로 정해지는 연장]
$\mathcal{J}$가 단순 닫힌 곡선이고 $c \in \operatorname{ins}(\mathcal{J})$, $p \in \mathcal{J}$라 하자.

1. 위상동형사상 $F : C(0, 1) \to \operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$로서 $\mathbb{D}$로 제한한 것이 $\mathbb{D}$에서 $\operatorname{ins}(\mathcal{J})$로의 쌍정칙 함수이고 $F(0) = c$, $F(1) = p$인 것이 정확히 하나 있음을 보여라.
2. $\mathcal{J} = \mathbb{T}$, $c = \tfrac{1}{2}$, $p = -1$일 때 $F$를 구하라.
:::

:::solution
$a \in \mathbb{D}$에 대한 $\varphi_a$는 [[disk-automorphisms|단위 원판의 쌍정칙 자기동형]]의 것이다.

**1.** *있다.* [[inside-of-a-simple-closed-curve|안쪽은 원판과 위상동형이다]]의 (1)에 의해 쌍정칙 함수 $f : \mathbb{D} \to \operatorname{ins}(\mathcal{J})$가 있다. $b = f^{-1}(c)$로 두면 $\varphi_{-b}$는 $\mathbb{D}$의 쌍정칙 자기동형이고 $\varphi_{-b}(0) = b$이므로(자기동형 항목의 (1)), $f_0 = f \circ \varphi_{-b}$는 $f_0(0) = c$인 쌍정칙 함수이다. [[caratheodory-extension-theorem|카라테오도리의 연장 정리]]의 (1)에 의해 $f_0$의 경계까지의 연속 연장 $F_0$은 $C(0, 1)$에서 $\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$로의 위상동형사상이고 $\mathbb{T}$를 $\mathcal{J}$로 옮긴다. $F_0(\lambda) = p$인 $\lambda \in \mathbb{T}$를 잡고 $F(z) = F_0(\lambda z)$로 두면 $F$는 모든 조건을 만족한다.

*하나뿐이다.* $F_1$과 $F_2$가 조건을 만족한다고 하자. $k = F_2^{-1} \circ F_1$은 $C(0, 1)$에서 $C(0, 1)$로의 위상동형사상이고, $\mathbb{D}$로 제한하면 $k(0) = 0$인 $\mathbb{D}$의 쌍정칙 자기동형이다. 자기동형 항목의 (3)에 의해 $|\lambda| = 1$인 $\lambda$가 있어 $\mathbb{D}$에서 $k(z) = \lambda z$이다. $z \in \mathbb{T}$이면 $0 < r < 1$인 $r$를 $1$로 보낼 때 $k(rz) = \lambda rz$에서 $k(z) = \lambda z$이다. $k(1) = F_2^{-1}(p) = 1$이므로 $\lambda = 1$이고 $F_1 = F_2$이다.

**2.** $\operatorname{ins}(\mathbb{T}) = \mathbb{D}$이다. $\mathbb{D}$의 쌍정칙 자기동형 $\varphi_{-1/2}(w) = \dfrac{w + \frac{1}{2}}{1 + \frac{1}{2}w}$는 $0$을 $\tfrac{1}{2}$로 보낸다. $|\lambda| = 1$인 $\lambda$에 대하여 $F(z) = \varphi_{-1/2}(\lambda z)$로 두고 $F(1) = -1$을 풀면
$$
\begin{gathered}
\lambda + \tfrac{1}{2} = -1 - \tfrac{1}{2}\lambda, \\
\lambda = -1
\end{gathered}
$$
이다. 따라서
$$
F(z) = \frac{\frac{1}{2} - z}{1 - \frac{1}{2}z} = \frac{1 - 2z}{2 - z}
$$
이다. 이 식은 $C(0, 1)$에서 연속이고 $\mathbb{D}$에서는 쌍정칙 자기동형이므로 그 경계까지의 연속 연장이며, 카라테오도리의 연장 정리의 (1)에 의해 위상동형사상이다. $F(0) = \tfrac{1}{2}$, $F(1) = -1$이므로 1에 의해 이것이 구하는 $F$이다.
:::

:::exercise[곡선을 움직이지 않고 안쪽의 점을 옮기기]
$\mathcal{J}$가 단순 닫힌 곡선이고 $c \in \operatorname{ins}(\mathcal{J})$라 하자.

1. $c' \in \operatorname{ins}(\mathcal{J})$이면, $\operatorname{outs}(\mathcal{J}) \cup \mathcal{J}$의 모든 점 $z$에서 $\Phi(z) = z$이고 $\Phi(c) = c'$인 위상동형사상 $\Phi : \mathbb{C} \to \mathbb{C}$가 있음을 보여라.
2. $c' \in \operatorname{outs}(\mathcal{J})$이면, $\mathcal{J}$의 모든 점 $z$에서 $\Phi(z) = z$이고 $\Phi(c) = c'$인 위상동형사상 $\Phi : \mathbb{C} \to \mathbb{C}$는 없음을 보여라.
:::

:::solution
**1.** $X = \operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$, $Y = \operatorname{outs}(\mathcal{J}) \cup \mathcal{J}$로 쓴다. $\psi : \mathbb{T} \to \mathcal{J}$가 위상동형사상이라 하자. [[schoenflies-theorem|쇤플리스 정리]]의 (1)을 $c$와 $c'$에 쓰면, $\mathbb{T}$에서 $\psi$와 같은 위상동형사상 $H, H' : C(0, 1) \to X$로서 $H(0) = c$, $H'(0) = c'$인 것이 있다. $k = H' \circ H^{-1} : X \to X$는 위상동형사상이고 $k(c) = c'$이다. $z \in \mathcal{J}$이면 $H^{-1}(z) = \psi^{-1}(z)$이므로 $k(z) = z$이다.

$X$에서 $\Phi = k$, $Y$에서 $\Phi(z) = z$로 정한다. [[jordan-curve-theorem|조르당 곡선 정리]]의 (1)과 (3)에 의해 $X$와 $Y$는 닫힌집합이고 $X \cup Y = \mathbb{C}$, $X \cap Y = \mathcal{J}$이며 $\mathcal{J}$에서 두 값이 같다. [[pasting-lemma|붙이기 보조정리]]의 (1)과 (3)에 의해 $\Phi$는 연속함수이다. $k$ 대신 $k^{-1}$로 같은 식으로 정한 함수도 연속이고 $\Phi$의 역함수이므로 $\Phi$는 위상동형사상이다.

**2.** 그런 $\Phi$가 있다고 하자. $\Phi(\mathcal{J}) = \mathcal{J}$이고 $\Phi$는 단사이므로 $\Phi(\operatorname{ins}(\mathcal{J}))$는 $\mathcal{J}$와 만나지 않는 연결집합이다. 이것은 $c' \in \operatorname{outs}(\mathcal{J})$를 품으므로 조르당 곡선 정리의 (4)에 의해 $\operatorname{outs}(\mathcal{J})$에 포함된다. 같은 이유로 $\Phi(\operatorname{outs}(\mathcal{J}))$는 $\operatorname{ins}(\mathcal{J})$나 $\operatorname{outs}(\mathcal{J})$에 포함된다. $\Phi$는 전사이므로 $\Phi(\operatorname{outs}(\mathcal{J})) \supseteq \operatorname{ins}(\mathcal{J})$이고, 따라서 $\Phi(\operatorname{outs}(\mathcal{J})) = \operatorname{ins}(\mathcal{J})$, $\Phi(\operatorname{ins}(\mathcal{J})) = \operatorname{outs}(\mathcal{J})$이다. 그런데 $X = \operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$는 콤팩트이므로 $\Phi(X)$는 유계이고, $\operatorname{outs}(\mathcal{J})$는 유계가 아니다. 모순이다.
:::

:::exercise[주어진 점을 지나 안쪽을 가로지르는 호]
$\mathcal{J}$가 단순 닫힌 곡선이고 $x$, $y$는 $\mathcal{J}$의 서로 다른 점이며 $c \in \operatorname{ins}(\mathcal{J})$라 하자.

1. 끝점이 $x$, $y$이고 $c \in C$이며 $C - \{x, y\} \subseteq \operatorname{ins}(\mathcal{J})$인 단순 호 $C$가 있음을 보여라.
2. $A$와 $B$가 끝점이 $x$, $y$이고 $\mathcal{J} = A \cup B$, $A \cap B = \{x, y\}$인 단순 호라 하자. 모든 실수 $r > 0$에서 $B(c, r)$가 $\operatorname{ins}(A \cup C)$와도 $\operatorname{ins}(B \cup C)$와도 만남을 보여라. ($B(c, r)$는 열린 공이고 단순 호 $B$와 다르다.)
:::

:::solution
**1.** $\psi : \mathbb{T} \to \mathcal{J}$가 위상동형사상이라 하고, [[schoenflies-theorem|쇤플리스 정리]]의 (1)에서 $\mathbb{T}$에서 $\psi$와 같고 $H(0) = c$이며 $H(\mathbb{D}) = \operatorname{ins}(\mathcal{J})$인 위상동형사상 $H : C(0, 1) \to \operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$를 잡는다. $\xi = \psi^{-1}(x)$, $\upsilon = \psi^{-1}(y)$는 $\mathbb{T}$의 서로 다른 점이다.

$\xi$와 $0$을 잇는 선분 $S_1 = \{s\xi : 0 \le s \le 1\}$과 $0$과 $\upsilon$을 잇는 선분 $S_2 = \{s\upsilon : 0 \le s \le 1\}$은 [[arcs-do-not-separate-the-plane|단순 호는 평면을 나누지 않는다]]의 (5)에 의해 단순 호이다. $s\xi = t\upsilon$이면 절댓값에서 $s = t$이고, $s > 0$이면 $\xi = \upsilon$이 되어 모순이므로 $S_1 \cap S_2 = \{0\}$이다. 같은 항목의 (4)의 (iii)에 의해 $S = S_1 \cup S_2$는 끝점이 $\xi$, $\upsilon$인 단순 호이다. 끝점이 아닌 $S$의 점은 절댓값이 $1$보다 작으므로 $S - \{\xi, \upsilon\} \subseteq \mathbb{D}$이다.

$\alpha$가 $S$의 매개화이면 $H \circ \alpha$는 단사인 연속 경로이므로 $C = H(S)$는 단순 호이고, 끝점은 $H(\xi) = x$와 $H(\upsilon) = y$이다. $c = H(0) \in C$이고 $C - \{x, y\} = H(S - \{\xi, \upsilon\}) \subseteq H(\mathbb{D}) = \operatorname{ins}(\mathcal{J})$이다.

**2.** [[theta-curve|θ-곡선 보조정리]]를 $\mathcal{J}$, $A$, $B$, $C$에 쓸 수 있고 $A \cup C$와 $B \cup C$는 단순 닫힌 곡선이다. $c \in C$이므로 $c$는 두 곡선 모두의 점이다. [[jordan-curve-theorem|조르당 곡선 정리]]의 (2)에 의해 $B(c, r)$는 $\operatorname{ins}(A \cup C)$와도 $\operatorname{ins}(B \cup C)$와도 만난다.
:::

:::exercise[곡선으로의 수축사상]
$\mathcal{J}$가 단순 닫힌 곡선이라 하자. $\mathcal{J} \subseteq E \subseteq \mathbb{C}$일 때, 연속함수 $r : E \to \mathcal{J}$로서 $\mathcal{J}$의 모든 점 $x$에서 $r(x) = x$인 것을 $E$에서 $\mathcal{J}$로의 수축사상이라 한다.

1. $E = \operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$에서 $\mathcal{J}$로의 수축사상은 없음을 보여라.
2. $E = \operatorname{outs}(\mathcal{J}) \cup \mathcal{J}$에서 $\mathcal{J}$로의 수축사상은 있음을 보여라.
3. $c \in \operatorname{ins}(\mathcal{J})$이면 $E = \mathbb{C} - \{c\}$에서 $\mathcal{J}$로의 수축사상이 있음을 보여라.
:::

:::solution
**1.** $r : E \to \mathcal{J}$가 수축사상이라 하자. $\psi : \mathbb{T} \to \mathcal{J}$가 위상동형사상이라 하고, $E$에서 $E$로의 함수
$$
k(x) = \psi\bigl(-\psi^{-1}(r(x))\bigr)
$$
를 정한다. $k$는 연속이고 값이 모두 $\mathcal{J}$에 든다. [[consequences-of-schoenflies|쇤플리스 정리의 따름]]의 (2)의 (i)에 의해 $k(x) = x$인 $x \in E$가 있다. $k$의 값은 $\mathcal{J}$에 들므로 $x \in \mathcal{J}$이고 $r(x) = x$이다. $u = \psi^{-1}(x)$로 두면 $\psi(-u) = k(x) = x = \psi(u)$이고 $\psi$는 단사이므로 $-u = u$, 곧 $u = 0$이다. $u \in \mathbb{T}$이므로 모순이다.

**2.** [[schoenflies-theorem|쇤플리스 정리]]의 (2)에 의해 $\mathbb{T}$에서 $\psi$와 같고 $\Psi(\{z : 1 < |z|\}) = \operatorname{outs}(\mathcal{J})$인 위상동형사상 $\Psi : \mathbb{C} \to \mathbb{C}$가 있다. $x \in E$이면 $|\Psi^{-1}(x)| \ge 1$이므로
$$
r(x) = \Psi\left(\frac{\Psi^{-1}(x)}{|\Psi^{-1}(x)|}\right)
$$
로 정할 수 있고, $r$는 연속이며 값이 $\Psi(\mathbb{T}) = \mathcal{J}$에 든다. $x \in \mathcal{J}$이면 $|\Psi^{-1}(x)| = 1$이므로 $r(x) = x$이다.

**3.** 문제 '곡선을 움직이지 않고 안쪽의 점을 옮기기'의 1에 의해, $\mathcal{J}$의 점을 움직이지 않고 $\Phi(\Psi(0)) = c$인 위상동형사상 $\Phi : \mathbb{C} \to \mathbb{C}$가 있다($\Psi(0) \in \operatorname{ins}(\mathcal{J})$이다). $\Psi_1 = \Phi \circ \Psi$는 위상동형사상 $\mathbb{C} \to \mathbb{C}$이고 $\Psi_1(\mathbb{T}) = \mathcal{J}$, $\Psi_1(0) = c$이다. $x \in \mathbb{C} - \{c\}$이면 $\Psi_1^{-1}(x) \ne 0$이므로 2의 식에서 $\Psi$를 $\Psi_1$로 바꾼 $r$가 정해지고, 같은 이유로 $\mathbb{C} - \{c\}$에서 $\mathcal{J}$로의 수축사상이다.
:::

:::exercise[선분을 뺀 원환의 쌍정칙 함수]
$R = \{x + yi : 0 < x < \ln 2,\ 0 < y < 2\pi\}$이고
$$
\begin{aligned}
V = {}&\{w : 1 < |w| < 2\} \\
&- \{x \in \mathbb{R} : 1 < x < 2\}
\end{aligned}
$$
라 하자.

1. $z \in R$를 $\exp(z)$로 보내는 함수는 $R$에서 $V$로의 쌍정칙 함수임을 보여라.
2. 쌍정칙 함수 $f : \mathbb{D} \to V$와 $\mathbb{D}$에서 $f$와 같은 연속함수 $F : C(0, 1) \to \mathbb{C}$로서 $F$가 단사가 아닌 것이 있음을 보여라.
3. $V = \operatorname{ins}(\mathcal{J})$인 단순 닫힌 곡선 $\mathcal{J}$는 없음을 보여라.
4. $g : \mathbb{D} \to V$가 어떤 쌍정칙 함수이든, $\mathbb{D}$에서 $g$와 같은 단사인 연속함수 $C(0, 1) \to \mathbb{C}$는 없음을 보여라.
:::

:::solution
**1.** $z = x + yi \in R$이면 $|\exp(z)| = \exp(x)$는 $1$과 $2$ 사이이고 $y \in \arg \exp(z)$이다. $0 < y < 2\pi$이므로 $\exp(z)$는 양의 실수가 아니고 $\exp(z) \in V$이다. $w \in V$이면 [[polar-form|극형식과 편각]]의 (1)에 의해 $0 \le y < 2\pi$인 $y \in \arg w$가 정확히 하나 있고, $w$는 양의 실수가 아니므로 $y \ne 0$이다. [[complex-exponential-is-onto|복소 지수함수의 상]]의 (2)에 의해 $\exp(z) = w$이고 $z \in R$인 것은 $z = \ln|w| + yi$ 하나뿐이다. 따라서 이 함수는 $R$에서 $V$로의 전단사이고, 정칙함수이므로 쌍정칙 함수이다.

**2.** $R$는 직사각형의 안쪽이다. $\mathcal{J}_R$를 그 네 변의 합집합이라 하면 [[jordan-curve-examples|단순 닫힌 곡선의 안쪽과 바깥쪽의 예]]의 (2)의 (ii)에 의해 $R = \operatorname{ins}(\mathcal{J}_R)$이다. 쌍정칙 함수 $f_0 : \mathbb{D} \to R$가 있고, [[caratheodory-extension-theorem|카라테오도리의 연장 정리]]의 (1)에 의해 그 경계까지의 연속 연장 $F_0$은 $C(0, 1)$에서 $R \cup \mathcal{J}_R$로의 위상동형사상이다. $f = \exp \circ f_0$은 1에 의해 $\mathbb{D}$에서 $V$로의 쌍정칙 함수이고, $F = \exp \circ F_0$은 $\mathbb{D}$에서 $f$와 같은 연속함수이다. $0$과 $2\pi i$는 $\mathcal{J}_R$의 서로 다른 점이고 $\exp(0) = \exp(2\pi i) = 1$이므로, $F_0(\xi) = 0$, $F_0(\xi') = 2\pi i$인 $\xi \ne \xi'$에서 $F(\xi) = F(\xi')$이다.

**3.** $V = \operatorname{ins}(\mathcal{J})$라 하자. [[jordan-curve-theorem|조르당 곡선 정리]]의 (3)에 의해 $\overline{V}$의 내부는 $V$이다. $1 < x < 2$인 실수 $x$는 $V$의 폐포에 든다. $\varepsilon > 0$이 작으면 $x\exp(i\varepsilon) \in V$이고 이 점은 $\varepsilon$이 $0$으로 갈 때 $x$로 가기 때문이다. 따라서 $\{w : 1 < |w| < 2\} \subseteq \overline{V}$이고, 이것은 열린집합이므로 $\overline{V}$의 내부에 포함된다. 그러면 $\tfrac{3}{2} \in V$가 되어 $V$의 정의에 어긋난다.

**4.** 그런 함수가 있으면 카라테오도리의 연장 정리의 (4)에 의해 $V$는 어떤 단순 닫힌 곡선의 안쪽이다. 3에 어긋난다.
:::

:::exercise[안쪽에서 다가가는 단순 닫힌 곡선]
$\mathcal{J}$가 단순 닫힌 곡선이고 $F : C(0, 1) \to \operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$가 $F(\mathbb{T}) = \mathcal{J}$인 위상동형사상이라 하자([[caratheodory-extension-theorem|카라테오도리의 연장 정리]]의 (1)에 의해 이런 $F$가 있다). $0 < r < 1$인 실수 $r$에 대하여 $\mathcal{J}_r = \{F(z) : |z| = r\}$로 둔다.

1. $\mathcal{J}_r$는 $\operatorname{ins}(\mathcal{J})$에 포함되는 단순 닫힌 곡선이고 $\operatorname{ins}(\mathcal{J}_r) = F(B(0, r))$임을 보여라.
2. 모든 실수 $\varepsilon > 0$에 대하여 $0 < r_0 < 1$인 $r_0$이 있어, $r_0 < r < 1$인 모든 $r$와 모든 $\zeta \in \mathbb{T}$에서 $|F(r\zeta) - F(\zeta)| < \varepsilon$임을 보여라.
3. $K$가 $\operatorname{ins}(\mathcal{J})$에 포함되는 콤팩트 집합이면, $0 < r_0 < 1$인 $r_0$이 있어 $r_0 < r < 1$인 모든 $r$에서 $K \subseteq \operatorname{ins}(\mathcal{J}_r)$임을 보여라.
:::

:::solution
$F$는 단사이고 $F(\mathbb{T}) = \mathcal{J}$이므로 $F(\mathbb{D}) = \operatorname{ins}(\mathcal{J})$이다.

**1.** $F$를 $C(0, r)$로 제한한 것은 연속이고 단사이므로 [[invariance-of-domain-in-the-plane|평면에서의 영역의 불변성]]의 (1)에 의해 $\mathcal{J}_r$는 단순 닫힌 곡선이고 $\operatorname{ins}(\mathcal{J}_r) = F(B(0, r))$이다. $r < 1$이므로 $\mathcal{J}_r \subseteq F(\mathbb{D}) = \operatorname{ins}(\mathcal{J})$이다.

**2.** $C(0, 1)$은 콤팩트이므로 [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]의 (1)에 의해 $F$는 고르게 연속이다. $\varepsilon$에 대하여 $|z - w| < \delta$이면 $|F(z) - F(w)| < \varepsilon$인 $\delta$를 잡되 $0 < \delta < 1$로 한다. $r_0 = 1 - \delta$로 두면 $r_0 < r < 1$일 때 $|r\zeta - \zeta| = 1 - r < \delta$이므로 $|F(r\zeta) - F(\zeta)| < \varepsilon$이다.

**3.** $K = \emptyset$이면 $r_0 = \tfrac{1}{2}$로 두면 된다. $K \ne \emptyset$이라 하자. $F^{-1}(K)$는 $F^{-1}$에 의한 $K$의 상이므로 콤팩트이고 $\mathbb{D}$에 포함된다. [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (4)의 (i)에 의해 $F^{-1}(K)$에서 $|z|$의 최댓값 $m$이 있고, $F^{-1}(K) \subseteq \mathbb{D}$이므로 $m < 1$이다. $r_0 = \tfrac{1}{2}(1 + m)$으로 두면 $0 < r_0 < 1$이고 $m < r_0$이다. $r_0 < r < 1$이면 $F^{-1}(K) \subseteq B(0, r)$이므로 1에 의해 $K \subseteq F(B(0, r)) = \operatorname{ins}(\mathcal{J}_r)$이다.
:::
