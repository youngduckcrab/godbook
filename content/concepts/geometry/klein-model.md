---
title: 클라인 모형
title_en: The Klein Model
aliases: [사영 모형, 벨트라미–클라인 모형, 쌍곡 직선을 곧은 선분으로 옮기는 사상, Klein model, projective model, Beltrami–Klein model]
kind: theorem
field: geometry
msc: ["51M10", "51M09"]
level: undergrad
summary: "상반평면을 평면의 열린 단위 원판으로 옮기되 쌍곡 직선이 원판 안의 곧은 현이 되게 하는 사상을 정의한다. 이 사상이 위상동형사상이고 쌍곡 선분을 유클리드 선분으로, 쌍곡 반평면을 유클리드 반평면의 원판 안의 부분으로 옮긴다는 것을 증명하고, 거리를 내적으로 적는 식을 구한다. 각은 원판의 중심에서만 그대로 보인다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, definition-of-pi, complex-number, complex-conjugate, modulus-of-complex-number, real-function-space, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, euclidean-metric-on-rn, open-ball, plane-and-complex-plane, convex-set, connected-space, continuous-image-of-connected, homeomorphism, continuous-map, upper-half-plane, cayley-transform, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, hyperbolic-distance, hyperbolic-circles-and-topology, hyperbolic-line, hyperbolic-segments-and-rays, disc-model-of-hyperbolic-distance, hyperbolic-angle, sides-of-a-hyperbolic-line]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "17 Projective model, 장 첫머리, p.139; A A special bijection on the h-plane, 17.1 Lemma, p.140–141, 17.3 Exercise, p.141; B The projective model, p.141–143, 17.5 Observation, 17.6 Exercise, p.143"
    checked: original
    note: "출처는 입체사영과 수직사영을 이어 원판에서 원판으로 가는 전단사를 만들고, 그것이 h-line 을 현으로 보낸다는 것을 보인 뒤 거리를 네 길이의 비의 로그로 적는다. 이 항목은 상반평면에서 바로 식으로 정의하고, (5)가 원판 모형과의 관계를 적는다. (4)의 원판의 중심에서의 각은 출처도 각이 같다고 적는 것이고, 출처의 17.3 은 (4)의 길이의 식과 통한다(중심에서의 유클리드 거리가 tanh 의 값). 17.6 의 앞부분은 중심에서 같은 거리에 있는 두 점의 쌍곡 중점이 유클리드 중점과 같다는 것이다. 확인 질문 '$\\lVert \\operatorname{Kl}(z) \\rVert = \\lVert \\operatorname{Kl}(w) \\rVert$이면 무엇이 같은가?'가 같은 처지의 두 점을 다룬다."
  - ref: martelli-geometric-topology
    loc: "2.1.12 The Klein model, p.57; 2.2.3 Klein model, p.60"
    checked: original
    note: "출처는 쌍곡면을 사영공간에 넣어 이 모형을 얻고, 각과 거리는 일그러지지만 직선은 곧은 선이라고 적는다. Exercise 2.1.31 은 거리를 비조화비의 로그로 적는 연습문제이다. (2)는 직선에 관한 말을 식으로 증명한 것이다. 2.2.3 은 원판 바깥의 점이 초평면과 하나씩 짝지어진다고 적으며, 그 초평면은 점을 나타내는 벡터와 직교하는 벡터 전체가 준다."
  - ref: martelli-coxeter-polyhedra
    loc: "1.1. Hyperbolic space, p.3; 1.5. Compact and non-compact polyhedra, p.4"
    checked: original
    note: "출처는 쌍곡공간의 콤팩트화를 사영공간에 넣고 아핀 좌표로 단위 원판이 된 것을 클라인 모형이라 하고, 이 모형에서 부분공간은 아핀 부분공간과 단위 공의 교집합이라고 적는다. (2)의 (ii)가 평면에서 뒤의 말이다."
  - ref: shifrin-differential-geometry
    loc: "3.2 An Introduction to Hyperbolic Geometry, Exercises 3.2, 18, p.101"
    checked: original
    note: "연습 18 은 단위 원판을 남반구에 수직으로 사영한 뒤 북극에서 입체사영하여 원판 모형으로 보내는 사상으로 이 모형(Klein-Beltrami model)을 정하고, 제1 기본형식을 구해 측지선이 단위원의 현임을 보이게 한다. (2)의 (ii)와 (5)의 내용이다. b 는 중심에서 (a, 0)까지의 거리를 구하는 문제이고 (4)의 앞 식이 그 답을 준다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], 쌍곡 직선과 그 계수는 [[hyperbolic-line|쌍곡 직선]], 쌍곡 선분은 [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]], 쌍곡 각은 [[hyperbolic-angle|쌍곡 각]], 정규화된 계수 $n$과 함수 $f_n$, 쌍곡 반평면은 [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]]의 것이다. $\mathbb{R}^2$의 원소를 $x = (x_1, x_2)$로 쓰고, $\mathbb{R}^2$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $0_{\mathbb{R}^2} = (0, 0)$이고,
$$
\begin{aligned}
&B(0_{\mathbb{R}^2}, 1) \\
&\quad = \{x \in \mathbb{R}^2 : \lVert x \rVert < 1\}
\end{aligned}
$$
은 열린 공([[open-ball]])이다. 두 점을 잇는 유클리드 선분은 [[convex-set|볼록집합]]의 선분이다.

**클라인 사상.** $z \in \mathfrak{H}$에 대하여
$$
\begin{aligned}
&\operatorname{Kl}(z) \\
&\quad = \Bigl(\frac{2\operatorname{Re} z}{|z|^2 + 1},\ \frac{|z|^2 - 1}{|z|^2 + 1}\Bigr) \in \mathbb{R}^2
\end{aligned}
$$
로 둔다. $\mathfrak{H}$의 점을 $\operatorname{Kl}$로 옮겨 $B(0_{\mathbb{R}^2}, 1)$의 점으로 나타낸 것을 상반평면의 쌍곡 거리의 **클라인 모형**(Klein model) 또는 **사영 모형**(projective model)이라 부른다.

다음이 성립한다. 아래에서 $z$, $w \in \mathfrak{H}$이다.

1. (**전단사**) $\operatorname{Kl}$은 $\mathfrak{H}$에서 $B(0_{\mathbb{R}^2}, 1)$로의 위상동형사상이고, $x \in B(0_{\mathbb{R}^2}, 1)$에서의 역함수의 값은
   $$
   \frac{x_1 + i\sqrt{1 - \lVert x \rVert^2}}{1 - x_2}
   $$
   이다. $\operatorname{Kl}(i) = 0_{\mathbb{R}^2}$이고
   $$
   \sqrt{1 - \lVert \operatorname{Kl}(z) \rVert^2} = \frac{2\operatorname{Im} z}{|z|^2 + 1}
   $$
   이다.
2. (**곧은 직선**)
   - (i) 실수 $a$, $b$, $c$와 $x = \operatorname{Kl}(z)$에 대하여
     $$
     \begin{aligned}
     &\frac{a|z|^2 + b\operatorname{Re} z + c}{\operatorname{Im} z} \\
     &\ = \frac{bx_1 + (a - c)x_2 + (a + c)}{\sqrt{1 - \lVert x \rVert^2}}
     \end{aligned}
     $$
     이다. 특히 $n = (a, b, c)$가 정규화된 계수이면 $f_n(z)$의 부호는 $bx_1 + (a - c)x_2 + (a + c)$의 부호와 같다.
   - (ii) $L \subseteq \mathfrak{H}$가 쌍곡 직선인 것은 정확히, $\alpha$와 $\beta$가 둘 다 $0$은 아닌 실수 $\alpha$, $\beta$, $\gamma$가 있어 $\{x \in \mathbb{R}^2 : \alpha x_1 + \beta x_2 + \gamma = 0\}$이 $B(0_{\mathbb{R}^2}, 1)$과 만나고 그 교집합이 $\operatorname{Kl}(L)$일 때이다. 이 직선이 $B(0_{\mathbb{R}^2}, 1)$과 만나는 것은 정확히 $\alpha^2 + \beta^2 > \gamma^2$일 때이다.
   - (iii) (ii)의 $L$과 $\alpha$, $\beta$, $\gamma$에서, $L$을 경계 직선으로 갖는 두 열린 쌍곡 반평면의 상은 $B(0_{\mathbb{R}^2}, 1)$의 점 가운데 $\alpha x_1 + \beta x_2 + \gamma > 0$인 것과 $< 0$인 것이다.
   - (iv) $\operatorname{Kl}([z, w]_{\mathfrak{H}})$는 $\operatorname{Kl}(z)$와 $\operatorname{Kl}(w)$를 잇는 유클리드 선분이다.
3. (**거리의 식**) $x = \operatorname{Kl}(z)$, $y = \operatorname{Kl}(w)$이면
   $$
   \begin{aligned}
   &\cosh d_{\mathfrak{H}}(z, w) \\
   &\quad = \frac{1 - \langle x, y \rangle}{\sqrt{(1 - \lVert x \rVert^2)(1 - \lVert y \rVert^2)}}
   \end{aligned}
   $$
   이다.
4. (**중심에서의 거리와 각**) $\lVert \operatorname{Kl}(z) \rVert = \tanh d_{\mathfrak{H}}(i, z)$이다. $z \ne i$, $w \ne i$이고 $x = \operatorname{Kl}(z)$, $y = \operatorname{Kl}(w)$이면
   $$
   \cos\angle_i(z, w) = \frac{\langle x, y \rangle}{\lVert x \rVert\,\lVert y \rVert}
   $$
   이다. 곧 $i$를 꼭짓점으로 하는 각은 그림에서 보이는 유클리드 각과 같다. 다른 점을 꼭짓점으로 하는 각에서는 같지 않을 수 있다.
5. (**원판 모형과의 관계**) $u = \operatorname{Cay}_i(z)$([[cayley-transform|케일리 변환]])이고 $\varpi(x) = x_1 + x_2i$([[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]])이면
   $$
   \varpi(\operatorname{Kl}(z)) = i \cdot \frac{2u}{1 + |u|^2}
   $$
   이다.
:::

:::english
The upper half-plane $\mathfrak{H}$, the hyperbolic distance $d_{\mathfrak{H}}$, hyperbolic lines and their coefficients, hyperbolic segments, hyperbolic angles, normalized coefficients $n$, the function $f_n$ and hyperbolic half-planes are those of their entries. Elements of $\mathbb{R}^2$ are written $x = (x_1, x_2)$, and $\mathbb{R}^2$ carries the standard inner product $\langle \cdot, \cdot \rangle$, its norm $\lVert \cdot \rVert$ and the euclidean metric. Put $0_{\mathbb{R}^2} = (0, 0)$; then
$$
\begin{aligned}
&B(0_{\mathbb{R}^2}, 1) \\
&\quad = \{x \in \mathbb{R}^2 : \lVert x \rVert < 1\}
\end{aligned}
$$
is an open ball. The euclidean segment joining two points is the segment of the entry on convex sets.

**The Klein map.** For $z \in \mathfrak{H}$ put
$$
\begin{aligned}
&\operatorname{Kl}(z) \\
&\quad = \Bigl(\frac{2\operatorname{Re} z}{|z|^2 + 1},\ \frac{|z|^2 - 1}{|z|^2 + 1}\Bigr) \in \mathbb{R}^2.
\end{aligned}
$$
Representing the points of $\mathfrak{H}$ by points of $B(0_{\mathbb{R}^2}, 1)$ through $\operatorname{Kl}$ is called the **Klein model** or **projective model** of the hyperbolic distance of the upper half-plane.

The following hold. Below, $z$, $w \in \mathfrak{H}$.

1. (**Bijection**) $\operatorname{Kl}$ is a homeomorphism from $\mathfrak{H}$ to $B(0_{\mathbb{R}^2}, 1)$, and the value of its inverse at $x \in B(0_{\mathbb{R}^2}, 1)$ is
   $$
   \frac{x_1 + i\sqrt{1 - \lVert x \rVert^2}}{1 - x_2}.
   $$
   Moreover $\operatorname{Kl}(i) = 0_{\mathbb{R}^2}$ and
   $$
   \sqrt{1 - \lVert \operatorname{Kl}(z) \rVert^2} = \frac{2\operatorname{Im} z}{|z|^2 + 1}.
   $$
2. (**Straight lines**)
   - (i) For real numbers $a$, $b$, $c$ and $x = \operatorname{Kl}(z)$,
     $$
     \begin{aligned}
     &\frac{a|z|^2 + b\operatorname{Re} z + c}{\operatorname{Im} z} \\
     &\ = \frac{bx_1 + (a - c)x_2 + (a + c)}{\sqrt{1 - \lVert x \rVert^2}}.
     \end{aligned}
     $$
     In particular, if $n = (a, b, c)$ are normalized coefficients, the sign of $f_n(z)$ is the sign of $bx_1 + (a - c)x_2 + (a + c)$.
   - (ii) A set $L \subseteq \mathfrak{H}$ is a hyperbolic line if and only if there are real numbers $\alpha$, $\beta$, $\gamma$, with $\alpha$ and $\beta$ not both $0$, such that $\{x \in \mathbb{R}^2 : \alpha x_1 + \beta x_2 + \gamma = 0\}$ meets $B(0_{\mathbb{R}^2}, 1)$ and the intersection is $\operatorname{Kl}(L)$. This line meets $B(0_{\mathbb{R}^2}, 1)$ if and only if $\alpha^2 + \beta^2 > \gamma^2$.
   - (iii) For $L$ and $\alpha$, $\beta$, $\gamma$ as in (ii), the images of the two open hyperbolic half-planes with boundary line $L$ are the sets of points of $B(0_{\mathbb{R}^2}, 1)$ with $\alpha x_1 + \beta x_2 + \gamma > 0$ and with $< 0$.
   - (iv) $\operatorname{Kl}([z, w]_{\mathfrak{H}})$ is the euclidean segment joining $\operatorname{Kl}(z)$ and $\operatorname{Kl}(w)$.
3. (**Formula for the distance**) If $x = \operatorname{Kl}(z)$ and $y = \operatorname{Kl}(w)$, then
   $$
   \begin{aligned}
   &\cosh d_{\mathfrak{H}}(z, w) \\
   &\quad = \frac{1 - \langle x, y \rangle}{\sqrt{(1 - \lVert x \rVert^2)(1 - \lVert y \rVert^2)}}.
   \end{aligned}
   $$
4. (**Distances and angles at the centre**) $\lVert \operatorname{Kl}(z) \rVert = \tanh d_{\mathfrak{H}}(i, z)$. If $z \ne i$, $w \ne i$ and $x = \operatorname{Kl}(z)$, $y = \operatorname{Kl}(w)$, then
   $$
   \cos\angle_i(z, w) = \frac{\langle x, y \rangle}{\lVert x \rVert\,\lVert y \rVert}.
   $$
   That is, angles with vertex $i$ equal the euclidean angles seen in the picture. For angles with other vertices this may fail.
5. (**Relation to the disc model**) If $u = \operatorname{Cay}_i(z)$ and $\varpi(x) = x_1 + x_2i$, then
   $$
   \varpi(\operatorname{Kl}(z)) = i \cdot \frac{2u}{1 + |u|^2}.
   $$
:::

## 직관

상반평면이나 원판 모형에서 쌍곡 직선은 대개 휘어 보입니다. 각을 그대로 보여 주는 대신 치르는 값입니다. 클라인 모형은 거꾸로 합니다. 각을 포기하는 대신 모든 쌍곡 직선을 곧게 폅니다. 그림은 단위원의 현들이고, 두 직선이 만나는지, 점이 직선의 어느 쪽에 있는지, 세 점이 한 직선에 있는지는 자를 대고 볼 수 있습니다.

그래서 거리나 각이 나오지 않고 직선과 쪽만 나오는 물음은 이 모형에서 유클리드 평면의 물음이 됩니다. 볼록집합에 관한 사실을 새로 증명하지 않고 그대로 옮겨 쓸 수 있습니다.

식은 쌍곡 직선의 방정식 $a|z|^2 + b\operatorname{Re} z + c = 0$에서 나옵니다. $|z|^2$, $\operatorname{Re} z$, $1$의 세 수를 좌표로 보면 이것은 일차방정식입니다. 세 수를 함께 $|z|^2 + 1$로 나누어 크기를 맞추면 두 좌표만으로 적을 수 있고, 그 좌표가 $\operatorname{Kl}(z)$입니다.

## 증명

:::idea
(1)과 (2)의 (i)은 직접 계산이다. (2)의 (iv)는 직선 위의 연결집합이 구간뿐이라는 것을 두 번 쓴다. $\operatorname{Kl}$과 그 역함수가 모두 연속이고 직선을 직선으로 보내므로, 두 점을 갖는 가장 작은 연결집합끼리 대응한다.
:::

:::hint
$x = \operatorname{Kl}(z)$이면 $1 + x_2 = \dfrac{2|z|^2}{|z|^2 + 1}$이고 $1 - x_2 = \dfrac{2}{|z|^2 + 1}$이다.
:::

:::proof
"직선 (3)"은 [[hyperbolic-line|쌍곡 직선]], "반직선 (2)"는 [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]]의 번호이다. $z = s + ti$($s$, $t$는 실수, $t > 0$), $m = |z|^2 + 1$, $x = \operatorname{Kl}(z)$로 쓴다.

**1의 증명.** $x_1 = 2s/m$, $1 + x_2 = 2|z|^2/m$, $1 - x_2 = 2/m$이므로
$$
\begin{aligned}
1 - \lVert x \rVert^2 &= (1 - x_2)(1 + x_2) - x_1^2 \\
&= \frac{4|z|^2 - 4s^2}{m^2} = \frac{4t^2}{m^2}
\end{aligned}
$$
이다. 이 값은 양수이므로 $x \in B(0_{\mathbb{R}^2}, 1)$이고 제곱근은 $2t/m$이다. 따라서 $x_1/(1 - x_2) = s$이고 $\sqrt{1 - \lVert x \rVert^2}/(1 - x_2) = t$이다. 거꾸로 $x \in B(0_{\mathbb{R}^2}, 1)$이면 $x_2 < 1$이고, 진술의 수를 $z = s + ti$라 하면 $t > 0$이며
$$
|z|^2 = \frac{x_1^2 + 1 - \lVert x \rVert^2}{(1 - x_2)^2} = \frac{1 + x_2}{1 - x_2}
$$
이다. 그러면 $|z|^2 + 1 = 2/(1 - x_2)$이므로 $\operatorname{Kl}(z)$의 성분은 $s(1 - x_2) = x_1$과 $1 - (1 - x_2) = x_2$이다. 두 함수는 서로 역함수이고, 성분이 모두 연속함수의 사칙연산과 제곱근으로 적히므로 연속이다. $\mathfrak{H}$의 위상은 쌍곡 거리로 따지든 $\mathbb{C}$의 거리로 따지든 같다([[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]]의 (3)).

**2의 증명.** (i) $a|z|^2 + bs + c$에 $2/m$을 곱하면 $a(1 + x_2) + bx_1 + c(1 - x_2)$이고, $t$에 $2/m$을 곱하면 $\sqrt{1 - \lVert x \rVert^2}$이다.

(ii) $\alpha = b$, $\beta = a - c$, $\gamma = a + c$로 두면 $\alpha$, $\beta$, $\gamma$에서 $a = (\gamma + \beta)/2$, $b = \alpha$, $c = (\gamma - \beta)/2$를 얻으므로 실수의 세쌍끼리 하나씩 대응하고, $b^2 - 4ac = \alpha^2 + \beta^2 - \gamma^2$이다. (i)에 의해 $a|z|^2 + bs + c = 0$인 것은 $\alpha x_1 + \beta x_2 + \gamma = 0$인 것과 같다. 그러므로 직선 $\alpha x_1 + \beta x_2 + \gamma = 0$이 $B(0_{\mathbb{R}^2}, 1)$과 만나는 것이 $\alpha^2 + \beta^2 > \gamma^2$인 것과 같다는 것만 보이면 된다. $x$가 만나는 점이면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $\gamma^2 = (\alpha x_1 + \beta x_2)^2 \le (\alpha^2 + \beta^2)\lVert x \rVert^2 < \alpha^2 + \beta^2$이다. 거꾸로 $\gamma^2 < \alpha^2 + \beta^2$이면 $x = -\dfrac{\gamma}{\alpha^2 + \beta^2}(\alpha, \beta)$는 직선 위의 점이고 $\lVert x \rVert^2 = \gamma^2/(\alpha^2 + \beta^2) < 1$이다.

(iii) (ii)에서 정해지는 $(a, b, c)$를 $\sqrt{b^2 - 4ac}$로 나누면 $L$의 정규화된 계수 $n$이고, (i)에 의해 $f_n(z)$의 부호는 $\alpha x_1 + \beta x_2 + \gamma$의 부호와 같다.

(iv) $z = w$이면 양쪽이 한 점이다. $z \ne w$이고 $L$이 두 점을 지나는 쌍곡 직선, $E$가 $\operatorname{Kl}(z)$와 $\operatorname{Kl}(w)$를 잇는 유클리드 선분이라 하자. $\operatorname{Kl}(L)$은 $\mathbb{R}^2$의 한 직선 $\ell$과 $B(0_{\mathbb{R}^2}, 1)$의 교집합이고, 둘 다 볼록이므로 $E \subseteq \operatorname{Kl}(L)$이다. 실수 $r$에 $(1 - r)\operatorname{Kl}(z) + r\operatorname{Kl}(w)$를 주는 함수는 $\mathbb{R}$에서 $\ell$로의 위상동형사상이다. $\operatorname{Kl}([z, w]_{\mathfrak{H}})$는 연결이므로(반직선 (2)의 (ii)) 이 함수에 의한 역상은 $0$과 $1$을 원소로 갖는 $\mathbb{R}$의 연결 부분집합이고, [[convex-set|볼록집합]]의 (4)에 의해 $0 \le r \le 1$인 실수를 모두 갖는다. 따라서 $E \subseteq \operatorname{Kl}([z, w]_{\mathfrak{H}})$이다. 거꾸로 $\operatorname{Kl}^{-1}(E)$는 $L$에 포함되는 연결집합이고 $z$, $w$를 원소로 갖는다. $L$의 거리 매개 $\sigma$는 거리를 보존하는 전단사이므로 위상동형사상이고, 같은 까닭으로 $\sigma^{-1}(\operatorname{Kl}^{-1}(E))$는 두 매개변수 사이의 실수를 모두 갖는다. 반직선 (2)의 (i)에 의해 $[z, w]_{\mathfrak{H}} \subseteq \operatorname{Kl}^{-1}(E)$이다.

**3의 증명.** $w = s' + t'i$, $m' = |w|^2 + 1$이라 하자.
$$
\begin{aligned}
&mm'(1 - \langle x, y \rangle) \\
&\quad = (|z|^2 + 1)(|w|^2 + 1) - 4ss' \\
&\qquad - (|z|^2 - 1)(|w|^2 - 1) \\
&\quad = 2\bigl(|z|^2 + |w|^2 - 2ss'\bigr) \\
&\quad = 2\bigl(|z - w|^2 + 2tt'\bigr)
\end{aligned}
$$
이다. (1)에 의해 오른쪽 분모는 $4tt'/(mm')$이므로 오른쪽은 $1 + |z - w|^2/(2tt')$이고, 이것은 [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (1)의 $\cosh d_{\mathfrak{H}}(z, w)$이다.

**5의 증명.** $|z + i|^2 = |z|^2 + 1 + 2t$, $|z - i|^2 = |z|^2 + 1 - 2t$이므로 $1 + |u|^2 = 2m/|z + i|^2$이다. 또
$$
\begin{aligned}
u &= \frac{(z - i)\overline{(z + i)}}{|z + i|^2} \\
&= \frac{(z - i)(\overline{z} - i)}{|z + i|^2} \\
&= \frac{|z|^2 - 1 - 2si}{|z + i|^2}
\end{aligned}
$$
이다. 따라서 $2u/(1 + |u|^2) = (|z|^2 - 1 - 2si)/m = x_2 - x_1i$이고, $i$를 곱하면 $x_1 + x_2i$이다.

**4의 증명.** $w = i$로 두면 $\operatorname{Kl}(i) = 0_{\mathbb{R}^2}$이고 (3)에서 $\cosh d_{\mathfrak{H}}(z, i) = 1/\sqrt{1 - \lVert x \rVert^2}$이다. 따라서 $\bigl(\tanh d_{\mathfrak{H}}(i, z)\bigr)^2 = 1 - \bigl(\cosh d_{\mathfrak{H}}(i, z)\bigr)^{-2} = \lVert x \rVert^2$이고 양쪽은 $0$ 이상이다. $z \ne i$, $w \ne i$이고 $u = \operatorname{Cay}_i(z)$, $v = \operatorname{Cay}_i(w)$라 하면, (5)에 의해 $\varpi(x)$와 $\varpi(y)$는 $iu$와 $iv$의 양수배이다. $\overline{iu}\,iv = \overline{u}v$이므로 쌍곡 각의 (1)과 ℝ² 와 ℂ, 직각 회전의 (4)에 의해
$$
\begin{aligned}
\cos\angle_i(z, w) &= \frac{\operatorname{Re}(\overline{u}v)}{|u|\,|v|} \\
&= \frac{\operatorname{Re}\bigl(\overline{\varpi(x)}\varpi(y)\bigr)}{|\varpi(x)|\,|\varpi(y)|} \\
&= \frac{\langle x, y \rangle}{\lVert x \rVert\,\lVert y \rVert}
\end{aligned}
$$
이다. 다른 꼭짓점에서 다른 값이 나오는 경우는 다음과 같다. $P = 2i$에서 만나는 두 쌍곡 직선으로 허수축과 계수가 $(-1, 5, 4)$인 것을 잡자. $\operatorname{Kl}(P) = (0, \tfrac{3}{5})$이고, 두 직선의 상은 $x_1 = 0$과 $5x_1 - 5x_2 + 3 = 0$ 위에 있으므로 그림에서 두 직선이 이루는 네 각의 코사인의 절댓값은 $1/\sqrt{2}$이다. 한편 $5^2 + 16 = 41$이므로 두 직선의 정규화된 계수 $(0, 1, 0)$, $\tfrac{1}{\sqrt{41}}(-1, 5, 4)$에 [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]]의 (7)을 쓰면 네 쌍곡 각의 코사인의 절댓값은 $5/\sqrt{41}$이다. $\tfrac{25}{41} \ne \tfrac{1}{2}$이므로 같지 않다.
:::

## 예시와 반례

:::example[몇 점과 직선의 상]
$\operatorname{Kl}(2i) = (0, \tfrac{3}{5})$, $\operatorname{Kl}(1 + i) = (\tfrac{2}{3}, \tfrac{1}{3})$입니다. 허수축의 상은 $x_1 = 0$인 지름이고 $|z| = 1$의 상은 $x_2 = 0$인 지름입니다. 계수가 $(0, 1, -1)$인 세로 직선 $\operatorname{Re} z = 1$의 상은 $x_1 + x_2 = 1$ 위의 현입니다. 두 이상점 $\jmath(1)$과 $[1 : 0]$에 해당하는 끝점은 $(1, 0)$과 $(0, 1)$이고, 이 두 점은 상에 들지 않습니다.
:::

:::example[두 점의 거리를 두 식으로]
$z = 2i$, $w = 1 + i$이면 $x = (0, \tfrac{3}{5})$, $y = (\tfrac{2}{3}, \tfrac{1}{3})$이고 $\langle x, y \rangle = \tfrac{1}{5}$, $1 - \lVert x \rVert^2 = \tfrac{16}{25}$, $1 - \lVert y \rVert^2 = \tfrac{4}{9}$입니다. 따라서
$$
\cosh d_{\mathfrak{H}}(z, w) = \frac{\frac{4}{5}}{\frac{4}{5} \cdot \frac{2}{3}} = \frac{3}{2}
$$
이고, 이것은 $1 + \dfrac{|2i - 1 - i|^2}{2 \cdot 2 \cdot 1} = 1 + \tfrac{2}{4}$과 같습니다.
:::

:::counterexample[원판 모형의 그림과 섞어 쓴 거리]
$z = 2i$는 원판 모형에서 $\operatorname{Cay}_i(2i) = \tfrac{1}{3}$이고 중심에서의 유클리드 거리가 $\tfrac{1}{3} = \tanh\tfrac{\ln 2}{2}$입니다. 클라인 모형에서는 그 거리가 $\tfrac{3}{5} = \tanh\ln 2$입니다. 같은 점이라도 두 그림에서 중심으로부터 떨어진 정도가 다르고, 거리를 읽는 식도 다릅니다.
:::

## 확인 질문

:::check[두 쌍곡 직선이 만나지 않으면 클라인 모형의 그림에서 두 현을 포함하는 유클리드 직선은 어떤 자리에 있는가?]
두 유클리드 직선은 열린 단위 원판 안에서 만나지 않습니다. 원판의 둘레 위나 바깥에서 만나거나, 유클리드 평면에서 아예 만나지 않습니다. 원판 안에서 만나면 그 점의 역상이 두 쌍곡 직선에 함께 들기 때문입니다.
:::

:::check[$\lVert \operatorname{Kl}(z) \rVert = \lVert \operatorname{Kl}(w) \rVert$이면 무엇이 같은가?]
$i$에서의 쌍곡 거리가 같습니다. (4)에서 두 노름은 $\tanh d_{\mathfrak{H}}(i, z)$와 $\tanh d_{\mathfrak{H}}(i, w)$이고 $\tanh$는 단사입니다. 그러므로 중심이 $i$인 쌍곡원의 상은 중심이 $0_{\mathbb{R}^2}$인 유클리드 원입니다.
:::
