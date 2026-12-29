---
written_by: Claude
status: reviewed
sources:
  - ref: chewi-lectures-on-optimization
    loc: "9 Fenchel duality, Theorem 9.5, p.70 — 문제 '하한 합성곱의 켤레함수'의 1과 같은 등식; 10 의 연습문제, Exercise 10.3, p.88 — 문제 '엔트로피와 균등한 점까지의 거리'의 1과 같은 발상(책은 다른 노름)"
  - ref: khademi-azarshab-duality-zoo
    loc: "Appendix B, Table B1 의 10행, p.49 — 문제 '하한 합성곱의 켤레함수'의 1과 같은 등식; Table B3 의 5행, p.51 — 문제 '받침함수로 포함 판정하기'의 3에 나오는 타원의 받침함수"
added: 2026-12-29
---

:::exercise[구간 위의 절댓값의 켤레함수]
1. $[-1, 2]$에서 $f(x) = |x|$일 때 $f$의 켤레함수를 구하라.
2. $[0, 3]$에서 $g(x) = 3|x - 1|$일 때, 1의 답과 켤레함수의 계산 법칙으로 $g$의 켤레함수를 구하라.
3. $[0, 3]$에서 $g(x) + 3x$의 최소점을 $g$의 켤레함수에서 모두 읽어라.
:::

:::solution
"켤레 (n)"은 [[convex-conjugate|켤레함수]]의 번호이다.

**1.** $f$는 유계인 닫힌집합에서 연속이므로 켤레 (6)의 (ii)에 의해 켤레함수의 정의역은 $\mathbb{R}$이다. $z$를 정하면 $zx - |x|$는 $[-1, 0]$에서 $(z + 1)x$, $[0, 2]$에서 $(z - 1)x$이다. 일차식의 최댓값은 구간의 끝에서 나오므로, 앞의 최댓값은 $-z - 1$과 $0$ 가운데 큰 것이고 뒤의 최댓값은 $0$과 $2z - 2$ 가운데 큰 것이다. 따라서
$$
f^{\star}(z) = \max\{-z - 1,\ 0,\ 2z - 2\}
$$
이다.

**2.** $g(x) = 3f(x - 1)$이고 $[0, 3]$은 $[-1, 2]$를 $1$만큼 옮긴 구간이다. 켤레 (5)의 (iii)에 의해 $f(x - 1)$의 켤레함수는 $f^{\star}(z) + z$이고, (5)의 (ii)에 의해
$$
\begin{aligned}
g^{\star}(z) &= 3\bigl(f^{\star}(\tfrac{z}{3}) + \tfrac{z}{3}\bigr) \\
&= z + \max\{-z - 3, \\
&\qquad\quad 0,\ 2z - 6\} \\
&= \max\{-3,\ z,\ 3z - 6\}
\end{aligned}
$$
이다. 정의역은 $\mathbb{R}$이다.

**3.** $g$는 닫힌집합에서 연속인 볼록함수이므로 [[epigraph-and-closed-convex-function|에피그래프와 닫힌 볼록함수]]의 (4)의 (i)에 의해 닫힌 볼록함수이다. [[subgradients-and-the-conjugate|부분기울기와 켤레함수]]의 (4)를 $z = -3$에 쓰면 $g(x) + 3x$의 최소점 전체는 $\partial g^{\star}(-3)$이다. $z = -3$에서 세 일차식의 값은 $-3$, $-3$, $-15$이므로 최댓값을 주는 것은 기울기가 $0$과 $1$인 처음 둘이다. [[subgradient-of-a-maximum|최댓값의 부분기울기]]의 (4)에 의해 $\partial g^{\star}(-3) = [0, 1]$이다. 실제로 $0 \le x \le 1$이면 $g(x) + 3x = 3$이고, $1 < x \le 3$이면 $6x - 3 > 3$이다.
:::

:::exercise[받침함수로 포함 판정하기]
$K, D \subseteq \mathbb{R}^n$은 공집합이 아니고 $D$는 닫힌 볼록집합이다. 받침함수 $\sigma_K$, $\sigma_D$의 정의역을 $S_K$, $S_D$로 쓰자.

1. $K \subseteq D$인 것은 정확히, $S_D \subseteq S_K$이고 모든 $z \in S_D$에서 $\sigma_K(z) \le \sigma_D(z)$일 때임을 보여라.
2. $D$가 닫힌집합이라는 가정을 빼면 1이 거짓일 수 있음을 보여라.
3. $\mathbb{R}^2$의 타원의 안쪽 $\bigl\{x : \tfrac{x_1^2}{9} + \tfrac{x_2^2}{4} \le 1\bigr\}$이 $\{x : |x_1| + |x_2| \le c\}$에 포함되는 양수 $c$를 모두 구하라.
:::

:::solution
**1.** 받침함수는 값이 $0$인 함수의 켤레함수이다. $K \subseteq D$이면 [[convex-conjugate|켤레함수]]의 (4)에 의해 $S_D \subseteq S_K$이고 $S_D$에서 $\sigma_K \le \sigma_D$이다. 거꾸로 이 조건이 성립한다고 하고 $x \in K$라 하자. 모든 $z \in S_D$에서 $z \in S_K$이므로
$$
\langle z, x \rangle \le \sigma_K(z) \le \sigma_D(z)
$$
이다. $D$가 닫힌 볼록집합이므로 [[conjugate-examples|켤레함수와 받침함수의 예]]의 (3)의 (ii)에 의해 $x \in D$이다.

**2.** $\mathbb{R}$에서 $K = [0, 1]$, $D = (0, 1)$이라 하자. 두 집합의 받침함수는 모두 $\mathbb{R}$에서 $\max\{0, z\}$이다. $D$에서는 끝점의 값에 얼마든지 가까워지므로 상한이 같다. 1의 오른쪽 조건은 참이지만 $0 \in K$이고 $0 \notin D$이다.

**3.** 타원의 안쪽을 $K$, 다른 집합을 $D$라 하자. $K$의 점은 $\lVert y \rVert \le 1$인 $y$에 대한 $(3y_1, 2y_2)$이고 $\langle z, x \rangle = 3z_1y_1 + 2z_2y_2$이다. 켤레함수와 받침함수의 예의 (4)의 (i)에 의해 정의역은 $\mathbb{R}^2$이고
$$
\sigma_K(z) = \sqrt{9z_1^2 + 4z_2^2}
$$
이다. $M = \max\{|z_1|, |z_2|\}$이라 하면 $x \in D$에서 $\langle z, x \rangle \le M(|x_1| + |x_2|) \le cM$이고, $D$의 점 $\pm ce_1$, $\pm ce_2$ 가운데 하나에서 등호가 성립하므로 $\sigma_D(z) = cM$이다. $D$는 닫힌 볼록집합이므로 1에 의해 $K \subseteq D$는 모든 $z$에서 $9z_1^2 + 4z_2^2 \le c^2M^2$이라는 것과 같다. $z = (1, 1)$을 넣으면 $13 \le c^2$이다. 거꾸로 $13 \le c^2$이면 $9z_1^2 + 4z_2^2 \le 13M^2 \le c^2M^2$이다. 답은 $c \ge \sqrt{13}$이다.
:::

:::exercise[두 포물선 가운데 낮은 쪽]
$\mathbb{R}$에서 $f(x) = \min\{x^2,\ (x - 1)^2 + 1\}$이라 하자.

1. $f$의 켤레함수를 구하라.
2. $f$의 이중 켤레함수를 구하라.
3. $f^{\star\star}(x) < f(x)$인 $x$를 모두 구하라.
:::

:::solution
**1.** 모든 $x$에서
$$
\begin{aligned}
&zx - f(x) = \max\{zx - x^2, \\
&\quad zx - (x - 1)^2 - 1\}
\end{aligned}
$$
이므로, 왼쪽의 상한은 두 포물선의 켤레함수의 값 가운데 큰 것이다. $x^2$의 켤레함수는 [[conjugate-examples|켤레함수와 받침함수의 예]]의 (1)에 의해 $\tfrac{1}{4}z^2$이고, $(x - 1)^2 + 1$의 켤레함수는 [[convex-conjugate|켤레함수]]의 (5)의 (iii)과 (i)에 의해 $\tfrac{1}{4}z^2 + z - 1$이다. 정의역은 모두 $\mathbb{R}$이므로
$$
f^{\star}(z) = \tfrac{1}{4}z^2 + \max\{0, z - 1\}
$$
이다.

**2.** $\varphi = f^{\star}$라 하자. [[subgradients-and-the-conjugate|부분기울기와 켤레함수]]의 (1)을 $\varphi$에 쓰면, $x \in \partial\varphi(z)$일 때 $x$는 $\varphi$의 켤레함수의 정의역에 들고 $f^{\star\star}(x) = zx - \varphi(z)$이다. $\max\{0, z - 1\}$의 부분기울기에 $\tfrac{1}{2}z$를 더하면
$$
\partial\varphi(z) = \begin{cases} \{\tfrac{1}{2}z\} & (z < 1) \\ [\tfrac{1}{2}, \tfrac{3}{2}] & (z = 1) \\ \{\tfrac{1}{2}z + 1\} & (z > 1) \end{cases}
$$
이다. 그러므로 $x < \tfrac{1}{2}$이면 $z = 2x$, $\tfrac{1}{2} \le x \le \tfrac{3}{2}$이면 $z = 1$, $x > \tfrac{3}{2}$이면 $z = 2x - 2$로 잡을 수 있다. 차례로 계산하면 $2x^2 - x^2 = x^2$이고, $x - \tfrac{1}{4}$이고,
$$
\begin{aligned}
&(2x - 2)x - (x - 1)^2 - (2x - 3) \\
&\quad = x^2 - 2x + 2 = (x - 1)^2 + 1
\end{aligned}
$$
이다. 따라서 정의역은 $\mathbb{R}$이고
$$
\begin{aligned}
&f^{\star\star}(x) \\
&= \begin{cases} x^2 & (x < \tfrac{1}{2}) \\ x - \tfrac{1}{4} & (\tfrac{1}{2} \le x \le \tfrac{3}{2}) \\ (x - 1)^2 + 1 & (x > \tfrac{3}{2}) \end{cases}
\end{aligned}
$$
이다. 두 포물선에 함께 접하는 직선 $x - \tfrac{1}{4}$이 가운데를 메운다.

**3.** $x^2 \le (x - 1)^2 + 1$은 $x \le 1$과 같으므로 $f(x)$는 $x \le 1$에서 $x^2$, $x > 1$에서 $(x - 1)^2 + 1$이다. $x < \tfrac{1}{2}$이거나 $x > \tfrac{3}{2}$이면 두 함수의 값이 같다. $\tfrac{1}{2} \le x \le \tfrac{3}{2}$에서는
$$
\begin{aligned}
&x^2 - (x - \tfrac{1}{4}) = (x - \tfrac{1}{2})^2, \\
&(x - 1)^2 + 1 - (x - \tfrac{1}{4}) \\
&\quad = (x - \tfrac{3}{2})^2
\end{aligned}
$$
이고, $x \le 1$이면 앞의 것이, $x > 1$이면 뒤의 것이 $f(x) - f^{\star\star}(x)$이다. 이것이 $0$인 점은 $\tfrac{1}{2}$과 $\tfrac{3}{2}$뿐이므로 답은 $\tfrac{1}{2} < x < \tfrac{3}{2}$이다.
:::

:::exercise[하한 합성곱의 켤레함수]
$K, D \subseteq \mathbb{R}^n$은 공집합이 아닌 볼록집합이고 $f : K \to \mathbb{R}$, $g : D \to \mathbb{R}$는 볼록이며 $K^{\star} \cap D^{\star} \ne \emptyset$이라 하자. $G = \{y + w : y \in K,\ w \in D\}$로 쓴다.

1. $f$와 $g$의 하한 합성곱 $h : G \to \mathbb{R}$가 있고, $h$의 켤레함수는 $K^{\star} \cap D^{\star}$에서 $f^{\star} + g^{\star}$임을 보여라.
2. $s$와 $t$가 양수일 때 $\mathbb{R}^n$에서 $\tfrac{s}{2}\lVert x \rVert^2$과 $\tfrac{t}{2}\lVert x \rVert^2$의 하한 합성곱을 구하라.
3. $f + g$의 켤레함수는 $f^{\star} + g^{\star}$와 다를 수 있음을 예로 보여라.
:::

:::solution
**1.** $z \in K^{\star} \cap D^{\star}$라 하자. $x \in G$이고 $y \in K$, $w \in D$, $y + w = x$이면 [[convex-conjugate|켤레함수]]의 (3)에 의해
$$
\begin{aligned}
&f(y) + g(w) \\
&\quad \ge \langle z, y \rangle - f^{\star}(z) \\
&\qquad + \langle z, w \rangle - g^{\star}(z) \\
&\quad = \langle z, x \rangle - \bigl(f^{\star}(z) + g^{\star}(z)\bigr)
\end{aligned}
$$
이다. 그런 $z$가 적어도 하나 있으므로 왼쪽의 값 전체는 아래로 유계이고, [[partial-minimization-and-perspective|부분 최소화와 원근 함수]]의 (4)의 하한 합성곱 $h$가 있다. 왼쪽의 하한을 취하면 $h(x) \ge \langle z, x \rangle - (f^{\star}(z) + g^{\star}(z))$이다. 켤레함수의 (1)의 (i)에 의해 $z \in G^{\star}$이고 $h^{\star}(z) \le f^{\star}(z) + g^{\star}(z)$이다.

거꾸로 $z \in G^{\star}$라 하자. $y \in K$, $w \in D$이면 $h(y + w) \le f(y) + g(w)$이므로
$$
\begin{aligned}
&\bigl(\langle z, y \rangle - f(y)\bigr) \\
&\qquad + \bigl(\langle z, w \rangle - g(w)\bigr) \\
&\quad \le \langle z, y + w \rangle - h(y + w) \\
&\quad \le h^{\star}(z)
\end{aligned}
$$
이다. $w$를 하나 정하고 $y$를 움직이면 첫 괄호의 값이 위로 유계이므로 $z \in K^{\star}$이고, $y$를 정하고 $w$를 움직이면 $z \in D^{\star}$이다. $y$에 대한 상한과 $w$에 대한 상한을 차례로 취하면 $f^{\star}(z) + g^{\star}(z) \le h^{\star}(z)$이다.

**2.** 두 함수의 켤레함수는 [[conjugate-examples|켤레함수와 받침함수의 예]]의 (1)에 의해 $\mathbb{R}^n$에서 $\tfrac{1}{2s}\lVert z \rVert^2$과 $\tfrac{1}{2t}\lVert z \rVert^2$이다. 1에 의해 하한 합성곱 $h$의 켤레함수는 $\mathbb{R}^n$에서 $\tfrac{1}{2r}\lVert z \rVert^2$이고, 여기서 $r^{-1} = s^{-1} + t^{-1}$, 곧 $r = \tfrac{st}{s + t}$이다. $h$는 $\mathbb{R}^n$에서 정의된 볼록함수이므로 [[convex-functions-are-locally-lipschitz|볼록함수의 국소 립시츠 성질]]의 (3)의 (i)에 의해 연속이고, [[epigraph-and-closed-convex-function|에피그래프와 닫힌 볼록함수]]의 (4)의 (i)에 의해 닫힌 볼록함수이다. $\tfrac{r}{2}\lVert x \rVert^2$도 닫힌 볼록함수이고 켤레함수가 $h$와 같으므로, [[fenchel-moreau-theorem|펜셸–모로 정리]]의 (4)의 (ii)에 의해
$$
h(x) = \frac{1}{2} \cdot \frac{st}{s + t}\lVert x \rVert^2
$$
이다. 용수철 두 개를 한 줄로 이었을 때의 세기와 같은 식이다.

**3.** $\mathbb{R}$에서 $f(x) = g(x) = \tfrac{1}{2}x^2$이라 하자. $f + g = x^2$의 켤레함수는 $\tfrac{1}{4}z^2$이지만 $f^{\star}(z) + g^{\star}(z) = z^2$이다. $z = 1$에서 $\tfrac{1}{4}$과 $1$로 다르다.
:::

:::exercise[모든 기울기를 이기는 함수]
$K \subseteq \mathbb{R}^n$은 공집합이 아니고 $f : K \to \mathbb{R}$는 함수이다. "모든 양수 $R$마다 실수 $\beta$가 있어 모든 $x \in K$에서 $f(x) \ge R\lVert x \rVert - \beta$이다"를 조건 (P)라 하자.

1. $K^{\star} = \mathbb{R}^n$인 것은 정확히 $f$가 (P)를 만족할 때임을 보여라. $f$가 볼록이라고 가정하지 않는다.
2. $f : \mathbb{R}^n \to \mathbb{R}$가 볼록이면 $f^{\star}$는 (P)를 만족함을 보여라.
3. $\mathbb{R}$에서 $f(x) = \exp(x)$라 하자. $R > 0$마다 모든 $z \ge 0$에서 $f^{\star}(z) \ge Rz - \beta$인 가장 작은 $\beta$를 구하라. $f$도 (P)를 만족하는가?
:::

:::solution
"켤레 (n)"은 [[convex-conjugate|켤레함수]]의 번호이다.

**1.** (P)가 성립한다고 하고 $z \in \mathbb{R}^n$이라 하자. $R = \lVert z \rVert + 1$에 대한 $\beta$를 잡으면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 모든 $x \in K$에서
$$
\begin{aligned}
&\langle z, x \rangle - f(x) \\
&\quad \le \lVert z \rVert\lVert x \rVert - R\lVert x \rVert + \beta \le \beta
\end{aligned}
$$
이다. 따라서 $z \in K^{\star}$이다.

거꾸로 $K^{\star} = \mathbb{R}^n$이라 하고 $R > 0$이라 하자. 성분이 모두 $1$이나 $-1$인 $\varepsilon \in \mathbb{R}^n$은 $2^n$개이다. 이 가운데 $f^{\star}(R\varepsilon)$의 최댓값을 $\beta$라 하자. $x \in K$이면 $\varepsilon_ix_i = |x_i|$가 모든 $i$에서 성립하는 $\varepsilon$이 있고
$$
\begin{aligned}
R\lVert x \rVert &\le R(|x_1| + \cdots + |x_n|) \\
&= \langle R\varepsilon, x \rangle \\
&\le f(x) + f^{\star}(R\varepsilon) \\
&\le f(x) + \beta
\end{aligned}
$$
이다. 첫 부등식은 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (3)의 (ii), 셋째 줄은 켤레 (3)이다.

**2.** $f$는 $\mathbb{R}^n$에서 볼록이므로 [[convex-functions-are-locally-lipschitz|볼록함수의 국소 립시츠 성질]]의 (3)의 (i)에 의해 연속이고, [[epigraph-and-closed-convex-function|에피그래프와 닫힌 볼록함수]]의 (4)의 (i)에 의해 닫힌 볼록함수이다. [[fenchel-moreau-theorem|펜셸–모로 정리]]의 (2)의 (i)에 의해 $f^{\star}$의 켤레함수의 정의역은 $\mathbb{R}^n$이다. $f^{\star}$에 1을 쓰면 된다.

**3.** 모든 $z \ge 0$에서 $Rz - \beta \le f^{\star}(z)$라는 것은 켤레 (1)의 (i)에 의해 $f^{\star\star}(R) \le \beta$와 같다. $f$는 닫힌 볼록함수이므로 $f^{\star\star}(R) = \exp(R)$이고, 가장 작은 $\beta$는 $\exp(R)$이다. [[conjugate-examples|켤레함수와 받침함수의 예]]의 (5)의 (i)에 의해 이것은 $z > 0$에서 $z\ln z - z \ge Rz - \exp(R)$이라는 부등식이고, $z = \exp(R)$에서 등호가 성립한다.

$f$ 자신은 (P)를 만족하지 않는다. $K^{\star} = \{z : z \ge 0\}$이 $\mathbb{R}$이 아니기 때문이다. $x$가 음수 쪽으로 멀어질 때 $\exp(x)$는 커지지 않는다.
:::

:::exercise[엔트로피와 균등한 점까지의 거리]
$\operatorname{Mix}_n$에서 $h(z) = \sum_{i=1}^{n} z_i\ln z_i$라 하고($0\ln 0 = 0$으로 둔다) $u = (\tfrac{1}{n}, \dots, \tfrac{1}{n})$이라 하자.

1. $h$는 $1$-강볼록임을 보여라.
2. 모든 $z \in \operatorname{Mix}_n$에서
   $$
   h(z) \ge -\ln n + \tfrac{1}{2}\lVert z - u \rVert^2
   $$
   임을 보여라.
3. $n = 2$이면 $h$가 $2$-강볼록임을 보이고, $|s| \le \tfrac{1}{2}$인 실수 $s$에서 $h(\tfrac{1}{2} + s, \tfrac{1}{2} - s) \ge -\ln 2 + 2s^2$임을 보여라.
:::

:::solution
$L(x) = \ln\bigl(\exp(x_1) + \cdots + \exp(x_n)\bigr)$이라 하자. [[conjugate-examples|켤레함수와 받침함수의 예]]의 (6)의 (i)에 의해 $L$의 켤레함수는 $h : \operatorname{Mix}_n \to \mathbb{R}$이다.

**1.** [[functions-with-lipschitz-gradient|그래디언트가 립시츠인 함수]]의 (6)의 (ii)에 의해 $L$은 볼록이고 그래디언트가 $1$-립시츠이다. [[strong-convexity-and-the-conjugate|강볼록과 켤레함수]]의 (2)에 의해 $h$는 $1$-강볼록이다.

**2.** 켤레함수와 받침함수의 예의 (6)의 (ii)에 의해 $h$의 켤레함수는 $L$이므로, [[convex-conjugate|켤레함수]]의 (1)의 (ii)에 의해 $h$의 값의 하한은 $-L(0_{\mathbb{R}^n}) = -\ln n$이다. $h(u) = n \cdot \tfrac{1}{n}\ln\tfrac{1}{n} = -\ln n$이므로 $u$는 $h$의 최소점이다. 1과 [[strongly-convex-function|강볼록 함수]]의 (4)의 (i)에 의해 부등식이 성립한다. $n = 1$이면 $\operatorname{Mix}_1$은 한 점이고 두 쪽이 모두 $0$이다.

**3.** $n = 2$라 하고 $\pi_i = \exp(x_i)\bigl(\exp(x_1) + \exp(x_2)\bigr)^{-1}$로 두면 $\pi_1 + \pi_2 = 1$이고 $\partial_i L = \pi_i$이다. 한 번 더 미분하면
$$
\operatorname{Hess} L(x) = \pi_1\pi_2\begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}
$$
이다. 성분이 모두 연속미분가능하므로 $L$은 두 번 연속미분가능하다. $\pi_1\pi_2 \le \tfrac{1}{4}$이고 $(v_1 - v_2)^2 \le 2\lVert v \rVert^2$이므로 모든 $v \in \mathbb{R}^2$에서
$$
\begin{aligned}
0 &\le \langle \operatorname{Hess} L(x)v, v \rangle \\
&= \pi_1\pi_2(v_1 - v_2)^2 \le \tfrac{1}{2}\lVert v \rVert^2
\end{aligned}
$$
이다. 그래디언트가 립시츠인 함수의 (2)에 의해 $L$의 그래디언트는 $\tfrac{1}{2}$-립시츠이고, 강볼록과 켤레함수의 (2)에 의해 $h$는 $2$-강볼록이다. $z = (\tfrac{1}{2} + s, \tfrac{1}{2} - s)$이면 $\lVert z - u \rVert^2 = 2s^2$이므로 강볼록 함수의 (4)의 (i)에서 $h(z) \ge -\ln 2 + \tfrac{2}{2} \cdot 2s^2$이다.
:::

:::exercise[펜셸 쌍대로 얻는 산술–기하 평균 부등식]
$a$는 실수이다. $x_1 + \cdots + x_n \ge na$인 $x \in \mathbb{R}^n$에서 $f(x) = \exp(x_1) + \cdots + \exp(x_n)$을 최소화하는 문제를 생각하자.

1. 이 문제를 $f(x) + g(Ax)$의 꼴로 적고 펜셸 쌍대 문제를 구하라. $A$는 성분이 모두 $1$인 $1 \times n$ 행렬이다.
2. 두 문제의 최적값이 모두 $n\exp(a)$임을 보이고, 원래 문제의 최소점과 쌍대 문제의 최댓값을 주는 점을 하나씩 구하라.
3. 양수 $c_1, \dots, c_n$에 대하여 $(c_1 \cdots c_n)^{1/n} \le \tfrac{1}{n}(c_1 + \cdots + c_n)$을 2에서 이끌어 내라.
:::

:::solution
**1.** $D = \{y \in \mathbb{R} : y \ge na\}$에서 $g(y) = 0$이라 하자. $w \le 0$이면 $wy$($y \in D$)의 최댓값은 $naw$이고 $w > 0$이면 $wy$는 위로 유계가 아니다. 따라서 $D^{\star} = \{w : w \le 0\}$이고 $g^{\star}(w) = naw$이다.

$w \le 0$이고 $s = -w$라 하면 $-A^Tw$는 성분이 모두 $s$인 벡터이다. $sx_1 - \exp(x_1), \dots, sx_n - \exp(x_n)$은 서로 다른 변수의 함수이고, [[conjugate-examples|켤레함수와 받침함수의 예]]의 (5)의 (i)에 의해 각각의 상한은 $s\ln s - s$이다($0\ln 0 = 0$으로 둔다). 항마다 상한에 얼마든지 가까운 값을 따로 고를 수 있으므로 합의 상한은 $n(s\ln s - s)$이고, 이것이 $f^{\star}(-A^Tw)$이다. 따라서 쌍대 문제는 $w \le 0$에서
$$
\begin{aligned}
\psi(w) &= -n(s\ln s - s) + nas \\
&\qquad (s = -w)
\end{aligned}
$$
를 최대화하는 문제이다.

**2.** $p = (a, \dots, a)$는 조건을 만족하고 $f(p) = n\exp(a)$이다. $w_0 = -\exp(a)$이면 $s = \exp(a)$, $\ln s = a$이므로
$$
\begin{aligned}
\psi(w_0) &= -n\bigl(a\exp(a) - \exp(a)\bigr) \\
&\quad + na\exp(a) = n\exp(a)
\end{aligned}
$$
이다. [[fenchel-duality-theorem|펜셸 쌍대 정리]]의 (1)에 의해 $\psi$의 모든 값은 원래 문제의 모든 값 이하이다. $\psi(w_0) = f(p)$이므로 $p$는 원래 문제의 최소점이고 $w_0$은 $\psi$의 최댓값을 준다. 두 최적값은 $n\exp(a)$이다.

**3.** $x_i = \ln c_i$, $a = \tfrac{1}{n}(x_1 + \cdots + x_n)$이라 하자. $x$는 이 $a$에 대한 문제의 조건을 등호로 만족하므로 2에 의해
$$
\begin{aligned}
&c_1 + \cdots + c_n = f(x) \\
&\quad \ge n\exp(a)
\end{aligned}
$$
이다. $\exp(a) = \exp\bigl(\tfrac{1}{n}\ln(c_1 \cdots c_n)\bigr) = (c_1 \cdots c_n)^{1/n}$이므로 $n$으로 나누면 된다.
:::
