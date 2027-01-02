---
title: 삼각형의 일차 보간 오차
title_en: Linear Interpolation Error on Triangles
aliases: [일차 보간, 변에서 평균이 0 인 함수의 푸앵카레 부등식, 삼각형의 각 조건, linear interpolation on a triangle, interpolation error, maximum angle condition]
kind: theorem
field: partial-differential-equations
msc: ["65D05", "65N30", "26D10"]
level: grad
summary: "꼭짓점에서 값이 같은 일차식으로 함수를 바꿀 때 기울기가 얼마나 달라지는지를 둘째 도함수로 누른다. 좌표축에 나란한 직각이등변삼각형에서는 상수까지 적고, 일반 삼각형에서는 한 각의 사인이 너무 작지 않으면 된다는 것을 보인다."
requires: [linear-finite-elements-on-triangles, l2-space-of-an-open-set, integral-on-an-open-set, change-of-variables-on-open-sets, iterated-integrals-on-open-sets, fundamental-theorem-of-calculus-second-form, square-integrable-functions-on-an-open-set, weak-derivatives-of-classical-functions, sobolev-space-h1, poincare-wirtinger-inequality-on-a-box, second-partial-derivatives, second-order-taylor-theorem-in-rn, hessian-matrix, mean-value-theorem, rolle-theorem, chain-rule-for-total-derivative, cauchy-schwarz-inequality, vector-fields-and-forms]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "5 Polynomial interpolation in Sobolev spaces, Theorem 5.4 와 Theorem 5.5 (p.41), Theorem 5.8 과 Theorem 5.9 (p.44)"
    checked: original
    note: "출처는 브램블–힐베르트 보조정리로 기준 조각에서 오차를 누른 뒤 아핀 사상으로 옮겨, 지름과 안에 드는 원의 지름의 비가 유계인 분할에서 일반 차수의 어림을 얻는다. 상수는 값을 적지 않는다. 이 항목의 (2)는 그 가운데 k = 2, l = 1, p = 2 인 경우를 직각이등변삼각형에서 상수와 함께 다른 방법으로 증명한 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
삼각형 $K$와 그 내부 $K^\circ$, 넓이 $|K|$, 각은 [[linear-finite-elements-on-triangles|삼각형의 일차 유한요소]]의 것이다. $K$를 포함하는 어떤 열린집합에서 $k$번 연속미분가능한 함수를 $K$로 제한한 것을 $C^k(K)$의 함수라 하자. $g$의 성분이 $K$에서 연속이면
$$
\lVert g \rVert_K = \Bigl(\int_{K^\circ}\lVert g \rVert^2\Bigr)^{1/2}
$$
로 쓴다. $g$가 벡터값이면 적분 안의 $\lVert g \rVert$는 유클리드 노름이다. $K$의 세 꼭짓점에서 $u$와 값이 같은 일차식을 $Iu$로 쓰고 $u$의 **일차 보간**이라 한다.

$u \in C^2(K)$일 때 $H(x)$는 $(i, j)$ 성분이 $\partial_i\partial_ju(x)$인 대칭행렬, 곧 [[hessian-matrix|헤세 행렬]]이다. 실수 $M \ge 0$이 $K$의 모든 점 $x$와 모든 단위벡터 $e$에서 $\lVert H(x)e \rVert \le M$을 만족하면 $K$에서 $|D^2u| \le M$이라고 쓴다.

(1)–(3)에서 $h > 0$이고 $K$는 직각을 낀 두 변이 좌표축에 나란하고 그 길이가 모두 $h$인 직각이등변삼각형이며
$$
C = \Bigl(\frac{1}{\pi^2} + \frac{1}{6}\Bigr)^{1/2} \approx 0.5177
$$
이다.

1. (변에서 평균이 $0$인 함수) $w \in C^1(K)$이고 직각을 낀 두 변 가운데 하나에서 $w$의 적분이 $0$이면
   $$
   \lVert w \rVert_K \le Ch\,\lVert \operatorname{grad} w \rVert_K
   $$
   이다.
2. (기울기의 오차) $u \in C^2(K)$이면
   $$
   \begin{aligned}
   &\lVert \operatorname{grad}(u - Iu) \rVert_K^2 \\
   &\quad \le C^2h^2\sum_{i,j=1}^{2}\lVert \partial_i\partial_ju \rVert_K^2
   \end{aligned}
   $$
   이다.
3. (점마다의 오차) $u \in C^2(K)$이고 $K$에서 $|D^2u| \le M$이면 $K$의 모든 점에서
   $$
   \begin{gathered}
   |u - Iu| \le \frac{Mh^2}{4}, \\
   \lVert \operatorname{grad}(u - Iu) \rVert \le 2Mh
   \end{gathered}
   $$
   이다.
4. (일반 삼각형) $K$가 아무 삼각형이고 가장 긴 변의 길이가 $\delta$이며 $\alpha$가 세 각 가운데 하나라 하자. $u \in C^2(K)$이고 $K$에서 $|D^2u| \le M$이면 $K$의 모든 점에서
   $$
   \lVert \operatorname{grad}(u - Iu) \rVert \le \frac{2M\delta}{\sin\alpha}
   $$
   이다.
:::

:::english
Triangles $K$, the interior $K^\circ$, the area $|K|$ and angles are those of the entry on linear finite elements on triangles. A function of class $C^k(K)$ is the restriction to $K$ of a function that is $k$ times continuously differentiable on some open set containing $K$. If the components of $g$ are continuous on $K$, write
$$
\lVert g \rVert_K = \Bigl(\int_{K^\circ}\lVert g \rVert^2\Bigr)^{1/2} ;
$$
if $g$ is vector valued, $\lVert g \rVert$ under the integral is the Euclidean norm. The function of degree at most one that agrees with $u$ at the three vertices of $K$ is written $Iu$ and called the **linear interpolant** of $u$.

For $u \in C^2(K)$ let $H(x)$ be the symmetric matrix with $(i, j)$ entry $\partial_i\partial_ju(x)$, that is, the Hessian matrix. If a real number $M \ge 0$ satisfies $\lVert H(x)e \rVert \le M$ for all points $x$ of $K$ and all unit vectors $e$, we write $|D^2u| \le M$ on $K$.

In (1)–(3) let $h > 0$, let $K$ be a right isosceles triangle whose two legs are parallel to the coordinate axes and have length $h$, and put
$$
C = \Bigl(\frac{1}{\pi^2} + \frac{1}{6}\Bigr)^{1/2} \approx 0.5177 .
$$

1. (Functions with mean $0$ on a side) If $w \in C^1(K)$ and the integral of $w$ over one of the two legs is $0$, then
   $$
   \lVert w \rVert_K \le Ch\,\lVert \operatorname{grad} w \rVert_K .
   $$
2. (Error of the gradient) If $u \in C^2(K)$, then
   $$
   \begin{aligned}
   &\lVert \operatorname{grad}(u - Iu) \rVert_K^2 \\
   &\quad \le C^2h^2\sum_{i,j=1}^{2}\lVert \partial_i\partial_ju \rVert_K^2 .
   \end{aligned}
   $$
3. (Pointwise error) If $u \in C^2(K)$ and $|D^2u| \le M$ on $K$, then at all points of $K$
   $$
   \begin{gathered}
   |u - Iu| \le \frac{Mh^2}{4}, \\
   \lVert \operatorname{grad}(u - Iu) \rVert \le 2Mh .
   \end{gathered}
   $$
4. (General triangles) Let $K$ be any triangle, let $\delta$ be the length of its longest side and $\alpha$ one of its three angles. If $u \in C^2(K)$ and $|D^2u| \le M$ on $K$, then at all points of $K$
   $$
   \lVert \operatorname{grad}(u - Iu) \rVert \le \frac{2M\delta}{\sin\alpha} .
   $$
:::

## 직관

함수와 그 일차 보간은 꼭짓점에서 값이 같습니다. 그래서 변 하나를 따라가면 둘의 차는 $0$에서 출발해 $0$으로 돌아오고, 그 방향의 도함수의 적분이 $0$입니다. 도함수의 평균이 $0$이면 도함수 자신의 크기는 그것이 얼마나 빨리 변하는지, 곧 둘째 도함수로 눌립니다. (1)과 (2)는 이 생각을 적분의 크기로, (3)과 (4)는 점마다의 크기로 옮긴 것입니다.

(1)의 상수의 두 부분에는 저마다 뜻이 있습니다. $\frac{1}{\pi^2}$은 삼각형 전체에서 평균을 뺀 나머지에서 오고, $\frac{1}{6}$은 변에서 평균이 $0$이라는 조건에서 삼각형 전체의 평균을 어림하는 데서 옵니다.

(4)에서 기울기를 알려면 서로 다른 두 방향의 도함수를 알아야 합니다. 두 방향이 거의 나란하면 작은 오차가 크게 부풀고, 그 배수가 $\frac{1}{\sin\alpha}$입니다. 삼각형이 가늘어도 한 각이 직각에 가까우면 괜찮고, 모든 각이 $0$이나 $\pi$에 가까울 때가 나쁩니다.

## 증명

:::idea
(1)에서 $w$를 평균과 나머지로 나눈다. 나머지는 빗변에 대하여 반사해 정사각형으로 늘인 뒤 상자의 푸앵카레–비르팅거 부등식을 쓴다. 평균은 벡터장 $(x - a)w$의 발산을 적분해 얻는다. $a$는 조건이 있는 변의 맞은편 꼭짓점이다.
:::

:::hint
$a$에서 $K$의 변을 바라보면, $a$를 지나는 두 변에서는 벡터 $x - a$가 변에 나란하다.
:::

:::hint
$\partial_1(u - Iu)$의 적분이 $0$인 변은 어느 것인가?
:::

:::proof
평행이동과 좌표의 부호 바꾸기는 적분과 $\lVert \operatorname{grad} w \rVert$를 바꾸지 않고([[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (5)), 둘째 도함수는 부호만 바꾼다. 그래서 (1)과 (2)에서
$$
K = \{(x, y) : x, y \ge 0,\ x + y \le h\}
$$
라 해도 된다. 좌표를 서로 바꿀 수 있으므로 (1)에서는 $\int_0^hw(t, 0)\,dt = 0$이라 해도 된다. $w$와 도함수는 $K$에서 연속이므로 아래의 반복적분은 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (2)를 상자로 늘인 함수에 쓴 것이다. $K$ 밖에서 $0$으로 늘인 함수는 유계이고 빗변을 뺀 곳에서 연속이므로 상자 위에서 적분가능하다.

**(1).** *평균의 어림.* [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]을 가로와 세로의 선분에 쓰면
$$
\begin{aligned}
&\int_{K^\circ}(w + x\partial_1w) \\
&\quad = \int_0^h(h - y)w(h - y, y)\,dy \\
&\quad = \int_0^hx\,w(x, h - x)\,dx, \\
&\int_{K^\circ}(w + (y - h)\partial_2w) \\
&\quad = \int_0^h\bigl(-x\,w(x, h - x) \\
&\qquad\qquad + h\,w(x, 0)\bigr)\,dx
\end{aligned}
$$
이다. 첫째 줄의 적분할 함수는 $x$에 대한 $xw$의 도함수이고, 둘째 것은 $y$에 대한 $(y - h)w$의 도함수이다. 더하면 가정에 의해 오른쪽이 $0$이므로, $a = (0, h)$로 둘 때
$$
\begin{aligned}
&2\int_{K^\circ}w \\
&\quad = -\int_{K^\circ}\langle (x, y) - a, \operatorname{grad} w \rangle
\end{aligned}
$$
이다.
$$
\begin{aligned}
&\int_{K^\circ}\lVert (x, y) - a \rVert^2 \\
&\quad = \int_0^hx^2(h - x)\,dx \\
&\qquad + \int_0^h(h - y)^3\,dy \\
&\quad = \frac{h^4}{12} + \frac{h^4}{4} = \frac{h^4}{3}
\end{aligned}
$$
이므로 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (1)의 부등식을 성분마다 쓰고 더하면
$$
\Bigl|\int_{K^\circ}w\Bigr| \le \frac{h^2}{2\sqrt{3}}\lVert \operatorname{grad} w \rVert_K
$$
이다. $\overline{w} = \frac{1}{|K|}\int_{K^\circ}w$라 하면 $|K| = \frac{h^2}{2}$이므로
$$
\begin{aligned}
\lVert \overline{w} \rVert_K^2 &= \frac{1}{|K|}\Bigl(\int_{K^\circ}w\Bigr)^2 \\
&\le \frac{h^2}{6}\lVert \operatorname{grad} w \rVert_K^2
\end{aligned}
$$
이다.

*나머지의 어림.* $S = (0, h)^2$이고 $\sigma(x, y) = (h - y, h - x)$라 하자. $\sigma$는 직선 $x + y = h$에 대한 반사이고 $S$를 자신으로 보내며, $K^\circ$를 $S$의 나머지 반쪽 $\{x + y > h\}$로 보낸다. $S$에서 $x + y \le h$이면 $W = w$, $x + y \ge h$이면 $W = w \circ \sigma$로 둔다. 직선 위에서 $\sigma$는 항등함수이므로 $W$는 연속이고, 그 직선을 뺀 곳에서 연속미분가능하며 도함수가 유계이다. [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (2)의 (i), (iii)에 의해 $J_SW \in \mathbf{H}^1(S)$이고 약한 도함수는 조각마다의 도함수가 준다. $\sigma$의 야코비 행렬은 직교행렬이므로 두 반쪽에서 $W$의 적분, 제곱의 적분, 기울기의 제곱의 적분은 각각 같다. 특히 $S$에서 $W$의 평균은 $\overline{w}$이다. [[poincare-wirtinger-inequality-on-a-box|상자 위의 푸앵카레–비르팅거 부등식]]의 (1)에 의해
$$
\begin{aligned}
2\lVert w - \overline{w} \rVert_K^2 &= \int_S(W - \overline{w})^2 \\
&\le \frac{h^2}{\pi^2} \cdot 2\lVert \operatorname{grad} w \rVert_K^2
\end{aligned}
$$
이다.

*합치기.* $\int_{K^\circ}(w - \overline{w})\overline{w} = 0$이므로 $\lVert w \rVert_K^2 = \lVert w - \overline{w} \rVert_K^2 + \lVert \overline{w} \rVert_K^2$이고, 두 어림을 더하면 (1)이다.

**(2).** $g = u - Iu$라 하자. $g$는 꼭짓점에서 $0$이므로 $\int_0^h\partial_1g(t, 0)\,dt = g(h, 0) - g(0, 0) = 0$이고, 같은 까닭으로 $\int_0^h\partial_2g(0, t)\,dt = 0$이다. $Iu$는 일차식이므로 $\partial_i\partial_jg = \partial_i\partial_ju$이다. $\partial_1g, \partial_2g \in C^1(K)$에 (1)을 쓰면 $i = 1, 2$에서
$$
\begin{aligned}
&\lVert \partial_ig \rVert_K^2 \\
&\ \le C^2h^2\bigl(\lVert \partial_1\partial_iu \rVert_K^2 + \lVert \partial_2\partial_iu \rVert_K^2\bigr)
\end{aligned}
$$
이다. 더하면 (2)이다.

**(4).** $g = u - Iu$라 하자. 각이 $\alpha$인 꼭짓점을 $p$라 하고 거기서 나가는 두 변의 방향의 단위벡터를 $e_1$, $e_2$라 한다. 함수 $g$는 그 변의 두 끝에서 $0$이므로 [[rolle-theorem|롤의 정리]]에 의해 변 위의 점 $q_i$가 있어 $\langle \operatorname{grad} g(q_i), e_i \rangle = 0$이다. $x \in K$라 하자. $K$는 볼록하고 $\lVert x - q_i \rVert \le \delta$이며, $x$와 $q_i$를 잇는 선분 위에서 함수 $\langle \operatorname{grad} g, e_i \rangle$의 기울기는 $H e_i$이고 노름이 $M$ 이하이다. [[mean-value-theorem|평균값 정리]]와 연쇄법칙에 의해
$$
|\langle \operatorname{grad} g(x), e_i \rangle| \le M\delta
$$
이다. $\theta = \cos\alpha = \langle e_1, e_2 \rangle$, $v = \operatorname{grad} g(x)$, $v_i = \langle v, e_i \rangle$라 하면
$$
\begin{aligned}
v &= \frac{v_1 - \theta v_2}{\sin^2\alpha}e_1 + \frac{v_2 - \theta v_1}{\sin^2\alpha}e_2, \\
\lVert v \rVert^2 &= \frac{v_1^2 - 2\theta v_1v_2 + v_2^2}{\sin^2\alpha} \\
&\le \frac{(|v_1| + |v_2|)^2}{\sin^2\alpha}
\end{aligned}
$$
이다. 첫 식은 양쪽과 $e_1$, $e_2$의 내적이 같으므로 성립한다. 따라서 $\lVert v \rVert \le \frac{2M\delta}{\sin\alpha}$이다.

**(3).** *값.* $x \in K$이고 $K$의 꼭짓점 $p_1$, $p_2$, $p_3$에 대하여 $x = \sum_it_ip_i$, $t_i \ge 0$, $\sum_it_i = 1$이라 하자. $Iu$는 일차식이므로 $Iu(x) = \sum_it_iu(p_i)$이다. [[second-order-taylor-theorem-in-rn|다변수 이계 테일러 정리]]의 (1)에 의해
$$
\begin{aligned}
&|u(p_i) - u(x) - \langle \operatorname{grad} u(x), p_i - x \rangle| \\
&\quad \le \frac{M}{2}\lVert p_i - x \rVert^2
\end{aligned}
$$
이다. 단위벡터 $e$에서 $|\langle He, e \rangle| \le \lVert He \rVert \le M$이기 때문이다. $t_i$를 곱해 더하면 $\sum_it_i(p_i - x) = 0$이므로
$$
|Iu(x) - u(x)| \le \frac{M}{2}\sum_it_i\lVert p_i - x \rVert^2
$$
이다. 빗변의 가운데 점을 $c$라 하면 $\lVert p_i - c \rVert^2 = \frac{h^2}{2}$이고
$$
\begin{aligned}
&\sum_it_i\lVert p_i - x \rVert^2 \\
&\quad = \sum_it_i\lVert p_i - c \rVert^2 - \lVert x - c \rVert^2 \\
&\quad \le \frac{h^2}{2}
\end{aligned}
$$
이므로 $|Iu(x) - u(x)| \le \frac{Mh^2}{4}$이다.

*기울기.* $e_1$, $e_2$를 좌표축의 단위벡터로 잡고 (4)의 증명을 되풀이하면 $\delta = \sqrt{2}h$이고 $|\partial_ig(x)| \le \sqrt{2}Mh$이다. 따라서 $\lVert \operatorname{grad} g(x) \rVert \le 2Mh$이다.
:::

## 예시와 반례

:::example[이차식에서 어림과 실제의 비교]
$K$의 꼭짓점이 $(0, 0)$, $(h, 0)$, $(0, h)$이고 $u = x^2 + y^2$이라 합시다. $Iu = h(x + y)$입니다. $H$는 단위행렬의 $2$배이므로 $M = 2$입니다.

빗변의 가운데 점에서 $u - Iu = \frac{h^2}{2} - h^2 = -\frac{h^2}{2}$이고 (3)의 한계 $\frac{Mh^2}{4} = \frac{h^2}{2}$과 같습니다. 첫째 상수는 더 줄일 수 없습니다.

기울기의 오차는 $(2x - h, 2y - h)$이고 $\int_{K^\circ}(2x - h)^2 = 4 \cdot \frac{h^4}{12} - 4h \cdot \frac{h^3}{6} + \frac{h^4}{2} = \frac{h^4}{6}$이므로 $\lVert \operatorname{grad}(u - Iu) \rVert_K^2 = \frac{h^4}{3}$입니다. (2)의 오른쪽은 $C^2h^2 \cdot 8 \cdot \frac{h^2}{2} = 4C^2h^4 \approx 1.07h^4$입니다.
:::

:::example[가늘지만 직각이 있는 삼각형]
꼭짓점이 $(0, 0)$, $(1, 0)$, $(0, \varepsilon)$이고 $0 < \varepsilon \le 1$인 삼각형은 $\varepsilon$이 작을수록 가늘어지고 $(1, 0)$에서의 각은 $0$에 가까워집니다. 그래도 $(0, 0)$의 각이 직각이므로 (4)에서 $\sin\alpha = 1$로 잡을 수 있고 기울기의 오차는 $2M\delta$ 이하입니다. 작은 각이 있다는 것만으로는 어림이 나빠지지 않습니다.
:::

:::counterexample[납작한 삼각형에서는 기울기가 맞지 않는 예]
꼭짓점이 $(0, 0)$, $(1, 0)$, $(\frac{1}{2}, \varepsilon)$인 삼각형에서 $u(x, y) = x^2$을 보간합시다. $\varepsilon > 0$이 작으면 위쪽 꼭짓점의 각이 $\pi$에 가깝습니다. 세 값은 $0$, $1$, $\frac{1}{4}$이므로 $Iu = x + \beta y$이고 $\frac{1}{2} + \beta\varepsilon = \frac{1}{4}$에서
$$
\beta = -\frac{1}{4\varepsilon}
$$
입니다. $u$에는 $y$방향의 변화가 전혀 없는데 보간의 $y$방향 기울기는 $\varepsilon \to 0$일 때 한없이 커집니다. 값의 오차는 이 삼각형에서 $\frac{1}{4}$을 넘지 않습니다. (4)의 분모 $\sin\alpha$를 세 각 가운데 어느 것으로 잡아도 $0$으로 가므로 (4)와 어긋나지 않습니다. 삼각형을 나눌 때 둔각이 $\pi$에 가까워지지 않게 해야 하는 까닭입니다.
:::

:::counterexample[변의 조건을 뺀 (1)]
$w = 1$인 상수함수에서는 기울기가 $0$이고 $\lVert w \rVert_K > 0$이므로 (1)의 부등식이 성립하지 않습니다. 상수함수의 변 위의 적분은 $h \ne 0$이므로 (1)의 가정이 이 경우를 막습니다.
:::

## 확인 질문

:::check[$u$가 일차식이면 (2)–(4)는 무엇을 말하는가?]
$Iu = u$이고 둘째 도함수가 $0$이므로 양쪽이 모두 $0$입니다.
:::

:::check[(2)에는 왜 함수의 둘째 도함수 전부가 나오는가?]
$\partial_1(u - Iu)$에 (1)을 쓰면 그 함수의 두 방향의 도함수 $\partial_1\partial_1u$와 $\partial_2\partial_1u$가 모두 나옵니다. 조건이 있는 변은 가로변 하나뿐이고, 거기서 떨어진 점까지 가려면 세로 방향의 변화도 알아야 하기 때문입니다.
:::
