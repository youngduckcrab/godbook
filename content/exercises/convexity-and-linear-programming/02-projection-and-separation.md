---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-22
---

:::exercise[상자로의 사영]
$n$은 자연수이고 $l, u \in \mathbb{R}^n$은 모든 $k$에서 $l_k \le u_k$를 만족한다. 모든 $k \in \{1, \dots, n\}$에서 $l_k \le y_k \le u_k$인 $y \in \mathbb{R}^n$ 전체의 집합을 $K$라 하자.

1. $K$는 공집합이 아닌 닫힌 볼록집합임을 보여라.
2. $x \in \mathbb{R}^n$에 대하여 $w = \operatorname{near}_K(x)$의 $k$번째 성분은 $x_k < l_k$이면 $l_k$, $x_k > u_k$이면 $u_k$, 그 밖에는 $x_k$임을 보여라.
3. $\mathbb{R}^3$에서 $l = (0, 0, 0)$, $u = (2, 1, 1)$이고 $x = \bigl(5, -1, \tfrac{1}{2}\bigr)$일 때 $\operatorname{near}_K(x)$와 $\operatorname{dist}(x, K)$를 구하고, $K$와 $\{x\}$를 엄격하게 분리하는 벡터를 하나 구하라.
:::

:::solution
**1.** $l \in K$이므로 $K \ne \emptyset$이다. $y_k = \langle e_k, y \rangle$이므로([[standard-inner-product|표준내적]]의 (2)) $K$는 닫힌 반공간 $\{y : \langle e_k, y \rangle \le u_k\}$와 $\{y : \langle -e_k, y \rangle \le -l_k\}$($1 \le k \le n$)들의 교집합이다. [[closed-convex-set-is-intersection-of-half-spaces|닫힌 볼록집합은 반공간의 교집합]]의 (1)에 의해 $K$는 닫힌 볼록집합이다.

**2.** 문제의 식으로 정한 점을 $w$라 하자. $l_k \le u_k$이므로 세 경우 모두 $l_k \le w_k \le u_k$이고 $w \in K$이다. [[projection-onto-a-closed-convex-set|닫힌 볼록집합으로의 사영]]의 (2)에 의해 모든 $y \in K$에서 $\langle x - w, y - w \rangle \le 0$임을 보이면 된다. 이 내적의 $k$번째 항 $(x_k - w_k)(y_k - w_k)$는 다음과 같다.

- $x_k < l_k$이면 $x_k - w_k < 0$이고 $y_k - w_k = y_k - l_k \ge 0$이므로 $0$ 이하이다.
- $x_k > u_k$이면 $x_k - w_k > 0$이고 $y_k - w_k = y_k - u_k \le 0$이므로 $0$ 이하이다.
- 그 밖에는 $x_k - w_k = 0$이므로 $0$이다.

모든 항이 $0$ 이하이므로 합도 $0$ 이하이고, $w = \operatorname{near}_K(x)$이다.

**3.** $5 > 2$, $-1 < 0$, $0 \le \tfrac{1}{2} \le 1$이므로 2에 의해 $w = \operatorname{near}_K(x) = \bigl(2, 0, \tfrac{1}{2}\bigr)$이다. $a = x - w = (3, -1, 0)$이고, 닫힌 볼록집합으로의 사영의 (1)에 의해 $\operatorname{dist}(x, K) = \lVert a \rVert = \sqrt{10}$이다. $x \notin K$이므로 [[separation-of-a-point-and-a-closed-convex-set|점과 닫힌 볼록집합의 분리]]의 (1)에 의해 $a = (3, -1, 0)$은 $K$와 $\{x\}$를 엄격하게 분리한다. 실제로 $y \in K$이면 $\langle a, y \rangle = 3y_1 - y_2 \le 6$이고 $\langle a, x \rangle = 15 + 1 = 16 = 6 + \lVert a \rVert^2$이다.
:::

:::exercise[만나지 않는 두 초평면]
$n$은 자연수이고 $a, a' \in \mathbb{R}^n$은 영벡터가 아니며 $\beta$, $\beta'$은 실수이다.

1. 모든 $x \in H(a, \beta)$와 $y \in H(a, \beta')$에서 $\lVert x - y \rVert \ge |\beta - \beta'|\,\lVert a \rVert^{-1}$이고, 등호가 되는 $x$, $y$가 있음을 보여라.
2. $H(a, \beta) \cap H(a', \beta') = \emptyset$이면 $a' = sa$인 실수 $s \ne 0$이 있음을 보여라.
3. $\mathbb{R}^3$의 두 초평면 $\{x : 2x_1 - x_2 + 2x_3 = 3\}$과 $\{x : -4x_1 + 2x_2 - 4x_3 = 6\}$의 점 사이의 거리의 최솟값을 구하라.
:::

:::solution
**1.** $x \in H(a, \beta)$이면 $\langle a, x \rangle = \beta$이므로, [[half-space|초평면과 반공간]]의 (3)에 의해
$$
\begin{aligned}
&\operatorname{dist}\bigl(x, H(a, \beta')\bigr) \\
&\quad = |\beta - \beta'|\,\lVert a \rVert^{-1}
\end{aligned}
$$
이다. [[distance-to-a-set|점과 집합 사이의 거리]]의 (1)에 의해 모든 $y \in H(a, \beta')$에서 $\lVert x - y \rVert$는 이 수 이상이다. 등호는 초평면과 반공간의 (1)에 의해 공집합이 아닌 $H(a, \beta)$의 점 $x$를 아무것이나 잡고, 그 (3)이 주는 점 $y = x - (\beta - \beta')\lVert a \rVert^{-2}\,a \in H(a, \beta')$을 잡으면 된다.

**2.** 대우를 보인다. $a'$이 $a$의 실수배가 아니라 하자. $c = \langle a', a \rangle\,\lVert a \rVert^{-2}$이고 $v = a' - ca$로 두면 $v \ne 0_{\mathbb{R}^n}$이고 $\langle a, v \rangle = \langle a, a' \rangle - c\lVert a \rVert^2 = 0$이다. 따라서 $\langle a', v \rangle = \langle v + ca, v \rangle = \lVert v \rVert^2 > 0$이다. 실수 $s$에 대하여 $x = \beta\lVert a \rVert^{-2}\,a + sv$로 두면
$$
\begin{aligned}
\langle a, x \rangle &= \beta, \\
\langle a', x \rangle &= \beta c + s\lVert v \rVert^2
\end{aligned}
$$
이다. $s = (\beta' - \beta c)\lVert v \rVert^{-2}$으로 잡으면 $x \in H(a, \beta) \cap H(a', \beta')$이므로 두 초평면은 만난다.

그러므로 두 초평면이 만나지 않으면 $a' = sa$인 실수 $s$가 있고, $a' \ne 0_{\mathbb{R}^n}$이므로 $s \ne 0$이다.

**3.** $a = (2, -1, 2)$로 두면 첫째는 $H(a, 3)$이고, 둘째는 $H(-2a, 6)$이다. 초평면과 반공간의 (2)에 의해($s = -2$) $H(-2a, 6) = H(a, -3)$이다. $\lVert a \rVert = \sqrt{4 + 1 + 4} = 3$이므로 1에 의해 최솟값은 $|3 - (-3)| \cdot \tfrac{1}{3} = 2$이다.
:::

:::exercise[사영이 거리를 줄이지 않는 경우]
$K$는 $\mathbb{R}^n$의 공집합이 아닌 닫힌 볼록집합이고 $x, x' \in \mathbb{R}^n$, $w = \operatorname{near}_K(x)$, $w' = \operatorname{near}_K(x')$이라 하자.

1. $\lVert w - w' \rVert = \lVert x - x' \rVert$이면 $x - w = x' - w'$임을 보여라.
2. $K = \{y \in \mathbb{R}^2 : y_2 \le 0\}$이고 $x_2 \ge 0$, $x_2' \ge 0$일 때, $\lVert w - w' \rVert = \lVert x - x' \rVert$인 것은 정확히 $x_2 = x_2'$일 때임을 보여라.
:::

:::solution
"사영 (n)"은 [[projection-onto-a-closed-convex-set|닫힌 볼록집합으로의 사영]]의 번호이다.

**1.** $u = x - x'$, $v = w - w'$으로 두면 $\lVert u \rVert = \lVert v \rVert$이고, 사영 (3)에 의해 $\lVert v \rVert^2 \le \langle u, v \rangle$이다. [[norm-in-inner-product-space|노름]]의 (5)에 의해
$$
\begin{aligned}
\lVert u - v \rVert^2 &= \lVert u \rVert^2 - 2\langle u, v \rangle + \lVert v \rVert^2 \\
&= 2\lVert v \rVert^2 - 2\langle u, v \rangle \\
&\le 0
\end{aligned}
$$
이다. 따라서 노름의 (1)에 의해 $u = v$, 곧 $x - x' = w - w'$이고, 옮겨 쓰면 $x - w = x' - w'$이다.

**2.** $x_2 \ge 0$이면 $w = (x_1, 0)$이다. 실제로 $(x_1, 0) \in K$이고, $y \in K$이면
$$
\begin{aligned}
&\langle x - (x_1, 0),\ y - (x_1, 0) \rangle \\
&\quad = x_2y_2 \le 0
\end{aligned}
$$
이므로 사영 (2)에 의해 그렇다($K$는 [[half-space|초평면과 반공간]]의 (1)에 의해 닫힌 볼록집합이다). 같은 이유로 $w' = (x_1', 0)$이다.

$\lVert w - w' \rVert = \lVert x - x' \rVert$이면 1에 의해 $(0, x_2) = x - w = x' - w' = (0, x_2')$이므로 $x_2 = x_2'$이다. 거꾸로 $x_2 = x_2'$이면 $x - x' = (x_1 - x_1', 0) = w - w'$이므로 두 노름이 같다.
:::

:::exercise[포물선 위쪽 집합의 받침 초평면]
$\mathbb{R}^2$에서 $K = \{x : x_2 \ge x_1^2\}$이라 하자.

1. $K$는 닫힌 반공간 $\{x : 2cx_1 - x_2 \le c^2\}$들($c \in \mathbb{R}$)의 교집합임을 보이고, $K$가 닫힌 볼록집합임을 이끌어 내라.
2. $c$가 실수이고 $p = (c, c^2)$이라 하자. $a \in \mathbb{R}^2$, $a \ne 0_{\mathbb{R}^2}$일 때, 모든 $x \in K$에서 $\langle a, x \rangle \le \langle a, p \rangle$인 것은 정확히 $a = s(2c, -1)$인 실수 $s > 0$이 있을 때임을 보여라.
3. $K$의 $p$에서의 받침 초평면을 모두 구하라.
:::

:::solution
**1.** $x \in K$이고 $c$가 실수이면
$$
\begin{aligned}
2cx_1 - x_2 &\le 2cx_1 - x_1^2 \\
&= c^2 - (x_1 - c)^2 \\
&\le c^2
\end{aligned}
$$
이므로 $x$는 모든 반공간에 든다. 거꾸로 $x \notin K$이면 $x_2 < x_1^2$이고, $c = x_1$로 두면 $2cx_1 - x_2 = 2x_1^2 - x_2 > x_1^2 = c^2$이므로 $x$는 이 $c$의 반공간에 들지 않는다. 따라서 $K$는 이 반공간들의 교집합이다. $(2c, -1) \ne 0_{\mathbb{R}^2}$이므로 이들은 모두 닫힌 반공간이고, [[closed-convex-set-is-intersection-of-half-spaces|닫힌 볼록집합은 반공간의 교집합]]의 (1)에 의해 $K$는 닫힌 볼록집합이다.

**2.** $a = s(2c, -1)$이고 $s > 0$이면 1에 의해 모든 $x \in K$에서 $\langle a, x \rangle = s(2cx_1 - x_2) \le sc^2$이고, $\langle a, p \rangle = s(2c^2 - c^2) = sc^2$이다.

거꾸로 모든 $x \in K$에서 $\langle a, x \rangle \le \langle a, p \rangle$라 하자. $(c, c^2 + 1) \in K$이므로 $a_2 \le 0$이다. 실수 $h$마다 $(c + h, (c + h)^2) \in K$이고 $(c + h)^2 - c^2 = 2ch + h^2$이므로
$$
a_1h + a_2(2ch + h^2) \le 0
$$
이다. $m = a_1 + 2ca_2$로 두면 이것은 $mh \le -a_2h^2$이다. $h > 0$일 때 $h$로 나누면 모든 $h > 0$에서 $m \le -a_2h$이고, $h$를 $-h$로 바꾸고 나누면 모든 $h > 0$에서 $-m \le -a_2h$이다. $a_2 = 0$이면 바로 $m = 0$이다. $a_2 < 0$이면 임의의 $\varepsilon > 0$에 대하여 $h = \varepsilon(-a_2)^{-1}$로 두어 $m \le \varepsilon$, $-m \le \varepsilon$이므로, [[order-properties-of-reals|실수의 순서의 성질]]의 (9)에 의해 $m \le 0$이고 $-m \le 0$, 곧 $m = 0$이다. 어느 경우나 $a_1 = -2ca_2$이다.

$a_2 = 0$이면 $a_1 = 0$이 되어 $a \ne 0_{\mathbb{R}^2}$과 어긋나므로 $a_2 < 0$이다. $s = -a_2 > 0$으로 두면 $a = (2cs, -s) = s(2c, -1)$이다.

**3.** $p \in K \subseteq \overline{K}$이다. [[supporting-hyperplane-theorem|받침 초평면 정리]]의 정의와 2에 의해 $K$의 $p$에서의 받침 초평면은 $s > 0$인 $H\bigl(s(2c, -1),\ sc^2\bigr)$들이고, [[half-space|초평면과 반공간]]의 (2)에 의해 이것은 모두 $H\bigl((2c, -1),\ c^2\bigr)$과 같다. 곧 받침 초평면은 직선 $\{x : x_2 = 2cx_1 - c^2\}$ 하나이다.
:::

:::exercise[콤팩트 볼록집합과 닫힌 볼록집합의 합]
$A, B \subseteq \mathbb{R}^n$에 대하여 $A + B = \{a + b : a \in A,\ b \in B\}$로 쓴다.

1. $A$가 콤팩트 볼록집합이고 $B$가 닫힌 볼록집합이면 $A + B$는 닫힌 볼록집합임을 엄격한 분리를 써서 보여라.
2. $\mathbb{R}^2$에서 $D = \{x : x_1 > 0,\ x_1x_2 \ge 1\}$, $E = \{x : x_2 = 0\}$이면 $D$와 $E$는 닫힌 볼록집합이지만 $D + E$는 닫힌집합이 아님을 보여라.
:::

:::solution
**1.** $A + B$는 [[supporting-hyperplane-theorem|받침 초평면 정리]]의 (4)에 의해 볼록이다. $A = \emptyset$이거나 $B = \emptyset$이면 $A + B = \emptyset$은 닫힌집합이다. 이제 둘 다 공집합이 아니라 하자.

$z \notin A + B$라 하고 $A' = \{z - a : a \in A\}$로 둔다. $A'$은 볼록집합 $A$를 선형사상으로 옮긴 $\{-a : a \in A\}$를 $z$만큼 평행이동한 집합이므로 [[convex-set|볼록집합]]의 (2)의 (iii), (iv)에 의해 볼록이다. 또 $a$를 $z - a$로 보내는 사상은 $\lVert (z - a) - (z - a') \rVert = \lVert a - a' \rVert$이므로 $1$-[[lipschitz-map|립시츠]]이고 연속이어서, [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)에 의해 $A'$은 콤팩트이다. $A' \cap B = \emptyset$이다. $z - a = b$인 $a \in A$, $b \in B$가 있다면 $z = a + b \in A + B$이기 때문이다.

따라서 [[strict-separation-theorem|콤팩트 볼록집합과 닫힌 볼록집합의 엄격한 분리]]의 (1)에 의해 $A'$과 $B$를 엄격하게 분리하는 벡터가 있고, [[half-space|초평면과 반공간]]의 (4)의 (ii)에 의해 모든 $a \in A$와 $b \in B$에서 $\lVert (z - a) - b \rVert \ge \delta$인 실수 $\delta > 0$이 있다. 곧 $A + B$의 모든 점 $a + b$에서 $\lVert z - (a + b) \rVert \ge \delta$이므로 $B(z, \delta) \cap (A + B) = \emptyset$이다. $z$는 $A + B$에 들지 않는 임의의 점이었으므로 [[open-set-in-metric-space|거리공간의 열린집합과 닫힌집합]]의 (3)에 의해 $A + B$는 닫힌집합이다.

**2.** $D$는 엄격한 분리의 (3)에 의해 닫힌 볼록집합이고, $E = H(e_2, 0)$은 초평면과 반공간의 (1)에 의해 닫힌 볼록집합이다.

$D + E = \{x : x_2 > 0\}$이다. $d \in D$이면 $d_1 > 0$이고 $d_1d_2 \ge 1 > 0$이므로 $d_2 > 0$이고, $E$의 점을 더해도 둘째 성분은 그대로이다. 거꾸로 $x_2 > 0$이면
$$
\begin{aligned}
x &= (x_2^{-1},\ x_2) \\
&\quad + (x_1 - x_2^{-1},\ 0)
\end{aligned}
$$
이고, 앞의 점은 $D$에, 뒤의 점은 $E$에 든다.

$(0, 0) \notin D + E$이지만, 모든 실수 $r > 0$에 대하여 $\bigl(0, \tfrac{r}{2}\bigr) \in B\bigl((0, 0), r\bigr) \cap (D + E)$이다. 거리공간의 열린집합과 닫힌집합의 (3)에 의해 $D + E$는 닫힌집합이 아니다. $D$와 $E$는 둘 다 콤팩트가 아니므로 1과 어긋나지 않는다.
:::

:::exercise[볼록집합의 폐포의 내부]
$n$은 자연수이다.

1. $K$가 $\mathbb{R}^n$의 볼록집합이면 $\operatorname{Int} \overline{K} = \operatorname{Int} K$임을 보여라.
2. $K$가 $\mathbb{R}^n$의 볼록집합이고 $\overline{K} = \mathbb{R}^n$이면 $K = \mathbb{R}^n$임을 보여라.
3. $S = \mathbb{R}^n - \{0_{\mathbb{R}^n}\}$은 1의 등식을 만족하지 않음을 보여라.
:::

:::solution
"내부와 폐포 (n)"은 [[interior-and-closure]]의 번호이다.

**1.** $K \subseteq \overline{K}$이므로 내부와 폐포 (4)에 의해 $\operatorname{Int} K \subseteq \operatorname{Int} \overline{K}$이다. 반대쪽 포함을 보이려고, $p \in \operatorname{Int} \overline{K}$이지만 $p \notin \operatorname{Int} K$라 하자. [[supporting-hyperplane-theorem|받침 초평면 정리]]의 (2)에 의해 $a \ne 0_{\mathbb{R}^n}$이 있어 모든 $x \in K$에서 $\langle a, x \rangle \le \langle a, p \rangle$이다. 곧 $K$는 닫힌 반공간 $P = \{x : \langle a, x \rangle \le \langle a, p \rangle\}$의 부분집합이다. $P$는 닫힌집합이므로([[half-space|초평면과 반공간]]의 (1)) 내부와 폐포 (2)에 의해 $\overline{K} \subseteq P$이다.

한편 [[closure-in-a-metric-space|거리공간의 폐포·내부·경계·집적점]]의 (2)에 의해 $B(p, r) \subseteq \overline{K}$인 실수 $r > 0$이 있다. 점 $y = p + \tfrac{r}{2}\lVert a \rVert^{-1}a$는 $\lVert y - p \rVert = \tfrac{r}{2} < r$이므로 $\overline{K}$에 들지만,
$$
\langle a, y \rangle = \langle a, p \rangle + \tfrac{r}{2}\lVert a \rVert > \langle a, p \rangle
$$
이므로 $y \notin P$이다. 모순이므로 $p \in \operatorname{Int} K$이다.

**2.** 내부와 폐포 (8)에 의해 $\operatorname{Int} \mathbb{R}^n = \mathbb{R}^n$이므로 1에 의해
$$
\operatorname{Int} K = \operatorname{Int} \overline{K} = \mathbb{R}^n
$$
이다. $\operatorname{Int} K \subseteq K$이므로 $K = \mathbb{R}^n$이다.

**3.** $S$의 여집합 $\{0_{\mathbb{R}^n}\}$은 닫힌집합이므로 $S$는 열린집합이고 $\operatorname{Int} S = S$이다. 모든 실수 $r > 0$에서 $\tfrac{r}{2}e_1 \in B(0_{\mathbb{R}^n}, r) \cap S$이므로 거리공간의 폐포·내부·경계·집적점의 (1)에 의해 $0_{\mathbb{R}^n} \in \overline{S}$이고, 따라서 $\overline{S} = \mathbb{R}^n$이다. 그러므로 $\operatorname{Int} \overline{S} = \mathbb{R}^n \ne S = \operatorname{Int} S$이다. $S$는 $e_1$과 $-e_1$을 원소로 갖지만 그 중점 $0_{\mathbb{R}^n}$을 원소로 갖지 않으므로 볼록이 아니다. 1과 2에서 볼록이라는 가정은 뺄 수 없다.
:::

:::exercise[거리로 본 엄격한 분리]
$A$, $B$는 $\mathbb{R}^n$의 공집합이 아닌 볼록집합이다. 닫힌집합이라고도 콤팩트라고도 가정하지 않는다.

1. $A$와 $B$를 엄격하게 분리하는 벡터가 있는 것은 정확히, 모든 $x \in A$와 $y \in B$에서 $\lVert x - y \rVert \ge \delta$인 실수 $\delta > 0$이 있을 때임을 보여라.
2. $\mathbb{R}^2$에서 $L = \{x : x_2 \le 0\}$과 $D = \{x : x_1 > 0,\ x_1x_2 \ge 1\}$에 대하여 그런 $\delta$가 없음을 직접 보여, 두 집합을 엄격하게 분리하는 벡터가 없음을 다시 확인하라.
:::

:::solution
**1.** 엄격하게 분리하는 벡터가 있으면 그런 $\delta$가 있다는 것은 [[half-space|초평면과 반공간]]의 (4)의 (ii)이다.

거꾸로 그런 $\delta > 0$이 있다고 하자. $M = \{x - y : x \in A,\ y \in B\}$로 두면 [[supporting-hyperplane-theorem|받침 초평면 정리]]의 (4)에 의해 $M$은 볼록이고, 다시 (4)에 의해 $\overline{M}$도 볼록이다. $\overline{M}$은 공집합이 아닌 닫힌집합이다. 가정에 의해 $M$의 모든 점의 노름이 $\delta$ 이상이므로 $B(0_{\mathbb{R}^n}, \delta) \cap M = \emptyset$이고, [[closure-in-a-metric-space|거리공간의 폐포·내부·경계·집적점]]의 (1)에 의해 $0_{\mathbb{R}^n} \notin \overline{M}$이다.

[[separation-of-a-point-and-a-closed-convex-set|점과 닫힌 볼록집합의 분리]]의 (1)을 $\overline{M}$과 점 $0_{\mathbb{R}^n}$에 쓰면, $a \ne 0_{\mathbb{R}^n}$이 있어 모든 $z \in \overline{M}$에서 $\langle a, z \rangle \le \langle a, 0_{\mathbb{R}^n} \rangle - \lVert a \rVert^2 = -\lVert a \rVert^2$이다. $z = x - y$로 두면 모든 $x \in A$와 $y \in B$에서
$$
\langle a, x \rangle + \lVert a \rVert^2 \le \langle a, y \rangle
$$
이다. $B \ne \emptyset$이므로 집합 $\{\langle a, x \rangle : x \in A\}$는 위로 유계이고, $A \ne \emptyset$이므로 공집합이 아니다. 그 상한을 $\beta_1$이라 하고 $\beta_2 = \beta_1 + \lVert a \rVert^2$으로 두면 $\beta_1 < \beta_2$이고 모든 $x \in A$에서 $\langle a, x \rangle \le \beta_1$이다. 또 $y \in B$이면 $\langle a, y \rangle - \lVert a \rVert^2$은 이 집합의 상계이므로 $\beta_1 \le \langle a, y \rangle - \lVert a \rVert^2$, 곧 $\beta_2 \le \langle a, y \rangle$이다. 따라서 $a$는 $A$와 $B$를 엄격하게 분리한다.

**2.** $\delta > 0$이 실수라 하자. $t = 2\delta^{-1}$로 두면 $(t, t^{-1}) \in D$이고 $(t, 0) \in L$이며 두 점 사이의 거리는 $t^{-1} = \tfrac{\delta}{2} < \delta$이다. 따라서 1의 $\delta$는 없다. $D$와 $L$은 [[strict-separation-theorem|콤팩트 볼록집합과 닫힌 볼록집합의 엄격한 분리]]의 (3)에 의해 공집합이 아닌 볼록집합이므로, 1에 의해 $L$과 $D$를 엄격하게 분리하는 벡터는 없다. 이것은 같은 (3)의 결론이다.
:::
