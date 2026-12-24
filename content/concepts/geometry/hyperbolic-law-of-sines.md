---
title: 쌍곡 사인 법칙과 각의 코사인 법칙
title_en: Hyperbolic Law of Sines and Law of Cosines for Angles
aliases: [쌍곡 사인 법칙, 각의 코사인 법칙, 둘째 쌍곡 코사인 법칙, hyperbolic law of sines, second hyperbolic law of cosines, dual hyperbolic law of cosines]
kind: theorem
field: geometry
msc: ["51M10", "51M09"]
level: undergrad
summary: "쌍곡 삼각형에서 각의 사인과 맞은편 변의 쌍곡사인의 비가 세 꼭짓점에서 같음을 보이고, 그 비를 세 변의 길이로 적는다. 이어 한 각의 코사인을 나머지 두 각과 맞은편 변으로 적는 등식을 얻는다. 이 등식에서 세 각이 세 변의 길이를 정한다는 것이 나온다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, cosine-and-sine, definition-of-pi, inverse-cosine, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, hyperbolic-distance, hyperbolic-line, hyperbolic-angle, hyperbolic-law-of-cosines]
proof: full
sources:
  - ref: papadopoulos-lobachevsky-trigonometry
    loc: "4. The hyperbolic trigonometric formulae, 식 (3)의 첫째 식과 셋째 식, p.11–12"
    checked: original
    note: "출처의 첫째 식은 sin A tan Π(a) = sin B tan Π(b), 셋째 식은 cos A + cos B cos C = sin B sin C/sin Π(a) 이다. 출처의 sin Π(p) = 1/cosh p 에서 tan Π(p) = 1/sinh p 이므로 첫째 식은 (2)의 첫 등호, 셋째 식은 (3)의 첫 식이다. 출처는 로바쳅스키의 증명이 3차원 쌍곡공간의 구면과 호로구면 위의 삼각형에서 나온다고 설명한다. 이 항목은 변의 코사인 법칙에서 계산으로 얻는다."
  - ref: girondo-munoz-triangle-groups
    loc: "5. The vertex criterion, 식 (6)의 첫째 식과 그 뒤 문장, p.10"
    checked: original
    note: "출처는 쌍곡 삼각법의 잘 알려진 식으로 (3)의 둘째 식을 증명 없이 적고, 세 각이 쌍곡 삼각형을 등거리사상을 빼고 하나로 정한다고 덧붙인다. (3)의 마지막 문장과 통한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], 쌍곡 직선은 [[hyperbolic-line|쌍곡 직선]], 쌍곡 각은 [[hyperbolic-angle|쌍곡 각]], 쌍곡 삼각형 $PQR$와 그 변의 길이 $a$, $b$, $c$, 각 $\alpha$, $\beta$, $\gamma$는 [[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]]의 것이다. $\cosh$와 $\sinh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]], $\cos$와 $\sin$은 [[cosine-and-sine|코사인과 사인]]의 것이다.

실수 $a$, $b$, $c$에 대하여
$$
\begin{aligned}
&D(a, b, c) \\
&\quad = 1 - (\cosh a)^2 - (\cosh b)^2 \\
&\qquad - (\cosh c)^2 \\
&\qquad + 2\cosh a\cosh b\cosh c
\end{aligned}
$$
로 둔다. $D(a, b, c)$는 $a$, $b$, $c$의 순서를 바꾸어도 같다.

다음이 성립한다.

1. ($D$의 두 꼴)
   - (i) 모든 실수 $a$, $b$, $c$에서 $s = \dfrac{a + b + c}{2}$로 두면
     $$
     \begin{aligned}
     &D(a, b, c) \\
     &\quad = 4\sinh s\,\sinh(s - a) \\
     &\qquad \cdot \sinh(s - b) \\
     &\qquad \cdot \sinh(s - c)
     \end{aligned}
     $$
     이다.
   - (ii) $P$, $Q$, $R \in \mathfrak{H}$, $Q \ne P$, $R \ne P$이고 $a = d_{\mathfrak{H}}(Q, R)$, $b = d_{\mathfrak{H}}(R, P)$, $c = d_{\mathfrak{H}}(P, Q)$, $\alpha = \angle_P(Q, R)$이면
     $$
     \begin{aligned}
     &D(a, b, c) \\
     &\quad = (\sinh b\sinh c\sin\alpha)^2
     \end{aligned}
     $$
     이다. 따라서 $D(a, b, c) \ge 0$이고, $D(a, b, c) = 0$인 것은 정확히 세 점이 한 쌍곡 직선에 들 때이다.
2. (**사인 법칙**) $PQR$가 쌍곡 삼각형이면
   $$
   \begin{aligned}
   \frac{\sin\alpha}{\sinh a} &= \frac{\sin\beta}{\sinh b} = \frac{\sin\gamma}{\sinh c} \\
   &= \frac{\sqrt{D(a, b, c)}}{\sinh a\sinh b\sinh c}
   \end{aligned}
   $$
   이다.
3. (**각의 코사인 법칙**) $PQR$가 쌍곡 삼각형이면
   $$
   \begin{aligned}
   \cos\alpha &= -\cos\beta\cos\gamma \\
   &\quad + \sin\beta\sin\gamma\cosh a
   \end{aligned}
   $$
   이고, 따라서
   $$
   \cosh a = \frac{\cos\alpha + \cos\beta\cos\gamma}{\sin\beta\sin\gamma}
   $$
   이다. 꼭짓점의 순서를 바꾼 식도 성립한다. 그러므로 세 각 $\alpha$, $\beta$, $\gamma$가 세 변의 길이 $a$, $b$, $c$를 정한다.
:::

:::english
The hyperbolic distance $d_{\mathfrak{H}}$, hyperbolic lines, hyperbolic angles, a hyperbolic triangle $PQR$ with side lengths $a$, $b$, $c$ and angles $\alpha$, $\beta$, $\gamma$, and the functions $\cosh$, $\sinh$, $\cos$, $\sin$ are those of their entries.

For real numbers $a$, $b$, $c$ put
$$
\begin{aligned}
&D(a, b, c) \\
&\quad = 1 - (\cosh a)^2 - (\cosh b)^2 \\
&\qquad - (\cosh c)^2 \\
&\qquad + 2\cosh a\cosh b\cosh c.
\end{aligned}
$$
The value $D(a, b, c)$ does not change when $a$, $b$, $c$ are reordered.

The following hold.

1. (Two forms of $D$)
   - (i) For all real $a$, $b$, $c$, with $s = \dfrac{a + b + c}{2}$,
     $$
     \begin{aligned}
     &D(a, b, c) \\
     &\quad = 4\sinh s\,\sinh(s - a) \\
     &\qquad \cdot \sinh(s - b) \\
     &\qquad \cdot \sinh(s - c).
     \end{aligned}
     $$
   - (ii) If $P$, $Q$, $R \in \mathfrak{H}$, $Q \ne P$, $R \ne P$ and $a = d_{\mathfrak{H}}(Q, R)$, $b = d_{\mathfrak{H}}(R, P)$, $c = d_{\mathfrak{H}}(P, Q)$, $\alpha = \angle_P(Q, R)$, then
     $$
     \begin{aligned}
     &D(a, b, c) \\
     &\quad = (\sinh b\sinh c\sin\alpha)^2.
     \end{aligned}
     $$
     Hence $D(a, b, c) \ge 0$, and $D(a, b, c) = 0$ if and only if the three points lie on one hyperbolic line.
2. (**Law of sines**) If $PQR$ is a hyperbolic triangle, then
   $$
   \begin{aligned}
   \frac{\sin\alpha}{\sinh a} &= \frac{\sin\beta}{\sinh b} = \frac{\sin\gamma}{\sinh c} \\
   &= \frac{\sqrt{D(a, b, c)}}{\sinh a\sinh b\sinh c}.
   \end{aligned}
   $$
3. (**Law of cosines for angles**) If $PQR$ is a hyperbolic triangle, then
   $$
   \begin{aligned}
   \cos\alpha &= -\cos\beta\cos\gamma \\
   &\quad + \sin\beta\sin\gamma\cosh a,
   \end{aligned}
   $$
   and hence
   $$
   \cosh a = \frac{\cos\alpha + \cos\beta\cos\gamma}{\sin\beta\sin\gamma}.
   $$
   The formulas obtained by reordering the vertices also hold. Therefore the three angles $\alpha$, $\beta$, $\gamma$ determine the three side lengths $a$, $b$, $c$.
:::

## 직관

사인 법칙은 유클리드 평면의 것에서 변의 길이를 그 쌍곡사인으로 바꾼 꼴입니다. 까닭도 비슷합니다. 한 꼭짓점에서 본 양 $\sinh b\sinh c\sin\alpha$가 사실은 세 변의 길이만으로 적히는 대칭인 식의 제곱근이어서, 어느 꼭짓점에서 보든 같습니다. $D$의 인수분해는 유클리드 삼각형의 넓이를 세 변으로 적는 헤론의 공식과 닮았습니다. 삼각형이 납작해져 $a = b + c$가 되면 인수 하나가 $0$이 됩니다.

각의 코사인 법칙은 유클리드 평면에 짝이 되는 식이 없습니다. 유클리드 삼각형에서는 $\alpha = \pi - \beta - \gamma$이므로 $\cos\alpha = -\cos\beta\cos\gamma + \sin\beta\sin\gamma$이고 변의 길이가 식에 들어갈 자리가 없습니다. 쌍곡 삼각형에서는 $\cosh a$가 $1$보다 큰 만큼 $\cos\alpha$가 커지고 각 $\alpha$가 작아집니다. 그 모자란 만큼에 변의 길이가 적혀 있으므로, 거꾸로 세 각에서 변의 길이를 읽어 낼 수 있습니다.

## 증명

:::idea
코사인 법칙으로 $\sinh b\sinh c\cos\alpha = \cosh b\cosh c - \cosh a$를 알고 있으므로 $(\sinh b\sinh c\sin\alpha)^2$은 두 제곱의 차이다. 이것을 펼치면 대칭인 식 $D$가 되고, 인수로 나누면 (i)이 된다. 각의 코사인 법칙은 모든 각을 변으로 적고 다항식의 등식 하나를 확인하는 일이다.
:::

:::hint
$x = \sinh b\sinh c$, $y = \cosh b\cosh c - \cosh a$일 때 $x^2 - y^2 = (x + y)(x - y)$의 두 인수를 쌍곡코사인의 차로 적어 보라.
:::

:::hint
(3)에서 $A = \cosh a$처럼 쓰면 확인할 등식은 $(BC - A)(A^2 - 1) + (AC - B)(AB - C) = A(1 - A^2 - B^2 - C^2 + 2ABC)$이다.
:::

:::proof
"코사인 (1)"은 [[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]], "쌍곡 (5)"는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 번호이다. $A = \cosh a$, $B = \cosh b$, $C = \cosh c$로 쓴다.

**1의 증명.** 쌍곡 (2)에 의해 $(\sinh b\sinh c)^2 = (B^2 - 1)(C^2 - 1)$이므로
$$
\begin{aligned}
&(\sinh b\sinh c)^2 - (BC - A)^2 \\
&\quad = 1 - A^2 - B^2 - C^2 + 2ABC \\
&\quad = D(a, b, c)
\end{aligned}
$$
이다.

(i) 쌍곡 (5)에 의해 $BC + \sinh b\sinh c = \cosh(b + c)$이고 $BC - \sinh b\sinh c = \cosh(b - c)$이므로, 위의 왼쪽을 인수로 나누면
$$
\begin{aligned}
D(a, b, c) = {}&(\cosh a - \cosh(b - c)) \\
&\cdot (\cosh(b + c) - \cosh a)
\end{aligned}
$$
이다. 실수 $x$, $y$에서 $x = \dfrac{x + y}{2} + \dfrac{x - y}{2}$, $y = \dfrac{x + y}{2} - \dfrac{x - y}{2}$로 놓고 쌍곡 (5)를 쓰면
$$
\begin{aligned}
&\cosh x - \cosh y \\
&\quad = 2\sinh\frac{x + y}{2}\sinh\frac{x - y}{2}
\end{aligned}
$$
이다. $\dfrac{a + b - c}{2} = s - c$, $\dfrac{a - b + c}{2} = s - b$, $\dfrac{a + b + c}{2} = s$, $\dfrac{b + c - a}{2} = s - a$이므로 두 인수는 $2\sinh(s - c)\sinh(s - b)$와 $2\sinh s\,\sinh(s - a)$이다.

(ii) 코사인 (1)에 의해 $BC - A = \sinh b\sinh c\cos\alpha$이고 $1 - (\cos\alpha)^2 = (\sin\alpha)^2$이므로 식이 나온다. $b$, $c > 0$이면 $\sinh b\sinh c \ne 0$이므로 $D(a, b, c) = 0$인 것은 $\sin\alpha = 0$인 것과 같다. $0 \le \alpha \le \pi$이므로 이것은 $\alpha$가 $0$이거나 $\pi$인 것과 같고([[inverse-cosine|아크코사인]]의 (1)), [[hyperbolic-angle|쌍곡 각]]의 (2)의 (iii)에 의해 세 점이 한 쌍곡 직선에 드는 것과 같다.

**2의 증명.** 쌍곡 삼각형에서는 $\sinh a$, $\sinh b$, $\sinh c$가 양수이고 $0 < \alpha < \pi$이므로 $\sin\alpha > 0$이다(코사인 (4)와 아크코사인의 (1)). (1)의 (ii)에 의해 $\sinh b\sinh c\sin\alpha = \sqrt{D(a, b, c)}$이고, 양변을 $\sinh a\sinh b\sinh c$로 나누면 $\sin\alpha/\sinh a$에 관한 등식이다. $D$는 $a$, $b$, $c$의 순서와 무관하므로 다른 두 꼭짓점에서도 같은 값을 얻는다.

**3의 증명.** 코사인 (1)을 세 꼭짓점에 쓰면
$$
\begin{aligned}
\cos\alpha &= \frac{BC - A}{\sinh b\sinh c}, \\
\cos\beta &= \frac{AC - B}{\sinh a\sinh c}, \\
\cos\gamma &= \frac{AB - C}{\sinh a\sinh b}
\end{aligned}
$$
이다. $(\sinh a)^2 = A^2 - 1$이므로
$$
\begin{aligned}
&\cos\alpha + \cos\beta\cos\gamma \\
&\quad = \frac{N}{(\sinh a)^2\sinh b\sinh c}, \\
&N = (BC - A)(A^2 - 1) \\
&\qquad + (AC - B)(AB - C)
\end{aligned}
$$
이다. 펼치면
$$
\begin{aligned}
&(BC - A)(A^2 - 1) \\
&\quad = A^2BC - BC - A^3 + A, \\
&(AC - B)(AB - C) \\
&\quad = A^2BC - AC^2 - AB^2 + BC
\end{aligned}
$$
이므로 $N = 2A^2BC - A^3 - AB^2 - AC^2 + A = A\,D(a, b, c)$이다. 한편 (1)의 (ii)를 꼭짓점 $Q$, $R$에 쓰면 $\sin\beta\sin\gamma = \dfrac{D(a, b, c)}{(\sinh a)^2\sinh b\sinh c}$이다. 따라서 $\cos\alpha + \cos\beta\cos\gamma = \sin\beta\sin\gamma\cosh a$이다. $\sin\beta\sin\gamma > 0$이므로 나누면 둘째 식이다. $a > 0$은 $\cosh a$로 정해지므로([[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (1)) 세 각이 세 변의 길이를 정한다.
:::

## 예시와 반례

:::example[$i$, $2i$, $1 + i$를 꼭짓점으로 하는 삼각형에서 확인하기]
$P = i$, $Q = 2i$, $R = 1 + i$이면 $\cosh a = \cosh b = \tfrac{3}{2}$, $\cosh c = \tfrac{5}{4}$이고
$$
\begin{aligned}
D(a, b, c) &= 1 - \frac{9}{4} - \frac{9}{4} - \frac{25}{16} + \frac{45}{8} \\
&= \frac{9}{16}
\end{aligned}
$$
입니다. $\cos\alpha = \tfrac{1}{\sqrt{5}}$에서 $\sin\alpha = \tfrac{2}{\sqrt{5}}$이고 $\cos\gamma = \tfrac{4}{5}$에서 $\sin\gamma = \tfrac{3}{5}$입니다. $\sin\alpha/\sinh a = \tfrac{2}{\sqrt{5}} \cdot \tfrac{2}{\sqrt{5}} = \tfrac{4}{5}$이고 $\sin\gamma/\sinh c = \tfrac{3}{5} \cdot \tfrac{4}{3} = \tfrac{4}{5}$로 같습니다.
:::

:::example[세 각에서 변의 길이 구하기]
세 각이 모두 $\tfrac{\pi}{4}$인 쌍곡 삼각형이 있다면 (3)에 의해
$$
\cosh a = \frac{\frac{\sqrt{2}}{2} + \frac{1}{2}}{\frac{1}{2}} = 1 + \sqrt{2}
$$
이고 세 변의 길이는 모두 약 $1.5286$이어야 합니다. 유클리드 평면의 정삼각형은 세 각이 같아도 변의 길이가 얼마든지 다를 수 있지만, 여기서는 세 각이 길이를 정합니다.
:::

:::counterexample[삼각부등식을 어기는 세 길이]
$a = 3$, $b = c = 1$이면 $s = \tfrac{5}{2}$이고 $s - a = -\tfrac{1}{2} < 0$, $s - b = s - c = \tfrac{3}{2} > 0$이므로 $D(3, 1, 1) < 0$입니다. (1)의 (ii)에 의해 $D$가 음수인 세 수는 세 점 사이의 거리가 될 수 없습니다.
:::

## 확인 질문

:::check[(3)에서 $\alpha = \pi/2$, $\beta = \pi/2$인 쌍곡 삼각형이 있다고 하면 무엇이 나오는가?]
$\cos\alpha = \cos\beta = 0$, $\sin\beta = 1$이므로 $0 = \sin\gamma\cosh a$입니다. $0 < \gamma < \pi$이므로 $\sin\gamma > 0$이고 $\cosh a \ge 1$이므로 있을 수 없는 일입니다. 직각이 둘인 쌍곡 삼각형은 없습니다.
:::

:::check[두 쌍곡 삼각형의 세 각이 차례로 같으면 $D$의 값도 같은가?]
같습니다. (3)에 의해 세 변의 길이가 차례로 같고 $D$는 세 길이로 정해지기 때문입니다.
:::
