---
written_by: Claude
status: reviewed
added: 2026-12-29
---

:::exercise[네 선분으로 된 닫힌 연속 경로의 감는 수]
$[0, 1]$을 네 등분한 구간에서 차례로 $-2 - i$에서 $2 + i$로, $2 + i$에서 $2 - i$로, $2 - i$에서 $-2 + i$로, $-2 + i$에서 $-2 - i$로 선분을 따라 일정한 속력으로 가는 연속 경로를 $\gamma$라 하자. 곧 $\gamma(0) = -2 - i$, $\gamma(\tfrac{1}{4}) = 2 + i$, $\gamma(\tfrac{1}{2}) = 2 - i$, $\gamma(\tfrac{3}{4}) = -2 + i$, $\gamma(1) = -2 - i$이다.

1. $W(\gamma, 1)$, $W(\gamma, -1)$, $W\bigl(\gamma, \tfrac{1}{2}i\bigr)$를 구하라.
2. $\gamma$의 상은 단순 닫힌 곡선이 아님을 보여라.
:::

:::solution
**1.** 각 조각의 점은 $0 \le s \le 1$에 대하여 차례로
$$
\begin{gathered}
(2s - 1)(2 + i), \qquad 2 + (1 - 2s)i, \\
(1 - 2s)(2 - i), \qquad -2 + (1 - 2s)i
\end{gathered}
$$
이다. $1$, $-1$, $\tfrac{1}{2}i$는 상에 들지 않는다. 첫째와 셋째 조각에서 허수부가 $0$인 점과 실수부가 $0$인 점은 $0$뿐이고, 둘째와 넷째 조각의 실수부는 $2$와 $-2$이기 때문이다. [[winding-number-and-ray-crossings|반직선을 건너는 횟수와 감는 수]]의 (1)을 쓴다.

*$a = 1$, $v = 1$.* 상의 점 가운데 $1 + s$($s \ge 0$)의 꼴인 것은 허수부가 $0$이고 실수부가 $1$ 이상이므로 둘째 조각의 가운데 점 $2$뿐이고, 이때 $t = \tfrac{3}{8}$이다. $T = \{\tfrac{3}{8}\}$이고 $f(t) = \operatorname{Im}(\gamma(t) - 1) = \operatorname{Im} \gamma(t)$는 둘째 조각에서 $1$에서 $-1$로 줄어들므로 $\operatorname{ch}(f, \tfrac{3}{8}) = -1$이다. 따라서 $W(\gamma, 1) = -1$이다.

*$a = -1$, $v = -1$.* 상의 점 가운데 $-1 - s$($s \ge 0$)의 꼴인 것은 넷째 조각의 가운데 점 $-2$뿐이고 $t = \tfrac{7}{8}$이다. $f(t) = \operatorname{Im}\bigl(-(\gamma(t) + 1)\bigr) = -\operatorname{Im} \gamma(t)$는 넷째 조각에서 $-1$에서 $1$로 늘어나므로 $\operatorname{ch}(f, \tfrac{7}{8}) = 1$이다. 따라서 $W(\gamma, -1) = 1$이다.

*$a = \tfrac{1}{2}i$, $v = i$.* 상의 점 가운데 실수부가 $0$인 것은 $0$뿐이고 $0$은 $\bigl(\tfrac{1}{2} + s\bigr)i$($s \ge 0$)의 꼴이 아니다. $T = \emptyset$이므로 $W\bigl(\gamma, \tfrac{1}{2}i\bigr) = 0$이다.

**2.** $\gamma$의 상 $S$가 단순 닫힌 곡선이라고 하자. $0 = \gamma(\tfrac{1}{8}) \in S$이므로 [[simple-closed-curve|단순 닫힌 곡선]]의 (1)의 (iii)에 의해 $S - \{0\}$은 경로연결이고, 따라서 연결이다. 그런데 $S$의 점 가운데 실수부가 $0$인 것은 $0$뿐이므로 $S - \{0\}$은 서로소인 두 열린집합 $\{z : 0 < \operatorname{Re} z\}$와 $\{z : \operatorname{Re} z < 0\}$의 합집합에 포함되고, $2 + i$와 $-2 - i$가 하나씩 든다. [[connected-space|연결공간]]의 (4)의 (i)에 어긋난다.

($\gamma$가 단사가 아니라는 것, 곧 $\gamma(\tfrac{1}{8}) = \gamma(\tfrac{5}{8})$이라는 것만으로는 부족하다. 단순 닫힌 곡선은 점의 집합이고, 같은 집합을 상으로 갖는 다른 연속 경로가 있을 수 있기 때문이다. $\gamma$가 단순 닫힌 곡선의 매개화가 아니라는 것뿐이면 감는 수의 값 $1$과 $-1$이 함께 나온다는 것과 [[winding-number-of-a-simple-closed-curve|단순 닫힌 곡선의 감는 수]]의 (1)에서도 나온다.)
:::

:::exercise[식으로 주어진 타원의 안쪽과 바깥쪽]
$$
\mathcal{J} = \Bigl\{x + yi : \frac{x^2}{9} + \frac{y^2}{4} = 1\Bigr\}
$$
이라 하자.

1. $\mathcal{J}$는 단순 닫힌 곡선이고
   $$
   \begin{aligned}
   &\operatorname{ins}(\mathcal{J}) \\
   &\quad = \Bigl\{x + yi : \frac{x^2}{9} + \frac{y^2}{4} < 1\Bigr\}
   \end{aligned}
   $$
   임을 보여라.
2. $s \in [0, 1]$에서의 값이 $\gamma(s) = 3\cos 2\pi s + 2i\sin 2\pi s$인 함수 $\gamma$는 $\mathcal{J}$를 반시계 방향으로 도는 매개화임을 보여라.
3. $-2 + i$와 $2 + \tfrac{3}{2}i$ 둘레의 $\gamma$의 감는 수를 구하라.
:::

:::solution
$h(x + yi) = \tfrac{x}{3} + \tfrac{y}{2}i$로 정한 $h : \mathbb{C} \to \mathbb{C}$는 연속이고, 실수 $r$와 복소수 $z$, $w$에 대하여 $h(z + w) = h(z) + h(w)$, $h(rz) = r\,h(z)$이다. $h$의 역함수는 $x + yi$를 $3x + 2yi$로 보내는 함수이고 이것도 연속이므로 $h$는 위상동형사상이다. $|h(x + yi)|^2 = \tfrac{x^2}{9} + \tfrac{y^2}{4}$이다.

**1.** $K = \{z : |h(z)| \le 1\}$이라 하자. $K = h^{-1}(C(0, 1))$은 콤팩트 집합 $C(0, 1)$의 $h^{-1}$에 의한 상이므로 콤팩트이다([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)). $z, w \in K$이고 $0 \le t \le 1$이면
$$
\begin{aligned}
&|h((1 - t)z + tw)| \\
&\quad \le (1 - t)|h(z)| + t|h(w)| \le 1
\end{aligned}
$$
이므로 두 점을 잇는 선분이 $K$에 포함된다.

$K$의 내부는 $\{z : |h(z)| < 1\}$이다. 이 집합은 열린집합이고 $K$에 포함되므로 내부에 포함된다. 거꾸로 $|h(z)| = 1$이면 모든 자연수 $n$에서 $z_n = \bigl(1 + \tfrac{1}{n}\bigr)z$는 $|h(z_n)| = 1 + \tfrac{1}{n} > 1$을 만족하므로 $K$에 들지 않고 $|z_n - z| = \tfrac{1}{n}|z|$이므로, $z$를 중심으로 하는 어떤 열린 공도 $K$에 포함되지 않는다. $K$는 닫힌집합이므로 $\partial K = K - \operatorname{Int} K = \mathcal{J}$이다. [[jordan-curve-examples|단순 닫힌 곡선의 안쪽과 바깥쪽의 예]]의 (1)의 마지막 문장에 의해 $\mathcal{J} = \partial K$는 단순 닫힌 곡선이고 $\operatorname{ins}(\mathcal{J}) = \operatorname{Int} K$, $\operatorname{outs}(\mathcal{J}) = \mathbb{C} - K$이다.

**2.** $h \circ \gamma = e_0$이다. $e_0$은 $[0, 1)$에서 단사이고 $e_0(0) = e_0(1)$이며 상이 $\mathbb{T} = h(\mathcal{J})$이다([[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (ii), (iii)). $h$는 위상동형사상이므로 $\gamma = h^{-1} \circ e_0$은 $\mathcal{J}$의 매개화이다. $h(0) = 0$이므로 $0 \in \operatorname{ins}(\mathcal{J})$이다. $s, t \in [0, 1]$에서
$$
\begin{aligned}
H(s, t) = {}&(1 + 2t)\cos 2\pi s \\
&+ (1 + t)\,i\sin 2\pi s
\end{aligned}
$$
로 두면 $H$는 연속이고 $H(0, t) = H(1, t)$이며 $H_0 = \eta_1$, $H_1 = \gamma$이다. $1 + 2t$와 $1 + t$는 양수이고 $\cos 2\pi s$와 $\sin 2\pi s$가 함께 $0$이 되지 않으므로 $H$는 $0$을 값으로 갖지 않는다. [[properties-of-winding-number|감는 수의 성질]]의 (2)의 (i)과 (5)의 (ii)에 의해 $W(\gamma, 0) = W(\eta_1, 0) = 1$이다. [[winding-number-of-a-simple-closed-curve|단순 닫힌 곡선의 감는 수]]의 (1)에 의해 감는 수는 안쪽에서 한 값이므로 $\gamma$는 $\mathcal{J}$를 반시계 방향으로 돈다.

**3.** $-2 + i$에서는 $\tfrac{4}{9} + \tfrac{1}{4} = \tfrac{25}{36} < 1$이므로 이 점은 안쪽에 있고 감는 수는 $1$이다. $2 + \tfrac{3}{2}i$에서는 $\tfrac{4}{9} + \tfrac{9}{16} = \tfrac{145}{144} > 1$이므로 이 점은 바깥쪽에 있고, 단순 닫힌 곡선의 감는 수의 (1)에 의해 감는 수는 $0$이다.
:::

:::exercise[안쪽의 점을 지나는 직선]
$\mathcal{J}$가 단순 닫힌 곡선이라 하자.

1. $a \in \operatorname{ins}(\mathcal{J})$이고 $u \in \mathbb{T}$이면 $a + su \in \mathcal{J}$인 실수 $s > 0$이 있음을 보여라. 따라서 $a$를 지나는 직선은 $\mathcal{J}$와 적어도 두 점에서 만난다.
2. $\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$의 모든 점 $z$, $w$에 대하여 $|z - w| \le |z' - w'|$인 $z', w' \in \mathcal{J}$가 있음을 보여라.
:::

:::solution
**1.** $D = \{a + su : s \ge 0\}$은 연속함수에 의한 구간 $\{s : 0 \le s\}$의 상이므로 연결이고, $|a + su| \ge s - |a|$이므로 유계가 아니다. $D \cap \mathcal{J} = \emptyset$이라면 [[jordan-curve-theorem|조르당 곡선 정리]]의 (4)에 의해 $D \subseteq \operatorname{outs}(\mathcal{J})$인데, $a \in D$이고 $a \in \operatorname{ins}(\mathcal{J})$이므로 모순이다. 따라서 $a + su \in \mathcal{J}$인 $s \ge 0$이 있고, $a \notin \mathcal{J}$이므로 $s > 0$이다.

$a$를 지나는 직선은 어떤 $u \in \mathbb{T}$에 대하여 $\{a + su : s \in \mathbb{R}\}$이다. $u$와 $-u$에 위의 결과를 쓰면 $a + su \in \mathcal{J}$이고 $a - s'u \in \mathcal{J}$인 $s, s' > 0$이 있고, $s \ne -s'$이므로 두 점은 서로 다르다.

**2.** $z = w$이면 $\mathcal{J}$의 아무 점 $z'$을 잡고 $w' = z'$으로 두면 된다. $z \ne w$라 하자. $u = (z - w)/|z - w|$로 두면 $u \in \mathbb{T}$이다. $z' = z + su \in \mathcal{J}$인 실수 $s \ge 0$이 있다. $z \in \mathcal{J}$이면 $s = 0$이고, $z \in \operatorname{ins}(\mathcal{J})$이면 1에서 나온다. 같은 식으로 $w$와 $-u$에서 $w' = w - s'u \in \mathcal{J}$인 $s' \ge 0$이 있다. 그러면
$$
\begin{aligned}
z' - w' &= (z - w) + (s + s')u \\
&= (|z - w| + s + s')\,u
\end{aligned}
$$
이므로 $|z' - w'| = |z - w| + s + s' \ge |z - w|$이다.
:::

:::exercise[평면의 위상동형사상과 안쪽]
$\mathcal{J}$가 단순 닫힌 곡선이고 $\Phi : \mathbb{C} \to \mathbb{C}$가 위상동형사상이라 하자.

1. $\Phi(\mathcal{J})$는 단순 닫힌 곡선이고
   $$
   \begin{aligned}
   \operatorname{ins}(\Phi(\mathcal{J})) &= \Phi(\operatorname{ins}(\mathcal{J})), \\
   \operatorname{outs}(\Phi(\mathcal{J})) &= \Phi(\operatorname{outs}(\mathcal{J}))
   \end{aligned}
   $$
   임을 보여라.
2. $\gamma$가 $\mathcal{J}$를 반시계 방향으로 도는 매개화라 하자. $c \ne 0$과 $b$가 복소수이면 $c\gamma + b$는 $\{cz + b : z \in \mathcal{J}\}$를 반시계 방향으로 돌고, $\overline{\gamma}$는 $\{\overline{z} : z \in \mathcal{J}\}$를 반시계 방향으로 돌지 않음을 보여라.
:::

:::solution
**1.** $h : \mathbb{T} \to \mathbb{C}$가 상이 $\mathcal{J}$인 단사 연속함수이면 $\Phi \circ h$도 단사 연속함수이고 상이 $\Phi(\mathcal{J})$이므로, $\Phi(\mathcal{J})$는 단순 닫힌 곡선이다. $\mathcal{J}' = \Phi(\mathcal{J})$로 쓴다.

$\Phi(\operatorname{ins}(\mathcal{J}))$와 $\Phi(\operatorname{outs}(\mathcal{J}))$는 공집합이 아니고 연결이며([[continuous-image-of-connected|연결공간의 연속 상]]의 (2)) $\mathcal{J}'$과 만나지 않는다. [[jordan-curve-theorem|조르당 곡선 정리]]의 (4)에 의해 각각 $\operatorname{ins}(\mathcal{J}')$이나 $\operatorname{outs}(\mathcal{J}')$에 포함된다. $\Phi$는 전단사이므로 두 집합은 서로소이고 그 합집합은 $\mathbb{C} - \mathcal{J}' = \operatorname{ins}(\mathcal{J}') \cup \operatorname{outs}(\mathcal{J}')$이다. 뒤의 두 집합은 모두 공집합이 아니므로, 앞의 두 집합이 같은 쪽에 포함될 수는 없고, 하나는 $\operatorname{ins}(\mathcal{J}')$, 다른 하나는 $\operatorname{outs}(\mathcal{J}')$과 같다. 조르당 곡선 정리의 (3)에 의해 $\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$는 콤팩트이므로 그 상도 콤팩트이고 유계이다. 따라서 $\Phi(\operatorname{ins}(\mathcal{J}))$는 유계이고, 유계가 아닌 $\operatorname{outs}(\mathcal{J}')$과 같을 수 없다. 그러므로 $\Phi(\operatorname{ins}(\mathcal{J})) = \operatorname{ins}(\mathcal{J}')$이고 $\Phi(\operatorname{outs}(\mathcal{J})) = \operatorname{outs}(\mathcal{J}')$이다.

**2.** $a \in \operatorname{ins}(\mathcal{J})$라 하면 $W(\gamma, a) = 1$이다. $z$를 $cz + b$로 보내는 함수와 $\overline{z}$로 보내는 함수는 $\mathbb{C}$의 위상동형사상이므로, $c\gamma + b$와 $\overline{\gamma}$는 각각 두 곡선의 매개화이고 1에 의해 $ca + b$와 $\overline{a}$는 각각 그 안쪽에 든다. [[winding-number-of-a-simple-closed-curve|단순 닫힌 곡선의 감는 수]]의 (1)에 의해 안쪽의 한 점에서 감는 수를 재면 된다.

[[properties-of-winding-number|감는 수의 성질]]의 (1)에 의해 $W(c\gamma + b, ca + b) = W(\gamma, a) = 1$이므로 $c\gamma + b$는 반시계 방향으로 돈다.

$L : [0, 1] \to \mathbb{C}$가 연속이고 $\exp(L(t)) = \gamma(t) - a$라 하자. 그런 $L$은 [[continuous-logarithm|연속 로그]]의 (6)에 의해 있다. [[complex-exponential-function|복소 지수함수]]의 (4)에 의해 $\exp(\overline{L(t)}) = \overline{\gamma(t)} - \overline{a}$이고, [[winding-number|감는 수]]의 (3)을 두 번 쓰면
$$
\begin{aligned}
2\pi i\,W(\overline{\gamma}, \overline{a}) &= \overline{L(1) - L(0)} \\
&= \overline{2\pi i\,W(\gamma, a)} = -2\pi i
\end{aligned}
$$
이다. 따라서 $W(\overline{\gamma}, \overline{a}) = -1$이고 $\overline{\gamma}$는 반시계 방향으로 돌지 않는다.
:::

:::exercise[정사각형의 마주 보는 꼭짓점을 잇는 두 연속 경로]
$R = \{x + yi : 0 \le x \le 1,\ 0 \le y \le 1\}$이라 하자.

1. $\alpha$가 $0$에서 $1 + i$로, $\beta$가 $1$에서 $i$로 가고 상이 모두 $R$에 포함되는 연속 경로이면, 두 상은 만남을 보여라.
2. $f, g : [0, 1] \to [0, 1]$이 연속이면 $y = f(x)$이고 $x = g(y)$인 $x, y \in [0, 1]$이 있음을 보여라.
3. 1에서 $\alpha(t) = \beta(t)$인 $t$가 있다고 할 수는 없음을 예로 보여라.
:::

:::solution
**1.** $\operatorname{Re} \alpha(0) = 0$, $\operatorname{Re} \alpha(1) = 1$, $\operatorname{Im} \beta(0) = 0$, $\operatorname{Im} \beta(1) = 1$이다. [[crossing-paths-in-a-rectangle|직사각형을 가로지르는 두 연속 경로는 만난다]]의 (1)을 $a = c = 0$, $b = d = 1$, $h = \alpha$, $v = \beta$에 쓰면 $\alpha(s) = \beta(t)$인 $s, t \in [0, 1]$이 있다.

**2.** $h(s) = s + f(s)i$, $v(t) = g(t) + ti$로 두면 $h$와 $v$는 상이 $R$에 포함되는 연속 경로이고 $\operatorname{Re} h(0) = 0$, $\operatorname{Re} h(1) = 1$, $\operatorname{Im} v(0) = 0$, $\operatorname{Im} v(1) = 1$이다. 같은 (1)에 의해 $h(s) = v(t)$인 $s$, $t$가 있다. 실수부와 허수부를 견주면 $s = g(t)$이고 $f(s) = t$이다. $x = s$, $y = t$로 두면 된다.

**3.** $\alpha$를 $\alpha(t) = t + ti$로 두자. $\beta$는 $1$에서 $i$로 가는 선분을 앞의 절반 동안 모두 지나고 그 뒤에는 $i$에 머무는 것으로 한다. 곧 $0 \le t \le \tfrac{1}{2}$이면 $\beta(t) = (1 - 2t) + 2ti$이고 $\tfrac{1}{2} \le t \le 1$이면 $\beta(t) = i$이다. $t = \tfrac{1}{2}$에서 두 식의 값이 $i$로 같으므로 $\beta$는 연속이고, 두 상은 $R$에 포함된다.

$\alpha(t) = \beta(t)$라 하자. $t \le \tfrac{1}{2}$이면 실수부와 허수부에서 $t = 1 - 2t$이고 $t = 2t$이므로 $t = \tfrac{1}{3}$이고 $t = 0$이 되어 모순이다. $t \ge \tfrac{1}{2}$이면 $t = 0$이 되어 모순이다. 따라서 그런 $t$는 없다. 1이 말하는 공통점은 $\tfrac{1}{2} + \tfrac{1}{2}i = \alpha(\tfrac{1}{2}) = \beta(\tfrac{1}{4})$이고, 두 연속 경로가 이 점을 지나는 시각은 다르다.
:::

:::exercise[단순 닫힌 곡선을 포함하는 집합]
$\mathcal{J}'$이 단순 닫힌 곡선이라 하자.

1. $\mathcal{J}'$을 포함하는 단순 호는 없음을 보여라.
2. $\mathcal{J}$가 단순 닫힌 곡선이고 $\mathcal{J}' \subseteq \mathcal{J}$이면 $\mathcal{J}' = \mathcal{J}$임을 보여라.
:::

:::solution
**1.** $A$가 단순 호이고 $\mathcal{J}' \subseteq A$라 하자. [[arcs-do-not-separate-the-plane|단순 호는 평면을 나누지 않는다]]의 (3)에 의해 $A$는 공집합이 아닌 열린집합을 포함하지 않으므로, $a \in \operatorname{ins}(\mathcal{J}') - A$와 $b \in \operatorname{outs}(\mathcal{J}') - A$가 있다. $\mathcal{J}'$은 $a$와 $b$를 가르고 $\mathcal{J}' \subseteq A$이며 $a, b \notin A$이므로, [[separation-by-a-compact-plane-set|평면의 콤팩트 집합과 그 여집합의 성분]]의 (5)에 의해 $A$가 $a$와 $b$를 가른다. 그런데 단순 호는 평면을 나누지 않으므로(같은 단순 호 항목의 (2)) 모순이다.

**2.** $x \in \mathcal{J} - \mathcal{J}'$이 있다고 하자. [[simple-closed-curve|단순 닫힌 곡선]]의 (1)의 (iii)에 의해 $\gamma(0) = \gamma(1) = x$인 $\mathcal{J}$의 매개화 $\gamma$가 있다. $\mathcal{J}'$은 닫힌집합이므로 $F = \gamma^{-1}(\mathcal{J}')$은 $[0, 1]$의 닫힌집합이고, $0$과 $1$은 $F$에 들지 않는다. $F$에 들지 않는 점 전체는 $[0, 1]$에서 열려 있고 $0$과 $1$을 품으므로, $0 < \delta < \tfrac{1}{2}$인 $\delta$가 있어 $F \subseteq [\delta, 1 - \delta]$이다.

$\gamma$는 $[0, 1)$에서 단사이므로 $[\delta, 1 - \delta]$에서도 단사이고, $A = \gamma([\delta, 1 - \delta])$는 단순 호이다. $\mathcal{J}' \subseteq \mathcal{J} = \gamma([0, 1])$이므로 $\mathcal{J}' = \gamma(F) \subseteq A$이다. 이것은 1에 어긋난다. 따라서 $\mathcal{J} - \mathcal{J}' = \emptyset$이다.
:::

:::exercise[곡선 위에서만 움직이는 닫힌 연속 경로]
$\mathcal{J}$는 단순 닫힌 곡선이고 $\gamma$는 $\mathcal{J}$를 반시계 방향으로 도는 매개화라 하자. $\delta : [0, 1] \to \mathbb{C}$는 $\delta(0) = \delta(1)$이고 상이 $\mathcal{J}$에 포함되는 연속 경로이다. $\delta$는 $\mathcal{J}$의 매개화가 아니어도 된다.

1. 정수 $n$이 있어 모든 $a \in \operatorname{ins}(\mathcal{J})$에서 $W(\delta, a) = n$이고 모든 $a \in \operatorname{outs}(\mathcal{J})$에서 $W(\delta, a) = 0$임을 보여라.
2. $\rho : \mathbb{T} \to \mathcal{J}$가 $\gamma = \rho \circ e_0$인 위상동형사상이고 $\kappa = \rho^{-1} \circ \delta$라 하자. 1의 $n$은 $W(\kappa, 0)$과 같음을 보여라.
3. 모든 정수가 이런 $\delta$의 $n$으로 나타남을 보여라.
:::

:::solution
**1.** $\operatorname{ins}(\mathcal{J})$와 $\operatorname{outs}(\mathcal{J})$는 연결이고 $\delta$의 상과 만나지 않으므로, [[properties-of-winding-number|감는 수의 성질]]의 (7)의 (ii)에 의해 $W(\delta, a)$는 각각에서 상수이다. $\operatorname{outs}(\mathcal{J})$는 유계가 아니므로 $\delta$의 모든 값 $w$에서 $|w| < |a|$인 $a \in \operatorname{outs}(\mathcal{J})$가 있고, 감는 수의 성질의 (8)에 의해 그 점에서의 값은 $0$이다. 따라서 $\operatorname{outs}(\mathcal{J})$에서 $W(\delta, a) = 0$이다.

**2.** [[simple-closed-curve|단순 닫힌 곡선]]의 (1)의 (i)과 (ii)에 의해 이런 $\rho$가 있다. $\kappa$는 $\kappa(0) = \kappa(1)$이고 상이 $\mathbb{T}$에 포함되는 연속 경로이다. $a \in \operatorname{ins}(\mathcal{J})$를 하나 잡고 $z \in \mathbb{T}$에서 $g(z) = (\rho(z) - a)\,z^{-1}$로 두면 $g$는 연속이고 $0$을 값으로 갖지 않는다. $\gamma$는 반시계 방향으로 돌고 $W(e_0, 0) = 1$이므로 감는 수의 성질의 (1)과 (4)에 의해
$$
\begin{aligned}
&W(g \circ e_0, 0) \\
&\quad = W(\gamma - a, 0) - W(e_0, 0) \\
&\quad = 1 - 1 = 0
\end{aligned}
$$
이다. [[continuous-logarithm|연속 로그]]의 (7)의 (iii)에 의해 $g$는 $\mathbb{T}$ 위에서 연속 로그를 갖고, 같은 항목의 (7)의 (i)에 의해 $W(g \circ \kappa, 0) = 0$이다. $\rho \circ \kappa = \delta$이므로 $\delta - a = \kappa \cdot (g \circ \kappa)$이고, 감는 수의 성질의 (1)과 (4)에 의해
$$
\begin{aligned}
W(\delta, a) &= W(\kappa, 0) + W(g \circ \kappa, 0) \\
&= W(\kappa, 0)
\end{aligned}
$$
이다.

**3.** 정수 $n$에 대하여 $\delta = \rho \circ \eta_n$으로 두면 $\delta$는 $\delta(0) = \delta(1) = \rho(1)$이고 상이 $\mathcal{J}$에 포함되는 연속 경로이며 $\kappa = \eta_n$이다. 감는 수의 성질의 (5)의 (ii)에 의해 $W(\eta_n, 0) = n$이므로, 2에 의해 $\operatorname{ins}(\mathcal{J})$의 모든 점에서 $W(\delta, a) = n$이다.
:::
