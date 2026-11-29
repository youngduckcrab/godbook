---
written_by: Claude
status: reviewed
sources:
  - ref: fuglede-basic-topology
    loc: "Introduction to homotopy theory 절의 Homotopy 소절, Theorem concatenation-homotopy 와 증명 (content/homotopy.tex:90–112) — 문제 '세 연속 경로를 잇는 두 방법'과 같은 대상(출처는 γ ⋆ (γ′ ⋆ γ″) 가 ((γ ⋆ γ′) ⋆ γ″) ∘ φ₃ 이고 γ ⋆ e_y 가 γ ∘ φ₁ 이라 적어, 이은 경로들이 재매개화만큼 다르다는 것을 쓴다)"
  - ref: fuglede-basic-topology
    loc: "Connectedness 절의 Connectedness 소절, Sⁿ 과 ℝ 이 위상동형이 아니라는 명제와 증명 (content/connectedness.tex:134–139); 연습문제 2.6 (content/exercises.tex:84) — 문제 'T 자 모양과 닫힌구간'과 같은 발상(위상동형사상을 한 점을 뺀 공간으로 제한해 남는 조각을 비교한다)"
added: 2026-11-28
---

:::exercise[언덕 모양 연속 경로의 부분 연속 경로]
$\gamma(t) = 4t(1 - t)$로 정한 함수 $\gamma : [0, 1] \to \mathbb{R}$를 생각한다.

1. $\gamma$가 $\mathbb{R}$의 연속 경로임을 보이고, $\gamma$의 $\tfrac{1}{4}$에서 $\tfrac{3}{4}$까지의 부분 연속 경로를 $\beta$라 할 때 $\beta(s)$를 $s$의 식으로 쓰고 $\beta(0)$, $\beta(\tfrac{1}{2})$, $\beta(1)$을 구하라.
2. $\beta$의 상이 닫힌구간 $[\tfrac{3}{4}, 1]$임을 보여라.
3. 일반적으로 $\alpha$가 위상공간 $X$의 연속 경로이고 $a$, $b \in [0, 1]$일 때, $\alpha$의 $a$에서 $b$까지의 부분 연속 경로를 거꾸로 가는 연속 경로는 $\alpha$의 $b$에서 $a$까지의 부분 연속 경로와 같음을 보여라.
:::

:::solution
연속 경로, 거꾸로 가는 연속 경로, 부분 연속 경로는 [[continuous-path|연속 경로]]의 것이다. 실수의 계산은 [[real-number-arithmetic]]의 것이다.

**1.** $[0, 1]$ 위의 항등함수와 상수함수는 [[continuous-function|연속함수]]의 (4)에 의해 연속함수이고, [[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (3)에 의해 그 합, 차, 곱, 상수배로 얻는 $t$를 $4t(1 - t)$로 보내는 함수는 연속함수이다. [[continuity-agrees-with-analysis|해석학 입문의 연속과의 일치]]의 (3)에 의해 $\gamma : [0, 1] \to \mathbb{R}$는 위상의 뜻으로 연속이므로 $\mathbb{R}$의 연속 경로이다.

연속 경로 항목의 (8)에 의해 $\beta(s) = \gamma\bigl((1 - s)\tfrac{1}{4} + s \tfrac{3}{4}\bigr) = \gamma\bigl(\tfrac{1}{4} + \tfrac{s}{2}\bigr)$이다. $1 - (\tfrac{1}{4} + \tfrac{s}{2}) = \tfrac{3}{4} - \tfrac{s}{2}$이므로
$$
\begin{aligned}
\beta(s) &= 4\Bigl(\frac{1}{4} + \frac{s}{2}\Bigr)\Bigl(\frac{3}{4} - \frac{s}{2}\Bigr) \\
&= \frac{(1 + 2s)(3 - 2s)}{4} \\
&= \frac{3 + 4s - 4s^2}{4}
\end{aligned}
$$
이다. 따라서 $\beta(0) = \tfrac{3}{4}$, $\beta(\tfrac{1}{2}) = \tfrac{3 + 2 - 1}{4} = 1$, $\beta(1) = \tfrac{3 + 4 - 4}{4} = \tfrac{3}{4}$이다. 시작점과 끝점이 둘 다 $\tfrac{3}{4}$이다.

**2.** $s \in [0, 1]$이면
$$
\begin{aligned}
\beta(s) - \frac{3}{4} &= s - s^2 = s(1 - s), \\
1 - \beta(s) &= \frac{1 - 4s + 4s^2}{4} \\
&= \frac{(1 - 2s)^2}{4}
\end{aligned}
$$
이다. $0 \le s$이고 $0 \le 1 - s$이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (4)의 (iv)에 의해 $0 \le s(1 - s)$이고, 같은 항목의 (5)의 (iii)에 의해 $0 \le (1 - 2s)^2$이며, $0 < 4$이므로 (6)의 (i)과 (4)의 (iv)에 의해 $0 \le \tfrac{(1 - 2s)^2}{4}$이다. 따라서 (3)의 (i)에 의해 $\tfrac{3}{4} \le \beta(s) \le 1$이고, $\beta$의 상은 $[\tfrac{3}{4}, 1]$의 부분집합이다.

거꾸로 $c \in [\tfrac{3}{4}, 1]$이라 하자. $c = \tfrac{3}{4}$이면 $c = \beta(0)$이고 $c = 1$이면 $c = \beta(\tfrac{1}{2})$이다. $\tfrac{3}{4} < c < 1$이면 $\beta$의 $0$에서 $\tfrac{1}{2}$까지의 부분 연속 경로 $\varepsilon$을 생각한다. 연속 경로 항목의 (8)에 의해 $\varepsilon$은 $\beta(0) = \tfrac{3}{4}$에서 $\beta(\tfrac{1}{2}) = 1$로 가는 연속 경로이고 그 상은 $\beta$의 상의 부분집합이다. [[path-connected-subsets-of-reals|실수의 경로연결 부분집합]]의 (4)에 의해 $\varepsilon(t) = c$인 $t$가 있으므로 $c$는 $\beta$의 상에 든다. 따라서 $\beta$의 상은 $[\tfrac{3}{4}, 1]$이다. 시작점과 끝점이 같은 연속 경로도 상은 한 점보다 클 수 있다.

**3.** $\alpha$의 $a$에서 $b$까지의 부분 연속 경로를 $\alpha_1$, $b$에서 $a$까지의 부분 연속 경로를 $\alpha_2$라 하자. 연속 경로 항목의 (2)와 (8)에 의해 $\alpha_1^-$와 $\alpha_2$는 둘 다 $[0, 1]$에서 $X$로 가는 함수이다. $s \in [0, 1]$이면
$$
\begin{aligned}
\alpha_1^-(s) &= \alpha_1(1 - s) \\
&= \alpha\bigl(sa + (1 - s)b\bigr) \\
&= \alpha_2(s)
\end{aligned}
$$
이다. 둘째 등식은 (8)의 식에 $1 - s$를 넣은 것이고 $1 - (1 - s) = s$이다. 마지막 등식은 $\alpha_2(s) = \alpha\bigl((1 - s)b + sa\bigr)$이고 실수의 덧셈이 교환법칙을 만족하기 때문이다. 정의역이 같고 모든 점에서 값이 같으므로 [[function|함수]]의 "함수의 같음"에 의해 $\alpha_1^- = \alpha_2$이다.
:::

:::exercise[이은 연속 경로를 거꾸로 가기]
$(X, \mathcal{T})$가 위상공간이고 $\gamma$, $\delta$가 $X$의 연속 경로이며 $\gamma(1) = \delta(0)$이라 하자.

1. $\delta^- \ast \gamma^-$가 정의되고 $(\gamma \ast \delta)^- = \delta^- \ast \gamma^-$임을 보여라.
2. $(\gamma \ast \gamma^-)^- = \gamma \ast \gamma^-$임을 보여라.
:::

:::solution
연속 경로, 거꾸로 가는 연속 경로 $\gamma^-$, 이은 연속 경로 $\gamma \ast \delta$는 [[continuous-path|연속 경로]]의 것이고, 두 함수의 같음은 [[function|함수]]의 것이다.

**1.** 연속 경로 항목의 (2)에 의해 $\delta^-$와 $\gamma^-$는 연속 경로이고 $\delta^-(1) = \delta(0) = \gamma(1) = \gamma^-(0)$이므로, 같은 항목의 (3)에 의해 $\delta^- \ast \gamma^-$가 정의된다. $(\gamma \ast \delta)^-$와 $\delta^- \ast \gamma^-$는 둘 다 $[0, 1]$ 위의 함수이므로, $t \in [0, 1]$마다 값이 같음을 보이면 된다.

*$0 \le t \le \tfrac{1}{2}$인 경우.* $\tfrac{1}{2} \le 1 - t \le 1$이므로 (3)의 둘째 식에 의해
$$
\begin{aligned}
(\gamma \ast \delta)^-(t) &= (\gamma \ast \delta)(1 - t) \\
&= \delta(1 - 2t)
\end{aligned}
$$
이다. 한편 (3)의 첫째 식과 (2)에 의해 $(\delta^- \ast \gamma^-)(t) = \delta^-(2t) = \delta(1 - 2t)$이다.

*$\tfrac{1}{2} \le t \le 1$인 경우.* $0 \le 1 - t \le \tfrac{1}{2}$이므로 (3)의 첫째 식에 의해 $(\gamma \ast \delta)^-(t) = \gamma(2 - 2t)$이다. 한편 (3)의 둘째 식과 (2)에 의해
$$
\begin{aligned}
(\delta^- \ast \gamma^-)(t) &= \gamma^-(2t - 1) \\
&= \gamma(2 - 2t)
\end{aligned}
$$
이다.

두 경우가 $[0, 1]$을 덮으므로 두 함수는 같다. ($t = \tfrac{1}{2}$에서는 두 경우의 식이 모두 쓰이고, 값은 $\delta(0) = \gamma(1)$로 같다.)

**2.** $\gamma^-(0) = \gamma(1)$이므로 $\gamma \ast \gamma^-$가 정의된다. 1을 $\delta = \gamma^-$에 쓰면 $(\gamma \ast \gamma^-)^- = (\gamma^-)^- \ast \gamma^-$이고, 연속 경로 항목의 (2)에 의해 $(\gamma^-)^- = \gamma$이므로 이것은 $\gamma \ast \gamma^-$이다.
:::

:::exercise[경로연결 집합에 연속 경로로 이어진 점들]
$(X, \mathcal{T})$가 위상공간이고 $A \subseteq B \subseteq X$이며 $A$는 $X$의 경로연결 부분집합이라 하자.

1. $B$의 모든 점 $b$에 대하여, $b$에서 $A$의 어떤 점으로 가는 $X$의 연속 경로 가운데 상이 $B$의 부분집합인 것이 있다고 하자. 그러면 $B$가 $X$의 경로연결 부분집합임을 보여라.
2. 1에서 "상이 $B$의 부분집합인"이라는 조건을 빼면 결론이 성립하지 않을 수 있음을 $X = \mathbb{R}$, $A = \{0\}$, $B = \{0, 1\}$로 보여라.
:::

:::solution
연속 경로와 그 상, $\gamma^-$, $\gamma \ast \delta$는 [[continuous-path|연속 경로]]의 것이고, 경로연결 부분집합은 [[path-connected-space|경로연결 공간]]의 것이다.

**1.** 경로연결 공간 항목의 (1)에 의해, $B$의 모든 점 $b$, $b'$에 대하여 $b$에서 $b'$로 가는 $X$의 연속 경로 가운데 상이 $B$에 포함되는 것이 있음을 보이면 된다.

가정에 의해 $b$에서 어떤 $a \in A$로 가는 연속 경로 $\gamma$로서 상이 $B$에 포함되는 것이 있고, $b'$에서 어떤 $a' \in A$로 가는 연속 경로 $\gamma'$으로서 상이 $B$에 포함되는 것이 있다. $A$가 경로연결이므로 경로연결 공간 항목의 (1)에 의해 $a$에서 $a'$로 가는 연속 경로 $\alpha$로서 상이 $A$에 포함되는 것이 있다. 연속 경로 항목의 (2)에 의해 $\gamma'^-$는 $a'$에서 $b'$로 가는 연속 경로이고 그 상은 $\gamma'$의 상과 같다.

$\gamma(1) = a = \alpha(0)$이므로 연속 경로 항목의 (3)에 의해 $\gamma \ast \alpha$는 $b$에서 $a'$로 가는 연속 경로이고, 그 상은 $\gamma$의 상과 $\alpha$의 상의 합집합이다. $(\gamma \ast \alpha)(1) = a' = \gamma'^-(0)$이므로 다시 (3)에 의해 $(\gamma \ast \alpha) \ast \gamma'^-$는 $b$에서 $b'$로 가는 연속 경로이고, 그 상은 세 연속 경로 $\gamma$, $\alpha$, $\gamma'^-$의 상의 합집합이다. 세 상은 모두 $B$에 포함되므로($A \subseteq B$) 이 연속 경로의 상은 $B$에 포함된다.

$B = \emptyset$이면 따질 점이 없으므로 이 논법은 $B \ne \emptyset$일 때만 쓰인다. 이때 가정은 $A \ne \emptyset$을 요구한다.

**2.** [[path-connected-subsets-of-reals|실수의 경로연결 부분집합]]의 (3)에 의해 $1$에서 $0$으로 가는 $\mathbb{R}$의 연속 경로 $\lambda(t) = 1 - t$가 있고, $0$에서 $0$으로 가는 상수 연속 경로가 있으므로 $B$의 두 점은 모두 $X$ 안에서 $A$의 점 $0$으로 가는 연속 경로를 갖는다. $A = \{0\}$은 경로연결 공간 항목의 (4)의 (i)에 의해 경로연결이다. 그러나 $B = \{0, 1\}$은 $0 < \tfrac{1}{2} < 1$인 $\tfrac{1}{2}$을 갖지 않으므로 사이의 점을 모두 갖지 않고, 실수의 경로연결 부분집합 항목의 (1)에 의해 $\mathbb{R}$의 경로연결 부분집합이 아니다. 실제로 $1$에서 $0$으로 가는 $\mathbb{R}$의 연속 경로는 같은 항목의 (4)에 의해 값 $\tfrac{1}{2}$을 취하므로, 그 상은 늘 $B$ 밖의 점을 갖는다.
:::

:::exercise[두 좌표가 모두 유리수인 점을 뺀 평면]
$\mathbb{R} \times \mathbb{R}$에 보통 위상을 주고 $X = (\mathbb{R} \times \mathbb{R}) - (\mathbb{Q} \times \mathbb{Q})$라 하자. 곧 $X$는 두 좌표 가운데 적어도 하나가 무리수인 점 전체이다. $X$가 경로연결 부분집합임을 보여라.
:::

:::solution
연속 경로는 [[continuous-path|연속 경로]]의 것이고, 경로연결 부분집합은 [[path-connected-space|경로연결 공간]]의 것이다. 이 풀이는 문제 3의 1을 쓴다.

[[open-and-closed-sets-of-reals|실수의 열린집합과 닫힌집합]]의 (6)의 (i)에 의해 $0 < z < 1$인 무리수 $z$가 있다. 이 $z$를 고정하고
$$
L = (\{z\} \times \mathbb{R}) \cup (\mathbb{R} \times \{z\})
$$
로 둔다.

*$L$은 $X$에 포함되는 경로연결 부분집합이다.* $L$의 점은 첫째 좌표나 둘째 좌표가 무리수 $z$이므로 $\mathbb{Q} \times \mathbb{Q}$에 들지 않아 $L \subseteq X$이다. $\{z\}$는 경로연결 공간 항목의 (4)의 (i)에 의해, $\mathbb{R}$은 [[path-connected-subsets-of-reals|실수의 경로연결 부분집합]]의 (2)에 의해 경로연결이므로, [[product-of-path-connected-spaces|두 경로연결 공간의 곱]]의 (3)에 의해 $\{z\} \times \mathbb{R}$과 $\mathbb{R} \times \{z\}$는 경로연결 부분집합이다. 둘은 $(z, z)$를 함께 가지므로 [[union-of-path-connected-sets|경로연결 집합의 합집합]]의 (2)에 의해 $L$은 경로연결이다. 경로연결 공간 항목의 (1)의 둘째 문장에 의해 $L$은 위상공간 $X$의 경로연결 부분집합이기도 하다.

*$X$의 점마다 $L$로 가는 연속 경로가 $X$ 안에 있다.* $(a, b) \in X$라 하자. $(a, b) \notin \mathbb{Q} \times \mathbb{Q}$이므로 $a$가 무리수이거나 $b$가 무리수이다.

$a$가 무리수인 경우. 실수의 경로연결 부분집합 항목의 (3)에 의해 $\lambda(t) = b + t(z - b)$는 $b$에서 $z$로 가는 $\mathbb{R}$의 연속 경로이고, $a$의 상수 연속 경로(연속 경로 항목의 (1))와 짝지으면 두 경로연결 공간의 곱 항목의 (1)에 의해 $t$에서의 값이 $(a, \lambda(t))$인 함수는 $(a, b)$에서 $(a, z) \in L$로 가는 $\mathbb{R} \times \mathbb{R}$의 연속 경로이다. 그 값은 모두 첫째 좌표가 무리수 $a$이므로 $X$에 든다.

$b$가 무리수인 경우. 같은 방법으로 $t$에서의 값이 $(a + t(z - a), b)$인 함수는 $(a, b)$에서 $(z, b) \in L$로 가는 연속 경로이고, 그 값은 둘째 좌표가 무리수 $b$이므로 $X$에 든다.

어느 경우든 $(a, b)$에서 $L$의 점으로 가는 연속 경로로서 상이 $X$에 포함되는 것이 있다. 문제 3의 1을 공간 $\mathbb{R} \times \mathbb{R}$과 $A = L \subseteq B = X$에 쓰면 $X$는 경로연결 부분집합이다.
:::

:::exercise[T 자 모양과 닫힌구간]
$\mathbb{R} \times \mathbb{R}$(보통 위상)의 부분집합
$$
\begin{aligned}
T = {} & ([-1, 1] \times \{0\}) \\
& \cup (\{0\} \times [-1, 0])
\end{aligned}
$$
에 부분공간 위상을 준다. $T$와 $[0, 1]$이 위상동형이 아님을 보여라.
:::

:::solution
연결 부분집합은 [[connected-space|연결공간]]의 것이고, 연결 성분은 [[connected-component|연결 성분]]의 것이며, 위상동형사상과 $\simeq$는 [[homeomorphism|위상동형사상]]의 것이다. "원소를 $n$개 갖는다"는 [[finite-set|유한집합]]의 것이다.

위상동형사상 $f : T \to [0, 1]$이 있다고 하자. $p = (0, 0)$, $c = f(p)$라 하면 [[removing-a-point|점을 빼서 위상동형이 아님을 보이기]]의 (1)에 의해 $T - \{p\} \simeq [0, 1] - \{c\}$이다.

*$T - \{p\}$의 연결 성분은 셋이다.* $E = T - \{p\}$로 두고
$$
\begin{aligned}
E_1 &= [-1, 0) \times \{0\}, \\
E_2 &= (0, 1] \times \{0\}, \\
E_3 &= \{0\} \times [-1, 0)
\end{aligned}
$$
로 둔다. $T$의 점 $(x, y)$는 $y = 0$이고 $-1 \le x \le 1$이거나, $x = 0$이고 $-1 \le y \le 0$이다. $p$를 빼면 앞쪽은 $x < 0$ 또는 $0 < x$이고, 뒤쪽은 $y < 0$이다([[real-order-axioms|실수의 순서 공리]]의 (W1)과 $\le$의 정의). 그래서 $E = E_1 \cup E_2 \cup E_3$이다. $E_1$의 점은 첫째 좌표가 음수, $E_2$의 점은 양수, $E_3$의 점은 첫째 좌표가 $0$이므로 세 집합은 서로 만나지 않는다. $(-1, 0) \in E_1$, $(1, 0) \in E_2$, $(0, -1) \in E_3$이므로 셋은 공집합이 아니고 서로 다르다.

[[open-and-closed-sets-of-reals|실수의 열린집합과 닫힌집합]]의 (1)과 [[product-topology|두 공간의 곱위상]]의 (4)에 의해 $\{x : x < 0\} \times \mathbb{R}$, $\{x : 0 < x\} \times \mathbb{R}$, $\mathbb{R} \times \{y : y < 0\}$은 $\mathbb{R} \times \mathbb{R}$의 열린집합이고, 이것들과 $E$의 교집합은 차례로 $E_1$, $E_2$, $E_3$이다($E_3$의 점은 첫째 좌표가 $0$이고, $E_1$, $E_2$의 점은 둘째 좌표가 $0$이기 때문이다). 그래서 셋은 $E$에서 열려 있다. $[-1, 0)$, $(0, 1]$은 [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2)에 의해, 한 점 집합 $\{0\}$은 연결공간 항목의 (5)의 (i)에 의해 연결 부분집합이므로, [[product-of-connected-spaces|두 연결공간의 곱]]의 (3)에 의해 셋은 연결 부분집합이다. [[clopen-sets-and-components|열려 있고 닫혀 있는 집합과 연결 성분]]의 (3)에 의해 $E$의 연결 성분 전체의 집합은 $\{E_1, E_2, E_3\}$이다. $k$를 $E_k$로 보내는 함수 $\{1, 2, 3\} \to \{E_1, E_2, E_3\}$은 셋이 서로 다르므로 전단사이고, 이 집합은 원소를 $3$개 갖는다.

*$[0, 1] - \{c\}$의 연결 성분은 하나이거나 둘이다.* [[connected-components-examples|연결 성분의 예]]의 (3)을 $S = [0, 1]$, $p = c$에 쓴다. $L = [0, 1] \cap \{x : x < c\}$와 $R = [0, 1] \cap \{x : c < x\}$가 둘 다 공집합이 아니면 (i)에 의해 연결 성분은 정확히 $L$과 $R$ 둘이고, 원소를 $2$개 갖는다. 한쪽이 공집합이면 (ii)에 의해 $[0, 1] - \{c\}$는 연결이다. $0 \ne 1$이므로 $0$과 $1$ 가운데 적어도 하나는 $c$와 달라 $[0, 1] - \{c\}$에 들고, 이 집합은 공집합이 아니어서 연결 성분 항목의 (7)에 의해 연결 성분 전체의 집합은 원소를 $1$개 갖는다.

[[continuous-maps-and-components|연속함수와 연결 성분]]의 (3)에 의해 $[0, 1] - \{c\}$의 연결 성분 전체의 집합도 원소를 $3$개 가져야 한다. 그런데 그 집합은 원소를 $1$개나 $2$개 가지므로, [[number-of-elements-is-unique|원소의 개수의 유일성]]의 (1)에 의해 $3 = 1$이거나 $3 = 2$가 되어 어긋난다. 따라서 $T$와 $[0, 1]$은 위상동형이 아니다.
:::

:::exercise[세 연속 경로를 잇는 두 방법]
$\mathbb{R}$에서 $\gamma(t) = t$, $\delta(t) = 1 + t$, $\varepsilon(t) = 2 + t$로 정한 연속 경로를 생각한다.

1. $(\gamma \ast \delta) \ast \varepsilon$과 $\gamma \ast (\delta \ast \varepsilon)$이 둘 다 정의되고, 둘 다 $0$에서 $3$으로 가며 상이 같음을 보여라.
2. 두 연속 경로의 $t = \tfrac{1}{4}$에서의 값을 구하고, $(\gamma \ast \delta) \ast \varepsilon \ne \gamma \ast (\delta \ast \varepsilon)$임을 보여라.
3. $c$를 $1$의 상수 연속 경로라 할 때 $\gamma \ast c \ne \gamma$임을 보여라.
:::

:::solution
연속 경로, 상수 연속 경로, 이은 연속 경로는 [[continuous-path|연속 경로]]의 것이다. [[path-connected-subsets-of-reals|실수의 경로연결 부분집합]]의 (3)에 의해 $\gamma$, $\delta$, $\varepsilon$은 차례로 $0$에서 $1$로, $1$에서 $2$로, $2$에서 $3$으로 가는 연속 경로이다.

**1.** $\gamma(1) = 1 = \delta(0)$이므로 연속 경로 항목의 (3)에 의해 $\gamma \ast \delta$는 $0$에서 $2$로 가는 연속 경로이고, $(\gamma \ast \delta)(1) = 2 = \varepsilon(0)$이므로 $(\gamma \ast \delta) \ast \varepsilon$은 $0$에서 $3$으로 가는 연속 경로이다. 같은 방법으로 $\delta \ast \varepsilon$은 $1$에서 $3$으로 가고, $\gamma(1) = 1 = (\delta \ast \varepsilon)(0)$이므로 $\gamma \ast (\delta \ast \varepsilon)$은 $0$에서 $3$으로 간다. (3)의 상에 관한 문장을 두 번씩 쓰면 두 연속 경로의 상은 모두 $\gamma$, $\delta$, $\varepsilon$의 상의 합집합이다.

**2.** $\tfrac{1}{4} \le \tfrac{1}{2}$이므로 (3)의 첫째 식에 의해
$$
\begin{aligned}
((\gamma \ast \delta) \ast \varepsilon)(\tfrac{1}{4}) &= (\gamma \ast \delta)(\tfrac{1}{2}) \\
&= \gamma(1) = 1, \\
(\gamma \ast (\delta \ast \varepsilon))(\tfrac{1}{4}) &= \gamma(\tfrac{1}{2}) = \tfrac{1}{2}
\end{aligned}
$$
이다. $1 \ne \tfrac{1}{2}$이므로 두 함수는 $\tfrac{1}{4}$에서 값이 다르고, [[function|함수]]의 "함수의 같음"에 의해 같은 함수가 아니다. 이 예에서는 시작점, 끝점, 상이 모두 같은데도 잇는 방법에 따라 다른 연속 경로가 나온다.

**3.** $c(0) = 1 = \gamma(1)$이므로 $\gamma \ast c$가 정의된다. (3)의 첫째 식에 의해 $(\gamma \ast c)(\tfrac{1}{2}) = \gamma(1) = 1$이고 $\gamma(\tfrac{1}{2}) = \tfrac{1}{2}$이므로 $\gamma \ast c \ne \gamma$이다.
:::
