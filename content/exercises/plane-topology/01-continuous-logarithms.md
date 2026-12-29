---
written_by: Claude
status: reviewed
added: 2026-12-29
---

:::exercise[원 |z| = 3 위의 세 유리식]
$K = \{z \in \mathbb{C} : |z| = 3\}$이라 하자. $K$의 점 $z$에서의 값이 다음과 같은 세 함수는 $K$ 위에서 연속이고 $0$을 값으로 갖지 않는다.
$$
\begin{gathered}
f_1(z) = \frac{z - 1}{z + 1}, \\
f_2(z) = \frac{(z - 1)(z - 5)}{z + 1}, \\
f_3(z) = (z^2 - 1)(z - 5)
\end{gathered}
$$

1. $K$의 모든 점 $z$에서 $0 < \operatorname{Re} f_1(z)$임을 보이고, $f_1$의 연속 로그 하나를 주 로그 $\operatorname{Log}$로 적어라.
2. $f_2$의 연속 로그 하나를 적어라.
3. $f_3$은 연속 로그를 갖지 않음을 보여라.
:::

:::solution
**1.** $z \in K$이면 $|z|^2 = 9$이고 $z \ne -1$이다. 분모의 켤레를 곱하면
$$
\begin{aligned}
f_1(z) &= \frac{(z - 1)(\overline{z} + 1)}{|z + 1|^2} \\
&= \frac{|z|^2 - 1 + (z - \overline{z})}{|z + 1|^2}
\end{aligned}
$$
이다. $z - \overline{z}$의 실수부는 $0$이므로 $\operatorname{Re} f_1(z) = 8 / |z + 1|^2 > 0$이다. 따라서 [[principal-logarithm|주 로그]]의 (1)의 (i)에 의해 $f_1$의 값은 모두 $\operatorname{Log}$의 정의역 $\Omega$에 든다. 주 로그의 (2)에 의해 $\operatorname{Log}$는 연속이고 (3)에 의해 $\Omega$의 모든 점 $w$에서 $\exp(\operatorname{Log} w) = w$이므로, $L_1 = \operatorname{Log} \circ f_1$은 $f_1$의 연속 로그이다.

**2.** $z \in K$이면 $\operatorname{Re}(5 - z) \ge 5 - |z| = 2 > 0$이므로 $z$에서의 값이 $\operatorname{Log}(5 - z)$인 함수는 $5 - z$의 연속 로그이다. $\exp(\pi i) = -1$이므로 $\operatorname{Log}(5 - z) + \pi i$는 $z - 5$의 연속 로그이다. $f_2 = f_1 \cdot (z - 5)$이므로 [[continuous-logarithm|연속 로그]]의 (3)의 (i)에 의해
$$
\begin{aligned}
L_2(z) &= \operatorname{Log}\frac{z - 1}{z + 1} \\
&\quad + \operatorname{Log}(5 - z) + \pi i
\end{aligned}
$$
로 정한 $L_2$는 $f_2$의 연속 로그이다.

**3.** 먼저 $1$이 $\mathbb{C} - K$의 유계 성분에 든다는 것을 보인다. $\mathbb{C} - K$는 서로소인 두 열린집합 $B(0, 3)$과 $\{z : 3 < |z|\}$의 합집합이다. $1$을 품는 성분은 연결이므로 [[connected-space|연결공간]]의 (4)의 (ii)를 공간 $\mathbb{C} - K$에 쓰면 두 집합 가운데 하나에 포함되고, $1 \in B(0, 3)$이므로 $B(0, 3)$에 포함된다. 따라서 그 성분은 유계이다.

$K$ 위에서
$$
\begin{aligned}
f_3(z) &= (z - 1)(z + 1)(z - 5) \\
&= (z - 1)^2 \cdot \frac{1}{f_1(z)} \cdot (z - 5)
\end{aligned}
$$
이다. $f_3$이 연속 로그를 갖는다고 하자. $f_1$과 $z - 5$가 연속 로그를 가지므로 연속 로그의 (3)의 (i)에 의해 $(z - 1)^2 = f_3(z)\,f_1(z)\,(z - 5)^{-1}$도 $K$ 위에서 연속 로그를 갖는다. 그런데 $1$은 유계 성분에 들므로, [[logarithm-criterion-for-plane-separation|연속 로그로 하는 분리의 판정]]의 (3)을 점 하나 $a_1 = 1$과 $n_1 = 2$에 쓰면 $(z - 1)^2$은 $K$ 위에서 연속 로그를 갖지 않는다. 모순이다.

($1$과 $-1$은 같은 성분에 들기 때문에 판정의 (3)을 두 점 $1$, $-1$에 바로 쓸 수 없다. 그래서 $f_1$을 거쳐 한 점의 식으로 옮겼다.)
:::

:::exercise[원 위에서 연속인 제곱근]
$f : \mathbb{T} \to \mathbb{C}$가 연속이고 $0$을 값으로 갖지 않는다고 하자.

1. $\mathbb{T}$의 모든 점 $z$에서 $g(z)^2 = f(z)$인 연속함수 $g : \mathbb{T} \to \mathbb{C}$가 있는 것은 정확히 $W(f \circ e_0, 0)$이 짝수일 때임을 보여라.
2. $f(z) = z(z - 2)$와 $f(z) = z(2z - 1)$ 가운데 그런 $g$가 있는 것을 가리고, 있으면 $g$를 하나 적어라.
:::

:::solution
$e_0$은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이고 [[fundamental-group-of-circle|원의 기본군]]의 (1)에 의해 $e_0 = \eta_1$이다. [[properties-of-winding-number|감는 수의 성질]]의 (5)의 (ii)에 의해 $W(e_0, 0) = 1$이다.

**1.** *그런 $g$가 있을 때.* $g$도 $0$을 값으로 갖지 않고 $f \circ e_0 = (g \circ e_0)^2$이므로, 감는 수의 성질의 (4)에 의해 $W(f \circ e_0, 0) = 2\,W(g \circ e_0, 0)$이고 이것은 짝수이다.

*$W(f \circ e_0, 0) = 2k$이고 $k$가 정수일 때.* $\mathbb{T}$에서 $h(z) = f(z)\,z^{-2k}$로 두면 $h$는 연속이고 $0$을 값으로 갖지 않는다. 감는 수의 성질의 (4)에 의해
$$
\begin{aligned}
W(h \circ e_0, 0) &= 2k - 2k\,W(e_0, 0) \\
&= 0
\end{aligned}
$$
이므로 [[continuous-logarithm|연속 로그]]의 (7)의 (iii)에 의해 $h$의 연속 로그 $L$이 있다. $g(z) = z^k \exp\bigl(\tfrac{1}{2}L(z)\bigr)$로 두면 $g$는 연속이고, [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (3)에 의해
$$
\begin{aligned}
g(z)^2 &= z^{2k}\exp(L(z)) \\
&= z^{2k}\,h(z) = f(z)
\end{aligned}
$$
이다.

**2.** $f(z) = z(z - 2)$일 때, $f \circ e_0$은 두 닫힌 연속 경로 $e_0$과 $e_0 - 2$의 곱이다. 모든 $t$에서 $|e_0(t)| = 1 < 2$이므로 감는 수의 성질의 (1)과 (8)에 의해 $W(e_0 - 2, 0) = W(e_0, 2) = 0$이다. 따라서 (4)에 의해 $W(f \circ e_0, 0) = 1 + 0 = 1$이고, 1에 의해 그런 $g$는 없다.

$f(z) = z(2z - 1)$일 때, $z \in \mathbb{T}$이면 $z^{-1} = \overline{z}$이고
$$
f(z) = z^2\,(2 - \overline{z})
$$
이다. $\operatorname{Re}(2 - \overline{z}) \ge 2 - |z| = 1 > 0$이므로 [[principal-logarithm|주 로그]]의 (1)의 (i)에 의해 $2 - \overline{z} \in \Omega$이고, 주 로그의 (2)와 (3)에 의해
$$
g(z) = z\exp\Bigl(\tfrac{1}{2}\operatorname{Log}(2 - \overline{z})\Bigr)
$$
로 정한 $g$는 연속이며 $g(z)^2 = z^2(2 - \overline{z}) = f(z)$이다. 1에 의해 이때 $W(f \circ e_0, 0)$은 짝수이다.
:::

:::exercise[콤팩트 집합에서 정한 함수를 0 없이 넓히기]
$K$는 $\mathbb{C}$의 콤팩트 부분집합이고 $f : K \to \mathbb{C}$는 연속이며 $0$을 값으로 갖지 않는다고 하자.

1. $K$를 포함하는 $\mathbb{C}$의 열린집합 $V$와, $0$을 값으로 갖지 않고 $K$에서 $f$와 같은 연속함수 $V \to \mathbb{C}$가 있음을 보여라.
2. 1에서 $V = \mathbb{C}$로 잡을 수 있는 것은 정확히 $f$가 연속 로그를 가질 때임을 보여라.
3. $K$가 평면을 나누지 않고, $a_1, \dots, a_k$는 $K$에 들지 않는 복소수, $n_1, \dots, n_k$는 정수라 하자($k \ge 1$). $z \in K$에서의 값이 $(z - a_1)^{n_1} \cdots (z - a_k)^{n_k}$인 함수는 $\mathbb{C}$에서 $0$을 값으로 갖지 않는 연속함수로 넓혀짐을 보여라.
:::

:::solution
**1.** [[tietze-extension-in-metric-spaces|거리공간의 티체 확장 정리]]의 (3)에 의해 $f$의 연속인 확장 $F : \mathbb{C} \to \mathbb{C}$가 있다. $\mathbb{C} - \{0\}$은 열린집합이므로 $V = \{z \in \mathbb{C} : F(z) \ne 0\}$은 열린집합이고, $K$에서 $F = f \ne 0$이므로 $K \subseteq V$이다. $F$를 $V$로 제한한 것이 구하는 함수이다.

**2.** *$f$가 연속 로그 $L : K \to \mathbb{C}$를 가질 때.* 확장 정리의 (3)을 $L$에 쓰면 $L$의 연속인 확장 $M : \mathbb{C} \to \mathbb{C}$가 있다. $\exp \circ M$은 연속이고, [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (2)에 의해 $0$을 값으로 갖지 않으며, $K$에서 $\exp \circ L = f$와 같다.

*$f$의 확장 $F : \mathbb{C} \to \mathbb{C}$가 연속이고 $0$을 값으로 갖지 않을 때.* [[continuous-logarithm|연속 로그]]의 (6)에 의해 $F$는 $\mathbb{C}$ 위에서 연속 로그를 갖고, (3)의 (ii)에 의해 그것을 $K$로 제한한 것은 $f$의 연속 로그이다.

**3.** [[logarithm-criterion-for-plane-separation|연속 로그로 하는 분리의 판정]]의 (4)의 (ii)에 의해 모든 $j$에서 $z - a_j$는 $K$ 위에서 연속 로그 $L_j$를 갖는다. 연속 로그의 (3)의 (i)을 되풀이해 쓰면 $n_1L_1 + \cdots + n_kL_k$는 주어진 함수의 연속 로그이다. 2에 의해 그 함수는 $\mathbb{C}$에서 $0$을 값으로 갖지 않는 연속함수로 넓혀진다. ($n_j < 0$이면 $(z - a_j)^{n_j}$ 자체는 $a_j$에서 정해지지 않고, $n_j > 0$이면 $a_j$에서 $0$이 된다. 그래서 넓힌 함수는 일반적으로 $K$ 밖에서 처음의 식과 다르다.)
:::

:::exercise[두 점까지의 차의 곱의 제곱근]
$K$는 $\mathbb{C}$의 콤팩트 부분집합이고 $a, b \in \mathbb{C} - K$라 하자.

1. $K$가 $a$와 $b$를 가르지 않으면, $K$의 모든 점 $z$에서 $g(z)^2 = (z - a)(z - b)$인 연속함수 $g : K \to \mathbb{C}$가 있음을 보여라.
2. $K = \{z : |z| = 2\}$, $a = 1$, $b = -1$일 때 그런 $g$ 가운데 $g(2) = \sqrt{3}$인 것을 주 로그로 적고, $g(-2)$와 $g(2i)$를 구하라.
3. 1에서 "$a$와 $b$를 가르지 않으면"을 뺄 수 없음을 $K = \mathbb{T}$에서 보여라.
:::

:::solution
**1.** [[logarithm-criterion-for-plane-separation|연속 로그로 하는 분리의 판정]]의 (4)의 (i)에 의해 $(z - a)/(z - b)$는 $K$ 위에서 연속 로그 $L$을 갖는다. $g(z) = (z - b)\exp\bigl(\tfrac{1}{2}L(z)\bigr)$로 두면 $g$는 연속이고, [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (3)에 의해
$$
\begin{aligned}
g(z)^2 &= (z - b)^2 \cdot \frac{z - a}{z - b} \\
&= (z - a)(z - b)
\end{aligned}
$$
이다.

**2.** $|z| = 2$이면
$$
\operatorname{Re}\frac{z - 1}{z + 1} = \frac{|z|^2 - 1}{|z + 1|^2} = \frac{3}{|z + 1|^2} > 0
$$
이다($(z - 1)(\overline{z} + 1) = |z|^2 - 1 + (z - \overline{z})$이고 $z - \overline{z}$의 실수부는 $0$이다). 따라서 [[principal-logarithm|주 로그]]의 (1)의 (i), (2), (3)에 의해 $\operatorname{Log}\frac{z - 1}{z + 1}$은 $K$ 위에서 $\frac{z - 1}{z + 1}$의 연속 로그이고, 1의 식
$$
g(z) = (z + 1)\exp\Bigl(\tfrac{1}{2}\operatorname{Log}\frac{z - 1}{z + 1}\Bigr)
$$
은 $g(z)^2 = z^2 - 1$인 연속함수이다. 값을 구한다. 주 로그의 (6)에 의해 양의 실수 $x$에서 $\exp\bigl(\tfrac{1}{2}\operatorname{Log} x\bigr) = \sqrt{x}$이다.

- $z = 2$이면 $\frac{z - 1}{z + 1} = \tfrac{1}{3}$이므로 $g(2) = 3 \cdot \tfrac{1}{\sqrt{3}} = \sqrt{3}$이다.
- $z = -2$이면 $\frac{z - 1}{z + 1} = 3$이므로 $g(-2) = -\sqrt{3}$이다.
- $z = 2i$이면
  $$
  \begin{aligned}
  \frac{2i - 1}{2i + 1} &= \frac{(2i - 1)(1 - 2i)}{5} \\
  &= \frac{3 + 4i}{5}
  \end{aligned}
  $$
  이다. $w = \exp\bigl(\tfrac{1}{2}\operatorname{Log}\tfrac{3 + 4i}{5}\bigr)$는 $w^2 = \tfrac{3 + 4i}{5}$를 만족한다. $\bigl(\tfrac{2 + i}{\sqrt{5}}\bigr)^2 = \tfrac{3 + 4i}{5}$이므로 $w = \pm\tfrac{2 + i}{\sqrt{5}}$이다. 주 로그의 (3)에 의해 $\operatorname{Im}\bigl(\tfrac{1}{2}\operatorname{Log}\tfrac{3 + 4i}{5}\bigr)$는 $-\tfrac{\pi}{2}$와 $\tfrac{\pi}{2}$ 사이에 있으므로 $\operatorname{Re} w > 0$이고, $w = \tfrac{2 + i}{\sqrt{5}}$이다. 따라서
  $$
  \begin{aligned}
  g(2i) &= \frac{(1 + 2i)(2 + i)}{\sqrt{5}} \\
  &= \frac{5i}{\sqrt{5}} = \sqrt{5}\,i
  \end{aligned}
  $$
  이다. 실제로 $(\sqrt{5}\,i)^2 = -5 = (2i)^2 - 1$이다.

**3.** $a = 0$, $b = 2$로 둔다. 문제 '원 위에서 연속인 제곱근'의 2에서 보았듯이 $z \in \mathbb{T}$에서 $g(z)^2 = z(z - 2)$인 연속함수 $g : \mathbb{T} \to \mathbb{C}$는 없다. 1에 의해 이때 $\mathbb{T}$는 $0$과 $2$를 가른다.
:::

:::exercise[반직선 두 개와 콤팩트]
$A = \{x \in \mathbb{R} : x \le 0\}$, $B = \{x \in \mathbb{R} : 0 \le x\}$를 $\mathbb{C}$의 부분집합으로 보자.

1. $\mathbb{C} - A$와 $\mathbb{C} - B$는 각각 연결이고 $A \cap B$도 연결이지만, $\mathbb{C} - (A \cup B)$에는 $i$와 $-i$를 모두 품는 연결 부분집합이 없음을 보여라.
2. $R > 0$이고 $A_R = \{x \in \mathbb{R} : -R \le x \le 0\}$, $B_R = \{x \in \mathbb{R} : 0 \le x \le R\}$라 하자. $A_R \cup B_R$는 $i$와 $-i$를 가르지 않음을 [[janiszewski-theorem|야니셰프스키 정리]]로 보이고, $i$에서 $-i$로 가고 상이 $A_R \cup B_R$와 만나지 않는 연속 경로를 하나 적어라. 1은 야니셰프스키 정리의 어느 가정이 필요하다는 것을 보여 주는가?
:::

:::solution
**1.** $\mathbb{C} - A$는 [[principal-logarithm|주 로그]]의 집합 $\Omega$이고, 그 (1)의 (iii)에 의해 영역이므로 연결이다. $z$를 $-z$로 보내는 함수는 연속이고 $\mathbb{C} - A$의 상은 $\mathbb{C} - B$이므로 [[continuous-image-of-connected|연결공간의 연속 상]]의 (2)에 의해 $\mathbb{C} - B$도 연결이다. $A \cap B = \{0\}$은 한 점 집합이므로 연결이다.

$A \cup B$는 실수인 복소수 전체이다. $\mathbb{C} - (A \cup B)$는 서로소인 두 열린집합 $\{z : 0 < \operatorname{Im} z\}$와 $\{z : \operatorname{Im} z < 0\}$의 합집합이다. $\mathbb{C} - (A \cup B)$에 포함되는 연결집합은 [[connected-space|연결공간]]의 (4)의 (i)에 의해 둘 가운데 하나에 포함되므로 $i$와 $-i$를 함께 품지 못한다.

**2.** $A_R$와 $B_R$는 서로 다른 두 점을 잇는 선분이므로 [[arcs-do-not-separate-the-plane|단순 호는 평면을 나누지 않는다]]의 (5)에 의해 단순 호이고, (2)에 의해 평면을 나누지 않는다. $A_R$와 $B_R$는 콤팩트이고 $A_R \cap B_R = \{0\}$은 연결이므로 야니셰프스키 정리의 (2)에 의해 $A_R \cup B_R$는 평면을 나누지 않는다. 특히 $i$와 $-i$를 가르지 않는다.

연속 경로로는 $i$에서 $R + 1$로 가는 선분과 $R + 1$에서 $-i$로 가는 선분을 이은 것을 잡는다. 두 선분의 점은
$$
\begin{gathered}
(1 - t)i + t(R + 1), \\
(1 - t)(R + 1) - ti
\end{gathered}
$$
이고($0 \le t \le 1$), 실수인 점은 $R + 1$뿐이다. $R + 1 \notin A_R \cup B_R$이므로 이 연속 경로의 상은 $A_R \cup B_R$와 만나지 않는다.

1의 $A$와 $B$는 닫힌집합이고 $A \cap B$는 연결이며, $\mathbb{C} - A$와 $\mathbb{C} - B$는 연결이다. 야니셰프스키 정리의 가정 가운데 성립하지 않는 것은 $A$와 $B$가 콤팩트라는 것뿐이다. 따라서 그 정리에서 "콤팩트"를 "닫힌집합"으로 바꿀 수 없다.
:::

:::exercise[콤팩트 집합을 하나씩 더하기]
1. $n$이 자연수이고 $A_1, \dots, A_n$이 평면을 나누지 않는 $\mathbb{C}$의 콤팩트 부분집합이라 하자. $1 \le k < n$인 모든 $k$에서 $(A_1 \cup \cdots \cup A_k) \cap A_{k+1}$이 연결이면 $A_1 \cup \cdots \cup A_n$은 평면을 나누지 않음을 보여라.
2. $n \ge 1$이고 $p_0, p_1, \dots, p_n$이 복소수이며 $\operatorname{Re} p_0 < \operatorname{Re} p_1 < \cdots < \operatorname{Re} p_n$이라 하자. $p_{k-1}$과 $p_k$를 잇는 선분 $n$개의 합집합은 평면을 나누지 않음을 1로 보여라.
3. $A_1$, $A_2$, $A_3$을 각각 $0$과 $1$, $1$과 $i$, $i$와 $0$을 잇는 선분이라 하자. $A_j$는 어느 것도 평면을 나누지 않고 둘씩의 교집합은 모두 연결이지만, $A_1 \cup A_2 \cup A_3$은 평면을 나눔을 보여라. 1의 가정 가운데 성립하지 않는 것은 무엇인가?
:::

:::solution
**1.** $n$에 대한 귀납으로 보인다. $n = 1$이면 가정 그대로이다. $n$에서 성립한다고 하고 $A_1, \dots, A_{n+1}$이 가정을 만족한다고 하자. 귀납 가정에 의해 $A = A_1 \cup \cdots \cup A_n$은 평면을 나누지 않고, [[compact-space|열린 덮개와 콤팩트 공간]]의 (6)에 의해 콤팩트이다. $A \cap A_{n+1}$은 연결이므로 [[janiszewski-theorem|야니셰프스키 정리]]의 (2)에 의해 $A \cup A_{n+1}$은 평면을 나누지 않는다.

**2.** $p_{k-1}$과 $p_k$를 잇는 선분을 $S_k$라 하자. $p_{k-1} \ne p_k$이므로 [[arcs-do-not-separate-the-plane|단순 호는 평면을 나누지 않는다]]의 (5)와 (2)에 의해 $S_k$는 콤팩트이고 평면을 나누지 않는다. $S_k$의 점의 실수부는 $\operatorname{Re} p_{k-1}$ 이상 $\operatorname{Re} p_k$ 이하이고, 실수부가 $\operatorname{Re} p_k$인 $S_k$의 점은 $p_k$뿐이며 실수부가 $\operatorname{Re} p_{k-1}$인 $S_k$의 점은 $p_{k-1}$뿐이다. 따라서 $1 \le k < n$이면 $S_1 \cup \cdots \cup S_k$의 점의 실수부는 $\operatorname{Re} p_k$ 이하이고 $S_{k+1}$의 점의 실수부는 $\operatorname{Re} p_k$ 이상이므로, 공통점의 실수부는 $\operatorname{Re} p_k$이고 $S_{k+1}$의 점으로서 $p_k$이다. $p_k \in S_k$이므로
$$
(S_1 \cup \cdots \cup S_k) \cap S_{k+1} = \{p_k\}
$$
이고 이것은 연결이다. 1에 의해 $S_1 \cup \cdots \cup S_n$은 평면을 나누지 않는다.

**3.** 세 선분은 단순 호이므로 평면을 나누지 않고, 둘씩의 교집합은 $A_1 \cap A_2 = \{1\}$, $A_2 \cap A_3 = \{i\}$, $A_3 \cap A_1 = \{0\}$이다. $x + yi$로 적으면 $A_1$에서는 $y = 0$, $A_2$에서는 $x + y = 1$, $A_3$에서는 $x = 0$이고 세 선분의 모든 점에서 $0 \le x$, $0 \le y$, $x + y \le 1$이기 때문이다.

$K = A_1 \cup A_2 \cup A_3$이라 하고
$$
\begin{aligned}
T = \{x + yi : {}&0 \le x,\ 0 \le y, \\
&x + y \le 1\}, \\
T' = \{x + yi : {}&0 < x,\ 0 < y, \\
&x + y < 1\}
\end{aligned}
$$
로 두자. $T$의 점 $x + yi$가 $T'$에 들지 않으면 $x = 0$이거나 $y = 0$이거나 $x + y = 1$이고, 각각 $A_3$, $A_1$, $A_2$의 점이다. 거꾸로 $K \subseteq T$이고 $K \cap T' = \emptyset$이다. 따라서 $K = T - T'$이고 $\mathbb{C} - K = T' \cup (\mathbb{C} - T)$이다. $T'$은 열린집합이고 $T$는 닫힌집합이므로 $T'$과 $\mathbb{C} - T$는 서로소인 두 열린집합이다. $\tfrac{1}{4} + \tfrac{1}{4}i \in T'$이고 $2 \in \mathbb{C} - T$이므로 $\mathbb{C} - K$는 연결이 아니다. 곧 $K$는 평면을 나눈다.

성립하지 않는 것은 $k = 2$일 때의 가정이다. $(A_1 \cup A_2) \cap A_3 = \{0, i\}$는 연결이 아니다. 둘씩의 교집합이 연결이라는 것만으로는 충분하지 않다.
:::

:::exercise[감소하는 콤팩트 집합의 교집합]
$(K_n)$이 $\mathbb{C}$의 콤팩트 부분집합의 감소하는 수열이고 $K = \bigcap \{K_n : n \in \mathbb{N}\}$이라 하자.

1. $a$, $b$가 $K_1$에 들지 않고 모든 자연수 $n$에서 $K_n$이 $a$와 $b$를 가르면 $K$도 $a$와 $b$를 가름을 보여라.
2. 모든 자연수 $n$에서 $K_n$이 평면을 나누지 않으면 $K$도 평면을 나누지 않음을 보여라.
:::

:::solution
$K_n$은 모두 닫힌집합이므로 $K$는 닫힌집합이고, $K \subseteq K_1$이므로 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 $K$는 콤팩트이다. $K = \emptyset$이어도 된다.

**1.** $a, b \notin K_1$이므로 $a, b \notin K$이다. $K$가 $a$와 $b$를 가르지 않는다고 하자. [[separation-by-a-compact-plane-set|평면의 콤팩트 집합과 그 여집합의 성분]]의 (4)의 (i)에 의해 $a$에서 $b$로 가고 상 $P$가 $\mathbb{C} - K$에 포함되는 연속 경로가 있다. $P$는 콤팩트이다([[continuous-path|연속 경로]]의 (6)). $K_n \cap P$는 콤팩트 집합이고 $n$에 대하여 감소하며, 그 교집합은 $K \cap P = \emptyset$이다. [[cantor-intersection-theorem|칸토어 교집합 정리]]의 (3)에 의해 $K_n \cap P$가 모두 공집합이 아닐 수는 없으므로 $K_n \cap P = \emptyset$인 $n$이 있다. 그러면 같은 연속 경로의 상이 $\mathbb{C} - K_n$에 포함되므로 (4)의 (i)에 의해 $K_n$은 $a$와 $b$를 가르지 않는다. 가정과 어긋난다.

**2.** $K$가 평면을 나눈다고 하자. 같은 항목의 (4)의 (ii)에 의해 $\mathbb{C} - K$에 유계 성분 $U$가 있다. 성분은 공집합이 아니다.

먼저 $U \subseteq K_n$이 모든 $n$에서 성립할 수는 없다. 성립하면 $U \subseteq K$이고, $U \subseteq \mathbb{C} - K$이므로 $U = \emptyset$이 되기 때문이다. 따라서 $a \in U - K_n$인 $n$과 $a$가 있다. $K_n$은 콤팩트이므로 $K_n \subseteq C(0, R)$인 $R > 0$이 있다. $b = R + 1$로 두면 $b \notin K_n$이고, $K \subseteq C(0, R)$이므로 같은 항목의 (2)에 의해 $b$는 $\mathbb{C} - K$의 유계가 아닌 성분에 든다. 곧 $K$는 $a$와 $b$를 가른다. $K \subseteq K_n$이고 $a, b \notin K_n$이므로 (5)에 의해 $K_n$도 $a$와 $b$를 가르고, $K_n$은 평면을 나눈다. 가정과 어긋난다.
:::
