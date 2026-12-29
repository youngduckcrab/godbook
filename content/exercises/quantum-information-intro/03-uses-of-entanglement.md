---
written_by: Claude
status: reviewed
sources:
  - ref: de-wolf-quantum-computing
    loc: "Chapter 1, Exercise 15, 12쪽 — 문제 '자리가 셋인 레지스터로 아홉 가지를 보내기'와 같은 발상(한쪽에만 쓴 작용소들이 서로 직교하는 상태벡터를 만든다). 강의록은 큐비트와 파울리 작용소 넷이고, 문제는 자리가 셋인 레지스터와 작용소 아홉이다"
  - ref: de-wolf-quantum-computing
    loc: "Chapter 17, Exercise 5, 152쪽 — 문제 '세 사람이 함께 이기는 놀이'의 놀이와, 결정적 전략의 한계가 3/4 이고 양자 전략은 확률 1 로 이긴다는 결론이 같다. 문제는 다른 상태벡터와 관측량 𝖷, 𝖸 를 쓰고 세 작용소의 곱의 고윳값으로 증명한다"
  - ref: de-wolf-quantum-computing
    loc: "Chapter 17, Exercise 7, 152–153쪽 — 문제 '교환하는 관측량으로는 넘지 못하는 CHSH 합'의 1과 같은 항등식(CHSH 합의 작용소의 제곱)을 쓴다. 강의록은 치렐손 한계를 얻는 데 쓰고, 문제는 한 사람의 두 관측량이 교환하는 경우에 쓴다"
added: 2026-12-29
---

:::exercise[다른 벨 상태벡터로 하는 순간이동]
[[quantum-teleportation|순간이동]]의 상황에서 두 사람이 나누어 가진 상태벡터가 $\beta_{00}$이 아니라 $\beta_{cd}$($c, d \in \mathbb{Z}_2$)라 하자. 보내는 사람은 전과 같이 $Q \times A$를 벨 기저로 재어 $(a, b)$를 얻는다.

1. 네 결과의 확률이 모두 $\tfrac{1}{4}$이고, 결과가 $(a, b)$일 때 $B$의 상태벡터는 $\mathsf{X}^c\mathsf{Z}^d\mathsf{Z}^b\mathsf{X}^au$와 전역 위상만 다름을 보여라.
2. 받는 사람이 $c$, $d$를 알고 $(a, b)$를 들은 뒤 $\mathsf{X}^{a + c}\mathsf{Z}^{b + d}$를 쓰면 $B$의 상태벡터가 $u$와 전역 위상만 다름을 보여라.
3. $(c, d) = (1, 1)$, $u = \tfrac{1}{\sqrt{5}}(e_0 + 2e_1)$이고 결과가 $(1, 0)$일 때 고치기 전과 고친 뒤의 $B$의 상태벡터를 구하라.
:::

:::solution
**1.** [[bell-basis|벨 상태벡터]]의 (4)의 (ii)에 의해 $\beta_{cd} = (-1)^{cd}(\mathsf{I} \otimes \mathsf{X}^c\mathsf{Z}^d)\beta_{00}$이다. 순간이동의 (1)의 식에서 $B$에 $(-1)^{cd}\mathsf{X}^c\mathsf{Z}^d$를 쓰면, $(\mathsf{X}^a\mathsf{Z}^b)^* = \mathsf{Z}^b\mathsf{X}^a$이므로
$$
\begin{aligned}
&u \otimes \beta_{cd} \\
&\quad = \tfrac{(-1)^{cd}}{2}\sum_{a, b} \beta_{ab} \otimes \mathsf{X}^c\mathsf{Z}^d\mathsf{Z}^b\mathsf{X}^au
\end{aligned}
$$
이다. $\mathsf{X}^c\mathsf{Z}^d\mathsf{Z}^b\mathsf{X}^a$는 유니터리 사상이므로 $B$의 벡터는 상태벡터이다. [[partial-measurement-of-a-joint-register|일부 레지스터의 측정]]의 (1)의 (ii)에 의해 각 결과의 확률은 $\tfrac{1}{4}$이고, 측정 뒤 상태벡터는 $\beta_{ab} \otimes (-1)^{cd}\mathsf{X}^c\mathsf{Z}^d\mathsf{Z}^b\mathsf{X}^au$이다.

**2.** $\mathsf{X}\mathsf{X} = \mathsf{Z}\mathsf{Z} = \mathsf{I}$이므로 $r, s \in \mathbb{Z}_2$일 때 $\mathsf{X}^r\mathsf{X}^s = \mathsf{X}^{r + s}$이고 $\mathsf{Z}$에서도 같다. 또 $\mathsf{X}\mathsf{Z} = -\mathsf{Z}\mathsf{X}$이므로 $\mathsf{X}$와 $\mathsf{Z}$의 거듭제곱의 자리를 바꾸면 부호만 달라진다. 따라서
$$
\begin{aligned}
&\mathsf{X}^{a + c}\mathsf{Z}^{b + d}\,\mathsf{X}^c\mathsf{Z}^d\mathsf{Z}^b\mathsf{X}^a \\
&\quad = \pm\,\mathsf{X}^{a + c}\mathsf{X}^c\mathsf{X}^a\,\mathsf{Z}^{b + d}\mathsf{Z}^d\mathsf{Z}^b \\
&\quad = \pm\,\mathsf{I}
\end{aligned}
$$
이다($\pm$는 $a, b, c, d$로 정해지는 부호이다). 고친 뒤의 $B$의 상태벡터는 $u$이거나 $-u$이다.

**3.** 고치기 전의 벡터는 1의 식에서 $(-1)^{1}\,\mathsf{X}\mathsf{Z}\mathsf{X}u$이다. 차례로
$$
\begin{aligned}
\mathsf{X}u &= \tfrac{1}{\sqrt{5}}(2e_0 + e_1), \\
\mathsf{Z}\mathsf{X}u &= \tfrac{1}{\sqrt{5}}(2e_0 - e_1), \\
\mathsf{X}\mathsf{Z}\mathsf{X}u &= \tfrac{1}{\sqrt{5}}(-e_0 + 2e_1)
\end{aligned}
$$
이므로 고치기 전의 상태벡터는 $\tfrac{1}{\sqrt{5}}(e_0 - 2e_1)$이다. $a + c = 0$, $b + d = 1$이므로 $\mathsf{Z}$를 쓰고, 고친 뒤는 $\tfrac{1}{\sqrt{5}}(e_0 + 2e_1) = u$이다.
:::

:::exercise[함께 복제되는 상태벡터들]
$X$가 레지스터이고 $v_1, \dots, v_n$($n \ge 1$)이 $X$의 상태벡터라 하자. $W$는 레지스터이고 $\varphi$는 $X \times W$의 상태벡터이다.

1. $\varphi$에서 시작하여 $v_1, \dots, v_n$을 모두 복제하는 유니터리 사상이 있는 것은 정확히 모든 $j$, $k$에서 $\langle v_j, v_k \rangle = 0$이거나 $|\langle v_j, v_k \rangle| = 1$일 때임을 보여라.
2. 이때 $v_1, \dots, v_n$ 가운데 어느 둘도 전역 위상만 다르지 않다면 $n \le |X|$임을 보여라.
:::

:::solution
**1.** 그런 유니터리 사상이 있으면 [[no-cloning-theorem|복제 불가능 정리]]의 (1)의 (i)을 $v_j$, $v_k$에 써서 조건을 얻는다.

거꾸로 조건이 성립한다고 하자. $K$를 $j < k$인 모든 $j$에서 $v_j$와 $v_k$가 전역 위상만 다르지 않은 $k$ 전체의 집합이라 하자. [[quantum-state-vector|상태벡터와 전역 위상]]의 (3)의 (iii)에 의해 $|\langle v_j, v_k \rangle| = 1$인 것은 전역 위상만 다르다는 것이다. $K$의 서로 다른 두 번호 $j$, $k$에서 $v_j$와 $v_k$는 전역 위상만 다르지 않으므로 조건에 의해 $\langle v_j, v_k \rangle = 0$이고, $(v_k)_{k \in K}$는 정규직교 족이다. 복제 불가능 정리의 (3)의 (i)에 의해 $\varphi$에서 시작하여 모든 $v_k$($k \in K$)를 복제하는 유니터리 사상 $U$가 있다.

이제 $m \in \{1, \dots, n\}$이라 하자. $v_m$과 전역 위상만 다른 $v_j$의 번호 $j$ 가운데 가장 작은 것을 $k$라 하면, 전역 위상만 다르다는 관계가 동치관계이므로 $k \in K$이고 $|c| = 1$인 $c$가 있어 $v_m = cv_k$이다. $U(v_k \otimes \varphi) = v_k \otimes v_k \otimes g$이면
$$
\begin{aligned}
U(v_m \otimes \varphi) &= c\,(v_k \otimes v_k \otimes g) \\
&= v_m \otimes v_m \otimes \overline{c}\,g
\end{aligned}
$$
이다. $c \cdot c \cdot \overline{c} = c$이기 때문이다. $\overline{c}\,g$는 $W$의 상태벡터이므로 $U$는 $v_m$도 복제한다.

**2.** 어느 둘도 전역 위상만 다르지 않으면 1의 $K$는 $\{1, \dots, n\}$이고 $v_1, \dots, v_n$은 정규직교이다. [[quantum-register|레지스터와 상태공간]]의 (1)의 (iii)에 의해 $n \le |X|$이다.
:::

:::exercise[자리가 셋인 레지스터로 아홉 가지를 보내기]
$X = \mathbb{Z}_3$이고 $\zeta = \exp(2\pi i/3)$이라 하자. 모든 $x \in \mathbb{Z}_3$에서 $Se_x = e_{x + 1}$, $De_x = \zeta^xe_x$인 $\mathbb{C}^X$의 작용소 $S$, $D$를 생각한다. $\zeta^3 = 1$이므로 $\zeta^x$는 $x$의 대표를 어떻게 잡아도 같다. $\omega_X = \tfrac{1}{\sqrt{3}}\sum_{x \in X} e_x \otimes e_x$이고, $a, b \in \{0, 1, 2\}$일 때 $\gamma_{ab} = (S^aD^b \otimes \mathsf{I})\,\omega_X$로 둔다($S^0 = D^0 = \mathsf{I}$).

1. $S$와 $D$가 유니터리 사상이고, 아홉 벡터 $\gamma_{ab}$가 $\mathbb{C}^{X \times X}$의 정규직교 기저 족임을 보여라.
2. 보내는 사람과 받는 사람이 $\omega_X$의 레지스터를 하나씩 나누어 가졌을 때, 보내는 사람이 자기 레지스터 하나를 넘겨 아홉 가지 가운데 하나를 확률 $1$로 알리는 방법을 말하라.
3. 나누어 가진 것 없이 $X$의 상태벡터 하나를 넘기는 것만으로는 확률 $1$로 가려낼 수 있는 것이 세 가지까지임을 보여라.
:::

:::solution
**1.** $S$는 $x$를 $x + 1$로 보내는 전단사가 주는 사상이고, $(De_x)_{x \in X}$는 절댓값이 $1$인 수를 곱한 $e_x$들이므로 정규직교 족이다. [[quantum-register|레지스터와 상태공간]]의 (4)와 (3)의 (i)에 의해 둘은 유니터리 사상이다. $S^aD^be_x = \zeta^{bx}e_{x + a}$이므로
$$
\gamma_{ab} = \tfrac{1}{\sqrt{3}}\sum_{x \in X} \zeta^{bx}\,e_{x + a} \otimes e_x
$$
이다. 둘째 자리가 다른 항끼리는 직교하므로
$$
\begin{aligned}
&\langle \gamma_{ab}, \gamma_{a'b'} \rangle \\
&\quad = \tfrac{1}{3}\sum_{x \in X} \zeta^{(b - b')x}\,\langle e_{x + a}, e_{x + a'} \rangle
\end{aligned}
$$
이다. $a \ne a'$이면 $a$와 $a'$은 $\mathbb{Z}_3$에서 다르므로 모든 항이 $0$이다. $a = a'$이고 $b = b'$이면 값은 $1$이다. $a = a'$이고 $b \ne b'$이면 $b - b'$은 $3$의 배수가 아니므로 $\{0, b - b', 2(b - b')\}$은 법 $3$으로 $\{0, 1, 2\}$와 같고, 합은 $\tfrac{1}{3}(1 + \zeta + \zeta^2)$이다. [[roots-of-unity|1 의 n제곱근]]의 (6)에 의해 이것은 $0$이다. 그러므로 아홉 벡터는 정규직교 족이고, $|X \times X| = 9$이므로 레지스터와 상태공간의 (1)의 (iii)에 의해 정규직교 기저 족이다.

**2.** 아홉 가지에 $(a, b)$로 번호를 붙인다. 보내는 사람은 자기 레지스터에 $S^aD^b$를 쓰고 그것을 넘긴다. 받는 사람은 두 레지스터를 $(\gamma_{ab})$로 잰다. 상태벡터가 $\gamma_{ab}$이므로 [[projective-measurement|사영 측정]]의 (4)의 (i)에 의해 결과 $(a, b)$의 확률은 $|\langle \gamma_{ab}, \gamma_{ab} \rangle|^2 = 1$이다.

**3.** 가려낼 것마다 상태벡터 $v_k$를 넘기고, 받는 사람이 $X$를 사영 측정으로 재어 확률 $1$로 가려낸다고 하자. $k$라고 답하게 하는 결과들의 직교사영을 더해 하나로 묶으면 $\lVert P_kv_k \rVert^2 = 1$이고, 어느 $k$라고도 답하지 않는 결과는 아무 $k$에나 묶어도 된다. [[distinguishing-state-vectors|상태벡터의 구별]]의 (3)에 의해 $v_k$들은 정규직교 족이고, 그 개수는 $|X| = 3$ 이하이다.
:::

:::exercise[만난 적 없는 두 큐비트가 얽히는 방법]
큐비트 $A$, $C$, $C'$, $B$가 있고 $A \times C \times C' \times B$의 상태벡터가 $\beta_{00} \otimes \beta_{00}$이다. 곧 $A$와 $C$, $C'$과 $B$가 저마다 $\beta_{00}$을 나누어 가졌다. 가운데의 $C \times C'$을 벨 기저로 재어 결과 $(a, b)$를 얻는다.

1. 네 결과의 확률이 모두 $\tfrac{1}{4}$이고, 결과가 $(a, b)$일 때 $A \times B$의 상태벡터가 $\beta_{ab}$임을 보여라.
2. 결과를 들은 뒤 $B$에만 작용소를 하나 써서 $A \times B$의 상태벡터를 $\beta_{00}$으로 만들어라.
3. $C \times C'$을 잰 다음 $A$와 $B$를 기준 측정으로 재어 $x$, $y$를 얻었다. $(a, b)$를 모를 때 $(x, y)$의 네 값의 확률은 얼마인가? $a$를 알면 어떻게 달라지는가?
:::

:::solution
**1.** 첫째 $\beta_{00}$을 $\tfrac{1}{\sqrt{2}}\sum_{x \in \mathbb{Z}_2} e_x \otimes e_x$로 적고, $C$의 $e_x$와 $C' \times B$의 $\beta_{00}$에 [[quantum-teleportation|순간이동]]의 (1)을 쓰면
$$
\begin{aligned}
&\beta_{00} \otimes \beta_{00} \\
&\ = \tfrac{1}{\sqrt{2}}\sum_{x \in \mathbb{Z}_2} e_x \otimes (e_x \otimes \beta_{00}) \\
&\ = \tfrac{1}{2}\sum_{a, b} \tfrac{1}{\sqrt{2}}\sum_{x \in \mathbb{Z}_2} e_x \otimes \beta_{ab} \\
&\qquad\quad \otimes (\mathsf{X}^a\mathsf{Z}^b)^*e_x
\end{aligned}
$$
이다. $A$와 $B$의 벡터만 모으면
$$
\begin{aligned}
&\tfrac{1}{\sqrt{2}}\sum_{x \in \mathbb{Z}_2} e_x \otimes (\mathsf{X}^a\mathsf{Z}^b)^*e_x \\
&\quad = \bigl(\mathsf{I} \otimes (\mathsf{X}^a\mathsf{Z}^b)^*\bigr)\beta_{00}
\end{aligned}
$$
이다. $\mathsf{X}^a\mathsf{Z}^b$의 성분은 모두 실수이므로 $(\mathsf{X}^a\mathsf{Z}^b)^* = (\mathsf{X}^a\mathsf{Z}^b)^T$이고, [[bell-basis|벨 상태벡터]]의 (4)의 (i)에 의해 이것은 $(\mathsf{X}^a\mathsf{Z}^b \otimes \mathsf{I})\beta_{00} = \beta_{ab}$이다. [[joint-register|합친 레지스터와 텐서곱]]의 (6)의 (ii)로 자리를 $C \times C' \times A \times B$의 순서로 옮겨 적으면 상태벡터는
$$
\tfrac{1}{2}\sum_{a, b} \beta_{ab} \otimes \beta_{ab}
$$
이다. [[partial-measurement-of-a-joint-register|일부 레지스터의 측정]]의 (1)의 (ii)에 의해 $C \times C'$을 벨 기저로 재면 결과 $(a, b)$의 확률은 $\tfrac{1}{4}$이고 측정 뒤 상태벡터는 $\beta_{ab} \otimes \beta_{ab}$이다. 뒤의 $\beta_{ab}$가 $A \times B$의 것이다.

**2.** 1에서 $\beta_{ab} = (\mathsf{I} \otimes (\mathsf{X}^a\mathsf{Z}^b)^*)\beta_{00}$이고 $\mathsf{X}^a\mathsf{Z}^b$는 유니터리 사상이다. 그러므로 $B$에 $\mathsf{X}^a\mathsf{Z}^b$를 쓰면 $\beta_{00}$이 된다.

**3.** 벨 상태벡터의 (2)에 의해 $\beta_{ab}$를 기준 측정으로 재면 $x + y = a$인 두 쌍이 확률 $\tfrac{1}{2}$씩으로 나온다. $(x, y)$를 정하면 $a = x + y$여야 하고 $b$는 두 값이 모두 되므로, $(a, b)$를 모를 때 그 확률은
$$
\tfrac{1}{4} \cdot \tfrac{1}{2} + \tfrac{1}{4} \cdot \tfrac{1}{2} = \tfrac{1}{4}
$$
이다. 네 값이 모두 $\tfrac{1}{4}$씩이어서 $x$와 $y$는 독립이고, 두 값만 보아서는 상관이 보이지 않는다. $a$를 알면 $x + y = a$인 두 쌍만 $\tfrac{1}{2}$씩으로 나오므로 $x$에서 $y$를 알 수 있다.
:::

:::exercise[세 사람이 함께 이기는 놀이]
세 사람이 질문으로 비트 $i$, $j$, $k$를 하나씩 받고, 말을 주고받지 않은 채 비트 $a$, $b$, $c$를 답한다. 질문 $(i, j, k)$는 $000$, $011$, $101$, $110$ 가운데 하나이고 확률은 $\tfrac{1}{4}$씩이다. 질문이 $000$이면 $a + b + c = 0$일 때, 나머지 세 질문이면 $a + b + c = 1$일 때 이긴다(합은 $\mathbb{Z}_2$에서의 것이다).

1. 답이 자기가 받은 질문의 함수, 곧 $a = f(i)$, $b = g(j)$, $c = h(k)$이면 이길 확률은 $\tfrac{3}{4}$ 이하이고, $\tfrac{3}{4}$이 되는 $f$, $g$, $h$가 있음을 보여라.
2. $\psi = \tfrac{1}{\sqrt{2}}(e_{000} + e_{111})$에 대하여 다음을 보여라.
   $$
   \begin{aligned}
   (\mathsf{X} \otimes \mathsf{X} \otimes \mathsf{X})\psi &= \psi, \\
   (\mathsf{X} \otimes \mathsf{Y} \otimes \mathsf{Y})\psi &= -\psi, \\
   (\mathsf{Y} \otimes \mathsf{X} \otimes \mathsf{Y})\psi &= -\psi, \\
   (\mathsf{Y} \otimes \mathsf{Y} \otimes \mathsf{X})\psi &= -\psi
   \end{aligned}
   $$
3. 세 사람이 $\psi$의 큐비트를 하나씩 갖고, 질문이 $0$이면 $\mathsf{X}$를, $1$이면 $\mathsf{Y}$를 재어 결과가 $1$이면 $0$, $-1$이면 $1$이라고 답한다. 이길 확률이 $1$임을 보여라.
:::

:::solution
**1.** 네 질문에서 모두 이긴다면
$$
\begin{aligned}
f(0) + g(0) + h(0) &= 0, \\
f(0) + g(1) + h(1) &= 1, \\
f(1) + g(0) + h(1) &= 1, \\
f(1) + g(1) + h(0) &= 1
\end{aligned}
$$
이다. 네 식을 더하면 왼쪽에는 여섯 값이 두 번씩 나오므로 $0$이고, 오른쪽은 $1 + 1 + 1 = 1$이다. 모순이므로 적어도 한 질문에서 지고, 이길 확률은 $\tfrac{3}{4}$ 이하이다. $f$, $g$, $h$의 값이 모두 $1$이면 합은 언제나 $1$이므로 $000$이 아닌 세 질문에서 이기고, 확률은 $\tfrac{3}{4}$이다.

**2.** $\mathsf{X}$는 $e_0$과 $e_1$을 맞바꾸고 $\mathsf{Y}e_0 = ie_1$, $\mathsf{Y}e_1 = -ie_0$이다. $\mathsf{X}$ 셋은 $e_{000}$과 $e_{111}$을 맞바꾸므로 첫 식이 성립한다. $\mathsf{Y}$ 둘과 $\mathsf{X}$ 하나는, $\mathsf{Y}$가 어느 두 자리에 있든
$$
\begin{aligned}
e_{000} &\to i \cdot i\, e_{111} = -e_{111}, \\
e_{111} &\to (-i)(-i)\, e_{000} = -e_{000}
\end{aligned}
$$
으로 보낸다. 따라서 나머지 세 식이 성립한다.

**3.** 질문을 하나 정하고, 세 사람이 재는 관측량을 $A$, $B$, $C$라 하자. [[observable-and-expectation|관측량과 기댓값]]의 (3)의 (ii)에 의해 답이 $a$인 직교사영은 $P_a = \tfrac{1}{2}(\mathsf{I} + (-1)^aA)$이고 $P_0 + P_1 = \mathsf{I}$, $P_0 - P_1 = A$이다. $B$, $C$의 것을 $Q_b$, $R_c$로 쓰자. [[joint-register|합친 레지스터와 텐서곱]]의 (7)에 의해 $P_a \otimes Q_b \otimes R_c$들은 직교사영이고 모두 더하면 $\mathsf{I}$이므로 사영 측정이며, 답이 $(a, b, c)$일 확률은 $\lVert (P_a \otimes Q_b \otimes R_c)\psi \rVert^2$이다. 또
$$
\begin{aligned}
&A \otimes B \otimes C \\
&\quad = \sum_{a, b, c \in \mathbb{Z}_2} (-1)^{a + b + c}P_a \otimes Q_b \otimes R_c
\end{aligned}
$$
이다. $a + b + c = t$인 직교사영들의 합을 $E_t$라 하면 $E_0 + E_1 = \mathsf{I}$이고 $E_0 - E_1 = A \otimes B \otimes C$이므로
$$
E_t = \tfrac{1}{2}\bigl(\mathsf{I} + (-1)^tA \otimes B \otimes C\bigr)
$$
이다. [[projective-measurement|사영 측정]]의 (2)에 의해 $a + b + c = t$일 확률은 $\lVert E_t\psi \rVert^2$이다. 질문이 $000$이면 2에 의해 $(A \otimes B \otimes C)\psi = \psi$이므로 $E_0\psi = \psi$이고, 확률 $1$로 $a + b + c = 0$이다. 나머지 세 질문이면 $(A \otimes B \otimes C)\psi = -\psi$이므로 $E_1\psi = \psi$이고, 확률 $1$로 $a + b + c = 1$이다. 어느 질문에서나 확률 $1$로 이긴다.
:::

:::exercise[조금만 얽혀 있어도 넘는 CHSH 부등식]
1. $\alpha$, $\beta$가 $\alpha^2 + \beta^2 = 1$인 양수이고 $\psi = \alpha e_{00} + \beta e_{11}$, $c = 2\alpha\beta$라 하자. CHSH 놀이에서 $\psi$와 다음 관측량을 쓰는 양자 전략의 확률표를 $p$라 하자.
   $$
   \begin{aligned}
   A_0 &= \mathsf{Z}, \quad A_1 = \mathsf{X}, \\
   B_0 &= \tfrac{1}{\sqrt{1 + c^2}}(\mathsf{Z} + c\,\mathsf{X}), \\
   B_1 &= \tfrac{1}{\sqrt{1 + c^2}}(\mathsf{Z} - c\,\mathsf{X})
   \end{aligned}
   $$
   이것이 양자 전략임을 확인하고 $K(p) = 2\sqrt{1 + c^2}$임을 보여라.
2. $\varphi$가 두 큐비트의 얽힌 상태벡터이면, $\varphi$를 나누어 가진 양자 전략 가운데 CHSH 놀이의 성공 확률이 $\tfrac{3}{4}$보다 큰 것이 있음을 보여라.
:::

:::solution
**1.** $\mathsf{Z}$와 $\mathsf{X}$는 $\pm 1$ 관측량이다. $B_0$, $B_1$은 자기수반이고, [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]]의 (1)과 (2)에 의해
$$
\begin{aligned}
&(\mathsf{Z} \pm c\,\mathsf{X})(\mathsf{Z} \pm c\,\mathsf{X}) \\
&\quad = \mathsf{I} + c^2\,\mathsf{I} \\
&\qquad \pm c(\mathsf{Z}\mathsf{X} + \mathsf{X}\mathsf{Z}) \\
&\quad = (1 + c^2)\,\mathsf{I}
\end{aligned}
$$
이므로 $B_0B_0 = B_1B_1 = \mathsf{I}$이다. [[two-player-game-strategies|두 사람 협력 놀이와 전략]]의 (4)의 (iv)에 의해 이것은 양자 전략이고, (iii)에 의해 $E_{ij}(p) = \langle (A_i \otimes B_j)\psi, \psi \rangle$이다.

$\alpha$, $\beta$가 실수이므로
$$
\begin{aligned}
(\mathsf{Z} \otimes \mathsf{Z})\psi &= \alpha e_{00} + \beta e_{11}, \\
(\mathsf{X} \otimes \mathsf{X})\psi &= \beta e_{00} + \alpha e_{11}, \\
(\mathsf{Z} \otimes \mathsf{X})\psi &= \alpha e_{01} - \beta e_{10}, \\
(\mathsf{X} \otimes \mathsf{Z})\psi &= \alpha e_{10} - \beta e_{01}
\end{aligned}
$$
와 $\psi$의 내적은 차례로 $1$, $2\alpha\beta = c$, $0$, $0$이다. 따라서 $M = \sqrt{1 + c^2}$으로 쓰면
$$
\begin{aligned}
E_{00}(p) = E_{01}(p) &= \tfrac{1}{M}, \\
E_{10}(p) = \tfrac{c^2}{M},\quad E_{11}(p) &= -\tfrac{c^2}{M}
\end{aligned}
$$
이고
$$
\begin{aligned}
K(p) &= \tfrac{1}{M}(1 + 1 + c^2 + c^2) \\
&= \tfrac{2(1 + c^2)}{M} = 2\sqrt{1 + c^2}
\end{aligned}
$$
이다.

**2.** [[entangled-state-vector|곱 상태벡터와 얽힌 상태벡터]]의 (1)에 의해 $\varphi$의 슈미트 계수는 하나가 아니고, [[schmidt-decomposition|슈미트 분해]]의 (2)에 의해 두 개 이하이다. 그러므로 계수는 $\alpha \ge \beta > 0$ 두 개이고 $\alpha^2 + \beta^2 = 1$이다. 1의 $\psi$도 계수가 같으므로, 곱 상태벡터와 얽힌 상태벡터의 (3)의 (ii)에 의해 $\varphi = (U \otimes V)\psi$인 큐비트의 유니터리 사상 $U$, $V$가 있다. $A_i' = UA_iU^*$, $B_j' = VB_jV^*$로 두면 이들은 자기수반이고 제곱이 $\mathsf{I}$이므로 $\pm 1$ 관측량이다. 또
$$
\begin{aligned}
&\langle (A_i' \otimes B_j')\varphi, \varphi \rangle \\
&\ = \langle (U \otimes V)(A_i \otimes B_j)\psi, \\
&\qquad (U \otimes V)\psi \rangle \\
&\ = \langle (A_i \otimes B_j)\psi, \psi \rangle
\end{aligned}
$$
이다. 따라서 $\varphi$와 $A_i'$, $B_j'$으로 된 양자 전략의 CHSH 합도 $2\sqrt{1 + c^2}$이고, $c = 2\alpha\beta > 0$이므로 $2$보다 크다. [[chsh-game-classical-bound|CHSH 부등식]]의 (1)에 의해 성공 확률은
$$
\tfrac{1}{2} + \tfrac{1}{4}\sqrt{1 + c^2} > \tfrac{3}{4}
$$
이다.
:::

:::exercise[교환하는 관측량으로는 넘지 못하는 CHSH 합]
$X$, $Y$가 레지스터, $A_0$, $A_1$이 $X$의 $\pm 1$ 관측량, $B_0$, $B_1$이 $Y$의 $\pm 1$ 관측량이고
$$
\begin{aligned}
T = {}&A_0 \otimes B_0 + A_0 \otimes B_1 \\
&+ A_1 \otimes B_0 - A_1 \otimes B_1
\end{aligned}
$$
이라 하자.

1. 다음을 보여라.
   $$
   \begin{aligned}
   TT = {}&4\,\mathsf{I} - (A_0A_1 - A_1A_0) \\
   &\quad \otimes (B_0B_1 - B_1B_0)
   \end{aligned}
   $$
2. CHSH 놀이의 양자 전략에서 $A_0A_1 = A_1A_0$이거나 $B_0B_1 = B_1B_0$이면, 어떤 상태벡터를 나누어 가졌든 성공 확률은 $\tfrac{3}{4}$ 이하임을 보여라.
3. 두 사람의 관측량이 모두 교환하지 않아도 성공 확률이 $\tfrac{3}{4}$ 이하일 수 있음을 예로 보여라.
:::

:::solution
**1.** $M = B_0 + B_1$, $N = B_0 - B_1$로 두면 $T = A_0 \otimes M + A_1 \otimes N$이다. $A_0A_0 = A_1A_1 = \mathsf{I}$이므로 [[joint-register|합친 레지스터와 텐서곱]]의 (2)의 (iii)에 의해
$$
\begin{aligned}
TT = {}&\mathsf{I} \otimes (MM + NN) \\
&+ A_0A_1 \otimes MN \\
&+ A_1A_0 \otimes NM
\end{aligned}
$$
이다. $B_0B_0 = B_1B_1 = \mathsf{I}$를 써서 전개하면
$$
\begin{aligned}
MM + NN &= 2(B_0B_0 + B_1B_1) \\
&= 4\,\mathsf{I}, \\
MN &= -(B_0B_1 - B_1B_0), \\
NM &= B_0B_1 - B_1B_0
\end{aligned}
$$
이다. 이것을 넣으면 주장한 식이다.

**2.** 양자 전략의 상태벡터를 $\psi$, 확률표를 $p$라 하자. [[two-player-game-strategies|두 사람 협력 놀이와 전략]]의 (4)의 (iii)에 의해 $K(p) = \langle T\psi, \psi \rangle$이다. $T$는 합친 레지스터와 텐서곱의 (2)의 (v)에 의해 자기수반이다. 가정과 1에 의해 $TT = 4\,\mathsf{I}$이므로
$$
\lVert T\psi \rVert^2 = \langle TT\psi, \psi \rangle = 4
$$
이고, [[complex-cauchy-schwarz-inequality|복소 내적공간의 코시–슈바르츠 부등식]]의 (2)에 의해 $|K(p)| \le \lVert T\psi \rVert\,\lVert \psi \rVert = 2$이다. [[chsh-game-classical-bound|CHSH 부등식]]의 (1)에 의해 성공 확률은 $\tfrac{1}{2} + \tfrac{1}{8}K(p) \le \tfrac{3}{4}$이다.

**3.** [[chsh-game-quantum-strategy|CHSH 놀이의 양자 전략]]의 관측량 $A_0 = \mathsf{Z}$, $A_1 = \mathsf{X}$, $B_0 = \tfrac{1}{\sqrt{2}}(\mathsf{Z} + \mathsf{X})$, $B_1 = \tfrac{1}{\sqrt{2}}(\mathsf{Z} - \mathsf{X})$를 그대로 쓰고 상태벡터만 $e_{00}$으로 바꾼다. $\mathsf{Z}\mathsf{X} = -\mathsf{X}\mathsf{Z} \ne \mathsf{X}\mathsf{Z}$이고
$$
\begin{aligned}
B_0B_1 &= \tfrac{1}{2}(-\mathsf{Z}\mathsf{X} + \mathsf{X}\mathsf{Z}) = \mathsf{X}\mathsf{Z}, \\
B_1B_0 &= \tfrac{1}{2}(\mathsf{Z}\mathsf{X} - \mathsf{X}\mathsf{Z}) = -\mathsf{X}\mathsf{Z}
\end{aligned}
$$
이므로 두 사람의 관측량은 모두 교환하지 않는다. $\langle \mathsf{Z}e_0, e_0 \rangle = 1$, $\langle \mathsf{X}e_0, e_0 \rangle = 0$이므로
$$
\begin{aligned}
E_{00}(p) = E_{01}(p) &= \tfrac{1}{\sqrt{2}}, \\
E_{10}(p) = E_{11}(p) &= 0
\end{aligned}
$$
이다. 따라서 $K(p) = \sqrt{2}$이고 성공 확률은 $\tfrac{1}{2} + \tfrac{\sqrt{2}}{8} < \tfrac{3}{4}$이다. $\tfrac{3}{4}$을 넘으려면 두 사람 모두 교환하지 않는 관측량을 써야 하지만, 그것만으로 충분하지는 않다.
:::
