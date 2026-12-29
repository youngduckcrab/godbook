---
written_by: Claude
status: reviewed
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 11, 'Discriminating between two states'와 'An optimal measurement', 341–343쪽 — 문제 '두 상태벡터를 가장 잘 구별하는 직교사영'과 같은 발상(두 밀도작용소의 차의 고유벡터로 측정을 만들어 맞힐 확률을 가장 크게 한다). 문제는 상태벡터 둘을 같은 확률로 고르는 경우이고, 고유벡터를 두 상태벡터로 직접 적는다"
  - ref: de-wolf-quantum-computing
    loc: "Chapter 15, Exercise 7, 134쪽 — 문제 '두 상태벡터를 가장 잘 구별하는 직교사영'과 같은 발상(같은 확률로 고른 두 밀도작용소를 구별하는 사영 측정)"
added: 2026-12-29
---

:::exercise[먼저 한 측정 때문에 나타나는 자리]
$X = \{1, 2, 3\}$이고 $\psi = \tfrac{1}{\sqrt{2}}(e_1 + ie_2)$, $b = \tfrac{1}{\sqrt{3}}(e_1 + e_2 + e_3)$이라 하자. $P_0 = bb^*$, $P_1 = \mathsf{I} - bb^*$로 둔다.

1. $\psi$를 $(P_0, P_1)$로 잴 때 두 결과의 확률과 측정 뒤 상태벡터를 구하라.
2. $(P_0, P_1)$로 잰 다음 기준 측정을 할 때, 둘째 결과가 $3$일 확률을 구하라. $\psi$를 바로 기준 측정으로 잴 때 $3$이 나올 확률과 견주어라.
:::

:::solution
$\lVert \psi \rVert^2 = \tfrac{1}{2}(1 + 1) = 1$이고 $\lVert b \rVert^2 = 1$이다. [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]]의 (5)의 (ii)와 (v)에 의해 $P_0$과 $P_1$은 직교사영이고 합이 $\mathsf{I}$이므로 $(P_0, P_1)$은 [[projective-measurement|사영 측정]]이다.

**1.** $\langle \psi, b \rangle = \tfrac{1}{\sqrt{6}}(1 + i)$이므로 $P_0\psi = \langle \psi, b \rangle\, b = \tfrac{1 + i}{\sqrt{6}}\, b$이고, 결과 $0$의 확률은 $\tfrac{|1 + i|^2}{6} = \tfrac{1}{3}$이다. 측정 뒤 상태벡터는
$$
\sqrt{3} \cdot \tfrac{1 + i}{\sqrt{6}}\, b = \tfrac{1 + i}{\sqrt{2}}\, b
$$
로, $b$와 전역 위상만 다르다.

$P_0\psi = \tfrac{1 + i}{3\sqrt{2}}(e_1 + e_2 + e_3)$이고 $\psi = \tfrac{1}{3\sqrt{2}}(3e_1 + 3ie_2)$이므로
$$
\begin{aligned}
P_1\psi &= \psi - P_0\psi \\
&= \tfrac{1}{3\sqrt{2}}\bigl((2 - i)e_1 \\
&\qquad + (-1 + 2i)e_2 - (1 + i)e_3\bigr)
\end{aligned}
$$
이다. 결과 $1$의 확률은 $\tfrac{1}{18}(5 + 5 + 2) = \tfrac{2}{3}$이다. $\sqrt{\tfrac{3}{2}} \cdot \tfrac{1}{3\sqrt{2}} = \tfrac{1}{2\sqrt{3}}$이므로 측정 뒤 상태벡터는
$$
\begin{aligned}
\tfrac{1}{2\sqrt{3}}\bigl(&(2 - i)e_1 + (-1 + 2i)e_2 \\
&- (1 + i)e_3\bigr)
\end{aligned}
$$
이다.

**2.** 사영 측정의 (7)에 의해 첫 결과가 $a$이고 둘째 결과가 $3$일 확률은 $\lVert e_3e_3^*P_a\psi \rVert^2 = |(P_a\psi)(3)|^2$이다. 1의 두 벡터에서 읽으면
$$
\begin{aligned}
|(P_0\psi)(3)|^2 &= \tfrac{|1 + i|^2}{18} = \tfrac{1}{9}, \\
|(P_1\psi)(3)|^2 &= \tfrac{|1 + i|^2}{18} = \tfrac{1}{9}
\end{aligned}
$$
이다. 두 경우는 서로 겹치지 않으므로 둘째 결과가 $3$일 확률은 $\tfrac{2}{9}$이다.

$\psi(3) = 0$이므로 $\psi$를 바로 기준 측정으로 재면 $3$이 나올 확률은 $0$이다. 앞에서 한 측정이 상태벡터를 바꾸었기 때문에 나올 수 없던 결과가 나온다. $P_0\psi$와 $P_1\psi$의 셋째 성분은 더하면 $0$이지만, 확률은 성분을 더하기 전에 절댓값의 제곱을 따로 잡아 더한 것이다.
:::

:::exercise[큐비트의 ±1 관측량 모두 찾기]
$a, b, c, d$가 실수이고 $A = a\,\mathsf{I} + b\,\mathsf{X} + c\,\mathsf{Y} + d\,\mathsf{Z}$라 하자.

1. $AA = (a^2 + b^2 + c^2 + d^2)\,\mathsf{I} + 2a(b\,\mathsf{X} + c\,\mathsf{Y} + d\,\mathsf{Z})$임을 보여라.
2. $A$가 $\pm 1$ 관측량인 것은 정확히 $A = \mathsf{I}$이거나 $A = -\mathsf{I}$이거나, $a = 0$이고 $b^2 + c^2 + d^2 = 1$일 때임을 보여라. 큐비트의 $\pm 1$ 관측량은 모두 이 꼴인가?
3. $A$가 $\pm 1$ 관측량이고 $A \ne \mathsf{I}$, $A \ne -\mathsf{I}$이면 $1$과 $-1$이 모두 $A$의 고윳값임을 보여라.
:::

:::solution
**1.** $N = b\,\mathsf{X} + c\,\mathsf{Y} + d\,\mathsf{Z}$로 두면 $AA = a^2\,\mathsf{I} + 2aN + NN$이다. $NN$을 전개하면 같은 것끼리의 곱에서 [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]]의 (1)에 의해 $(b^2 + c^2 + d^2)\,\mathsf{I}$가 나온다. 서로 다른 두 파울리 작용소 $P$, $Q$의 곱은 $PQ + QP$에 같은 계수를 곱한 꼴로 묶이고, 같은 항목의 (2)에 의해 $PQ + QP = o$이다. 따라서 $NN = (b^2 + c^2 + d^2)\,\mathsf{I}$이고 주장한 식을 얻는다.

**2.** 파울리 작용소와 아다마르 작용소의 (4)에 의해 $A$는 자기수반, 곧 관측량이다. 그러므로 $A$가 [[observable-and-expectation|±1 관측량]]인 것은 정확히 $AA = \mathsf{I}$일 때이다. 같은 (4)에 의해 $\mathsf{I}$, $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$의 계수는 하나로 정해지므로, 1에 의해 $AA = \mathsf{I}$인 것은 정확히
$$
\begin{aligned}
a^2 + b^2 + c^2 + d^2 &= 1, \\
ab = ac = ad &= 0
\end{aligned}
$$
일 때이다. $a \ne 0$이면 $b = c = d = 0$이고 $a^2 = 1$이므로 $A = \mathsf{I}$이거나 $A = -\mathsf{I}$이다. $a = 0$이면 $b^2 + c^2 + d^2 = 1$이다. 거꾸로 이 세 경우에 두 줄의 식이 성립한다.

(4)에 의해 큐비트의 자기수반 작용소는 모두 실수 $a$, $b$, $c$, $d$로 이렇게 쓰이므로, 큐비트의 $\pm 1$ 관측량은 모두 이 꼴이다.

**3.** 2에 의해 $a = 0$이고, 파울리 작용소와 아다마르 작용소의 (4)에 의해 $\operatorname{tr} A = 2a = 0$이다. 관측량과 기댓값의 (3)의 (ii)에 의해 $P_+ = \tfrac{1}{2}(\mathsf{I} + A)$와 $P_- = \tfrac{1}{2}(\mathsf{I} - A)$는 직교사영이고 그 상은 $\operatorname{Ker}(A - \mathsf{I})$와 $\operatorname{Ker}(A + \mathsf{I})$이다. $\operatorname{tr} \mathsf{I} = 2$이므로 두 대각합은 모두 $1$이고, [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]]의 (5)의 (iii)에 의해 두 핵의 차원은 모두 $1$이다. 따라서 $1$과 $-1$은 모두 고윳값이다.
:::

:::exercise[두 분산의 합]
$X$가 레지스터, $A$와 $B$가 $X$의 관측량, $\psi$가 $X$의 상태벡터라 하자.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &\operatorname{Var}_\psi(A) + \operatorname{Var}_\psi(B) \\
   &\quad \ge \bigl|\langle (AB - BA)\psi, \psi \rangle\bigr|
   \end{aligned}
   $$
2. 큐비트에서 $A = \mathsf{X}$, $B = \mathsf{Z}$이고 $\psi = \alpha e_0 + \beta e_1$이며 $\alpha$, $\beta$는 $\alpha^2 + \beta^2 = 1$인 실수라 하자. 1의 부등식의 양변을 구하라.
:::

:::solution
**1.** $s = \operatorname{Var}_\psi(A)$, $t = \operatorname{Var}_\psi(B)$, $q = |\langle (AB - BA)\psi, \psi \rangle|$로 두자. [[observable-and-expectation|관측량과 기댓값]]의 (2)에 의해 $s$와 $t$는 노름의 제곱이므로 $0$ 이상이다. [[uncertainty-for-observables|두 관측량의 불확정성]]의 (3)에 의해 $st \ge \tfrac{1}{4}q^2$이므로
$$
(s + t)^2 = (s - t)^2 + 4st \ge 4st \ge q^2
$$
이다. $s + t$와 $q$는 모두 $0$ 이상이므로 $s + t \ge q$이다.

**2.** [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]]의 (2)에 의해 $\mathsf{X}\mathsf{Z} - \mathsf{Z}\mathsf{X} = -2i\,\mathsf{Y}$이다. $\mathsf{Y}\psi = -i\beta e_0 + i\alpha e_1$이고 $\alpha$, $\beta$는 실수이므로
$$
\langle \mathsf{Y}\psi, \psi \rangle = -i\beta\alpha + i\alpha\beta = 0
$$
이다. 따라서 오른쪽은 $0$이다.

$\mathsf{X}\psi = \beta e_0 + \alpha e_1$이고 $\mathsf{Z}\psi = \alpha e_0 - \beta e_1$이므로 두 기댓값은 $2\alpha\beta$와 $\alpha^2 - \beta^2$이다. $\mathsf{X}$와 $\mathsf{Z}$는 $\pm 1$ 관측량이므로 관측량과 기댓값의 (3)의 (ii)에 의해 왼쪽은
$$
\begin{aligned}
&2 - \bigl(4\alpha^2\beta^2 + (\alpha^2 - \beta^2)^2\bigr) \\
&\quad = 2 - (\alpha^2 + \beta^2)^2 = 1
\end{aligned}
$$
이다. 두 분산의 합은 이런 상태벡터 모두에서 $1$인데, 1의 부등식은 그 합이 $0$ 이상이라는 것만 말해 준다.
:::

:::exercise[두 상태벡터를 맞바꾸는 반사]
$X$가 레지스터이고, 상태벡터 $\varphi \in \mathbb{C}^X$에 대하여 $F_\varphi = \mathsf{I} - 2\varphi\varphi^*$로 두자. $u$, $v$는 $X$의 상태벡터이고 $u \ne v$라 하자.

1. $F_\varphi$는 자기수반인 유니터리 사상이고 $F_\varphi F_\varphi = \mathsf{I}$임을 보여라.
2. $\langle u, v \rangle$가 실수이면 $F_\varphi u = v$이고 $F_\varphi v = u$인 상태벡터 $\varphi$가 있음을 보여라.
3. $\langle u, v \rangle$가 실수가 아니면 $Tu = v$인 자기수반 작용소 $T$가 없음을 보여라. 이때 $Tu = v$, $Tv = u$인 유니터리 사상 $T$는 있을 수 있는가?
:::

:::solution
**1.** [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]]의 (5)의 (ii)에 의해 $P = \varphi\varphi^*$는 직교사영이므로 $P^* = P$, $PP = P$이다. 따라서 $F_\varphi^* = F_\varphi$이고
$$
F_\varphi F_\varphi = \mathsf{I} - 4P + 4PP = \mathsf{I}
$$
이다. $F_\varphi^*F_\varphi = \mathsf{I}$이므로 [[unitary-map|유니터리 사상]]의 (5)에 의해 $F_\varphi$는 유니터리 사상이다.

**2.** $u - v \ne 0$이므로 $\varphi = \lVert u - v \rVert^{-1}(u - v)$는 [[quantum-state-vector|상태벡터와 전역 위상]]의 (4)에 의해 상태벡터이다. $\langle u, v \rangle$가 실수이므로 $\langle u, u - v \rangle = 1 - \langle u, v \rangle$도 실수이고
$$
\begin{aligned}
\lVert u - v \rVert^2 &= 2 - 2\operatorname{Re}\langle u, v \rangle \\
&= 2\langle u, u - v \rangle
\end{aligned}
$$
이다. 그러므로
$$
\begin{aligned}
F_\varphi u &= u - 2\langle u, \varphi \rangle\, \varphi \\
&= u - \frac{2\langle u, u - v \rangle}{\lVert u - v \rVert^2}(u - v) \\
&= u - (u - v) = v
\end{aligned}
$$
이다. 양변에 $F_\varphi$를 쓰면 1에 의해 $u = F_\varphi v$이다.

**3.** $T$가 자기수반이고 $Tu = v$이면 $\langle Tu, u \rangle = \langle v, u \rangle$는 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]]의 (2)에 의해 실수이고, 그 켤레인 $\langle u, v \rangle$도 실수이다. 따라서 $\langle u, v \rangle$가 실수가 아니면 그런 $T$는 없다.

유니터리 사상도 없다. $T$가 유니터리 사상이고 $Tu = v$, $Tv = u$이면 $\langle u, v \rangle = \langle Tu, Tv \rangle = \langle v, u \rangle = \overline{\langle u, v \rangle}$이므로 $\langle u, v \rangle$가 실수이다. 예컨대 $u = e_0$과 $v = \tfrac{1}{\sqrt{2}}(ie_0 + e_1)$은 어떤 유니터리 사상으로도 서로 맞바꿀 수 없다. 전역 위상만 바꾼 $v' = -iv = \tfrac{1}{\sqrt{2}}(e_0 - ie_1)$에서는 $\langle u, v' \rangle = \tfrac{1}{\sqrt{2}}$이 실수이므로 2의 반사가 $u$와 $v'$을 맞바꾼다.
:::

:::exercise[재는 순서를 바꾸어도 되는 두 측정]
$(P_a)_{a \in A}$와 $(Q_b)_{b \in B}$가 레지스터 $X$의 사영 측정이라 하자. 다음 둘이 서로 같음을 보여라.

- (가) $X$의 모든 상태벡터 $\psi$와 모든 $a \in A$, $b \in B$에서, $(P_a)$로 재고 $(Q_b)$로 재어 차례로 $a$, $b$가 나올 확률과 $(Q_b)$로 재고 $(P_a)$로 재어 차례로 $b$, $a$가 나올 확률이 같다.
- (나) 모든 $a \in A$, $b \in B$에서 $P_aQ_b = Q_bP_a$이다.
:::

:::solution
[[projective-measurement|사영 측정]]의 (7)에 의해 (가)는 모든 $\psi$, $a$, $b$에서 $\lVert Q_bP_a\psi \rVert^2 = \lVert P_aQ_b\psi \rVert^2$이라는 말이다.

**(나)이면 (가)이다.** $Q_bP_a\psi = P_aQ_b\psi$이므로 두 노름이 같다.

**(가)이면 (나)이다.** $a$, $b$를 정하고 $P = P_a$, $Q = Q_b$로 쓰자. 둘은 직교사영이므로 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]]의 (5)의 (i)에 의해 자기수반이고 $PP = P$, $QQ = Q$이다. 따라서
$$
\begin{aligned}
\lVert QP\psi \rVert^2 &= \langle PQQP\psi, \psi \rangle \\
&= \langle PQP\psi, \psi \rangle
\end{aligned}
$$
이고, 마찬가지로 $\lVert PQ\psi \rVert^2 = \langle QPQ\psi, \psi \rangle$이다. $D = PQP - QPQ$로 두면 $D$는 자기수반이고, (가)에 의해 모든 상태벡터 $\psi$에서 $\langle D\psi, \psi \rangle = 0$이다.

$D = o$이다. $\lambda$가 $D$의 고윳값이고 $\psi$가 $\lambda$에 속하는 고유벡터인 상태벡터이면 $0 = \langle D\psi, \psi \rangle = \lambda$이다. 고윳값이 $0$뿐이므로 [[observable-and-expectation|관측량과 기댓값]]의 (1)의 (i)에 의해 $D = 0 \cdot P_0 = o$이다. (여기서 $P_0$은 $D$의 고윳값 $0$에 대한 직교사영이다.)

그러므로 $S = PQP = QPQ$로 쓸 수 있고
$$
\begin{aligned}
QPQP &= (QPQ)P = PQPP = S, \\
PQPQ &= P(QPQ) = PPQP = S
\end{aligned}
$$
이다. $C = PQ - QP$로 두면 $C^* = QP - PQ$이고
$$
\begin{aligned}
C^*C &= QPPQ - QPQP \\
&\qquad - PQPQ + PQQP \\
&= S - S - S + S = o
\end{aligned}
$$
이다. 모든 $v \in \mathbb{C}^X$에서 $\lVert Cv \rVert^2 = \langle C^*Cv, v \rangle = 0$이므로 $C = o$, 곧 $PQ = QP$이다.
:::

:::exercise[두 관측량의 확률이 모두 같은 상태벡터]
큐비트의 상태벡터 $\psi = \alpha e_0 + \beta e_1$에 대하여 $\overline{\psi} = \overline{\alpha}\,e_0 + \overline{\beta}\,e_1$로 두자.

1. $\psi = \tfrac{1}{\sqrt{2}}(e_0 + ie_1)$이면, $\mathsf{X}$를 재든 $\mathsf{Z}$를 재든 $\psi$와 $\overline{\psi}$에서 결과의 확률이 같지만 둘은 전역 위상만 다른 것이 아님을 보여라.
2. $\psi$, $\varphi$가 큐비트의 상태벡터이고 $\mathsf{X}$를 잴 때와 $\mathsf{Z}$를 잴 때의 확률이 모두 같다고 하자. $\varphi$는 $\psi$와 전역 위상만 다르거나 $\overline{\psi}$와 전역 위상만 다름을 보여라.
:::

:::solution
[[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]]의 (1)에 의해 $\mathsf{X}$, $\mathsf{Y}$, $\mathsf{Z}$는 $\pm 1$ 관측량이다. [[observable-and-expectation|관측량과 기댓값]]의 (3)의 (ii)에 의해 이런 관측량에서는 두 확률이 같은 것과 기댓값이 같은 것이 서로 같다. $\psi$에서의 세 기댓값을 $x_\psi$, $y_\psi$, $z_\psi$로 쓰자. $\psi = \alpha e_0 + \beta e_1$이면
$$
\begin{aligned}
x_\psi &= \beta\overline{\alpha} + \alpha\overline{\beta} = 2\operatorname{Re}(\alpha\overline{\beta}), \\
y_\psi &= -i\beta\overline{\alpha} + i\alpha\overline{\beta} = -2\operatorname{Im}(\alpha\overline{\beta}), \\
z_\psi &= |\alpha|^2 - |\beta|^2
\end{aligned}
$$
이다. $\overline{\psi}$에서는 $\alpha\overline{\beta}$가 그 켤레로 바뀌므로
$$
\begin{aligned}
x_{\overline{\psi}} &= x_\psi, & y_{\overline{\psi}} &= -y_\psi, & z_{\overline{\psi}} &= z_\psi
\end{aligned}
$$
이다.

**1.** 위의 식에 의해 $\mathsf{X}$와 $\mathsf{Z}$를 잴 때의 확률이 같다. $\overline{\psi} = \tfrac{1}{\sqrt{2}}(e_0 - ie_1)$이고
$$
\langle \psi, \overline{\psi} \rangle = \tfrac{1}{2}(1 + i \cdot i) = 0
$$
이므로 [[quantum-state-vector|상태벡터와 전역 위상]]의 (3)의 (iii)에 의해 둘은 전역 위상만 다른 것이 아니다.

**2.** 먼저 모든 상태벡터 $\psi$에서
$$
\psi\psi^* = \tfrac{1}{2}(\mathsf{I} + x_\psi\mathsf{X} + y_\psi\mathsf{Y} + z_\psi\mathsf{Z})
$$
이다. 파울리 작용소와 아다마르 작용소의 (4)에서 $T = \psi\psi^*$로 두면, [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]]의 (3)에 의해 $\operatorname{tr} T = \langle \psi, \psi \rangle = 1$이고 $\operatorname{tr}(\mathsf{X}T) = \langle \mathsf{X}\psi, \psi \rangle = x_\psi$이며 $\mathsf{Y}$, $\mathsf{Z}$에서도 같기 때문이다.

또 $x_\psi^2 + y_\psi^2 + z_\psi^2 = 1$이다. 위의 세 식에서
$$
\begin{aligned}
x_\psi^2 + y_\psi^2 &= 4|\alpha|^2|\beta|^2, \\
4|\alpha|^2|\beta|^2 + z_\psi^2 &= (|\alpha|^2 + |\beta|^2)^2 = 1
\end{aligned}
$$
이기 때문이다.

이제 가정에 의해 $x_\varphi = x_\psi$, $z_\varphi = z_\psi$이므로 $y_\varphi^2 = y_\psi^2$이다. $y_\varphi = y_\psi$이면 세 기댓값이 모두 같으므로 $\varphi\varphi^* = \psi\psi^*$이고, 상태벡터와 전역 위상의 (3)의 (iii)에 의해 $\varphi$와 $\psi$는 전역 위상만 다르다. $y_\varphi = -y_\psi$이면 $\varphi$의 세 기댓값은 $\overline{\psi}$의 것과 같으므로 같은 이유로 $\varphi$와 $\overline{\psi}$는 전역 위상만 다르다.
:::

:::exercise[두 상태벡터를 가장 잘 구별하는 직교사영]
$u$, $v$가 레지스터 $X$의 상태벡터이고 $d = \sqrt{1 - |\langle u, v \rangle|^2}$이라 하자.

1. $D = uu^* - vv^*$이면 $DDu = d^2u$임을 보여라.
2. $\lVert Pu \rVert^2 - \lVert Pv \rVert^2 = d$인 직교사영 $P$가 있음을 보여라.
3. $u$와 $v$ 가운데 하나를 확률 $\tfrac{1}{2}$씩으로 골라 받고, 사영 측정 $(P, \mathsf{I} - P)$로 재어 첫째 결과이면 $u$, 둘째 결과이면 $v$라고 답한다. 직교사영 $P$를 바꿀 때 맞힐 확률 가운데 가장 큰 값을 구하라. $u = e_0$, $v = \tfrac{1}{5}(3e_0 + 4e_1)$이면 얼마인가?
:::

:::solution
**1.** $uu^*w = \langle w, u \rangle\, u$이므로
$$
\begin{aligned}
Du &= u - \langle u, v \rangle\, v, \\
Dv &= \langle v, u \rangle\, u - v
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
DDu &= Du - \langle u, v \rangle\, Dv \\
&= u - \langle u, v \rangle\, v \\
&\qquad - |\langle u, v \rangle|^2u + \langle u, v \rangle\, v \\
&= d^2u
\end{aligned}
$$
이다.

**2.** $d = 0$이면 $P = o$로 둔다. $d > 0$이라 하자. $w = Du + du$로 두면 1에 의해
$$
Dw = d^2u + d\,Du = dw
$$
이다. $w \ne 0$이다. $w = 0$이면 $Du = -du$이므로 $\langle Du, u \rangle = -d < 0$인데, 1의 첫 식에서 $\langle Du, u \rangle = 1 - |\langle u, v \rangle|^2 = d^2 > 0$이기 때문이다.

$\varphi = \lVert w \rVert^{-1}w$, $P = \varphi\varphi^*$로 두자. $P$는 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]]의 (5)의 (ii)에 의해 직교사영이다. $Pu = \langle u, \varphi \rangle\, \varphi$이므로 $\lVert Pu \rVert^2 = |\langle u, \varphi \rangle|^2 = \langle uu^*\varphi, \varphi \rangle$이고 $v$에서도 같다. 그러므로
$$
\begin{aligned}
\lVert Pu \rVert^2 - \lVert Pv \rVert^2 &= \langle D\varphi, \varphi \rangle \\
&= d\langle \varphi, \varphi \rangle = d
\end{aligned}
$$
이다.

**3.** 맞힐 확률은
$$
\begin{aligned}
&\tfrac{1}{2}\lVert Pu \rVert^2 + \tfrac{1}{2}\lVert (\mathsf{I} - P)v \rVert^2 \\
&\quad = \tfrac{1}{2} + \tfrac{1}{2}\bigl(\lVert Pu \rVert^2 - \lVert Pv \rVert^2\bigr)
\end{aligned}
$$
이다. 여기에 두 벡터가 정하는 작용소와 직교사영의 (5)의 (v)를 썼다. [[distinguishing-state-vectors|상태벡터의 구별]]의 (1)에 의해 괄호 안은 $d$ 이하이고, 2에 의해 $d$가 되는 $P$가 있다. 따라서 가장 큰 값은
$$
\tfrac{1}{2} + \tfrac{1}{2}\sqrt{1 - |\langle u, v \rangle|^2}
$$
이다. 전역 위상만 다르면 $\tfrac{1}{2}$이고 직교하면 $1$이다.

$u = e_0$, $v = \tfrac{1}{5}(3e_0 + 4e_1)$이면 $\langle u, v \rangle = \tfrac{3}{5}$이고 $d = \tfrac{4}{5}$이므로 $\tfrac{9}{10}$이다.
:::
